import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('portal_token');
        const response = await fetch('http://localhost:5000/api/bookings', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setBookings(data);
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--text-primary)' }}>Обзор бронирований</h1>
        <div style={{ width: '220px' }}>
          <Button onClick={() => navigate('/booking')}>Новое бронирование</Button>
        </div>
      </div>

      {isLoading ? (
        <div style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Загрузка данных...</div>
      ) : bookings.length === 0 ? (
        <div style={{ 
          padding: '48px', 
          textAlign: 'center', 
          backgroundColor: 'var(--bg-surface)', 
          borderRadius: 'var(--radius-md)',
          border: '1px dashed var(--border-color)'
        }}>
          <p style={{ color: 'var(--text-secondary)' }}>У вас пока нет активных услуг</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
          {bookings.map((booking) => (
            <div key={booking._id} style={{
              padding: '24px',
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border-color)',
              transition: 'var(--transition)'
            }}>
              <h3 style={{ marginBottom: '12px', color: 'var(--text-primary)', fontSize: '18px' }}>
                {booking.serviceName}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                Дата: {new Date(booking.date).toLocaleDateString()}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
                Длительность: {booking.duration} ч.
              </p>
              <span style={{ 
                padding: '6px 14px', 
                backgroundColor: 'var(--bg-main)', 
                borderRadius: '20px', 
                fontSize: '13px',
                color: 'var(--accent-color)',
                fontWeight: '600'
              }}>
                {booking.status === 'pending' ? 'Ожидает' : 'Подтверждено'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;