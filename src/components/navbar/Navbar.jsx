import { Link, NavLink } from "react-router-dom";
import { NavContainer, NavLinkStyled } from "./style";

function Navbar() {
    return (
        <NavContainer>
            <h2 style={{color: '#38bdf8'}}>Yuri Portifólio</h2>
            <div> 
                <NavLinkStyled to="/">Home</NavLinkStyled>
                <NavLinkStyled to="/projetos" style={{marginLeft: '20px'}}>Projetos</NavLinkStyled>
                <NavLinkStyled to="/sobre" style={{marginLeft: '20px'}}>Sobre mim</NavLinkStyled>
                <NavLinkStyled to="/exemplos" style={{marginLeft: '20px'}}>Exemplos</NavLinkStyled>
            </div>
        </NavContainer>
    )
}

export default Navbar