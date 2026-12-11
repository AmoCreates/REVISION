import user from "../models/user.model.js";
import bcrypt from 'bcryptjs'

export const login = async (req, res) => {
	try {
		const { email, password } = await req.body;
		if (!email || !password) {
			return res
				.status(400)
				.json({ message: "All credentials are required." });
		}
		const person = await user.findOne({ email });
		if (!person) {
			return res.status(400).json({
				message: "Either email or password is invalid.",
			});
		}

		if (person.password !== password) {
			return res.status(400).json({
				message: "Either email or password is invalid.",
			});
		}

		person.loggedin = true;
		await person.save();
		return res.status(200).json({ message: "Login successful!" });
	} catch (error) {
		return res.status(500).json({
			message: "Something went wrong, login failed!",
		});
	}
};

export const signup = async (req, res) => {
	try {
		const { username, mobile, email, password, confirmPassword } =
			await req.body;
		if (!username || !mobile || !email || !password || !confirmPassword) {
			return res
				.status(400)
				.json({ message: "All credentials are required." });
		}
		if (password !== confirmPassword) {
			return res.status(400).json({
				message: "Password and confirm password do not match.",
			});
		}

		const exists = await user.findOne({ email });

		if (exists)
			return res.status(400).json({
				message: "Email already exists.",
			});

		const hassedPassword = await bcrypt.hash(password, 12);

		await user.create({
			name: username,
			email,
			mobile,
			password: hassedPassword,
		});
		return res.status(201).json({ message: "Signup successful!" });
	} catch (error) {
		return res.status(500).json({
			message: "Something went wrong, signup failed!",
		});
	}
};

export const getSpecificUser = async (req, res) => {
	try {
		const specific = await user.find({ name: { $neq: "Anmol" } });
		return res.status(200).json(specific);
	} catch (error) {
		return res.status(500).json({
			message: "Something went wrong, failed to fetch user data!",
		});
	}
};

export const getData = async (req, res) => {
	try {
		const { name, mobile, email } = req.user;
		return res.status(200).json({ name, mobile, email });
	} catch (error) {
		return res.status(500).json({
			message: "Something went wrong, failed to fetch user data!",
		});
	}
};

export const update = async (req, res) => {
	try {
		if (req.user.email !== req.params.email) {
			return res
				.status(403)
				.json({ message: "You can only update your own account." });
		}

		const { newName } = req.body || {};
		if (typeof newName !== "string" || !newName.trim()) {
			return res
				.status(400)
				.json({ message: "A valid name is required." });
		}

		const updatedUser = await user.findOneAndUpdate(
			{ email: req.params.email },
			{ $set: { name: newName.trim() } },
			{ new: true, runValidators: true },
		);
		if (!updatedUser) {
			return res.status(404).json({ message: "User not found." });
		}

		return res.status(200).json({
			message: "User updated successfully.",
			user: { name: updatedUser.name, email: updatedUser.email },
		});
	} catch (error) {
		return res.status(500).json({ message: "Failed to update user data." });
	}
};

export const deleteUser = async (req, res) => {
	try {
		if (req.user.email !== req.params.email) {
			return res
				.status(403)
				.json({ message: "You can only delete your own account." });
		}

		const deletedUser = await user.findOneAndDelete({
			email: req.params.email,
		});
		if (!deletedUser) {
			return res.status(404).json({ message: "User not found." });
		}

		return res.status(200).json({ message: "User deleted successfully." });
	} catch (error) {
		return res.status(500).json({ message: "Failed to delete user data." });
	}
};
