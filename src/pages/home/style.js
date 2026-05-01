import styled, { keyframes } from "styled-components";

const scroll = keyframes `
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-250px * 10)); }
`

export const HomeContainer = styled.section `
    display: flex;
    align-item: center;
    justify-content: space-between;
    min-height: 70vh;
    padding: 0 10%;
    gap: 50px;

    background: linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), 
                url('/src/assets/Escritorio.jpg');

    background-size: cover;
    background-position: center;

    @media(max-width: 768px) {
        flex-direction: column;
        text-align: center;
        padding: 2rem 5%;
        min-height: auto;
    }
`

export const Content = styled.div `
    flex: 1;

    span: {
        color: ${props => props.theme.colors.primary};
        font-family: ${props => props.theme.fonts.code};
        letter-spacing: 2px;
        text-transform: uppercase;
        display: block;
        margin-bottom: 10px;
    }

    h1 {
        font-size: 3rem;
        color: #fff;
        strong { color: ${props => props.theme.colors.primary}; }
    }

    p { margin-bottom: 2rem; color: #fff; opacity: 0.8; }

    button {
        padding: 12px 24px;
        background-color: transparent;
        border: 2px solid ${props => props.theme.colors.primary};
        color: ${props => props.theme.colors.primary};
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
            background-color: ${props => props.theme.colors.primary};
            color: #fff;
            box-shadow: 0 0 15px ${props => props.theme.colors.primary};
        }
    }
`

export const PhotoContainer = styled.div `
    flex: 1;
    display: flex;
    justify-content: center;

    img {
        width: 300px;
        heigth: 300px;
        border-radius: 50%;
        border: 5px solid ${props => props.theme.colors.surface};
        outline: 3px solid ${props => props.theme.colors.primary};
        object-fit: cover;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }
`

export const TechSlider = styled.div `
    background: ${props => props.theme.colors.surface};
    padding: 20px;
    overflow: hidden;
    position: relative;
    border-top: 1px solid ${props => props.theme.colors.primary};

    .slide-track {
        display: flex;
        width: calc(250px * 14)
        animation: ${scroll} 40s linear infinit;
    }
`

export const TechIcon = styled.div `
    width: 250px;
    display: flex;
    justify-content: center;
    align-items: center;
    svg {
        font-size: 3rem;
        color: ${props => props.theme.colors.text};
        opacity: 0.6;
        transition: 0.3s;
        &:hover {
            opacity: 1;
            color: ${props => props.theme.colors.primary};
            transform: scale(1.2);
        }
    }
`