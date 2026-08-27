import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {

        const getProduct = async () => {

            const response = await fetch(
                `https://fakestoreapi.com/products/${id}`
            );

            const data = await response.json();

            setProduct(data);
        };

        getProduct();

    }, [id]);

    if (!product) {
        return <h1>Loading...</h1>;
    }

    return (
        <div>
            <img
                src={product.image}
                className="w-64 h-64 object-contain"
            />

            <h1>{product.title}</h1>

            <p>{product.description}</p>

            <h2>₹ {product.price}</h2>
        </div>
    );
};

export default ProductDetails;