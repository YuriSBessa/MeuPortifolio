import styled from 'styled-components';

export const FooterContainer = styled.footer `
    display: flex;
    flex-direction: column;
    align-item: center;
    justify-content: center;
    padding: 2rem;
    background-color: ${props => props.theme.colors.surface};
    border-top: 1px solid ${props => props.theme.colors.primary}
    color: ${props => props.theme.colors.text};
    margin-top: auto;
`

export const SocialLinks = styled.div `
    display: flex; 
    gab: 1.5rem;
    margin-bottom: 1rem;

    a {
        color: ${props => props.theme.colors.secondary};
        font-size: 1.5rem;
        transition: all 0.3 ease;

        &:hover {
            color: ${props => props.theme.colors.primary};
            transform: translateY(-3px);
        }
    }
`

export const Copyright = styled.p`
  font-size: 0.9rem;
  font-family: ${props => props.theme.fonts.code};
  opacity: 0.7;
`;