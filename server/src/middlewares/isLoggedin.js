import user from "../models/user.model.js";

const isLoggedin = async (req, res, next) => {
	try {
		const { email, password } = req.body || {};
		if (!email || !password) {
			return res
				.status(401)
				.json({ message: "User not found. You need to log in first." });
		}

		const person = await user.findOne({email});
		if (!person) {
			return res.status(401).json({ message: "User not found." });
		}

		if (person.password !== password) {
			return res.status(400).json({
				message: "Either email or password is invalid.",
			});
		}

		req.user = person;
		next();
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Something went wrong, please try again." });
	}
};

export default isLoggedin;