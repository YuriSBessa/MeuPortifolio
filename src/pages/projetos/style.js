import styled from "styled-components"

export const ProjectsContainer = styled.section `
    padding: 4rem 10%;
    min-height: 100vh;
    background-color: ${props => props.theme.colors.background};

    span {
        color: ${props => props.theme.colors.primary};
        font-family: ${props => props.theme.fonts.code};
        text-transform: uppercase;
    }

    h1 {
        font-size: 2.5rem;
        margin-bottom: 3rem;
    }
`

export const Grid = styled.div `
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
`

export const Card = styled.div `
    background: ${props => props.theme.colors.surface};
    padding: 2rem;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: transform 0.3s ease, border-color 0.3s ease;

    &:hover {
        transform: translateY(-10px);
        border-color: ${props => props.theme.colors.primary};
    }

    h3 { margin-bottom: 1rem; color: ${props => props.theme.colors.primary}; }
    p { font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.5rem; height: 60px; }

    .link {
        display: flex;
        gap: 1.5rem;

        a {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: ${props => props.theme.colors.text};
            text-decoration: none;
            font-size: 0.9rem;
            &:hover { color: ${props => props.theme.colors.primary}; }
        }
    }
`

export const TagContainer = styled.div `
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;

    span {
        background: rgba(56, 189, 248, 0.1);
        color: ${props => props.theme.colors.primary};
        padding: 4px 10px;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: bold;
    }
`