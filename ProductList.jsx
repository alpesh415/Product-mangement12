import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchProducts,
  deleteProduct,
  searchProducts,
  filterByCategory,
  sortProducts
} from '../store/actions/productActions';
import ProductItem from './ProductItem';

const ProductList = () => {
  const { filteredProducts, loading, error, searchTerm, selectedCategory, sortBy } =
    useSelector(state => state.products);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSearch = (e) => {
    dispatch(searchProducts(e.target.value));
  };

  const handleFilter = (e) => {
    dispatch(filterByCategory(e.target.value));
  };

  const handleSort = (e) => {
    dispatch(sortProducts(e.target.value));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleEdit = (product) => {
    navigate(`/edit-product/${product.id}`);
  };

  const categories = [...new Set(filteredProducts.map(p => p.category))];

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border custom-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Error: {error}</div>
      </div>
    );
  }

  return (
    <>
      
      <style>{`
        .page-bg {
          min-height: 100vh;
          background: linear-gradient(135deg, #1d2b64, #f8cdda);
          padding-bottom: 40px;
        }

        .title {
          color: white;
          font-weight: bold;
          text-align: center;
        }

        .filter-box {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          padding: 15px;
          border-radius: 12px;
        }

        .custom-input, .custom-select {
          border-radius: 10px;
          border: none;
          padding: 10px;
        }

        .custom-input:focus, .custom-select:focus {
          box-shadow: 0 0 8px rgba(255,255,255,0.6);
        }

        .product-grid {
          margin-top: 20px;
        }

        .empty-box {
          background: rgba(255,255,255,0.2);
          padding: 20px;
          border-radius: 10px;
          text-align: center;
          color: white;
        }

        .custom-spinner {
          width: 3rem;
          height: 3rem;
          color: #fff;
        }
      `}</style>

      <div className="page-bg">
        <div className="container pt-4">
          
          <h2 className="mb-4 title">🛍️ Product List</h2>

         
          <div className="row mb-4 filter-box">
            <div className="col-md-4 mb-2">
              <input
                type="text"
                className="form-control custom-input"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>

            <div className="col-md-4 mb-2">
              <select
                className="form-select custom-select"
                value={selectedCategory}
                onChange={handleFilter}
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-2">
              <select
                className="form-select custom-select"
                value={sortBy}
                onChange={handleSort}
              >
                <option value="id">Sort by ID</option>
                <option value="price-low-high">Price: Low → High</option>
                <option value="price-high-low">Price: High → Low</option>
              </select>
            </div>
          </div>

        
          {filteredProducts.length === 0 ? (
            <div className="empty-box">
              🚫 No products found
            </div>
          ) : (
            <div className="row product-grid">
              {filteredProducts.map(product => (
                <ProductItem
                  key={product.id}
                  product={product}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductList;