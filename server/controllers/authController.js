import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const saltRounds = 10;

const signupFunctionality = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await pool.query(
      "select user_id from users where email=$1",
      [email],
    );
    if (userExists.rows.length > 0) {
      return res.status(409).send("mail already exists");
    }

    const hash_password = await bcrypt.hash(password, saltRounds);

    const newUser = await pool.query(
      "INSERT INTO users(name, email, password_hash) VALUES ($1,$2,$3)",
      [name, email, hash_password],
    );

    return res.status(201).send("User registered successfully");
  } catch (error) {
    return res.status(500).send("internal server error");
  }
};

const loginFunctionality = async (req, res) => {
  const { email, password } = req.body;

  try {
    const findUser = await pool.query(
      "SELECT user_id, password_hash FROM users WHERE email=$1",
      [email],
    );

    if (findUser.rows.length > 0) {
      const user = findUser.rows[0];
      if (!user.password_hash) {
        return res.status(400).json({
          message: "Please sign in using Google.",
        });
      }
      const match = await bcrypt.compare(password, user.password_hash);

      if (match) {
        const payload = { user_Id: user.user_id };
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
          algorithm: "HS256",
          expiresIn: "1h",
        });
        return res.status(200).json({
          message: "login successfull",
          token: token,
        });
      } else {
        return res.status(400).send("password didn't match");
      }
    }
    return res.status(400).send("email is not registered");
  } catch (error) {
    console.log(error);
    return res.status(500).send("unknown server error");
  }
};

const googleLoginFunctionality = async (req, res) => {
  const { credential } = req.body;

  if (typeof credential !== "string" || !credential) {
    return res.status(400).json({
      message: "Google credential is required",
    });
  }

  let googleUser;

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    googleUser = ticket.getPayload();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Google credential",
    });
  }

  const googleId = googleUser?.sub;
  const email = googleUser?.email;
  const name = googleUser?.name || "LoopOUT User";

  if (!googleId || !email || googleUser.email_verified !== true) {
    return res.status(401).json({
      message: "Google account information could not be verified",
    });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    console.log("Reached Google database lookup");

const existingProvider = await client.query(
  `SELECT user_id
   FROM user_auth_providers
   WHERE provider = $1
   AND provider_user_id = $2`,
  ["google", googleId]
);
    let userId;

    if (existingProvider.rows.length > 0) {
      userId = existingProvider.rows[0].user_id;
    } else {
      const existingEmail = await client.query(
        `SELECT user_id
                from users
                where lower(email)= LOWER($1)`,
        [email],
      );

      if (existingEmail.rows.length > 0) {
        await client.query("ROLLBACK");

        return res.status(409).json({
          message:
            "An account with this email alredy exists. Sign in with your password to link Google later.",
        });
      }

      const newUser = await client.query(
        `INSERT INTO users (name, email, password_hash)
                VALUES($1, $2, NULL)
                returning user_id`,
        [name, email],
      );

      userId = newUser.rows[0].user_id;

      await client.query(
        `INSERT INTO user_auth_providers
                (user_id, provider, provider_user_id)
                VALUES($1,$2,$3)`,
        [userId, "google", googleId],
      );
    }

    await client.query("COMMIT");
    const token = jwt.sign({ user_Id: userId }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "1h",
    });
    return res.status(200).json({
      message: "Google login successful",
      token,
    });
  } catch (error) {
    await client.query("ROLLBACK").catch(console.error);

    console.error("Google login error:", error);

    return res.status(500).json({
      message: "Google login failed",
    });
  } finally {
    client.release();
  }
};

export { signupFunctionality, loginFunctionality, googleLoginFunctionality };
