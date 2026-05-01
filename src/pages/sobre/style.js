import styled from "styled-components"

export const AboutContainer = styled.section `
    padding: 4rem 10%;
    min-height: 100vh;
    background-color: ${props => props.theme.colors.background};

    span {
        color: ${props => props.theme.colors.primary};
        font-family: ${props => props.theme.fonts.code};
        text-transform: uppercase;
        display: block;
    }

    h1 {
        font-size: 2.5rem;
        margin-bottom: 3rem;
    }

    @media (max-width: 768px) {
        padding: 2rem 5%;
    }
`

export const AboutContent = styled.div `
    display: flex;
    gap: 4rem;
    align-items: flex-start;

    @media (max-width: 900px) {
        flex-direction: column;
        gap: 2rem;
    }
`

export const Bio = styled.div `
    flex: 2;

    p {
        font-size: 1.1rem;
        line-height: 1.8;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.colors.text};
        opacity: 0.9;

        strong {
            color: ${props => props.theme.colors.primary};
        }
    }
`

export const InfoGrid = styled.div `
    flex: 1;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    background: ${props => props.theme.colors.surface};
    padding: 2rem;
    border-radius: 8px;
    border-left: 4px solid ${props => props.theme.colors.primary};
`

export const StatItem = styled.div `
    strong {
        display: block;
        font-size: 0.9rem;
        color: ${porps => porps.theme.colors.primary};
        margin-bottom: 0.3rem;
    }
    p {
        font-size: 1rem;
        font-weight: 500;
    }
`