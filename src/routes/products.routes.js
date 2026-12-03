import express from 'express';
import { getAllProducts, getProduct, createProduct, deleteProduct} from "../controllers/products.controllers.js";

const router = express.Router();

router.get("/products", getAllPrducts)

router.get("/products/:id", getPrduct);

router.post("/products/create", authentication, createProduct);

router.delete("/products/:id", authentication, deleteProduct);

export default router;