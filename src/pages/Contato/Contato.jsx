import React, { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaInstagram, FaLocationDot, FaPaperPlane } from 'react-icons/fa6';

import siteData from '../../data/site.json';
import './Contato.css';

const DEFAULT_ASSUNTOS = [
  'Aula Experimental',
  'Plano Individual',
  'Plano Dupla',
  'Plano Grupo',
  'Outras Dúvidas',
];

export default function Contato() {
  const contato = siteData?.contatoPage || {};
  const assuntos =
    Array.isArray(contato.assuntos) && contato.assuntos.length > 0
      ? contato.assuntos
      : DEFAULT_ASSUNTOS;

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: assuntos[0] || 'Aula Experimental',
    mensagem: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const telefone = String(contato.telefoneWhatsapp || '5583999220306').replace(/\D/g, '');
    const textoWhatsapp = `Olá! Meu nome é *${formData.nome}* (${formData.email}).%0A%0A*Assunto:* ${formData.assunto}%0A*Mensagem:* ${formData.mensagem}`;
    const url = `https://api.whatsapp.com/send?phone=${telefone}&text=${textoWhatsapp}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const whatsappTelefone = String(contato.telefoneWhatsapp || '5583999220306').replace(/\D/g, '');
  const whatsappLink =
    contato.whatsappLink ||
    `https://api.whatsapp.com/send?phone=${whatsappTelefone}&text=${encodeURIComponent(
      contato.whatsappMensagemPadrao || 'Olá! Gostaria de saber mais sobre as aulas.'
    )}`;
  const email = contato.email || 'daize.lellys@gmail.com';
  const instagramUrl = contato.instagramUrl || 'https://www.instagram.com/inglescomdaize';
  const instagramHandle = contato.instagramHandle || '@inglescomdaize';

  return (
    <section className="contacto-container">
      {/* CABEÇALHO DA PÁGINA */}
      <div className="contacto-header">
        <h1>{contato.titulo || "LET'S TALK! / VAMOS CONVERSAR!"}</h1>
        <p>{contato.subtitulo || ''}</p>
        <div className="linha-decorativa-dourada"></div>
      </div>

      <div className="contacto-content">
        {/* COLUNA 1: INFORMAÇÕES DE CONTACTO */}
        <div className="contacto-info-card">
          <h2>{contato.tituloCanais || 'Canais de Atendimento'}</h2>
          <p className="info-subtexto">{contato.subtituloCanais || ''}</p>

          <div className="info-items">
            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="info-item"
            >
              <div className="info-icone-box">
                <FaWhatsapp />
              </div>
              <div className="info-texto">
                <strong>{contato.labelWhatsapp || 'WhatsApp'}</strong>
                <span>{contato.whatsappExibicao || '+55 (83) 99922-0306'}</span>
              </div>
            </a>

            {/* EMAIL */}
            <a href={`mailto:${email}`} className="info-item">
              <div className="info-icone-box">
                <FaEnvelope />
              </div>
              <div className="info-texto">
                <strong>{contato.labelEmail || 'E-mail'}</strong>
                <span>{email}</span>
              </div>
            </a>

            {/* INSTAGRAM */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="info-item"
            >
              <div className="info-icone-box">
                <FaInstagram />
              </div>
              <div className="info-texto">
                <strong>{contato.labelInstagram || 'Instagram'}</strong>
                <span>{instagramHandle}</span>
              </div>
            </a>

            {/* LOCALIZAÇÃO / FORMATO */}
            <div className="info-item sem-hover">
              <div className="info-icone-box">
                <FaLocationDot />
              </div>
              <div className="info-texto">
                <strong>{contato.labelFormato || 'Formato das Aulas'}</strong>
                <span>{contato.formatoValor || '100% Online • Ao Vivo'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* COLUNA 2: FORMULÁRIO DE MENSAGEM */}
        <div className="contacto-form-card">
          <h2>{contato.tituloFormulario || 'Envie uma Mensagem'}</h2>

          <form onSubmit={handleSubmit} className="contacto-form">
            <div className="form-group">
              <label htmlFor="nome">{contato.labelNome || 'Seu Nome *'}</label>
              <input
                type="text"
                id="nome"
                name="nome"
                placeholder={contato.placeholderNome || 'Ex: Maria Silva'}
                required
                value={formData.nome}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{contato.labelEmailCampo || 'Seu E-mail *'}</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder={contato.placeholderEmail || 'Ex: maria@email.com'}
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="assunto">{contato.labelAssunto || 'Assunto'}</label>
              <select
                id="assunto"
                name="assunto"
                value={formData.assunto}
                onChange={handleChange}
              >
                {assuntos.map((opcao, index) => (
                  <option key={`${opcao}-${index}`} value={opcao}>
                    {opcao}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">{contato.labelMensagem || 'Sua Mensagem *'}</label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows="4"
                placeholder={contato.placeholderMensagem || 'Como posso te ajudar hoje?'}
                required
                value={formData.mensagem}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn-enviar-contacto">
              <span>{contato.textoBotao || 'Enviar via WhatsApp'}</span>
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}