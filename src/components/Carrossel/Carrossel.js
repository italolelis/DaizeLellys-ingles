import React from 'react';
import { FaStar } from 'react-icons/fa';

import siteData from '../../data/site.json';
import './Carrossel.css';

const Carrossel = () => {
  const { carrossel } = siteData;

  return (
    <section className="carrossel-template" id="home">
      
      <div className="div-geral-carrossel">
        <picture>
          <source 
            media="(max-width: 800px)" 
            srcSet={process.env.PUBLIC_URL + carrossel.bannerMobile} 
          />
          <img 
            src={process.env.PUBLIC_URL + carrossel.bannerDesktop} 
            alt={carrossel.bannerAlt} 
            className="img-banner"
            fetchPriority="high"
            loading="eager"
          />
        </picture>

        {/* BOTÃO EXCLUSIVO PARA O MOBILE (APARECE SOBRE A FOTO LIMPA) */}
        <div className="mobile-banner-cta">
          <a 
            href={carrossel.linkWhatsappMobile} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-principal-lellys"
          >
            <span>{carrossel.textoBotaoMobile}</span>
            <span className="btn-icone-estrela">
              <FaStar size={11} />
            </span>
          </a>
        </div>
      </div>

    </section>
  );
};

export default Carrossel;