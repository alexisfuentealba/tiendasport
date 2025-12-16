import React from 'react'
import styled from 'styled-components';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterLogo>
            <FooterLogoImage src="/img/logo.png" alt="TiendaSport" />
          </FooterLogo>
          <FooterText>
            Tu destino para el equipamiento deportivo de calidad.
          </FooterText>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Enlaces</FooterTitle>
          <FooterLinks>
            <FooterLink href="/">Inicio</FooterLink>
            <FooterLink href="/productos">Productos</FooterLink>
            <FooterLink href="/servicios">Servicios</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Síguenos</FooterTitle>
          <SocialLinks>
            <SocialLink href="#" aria-label="Facebook">
              <FaFacebook />
            </SocialLink>
            <SocialLink href="#" aria-label="Instagram">
              <FaInstagram />
            </SocialLink>
            <SocialLink href="#" aria-label="Twitter">
              <FaTwitter />
            </SocialLink>
          </SocialLinks>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <FooterText>
          Desarrollado por: @alexis | © 2025 TiendaSport. Todos los derechos reservados.
        </FooterText>
      </FooterBottom>
    </FooterContainer>
  )
}

export default Footer;

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #001122 0%, #003366 100%);
  color: white;
  padding: 3rem 1rem 1rem;
  margin-top: 4rem;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FooterLogo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const FooterLogoImage = styled.img`
  height: 35px;
  width: auto;
  object-fit: contain;
`;

const FooterTitle = styled.h3`
  font-size: 0.85rem;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
`;

const FooterText = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  line-height: 1.7;
  letter-spacing: 0.01em;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FooterLink = styled.a`
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 0.9rem;
  letter-spacing: 0.01em;
  transition: all 0.3s ease;

  &:hover {
    color: #FFD700;
    transform: translateX(5px);
    font-weight: 500;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled.a`
  color: white;
  font-size: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    color: #FFD700;
    transform: scale(1.2);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1rem;
  text-align: center;
`;

