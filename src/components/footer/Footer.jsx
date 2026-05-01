import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FooterContainer, SocialLinks, Copyright } from './style';

function Footer() {
    return (
        <FooterContainer>
            <SocialLinks>
                <a href="https://github.com/YuriSBessa" target="_blank" rel="noreferrer">
                    <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/yuri-seixas-bessa-47537827b" target="_blank" rel="noreferrer">
                    <FaLinkedin />
                </a>
                <a href="mailto:yuriseixasbessa@gmail.com">
                    <FaEnvelope />
                </a>
            </SocialLinks>

            <Copyright>
                &copy; {new Date().getFullYear()} | Desenvolvido por Yuri Seixas Bessa
            </Copyright>
        </FooterContainer>
    )
}

export default Footer;