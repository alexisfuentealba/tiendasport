import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components';
import { FaShippingFast, FaHeadset, FaShieldAlt, FaUndo } from 'react-icons/fa';

function Servicios() {
  return (
    <ServiciosContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Nuestros Servicios</HeroTitle>
          <HeroSubtitle>Todo lo que necesitas para tu experiencia deportiva</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <ServicesSection>
        <div className="container">
          <ServicesGrid>
            <ServiceCard>
              <ServiceIcon>
                <FaShippingFast />
              </ServiceIcon>
              <ServiceTitle>Envío Rápido</ServiceTitle>
              <ServiceText>
                Realizamos envíos a todo el país con entregas rápidas y seguras. 
                Tu equipamiento deportivo llegará en perfectas condiciones y en el menor tiempo posible.
              </ServiceText>
            </ServiceCard>

            <ServiceCard>
              <ServiceIcon>
                <FaHeadset />
              </ServiceIcon>
              <ServiceTitle>Atención Personalizada</ServiceTitle>
              <ServiceText>
                Nuestro equipo de expertos está disponible para asesorarte en la elección 
                del mejor producto según tus necesidades y objetivos deportivos.
              </ServiceText>
            </ServiceCard>

            <ServiceCard>
              <ServiceIcon>
                <FaShieldAlt />
              </ServiceIcon>
              <ServiceTitle>Garantía de Calidad</ServiceTitle>
              <ServiceText>
                Todos nuestros productos cuentan con garantía oficial del fabricante. 
                Trabajamos solo con marcas reconocidas y de confianza.
              </ServiceText>
            </ServiceCard>

            <ServiceCard>
              <ServiceIcon>
                <FaUndo />
              </ServiceIcon>
              <ServiceTitle>Devoluciones Fáciles</ServiceTitle>
              <ServiceText>
                Si no estás satisfecho con tu compra, puedes devolver el producto 
                dentro de los primeros 30 días. Proceso simple y sin complicaciones.
              </ServiceText>
            </ServiceCard>
          </ServicesGrid>
        </div>
      </ServicesSection>

      <InfoSection>
        <div className="container">
          <InfoContent>
            <InfoTitle>El Deporte: Una Pasión que Nos Une</InfoTitle>
            <InfoText>
              El deporte es mucho más que actividad física; es una forma de vida que conecta 
              personas, culturas y generaciones. Desde los antiguos Juegos Olímpicos en Grecia 
              hasta las competencias modernas, el deporte ha sido un lenguaje universal que 
              trasciende barreras.
            </InfoText>
            <InfoText>
              En TiendaSport entendemos que cada atleta, desde el principiante hasta el profesional, 
              tiene necesidades únicas. Por eso ofrecemos una amplia gama de productos que se adaptan 
              a diferentes disciplinas deportivas: fútbol, running, fitness, natación, tenis, 
              ciclismo y muchas más.
            </InfoText>
            <InfoText>
              Nuestro compromiso es brindarte no solo productos de calidad, sino también el 
              conocimiento y la experiencia necesarios para que encuentres exactamente lo que 
              buscas. Creemos que el equipamiento adecuado puede ser la diferencia entre 
              alcanzar tus metas o quedarte corto.
            </InfoText>
            <InfoText>
              Ya sea que estés comenzando tu viaje deportivo o seas un atleta experimentado, 
              en TiendaSport encontrarás todo lo necesario para potenciar tu rendimiento y 
              disfrutar al máximo de tu deporte favorito.
            </InfoText>
            <BackButton to="/">
              Volver al Inicio
            </BackButton>
          </InfoContent>
        </div>
      </InfoSection>
    </ServiciosContainer>
  )
}

export default Servicios;

// Styled Components
const ServiciosContainer = styled.div`
  min-height: 100vh;
  margin-top: 0;
  padding-top: 0;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.2) 100%), 
              url('/img/portada1.png') center top/100% auto no-repeat;
  color: white;
  padding: 180px 20px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: -80px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(%23grid)"/></svg>');
    opacity: 0.1;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 300;
  opacity: 0.95;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const ServicesSection = styled.section`
  padding: 80px 20px;
  background: #f8f9fa;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ServiceCard = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px rgba(0, 38, 84, 0.2);
  }
`;

const ServiceIcon = styled.div`
  font-size: 3rem;
  color: #002654;
  margin-bottom: 1.5rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  color: #002654;
  margin-bottom: 1rem;
  font-weight: bold;
`;

const ServiceText = styled.p`
  color: #666;
  line-height: 1.6;
  font-size: 1rem;
`;

const InfoSection = styled.section`
  padding: 80px 20px;
  background: white;
`;

const InfoContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const InfoTitle = styled.h2`
  font-size: 2.5rem;
  color: #002654;
  margin-bottom: 2rem;
  font-weight: bold;
  text-align: center;
`;

const InfoText = styled.p`
  font-size: 1.1rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 1.5rem;
`;

const BackButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  margin-top: 2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

