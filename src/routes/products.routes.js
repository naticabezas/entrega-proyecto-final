import express from 'express';
import { getAllProducts, getProduct, createProduct, deleteProduct} from "../controllers/products.controllers.js";

const router = express.Router();

router.get("/products", getAllProducts);

router.get("/products/:id", getProduct);

router.post("/products/create", createProduct);

router.delete("/products/:id", deleteProduct);

export default router;