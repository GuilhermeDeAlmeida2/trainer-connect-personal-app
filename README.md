# Trainer Connect - Trainer App

Aplicativo mobile para personal trainers gerenciarem seus alunos e treinos.

## 🚀 Tecnologias

- **Expo** + **React Native** + **TypeScript**
- **React Navigation** (Stack + Bottom Tabs)
- **react-native-calendars** para calendário
- **AsyncStorage** para persistência de dados
- **ESLint** + **Prettier** para qualidade de código

## 📱 Funcionalidades (MVP)

- ✅ **Login Mock** - Autenticação simulada
- ✅ **Tela Principal** - Calendário de treinos com marcações
- ✅ **Navegação por Tabs** - Home, Alunos, Planos, Agenda, Financeiro, Perfil
- ✅ **Gerenciamento de Sessão** - Persistência com AsyncStorage
- ✅ **UI Responsiva** - Design limpo e moderno

## 🏗️ Estrutura do Projeto

```
src/
├── navigation/          # Navegação (AuthNavigator, AppNavigator)
├── screens/            # Telas do app
├── components/         # Componentes reutilizáveis
├── services/           # Serviços mock (auth, trainings)
├── state/              # Gerenciamento de estado (sessão)
└── styles/             # Tema e estilos globais
```

## 🚦 Como Executar

### Pré-requisitos
- Node.js 18+
- Expo CLI
- Android Studio / Xcode (para emuladores)

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npm start

# Para Android
npm run android

# Para iOS
npm run ios
```

### Login de Teste
Use qualquer email e senha para testar o login (exemplo: `teste@email.com` / `123456`)

## 🎯 Fluxo do App

1. **Abertura** → Detecta sessão salva ou mostra login
2. **Login** → Autenticação mock → Vai para tabs
3. **Home** → Calendário com treinos marcados
4. **Navegação** → Tabs funcionais com placeholders
5. **Perfil** → Botão "Sair" limpa sessão

## 📅 Dados Mock

- **Treinos**: Datas pré-definidas com treinos simulados
- **Calendário**: Marcações automáticas no mês atual
- **Sessão**: Token mock salvo no AsyncStorage

## 🔧 Scripts Disponíveis

```bash
npm start          # Inicia o Expo
npm run android    # Executa no Android
npm run ios        # Executa no iOS
npm run lint       # Executa ESLint
```

## 📝 Próximos Passos

- Integração com API real
- Funcionalidades completas das telas placeholder
- Notificações push
- Sincronização offline
- Relatórios e analytics

## 🎨 Design

- **Tema**: Cores azuis (#007AFF) e cinzas
- **Tipografia**: Hierarquia clara (H1, H2, H3, Body, Caption)
- **Componentes**: Cards, botões, inputs padronizados
- **Responsivo**: Adaptável a diferentes tamanhos de tela

