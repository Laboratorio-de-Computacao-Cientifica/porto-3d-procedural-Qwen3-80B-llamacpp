#!/bin/bash
# Script para iniciar o servidor de desenvolvimento web do Porto Industrial 3D

# Navegar até o diretório do projeto
cd "$(dirname "$0")"

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "Erro: Node.js não está instalado. Por favor, instale o Node.js 18 ou superior."
    exit 1
fi

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "Instalando dependências..."
    npm install
fi

# Iniciar o servidor de desenvolvimento
echo "Iniciando servidor em http://localhost:5173/"
npm run dev
