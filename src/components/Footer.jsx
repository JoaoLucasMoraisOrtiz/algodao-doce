import styled from 'styled-components'
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa'

const Foot = styled.footer`
  background: ${({ theme }) => theme.colors.black};
  padding: 64px 32px 32px;
  border-top: 1px solid rgba(255,255,255,0.06);
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

const TopBar = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 60px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  margin-bottom: 28px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`

const BrandCol = styled.div``

const LogoWrap = styled.div`
  display: inline-flex;
  padding: 10px 14px;
  border-radius: 6px;
  margin-bottom: 20px;
`

const LogoImage = styled.img`
  width: 170px;
  height: 64px;
  display: block;
  object-fit: cover;
  object-position: center;
  filter: brightness(0) invert(1);
`

const BrandDesc = styled.p`
  font-size: 1rem;
  color: #fff;
  line-height: 1.7;
  max-width: 260px;
  margin-bottom: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1rem;
  }
`

const SocialRow = styled.div`
  display: flex;
  gap: 8px;
`

const SocialIcon = styled.a`
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1rem;
  transition: all 0.25s;

  &:hover {
    background: ${({ theme }) => theme.colors.orange};
    border-color: ${({ theme }) => theme.colors.orange};
    color: #fff;
    transform: translateY(-2px);
  }
`

const Col = styled.div``

const ColTitle = styled.h4`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #fff;
  font-weight: 600;
  margin-bottom: 20px;
`

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const NavItem = styled.li`
  a {
    font-size: 1rem;
    color: #fff;
    text-decoration: none;
    transition: color 0.25s;

    &:hover { color: ${({ theme }) => theme.colors.white}; }
  }
`

const ContactList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

const ContactItem = styled.li`
  display: flex;
  gap: 10px;
  align-items: flex-start;

  svg { color: ${({ theme }) => theme.colors.orange}; flex-shrink: 0; margin-top: 2px; }

  span {
    font-size: 1rem;
    color: #fff;
    line-height: 1.55;
  }
`

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`

const Copyright = styled.p`
  font-size: 1rem;
  color: #fff;
`

const OrangeTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.orange};
  font-weight: 600;
  opacity: 0.6;
`

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#acervo', label: 'Acervo' },
  { href: '#ocasioes', label: 'Ocasiões' },
  { href: '#historia', label: 'Nossa História' },
  { href: '#contato', label: 'Contato' },
]

export default function Footer() {
  return (
    <Foot>
      <Container>
        <TopBar>
          <BrandCol>
            <LogoWrap>
              <LogoImage src="/LogoPreta.webp" alt="Algodão Doce Noivas" loading="lazy" decoding="async" />
            </LogoWrap>
            <BrandDesc>Realizando sonhos, um vestido de cada vez. Mais de 30 anos de dedicação ao bem vestir.</BrandDesc>
            <SocialRow>
              <SocialIcon href="https://www.instagram.com/algodaodocenoivasitapira" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </SocialIcon>
              <SocialIcon href="https://www.facebook.com/algodaodocenoivasitapira" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebook />
              </SocialIcon>
              <SocialIcon href="https://wa.me/5519996141072" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp />
              </SocialIcon>
            </SocialRow>
          </BrandCol>

          <Col>
            <ColTitle>Navegação</ColTitle>
            <NavList>
              {navLinks.map((link) => (
                <NavItem key={link.href}><a href={link.href}>{link.label}</a></NavItem>
              ))}
            </NavList>
          </Col>

          <Col>
            <ColTitle>Contato</ColTitle>
            <ContactList>
              <ContactItem>
                <FaWhatsapp size={18} />
                <span>(19) 99614-1072</span>
              </ContactItem>
              <ContactItem>
                <FaInstagram size={18} />
                <span>@algodaodocenoivasitapira</span>
              </ContactItem>
            </ContactList>
          </Col>
        </TopBar>

        <BottomBar>
          <Copyright>© {new Date().getFullYear()} Algodão Doce Noivas e Festas. Todos os direitos reservados.</Copyright>
          <OrangeTag>Itapira · SP</OrangeTag>
        </BottomBar>
      </Container>
    </Foot>
  )
}

