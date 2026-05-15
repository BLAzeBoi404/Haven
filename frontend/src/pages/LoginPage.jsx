import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.email) {
      newErrors.email = 'Введите электронную почту';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Некорректный формат почты';
    }
    
    if (!formData.password) {
      newErrors.password = 'Введите пароль';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('portal_token', data.token);
        navigate('/dashboard');
      } else {
        setErrors({ email: data.error || 'Ошибка авторизации' });
      }
    } catch (error) {
      setErrors({ email: 'Отсутствует соединение с сервером' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '8px', color: 'var(--text-primary)' }}>
        С возвращением
      </h2>
      <p style={{ textAlign: 'center', marginBottom: '32px', color: 'var(--text-secondary)', fontSize: '14px' }}>
        Войдите, чтобы управлять вашими бронированиями
      </p>

      <form onSubmit={handleSubmit}>
        <Input
          label="Электронная почта"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="mail@example.com"
          error={errors.email}
        />
        <Input
          label="Пароль"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
          error={errors.password}
        />
        
        <div style={{ marginTop: '32px' }}>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Вход...' : 'Войти в систему'}
          </Button>
        </div>
      </form>

      <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px' }}>
        <span style={{ color: 'var(--text-secondary)' }}>Нет аккаунта? </span>
        <Link 
          to="/register" 
          style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '500' }}
        >
          Зарегистрироваться
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;