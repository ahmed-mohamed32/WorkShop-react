import { useState } from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react"
import { toast, ToastContainer } from "react-toastify";


export function ProductDetails({addToCart}){
    const {id} =useParams();
    const [product ,setProduct] =useState(null);
    const [qty ,setQty] =useState(1);
      useEffect(()=>{
            fetch(`https://fakestoreapi.com/products/${id}`)
            .then(response => response.json())
            .then(data => setProduct(data));
        },[id]);
        if(!product) return <p>Loading...</p>
        function increase(){
            setQty(qty+1);
        }
        function decrease(){
            if(qty > 1){
                 setQty(qty-1);
            }
        }
        function handleAdd(){
            addToCart();
            toast.success("Added Successfully");
        }
    return (
       <>
       <ToastContainer position="right-left" autoClose={2000} />
        <div>
            <img src={product.image} alt={product.title} />
        <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>${product.price}</h2>
        <div>
            <button onClick={decrease} >-</button>
            <span>{qty}</span>
            <button onClick={increase}>+</button>
        </div>
        <button onClick={handleAdd}>Add To Cart</button>
       </div>
       </div>
       
       </>
    )
}