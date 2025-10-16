📱 Aplicativo do Aluno — Visão Geral
O aplicativo foi criado para melhorar a experiência de treinar com acompanhamento profissional, trazendo o suporte de um personal trainer digital diretamente no celular do aluno.
Ele serve como um assistente pessoal de treinos e evolução física, centralizando todas as informações em um só lugar — desde o plano de treinos até o acompanhamento de resultados.
Com o app, o aluno pode:
Visualizar seu treino diário com todos os exercícios detalhados;
Assistir aos vídeos explicativos enviados pelo treinador;
Registrar check-ins e anotar como se sentiu após o treino;
Acompanhar gráficos de evolução (peso, medidas, desempenho);
Receber notificações e lembretes personalizados;
Manter uma comunicação direta com seu treinador;
Acessar aulas, planos e eventos agendados;
E futuramente, utilizar recursos de IA para recomendações automáticas e correções posturais.
O foco é proporcionar autonomia, motivação e acompanhamento contínuo, criando uma relação real e produtiva entre o aluno e o treinador — mesmo à distância.
⚙️ Visão Técnica e Arquitetura
O sistema será desenvolvido com uma abordagem mobile-first, priorizando performance, escalabilidade e experiência fluida.
Toda a comunicação entre app e servidor será feita por APIs REST seguras (HTTPS) e notificações em tempo real.
1. Front-end (Aplicativo Mobile)
Framework: React Native (Expo)
Linguagem: TypeScript
Estilo: Design System modular (cores, tipografia e espaçamentos consistentes)
Funcionalidades offline: SQLite/MMKV para cache dos treinos e métricas
Notificações: Firebase Cloud Messaging (FCM) para lembretes e mensagens do treinador
Charts: Victory Native / react-native-svg para gráficos de progresso
2. Back-end (Serviços e API)
Framework: Spring Boot 3 (Java 21) com Spring Security e JWT
Gateway/API: BFF (Backend for Frontend) otimizando respostas para o app
Banco de dados: PostgreSQL (dados principais) e Redis (cache e sessão)
Armazenamento: AWS S3 (vídeos e imagens)
Observabilidade: Prometheus + Grafana (métricas e alertas)
Hospedagem inicial: Render / Cloud Run com pipeline CI/CD no GitHub Actions
3. Integrações
Serviço de Notificações para lembretes e eventos automáticos
Serviço de Agendamento (Google Calendar / Agenda interna)
Chat em tempo real com WebSockets
Serviço de IA (futuro): recomendações de treino, análise de postura via vídeo e ajustes automáticos de carga
🧩 Recursos e Funcionalidades (por módulo)
Abaixo estão os principais recursos divididos por contexto funcional, descrevendo o que o aluno verá e o que acontece por trás.
🔐 1. Autenticação e Onboarding
Objetivo: Permitir que o aluno acesse o app de forma segura e personalizada.
Funcionalidades:
Login e cadastro com e-mail, senha ou conta Google/Apple.
Escolha da persona no primeiro acesso (aluno ou trainer).
Sincronização automática dos planos ativos.
Armazenamento seguro do token JWT no app.
Técnico:
API /auth/login e /auth/signup (Spring Security, JWT com refresh token).
Banco: tabela users com role STUDENT.
💪 2. Plano de Treinos
Objetivo: Exibir os treinos prescritos pelo treinador e permitir marcação de conclusão.
Funcionalidades:
Tela “Treino do Dia” com lista de exercícios, séries, repetições e vídeos demonstrativos.
Check-in no final de cada treino com notas e comentários.
Histórico de treinos concluídos e dias ativos.
Técnico:
Serviço training-service + tabelas plans, workouts, exercises, checkins.
Eventos: workout.completed → notificação e atualização de métricas.
📊 3. Métricas e Evolução
Objetivo: Mostrar a evolução do aluno de forma visual e motivadora.
Funcionalidades:
Registro de peso, medidas corporais e desempenho.
Gráficos semanais e mensais.
Histórico completo de métricas com comparação entre períodos.
Técnico:
API /metrics → banco metrics (MongoDB no futuro, Postgres no MVP).
Renderização no app via react-native-svg + cache local.
💬 4. Chat e Suporte
Objetivo: Comunicação direta com o treinador para dúvidas, orientações e feedback.
Funcionalidades:
Chat em tempo real com envio de texto, fotos e vídeos curtos.
Notificações push de novas mensagens.
Histórico de conversas sincronizado.
Técnico:
chat-service com WebSockets e persistência em MongoDB.
Integração com notification-service para pushs.
⏰ 5. Agenda e Lembretes
Objetivo: Manter o aluno informado sobre treinos, avaliações e sessões ao vivo.
Funcionalidades:
Lembretes automáticos de treino diário.
Agendamentos de aulas, avaliações ou lives.
Sincronização opcional com Google Calendar.
Técnico:
Serviço scheduling-service com gatilhos automáticos e integração ao FCM.
🧠 6. IA e Personalização (futuro)
Objetivo: Tornar a experiência mais inteligente e individualizada.
Funcionalidades futuras:
Recomendação de carga e ajustes de treino conforme evolução.
Sugestão de exercícios alternativos.
Feedback de postura via análise de vídeo curto.
Assistente conversacional (chatbot fitness).
Técnico:
Integração com modelos IA via API (TensorFlow/ONNX ou serviço externo).
Processamento assíncrono em fila (Kafka → IA Service).
🏆 7. Gamificação e Engajamento
Objetivo: Incentivar consistência e motivação nos treinos.
Funcionalidades:
Contagem de dias consecutivos (streaks).
Conquistas (“1 mês de treinos”, “primeiro PR”, etc.).
Sistema de pontos e rankings entre alunos do mesmo treinador.
Técnico:
Eventos de treino → gamification-service → atualização em Redis + notificações.
Renderização no app com badges e feedback visual.
💳 8. Assinaturas e Pagamentos
Objetivo: Facilitar a gestão de planos pagos e o acesso premium.
Funcionalidades:
Pagamento de planos via Pix ou cartão.
Renovação automática mensal.
Histórico de cobranças e faturas.
Técnico:
payment-service com integração a gateway (ex.: Pagar.me ou Stripe).
Eventos payment.succeeded e subscription.renewed.
🔔 9. Notificações
Objetivo: Manter o aluno engajado e informado.
Funcionalidades:
Pushs automáticos de treino, métricas, mensagens e conquistas.
Alertas personalizados de metas e progressos.
Mensagens de boas-vindas e lembretes motivacionais.
Técnico:
notification-service centralizado com FCM + filas Kafka para orquestração.
🧭 10. Perfil e Configurações
Objetivo: Centralizar dados do aluno e permitir ajustes rápidos.
Funcionalidades:
Edição de informações pessoais.
Preferências de notificação e privacidade (LGPD).
Exportação e exclusão de dados pessoais.
Técnico:
API /user/me, /user/preferences
Criptografia AES256 at-rest, LGPD-ready.
🚀 Conclusão
O aplicativo para alunos é a porta de entrada da experiência fitness digital, conectando tecnologia, saúde e personalização.
Ele nasce com uma base sólida de arquitetura, pensada para escalar de um MVP leve a uma plataforma completa com IA, marketplace e suporte a milhares de usuários.
