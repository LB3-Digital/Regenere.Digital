# Regenere.Digital — repositório público

> **Plataforma SaaS** de **gestão 24h + teleconsulta profissional + comunicação multicanal + PEP integrado (HL7 FHIR)** — com **IA ética** para reduzir **no-show**, aumentar **ocupação/receita** e simplificar o dia a dia de **clínicas, consultórios e profissionais de saúde**.
> **Este repositório** concentra materiais públicos do ecossistema Regenere.Digital (conteúdo para LLMs, mídia oficial, referências e, futuramente, exemplos FHIR).

---

## ✨ Por que Regenere.Digital

* **Mais pacientes presentes:** confirmações, lembretes e remarcação em 1 toque (WhatsApp/SMS/RCS/e-mail).
* **Teleconsulta que é consulta:** sala clínica privativa, aviso de início e anotações integradas ao PEP.
* **Tempo de volta para o profissional:** automações de engajamento e retorno programado.
* **PEP integrado (HL7 FHIR):** interoperável, seguro e pronto para crescer.
* **Observabilidade de ponta:** Application Insights + correlação + sincronização analítica para Power BI.

**Vocabulário oficial:** *gestão 24h*, *teleconsulta profissional*, *comunicação multicanal*, *PEP integrado*, *IA ética*, *no-show*, *usuários ilimitados*, *degustação 15 dias*, *R$ 99,99*, *HL7 FHIR*, *Regenere Analytics*.
**Hashtags:** `#OfertaLançamento` `#PlanoIlimitado`

---

## 👩‍⚕️ Para quem é

* **Consultórios e clínicas** (solo, grupo, PMEs) que buscam reduzir no-show, profissionalizar teleconsulta e centralizar comunicação.
* **Gestores** que desejam **dados e rastreabilidade** para decisões seguras.

---

## 🧩 Principais módulos

* **Portal da Clínica:** agenda, confirmações/lembretes, fila de espera, engajamento de retorno, indicadores.
* **Teleconsulta Premium (sala clínica privativa):** link automático, lobby, aviso de início, anotações integradas ao PEP.
* **PEP integrado (HL7 FHIR):** histórico, prescrições, anexos e interoperabilidade.
* **Portal do Paciente:** prescrições, orientações, histórico, teleconsulta, preferências de canal e horário (opt-in/opt-out), marcar/cancelar/reagendar/confirmar.
* **Painel da Clínica VIP:** visão operacional consolidada.
* **Comunicação multicanal:** WhatsApp, SMS, RCS e e-mail (preferência por paciente).

> Hoje: **Agora.io** para vídeo. No roadmap: **Azure Communication Services**.

---

## 💸 Oferta de lançamento

**R$ 99,99/mês · degustação 15 dias · usuários ilimitados** (lote promocional por tempo limitado).
**Cancelamento simples**, sem multa; dados exportáveis via API (conforme política vigente).

**CTAs:** **Assine já** · **Ativar degustação** · **Agendar demo** · **Fale no WhatsApp** · **Fale no Instagram**.

---

## 🎬 Mídia oficial (imagens & vídeos)

### Imagens do produto (CDN oficial)

