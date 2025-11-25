import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard'; 
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
 
  if (loading) {
    return <div>Đang tải dữ liệu sản phẩm...</div>;
  }
  
  
  return (
    <section className="active-product-area section_gap">
      <div className="container">
       
        <div className="row justify-content-center">
         
        </div>
        
        
        <div className="row">
         
          {products.map(product => (
            
            <ProductCard key={product.id} product={product} /> 
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductList;