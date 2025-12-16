import { useNavigate } from "react-router-dom";
import { useAuthContext } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import styled from "styled-components";
import { FaCheckCircle, FaTrashAlt, FaShoppingBag, FaCreditCard } from "react-icons/fa";

export default function Pagar() {
  const { usuario, cerrarSesion } = useAuthContext();
  const { carrito, total, vaciarCarrito } = useCartContext();
  const navigate = useNavigate();

  const comprar = () => {
    alert("¡Compra realizada con éxito! Gracias por tu compra en TiendaSport.");
    vaciarCarrito();
    navigate("/productos");
  };

    const manejarCerrarSesion = () => {
    vaciarCarrito();
    cerrarSesion();
    navigate("/productos");
  };


  return (
    <PagarContainer>
      {/* Info del usuario */}
      <UserSection>
        <UserCard>
          <UserTitle>
            <FaCheckCircle className="me-2" />
            Hola {usuario.nombre}
          </UserTitle>
          <UserInfo>
            <p><strong>Correo electrónico:</strong> {usuario.email}</p>
            <LogoutButton onClick={manejarCerrarSesion}>
              Cerrar sesión
            </LogoutButton>
          </UserInfo>
        </UserCard>
      </UserSection>


      {/* Carrito */}
      <CartSection>
        <CartTitle>
          <FaShoppingBag className="me-2" />
          Tu compra:
        </CartTitle>


        {carrito.length > 0 ? (
          <>
            <CartItems>
              {carrito.map((producto) => {
                const cantidad = Number(producto.cantidad || 1);
                const precioUnitario = Number(producto.precio || 0);
                const subtotal = cantidad * precioUnitario;
                return (
                  <CartItem key={producto.id}>
                    <ItemImage src={producto.avatar} alt={producto.nombre} />
                    <ItemDetails>
                      <ItemName>{producto.nombre}</ItemName>
                      <ItemInfo>Precio unidad: ${Number(precioUnitario).toFixed(2)}</ItemInfo>
                      <ItemInfo>Cantidad: {cantidad}</ItemInfo>
                      <ItemSubtotal><strong>Subtotal: ${Number(subtotal).toFixed(2)}</strong></ItemSubtotal>
                    </ItemDetails>
                  </CartItem>
                );
              })}
            </CartItems>
            <TotalSection>
              <TotalLabel>Total a pagar:</TotalLabel>
              <TotalAmount>${Number(total).toFixed(2)}</TotalAmount>
            </TotalSection>
          </>


        ) : (
          <EmptyCart>
            <p>No hay productos en el carrito</p>
            <ContinueShoppingButton onClick={() => navigate("/productos")}>
              Ver Productos
            </ContinueShoppingButton>
          </EmptyCart>
        )}
      </CartSection>

      <ActionsSection>
        <ActionButton onClick={vaciarCarrito} variant="danger">
          <FaTrashAlt className="me-2" />
          Vaciar Carrito
        </ActionButton>
        <ActionButton onClick={() => navigate("/productos")} variant="secondary">
          {carrito.length > 0 ? "Seguir Comprando" : "Volver a Productos"}
        </ActionButton>
        {carrito.length > 0 && (
          <ActionButton onClick={comprar} variant="primary">
            <FaCreditCard className="me-2" />
            Confirmar y Pagar
          </ActionButton>
        )}
      </ActionsSection>
    </PagarContainer>
  );
}

const PagarContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: #f8f9fa;
`;

const UserSection = styled.div`
  max-width: 1200px;
  margin: 0 auto 2rem;
`;

const UserCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const UserTitle = styled.h2`
  color: #002654;
  font-weight: bold;
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const UserInfo = styled.div`
  p {
    color: #555;
    margin-bottom: 1rem;
  }
`;

const LogoutButton = styled.button`
  background: #ED2939;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    background: #D21F2F;
    transform: translateY(-2px);
  }
`;

const CartSection = styled.div`
  max-width: 1200px;
  margin: 0 auto 2rem;
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const CartTitle = styled.h2`
  color: #002654;
  font-weight: bold;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const CartItem = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #002654;
`;

const ItemImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemName = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #002654;
  margin-bottom: 0.5rem;
`;

const ItemInfo = styled.div`
  color: #666;
  margin-bottom: 0.25rem;
`;

const ItemSubtotal = styled.div`
  color: #ED2939;
  font-size: 1.1rem;
  margin-top: 0.5rem;
`;

const TotalSection = styled.div`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  margin-top: 2rem;
`;

const TotalLabel = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const TotalAmount = styled.h2`
  font-size: 3rem;
  font-weight: bold;
  margin: 0;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;

  p {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
  }
`;

const ContinueShoppingButton = styled.button`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

const ActionsSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const ActionButton = styled.button`
  padding: 1rem 2rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${props => {
    if (props.variant === 'primary') {
      return `
        background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
        color: white;
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
        }
      `;
    } else if (props.variant === 'danger') {
      return `
        background: #ED2939;
        color: white;
        &:hover {
          background: #D21F2F;
          transform: translateY(-2px);
        }
      `;
    } else {
      return `
        background: #6c757d;
        color: white;
        &:hover {
          background: #5a6268;
          transform: translateY(-2px);
        }
      `;
    }
  }}
`;

