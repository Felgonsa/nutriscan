Nutriscan
App que usa Inteligência Artificial para analisar refeições por voz e imagem.

🚀 Sobre o Projeto
Este é o frontend mobile (Android/iOS) do aplicativo nutriscan, desenvolvido em React Native (Expo) para oferecer uma nova forma de cadastrar refeições 

Funcionalidades Principais:

Registro por Imagem/Voz: Envie fotos ou grave áudios da sua refeição.

Análise Nutricional com IA: Integração com a API da OpenAI para identificar alimentos, estimar porções e calcular nutrientes (calorias, proteínas, carboidratos e gorduras).

Autenticação JWT: Sistema de login seguro.

Gerenciamento de Estado Otimizado: Uso de TanStack Query para cache de dados.

🛠️ Tecnologias Utilizadas
Framework: React Native (com Expo SDK 53)

Navegação: Expo Router

Estilização: NativeWind (Tailwind CSS)

Gerenciamento de Estado/Cache: TanStack Query

Requisições HTTP: Axios


⚙️ Configuração (Setup Local)
Para rodar o projeto localmente, siga os seguintes passos.

Pré-requisitos
Node.js

npm 

Expo Go App no seu dispositivo (versão compatível com SDK 53)

Instalação
Clone o repositório

Instale as dependências:

npm install --legacy-peer-deps

(Nota: --legacy-peer-deps é necessária para resolver conflitos).

Configuração da API:

ajuste o seu httpClient.ts

Defina a URL base da sua API:

// src/services/httpClient.ts (Exemplo)
import axios from 'axios';
export const httpClient = axios.create({
  baseURL: 'https://415gtrqutk.execute-api.us-east-1.amazonaws.com',
});

Inicie o Projeto:

npx expo start --clear

Use o Expo Go para escanear o QR Code e abrir o aplicativo.


🔑 Autenticação
O token de autenticação JWT é gerenciado pela AuthContext e armazenado localmente. O TanStack Query é configurado para manter os dados do usuário (user key) em cache por , garantindo que a navegação seja instantânea.


## Imagens:

Home
<img src="./images/home" alt="Tela inicial do aplicativo" width="300px" />

Tela de análise por imagem
<img src="./images/imagem" alt="Tela de análise por imagem" width="300px" />

Tela de gravação de áudio
<img src="./images/audio" alt="Tela de gravação de áudio" width="300px" />

Detalhes da refeição processada
<img src="./images/refeicao" alt="Detalhes da refeição processada" width="300px" />