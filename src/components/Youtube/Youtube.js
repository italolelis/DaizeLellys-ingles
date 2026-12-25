import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPlay, FaStar, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

import siteData from '../../data/site.json';
import './Youtube.css';

const Youtube = () => {
  const youtube = siteData?.youtube || {};
  const videos = Array.isArray(youtube.videos) ? youtube.videos : [];

  const [activeVideoId, setActiveVideoId] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);

  return (
    <section className="youtube-sessao">
      <div className="transicao-svg-topo">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="svg-curva-puro"
        >
          {/* 1. Fundo Bege da seção superior */}
          <rect width="1440" height="120" fill="#f7ebd9" />

          {/* 2. Onda Azul Escura com curva Bezier fluida e suave */}
          <path
            d="M0,40 C360,100 1080,0 1440,50 L1440,120 L0,120 Z"
            fill="#011433"
          />

          {/* 3. Linha Dourada acompanhando exatamente o contorno da onda */}
          <path
            d="M0,40 C360,100 1080,0 1440,50"
            stroke="#c5a059"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <Container className="youtube-conteudo">
        {/* Cabeçalho */}
        <div className="text-center mb-5">
          {youtube.selo && (
            <div className="selo-oficial">
              <span className="ponto-pulse"></span>
              {youtube.selo}
            </div>
          )}
          <h2 className="youtube-titulo">{youtube.titulo || ''}</h2>
          <p className="youtube-subtitulo">
            {youtube.subtituloAntes || ''}{' '}
            {youtube.subtituloDestaque && (
              <strong style={{ color: '#c5a059' }}>
                {youtube.subtituloDestaque}
              </strong>
            )}{' '}
            {youtube.subtituloDepois || ''}
          </p>
          <div className="linha-decorativa"></div>
        </div>

        {/* Grid de Vídeos */}
        <Row className="g-4 mb-5">
          {videos.map((video, index) => {
            const videoId = video?.id || '';
            const isPlaying = Boolean(videoId) && activeVideoId === videoId;
            const hdThumbnail = videoId
              ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
              : '';

            return (
              <Col key={videoId || index} lg={4} md={6} xs={12}>
                <div className="video-card-custom">
                  <div className="video-thumb-box">
                    {isPlaying ? (
                      <iframe
                        className="video-iframe"
                        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                        title={video?.title || 'Vídeo do YouTube'}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div onClick={() => videoId && setActiveVideoId(videoId)}>
                        {hdThumbnail && (
                          <img
                            src={hdThumbnail}
                            alt={video?.title || 'Vídeo do YouTube'}
                            onError={(e) => {
                              e.currentTarget.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                            }}
                          />
                        )}
                        <div className="video-overlay-gradient" />
                        <div className="play-btn-outer">
                          <div className="play-btn-inner">
                            <FaPlay size={20} />
                          </div>
                        </div>
                        {video?.duration && (
                          <div className="duration-tag">{video.duration}</div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="card-content">
                    <div>
                      <div className="card-title">{video?.title || ''}</div>
                      <div className="card-subtitle">{video?.subtitle || ''}</div>
                    </div>
                    <div className="card-footer-actions">
                      <button
                        type="button"
                        onClick={() => videoId && setActiveVideoId(videoId)}
                        className="btn-action-text"
                      >
                        <FaPlay size={12} />
                        {isPlaying
                          ? ` ${youtube.textoReproduzindo || 'Reproduzindo'}`
                          : ` ${youtube.textoAssistir || 'Assistir agora'}`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalVideo(video)}
                        className="btn-action-expand"
                        title="Expandir Vídeo"
                      >
                        <FaExternalLinkAlt size={12} />{' '}
                        {youtube.textoAmpliar || 'Ampliar'}
                      </button>
                    </div>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>

        {/* Botão Principal */}
        {youtube.ctaTexto && youtube.ctaUrl && (
          <div className="d-flex justify-content-center">
            <a
              href={youtube.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-principal-lellys"
            >
              <span>{youtube.ctaTexto}</span>
              <span className="btn-icone-estrela">
                <FaStar size={14} />
              </span>
            </a>
          </div>
        )}
      </Container>

      {/* --- TRANSIÇÃO INFERIOR (Azul Escuro -> Bege do Formulário) --- */}
      <div className="transicao-svg-rodape">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="svg-curva-puro"
        >
          {/* Fundo Bege preenchendo a saída */}
          <path
            d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,64C960,53,1056,43,1152,48C1248,53,1344,75,1392,80L1440,85L1440,120L0,120Z"
            fill="#f7ebd9"
          />
          {/* Linha Fina Dourada no Rodape */}
          <path
            d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,64C960,53,1056,43,1152,48C1248,53,1344,75,1392,80L1440,85"
            stroke="#c5a059"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      {/* Modal */}
      {modalVideo && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button
              type="button"
              onClick={() => setModalVideo(null)}
              className="modal-close-btn"
            >
              <FaTimes size={18} />
            </button>
            <div style={{ position: 'relative', paddingTop: '56.25%' }}>
              <iframe
                className="video-iframe"
                src={`https://www.youtube-nocookie.com/embed/${modalVideo.id}?autoplay=1`}
                title={modalVideo.title || 'Vídeo do YouTube'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div style={{ padding: '16px', backgroundColor: '#011433', color: '#ffffff' }}>
              <div style={{ fontWeight: 'bold', color: '#c5a059' }}>
                {modalVideo.title || ''}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                {modalVideo.subtitle || ''}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Youtube;