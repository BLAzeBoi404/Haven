import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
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
    
    if (!formData.name.trim()) newErrors.name = 'Введите ваше имя';
    
    if (!formData.email) {
      newErrors.email = 'Введите электронную почту';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Некорректный формат почты';
    }
    
    if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        navigate('/login');
      } else {
        setErrors({ email: data.error || 'Ошибка регистрации' });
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
        Создание аккаунта
      </h2>
      <p style={{ textAlign: 'center', marginBottom: '32px', color: 'var(--text-secondary)', fontSize: '14px' }}>
        Заполните данные для доступа к порталу
      </p>

      <form onSubmit={handleSubmit}>
        <Input
          label="Имя"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Иван Иванов"
          error={errors.name}
        />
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
        <Input
          label="Подтверждение пароля"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="••••••••"
          error={errors.confirmPassword}
        />
        
        <div style={{ marginTop: '32px' }}>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Регистрация...' : 'Создать аккаунт'}
          </Button>
        </div>
      </form>

      <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px' }}>
        <span style={{ color: 'var(--text-secondary)' }}>Уже есть аккаунт? </span>
        <Link 
          to="/login" 
          style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '500' }}
        >
          Войти
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;