# Arquitetura de Solução (Mobile-First) — Trainers & Alunos

> Ecossistema modular para personal trainers e alunos, com foco em apps móveis, escalabilidade e IA assistiva.

---

## 1) Diagrama de Alto Nível

```mermaid
flowchart LR
  subgraph Mobile
    A1[App Aluno (React Native)]
    A2[App Trainer (React Native)]
  end

  A1 -- HTTPS/REST+WS --> G[(API Gateway / BFF)]
  A2 -- HTTPS/REST+WS --> G

  G --> AU[Auth Service]
  G --> USR[User Service]
  G --> TRN[Training Service]
  G --> MET[Metrics Service]
  G --> PAY[Payment Service]
  G --> NOTIF[Notification Service]
  G --> CHAT[Chat/Support Service]
  G --> SCH[Scheduling Service]

  subgraph Async/Eventos
    MQ[Kafka/RabbitMQ]
  end

  TRN -- eventos --> MQ
  MET -- eventos --> MQ
  PAY -- eventos --> MQ
  SCH -- eventos --> MQ
  NOTIF -- consume --> MQ

  subgraph Dados
    PG[(PostgreSQL)]
    MG[(MongoDB)]
    RD[(Redis Cache)]
    S3[(Object Storage - S3)]
  end

  AU --- PG
  USR --- PG
  TRN --- PG
  MET --- MG
  PAY --- PG
  CHAT --- MG
  NOTIF --- PG
  SCH --- PG
  G --- RD
  TRN --- S3
  CHAT --- S3

  subgraph Observabilidade
    O1[Prometheus]
    O2[Grafana]
    O3[ELK / OpenSearch]
  end

  G --- O1
  G --- O3
  TRN --- O1
  PAY --- O1
  PAY --- O3
```

---

## 2) Domínios e Serviços

**Auth Service**

* OAuth2/JWT com refresh; social login (Apple/Google)
* Gestão de papéis (trainer, aluno, admin)

**User Service**

* Perfis, onboarding, preferências, LGPD (consentimentos)

**Training Service**

* Exercícios, bibliotecas de vídeos, templates de planilhas, prescrição por período
* Versões de treinos, check-ins, feedback por exercício

**Metrics Service**

* Registro de métricas: peso, medidas, PRs, RPE, tempo de descanso
* Séries temporais (MongoDB) + agregações

**Scheduling Service**

* Agenda de sessões 1:1 e grupos; integração (Google/Apple Calendar)

**Chat/Support Service**

* Mensageria trainer↔aluno; threads por treino; anexo de mídia
* Bot/IA para FAQs e triagem

**Payment Service**

* Assinaturas e repasses a trainers (split)
* Meios: Pix, cartão, boleto (gateway local)

**Notification Service**

* Push (FCM/APNs), e-mail, in-app; campanhas e triggers por evento

---

## 3) BFF / API Gateway

* **BFF para Mobile**: endpoints agregados e modelados para telas (reduz overfetch/underfetch)
* Rate limiting, CORS, circuit breaker
* Versionamento de API (v1, v2)

---

## 4) Modelagem de Dados (resumo)

**Relacional (PostgreSQL)**

* users(id, role, name, email, locale, consent_flags, ...)
* trainers(id, user_id, cref, bio, pricing)
* students(id, user_id, trainer_id, goal, health_notes)
* plans(id, trainer_id, title, period_type, price, visibility)
* workouts(id, plan_id, day_index, notes)
* exercises(id, slug, title, media_url, muscle_group, equipment, cues)
* workout_exercises(workout_id, exercise_id, sets, reps, tempo, rest)
* subscriptions(id, student_id, plan_id, status, started_at, renewed_at)
* payments(id, subscription_id, amount, method, status)
* schedules(id, owner_id, start_at, end_at, type)

**Documental/Time-series (MongoDB)**

* metrics{ userId, date, type, values[], source }
* chat_messages{ threadId, from, to, message, attachments[] }