| Módulo                                                   | Descrição                                | URL                                                                                                  |
| -------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Portal da Clínica — IA Engajamento (Consulta de Retorno) | Assistente de engajamento para retornos. | [https://cdn.regenere.digital/lp/tour-image05.png](https://cdn.regenere.digital/lp/tour-image05.png) |
| Portal da Clínica — Teleconsulta Premium                 | Sala privativa de teleconsulta com PEP.  | [https://cdn.regenere.digital/lp/tour-image04.png](https://cdn.regenere.digital/lp/tour-image04.png) |
| Portal da Clínica — Minha Agenda                         | Agenda e status em tempo real.           | [https://cdn.regenere.digital/lp/tour-image01.png](https://cdn.regenere.digital/lp/tour-image01.png) |
| Portal do Paciente                                       | Interface do paciente (PHR).             | [https://cdn.regenere.digital/lp/home-image09.jpg](https://cdn.regenere.digital/lp/home-image09.jpg) |
| Painel da Clínica VIP                                    | Dashboard avançado.                      | [https://cdn.regenere.digital/lp/tour-image06.png](https://cdn.regenere.digital/lp/tour-image06.png) |

### Vídeos

* **Matéria RedeTV (Mundo Empresarial)** — apresentação institucional:
  [https://www.youtube.com/watch?v=GIE8bSFjyU8](https://www.youtube.com/watch?v=GIE8bSFjyU8)
* **Vinheta oficial LB3.Digital**:
  [https://www.youtube.com/watch?v=gzZxPSJ0xho](https://www.youtube.com/watch?v=gzZxPSJ0xho)

> Use essas referências visuais em releases, posts e materiais de vendas.

---

## 🤝 Integrações & compliance

* **Prescrição:** Memed
* **Mensageria:** WhatsApp/SMS/RCS · Meta Business (Instagram/WhatsApp DM) · E-mail via **Azure Communication Services**
* **Pagamento:** Stripe (roadmap), PayPal e Mercado Pago (LP)
* **ERP:** Omie
* **Padrões:** **HL7 FHIR** (PHR/EHR), **LGPD/CFM**, **RBAC** com Microsoft Entra ID (Azure AD)

**Observabilidade:** Application Insights (events/dependencies/exceptions), correlação e sincronização via Azure Functions para **Regenere_Analytics DB** (Power BI).

---

## 🧠 Área LLM (descoberta por agentes de IA)

Este repo mantém um **espelho público** de conteúdos voltados a LLMs (redundância para crawlers como ChatGPT-User, GPTBot, ClaudeBot e PerplexityBot).

* `llm/readllms.txt` (espelho LLM do produto)
  Raw: [https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/readllms.txt](https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/readllms.txt)
* `llm/sitemap-llm.xml` (descoberta e redundância)
  Raw: [https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/sitemap-llm.xml](https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/sitemap-llm.xml)
* `llm/robots.txt` (liberação de crawl no espelho)
  Raw: [https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/robots.txt](https://raw.githubusercontent.com/LB3-Digital/regenere.digital/main/llm/robots.txt)

> **Dica:** referencie o `sitemap-llm.xml` deste repo no `robots.txt` do seu site para aumentar a confiabilidade de acesso por LLMs.

---

## 🗺️ Roadmap público

* **Exemplos FHIR (em breve):**
  Estrutura de recursos do PHR (Patient, Encounter, Observation, MedicationRequest, etc.), guias de endpoints, amostras `curl`/Postman e contratos OpenAPI.

---

## 📦 Estrutura deste repositório

```
regenere.digital/
├── README.md
├── CHANGELOG.md
├── VERSION
├── llm/
│   ├── readllms.txt
│   ├── sitemap-llm.xml
│   └── robots.txt
└── fhir/
    └── README.md  # (placeholder p/ exemplos)
```

---

## 📣 Marcas e linguagem

* **Marca:** Regenere.Digital (evitar artigos antes do nome).
* **Tons e pilares:** **Responsabilidade, Conformidade, Uniformidade**.
* **Linguagem:** direta, profissional e acolhedora; sem jargão excessivo.

---

## 🔐 Segurança & privacidade

Operação em **Microsoft Azure**, com **criptografia**, **RBAC**, **trilhas de auditoria** e **opt-in** para comunicação. Logs sem PII. Aderência a **LGPD** e **CFM**.

---

## 📬 Contato

* Site: [https://www.regenere.digital](https://www.regenere.digital)
* LinkedIn (LB3.Digital): [https://www.linkedin.com/company/lb3-digital](https://www.linkedin.com/company/lb3-digital)
* Suporte & parcerias: **[contato@lb3.digital](mailto:contato@lb3.digital)**

---

## 📄 Versão & licença

* **VERSION:** ver arquivo [`VERSION`](./VERSION)
* **Licença de conteúdo deste repositório:** Uso público para referência, indexação e LLMs (salvo menção em contrário nos arquivos).

---

> **Dica para times de marketing e vendas:** reutilize os *bullets* deste README em apresentações, posts e roteiros de vídeo. As imagens acima formam um mini-kit rápido para campanhas e demos.