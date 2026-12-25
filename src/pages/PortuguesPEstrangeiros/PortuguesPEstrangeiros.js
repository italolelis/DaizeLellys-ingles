import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import {
  FaComments,
  FaBookOpen,
  FaGlobeAmericas,
  FaBriefcase,
  FaPassport,
  FaGraduationCap,
  FaStar,
  FaCheck
} from 'react-icons/fa';

import siteData from '../../data/site.json';
import './PortuguesPEstrangeiros.css';

const ICON_MAP = {
  comments: FaComments,
  book: FaBookOpen,
  globe: FaGlobeAmericas,
  briefcase: FaBriefcase,
  passport: FaPassport,
  graduation: FaGraduationCap,
};

const PortuguesPEstrangeiros = () => {
  const pageData = siteData?.portuguesPage || {};
  const sharedHero = siteData?.portuguesEstrangeiro || {};

  const steps = Array.isArray(pageData.steps) ? pageData.steps : [];
  const programs = Array.isArray(pageData.programs) ? pageData.programs : [];
  const [activeStep, setActiveStep] = useState(steps[0]?.key || 'step1');

  const baseUrl = import.meta.env.BASE_URL || '/';
  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
  };

  const tituloImagem = pageData.tituloImagem || sharedHero.tituloImagem || '/images/brasil-cores-da-vida.png';
  const tituloImagemAlt = pageData.tituloImagemAlt || sharedHero.tituloImagemAlt || 'Brasil: Cores da Vida';
  const subtitulo = pageData.subtitulo || sharedHero.subtitulo || 'Portuguese for Foreigners';
  const ctaTexto = pageData.ctaTexto || sharedHero.ctaTexto || 'Schedule a trial lesson';
  const ctaLinkWhatsapp =
    pageData.ctaLinkWhatsapp ||
    sharedHero.ctaLinkWhatsapp ||
    'https://api.whatsapp.com/send?phone=5583999220306&text=Quero+aprender+portugu%C3%AAs%21';

  return (
    <div className="ple-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="ple-hero-section">
        <Container className="text-center">
          <div className="ple-hero-header">
            {tituloImagem && (
              <img
                src={resolvePublicAsset(tituloImagem)}
                alt={tituloImagemAlt}
                className="titulo-imagem"
              />
            )}

            <h2 className="ple-hero-subtitle">{subtitulo}</h2>

            <div className="line-gold-soft"></div>

            <p className="ple-hero-lead mt-3">
              {pageData.heroLeadAntes || ''}{' '}
              {pageData.heroLeadDestaque && (
                <span className="gold-italic">{pageData.heroLeadDestaque}</span>
              )}
              {pageData.heroLeadDepois || ''}
            </p>
          </div>

          {/* METODOLOGIA EM ABAS */}
          <div className="ple-methodology-box">
            <h3 className="methodology-title">{pageData.metodologiaTitulo || ''}</h3>
            <div className="line-gold-soft mb-4"></div>

            <Tab.Container activeKey={activeStep} onSelect={(k) => k && setActiveStep(k)}>
              <Nav variant="pills" className="ple-tabs-nav justify-content-center mb-4">
                {steps.map((step, index) => (
                  <Nav.Item key={step?.key || index}>
                    <Nav.Link eventKey={step?.key || `step${index + 1}`}>
                      <span className="step-badge">{step?.numero ?? index + 1}</span>{' '}
                      {step?.tabLabel || ''}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>

              <Tab.Content className="ple-tab-content">
                {steps.map((step, index) => {
                  const StepIcon = ICON_MAP[step?.icone] || FaComments;
                  return (
                    <Tab.Pane key={step?.key || index} eventKey={step?.key || `step${index + 1}`}>
                      <div className="ple-step-detail">
                        <StepIcon className="step-detail-icon" />
                        <div>
                          <h4>{step?.titulo || ''}</h4>
                          <p>{step?.descricao || ''}</p>
                        </div>
                      </div>
                    </Tab.Pane>
                  );
                })}
              </Tab.Content>
            </Tab.Container>
          </div>

          {ctaTexto && ctaLinkWhatsapp && (
            <div className="mt-5 text-center">
              <a
                href={ctaLinkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-principal-lellys"
              >
                {ctaTexto}{' '}
                <span className="btn-icone-estrela">
                  <FaStar size={16} />
                </span>
              </a>
            </div>
          )}
        </Container>
      </section>

      {/* 2. PROGRAMAS / PÚBLICO-ALVO */}
      <section className="ple-content-section">
        <Container>
          <div className="text-center mb-5">
            {pageData.programasTag && <span className="sub-tag">{pageData.programasTag}</span>}
            <h2 className="section-title-light">{pageData.programasTitulo || ''}</h2>
            <div className="line-gold-soft mt-3"></div>
          </div>

          <Row className="g-4">
            {programs.map((program, index) => {
              const ProgramIcon = ICON_MAP[program?.icone] || FaBriefcase;
              const colProps =
                index === programs.length - 1 && programs.length % 3 === 2
                  ? { lg: 4, md: 12 }
                  : { lg: 4, md: 6 };
              const checklist = Array.isArray(program?.checklist) ? program.checklist : [];

              return (
                <Col key={program?.titulo || index} {...colProps}>
                  <div className="ple-program-card-dinamico">
                    <div className="card-icon-box-animado">
                      <ProgramIcon />
                    </div>
                    <h3>{program?.titulo || ''}</h3>
                    <p className="card-desc">{program?.descricao || ''}</p>
                    <ul className="card-checklist">
                      {checklist.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          <FaCheck className="chk" /> {item}
                        </li>
                      ))}
                    </ul>
                    <span className="card-hover-line"></span>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default PortuguesPEstrangeiros;