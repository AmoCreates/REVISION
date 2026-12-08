import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import "dotenv/config";
import dbConnect from "./config/connection.db.js";
import userRouter from "./routes/userRouter.js";
import authRouter from "./routes/authRouter.js";
dotenv.config({ path: "./.env" });

const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
	cors({
		origin: process.env.FRONTEND_URL,
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE"],
	}),
);

app.get("/", (req, res) => {
	// All Headers
	console.log(req.headers);
	// Getting a Specific Header
	console.log(req.get("user-agent"));

	// Set Headers | Custome Headers
	// Convention to use (x-) for custome headers
	// 2 Ways to Set Headers
	res.set("x-username", "Amy");
	res.header("x-email", "AmoCreates@outlook.com");

	// Remove Header
	res.removeHeader("x-email");

	res.send("server is ready to serve");
});

//API Routes


app.use("/api", userRouter);
app.use('/api/auth', authRouter)

app.listen(port, async () => {
	await dbConnect();
	console.log(`server is running at port: http://localhost:${port}`);
});
