import { AboutContainer, AboutContent, Bio, InfoGrid, StatItem } from './style';

function Sobre() {
    return (
        <AboutContainer>
            <span>Minha História</span>
            <h1>Sobre Mim</h1>

            <AboutContent>
                <Bio>
                    <p>
                        Olá, meu nome é <strong>Yuri</strong>. Sou um entusiasta da tecnologia e, desde pequeno, minha curiosidade me levava a questionar como os jogos eram criados e qual a lógica por trás de cada software. 
                        Essa paixão natural me guiou até a Engenharia da Computação, onde transformei essa curiosidade em habilidade técnica.
                    </p>
                    <p>
                        Hoje, minha jornada foca no domínio de ecossistemas robustos como <strong>Java (Spring)</strong> e conhecimentos em <strong>.NET (C#)</strong>. Para mim, o código vai muito além de apenas funcionar; ele deve ser uma solução legível, performática e, acima de tudo, sustentável.
                    </p>
                    <p>
                        Quando não estou desenvolvendo, continuo explorando o vasto mundo da computação. Sou movido pelo desafio de entender o que acontece 'debaixo do capô', buscando sempre aprofundar meus conhecimentos em arquitetura e eficiência.
                    </p>
                </Bio>

                <InfoGrid>
                    <StatItem>
                        <strong>Localização</strong>
                        <p>Brasil, Balneario Piçarras - SC (Remoto / Presencial)</p>
                    </StatItem>
                    <StatItem>
                        <strong>Educação</strong>
                        <p>Engenharia da Computação</p>
                    </StatItem>
                    <StatItem>
                        <strong>Foco Atual</strong>
                        <p>Desenvolvimento de Software</p>
                    </StatItem>
                    <StatItem>
                        <strong>Interesses</strong>
                        <p>APIs, Banco de Dados, Segurança e Redes</p>
                    </StatItem>
                </InfoGrid>
            </AboutContent>
        </AboutContainer>
    )
}

export default Sobre