import { useEffect, useState } from "react";
import { Banner } from "../components/banner";
import './home.css'
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
export function Home({searchTerm}){

     const [products ,setProducts] = useState([]);
 useEffect(()=>{
       fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setProducts(data));
 },[]);

 function handleAdd(){
    toast.success("Added successfully");
 }

 const fliteredProducts = products.filter((product)=>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) 
);
    return(
        <>
        <ToastContainer position="top-right" autoClose={2000} />
       <Banner />
        <div>
            <div className="grid">
            {fliteredProducts.map(p => (
                <div className="products" key={p.id}>
                    <Link to={`/product/${p.id}`} style={{ textDecoration: 'none',color :"black" }}>
                    <img src={p.image} alt={p.title} />
                    <h3>{p.title}</h3>
                    </Link>
                    <p>Price : $ {p.price}</p>
                    <button onClick={handleAdd}>Add To Cart</button>
                </div>
            ))}
          </div>
        </div>

         </>
    )
}