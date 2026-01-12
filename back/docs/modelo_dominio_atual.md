# Modelo de Domínio - Sistema Atual

Este documento descreve a estrutura atual do sistema, baseada na organização real do código em `/src`.

## 1. Domínios Principais

### 1.1 Controle de Acesso e Autenticação
- **Módulos:**
  - `/access-control`: Controle de permissões e níveis de acesso
  - `/authenticate`: Autenticação de usuários
  - `/crypt`: Serviços de criptografia

### 1.2 Carteira e Transações
- **Módulos:**
  - `/wallet`: Gestão de carteiras
  - `/transaction`: Processamento de transações
  - `/movement`: Registro de movimentações
  - `/account-engine`: Motor de contas
  - `/account-alert`: Alertas de conta

### 1.3 Notificações e Comunicações
- **Módulos:**
  - `/notification`: Sistema de notificações
  - `/ses`: Integração com Amazon SES para emails
  - `/recaptcha`: Validação via Google ReCaptcha

### 1.4 Publicações e Periódicos
- **Módulos:**
  - `/publication`: Gestão de publicações
  - `/periodical`: Gestão de periódicos

### 1.5 Gestão de Pendências
- **Módulos:**
  - `/pendency`: Gestão de pendências
  - `/pendency-sla`: Monitoramento de SLAs

### 1.6 Auditoria e Logs
- **Módulos:**
  - `/audit-log`: Registro de auditoria
  - `/data-lake`: Armazenamento de dados históricos

### 1.7 Utilitários e Infraestrutura
- **Módulos:**
  - `/utils`: Funções utilitárias
  - `/redis-cache`: Cache com Redis
  - `/files-upload`: Upload de arquivos
  - `/pagination`: Paginação de resultados
  - `/config`: Configurações do sistema
  - `/common`: Componentes comuns
  - `/_prisma-service`: Serviço de banco de dados

## 2. Integrações Externas

### 2.1 AWS
- **Amazon SES:** Envio de emails
- **Amazon S3:** Armazenamento de arquivos

### 2.2 Redis
- Cache de dados
- Otimização de performance

### 2.3 Google ReCaptcha
- Validação de formulários
- Prevenção de spam

## 3. Fluxos Principais

### 3.1 Fluxo de Autenticação
1. Usuário tenta autenticar
2. Sistema valida credenciais
3. Sistema verifica permissões
4. Sistema gera token de acesso

### 3.2 Fluxo de Transação
1. Carteira processa transação
2. Sistema registra movimento
3. Sistema atualiza saldo
4. Sistema gera notificação (se necessário)

### 3.3 Fluxo de Pendência
1. Sistema cria pendência
2. Sistema monitora SLA
3. Sistema gera alertas (se necessário)
4. Sistema registra resolução

## 4. Características Técnicas

### 4.1 Cache
- Redis para cache de dados
- Cache de carteiras e transações
- Otimização de consultas frequentes

### 4.2 Armazenamento
- Prisma como ORM
- Data Lake para dados históricos
- S3 para arquivos

### 4.3 Segurança
- Criptografia de dados sensíveis
- Validação via ReCaptcha
- Controle de acesso granular

## 5. Observações

- Sistema modular e bem organizado
- Separação clara de responsabilidades
- Integrações bem definidas
- Foco em performance e segurança
- Preparado para escalabilidade

## 6. Próximos Passos Sugeridos

1. Documentação de APIs
2. Testes automatizados
3. Monitoramento de performance
4. Análise de segurança
5. Plano de backup e recuperação 