import { Link, useNavigate } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";
import { useEffect, useState } from "react";
import styled from "styled-components";
import ImageModal from "../components/ImageModal";

export default function Productos() {
  const { productos, cargando, error } = useProducts();
  const { agregarAlCarrito } = useCartContext();
  const { esAdmin } = useAuthContext();
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const [modalImage, setModalImage] = useState({ isOpen: false, url: '', alt: '' });

    useEffect(() => {
    document.title = "TiendaSport | Productos Deportivos";
   
    const updateMetaTag = (name, content, attribute = 'name') => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMetaTag('description', 'Explora el catálogo de productos deportivos. Encuentra ropa, calzado, equipos y accesorios de alta calidad.');
    updateMetaTag('keywords', 'productos deportivos, ropa deportiva, calzado deportivo, equipamiento deportivo');
    updateMetaTag('author', '@tiendasport');
    updateMetaTag('robots', 'index, follow');

    updateMetaTag('og:title', 'TiendaSport - Productos Deportivos', 'property');
    updateMetaTag('og:description', 'Explora el catálogo de productos deportivos.', 'property');
    updateMetaTag('og:type', 'website', 'property');
  }, []);

  const productosPorPagina = 6;


  const manejarEliminar = (producto) => {
    navigate('/eliminar-producto', { state: { producto } });
  };

  const manejarEditar = (producto) => {
    navigate('/formulario-producto', { state: { producto } });
  };

    const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (producto.categoria &&
        producto.categoria.toLowerCase().includes(busqueda.toLowerCase()))
  );

  const indiceUltimoProducto = paginaActual * productosPorPagina;
  const indicePrimerProducto = indiceUltimoProducto - productosPorPagina;
  const productosActuales = productosFiltrados.slice(indicePrimerProducto, indiceUltimoProducto);
 
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
  const cambiarPagina = (numeroPagina) => setPaginaActual(numeroPagina);

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  };



  if (cargando) return <LoadingContainer><LoadingSpinner>Cargando productos...</LoadingSpinner></LoadingContainer>;
  if (error) return <ErrorContainer><p>{error}</p></ErrorContainer>;

  return (
    <ProductosContainer>
      <div className="container mt-4">
        {/* Barra de búsqueda */}
        <SearchSection className="row mb-4">
          <div className="col-12 col-md-6">
            <SearchLabel className="form-label fw-bold">Buscar productos</SearchLabel>
            <SearchInput
              type="text"
              placeholder="Buscar por nombre o categoría..."
              className="form-control"
              value={busqueda}
              onChange={manejarBusqueda}
            />
            {busqueda && (
              <SearchInfo className="text-muted">
                Mostrando {productosFiltrados.length} de {productos.length} productos
              </SearchInfo>
            )}
          </div>
        </SearchSection>


        {/* Grid de productos */}
        <div className="row">
          {productosActuales.map((producto) => (
            <div key={producto.id} className="col-12 col-md-6 col-lg-4 mb-4">
              <ProductCard className="card h-100">
                <ProductImage
                  src={producto.avatar}
                  alt={producto.nombre}
                  className="card-img-top"
                  onClick={() => setModalImage({ isOpen: true, url: producto.avatar, alt: producto.nombre })}
                />
               
                <div className="card-body d-flex flex-column">
                  <ProductTitle className="card-title">{producto.nombre}</ProductTitle>
                  <ProductDescription className="card-text flex-grow-1">
                    {producto.descripcion}
                  </ProductDescription>
                  <ProductPrice className="card-text fw-bold">
                    ${producto.precio}
                  </ProductPrice>
                 
                  <div className="mt-auto">
                    <div className="d-grid gap-2">
                      <Link
                        to={`/productos/${producto.id}`}
                        state={{producto}}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Ver detalles
                      </Link>
                      <AddToCartButton
                        onClick={() => agregarAlCarrito(producto)}
                        className="btn btn-sm"
                      >
                        Agregar al carrito
                      </AddToCartButton>
                    </div>


                    {/* Botones de admin */}
                    {esAdmin && (
                      <AdminButtons className="mt-3 pt-3 border-top">
                        <div className="d-flex gap-2">
                          <EditButton
                            onClick={() => manejarEditar(producto)}
                            className="btn btn-sm flex-fill"
                          >
                            Editar
                          </EditButton>
                          <DeleteButton
                            onClick={() => manejarEliminar(producto)}
                            className="btn btn-sm flex-fill"
                          >
                            Eliminar
                          </DeleteButton>
                        </div>
                      </AdminButtons>
                    )}
                  </div>
                </div>
              </ProductCard>
            </div>
          ))}
        </div>


        {/* Paginador */}
        {productosFiltrados.length > productosPorPagina && (
          <PaginationContainer className="d-flex justify-content-center my-4">
            {Array.from({ length: totalPaginas }, (_, index) => (
              <PaginationButton
                key={index + 1}
                className={`btn mx-1 ${paginaActual === index + 1 ? "active" : ""}`}
                onClick={() => cambiarPagina(index + 1)}
              >
                {index + 1}
              </PaginationButton>
            ))}
          </PaginationContainer>
        )}


        {/* Información de la página actual */}
        {productosFiltrados.length > 0 && (
          <PageInfo className="text-center text-muted mt-2">
            <small>
              Mostrando {productosActuales.length} productos
              (página {paginaActual} de {totalPaginas})
            </small>
          </PageInfo>
        )}
      </div>

      {/* Modal de imagen */}
      <ImageModal
        isOpen={modalImage.isOpen}
        imageUrl={modalImage.url}
        imageAlt={modalImage.alt}
        onClose={() => setModalImage({ isOpen: false, url: '', alt: '' })}
      />
    </ProductosContainer>
  );
}

