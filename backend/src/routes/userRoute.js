import { Router } from "express";
import { creatUser } from "../controller/userController.js";
import User from "../model/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();



const router = Router();

router.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    console.log("Signup request body:", req.body);
    console.log(process.env.JWT_SECRET);
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(404).json({ message: "User already exist" });
        }

        const hashpassword = await bcrypt.hash(password, 10);
        const user = await creatUser(email, hashpassword);

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "60" });
        return res.status(201).json({ token, user });
    } catch (error) {
        console.error("Error while creating user:", error);

        return res.status(500).json({
            message: "Error while creating the user:", error
        })
    }
})

router.post("/signin", async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ message: "Invalid user" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "60" });
        return res.status(200).json({ token, user });
    } catch (error) {
        res.status(500).json({ message: "Failed to login", error });
    }
})

export default router;