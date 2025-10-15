import { Container, PageHeader } from '@/components';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CarForm from './CarForm';

const CarFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const handleFormSuccess = () => {
    navigate('/products/subsubcategories');
  };

  const handleFormCancel = () => {
    navigate('/products/subsubcategories');
  };

  return (
    <Container>
      <PageHeader
        title={isEditMode ? 'Edit Shop' : 'Add Shop'}
        breadcrumbItems={[
          // { label: 'Dashboard', href: '/dashboard' },
          { label: 'Car', href: '/dashboard/carsPage' },
          {
            label: isEditMode
              ? 'Edit Car'
              : 'Add Car',
          },
        ]}
      />

      <CarForm
        key={id || 'new'}
        onSuccess={handleFormSuccess}
        onCancel={handleFormCancel}
        shopId={id}
        isEditMode={isEditMode}
      />
    </Container>
  );
};

export default CarFormPage;
