import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Spinner, Container } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

// Interfaces for our data
interface Category {
  id: number;
  name: string;
}

interface ProductData {
  id: number;
  name: string;
  description: string;
  price: string;
  category: number;
  image: string | null;
}

const ProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const accessToken = useSelector((state: RootState) => state.adminAuth.accessToken);

  // Form state
  const [productName, setProductName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  
  // Helper state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const isEditing = !!id;

  // Effect to fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get<Category[]>('http://localhost:8000/api/admin/categories/', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setCategories(response.data);
      } catch (error) {
        setMessage("Could not load categories.");
      }
    };
    if (accessToken) fetchCategories();
  }, [accessToken]);

  // Effect to fetch product data for editing
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id || !accessToken) return;
      setLoading(true);
      try {
        const response = await axios.get<ProductData>(`http://localhost:8000/api/admin/products/${id}/`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const product = response.data;
        setProductName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setSelectedCategoryId(product.category.toString());
        
        // ✅ FIX: Handle both relative and absolute URLs
        if (product.image) {
          if (product.image.startsWith('http')) {
            setFilePreview(product.image);
          } else {
            setFilePreview(`http://localhost:8000${product.image}`);
          }
        }
      } catch (error) {
        setMessage("Failed to load product for editing.");
      } finally {
        setLoading(false);
      }
    };
    if (isEditing) fetchProduct();
  }, [id, isEditing, accessToken]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!productName.trim()) newErrors.productName = 'Product name is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    if (!price.trim()) newErrors.price = 'Price is required.';
    if (!selectedCategoryId) newErrors.category = 'Category is required.';
    if (!isEditing && !selectedFile) newErrors.image = 'Product image is required.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setSelectedFile(file);
    if (file) {
      setFilePreview(URL.createObjectURL(file));
      if (errors.image) setErrors({ ...errors, image: '' });
    } else {
      setFilePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append('name', productName);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', selectedCategoryId);

    if (selectedFile) {
      formData.append('images', selectedFile); // ✅ match backend `images` field
    }

    try {
      const url = isEditing
        ? `http://localhost:8000/api/admin/products/${id}/`
        : 'http://localhost:8000/api/admin/products/';
      const method = isEditing ? 'put' : 'post';

      await axios({
        method,
        url,
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${accessToken}`,
        }
      });

      setMessage(`Product ${isEditing ? 'updated' : 'added'} successfully!`);
      setTimeout(() => navigate('/admin/products'), 1500);

    } catch (error: any) {
      setMessage(JSON.stringify(error.response?.data) || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow-sm">
        <Card.Title className="mb-4 h3">{isEditing ? 'Edit Product' : 'Add New Product'}</Card.Title>
        {message && <Alert variant="info">{message}</Alert>}
        
        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Product Name <span className="text-danger">*</span></Form.Label>
            <Form.Control type="text" value={productName} onChange={(e) => setProductName(e.target.value)} isInvalid={!!errors.productName} required />
            <Form.Control.Feedback type="invalid">{errors.productName}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description <span className="text-danger">*</span></Form.Label>
            <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} isInvalid={!!errors.description} required />
            <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price (₹) <span className="text-danger">*</span></Form.Label>
            <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} isInvalid={!!errors.price} required />
            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category <span className="text-danger">*</span></Form.Label>
            <Form.Select value={selectedCategoryId} onChange={(e) => setSelectedCategoryId(e.target.value)} isInvalid={!!errors.category} required>
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Product Image <span className="text-danger">*</span></Form.Label>
            <Form.Control type="file" onChange={handleFileChange} isInvalid={!!errors.image} required={!isEditing} />
            <Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback>
            {filePreview && (
              <div className="mt-2">
                <img src={filePreview} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
              </div>
            )}
          </Form.Group>

          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? <Spinner as="span" animation="border" size="sm" /> : (isEditing ? 'Update Product' : 'Add Product')}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default ProductForm;
