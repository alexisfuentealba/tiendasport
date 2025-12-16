import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from "../context/AuthContext";
import styled from 'styled-components';

function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, cargando } = useAuthContext();
  const location = useLocation();

  if (cargando) {
    return (
      <LoadingContainer>
        <LoadingSpinner>Cargando...</LoadingSpinner>
      </LoadingContainer>
    );
  }
 
  if (!usuario) {
    return <Navigate to="/iniciar-sesion" state={location.state} replace />;
  }

  if (soloAdmin && usuario.nombre !== "admin") {
    return <Navigate to="/productos" replace />;
  }
  return children;
}

export default RutaProtegida;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
`;

const LoadingSpinner = styled.div`
  font-size: 1.5rem;
  color: #002654;
`;

