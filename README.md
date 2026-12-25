# Porto Industrial 3D Procedural

Uma simulação web 3D interativa de um porto industrial, construída inteiramente de forma procedural usando Three.js e TypeScript.

## Visão Geral

Este projeto demonstra a criação de ambientes 3D complexos usando apenas geometria procedural, sem modelos externos. O resultado é um porto industrial funcional com:

- **Navio**: Modelo detalhado de porta-contêineres com estrutura metálica, superestrutura, cabine de comando, chaminé, radar e antenas
- **Guindaste STS**: Gantry crane com ciclo completo de movimentação de carga (movimento, elevação, descente)
- **Contêineres**: Diversas cores e posições geradas proceduralmente
- **Água**: Superfície animada com ondas procedurais
- **Veículos**: Caminhões em movimento de vaivém
- **Iluminação**: Sistema dinâmico de dia/noite com sombras

> Prova de conceito (PoC) para avaliar modelagem procedural, renderização
> em tempo real, animação de máquinas industriais, simulação logística,
> iluminação dinâmica, interação 3D e arquitetura modular — um porto
> industrial tridimensional **gerado inteiramente por código**, executado
> diretamente no navegador.

---

## Caracterização do experimento

Este projeto constitui uma prova de conceito (*Proof of Concept — PoC*)
realizada em 25/12/2026 e destinada a avaliar a capacidade de um modelo
de linguagem de grande escala (*Large Language Model — LLM*) no
desenvolvimento de aplicações web tridimensionais por meio de técnicas
de **modelagem e programação procedural**.

O experimento utilizou o modelo *Qwen3 coder next de 80B* SEM CAPACIDADE DE VISÃO
com configuração otimizada para a inferência llama.cpp* como agente de apoio ao processo de desenvolvimento, incluindo
a geração, estruturação e implementação de código para construção de um
ambiente 3D interativo executado diretamente no navegador.

A aplicação consiste em uma simulação procedural de um ambiente portuário
industrial, contemplando a composição geométrica de elementos
tridimensionais, como navio porta-contêineres, guindastes, estruturas
operacionais e veículos de apoio. Também foram implementados mecanismos
de animação, movimentação de componentes, iluminação e interação com a
cena.

Do ponto de vista técnico, o estudo busca avaliar a aplicabilidade de
modelos de IA na geração de aplicações gráficas interativas,
especialmente quanto à capacidade de produzir estruturas geométricas por
código, implementar comportamentos dinâmicos e integrar diferentes
componentes de uma aplicação 3D para a web.

## AGRADECIMENTOS ESPECIAIS

Centro de Supercomputação para Inovação Industrial do SENAI CIMATEC por
possibilitar a realização do experimento e fornecer infraestrutura de
computação de alto desempenho para treinamento e execução do modelo de
linguagem.

---


## Tecnologias

| Tecnologia | Finalidade |
|------------|------------|
| Three.js | Renderização 3D |
| TypeScript | Tipagem e modularidade |
| Vite | Build e servidor de desenvolvimento |
| WebGL 2 | Aceleração gráfica |

## Estrutura do Projeto

```
src/
├── core/
│   └── sceneBuilder.ts        # Construtor principal da cena
├── objects/
│   ├── ship.ts                # Navio procedurais
│   ├── dock.ts                # Cais e estruturas
│   ├── gantryCrane.ts         # Guindaste STS
│   ├── container.ts           # Contêineres
│   ├── vehicle.ts             # Veículos
│   └── water.ts               # Superfície d'água
├── systems/
│   ├── lighting.ts            # Iluminação e horário
│   └── simulation.ts          # Sistema de simulação
├── utils/
│   ├── materials.ts           # Materiais procedurais
│   └── random.ts              # Gerador pseudoaleatório
└── main.ts                    # Entry point
```

## Como Executar

### Desenvolvimento

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173/`

### Produção

```bash
npm run build
npm run preview
```

## Funcionalidades

### Interatividade

- **Navegação**: Clique e arraste para rotacionar, roda para zoom, botão direito para pan
- **Controle de Horário**: Slider para alterar o horário do dia (0-24)
- **Velocidade da Simulação**: Controle da velocidade da animação (0.1x - 5x)
- **Regeneração**: Botão para gerar um novo cenário com seed aleatória

### Elementos Procedurais

- **Navio**: Proa afilada, popa, faixa vermelha, chaminé, radar, antenas, luzes de navegação, containers empilhados
- **Guindaste**: Estrutura metálica com 4 pernas, viga superior, cabine, trolley com 4 rodas, spreader, cabos animados
- **Contêineres**: Variação de cores, nervuras laterais, portas traseiras, identificação
- **Água**: Superfície com múltiplas ondas superpostas para realismo
- **Veículos**: Chassis, cabine, rodas, faróis, carroceria

### Iluminação

- **Céu dinâmico**: Variação de cor baseada no horário
- **Luz direcional**: Posição do sol calculada a partir do horário
- **Spotlights**: Iluminação do cais
- **Point lights**: Iluminação do guindaste e navio
- **Sombras**: Sombreamento dinâmico

## Requisitos

- Node.js 18+
- Navegador moderno com WebGL 2 support

## Licença

MIT License
