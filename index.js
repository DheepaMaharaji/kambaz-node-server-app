import express from 'express';
import mongoose from "mongoose";
import cors from "cors";
import Hello from "./Hello.js";
import Lab5 from "./Lab5/index.js";
import db from "./Kambaz/Database/index.js";
import UserRoutes from "./Kambaz/Users/routes.js";
import CourseRoutes from "./Kambaz/Courses/routes.js";
import ModulesRoutes from "./Kambaz/Modules/routes.js";
import AssignmentsRoute from './Kambaz/Assignments/routes.js';
import PostsRoutes from './Kambaz/Posts/routes.js';
import "dotenv/config";
import session from "express-session";
import EnrollmentsRoutes from './Kambaz/Enrollments/routes.js';
import FolderRoutes from './Kambaz/Folder/routes.js';
import AnswerRoutes from './Kambaz/Answers/routes.js';
import DiscussionRoutes from './Kambaz/Discussions/routes.js';
import ReplyRoutes from './Kambaz/Replies/routes.js';
const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || "mongodb+srv://Cluster34020:UFx1aUFMUnBj@cluster34020.ywwknkr.mongodb.net/kambaz?retryWrites=true&w=majority&appName=Cluster34020"
//mongoose.connect(CONNECTION_STRING);
async function connectToDatabase() {
    try {
        mongoose.set('debug', true);
        await mongoose.connect(CONNECTION_STRING);
        console.log("MongoDB Atlas Connected successfully!");
    } catch (error) {
        console.error("❌ Database connection failed:", error.message);
        // Optional: Exit the process if the connection fails on startup
        process.exit(1); 
    }
}

connectToDatabase();
const app = express();
app.use(
 cors({
   credentials: true,
   origin: process.env.CLIENT_URL || "http://localhost:3000",
   
 })
);
const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    domain: process.env.SERVER_URL,
  };
}
app.use(session(sessionOptions));

app.use(express.json());

Lab5(app);
Hello(app);
UserRoutes(app, db);
CourseRoutes(app, db);
ModulesRoutes(app, db);
AssignmentsRoute(app, db);
EnrollmentsRoutes(app, db);
PostsRoutes(app);
FolderRoutes(app);
AnswerRoutes(app);
DiscussionRoutes(app);
ReplyRoutes(app);
app.listen(process.env.PORT || 4000)