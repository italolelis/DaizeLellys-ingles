import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  FaGraduationCap,
  FaChalkboardTeacher,
  FaGlobeAmericas,
  FaBookOpen,
} from 'react-icons/fa';

import siteData from '../../data/site.json';
import './Sobre.css';

const ICON_MAP = {
  graduation: FaGraduationCap,
  teacher: FaChalkboardTeacher,
  book: FaBookOpen,
  globe: FaGlobeAmericas,
};

const Sobre = () => {
  const sobrePage = siteData?.sobrePage || {};
  const qualificacoes = Array.isArray(sobrePage.qualificacoes)
    ? sobrePage.qualificacoes
    : [];

  const baseUrl = import.meta.env.BASE_URL || '/';
  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
  };

  const fotoSrc = resolvePublicAsset(sobrePage.foto || '/images/sobre-mim.png');

  return (
    <div className="sobre-pagina">
      <main className="sobre-container">
        <Container>
          {/* SECÇÃO HERO / BIOGRAFIA DESTAQUE */}
          <div className="sobre-hero-card">
            <Row className="align-items-center g-4">
              <Col lg={5} className="text-center">
                <div className="foto-frame-container">
                  {fotoSrc && (
                    <img
                      src={fotoSrc}
                      alt={sobrePage.fotoAlt || 'Daize Lellys'}
                      className="foto-perfil"
                    />
                  )}
                  {(sobrePage.badgeAnos || sobrePage.badgeTexto) && (
                    <div className="foto-badge">
                      <span className="badge-anos">{sobrePage.badgeAnos || ''}</span>
                      <span className="badge-texto">{sobrePage.badgeTexto || ''}</span>
                    </div>
                  )}
                </div>
              </Col>

              <Col lg={7}>
                <div className="hero-bio-content">
                  {sobrePage.tag && (
                    <span className="tag-subtitulo">{sobrePage.tag}</span>
                  )}
                  <h1 className="hero-titulo">{sobrePage.nome || ''}</h1>
                  {sobrePage.cargo && (
                    <h3 className="hero-cargo">{sobrePage.cargo}</h3>
                  )}
                  <p className="hero-descricao">{sobrePage.descricao || ''}</p>
                </div>
              </Col>
            </Row>
          </div>

          {/* GRID DE QUALIFICAÇÕES E TRAJETÓRIA */}
          <div className="secao-trajetoria">
            <div className="text-center mb-5">
              <h2 className="secao-titulo">{sobrePage.tituloTrajetoria || ''}</h2>
              <div className="linha-divisor"></div>
            </div>

            <Row className="g-4">
              {qualificacoes.map((item, index) => {
                const IconComponent = ICON_MAP[item?.icone] || FaGraduationCap;
                return (
                  <Col key={item?.titulo || index} lg={6} md={12}>
                    <div className="card-qualificacao">
                      <div className="card-icone-wrapper">
                        <IconComponent className="card-icone" />
                      </div>
                      <div className="card-body-custom">
                        <h3>{item?.titulo || ''}</h3>
                        <p>{item?.descricao || ''}</p>
                      </div>
                    </div>
                  </Col>
                );
              })}
            </Row>
          </div>
        </Container>
      </main>
    </div>
  );
};

export default Sobre;