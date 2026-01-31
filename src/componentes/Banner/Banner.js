import { Fragment } from 'react/jsx-runtime'
import './Banner.css'

export const Banner = () => {
    //JSX react le a parte de baixo e transforma parece html mas nao é
    return (
        <> 
             <header className="banner">
                <img src="/imagens/banner.png"alt="banner principal da pagina"/>
            </header>
        </>
        
    )
}

