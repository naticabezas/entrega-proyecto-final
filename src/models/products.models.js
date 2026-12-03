import { db } from "../data/data.js";

import { collection, getDocs, getDoc, addDoc, deleteDoc, doc } from "firebase/firestore";

const productsCollection = collection(db, "products");

export async function getAllProducts() {
    try {
        const querySnapshot = await getDocs(productsCollection);
        const products = [];

        querySnapshot.forEach((doc) => {
            products.push({ id: doc.id, ...doc.data() });
        });

        return products;
    } catch (error) {
        console.error(`Error obteniendo la colección PRODUCTS:`, error);
        throw error;
    }
}

export async function getProductById(id) {
    try {
        const productDoc = await getDoc(doc(productsCollection, id));

        if (productDoc.exists()) {
            return { ...productDoc.data(), id: productDoc.id };
        } else {
            return null;
        }
    } catch (error) {
        console.error(`Error obteniendo el documento con ID ${id}:`, error);
        throw error;
    }
};

export async function createProduct(product) {
    try {
        const newProduct = await addDoc(productsCollection, product);

        return { ...product, id: newProduct.id };
    } catch (error) {
        console.error(`Error creando el producto en products:`, error);
        throw error;
    }
};

export async function deleteProduct(id) {
    try {
        await deleteDoc(doc(productsCollection, id));

        return id;
    } catch (error) {
        console.error(`Error eliminando el documento con ID ${id}:`, error);
        throw error;
    }
}

