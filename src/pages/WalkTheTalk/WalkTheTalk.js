import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import {
  FaLightbulb,
  FaBookReader,
  FaComments,
  FaQuoteLeft,
  FaRocket,
  FaStar
} from 'react-icons/fa';

import siteData from '../../data/site.json';
import './WalkTheTalk.css';

const PILAR_ICONS = {
  lightbulb: FaLightbulb,
  book: FaBookReader,
  comments: FaComments,
  rocket: FaRocket,
};

const WalkTheTalk = () => {
  const pageData = siteData?.walkTheTalkPage || {};
  const tabs = Array.isArray(pageData.tabs) ? pageData.tabs : [];
  const pilares = Array.isArray(pageData.pilares) ? pageData.pilares : [];

  const [activeTab, setActiveTab] = useState(tabs[0]?.key || 'origem');

  const baseUrl = import.meta.env.BASE_URL || '/';
  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
  };

  const imagemSrc = resolvePublicAsset(
    pageData.imagem || '/images/walk-the-talk.png'
  );

  return (
    <div className="page-valores-container">
      <main className="walk-the-talk-main">
        <Container>
          {/* HERO INTERATIVO DA PÁGINA */}
          <Row className="align-items-center g-5 mb-5 flex-column-reverse flex-lg-row">
            {/* CONTEÚDO E ABAS */}
            <Col lg={7} md={12}>
              {pageData.badgeTexto && (
                <div className="badge-tag-dinamico">
                  <FaRocket className="me-2" /> {pageData.badgeTexto}
                </div>
              )}

              <h1 className="walk-the-talk-titulo">
                <span className="parte-cinzel">
                  {pageData.tituloPrefixo || 'Como nasceu o '}
                </span>
                <span className="parte-dancing">
                  {pageData.tituloDestaque || 'Walk the Talk'}
                </span>
              </h1>

              {/* NAVEGAÇÃO POR ABAS INTERATIVAS */}
              <Tab.Container
                activeKey={activeTab}
                onSelect={(k) => k && setActiveTab(k)}
              >
                <Nav variant="pills" className="custom-tabs-nav mb-4">
                  {tabs.map((tab, index) => (
                    <Nav.Item key={tab?.key || index}>
                      <Nav.Link eventKey={tab?.key || `tab-${index}`}>
                        {tab?.label || ''}
                      </Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>

                <Tab.Content className="tab-conteudo-box">
                  {tabs.map((tab, index) => (
                    <Tab.Pane
                      key={tab?.key || index}
                      eventKey={tab?.key || `tab-${index}`}
                    >
                      <div className="tab-pane-inner">
                        <FaQuoteLeft className="quote-icon" />
                        <p>
                          {tab?.textoAntes || ''}{' '}
                          {tab?.textoDestaque && (
                            <strong>{tab.textoDestaque}</strong>
                          )}{' '}
                          {tab?.textoDepois || ''}
                        </p>
                      </div>
                    </Tab.Pane>
                  ))}
                </Tab.Content>
              </Tab.Container>

              {/* BOTÃO PRINCIPAL LELYS ABAIXO DAS ABAS */}
              {pageData.heroCtaTexto && pageData.heroCtaLink && (
                <div className="hero-cta-wrapper mt-4">
                  <a
                    href={pageData.heroCtaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-principal-lellys"
                  >
                    <span>{pageData.heroCtaTexto}</span>
                    <span className="btn-icone-estrela">
                      <FaStar size={11} />
                    </span>
                  </a>
                </div>
              )}
            </Col>

            {/* IMAGEM LIMPA */}
            <Col lg={5} md={12} className="text-center">
              <div className="walk-the-talk-frame-dinamico">
                {imagemSrc && (
                  <img
                    src={imagemSrc}
                    alt={pageData.imagemAlt || 'Metodologia Walk the Talk'}
                    className="walk-the-talk-img"
                  />
                )}
              </div>
            </Col>
          </Row>

          {/* CARDS DOS PILARES DA METODOLOGIA */}
          <div className="pilares-secao mt-5">
            {pageData.pilaresTitulo && (
              <h3 className="pilares-titulo">{pageData.pilaresTitulo}</h3>
            )}

            <Row className="g-4 mt-2">
              {pilares.map((pilar, index) => {
                const IconComponent = PILAR_ICONS[pilar?.icone] || FaLightbulb;
                return (
                  <Col md={4} key={pilar?.titulo || index}>
                    <div className="pilar-card-dinamico">
                      <div className="pilar-icone-animado">
                        <IconComponent />
                      </div>
                      <h4>{pilar?.titulo || ''}</h4>
                      <p>{pilar?.descricao || ''}</p>
                      <span className="pilar-hover-line"></span>
                    </div>
                  </Col>
                );
              })}
            </Row>
          </div>

          {/* SECÇÃO CTA INFERIOR */}
          <div className="walk-cta-bottom mt-5 text-center">
            {pageData.ctaFinalTitulo && <h3>{pageData.ctaFinalTitulo}</h3>}
            {pageData.ctaFinalDescricao && <p>{pageData.ctaFinalDescricao}</p>}
            {pageData.ctaFinalTexto && pageData.ctaFinalLink && (
              <a
                href={pageData.ctaFinalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-principal-lellys"
              >
                <span>{pageData.ctaFinalTexto}</span>
                <span className="btn-icone-estrela">
                  <FaStar size={11} />
                </span>
              </a>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
};

export default WalkTheTalk;