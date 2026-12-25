import React from "react";
import "react-multi-carousel/lib/styles.css";
import ScrollAnimation from "react-animate-on-scroll";
import { FaStar } from "react-icons/fa";

import siteData from "../../data/site.json";
import "./WalktheTalk.css";

const WalktheTalk = () => {
  const walk = siteData?.walktheTalk || {};
  const cursos = Array.isArray(walk.cursos) ? walk.cursos : [];
  const publicUrl = process.env.PUBLIC_URL || "";

  const resolvePublicAsset = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${publicUrl}${normalizedPath}`;
  };

  return (
    <section className="cursos" id="curso">
      {/* CABEÇALHO DA SECÇÃO */}
      <div className="title">
        <ScrollAnimation animateIn="fadeInDown" animateOnce={true}>
          {walk.imagemRealLife && (
            <img
              className="img-real-life"
              src={resolvePublicAsset(walk.imagemRealLife)}
              alt={walk.imagemRealLifeAlt || "English for Real Life"}
            />
          )}
          <h2 className="cursos-h1">{walk.titulo || ""}</h2>
          <p className="cursos-p">
            {walk.subtituloPrefixo || ""}{" "}
            {walk.subtituloDestaque && (
              <span className="destaque-the">{walk.subtituloDestaque}</span>
            )}{" "}
            {walk.subtituloSufixo || ""}
          </p>
        </ScrollAnimation>
      </div>

      {/* GRELHA DOS PILARES (CARDS) */}
      <div className="container-curso">
        {cursos.map((curso, index) => (
          <div key={curso?.id ?? index} className="card-curso">
            <div className="imagem-container">
              {curso?.image && (
                <img
                  className="imagem"
                  src={resolvePublicAsset(curso.image)}
                  alt={curso?.title || "Pilar do método"}
                />
              )}
            </div>
            <div className="text-curso">
              <h4>{curso?.title || ""}</h4>
              <p>{curso?.text || ""}</p>
            </div>
          </div>
        ))}
      </div>

      {/* BOTÃO DE AÇÃO CENTRALIZADO ABAIXO DOS CARDS */}
      {walk.ctaTexto && walk.ctaLinkWhatsapp && (
        <div className="walk-cta-container">
          <a
            href={walk.ctaLinkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-principal-lellys"
          >
            <span>{walk.ctaTexto}</span>
            <span className="btn-icone-estrela">
              <FaStar size={16} />
            </span>
          </a>
        </div>
      )}
    </section>
  );
};

export default WalktheTalk;