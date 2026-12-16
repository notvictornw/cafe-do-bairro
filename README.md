# ☕ Café do Bairro

Site institucional estático de uma cafeteria de bairro, desenvolvido como projeto de portfólio.

O projeto simula a presença digital de um pequeno negócio local, com apresentação da marca, cardápio, galeria de fotos, depoimentos de clientes, horários e canais de contato. Os dados de contato, endereço, preços e depoimentos são fictícios e foram usados apenas para compor o cenário do projeto.

## ✨ O que o site inclui

- 📄 Página única com navegação por seções (Sobre, Cardápio, Ambiente, Depoimentos, Horários e Contato)
- 🍰 Cardápio com filtro por categoria (cafés, doces e salgados)
- 🖼️ Galeria de fotos do ambiente com visualização ampliada (lightbox)
- 💬 Seção de depoimentos
- 🕒 Horários de funcionamento e mapa de localização ilustrativo
- 📲 Botões de contato (WhatsApp e e-mail) e links para redes sociais
- 📱 Layout responsivo (desktop e mobile)
- 🔗 Metadados de compartilhamento (Open Graph / Twitter Cards) e dados estruturados (JSON-LD)

## 🛠️ Tecnologias

- 🌐 HTML5
- 🎨 CSS3
- ⚡ JavaScript (vanilla)
- 🧩 SVG para logo, ícones e mapa ilustrativo

Não há dependências, build ou gerenciador de pacotes.

## ▶️ Como visualizar

Como é um site estático, basta abrir o arquivo `index.html` no navegador. Para uma visualização mais fiel (comportamento de links e carregamento de recursos), sirva a pasta com um servidor local simples:

```bash
# Python
python -m http.server 8765 --bind 127.0.0.1
```

Depois acesse `http://127.0.0.1:8765/`.

## 📁 Estrutura

```
cafeteria/
├── 📄 index.html
├── 🎨 style.css
├── ⚡ script.js
├── 🖼️ assets/
│   ├── 🧩 logo.svg
│   ├── 🕒 relogio.svg
│   ├── 🖼️ hero-*.webp / hero-*.jpg
│   └── ... (imagens do cardápio e do ambiente)
└── 📝 README.md
```

## 📷 Imagens

As fotografias utilizadas no site vêm do [Unsplash](https://unsplash.com/), sob a licença gratuita da plataforma.

## 📌 Observação

Este projeto faz parte do meu portfólio pessoal e não representa um estabelecimento real. Informações como nome, endereço, telefone, preços e perfis em redes sociais são ilustrativas.

## 👤 Autor

- [@notvictornw](https://github.com/notvictornw)
