import React from 'react';

// ÍCONES REACT-ICONS
import {
  FaStar,
  FaCalendarDays,
  FaComments,
  FaPersonRunning,
  FaHeart,
  FaFileLines
} from 'react-icons/fa6';
import { FiUser, FiUsers } from 'react-icons/fi';
import { HiOutlineUserGroup } from 'react-icons/hi2';

import siteData from '../../data/site.json';
import './Valores.css';

const DIFERENCIAIS_ICONS = {
  calendar: FaCalendarDays,
  comments: FaComments,
  running: FaPersonRunning,
  heart: FaHeart,
  file: FaFileLines,
};

export default function Valores() {
  const valores = siteData?.valores || {};
  const planos = Array.isArray(valores.planos) ? valores.planos : [];
  const diferenciais = Array.isArray(valores.diferenciais) ? valores.diferenciais : [];

  const baseUrl = import.meta.env.BASE_URL || '/';
  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
  };

  const heroImagem = resolvePublicAsset(valores.heroImagem || '/images/coffee-english.jpeg');

  return (
    <section className="walk-talk">
      {/* HERO DUAS COLUNAS */}
      <div className="walk-hero-duas-colunas">
        {/* TEXTO LIVRE */}
        <div className="hero-coluna-texto">
          <div className="top-frase-container">
            <div className="top-frase">
              {valores.topFrase || 'LEARN • USE • LIVE'}
            </div>
            <svg className="arco-sublinhado" viewBox="0 0 250 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 14C50 4 150 3 247 12" stroke="#d79518" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="logo-wrapper-ref">
            <span className="detalhe-risco esquerdo"></span>
            <span className="coracao-topo">♥</span>

            <h1 className="walk-logo">
              <span>{valores.logoParte1 || 'Walk'}</span>
              <small>{valores.logoMeio || 'the'}</small>
              <span>{valores.logoParte2 || 'Talk'}</span>
            </h1>

            <span className="detalhe-risco direito"></span>
            <span className="coracao-baixo">♥︎</span>
          </div>

          {valores.faixaIngles && (
            <div className="ingles-faixa ink-blue-bg">
              {valores.faixaIngles}
            </div>
          )}

          <p className="hero-description">
            {valores.heroDescricaoLinha1 || ''}
            {valores.heroDescricaoLinha1 && <br />}
            {valores.heroDescricaoAntesDestaque || ''}{' '}
            {valores.heroDescricaoDestaque && (
              <strong>{valores.heroDescricaoDestaque}</strong>
            )}
            {valores.heroDescricaoLinha2Fim && <br />}
            {valores.heroDescricaoLinha2Fim || ''}
          </p>

          <div className="decoracao-coracao">
            ♥
          </div>
        </div>

        {/* FOTO COLADA NA DIREITA */}
        <div className="hero-coluna-foto">
          {heroImagem && (
            <img
              src={heroImagem}
              alt={valores.heroImagemAlt || 'Coffee and English studies'}
            />
          )}
        </div>
      </div>

      {/* LINHA SUAVE DE SEPARAÇÃO */}
      <div className="linha-suave-separacao"></div>

      {/* FAIXA DE PLANOS */}
      {valores.tituloPlanos && (
        <div className="titulo-planos">
          <span>{valores.tituloPlanos}</span>
        </div>
      )}

      {/* PLANOS */}
      <div className="planos-container">
        {planos.map((plano, index) => {
          const beneficios = Array.isArray(plano?.beneficios) ? plano.beneficios : [];

          return (
            <article
              className={`plano-card ${plano?.destaque ? 'plano-destaque' : ''}`}
              key={plano?.tipo || index}
            >
              {plano?.badge && (
                <div className="badge-destaque">{plano.badge}</div>
              )}

              {/* CÍRCULO AZUL COM ÍCONE DOURADO */}
              <div className="icone-plano">
                {plano?.icone === 'individual' && <FiUser className="react-icon-plano" />}
                {plano?.icone === 'dupla' && <HiOutlineUserGroup className="react-icon-plano" />}
                {plano?.icone === 'grupo' && <FiUsers className="react-icon-plano" />}
              </div>

              <h2>{plano?.tipo || ''}</h2>
              <div className="plano-titulo">{plano?.titulo || ''}</div>
              <div className="plano-descricao">
                {plano?.descricaoPt || ''}
                {plano?.descricaoPt && plano?.descricaoEn && <br />}
                {plano?.descricaoEn || ''}
              </div>

              {/* PREÇO PRINCIPAL EM DÓLAR */}
              <div className="preco">
                <strong>{plano?.precoDolar || ''}</strong>
                <span>{plano?.periodoDolar || '/ month'}</span>
              </div>

              {/* PREÇO SECUNDÁRIO EM REAIS */}
              {plano?.precoReal && (
                <div className="preco-dolar">
                  ≈ {plano.precoReal}{plano?.periodoReal || '/mês'}
                </div>
              )}

              {/* EQUIVALÊNCIAS DETALHADAS */}
              <div className="equivalente">
                <div>
                  Equivalent to: <strong>{plano?.equivalenteDolar || ''}</strong> per lesson
                </div>
                <div>
                  Equivalente a: <strong>{plano?.equivalenteReal || ''}</strong> por aula
                </div>
                {plano?.frequenciaNota && (
                  <small>{plano.frequenciaNota}</small>
                )}
              </div>

              {/* BENEFÍCIOS NO BLOCO AZUL INFERIOR */}
              <div className="beneficio-container">
                {beneficios.map((item, idx) => (
                  <div className="beneficio-linha" key={idx}>
                    <span className="estrela">★</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* DIFERENCIAIS */}
      <div className="diferenciais">
        {diferenciais.map((item, index) => {
          const IconComponent = DIFERENCIAIS_ICONS[item?.icone] || FaCalendarDays;
          const linhasTitulo = String(item?.titulo || '').split('\n');

          return (
            <div className="diferencial" key={item?.titulo || index}>
              <div className="icone-diferencial">
                <IconComponent />
              </div>
              <strong>
                {linhasTitulo.map((linha, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {linha}
                  </React.Fragment>
                ))}
              </strong>
              {item?.subtitulo && <span>{item.subtitulo}</span>}
            </div>
          );
        })}
      </div>

      {/* LINHA SUAVE DE SEPARAÇÃO */}
      <div className="linha-suave-separacao"></div>

      {/* CTA */}
      <div className="cta-area">
        <div className="cta-frase-container">
          <div className="cta-frase">
            {valores.ctaFrase || 'See you in class!'} <span>♥</span>
          </div>
          <svg className="arco-sublinhado" viewBox="0 0 250 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 14C50 4 150 3 247 12" stroke="#d79518" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>

        {valores.ctaBotaoTexto && valores.ctaLinkWhatsapp && (
          <div className="cta-botao-wrapper">
            <a
              href={valores.ctaLinkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-principal-lellys"
            >
              {valores.ctaBotaoTexto}
              <span className="btn-icone-estrela"><FaStar size={16} /></span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}