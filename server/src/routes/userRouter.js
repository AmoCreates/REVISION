import express from "express";
import {
	deleteUser,
	getData,
	getSpecificUser,
	update,
} from "../controllers/authController.js";
import isLoggedin from "../middlewares/isLoggedin.js";

const userRouter = express.Router();

userRouter.get("/search", (req, res) => {
	const query = req.query;
	console.log(query);
	res.json(query);
});

//QUERY OPERATORS
// comperesion operators
userRouter.get("/getSpecificUser", getSpecificUser);

userRouter.post("/getData", isLoggedin, getData);

userRouter.put("/update/:email", isLoggedin, update);

userRouter.delete("/delete/:email", isLoggedin, deleteUser);

export default userRouter;
