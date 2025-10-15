import PageHeader from '@/components/custom-pages/PageHeader';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CarListPages from './CarListPages';
import Container from '@/components/custom-pages/Container';

function CarPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const navigate = useNavigate();

  const handleAddCars = () => {
    navigate('add');
  };
  return (
    <Container>
      <PageHeader
        title="Cars"
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Cars' },
        ]}
        onAddClick={handleAddCars}
        addButtonLabel="Add Cars "
        variant="outline"
      />
      <CarListPages refreshTrigger={refreshTrigger} />
    </Container>
  );
}

export default CarPage;
