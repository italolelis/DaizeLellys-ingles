import "./Footer.css";
import { FaInstagram } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { FaTiktok, FaFacebookF, FaArrowUp } from "react-icons/fa6";

import siteData from "../../data/site.json";

const Footer = () => {
  const footer = siteData?.footer || {};
  const publicUrl = process.env.PUBLIC_URL || "";
  const slogans = Array.isArray(footer.slogans) ? footer.slogans : [];
  const redes = footer.redes || {};

  const resolvePublicAsset = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${publicUrl}${normalizedPath}`;
  };

  // Função universal para voltar ao topo
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="custom-footer">
      {/* Ilustração da xícara/livros no topo */}
      {footer.ilustracao && (
        <div className="footer-top-illustration">
          <img
            className="footer-img"
            src={resolvePublicAsset(footer.ilustracao)}
            alt={footer.ilustracaoAlt || "Ilustração do rodapé"}
          />
        </div>
      )}

      {/* CONTAINER PRINCIPAL */}
      <div className="footer-main-content">
        {/* LADO ESQUERDO: Marca + Slogans */}
        <div className="brand-section">
          {/* LOGO LELLYS IDIOMAS */}
          <div className="brand-logo-container">
            <span className="brand-title">{footer.marca?.titulo || ""}</span>
            <div className="brand-subtitle-wrapper">
              <span className="brand-subtitle">{footer.marca?.subtitulo || ""}</span>
              <span className="heart-icon-logo">♥</span>
            </div>
          </div>

          <div className="brand-divider"></div>

          {/* SLOGANS */}
          <div className="brand-slogans">
            {slogans.map((slogan, index) => (
              <div className="slogan-item" key={index}>
                <span className="heart-icon-gold">♥</span>
                <div className="slogan-text">
                  <strong>{slogan?.destaque || ""}</strong>
                  <span>{slogan?.complemento || ""}</span>
                </div>
              </div>
            ))}
          </div>

          {/* TEXTO MANUSCRITO INCLINADO */}
          <div className="brand-handwritten">
            {footer.textoManuscritoLinha1 || ""}
            <br />
            {footer.textoManuscritoLinha2 || ""}{" "}
            <span className="heart-icon-gold-inline">♥</span>
          </div>
        </div>

        {/* LADO DIREITO: Redes Sociais + Botão Topo */}
        <div className="footer-social-section">
          <div className="social-block">
            <p className="p-sociais-footer">{footer.tituloRedes || ""}</p>
            <div className="redes-sociais">
              {redes.instagram && (
                <a
                  href={redes.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              )}
              {redes.youtube && (
                <a
                  href={redes.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <FiYoutube />
                </a>
              )}
              {redes.tiktok && (
                <a
                  href={redes.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <FaTiktok />
                </a>
              )}
              {redes.facebook && (
                <a
                  href={redes.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
              )}
            </div>
          </div>

          {/* BOTÃO VOLTAR AO TOPO */}
          <button
            id="link-topo"
            onClick={scrollToTop}
            title="Voltar ao topo"
            aria-label="Voltar ao topo"
            type="button"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>

      {/* DIREITOS AUTORAIS */}
      <div className="employment">
        <p>{footer.copyright || ""}</p>
      </div>
    </footer>
  );
};

export default Footer;
