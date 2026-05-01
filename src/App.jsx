import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from "styled-components"
import { theme } from "./styles/theme"
import { GlobalStyle } from "./styles/GlobalStyles"

import Layout from './components/layout/Layout';
import Home from './pages/home/Home';
import Projetos from './pages/projetos/Projetos'
import Sobre from './pages/sobre/Sobre';
import Paises from './pages/paises/paises';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle/>
        <Router>
            <Routes>
              <Route path="/" element={<Layout/>}>
                <Route index element={<Home />} />
                <Route path="projetos" element={<Projetos />} />
                <Route path="sobre" element={<Sobre />} />
                <Route path="exemplos" element={<Paises />}/>
              </Route>
            </Routes>
        </Router>
    </ThemeProvider>
  )
}

export default App
