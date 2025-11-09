import User from "../model/userModel.js";


export async function creatUser(email, password) {
    try {
        const newUser = await User.create({
            email,
            password,
        })
        return newUser;
    } catch (error) {
        throw error;
    }
}