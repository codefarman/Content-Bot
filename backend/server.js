import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import connectDB from "./database/db.js";
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/auth.js";
import passport from "passport";
import session from "express-session";
import  "./config/passport.js";
import postRoutes from "./routes/postRoutes.js";
import aiRoutes from "./routes/ai.js";
import imageRoutes from "./routes/imageRoutes.js";
import rateLimit from "express-rate-limit";
import instagramRoutes from './routes/instagramRoutes.js';
// import generatedContentRoutes from './routes/generatedContent.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import scheduleRoutes from './routes/scheduleRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import twitterRoutes from './routes/twitterRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

config();
connectDB();

const app = express();

const limiter = rateLimit({
    windowsMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
})

app.use(limiter); // Apply the rate limiting middleware to all requests


const corsOptions = {
    origin: 'http://localhost:5173', // or your frontend domain
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
};

app.use(cors(corsOptions)); // Enable CORS with the specified options

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        cookie: {
            secure:false,
            sameSite: "lax"
        }
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(json());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/image", imageRoutes);
// app.use('/api/generated-posts', generatedContentRoutes);
app.use('/api/instagram', instagramRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/twitter', twitterRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})