import { getAllProducts, getProductById, createProduct, deleteProduct } from "../models/products.models.js";
import { AppError } from "../errors/appError.js";

export async function getAllProductsService() {
    const products = await getAllProducts();

    return products;
};

export async function getProductByIdService(id) {
    const product = await getProductById(id);

    if (!product) {
        throw new AppError("Producto no encontrado", 404);
    }

    return product;
};

export async function createProductService(product) {
    if (!product || typeof product.name !== "string"
        || product.name.trim() === "") {

        throw new AppError("El nombre del producto es obligatorio", 400);
    }

    if (typeof product.category !== "string" || product.category.trim() === "") {
        throw new AppError("La categoria del producto es obligtoria", 400);
    }

    if (typeof product.price !== "number" || !Number.isFinite(product.price)
        || product.price <= 0) {

        throw new AppError("El precio debe ser mayor a cero", 400);
    }

    if (!Number.isInteger(product.stock) || product.stock < 0) {

        throw new AppError("El stock debe ser un entero no negativo", 400);
    }

    const newProduct = await createProduct(product);
    return newProduct;
}

export async function deleteProductService(id) {
    const product = await getProductById(id);

    if (!product) {
        throw new AppError("Producto no encontrado", 404);
    }

    const idDelete = await deleteProduct(id);

    return idDelete;
}