#!/bin/bash

# Script de instalação e execução do projeto Next.js
# Laura & Guilherme Wedding Site

echo "🎯 Wedding Next.js - Setup"
echo "=========================="
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado!"
    echo ""
    echo "📥 Por favor, instale o Node.js primeiro:"
    echo "   Opção 1: https://nodejs.org/ (baixar instalador)"
    echo "   Opção 2: brew install node (se tiver Homebrew)"
    echo ""
    exit 1
fi

echo "✅ Node.js encontrado: $(node -v)"
echo "✅ npm encontrado: $(npm -v)"
echo ""

# Navegar para o projeto
cd "/Users/lauragoncalves/Library/Mobile Documents/com~apple~CloudDocs/Cursor/wedding-nextjs"

echo "📦 Instalando dependências..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependências instaladas com sucesso!"
    echo ""
    echo "🚀 Iniciando servidor de desenvolvimento..."
    echo "   Acesse: http://127.0.0.1:3000"
    echo ""
    npm run dev
else
    echo ""
    echo "❌ Erro ao instalar dependências"
    exit 1
fi
