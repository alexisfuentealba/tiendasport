import { Link, useParams, useLocation } from "react-router-dom";
import styled from "styled-components";
import { useCartContext } from "../context/CartContext";
import { FaShoppingCart, FaArrowLeft } from "react-icons/fa";
import { useState } from "react";
import ImageModal from "../components/ImageModal";

const ProductoDetalle = () => {
 
    const { id } = useParams();
    const location = useLocation();
    const producto = location.state?.producto;
    const { agregarAlCarrito } = useCartContext();
    const [modalImage, setModalImage] = useState({ isOpen: false, url: '', alt: '' });
 
    if (!producto) {
        return (
            <ErrorContainer className="container-md py-3">
                <div className="alert alert-warning">
                    <h4>Producto no encontrado</h4>
                    <p>No se pudo cargar la información del producto</p>
                    <Link to="/productos" className="btn btn-primary">
                        Volver a Productos
                    </Link>
                </div>
            </ErrorContainer>
        );
    }
 
    return (
        <DetailContainer className="container-md py-5">
            <BackButton to="/productos" className="mb-4">
                <FaArrowLeft className="me-2" />
                Volver a Productos
            </BackButton>

            <DetailTitle className="mb-4">Detalles del Producto</DetailTitle>
           
            {/* Fila Superior: para separar en 2 columnas */}
            <div className="row align-items-start g-4 mb-4">
               
                {/* Columna para la imagen - IZQUIERDA (md-6) */}
                <div className="col-md-6">
                    <ImageContainer className="card border-0">
                        <div className="card-body text-center p-3">
                            <ProductImage
                                src={producto.avatar}
                                alt={producto.nombre}
                                className="img-fluid rounded"
                                onClick={() => setModalImage({ isOpen: true, url: producto.avatar, alt: producto.nombre })}
                            />
                        </div>
                    </ImageContainer>
                </div>


                {/* Columna para la información - DERECHA (md-6) */}
                <div className="col-md-6">
                    <InfoContainer className="card border-0">
                        <div className="card-body p-4">
                            <ProductName className="mb-3">{producto.nombre}</ProductName>
                           
                            <InfoSection className="mb-3">
                                <InfoLabel>Descripción:</InfoLabel>
                                <InfoText>{producto.descripcion}</InfoText>
                            </InfoSection>
                           
                            <InfoSection className="mb-3">
                                <InfoLabel>Categoría:</InfoLabel>
                                <CategoryBadge>{producto.categoria || 'Sin categoría'}</CategoryBadge>
                            </InfoSection>
                   
                            <PriceSection className="mb-4">
                                <InfoLabel>Precio:</InfoLabel>
                                <Price>${producto.precio}</Price>
                            </PriceSection>

                            <AddToCartBtn
                                onClick={() => agregarAlCarrito(producto)}
                                className="btn w-100"
                            >
                                <FaShoppingCart className="me-2" />
                                Agregar al Carrito
                            </AddToCartBtn>
                        </div>
                    </InfoContainer>
                </div>
            </div>

            {/* Modal de imagen */}
            <ImageModal
                isOpen={modalImage.isOpen}
                imageUrl={modalImage.url}
                imageAlt={modalImage.alt}
                onClose={() => setModalImage({ isOpen: false, url: '', alt: '' })}
            />
        </DetailContainer>
    );
}; 

export default ProductoDetalle;

const DetailContainer = styled.div`
  min-height: 100vh;
  padding-top: 2rem;
`;

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: #002654;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    color: #0055A4;
    transform: translateX(-5px);
  }
`;

const DetailTitle = styled.h2`
  color: #002654;
  font-weight: bold;
  font-size: 2rem;
`;

const ImageContainer = styled.div`
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ProductImage = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
    opacity: 0.9;
  }
`;

const InfoContainer = styled.div`
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const ProductName = styled.h4`
  color: #002654;
  font-weight: bold;
  font-size: 1.8rem;
`;

const InfoSection = styled.div`
  margin-bottom: 1rem;
`;

const InfoLabel = styled.strong`
  color: #002654;
  display: block;
  margin-bottom: 0.5rem;
  font-size: 1rem;
`;

const InfoText = styled.p`
  color: #555;
  line-height: 1.6;
  margin: 0;
  font-size: 1rem;
`;

const CategoryBadge = styled.span`
  display: inline-block;
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.9rem;
`;

const PriceSection = styled.div`
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #ED2939;
`;

const Price = styled.h5`
  color: #ED2939;
  font-weight: bold;
  font-size: 2rem;
  margin: 0.5rem 0 0 0;
`;

const AddToCartBtn = styled.button`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 10px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: linear-gradient(135deg, #0055A4 0%, #002654 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

