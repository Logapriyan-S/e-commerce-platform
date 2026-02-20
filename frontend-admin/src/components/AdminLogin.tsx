// src/components/AdminLogin.tsx
import React, { useState } from 'react';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { adminLogin } from '../redux/slices/adminAuthSlice';
import { useNavigate } from 'react-router-dom';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'danger' | undefined>(undefined);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setMessageType(undefined);

    try {
      // THIS IS THE CORRECTED LINE
      const response = await axios.post('http://localhost:8000/api/login/', {
        username,
        password,
      });

      const { access, refresh } = response.data;
      dispatch(adminLogin({ username, accessToken: access, refreshToken: refresh }));
      setMessage('Login successful!');
      setMessageType('success');
      navigate('/admin/products');

    } catch (error: any) {
      let errorMessage = 'Login failed. Invalid credentials.';
      if (axios.isAxiosError(error)) {
        if (error.response) {
          console.error('Error response:', error.response.data);
          errorMessage = error.response.data.detail || JSON.stringify(error.response.data);
        } else if (error.request) {
          errorMessage = 'No response from server. Check backend is running and CORS.';
        } else {
          errorMessage = `Error: ${error.message}`;
        }
      } else {
        errorMessage = `An unexpected error occurred: ${error.message || error}`;
      }
      setMessage(errorMessage);
      setMessageType('danger');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Card className="p-4 shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
        <Card.Title className="text-center mb-4 h3">Admin Login</Card.Title>
        {message && <Alert variant={messageType}>{message}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="adminUsername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="adminPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default AdminLogin;