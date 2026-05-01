import { useState, useEffect } from 'react'
import api from '../../services/api'
import { CountriesGrid, CountryCard } from './style';

function Paises() {
    const [countries, setCountries] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.get('/positions')
            .then(response => {
                setCountries(response.data.data)
                setLoading(false)
            })
            .catch(error => {
                console.error("Erro ao buscar países:", error);
                setLoading(false)
            })
    }, [])

    if (loading) return <p>Carregando cordenadas globais...</p>

    return (
        <section style={{ padding: '4rem 10%' }}>
            <h2>Explorador de coordenadas</h2>
            <CountriesGrid>
                {countries.slice(0, 120).map(country => (
                    <CountryCard key={country.iso2}>
                        <h3>{country.name}</h3>
                        <div className='coords'>
                            <span><strong>Lat:</strong> {country.lat}</span>
                            <span><strong>Long:</strong> {country.long}</span>
                        </div>
                        <span className='iso'>ISO: {country.iso2}</span>
                    </CountryCard>
                ))}
            </CountriesGrid>
        </section>
    )
}

export default Paises