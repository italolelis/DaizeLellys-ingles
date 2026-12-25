import React from 'react';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaStar } from 'react-icons/fa';

import siteData from '../../data/site.json';
import './Comentarios.css';

function Comentarios() {
  const { comentarios } = siteData;

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1200 },
      items: 3
    },
    desktop: {
      breakpoint: { max: 1200, min: 850 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 850, min: 580 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 580, min: 0 },
      items: 1
    }
  };

  return (
    <section className="comentarios-secao">
      <div className="comentarios-container">
        
        {/* TÍTULO E SUBTÍTULO DE ALTA CONVERSÃO */}
        <div className="comentarios-header">
          <span className="comentarios-tag">{comentarios.tag}</span>
          <h2>{comentarios.titulo}</h2>
          <p>{comentarios.subtitulo}</p>
        </div>

        {/* CARROSSEL DE DEPOIMENTOS */}
        <Carousel 
          responsive={responsive} 
          className="comments-carrossel" 
          infinite={true} 
          autoPlay={true}
          autoPlaySpeed={5000}
          keyBoardControl={true}
          customTransition="transform 500ms ease-in-out"
          transitionDuration={500}
          containerClass="carousel-container"
        >
          {comentarios.lista.map((comentario, index) => (
            <div className="card-comentarios" key={index}>
              
              {/* ESTRELAS DE AVALIAÇÃO (5/5) */}
              <div className="depoimento-estrelas">
                {[...Array(5)].map((_, starIndex) => (
                  <FaStar key={starIndex} size={14} color="#d4af37" />
                ))}
              </div>

              {/* MENSAGEM / DEPOIMENTO */}
              <p className="depoimento-texto">"{comentario.comment}"</p>

              {/* FOTO E DADOS DO ALUNO */}
              <div className="aluno-header">
                <img 
                  src={process.env.PUBLIC_URL + comentario.image} 
                  className="aluno-foto" 
                  alt={`Aluno ${comentario.name}`} 
                />
                <div className="aluno-info">
                  <h4 className="nome-aluno">{comentario.name}</h4>
                  <p className="estado-aluno">{comentario.state}</p>
                </div>
              </div>

            </div>
          ))}
        </Carousel>

      </div>
    </section>
  );
}

export default Comentarios;