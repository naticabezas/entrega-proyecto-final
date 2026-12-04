import express from 'express';
import { getAllProducts, getProduct, createProduct, deleteProduct} from "../controllers/products.controllers.js";
import { authentication } from '../middleware/authentication.js';

const router = express.Router();

router.get("/products", getAllProducts);

router.get("/products/:id", getProduct);

router.post("/products/create", authentication, createProduct);

router.delete("/products/:id", authentication, deleteProduct);

export default router;