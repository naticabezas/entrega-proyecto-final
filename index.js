import express from 'express';
import cors from "cors";
import bodyParser from "body-parser";
import productsRouter from './src/routes/products.routes.js';

const app = express();

const corsOptions = {
origin: ["*"],
methods: ['GET', 'POST', 'PUT', 'DELETE'],
allowedHeaders: ['Content-Type', 'Authorization'],
credentials: true
};

app.use(cors(corsOptions));

app.use(body-parser.json());

app.use('/api', productsRouter);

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