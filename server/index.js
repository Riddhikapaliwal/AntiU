import express from "express";
import authRoutes from "./routes/authRoutes.js"
import profileRoutes from "./routes/profileRoutes.js"
import skillRoutes from "./routes/skillRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import homeRoutes from "./routes/homeRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import exchangeRoutes from "./routes/exchangeRoutes.js";
import cors from "cors";
// import authenticateToken from "./middleware/authmiddleware.js";
// import profile_functionality from "./controllers/profileController.js";

const app= express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());   //used when we have to use req.body parameter


app.use('/auth',authRoutes);
app.use('/profile', profileRoutes);
app.use('/skill',skillRoutes);
app.use('/experience',experienceRoutes);
app.use('/home', homeRoutes);
app.use('/request', requestRoutes)
app.use('/exchange', exchangeRoutes);
console.log("EXCHANGE ROUTER MOUNTED");

app.listen(3000, ()=>{
    console.log("Server is working on http://localhost:3000/")
})