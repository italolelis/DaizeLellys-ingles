import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa6';
import siteData from '../../data/site.json';
import './ContatoForm.css';

export default function ContatoForm({ titulo, subtitulo }) {
  const contato = siteData?.contatoForm || {};

  const tituloFinal = titulo || contato.tituloPadrao;
  const subtituloFinal = subtitulo || contato.subtituloPadrao;
  const telefone = contato.telefoneWhatsapp || '5583999220306';

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const textoWhatsapp = `Olá! Meu nome é *${formData.nome}* (${formData.email}).%0A%0A*Mensagem:* ${formData.mensagem}`;
    const url = `https://whatsapp.com{telefone}&text=${textoWhatsapp}`;
    window.open(url, '_blank');
  };

  return (
    <section className="secao-contato-form">
      <div className="contato-form-container">
        {tituloFinal && <h2>{tituloFinal}</h2>}
        {subtituloFinal && <p className="subtitulo-contato">{subtituloFinal}</p>}

        <form onSubmit={handleSubmit} className="form-box">
          <div className="form-group-row">
            <input 
              type="text" 
              name="nome"
              placeholder={contato.placeholderNome || "Seu Nome *"} 
              required 
              value={formData.nome}
              onChange={handleChange}
            />
            <input 
              type="email" 
              name="email"
              placeholder={contato.placeholderEmail || "Seu E-mail *"} 
              required 
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <textarea 
            name="mensagem"
            rows="4" 
            placeholder={contato.placeholderMensagem || "Sua mensagem ou dúvida..."} 
            required
            value={formData.mensagem}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="btn-principal-lellys">
            <span>{contato.textoBotao || "Enviar Mensagem"}</span>
            <span className="btn-icone-estrela">
              <FaStar size={11} />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}