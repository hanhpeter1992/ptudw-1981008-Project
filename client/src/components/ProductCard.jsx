import React from 'react';

// Nhận dữ liệu của một sản phẩm qua props
function ProductCard({ product }) { 
  // Lấy cấu trúc HTML/JSX của một "single-product" từ Template gốc
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="single-product">
        {/* Phần ảnh sản phẩm */}
        <div className="product-img">
          {/* Sửa đường dẫn ảnh nếu Template dùng ảnh giả */}
          <img className="img-fluid" src={`/images/products/${product.imageName}`} alt={product.name} /> 
          {/* Các nút hover (Cart, Quick View) nằm ở đây */}
        </div>

        {/* Chi tiết sản phẩm */}
        <div className="product-details">
          <h6>{product.name}</h6>
          <div className="price">
            {/* Giả sử price là giá hiện tại, oldPrice là giá gạch ngang */}
            <h6>${product.price.toFixed(2)}</h6>
            {product.oldPrice && <span className="l-through">${product.oldPrice.toFixed(2)}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;