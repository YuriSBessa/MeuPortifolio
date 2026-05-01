import { ProjectsContainer, Grid, Card, TagContainer } from './style';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function Projetos() {
    const meusProjetos = [
        {
            id: 1,
            title: "WalletXPress",
            description: "Esse projeto foi criado com o intuito de Testar o funcionamento da transferencia de dinheiro e para testar novas funcionalidades do ASP.NET",
            tags: ["C#", "ASP.NET", "SQLServer", "EntityFramework", "Identity"],
            github: "https://github.com/YuriSBessa/WalletXPress",
            demo: "#"
        },
        {
            id: 2,
            title: "CineBooking",
            description: "Esse foi um projeto criado para simular um agendamento de sessão de cinema em Springboot",
            tags: ["Java", "Springboot", "Postgresql", "JPA", "SpringSecurity"],
            github: "https://github.com/YuriSBessa/CineBooking",
            demo: "#"
        },
        {
            id: 3,
            title: "ReadersVerse",
            description: "Esse foi um projeto criado para simular uma biblioteca online em Angular, projeto criado como teste final de um curso de C# na Apex em Blumenau",
            tags: ["HTML", "CSS", "Javascript", "Angular", "Typescript"],
            github: "https://github.com/YuriSBessa/ReadersVerse",
            demo: "#"
        },
        {
            id: 4,
            title: "ReadersVerseAPI",
            description: "Essa é a API do projeto da biblioteca online",
            tags: ["C#", "ASP.NET", "SQLServer", "EntityFramework", "Identity"],
            github: "https://github.com/YuriSBessa/ReadersVerseAPI",
            demo: "#"
        }
    ]

    return (
        <ProjectsContainer>
            <span>Meu Trabalho</span>
            <h1>Projetos Selecionados</h1>

            <Grid>
                {meusProjetos.map(projetos => (
                    <Card key={projetos.id}>
                        <h3>{projetos.title}</h3>
                        <p>{projetos.description}</p>

                        <TagContainer>
                            {projetos.tags.map(tag => <span key={tag}>{tag}</span>)}
                        </TagContainer>

                        <div className="link">
                            <a href={projetos.github} target="_blank" rel="noreferrer">
                                <FaGithub />
                            </a>
                            {/* <a href={projetos.demo} target="_blank" rel="noreferrer">
                                <FaExternalLinkAlt />
                            </a> */}
                        </div>
                    </Card>
                ))}
            </Grid>
        </ProjectsContainer>
    )
}

export default Projetos