import "./Hero.css"
export default function Hero() {
    return(
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">BEM VINDO à</h1>
                <h2 className="hero-subtitle">Quintiliano´s Café</h2>
                <h2 className="hero-phrase">A sofisticaão dos cafés gourmet 
                que encantam em cada gole.
                </h2>
                <p className="hero-description">
                    Nossos cafés são feitos com ingredientes 
                    selecionados, com muito carinho e aquele sabor irresistivel que 
                    conquista a cada gole.
                </p>
            </div>
            <div className="hero-image">
                <img src="cafe.jpg" alt="cafe" />
            </div>
        </section>
    );
}