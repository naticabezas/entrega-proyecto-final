import express from 'express';
import cors from "cors";

const app = express();

const corsOptions = {
origin: ["*"],
methods: ['GET', 'POST', 'PUT', 'DELETE'],
allowedHeaders: ['Content-Type', 'Authorization'],
credentials: true
};

app.use(cors(corsOptions));

app.use((req, res, next) => {
    res.status(404).json({
        error: "Ruta no encontrada",
        mensaje: `El recurso ${req.url} no existe`,
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});