const ProductosContainer = styled.div`
  min-height: 100vh;
  padding-bottom: 2rem;
`;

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

const ErrorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  color: #ED2939;
  font-size: 1.2rem;
`;

const SearchSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const SearchLabel = styled.label`
  color: #002654;
  font-size: 1.1rem;
`;

const SearchInput = styled.input`
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 0.75rem;
  transition: all 0.3s ease;

  &:focus {
    border-color: #002654;
    box-shadow: 0 0 0 0.2rem rgba(0, 38, 84, 0.25);
  }
`;

const SearchInfo = styled.small`
  display: block;
  margin-top: 0.5rem;
  color: #666;
`;

const ProductCard = styled.div`
  border: none;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 38, 84, 0.2);
  }
`;

const ProductImage = styled.img`
  height: 250px;
  object-fit: cover;
  width: 100%;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    opacity: 0.9;
  }
`;

const ProductTitle = styled.h5`
  color: #002654;
  font-weight: bold;
  font-size: 1.2rem;
`;

const ProductDescription = styled.p`
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
`;

const ProductPrice = styled.p`
  color: #ED2939;
  font-size: 1.3rem;
`;

const AddToCartButton = styled.button`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, #0055A4 0%, #002654 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

const AdminButtons = styled.div`
  border-top: 2px solid #e0e0e0;
`;

const EditButton = styled.button`
  background: #FFD700;
  color: #002654;
  border: none;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: #FFC700;
    transform: translateY(-2px);
  }
`;

const DeleteButton = styled.button`
  background: #ED2939;
  color: white;
  border: none;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: #D21F2F;
    transform: translateY(-2px);
  }
`;

const PaginationContainer = styled.div`
  margin: 2rem 0;
`;

const PaginationButton = styled.button`
  background: ${props => props.className.includes('active') ? '#002654' : 'white'};
  color: ${props => props.className.includes('active') ? 'white' : '#002654'};
  border: 2px solid #002654;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #002654;
    color: white;
    transform: translateY(-2px);
  }
`;

const PageInfo = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

