import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, updateProduct, fetchProducts } from '../store/actions/productActions';
import { Form, Button, Container, Alert } from 'react-bootstrap';

const ProductForm = () => {
  const [product, setProduct] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    image: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState('');

  const { products } = useSelector(state => state.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      const existingProduct = products.find(p => p.id === parseInt(id));
      if (existingProduct) {
        setProduct(existingProduct);
      }
    }
  }, [id, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || '' : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!product.title || !product.category || !product.price || !product.description) {
      setError('All fields are required');
      return;
    }

    if (isEdit) {
      dispatch(updateProduct(parseInt(id), product));
      // Update localStorage
      updateLocalStorage();
    } else {
      dispatch(addProduct(product));
      // Add to localStorage
      addToLocalStorage(product);
    }

    navigate('/products');
  };

  const addToLocalStorage = (newProduct) => {
    try {
      const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const productWithId = {
        ...newProduct,
        id: Date.now().toString() // Generate unique ID
      };
      existingProducts.push(productWithId);
      localStorage.setItem('products', JSON.stringify(existingProducts));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const updateLocalStorage = () => {
    try {
      const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const updatedProducts = existingProducts.map(p => 
        p.id === product.id ? product : p
      );
      localStorage.setItem('products', JSON.stringify(updatedProducts));
    } catch (error) {
      console.error('Error updating localStorage:', error);
    }
  };

  return (
    <Container className="mt-4">
      <h2>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Product Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            placeholder="Enter product title"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Enter category"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Enter price"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image</Form.Label>
          <Form.Control
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            placeholder="Enter image URL"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows={3}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          {isEdit ? 'Update Product' : 'Add Product'}
        </Button>
        <Button 
          variant="secondary" 
          className="ms-2" 
          onClick={() => navigate('/products')}
        >
          Cancel
        </Button>
      </Form>
    </Container>
  );
};

export default ProductForm;
