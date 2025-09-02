import "./Cards.css"
import { produto } from "./Produto"


export default function Cards(){
        return(
            <section className="cards-section">
                <h1 className="cards-title">Nosso Cardapio</h1>
                <main className="cards-container">
                    {produto.map((product, index)=>(
                        <div key={index} className="card">
                           <div className="card-img-warper">
                            <img className="card-image" src={product.image} alt={product.title} />
                           </div>
                           <div className="card-content">
                            <div>
                                <h3 className="card-title">{product.title}</h3>
                                <p className="card-description">{product.description}</p>
                            </div>
                            <button className="card-button">Comprar :</button>
                           </div>
                        </div>
                    ))}
                </main>
            </section>