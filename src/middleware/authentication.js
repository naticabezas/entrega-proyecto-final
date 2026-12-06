import jwt from "jsonwebtoken";
import "dotenv/config";

const secret_key = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {

    const authorization = req.headers["authorization"];

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Usuario invalido"
        });
    }

    const token = req.headers["authorization"].split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Usuario invalido",
        });
    }

    jwt.verify(token, secret_key, (err) => {
        if (err) {
            return res.status(403).json({
                message: "Acceso denegado"
            });
        }

        next();
    });
};