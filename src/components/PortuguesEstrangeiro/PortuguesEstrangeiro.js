import React from 'react';
import './PortuguesEstrangeiro.css';
import { FaStar } from "react-icons/fa";

import siteData from '../../data/site.json';

const PortugueseEstrangeiro = () => {
  const portugues = siteData?.portuguesEstrangeiro || {};
  const caracteristicas = Array.isArray(portugues.caracteristicas)
    ? portugues.caracteristicas
    : [];
  const publicUrl = process.env.PUBLIC_URL || '';

  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${publicUrl}${normalizedPath}`;
  };

  return (
    <section className="secao-portugues" id="portugues-estrangeiros">
      <div className="container-conteudo">
        <div className="texto-box">
          
          {/* Imagem do título */}
          {portugues.tituloImagem && (
            <img
              src={resolvePublicAsset(portugues.tituloImagem)}
              alt={portugues.tituloImagemAlt || "Brasil: Cores da Vida"}
              className="titulo-imagem"
            />
          )}
          
          <h2 className="subtitulo-secao">{portugues.subtitulo || ""}</h2>
        
          <p className="descricao-secao">
            {portugues.descricaoAntes || ""}{' '}
            {portugues.descricaoDestaque && (
              <span className="destaque-texto">{portugues.descricaoDestaque}</span>
            )}
            {portugues.descricaoDepois || ""}
          </p>

          {/* ÍCONES DE CARACTERÍSTICAS */}
          <div className="caracteristicas-container">
            {caracteristicas.map((item, index) => (
              <div className="card-caracteristica" key={index}>
                {item?.imagem && (
                  <img
                    src={resolvePublicAsset(item.imagem)}
                    alt={item.titulo || "Característica"}
                    className="container-imagem"
                  />
                )}
                <p className="texto-caracteristica">{item?.titulo || ""}</p>
                <p className="subtexto-caracteristica">{item?.subtexto1 || ""}</p>
                <p className="subtexto-caracteristica">{item?.subtexto2 || ""}</p>
              </div>
            ))}
          </div>

          {/* BOTÃO CTA CENTRALIZADO */}
          {portugues.ctaTexto && portugues.ctaLinkWhatsapp && (
            <div className="portugues-cta-container">
              <a 
                href={portugues.ctaLinkWhatsapp}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-principal-lellys"
              >
                <span>{portugues.ctaTexto}</span>
                <span className="btn-icone-estrela"><FaStar size={16}/></span>
              </a>
            </div>
          )}

        </div>
      </div>

      <div className="transicao-portugues-rodape">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="svg-curva-puro"
        >
          {/* Preenchimento do Bege (Garante a cobertura total das bordas) */}
          <path
            d="M-10,40 C360,100 1080,0 1450,50 L1450,130 L-10,130 Z"
            fill="#fbeede"
          />

          {/* Linha Dourada */}
          <path
            d="M-10,38 C360,98 1080,-2 1450,48"
            stroke="#a87e14"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Linha Verde Brasil */}
          <path
            d="M-10,43 C360,103 1080,3 1450,53"
            stroke="#006B3F"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};

export default PortugueseEstrangeiro;