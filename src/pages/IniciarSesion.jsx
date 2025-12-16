import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import styled from "styled-components";
import { FaUser, FaLock, FaSignInAlt } from "react-icons/fa";

export default function IniciarSesion() {
  const { iniciarSesion } = useAuthContext();
  const navigate = useNavigate();
  const ubicacion = useLocation();

  const [formulario, setFormulario] = useState({ email: "", contraseña: "" });

  const manejarEnvio = (e) => {
    e.preventDefault();
    
    if (formulario.email === "1234@admin" && formulario.contraseña === "admin123") {
      localStorage.setItem("authEmail", formulario.email);
      iniciarSesion("admin", formulario.email);
      navigate("/dashboard");
    }
    else if (
      formulario.email &&
      formulario.contraseña &&
      formulario.email !== "1234@admin"
    ) {
      const nombreUsuario = formulario.email.split("@")[0] || formulario.email;
      
      localStorage.setItem("authEmail", formulario.email);
      iniciarSesion(nombreUsuario, formulario.email);

      if (ubicacion.state?.carrito) {
        navigate("/pagar", { state: { carrito: ubicacion.state.carrito } });
      } else {
        navigate("/productos");
      }
    } else {
      alert(
        "Credenciales de administrador incorrectas. Correo electrónico: 1234@admin | Contraseña: admin123"
      );
    }
  };

  return (
    <LoginContainer>
      <LoginCard>
        <LoginTitle>
          <FaSignInAlt className="me-2" />
          Inicia sesión para continuar
        </LoginTitle>
        <LoginForm onSubmit={manejarEnvio}>
          <FormGroup>
            <FormLabel>
              <FaUser className="me-2" />
              Correo electrónico
            </FormLabel>
            <FormInput
              type="email"
              placeholder="tu@email.com"
              value={formulario.email}
              onChange={(e) =>
                setFormulario({ ...formulario, email: e.target.value })
              }
              required
            />
          </FormGroup>

          <FormGroup>
            <FormLabel>
              <FaLock className="me-2" />
              Contraseña
            </FormLabel>
            <FormInput
              type="password"
              placeholder="Ingresa tu contraseña"
              value={formulario.contraseña}
              onChange={(e) =>
                setFormulario({ ...formulario, contraseña: e.target.value })
              }
              required
            />
          </FormGroup>

          <ButtonGroup>
            <SubmitButton type="submit">
              Iniciar Sesión
            </SubmitButton>
            <CancelButton type="button" onClick={() => navigate("/productos")}>
              Cancelar
            </CancelButton>
          </ButtonGroup>
        </LoginForm>
        <AdminInfo>
          <strong>¿Eres administrador?</strong>
          <p>Correo electrónico: 1234@admin</p>
          <p>Contraseña: admin123</p>
        </AdminInfo>
      </LoginCard>
    </LoginContainer>
  );
}

const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 2rem;
`;

const LoginCard = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
`;

const LoginTitle = styled.h1`
  color: #002654;
  font-weight: bold;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FormLabel = styled.label`
  color: #002654;
  font-weight: 500;
  display: flex;
  align-items: center;
`;

const FormInput = styled.input`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #002654;
    box-shadow: 0 0 0 0.2rem rgba(0, 38, 84, 0.25);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SubmitButton = styled.button`
  flex: 1;
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

const CancelButton = styled.button`
  flex: 1;
  background: #6c757d;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #5a6268;
    transform: translateY(-2px);
  }
`;

const AdminInfo = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #FFD700;
  text-align: center;

  strong {
    color: #002654;
    display: block;
    margin-bottom: 0.5rem;
  }

  p {
    color: #666;
    margin: 0.25rem 0;
    font-size: 0.9rem;
  }
`;

