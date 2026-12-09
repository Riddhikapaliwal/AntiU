import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MuiCard from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Link, useNavigate } from "react-router";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import ForgotPassword from "./ForgotPassword.jsx";
import { GoogleIcon, FacebookIcon, SitemarkIcon } from "./CustomIcons.jsx";
// import GoogleSignInButton from "./GoogleSignInButton.jsx";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(3),
  gap: theme.spacing(2),
  boxShadow:
    "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  [theme.breakpoints.up("sm")]: {
    width: "400px",
  },
  ...theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
}));

let initializedGoogleClientId = null;

export default function SignInCard() {
  const navigate = useNavigate();
  const googleButtonRef = React.useRef(null);
  const [googleError, setGoogleError] = React.useState("");
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [emailError, setEmailError] = React.useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = React.useState("");
  const [passwordError, setPasswordError] = React.useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [serverError, setServerError] = React.useState("");

  React.useEffect(() => {
    console.log("Google Client ID:", import.meta.env.VITE_GOOGLE_CLIENT_ID);

    console.log("Current Browser Origin:", window.location.origin);
  }, []);

  React.useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (!clientId) {
      setGoogleError("Google Client ID is missing.");
      return;
    }

    let cancelled = false;
    let sdkInterval;

    const handleGoogleResponse = async (response) => {
      console.log("Google authentication callback triggered");
      if (cancelled) return;

      setGoogleError("");
      setGoogleLoading(true);

      try {
        if (!response.credential) {
          throw new Error("Google did not return a credential.");
        }

        const result = await fetch("http://localhost:3000/auth/google", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            credential: response.credential,
          }),
        });

        const data = await result.json().catch(() => ({}));

        if (!result.ok) {
          console.error("Google login request failed:", {
            status: result.status,
            message: data.message,
          });

          throw new Error(
            data.message || `Google login failed (${result.status})`,
          );
        }

        if (!data.token) {
          throw new Error("LoopOUT token was not returned.");
        }

        if (cancelled) return;

        // Same authentication storage as email/password login
        sessionStorage.setItem("token", data.token);

        // Same destination as existing login
        navigate("/home");
      } catch (error) {
        if (!cancelled) {
          setGoogleError(error.message || "Unable to sign in with Google.");
        }
      } finally {
        if (!cancelled) {
          setGoogleLoading(false);
        }
      }
    };

    const initializeGoogle = () => {
      if (!window.google?.accounts?.id || !googleButtonRef.current) {
        return false;
      }

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleResponse,
      });

      googleButtonRef.current.replaceChildren();

      window.google.accounts.id.renderButton(googleButtonRef.current, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "signin_with",
        shape: "rectangular",
        width: 350,
      });

      return true;
    };

    // Google SDK loads asynchronously from index.html
    if (!initializeGoogle()) {
      sdkInterval = window.setInterval(() => {
        if (initializeGoogle()) {
          window.clearInterval(sdkInterval);
        }
      }, 200);
    }

    return () => {
      cancelled = true;
      if (sdkInterval) {
        window.clearInterval(sdkInterval);
      }
    };
  }, [navigate]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const validateInputs = () => {
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    let isValid = true;

    if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
      setEmailError(true);
      setEmailErrorMessage("Please enter a valid email address.");
      isValid = false;
    } else {
      setEmailError(false);
      setEmailErrorMessage("");
    }

    if (!password.value || password.value.length < 6) {
      setPasswordError(true);
      setPasswordErrorMessage("Password must be at least 6 characters long.");
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage("");
    }

    return isValid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const isValid = validateInputs();
    if (!isValid) return;

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        setServerError("Invalid email or password");
        return;
      }

      setServerError("");

      const newUser = await response.json();
      sessionStorage.setItem("token", newUser.token);
      // console.log(newUser);
      navigate("/home");
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <Card variant="outlined">
      <Box sx={{ display: { xs: "flex", md: "none" } }}>
        <SitemarkIcon />
      </Box>
      <Typography
        component="h1"
        variant="h4"
        sx={{
          color: "#305CDE",
          width: "100%",
          fontSize: "clamp(2rem, 10vw, 2.15rem)",
        }}
      >
        Sign in
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", width: "100%", gap: 2 }}
      >
        <FormControl>
          <FormLabel htmlFor="email">Email</FormLabel>
          <TextField
            error={emailError}
            helperText={emailErrorMessage}
            id="email"
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="your@email.com"
            autoComplete="email"
            autoFocus
            required
            fullWidth
            variant="outlined"
            color={emailError ? "error" : "primary"}
          />
        </FormControl>
        <FormControl>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <FormLabel htmlFor="password">Password</FormLabel>
            <Link
              component="button"
              type="button"
              onClick={handleClickOpen}
              variant="body2"
              sx={{ alignSelf: "baseline" }}
            >
              Forgot your password?
            </Link>
          </Box>
          <TextField
            error={passwordError}
            helperText={passwordErrorMessage}
            name="password"
            placeholder="••••••"
            type="password"
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            autoFocus
            required
            fullWidth
            variant="outlined"
            color={passwordError ? "error" : "primary"}
          />
        </FormControl>
        {serverError && (
          <Typography color="error" role="alert">
            {serverError}
          </Typography>
        )}
        <FormControlLabel
          control={<Checkbox value="remember" color="primary" />}
          label="Remember me"
        />
        <ForgotPassword open={open} handleClose={handleClose} />
        <Button type="submit" fullWidth variant="contained">
          Sign in
        </Button>
        <Typography sx={{ textAlign: "center" }}>
          Don&apos;t have an account?{" "}
          <span>
            <Link
              // href="/material-ui/getting-started/templates/sign-in/"
              variant="body2"
              sx={{ alignSelf: "center" }}
              to="/signup"
            >
              Sign up
            </Link>
          </span>
        </Typography>
      </Box>
      <Divider>or</Divider>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ width: "100%" }}>
          <Box
            ref={googleButtonRef}
            sx={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
              minHeight: 40,
            }}
          />

          {googleLoading && (
            <Typography
              variant="body2"
              sx={{ mt: 1, textAlign: "center", color: "text.secondary" }}
            >
              Signing in with Google...
            </Typography>
          )}

          {googleError && (
            <Typography
              color="error"
              variant="body2"
              role="alert"
              sx={{ mt: 1 }}
            >
              {googleError}
            </Typography>
          )}
        </Box>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => alert("Sign in with Facebook")}
          startIcon={<FacebookIcon />}
        >
          Sign in with Facebook
        </Button>
      </Box>
    </Card>
  );
}