**Cache (Redis)**

* sessões, tokens, feature flags, throttling

**Arquivos (S3)**

* Vídeos curtos, imagens de exercícios, PDFs de planilhas

---

## 5) Regras de Negócio (exemplos)

* Só trainers verificados podem publicar planos públicos/marketplace
* Aluno só acessa treino se assinatura ativa
* Check-in de treino gera evento `workout.completed` → gamificação + notificação
* Cancelamento de assinatura agenda downgrade no ciclo subsequente

---

## 6) Contratos de API (amostras)

**POST /auth/login** → { email, password } → { accessToken, refreshToken, role }

**GET /me/dashboard (BFF)** → consolida: próximo treino, progresso semanal, notificações

**POST /trainings/plans** (trainer)

```json
{
  "title": "Hipertrofia 8 semanas",
  "periods": 2,
  "workouts": [ { "day": 1, "exercises": [ {"exerciseId": "squat", "sets":4, "reps":"6-8", "rest":90 } ] } ]
}
```

**POST /metrics** (aluno)

```json
{
  "type": "body",
  "date": "2025-10-14",
  "values": {"weight": 82.4, "waist": 86}
}
```

**Webhook /payments** (gateway→PAY)

```json
{ "event":"payment.succeeded", "subscriptionId":"sub_123", "amount": 6990, "currency":"BRL" }
```

---

## 7) Eventos (EDA) — exemplos

* `user.onboarded`, `trainer.verified`, `subscription.renewed`
* `workout.completed`, `metric.recorded`, `chat.new_message`
* `payment.succeeded|failed`, `notification.sent`

**Exemplo**

```json
{
  "eventId": "evt-9f2...",
  "type": "workout.completed",
  "occurredAt": "2025-10-14T23:05:00Z",
  "actor": {"userId": "u_42"},
  "payload": {"workoutId": "w_777", "durationSec": 2140, "rpe": 7}
}
```

---

## 8) Não Funcionais

* **Disponibilidade**: alvo 99,9% (multi-AZ)
* **Escala**: autoscaling horizontal; CDN para mídias
* **Segurança**: OAuth2, TLS 1.2+, KMS; LGPD (direito ao esquecimento, portabilidade)
* **Observabilidade**: métricas RED/USE; tracing distribuído (OpenTelemetry)
* **Qualidade**: cobertura de testes 70%+ (unit/integration/e2e), testes de carga

---

## 9) Roadmap MVP (3 Fases)

### MVP 1 — **Viabilidade & Adoção Inicial** (4–6 semanas)

* Apps RN (Aluno/Trainer) com onboarding
* BFF + Auth + User + Training (CRUD básico)
* Check-in de treino + métricas simples (peso)
* Push notifications básicas
* Infra básica (CI/CD, observabilidade mínima)

### MVP 2 — **Engajamento & Receita** (5–7 semanas)

* Payment Service (assinaturas Pix/cartão, split)
* Scheduling (agenda/Google Calendar)
* Chat 1:1 com anexos leves
* Painel do trainer (dashboard de alunos)
* Métricas avançadas + gráficos

### MVP 3 — **Escala & IA** (6–8 semanas)

* Marketplace de planos públicos
* Recomendação de treino (heurística + IA leve)
* Gamificação (badges, streaks)
* Postura/pose (análise por vídeo curto opcional)

---

## 10) Backlog Priorizado (excertos)

**P0 (MVP1)**

* [ ] Como aluno, quero ver o treino do dia e marcar concluído
* [ ] Como trainer, quero criar um plano com exercícios e séries
* [ ] Como aluno, quero registrar meu peso e ver um gráfico semanal
* [ ] Push de lembrete do treino
* [ ] Autenticação e onboarding com escolha de persona

**P1 (MVP2)**

