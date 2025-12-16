import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import styled from 'styled-components';
import { FaSave, FaTimes } from 'react-icons/fa';

function FormularioProducto() {
  const navigate = useNavigate();
  const location = useLocation();
  const { agregarProducto, editarProducto, validar } = useProducts();
 
  const productoRecibido = location.state?.producto;
 
  const modo = productoRecibido ? "editar" : "agregar";
 
  const [producto, setProducto] = useState({
    id: '',
    nombre: '',
    precio: '',
    descripcion: '',
    categoria: '',
    avatar: ''
  });
 
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (modo === "editar" && productoRecibido) {
      setProducto({
        id: productoRecibido.id || '',
        nombre: productoRecibido.nombre || '',
        precio: productoRecibido.precio ? productoRecibido.precio.toString() : '',
        descripcion: productoRecibido.descripcion || '',
        categoria: productoRecibido.categoria || '',
        avatar: productoRecibido.avatar || ''
      });
    }
  }, [modo, productoRecibido]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
   
    if (name === 'descripcion' && value.length > 200) return;
   
    setProducto(prev => ({ ...prev, [name]: value }));
   
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validarFormulario = () => {
    const resultado = validar(producto);
    setErrores(resultado.errores);
    return resultado.esValido;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
   
    if (!validarFormulario()) return;

    setCargando(true);
    try {
      const precioLimpio = producto.precio.toString().replace(/\./g, '').replace(',', '.');
      const precioNumerico = parseFloat(precioLimpio);
      
      const productoEnviar = {
        ...producto,
        precio: precioNumerico
      };

      if (modo === "agregar") {
        const nuevoProducto = await agregarProducto(productoEnviar);
        alert(`Producto "${nuevoProducto.nombre}" agregado correctamente con ID: ${nuevoProducto.id}`);
       
        setProducto({
          id: '',
          nombre: '',
          precio: '',
          descripcion: '',
          categoria: '',
          avatar: ''
        });

        setTimeout(() => {
          navigate('/productos');
        }, 100);

      } else {
        await editarProducto(productoEnviar);
        alert('Producto actualizado correctamente');

        setTimeout(() => {
          navigate('/productos');
        }, 100);
      }
     
      setErrores({});
     
    } catch (error) {
      alert(`Hubo un problema al ${modo === "editar" ? 'actualizar' : 'agregar'} el producto`);
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const cancelarEdicion = () => {
    if (modo === "editar") {
      alert('Edición cancelada');
      navigate('/productos');
    }
  };

  return (
    <FormContainer>
      <FormCard>
        <FormTitle>{modo === "editar" ? 'Editar' : 'Agregar'} Producto</FormTitle>
       
        {modo === "editar" && productoRecibido && (
          <EditInfo>
            Editando: {productoRecibido.nombre} (ID: {productoRecibido.id})
          </EditInfo>
        )}
       
        <Form onSubmit={manejarEnvio}>
          {/* Campo Nombre */}
          <FormGroup>
            <FormLabel>
              Nombre: *
            </FormLabel>
            <FormInput
              type="text"
              name="nombre"
              value={producto.nombre}
              onChange={manejarCambio}
              disabled={cargando}
              hasError={!!errores.nombre}
              placeholder="Ingrese el nombre del producto"
            />
            {errores.nombre && <ErrorMessage>{errores.nombre}</ErrorMessage>}
          </FormGroup>

          {/* Campo Precio */}
          <FormGroup>
            <FormLabel>
              Precio: *
            </FormLabel>
            <FormInput
              type="text"
              name="precio"
              value={producto.precio}
              onChange={manejarCambio}
              disabled={cargando}
              placeholder="Ej: 40.000"
              inputMode="decimal"
              hasError={!!errores.precio}
            />
            <InputHint>
              Formato argentino: punto para miles, sin decimales.
            </InputHint>
            {errores.precio && <ErrorMessage>{errores.precio}</ErrorMessage>}
          </FormGroup>


          {/* Campo Categoría */}
          <FormGroup>
            <FormLabel>
              Categoría:
            </FormLabel>
            <FormInput
              type="text"
              name="categoria"
              value={producto.categoria}
              onChange={manejarCambio}
              disabled={cargando}
              placeholder="Ej: Running, Fútbol, Fitness, etc."
            />
          </FormGroup>

          {/* Campo Avatar URL */}
          <FormGroup>
            <FormLabel>
              Imagen (URL):
            </FormLabel>
            <FormInput
              type="text"
              name="avatar"
              value={producto.avatar}
              onChange={manejarCambio}
              disabled={cargando}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </FormGroup>

          {/* Campo Descripción */}
          <FormGroup>
            <FormLabel>
              Descripción: *
            </FormLabel>
            <FormTextarea
              name="descripcion"
              value={producto.descripcion}
              onChange={manejarCambio}
              rows="4"
              disabled={cargando}
              maxLength="200"
              placeholder="Mínimo 10 caracteres, máximo 200 caracteres"
              hasError={!!errores.descripcion}
            />
            <CharCount length={producto.descripcion.length}>
              {producto.descripcion.length}/200 caracteres
            </CharCount>
            {errores.descripcion && (
              <ErrorMessage>{errores.descripcion}</ErrorMessage>
            )}
          </FormGroup>

          <ButtonGroup>
            <SubmitButton
              type="submit"
              disabled={cargando}
            >
              <FaSave className="me-2" />
              {cargando
                ? (modo === "editar" ? 'Actualizando...' : 'Agregando...')
                : (modo === "editar" ? 'Confirmar Cambios' : 'Agregar Producto')
              }
            </SubmitButton>
           
            {modo === "editar" && (
              <CancelButton
                type="button"
                onClick={cancelarEdicion}
              >
                <FaTimes className="me-2" />
                Cancelar
              </CancelButton>
            )}
          </ButtonGroup>
         
          <RequiredNote>(*) Campos obligatorios</RequiredNote>
        </Form>
      </FormCard>
    </FormContainer>
  );
}

export default FormularioProducto;

const FormContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: #f8f9fa;
`;

const FormCard = styled.div`
  max-width: 700px;
  margin: 0 auto;
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
`;

const FormTitle = styled.h2`
  color: #002654;
  font-weight: bold;
  margin-bottom: 1rem;
  font-size: 2rem;
`;

const EditInfo = styled.p`
  color: #666;
  font-style: italic;
  margin-bottom: 1.5rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
`;

const Form = styled.form`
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
  font-weight: bold;
  font-size: 1rem;
`;

const FormInput = styled.input`
  padding: 0.75rem;
  border: 2px solid ${props => props.hasError ? '#ED2939' : '#e0e0e0'};
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ED2939' : '#002654'};
    box-shadow: 0 0 0 0.2rem ${props => props.hasError ? 'rgba(237, 41, 57, 0.25)' : 'rgba(0, 38, 84, 0.25)'};
  }

  &:disabled {
    background: #f0f0f0;
    cursor: not-allowed;
  }
`;

const FormTextarea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid ${props => props.hasError ? '#ED2939' : '#e0e0e0'};
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  transition: all 0.3s ease;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ED2939' : '#002654'};
    box-shadow: 0 0 0 0.2rem ${props => props.hasError ? 'rgba(237, 41, 57, 0.25)' : 'rgba(0, 38, 84, 0.25)'};
  }

  &:disabled {
    background: #f0f0f0;
    cursor: not-allowed;
  }
`;

const InputHint = styled.div`
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
`;

const CharCount = styled.div`
  font-size: 0.85rem;
  color: ${props => props.length > 200 ? '#ED2939' : '#666'};
  margin-top: 0.25rem;
`;

const ErrorMessage = styled.p`
  color: #ED2939;
  margin: 0;
  font-size: 0.9rem;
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
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${props => props.disabled ? 0.6 : 1};

  &:hover:not(:disabled) {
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
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #5a6268;
    transform: translateY(-2px);
  }
`;

const RequiredNote = styled.p`
  color: #666;
  font-size: 0.9rem;
  margin-top: 0.5rem;
  text-align: center;
`;

