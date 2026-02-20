// src/components/SellerHeader/SellerHeader.tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // CRITICAL FIX: Import useNavigate
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux'; // Ensure this import is correct
import { adminLogout } from '../../redux/slices/adminAuthSlice';
import { RootState } from '../../redux/store';

const SellerHeader: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // CRITICAL FIX: Call useNavigate hook
  const isAdminAuthenticated = useSelector((state: RootState) => state.adminAuth.isAdminAuthenticated);
  const adminUsername = useSelector((state: RootState) => state.adminAuth.adminUsername);

  const handleLogout = () => {
    dispatch(adminLogout());
    navigate('/admin/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/admin/products">ProductZone Seller Admin</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {isAdminAuthenticated && (
              <>
                <Nav.Link as={Link} to="/admin/products/add">Add New Product</Nav.Link>
                <Nav.Link as={Link} to="/admin/products">View Products</Nav.Link>
              </>
            )}
          </Nav>
          <Nav>
            {isAdminAuthenticated ? (
              <>
                <Navbar.Text className="text-light me-3">Welcome, {adminUsername}!</Navbar.Text>
                <Button variant="outline-light" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <Nav.Link as={Link} to="/admin/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default SellerHeader;
// REMOVED: export {}; // This is no longer needed as SellerHeader is default exported