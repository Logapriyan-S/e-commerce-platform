import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { adminLogin } from './redux/slices/adminAuthSlice';
// import { RootState } from './redux/store'; // REMOVED: This import is not used here
import { Container, Row, Col } from 'react-bootstrap';

import AdminLogin from './components/AdminLogin';
import SellerHeader from './components/SellerHeader/SellerHeader';
import ProductForm from './pages/ProductForm';
import ProductListPage from './pages/ProductListPage';
import ProtectedRoute from './components/ProtectedRoute';

const AdminLayout = () => (
  <ProtectedRoute>
    <>
      <SellerHeader />
      <Outlet />
    </>
  </ProtectedRoute>
);

const App: React.FC = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const adminAccessToken = localStorage.getItem('adminAccessToken');
    const adminRefreshToken = localStorage.getItem('adminRefreshToken');
    const adminUsername = localStorage.getItem('adminUsername');

    if (adminAccessToken && adminRefreshToken && adminUsername) {
      dispatch(adminLogin({ username: adminUsername, accessToken: adminAccessToken, refreshToken: adminRefreshToken }));
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="products" replace />} />
          <Route path="products" element={
            <Container className="my-4">
              <Row className="justify-content-center">
                <Col md={10} lg={8}>
                  <ProductListPage />
                </Col>
              </Row>
            </Container>
          } />
          <Route path="products/add" element={
            <Container className="my-4">
              <Row className="justify-content-center">
                <Col md={8} lg={6}>
                  <ProductForm />
                </Col>
              </Row>
            </Container>
          } />
          <Route path="products/edit/:id" element={
            <Container className="my-4">
              <Row className="justify-content-center">
                <Col md={8} lg={6}>
                  <ProductForm />
                </Col>
              </Row>
            </Container>
          } />
        </Route>

        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;