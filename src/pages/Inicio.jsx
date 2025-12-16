import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components';
import { FaTrophy, FaRunning, FaHeartbeat } from 'react-icons/fa';

function Inicio() {
  return (
    <InicioContainer>
      <HeroSection>
        <HeroContent>
          <HeroLogo src="/img/logo.png" alt="TiendaSport" />
          <HeroSubtitle>Tu destino para el equipamiento deportivo</HeroSubtitle>
          <HeroDescription>
            Encuentra todo lo que necesitas para alcanzar tus metas deportivas. 
            Desde ropa y calzado hasta equipos y accesorios de alta calidad.
          </HeroDescription>
          <Link to="/productos">
            <HeroButton>Explorar Productos</HeroButton>
          </Link>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <div className="container">
          <FeaturesTitle>¿Por qué elegir TiendaSport?</FeaturesTitle>
          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>
                <FaTrophy />
              </FeatureIcon>
              <FeatureTitle>Calidad Premium</FeatureTitle>
              <FeatureText>
                Productos de las mejores marcas deportivas del mundo, 
                seleccionados para ofrecerte máximo rendimiento.
              </FeatureText>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon>
                <FaRunning />
              </FeatureIcon>
              <FeatureTitle>Para Todos los Deportes</FeatureTitle>
              <FeatureText>
                Fútbol, running, fitness, tenis, natación y más. 
                Tenemos todo lo que necesitas sin importar tu deporte favorito.
              </FeatureText>
            </FeatureCard>

            <FeatureCard>
              <FeatureIcon>
                <FaHeartbeat />
              </FeatureIcon>
              <FeatureTitle>Mejora tu Rendimiento</FeatureTitle>
              <FeatureText>
                Equipamiento diseñado para ayudarte a alcanzar tus objetivos 
                y mejorar tu rendimiento en cada entrenamiento.
              </FeatureText>
            </FeatureCard>
          </FeaturesGrid>
        </div>
      </FeaturesSection>

      <InfoSection>
        <div className="container">
          <InfoContent>
            <InfoTitle>El Deporte: Más que un Pasatiempo</InfoTitle>
            <InfoText>
              El deporte es una actividad fundamental que trasciende el simple ejercicio físico. 
              Desde tiempos antiguos, las actividades deportivas han sido parte esencial de la 
              cultura humana, promoviendo la salud, el trabajo en equipo y la superación personal.
            </InfoText>
            <InfoText>
              En TiendaSport creemos que el equipamiento adecuado puede hacer la diferencia entre 
              un buen entrenamiento y uno excepcional. Por eso ofrecemos productos de calidad que 
              se adaptan a tus necesidades, ya seas un atleta profesional o alguien que comienza 
              su camino hacia un estilo de vida más activo.
            </InfoText>
            <InfoText>
              Cada producto que ofrecemos ha sido seleccionado pensando en tu comodidad, rendimiento 
              y durabilidad. Porque sabemos que cuando tienes el equipo correcto, puedes alcanzar 
              cualquier meta que te propongas.
            </InfoText>
            <Link to="/servicios">
              <InfoButton>Conocer Más</InfoButton>
            </Link>
          </InfoContent>
        </div>
      </InfoSection>
    </InicioContainer>
  )
}

export default Inicio;

// Styled Components
const InicioContainer = styled.div`
  min-height: 100vh;
  margin-top: 0;
  padding-top: 0;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.2) 100%), 
              url('/img/portada.png') center top/100% auto no-repeat;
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

const HeroLogo = styled.img`
  height: 120px;
  width: auto;
  object-fit: contain;
  margin-bottom: 1.5rem;
  filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.5));

  @media (max-width: 768px) {
    height: 80px;
  }
`;

const HeroSubtitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  line-height: 1.6;
  opacity: 0.95;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const HeroButton = styled.button`
  background: white;
  color: #002654;
  border: none;
  padding: 15px 40px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    background: #FFD700;
  }
`;

const FeaturesSection = styled.section`
  padding: 80px 20px;
  background: #f8f9fa;
`;

const FeaturesTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #002654;
  margin-bottom: 3rem;
  font-weight: bold;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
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

const FeatureIcon = styled.div`
  font-size: 3rem;
  color: #002654;
  margin-bottom: 1.5rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  color: #002654;
  margin-bottom: 1rem;
  font-weight: bold;
`;

const FeatureText = styled.p`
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
  text-align: center;
`;

const InfoTitle = styled.h2`
  font-size: 2.5rem;
  color: #002654;
  margin-bottom: 2rem;
  font-weight: bold;
`;

const InfoText = styled.p`
  font-size: 1.1rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  text-align: left;
`;

const InfoButton = styled.button`
  background: linear-gradient(135deg, #002654 0%, #0055A4 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 38, 84, 0.3);
  }
`;

