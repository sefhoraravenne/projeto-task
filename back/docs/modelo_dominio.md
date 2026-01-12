# Modelo de Domínio - Visão Arquitetural

Este documento descreve o modelo de domínio do sistema, conforme representado no arquivo `modelo_dominio.dot`. O modelo foi baseado na estrutura real do projeto e organizado em domínios bem definidos.

---

## 1. Organização dos Domínios

O sistema está organizado em domínios independentes, cada um responsável por uma parte específica do negócio. Esta organização promove modularidade, clareza de responsabilidades e facilita a evolução do sistema.

### Domínios Principais:
- **Controle de Acesso e Autenticação:** Gerencia usuários, perfis e autenticação.
- **Carteira e Transações:** Gerencia carteiras, transações e movimentações.
- **Notificações:** Centraliza o envio de notificações.
- **Publicações:** Gerencia publicações do sistema.
- **Pendências:** Controla pendências e seus prazos.
- **Auditoria:** Registra logs de auditoria do sistema.

---

## 2. Entidades Principais
- **Usuário:** Representa o usuário do sistema.
- **Perfil:** Informações detalhadas do usuário.
- **Carteira:** Carteira do usuário.
- **Transação:** Registro de transação financeira.
- **Movimento:** Movimentação financeira.
- **Notificação:** Mensagem enviada ao usuário.
- **Publicação:** Conteúdo publicado no sistema.
- **Pendência:** Item pendente de resolução.
- **Log de Auditoria:** Registro de eventos do sistema.

---

## 3. Serviços de Domínio
- **Serviço de Autenticação:** Gerencia autenticação de usuários.
- **Serviço de Controle de Acesso:** Controla permissões e acessos.
- **Serviço de Carteira:** Gerencia carteiras e saldos.
- **Serviço de Transação:** Processa transações financeiras.
- **Serviço de Notificação:** Envia notificações.
- **Serviço de Publicação:** Gerencia publicações.
- **Serviço de Pendência:** Controla pendências.
- **Serviço de Auditoria:** Registra logs de auditoria.

---

## 4. Eventos de Domínio
- **UsuárioCriado:** Usuário cadastrado no sistema.
- **UsuárioAutenticado:** Usuário realizou login.
- **TransaçãoCriada:** Nova transação registrada.
- **MovimentoRegistrado:** Movimento financeiro registrado.
- **NotificaçãoEnviada:** Notificação enviada ao usuário.
- **PublicaçãoCriada:** Nova publicação criada.
- **PendênciaCriada:** Nova pendência registrada.
- **PendênciaResolvida:** Pendência resolvida.
- **EventoAuditado:** Evento registrado em auditoria.

---

## 5. Integrações Externas
- **Serviço SES:** Envio de e-mails.
- **Serviço ReCaptcha:** Validação de captcha.
- **Cache Redis:** Cache de dados.
- **Data Lake:** Armazenamento de dados históricos.

---

## 6. Relacionamentos e Fluxos
- **Usuário** possui **Perfil** e **Carteira**.
- **Carteira** contém **Transações**.
- **Transação** gera **Movimento**.
- **Usuário** cria **Publicações**.
- **Usuário** tem **Pendências**.
- **Usuário** gera **Logs de Auditoria**.

### Exemplo de Fluxo de Eventos:
1. **UsuárioCriado** → dispara notificação de boas-vindas.
2. **TransaçãoCriada** → gera **MovimentoRegistrado**.
3. **MovimentoRegistrado** → dispara notificação.
4. **PendênciaCriada** → dispara notificação.
5. **PendênciaResolvida** → dispara notificação.
6. **PublicaçãoCriada** → dispara notificação.
7. **EventoAuditado** → armazena no Data Lake.

---

## 7. Integrações e Serviços
- **Autenticação** → valida com ReCaptcha.
- **Notificações** → envia via SES.
- **Carteira** → cache em Redis.
- **Transações** → armazena no Data Lake.
- **Auditoria** → registra no Data Lake.

---

## 8. Extensibilidade
O modelo é facilmente extensível: novos domínios, entidades, eventos e integrações podem ser adicionados conforme novas necessidades de negócio surgem.

---

## 9. Observações Finais
- A arquitetura promove desacoplamento entre domínios.
- Eventos de domínio facilitam a comunicação entre contextos.
- Integrações externas são bem definidas e isoladas.
- O sistema é preparado para escalabilidade e manutenção. 