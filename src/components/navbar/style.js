import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const NavContainer = styled.nav `
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 5%;
    background-color: ${props => props.theme.colors.surface};
    border-bottom: 2px solid ${props => props.theme.colors.primary};
`

export const NavLinkStyled = styled(Link)`
  color: ${props => props.theme.colors.text};
  text-decoration: none;
  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;