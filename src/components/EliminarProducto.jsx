import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaTrashAlt, FaTimes } from 'react-icons/fa';
import { API_URL } from '../config/api';

function EliminarProducto() {
  const location = useLocation();
  const navigate = useNavigate();
  const producto = location.state?.producto;
 
  const [cargando, setCargando] = useState(false);

  const eliminarProducto = async () => {
    if (!producto) return;
   
    setCargando(true);
    try {
      const respuesta = await
      fetch(`${API_URL}/${producto.id}`, {
        method: 'DELETE',
      });
     
      if (!respuesta.ok) {
        throw new Error('Error al eliminar el producto.');
      }


      alert('Producto eliminado correctamente.');
     
     navigate('/productos');
     setTimeout(() => {
      window.location.reload();
    }, 100);
     
    } catch (error) {
      console.error(error.message);
      alert('Hubo un problema al eliminar el producto.');
    } finally {
      setCargando(false);
    }
  };

  const manejarEliminar = () => {
    const confirmar = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto "${producto.nombre}"?\n\nEsta acción no se puede deshacer.`
    );
   
    if (confirmar) {
      eliminarProducto();
    }
  };

  if (!producto) {
    return (
      <ErrorContainer>
        <ErrorCard>
          <ErrorTitle>Producto no encontrado</ErrorTitle>
          <ErrorText>No se pudo cargar la información del producto.</ErrorText>
          <BackButton onClick={() => navigate('/productos')}>
            Volver a Productos
          </BackButton>
        </ErrorCard>
      </ErrorContainer>
    );
  }

  return (
    <DeleteContainer>
      <DeleteCard>
        <DeleteTitle>
          <FaTrashAlt className="me-2" />
          Eliminar Producto
        </DeleteTitle>
       
        <WarningBox>
          <WarningTitle>¿Estás seguro de que deseas eliminar este producto?</WarningTitle>
         
          <ProductInfo>
            <ProductImage src={producto.avatar} alt={producto.nombre} />
            <ProductDetails>
              <InfoRow>
                <InfoLabel>Nombre:</InfoLabel>
                <InfoValue>{producto.nombre}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Precio:</InfoLabel>
                <InfoValue>${producto.precio}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Categoría:</InfoLabel>
                <InfoValue>{producto.categoria || 'Sin categoría'}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Descripción:</InfoLabel>
                <InfoText>{producto.descripcion}</InfoText>
              </InfoRow>
            </ProductDetails>
          </ProductInfo>


          <WarningText>
            Esta acción no se puede deshacer. El producto será eliminado permanentemente.
          </WarningText>
        </WarningBox>


        <ButtonGroup>
          <DeleteButton
            onClick={manejarEliminar}
            disabled={cargando}
          >
            <FaTrashAlt className="me-2" />
            {cargando ? 'Eliminando...' : 'Sí, Eliminar'}
          </DeleteButton>
         
          <CancelButton
            onClick={() => navigate('/productos')}
            disabled={cargando}
          >
            <FaTimes className="me-2" />
            Cancelar
          </CancelButton>
        </ButtonGroup>
      </DeleteCard>
    </DeleteContainer>
  );
}

export default EliminarProducto;

const DeleteContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: #f8f9fa;
`;

const DeleteCard = styled.div`
  max-width: 700px;
  width: 100%;
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
`;

const DeleteTitle = styled.h2`
  color: #ED2939;
  font-weight: bold;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  font-size: 2rem;
`;

const WarningBox = styled.div`
  border: 2px solid #ED2939;
  border-radius: 15px;
  padding: 2rem;
  margin-bottom: 2rem;
  background: #fff5f5;
`;

const WarningTitle = styled.h3`
  color: #ED2939;
  font-weight: bold;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const ProductInfo = styled.div`
  display: flex;
  gap: 1.5rem;
  margin: 1.5rem 0;
  padding: 1rem;
  background: white;
  border-radius: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ProductImage = styled.img`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid #e0e0e0;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

const ProductDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const InfoRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const InfoLabel = styled.strong`
  color: #002654;
  font-size: 0.9rem;
`;

const InfoValue = styled.span`
  color: #555;
  font-size: 1rem;
`;

const InfoText = styled.p`
  color: #555;
  line-height: 1.5;
  margin: 0;
  font-size: 0.95rem;
`;

const WarningText = styled.p`
  color: #666;
  font-style: italic;
  text-align: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e0e0e0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const DeleteButton = styled.button`
  padding: 1rem 2rem;
  background: ${props => props.disabled ? '#ccc' : '#ED2939'};
  color: white;
  border: none;
  border-radius: 10px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 150px;

  &:hover:not(:disabled) {
    background: #D21F2F;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(237, 41, 57, 0.3);
  }
`;

const CancelButton = styled.button`
  padding: 1rem 2rem;
  background: ${props => props.disabled ? '#ccc' : '#6c757d'};
  color: white;
  border: none;
  border-radius: 10px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 150px;

  &:hover:not(:disabled) {
    background: #5a6268;
    transform: translateY(-2px);
  }
`;

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const ErrorCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const ErrorTitle = styled.h4`
  color: #ED2939;
  margin-bottom: 1rem;
`;

const ErrorText = styled.p`
  color: #666;
  margin-bottom: 1.5rem;
`;

const BackButton = styled.button`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

