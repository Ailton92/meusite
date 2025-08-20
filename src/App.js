import styled from 'styled-components';
import { GlobalStyle } from './styles/StyledComponents';

// Componentes estilizados
const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
  padding-bottom: 80px; /* Espaço para o footer */
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%);
  color: white;
  padding: 60px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;

  @media (min-width: 768px) {
    padding: 100px 20px;
  }
`;

const HeroTitle = styled.h1`
  font-size: 2.2rem;
  margin-bottom: 15px;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.3);
  color: #ffffff;

  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto 30px;
  line-height: 1.6;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  max-width: 600px;
  border-radius: 8px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  margin: 30px auto;
  display: block;
`;

const ContentSection = styled.section`
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;

  @media (min-width: 768px) {
    padding: 60px 40px;
  }
`;

const SectionTitle = styled.h2`
  color: #1b5e20;
  text-align: center;
  margin-bottom: 30px;
  font-size: 1.8rem;

  @media (min-width: 768px) {
    font-size: 2.2rem;
  }
`;

const SectionText = styled.div`
  font-size: 1rem;
  line-height: 1.8;
  color: #333;
  margin-bottom: 40px;

  p {
    margin-bottom: 20px;
  }

  @media (min-width: 768px) {
    font-size: 1.1rem;
    columns: 2;
    column-gap: 40px;
  }
`;

const CtaButton = styled.button`
  background-color: #ff5722;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.2rem;
  border-radius: 50px;
  cursor: pointer;
  display: block;
  margin: 0 auto;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: #e64a19;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Footer = styled.footer`
  background: linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%);
  color: white;
  text-align: center;
  padding: 20px 0;
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.1);
  font-size: 0.9rem;
`;

function App() {
  const handleHelpClick = () => {
    alert('Obrigado pelo seu interesse em ajudar! Em breve entraremos em contato.');
  };

  return (
    <AppWrapper>
      <GlobalStyle />
      <MainContent>
        <HeroSection>
          <HeroTitle>Verde Urbano</HeroTitle>
          <HeroSubtitle>
            Plante uma Vida, Colha um Futuro
          </HeroSubtitle>
          <HeroImage
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Mãos plantando uma árvore"
            loading="lazy"
          />
        </HeroSection>

        <ContentSection>
          <SectionTitle>Sobre o Projeto</SectionTitle>
          <SectionText>
            <p>
              Nosso projeto "Verde Urbano" tem como objetivo transformar as cidades em ambientes mais saudáveis e sustentáveis através do plantio de árvores nativas em áreas urbanas.
            </p>
            <p>
              Desde 2015, já plantamos mais de 50.000 árvores em 15 cidades diferentes, envolvendo mais de 10.000 voluntários.
            </p>
            <p>
              Com sua ajuda, podemos fazer ainda mais! Participe como voluntário em nossos mutirões de plantio ou faça uma doação para manutenção das mudas.
            </p>
          </SectionText>

          <CtaButton onClick={handleHelpClick}>Quero Ajudar</CtaButton>
        </ContentSection>
      </MainContent>

      <Footer>
        ONG SENAI • ongsenai@gmail.com
        <br />
        Todos os direitos reservados © {new Date().getFullYear()}
      </Footer>
    </AppWrapper>
  );
}

export default App;