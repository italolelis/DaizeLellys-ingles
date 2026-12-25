import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import ScrollAnimation from 'react-animate-on-scroll';
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import Comentarios from '../../components/Comentarios/Comentarios';

import siteData from '../../data/site.json';
import './SobreMim.css';

function SobreMim() {
  const navigate = useNavigate();
  const sobreMim = siteData?.sobreMim || {};
  const pilares = Array.isArray(sobreMim.pilares) ? sobreMim.pilares : [];
  const publicUrl = process.env.PUBLIC_URL || '';

  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${publicUrl}${normalizedPath}`;
  };

  return (
    <section id="quem-sou-eu" className="quem-sou-section">
      <Container fluid className="quem-sou-container">
        
        {/* PARTE 1: Apresentação e Introdução */}
        <Row className="justify-content-center text-center mb-5">
          <Col lg={10} xs={12}>
            <h1 className="quem-sou-apresentacao-principal">
              {sobreMim.tituloPrefixo || 'Sou'}{' '}
              <span className="nome-destaque-wrapper">
                <span className="nome-destaque-dourado">
                  {sobreMim.nomeDestaque || 'Daize Lellys'}
                </span>
                <svg className="sublinhado-curvo" viewBox="0 0 250 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 14C50 4 150 3 247 12" stroke="url(#dourado-glitter)" strokeWidth="5" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="dourado-glitter" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8a610f" />
                      <stop offset="50%" stopColor="#f3e08a" />
                      <stop offset="100%" stopColor="#a87e14" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {sobreMim.tituloSufixo || ', professora de inglês, cantora e fundadora da '}
              {sobreMim.marcaDestaque && <strong>{sobreMim.marcaDestaque}</strong>}
              {sobreMim.tituloFinal || '.'}
            </h1>

            <p className="quem-sou-texto-intro">
              {sobreMim.introAntes || ''}{' '}
              {sobreMim.introDestaque1 && <strong>{sobreMim.introDestaque1}</strong>}{' '}
              {sobreMim.introMeio1 || ''}{' '}
              {sobreMim.introDestaque2 && <strong>{sobreMim.introDestaque2}</strong>}{' '}
              {sobreMim.introMeio2 || ''}{' '}
              {sobreMim.introDestaque3 && <strong>{sobreMim.introDestaque3}</strong>}{' '}
              {sobreMim.introFinal || ''}
            </p>
          </Col>
        </Row>

        {/* PARTE 2: Foto + Citação + Texto Fluido e Cards Lado a Lado */}
        <Row className="align-items-start justify-content-between my-4 g-4">
          
          {/* COLUNA ESQUERDA: FOTO */}
          <Col lg={5} md={5} className="text-center mb-4 mb-md-0 sticky-foto">
            <div className="quem-sou-imagem-wrapper">
              {sobreMim.foto && (
                <img
                  src={resolvePublicAsset(sobreMim.foto)}
                  alt={sobreMim.fotoAlt || 'Professora Daize Lellys - Fundadora da Lellys Idiomas'}
                  className="quem-sou-foto"
                />
              )}
            </div>
          </Col>

          {/* COLUNA DIREITA: CONTEÚDO */}
          <Col lg={7} md={7}>
            <p className="quem-sou-texto">
              {sobreMim.paragrafo1Antes || ''}{' '}
              {sobreMim.paragrafo1Destaque1 && <strong>{sobreMim.paragrafo1Destaque1}</strong>}{' '}
              {sobreMim.paragrafo1Meio || ''}{' '}
              {sobreMim.paragrafo1Destaque2 && <strong>{sobreMim.paragrafo1Destaque2}</strong>}{' '}
              {sobreMim.paragrafo1Final || ''}
            </p>

            {/* TRANSIÇÃO E CITAÇÃO */}
            <p className="quem-sou-texto-sub">
              {sobreMim.citacaoIntro || ''}
            </p>

            <ScrollAnimation animateIn="fadeInUp" animateOnce={true}>
              <div className="quem-sou-citacao-card">
                <FaQuoteLeft className="citacao-icone" />
                <blockquote className="quem-sou-citacao">
                  {sobreMim.citacaoTexto || ''}
                </blockquote>
              </div>
            </ScrollAnimation>

            {/* TEXTO FLUIDO (SEM CAIXA AMARELA) */}
            <p className="quem-sou-texto">
              {sobreMim.paragrafo2Antes || ''}{' '}
              {sobreMim.paragrafo2Destaque && <strong>{sobreMim.paragrafo2Destaque}</strong>}{' '}
              {sobreMim.paragrafo2Final || ''}
            </p>

            {/* CARDS BRANCOS LADO A LADO */}
            <div className="quem-sou-cards-grid">
              {pilares.map((pilar, index) => (
                <div className="pilar-card" key={index}>
                  <span className="estrela-glitter">✦</span>
                  <div>
                    <h4>{pilar?.titulo || ''}</h4>
                    <p>
                      {pilar?.textoAntes || ''}{' '}
                      {pilar?.textoDestaque && <strong>{pilar.textoDestaque}</strong>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>

        {/* PARTE 3: Mensagem Final de Boas-Vindas e Botão */}
        <Row className="justify-content-center text-center mt-4">
          <Col lg={10} xs={12}>
            <p className="quem-sou-texto">
              {sobreMim.finalAntes || ''}{' '}
              {sobreMim.finalDestaque1 && <strong>{sobreMim.finalDestaque1}</strong>}{' '}
              {sobreMim.finalMeio || ''}{' '}
              {sobreMim.finalDestaque2 && <strong>{sobreMim.finalDestaque2}</strong>}{' '}
              {sobreMim.finalDepois || ''}
            </p>

            <p className="quem-sou-boas-vindas">
              {sobreMim.boasVindas || ''}
            </p>

            {sobreMim.botaoTexto && (
              <div className="div-button-center">
                <button
                  type="button"
                  className="btn-principal-lellys"
                  onClick={() => navigate(sobreMim.botaoRota || '/sobre-mim')}
                >
                  {sobreMim.botaoTexto}
                  <span className="btn-icone-estrela"><FaStar size={16}/></span>
                </button>
              </div>
            )}
          </Col>
        </Row>

      </Container>

      {/* Secção de Depoimentos */}
      <div className="comentarios-wrapper">
        <Comentarios />
      </div>
    </section>
  );
}

export default SobreMim;