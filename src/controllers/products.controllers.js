const products = [
    {
        id: 1,
        name: 'Producto 1',
        price: 1000
    },
    {
        id: 2,
        name: 'Producto 2',
        price: 2000
    }
]

export const getAllProducts = async (req, res) => {
    res.status(200).json(products);
};

export const getProduct = async (req, res) => {
    res.status(200).json(products);
};

export const createProduct = async (req, res) => {
    res.status(200).json(products);
};

export const deleteProduct = async (req, res) => {
    res.status(200).json(products);
};