* [ ] Assinar plano com Pix/cartão
* [ ] Chat in-app com envio de foto/vídeo curto
* [ ] Agendar sessão 1:1; sincronizar com Google Calendar
* [ ] Dashboard do trainer (alunos ativos, adesão, MRR)

**P2 (MVP3)**

* [ ] Marketplace com busca/avaliação de planos
* [ ] IA de recomendação (ajuste de volume/intensidade)
* [ ] Gamificação por streaks e PRs

---

## 11) Métricas & KPIs

* **Adoção**: MAU/DAU, ativações por persona
* **Engajamento**: treinos concluídos/semana, retenção D7/D30, streak médio
* **Receita**: MRR, churn, LTV, ARPA, take rate
* **Qualidade**: crash-free users, p95 latency, erro 5xx por serviço

---

## 12) Segurança & LGPD

* Consentimento granular (marketing, analytics, IA)
* Privacy by design: minimização, criptografia at-rest (AES-256) e in-transit (TLS)
* DSRs: exportar/apagar dados; retenção definida por tipo

---

## 13) Infra & DevEx

* **Cloud**: AWS — EKS (serviços), RDS Postgres, MSK/RabbitMQ, ElastiCache Redis, S3, CloudFront, SES, Cognito/Keycloak
* **CI/CD**: GitHub Actions → testes (JUnit/Jest), SAST, build, deploy; migrações com Flyway
* **Feature flags**: LaunchDarkly/Unleash

---

## 14) Estimativa de Custos (MVP enxuto)

> Valores **ordem de grandeza**/mês, ambiente único prod (baixo tráfego), em BRL.

* EKS/Compute (2–3 nós t3/spot) ............... R$ 700–1.600
* RDS Postgres db.t3.small ..................... R$ 450–700
* Mongo Atlas M0/M2 (ou DocumentDB básico) ..... R$ 0–400
* ElastiCache Redis micro ...................... R$ 150–300
* S3 + CloudFront (mídia leve) ................. R$ 50–200
* MSK/RabbitMQ gerenciado (ou EC2 leve) ........ R$ 0–600
* SES/E-mail + FCM/APNs ........................ R$ 0–100
* Observabilidade básica (OpenSource) .......... R$ 0–100

**Total estimado:** **R$ 1.300 – 4.000/mês** (MVP conservador)

> Observação: Pode reduzir ainda mais usando **Cloud Run/Fargate**, banco único no início e mensageria não gerenciada (apenas futuros eventos críticos).

---

## 15) Riscos & Mitigações

* **Complexidade inicial** → iniciar com monólito modular ou 2–3 serviços + BFF
* **Vídeo/peso de mídia** → limitar duração/resolução; compressão no upload
* **Meios de pagamento** → começar com 1 PSP (ex.: Pix + cartão) e evoluir para split
* **LGPD/segurança** → DPO/processos desde o MVP; logging minimizado

---

## 16) Mapa de Telas (Mobile)

**Aluno**: Login → Onboarding → Dashboard → Treino do Dia → Exercício (player) → Check-in → Métricas (gráficos) → Chat → Agenda

**Trainer**: Login → Onboarding → Meus Alunos → Plano/Editor → Biblioteca de Exercícios → Agenda → Financeiro → Chat

---

## 17) Testes & Qualidade

* Unit (60–70%), Integration (Testcontainers), E2E Mobile (Detox)
* Contratos (PACT) BFF↔serviços
* Load: k6 em cenários de picos (check-ins simultâneos)

---

## 18) Próximos Passos (proposta)

1. Especificar 10–15 endpoints BFF para telas do MVP1
2. Definir esquema inicial de dados (Flyway + seed de exercícios)
3. Prototipar 8 telas-chave (Figma) e fluxo de onboarding
4. Pipeline CI/CD básico e ambientes (dev/stage/prod)
5. PoC de push notification + agendamento

---

**Pronto para detalhar o backlog por sprint (com estimativas em pontos) e rascunhar os endpoints BFF para cada tela.**
