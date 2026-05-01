import styled from "styled-components";

export const CountriesGrid = styled.div `
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
`

export const CountryCard = styled.div `
    background: ${props => props.theme.colors.surface};
    padding: 1.5rem;
    border-radius: 8px;
    border: 1px solid rgba(56, 189, 248, 0.2);

    h3: {
        color: ${props => props.theme.colors.primary};
        margin-bottom: 1rem;
        font-size: 1.1rem;
    }

    .coords {
        display: flex;
        flex-direction: column;
        font-family: ${props => props.theme.fonts.code};
        font-size: 0.85rem;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }

    .iso {
        font-size: 0.7rem;
        text-transform: uppercase;
        background: rgba(255, 255, 255, 0.1);
        padding: 2px 6px;
        border-radius: 4px;
    }
`