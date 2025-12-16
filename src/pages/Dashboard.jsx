import React from 'react';
import { useAuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaTachometerAlt, FaPlus, FaEdit, FaTrash, FaSignOutAlt } from 'react-icons/fa';

export default function Dashboard() {
  const { usuario, cerrarSesion } = useAuthContext();
  const navigate = useNavigate();

  // Función para navegar al formulario de agregar producto
  const manejarAgregarProducto = () => {
    navigate('/formulario-producto');
  };

  return (
    <DashboardContainer>
      <DashboardCard>
        <DashboardHeader>
          <DashboardTitle>
            <FaTachometerAlt className="me-2" />
            Dashboard Administrativo
          </DashboardTitle>
        </DashboardHeader>

        <UserInfoSection>
          <UserInfo>
            <InfoLabel>Sesión iniciada como:</InfoLabel>
            <InfoValue>{usuario.nombre}</InfoValue>
          </UserInfo>
        </UserInfoSection>

        {/* SECCIÓN DE ACCIONES ADMIN */}
        <ActionsSection>
          <ActionsTitle>Acciones:</ActionsTitle>
          <ActionsGrid>
            <ActionButton
              onClick={manejarAgregarProducto}
              variant="success"
            >
              <FaPlus className="me-2" />
              Agregar Productos
            </ActionButton>
           
            <ActionLink
              to="/productos"
              variant="info"
            >
              <FaEdit className="me-2" />
              Ver / Editar / Eliminar Productos
            </ActionLink>
          </ActionsGrid>
        </ActionsSection>
       
        {/* BOTÓN CERRAR SESIÓN */}
        <LogoutSection>
          <LogoutButton onClick={cerrarSesion}>
            <FaSignOutAlt className="me-2" />
            Cerrar sesión
          </LogoutButton>
        </LogoutSection>
      </DashboardCard>
    </DashboardContainer>
  );
}

const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: #f8f9fa;
`;

const DashboardCard = styled.div`
  max-width: 900px;
  margin: 0 auto;
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
`;

const DashboardHeader = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e0e0e0;
`;

const DashboardTitle = styled.h1`
  color: #002654;
  font-weight: bold;
  display: flex;
  align-items: center;
  font-size: 2rem;
`;

const UserInfoSection = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 2rem;
`;

const UserInfo = styled.div`
  margin-bottom: 1rem;
`;

const InfoLabel = styled.p`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.p`
  color: #002654;
  font-size: 1.2rem;
  font-weight: bold;
`;

const ActionsSection = styled.div`
  margin: 2rem 0;
`;

const ActionsTitle = styled.h3`
  color: #002654;
  font-weight: bold;
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const ActionButton = styled.button`
  background: ${props => props.variant === 'success' ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' : 'transparent'};
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

const ActionLink = styled(Link)`
  background: ${props => props.variant === 'info' ? 'linear-gradient(135deg, #17a2b8 0%, #138496 100%)' : 'transparent'};
  color: white;
  text-decoration: none;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    color: white;
  }
`;

const LogoutSection = styled.div`
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #e0e0e0;
`;

const LogoutButton = styled.button`
  background: linear-gradient(135deg, #ED2939 0%, #D21F2F 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(237, 41, 57, 0.3);
  }
`;

