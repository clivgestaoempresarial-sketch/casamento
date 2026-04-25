# Laura & Guilherme - Wedding Site (Next.js)

Site de casamento desenvolvido com **Next.js 14**, **TypeScript**, **Tailwind CSS** e **Framer Motion**.

## 🚀 Tecnologias

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animações)
- **shadcn/ui** (design system)

## 📦 Instalação

```bash
# Instalar dependências
npm install
# ou
pnpm install
# ou
yarn install
```

## 🔧 Desenvolvimento

```bash
# Rodar servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🏗️ Build

```bash
# Criar build de produção
npm run build

# Rodar build
npm start
```

## 📁 Estrutura

```
wedding-nextjs/
├── app/
│   ├── layout.tsx       # Layout raiz com fontes
│   ├── page.tsx         # Página principal
│   └── globals.css      # Estilos globais
├── components/
│   ├── header.tsx       # Cabeçalho fixo
│   ├── hero.tsx         # Seção hero com silk effect
│   ├── silk-effect.tsx  # Efeito Canvas animado
│   ├── story.tsx        # Carrossel de fotos
│   ├── day.tsx          # Card do grande dia
│   ├── location.tsx     # Mapa e localização
│   └── footer.tsx       # Rodapé
├── lib/
│   └── utils.ts         # Utilitários (cn)
└── public/
    ├── images/          # Imagens do site
    └── video/           # Vídeos (se necessário)
```

## 🎨 Design System

As cores, fontes e espaçamentos estão definidos no `tailwind.config.ts`:

- **Cores**: sage, brown, cream, silk
- **Fontes**: Cormorant Garamond, DM Sans, Playfair Display
- **Animações**: fade-up, silk-wave

## ⚙️ Próximos Passos

1. Copiar imagens da pasta `wedding-laura-guilherme/images/` para `wedding-nextjs/public/images/`
2. Instalar dependências: `npm install`
3. Rodar: `npm run dev`
4. Ajustar componentes conforme necessário

## 📝 Notas

- Efeito Silk implementado com Canvas 2D
- Respeita `prefers-reduced-motion`
- Totalmente responsivo
- SEO otimizado
