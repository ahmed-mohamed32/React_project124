import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import './productDetails.css'
export function ProductDetails(){
    const {id} = useParams();
    const [product ,setProduct] =useState([]);

    useEffect(()=>{
    fetch(`https://fakestoreapi.com/products/${id}`)
    .then(response => response.json())
    .then(data => setProduct(data));
    },[id]);
   return(
    <div className="product-container">
        
        <div className="product-image">
            <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info">
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p className="product-price">Price : $ {product.price}</p>

            <button>Add To Cart</button>
        </div>

    </div>
)
}