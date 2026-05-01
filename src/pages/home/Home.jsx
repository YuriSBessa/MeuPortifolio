import { HomeContainer, Content, PhotoContainer, TechSlider, TechIcon } from './style';
import fotoPerfil from '../../assets/Yuri.jpeg'
import { SiSpringboot, SiDotnet, SiPostgresql, SiJavascript, SiReact, SiPython } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { FaJava, FaCss3Alt, FaHtml5 } from 'react-icons/fa';

function Home() {
    return (
        <>
            <HomeContainer>
                <Content>
                    <span>Bem-vindo ao meu portfólio</span>
                    <h1>Olá, eu sou o <strong>Yuri Seixas Bessa</strong></h1>
                    <p>
                        Desenvolvedor focado em soluções de Back-end robustas.
                        Transformando lógica complexa em APIs eficientes.
                    </p>
                    <button onClick={() => window.location.href = '/projetos'}>
                        Ver Meus Projetos
                    </button>

                    <PhotoContainer>
                        <img src={fotoPerfil} alt="Foto de Yuri Seixas Bessa" />
                    </PhotoContainer>
                </Content>
            </HomeContainer>

            <TechSlider>
                <div className='slide-track'>
                    <TechIcon><FaJava title="Java" /></TechIcon>
                    <TechIcon><SiSpringboot title="Spring Boot" /></TechIcon>
                    <TechIcon><TbBrandCSharp title="C#" /></TechIcon>
                    <TechIcon><SiDotnet title="ASP .NET" /></TechIcon>
                    <TechIcon><SiPostgresql title="SQL" /></TechIcon>
                    <TechIcon><FaHtml5 title="HTML5" /></TechIcon>
                    <TechIcon><FaCss3Alt title="CSS3" /></TechIcon>
                    <TechIcon><SiJavascript title="JavaScript" /></TechIcon>
                    <TechIcon><SiReact title="React" /></TechIcon>
                    <TechIcon><SiPython title="Python" /></TechIcon>

                    <TechIcon><FaJava /></TechIcon>
                    <TechIcon><SiSpringboot /></TechIcon>
                    <TechIcon><TbBrandCSharp /></TechIcon>
                    <TechIcon><SiDotnet /></TechIcon>
                </div>
            </TechSlider>
        </>
    )
}

export default Home