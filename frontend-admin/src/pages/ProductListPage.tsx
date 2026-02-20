import React, { useState, useEffect, useCallback } from 'react';
import { Table, Button, Image, Spinner, Alert, Modal, Container, Card } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string | null;      // for admin panel
  image_url?: string | null; // for client panel
  category_name: string;
}

const ProductListPage: React.FC = () => {
  const navigate = useNavigate();
  const accessToken = useSelector((state: RootState) => state.adminAuth.accessToken);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const API_BASE_URL = 'http://localhost:8000';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/admin/products/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    if (accessToken) {
      fetchProducts();
    } else {
      setError('You must be logged in as an admin to view products.');
      setLoading(false);
    }
  }, [accessToken, fetchProducts]);

  const handleEdit = (id: number) => {
    navigate(`/admin/products/edit/${id}`);
  };

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleCloseModal = () => {
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/admin/products/${productToDelete.id}/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      fetchProducts();
    } catch (err) {
      setError('Failed to delete product.');
    } finally {
      handleCloseModal();
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow-sm">
        <Card.Title className="mb-4 h3">View Products</Card.Title>
        {loading && (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price (₹)</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                // Decide which field to use for the image
                const imageSrc = product.image_url
                  ? product.image_url
                  : product.image
                  ? `${API_BASE_URL}${product.image}`
                  : 'https://placehold.co/100x100';

                return (
                  <tr key={product.id}>
                    <td>
                      <Image
                        src={imageSrc}
                        alt={product.name}
                        thumbnail
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.src = 'https://placehold.co/100x100';
                        }}
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>{product.category_name}</td>
                    <td>
                      <Button
                        variant="info"
                        size="sm"
                        onClick={() => handleEdit(product.id)}
                        className="me-2"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteClick(product)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>

      <Modal show={showDeleteModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete the product: <b>{productToDelete?.name}</b>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            No, Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete}>
            Yes, Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ProductListPage;
