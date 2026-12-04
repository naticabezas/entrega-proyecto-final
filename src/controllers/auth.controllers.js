import { generateToken } from "../utils/token-generator.js";

const default_user = {
    id: 1,
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
};

export async function login(req, res) {
    const { email, password } = req.body;
    const user = { id: 1, email };

    if (email === default_user.email && password === default_user.password) {
        const token = generateToken(user);
        res.json({ token });
    } else {
        res.status(401).json({
            message: "Usuario invalido"
        });
    }
}