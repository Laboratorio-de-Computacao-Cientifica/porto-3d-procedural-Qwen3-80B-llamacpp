#!/bin/bash
# Script para parar o servidor de desenvolvimento web do Porto Industrial 3D

echo "Parando servidor de desenvolvimento..."

# Matar processo na porta 5173 usando lsof (mais confiável)
if command -v lsof &> /dev/null; then
    PORT_PID=$(lsof -t -i:5173 2>/dev/null)
    if [ -n "$PORT_PID" ]; then
        kill -9 $PORT_PID 2>/dev/null
        echo "Processo Vite (porta 5173) encerrado."
    else
        echo "Nenhum processo encontrado na porta 5173."
    fi
else
    # Fallback: usar pkill para matar processos do Vite
    pkill -f "vite" 2>/dev/null
    echo "Comando pkill executado."
fi

# Limpar arquivos PID se existirem
rm -f .vite/*.pid 2>/dev/null

echo "Servidor encerrado."
