import { getAllProductsService, getProductByIdService, createProductService, deleteProductService } from "../services/products.services.js";
import { AppError } from "../errors/appError.js";

export async function getAllProducts(req, res) {
    try {
        const products = await getAllProductsService();

        return res.status(200).json({
            message: "Productos obtenidos correctamente",
            error: false,
            data: products
        })
    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json({
                message: error.message,
                error: true
            });
        }

        return res.status(500).json({
            message: "Error al obtener los productos",
            error: true
        });
    }
};

export async function getProduct(req, res) {
    try {
        const { id } = req.params;
        const product = await getProductByIdService(id);

        return res.status(200).json({
            message: "Producto obtenido correctamente",
            error: false,
            data: product
        });

    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json({
                message: error.message,
                error: true
            });
        }

        return res.status(500).json({
            message: "Error al obtener el producto",
            error: true
        });
    }
};

export async function createProduct(req, res) {
    try {
        const product = req.body;
        const newProduct = await createProductService(product);

        return res.status(201).json({
            message: "Producto creado correctamente",
            error: false,
            data: newProduct
        })
    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json({
                message: error.message,
                error: true
            });
        }

        return res.status(500).json({
            message: "Error al crear el producto",
            error: true
        });
    }
}

export async function deleteProduct(req, res) {
    try {
        const { id } = req.params;
        const idDelete = await deleteProductService(id);

        return res.status(200).json({
            message: "Producto eliminado correctamente",
            error: false,
            data: {
                id: idDelete
            }
        });
    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json({
                message: error.message,
                error: true
            });
        }

        return res.status(500).json({
            message: "Error al eliminar el producto",
            error: true
        });
    }
}