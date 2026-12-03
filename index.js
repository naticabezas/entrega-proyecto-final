import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Hola, mundo desde Express!');
});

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