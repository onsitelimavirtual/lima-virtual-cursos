# Relatório de auditoria e evolução dos cursos — Lima Virtual Cursos

**Data:** 15/12/2026  
**Repositório:** `onsitelimavirtual/lima-virtual-cursos`  
**Branch de trabalho:** `audit/cursos-integral-qa-2026`  
**Base:** `release/cursos-mercado-2026`  
**Escopo:** Inteligência Artificial Estendida (80h) e Programação Assistida por IA (100h).  
**Fora do escopo:** SWIRI Academy (20h), que permanece projeto educacional independente da Academia Lima Virtual.

## 1. Resumo executivo

A auditoria confirmou que as matrizes curriculares e páginas dos dois cursos já existiam, mas havia diferenças importantes de profundidade didática, avaliação e fluxo de certificação.

Foram aplicadas melhorias em branch isolada:
- IA Estendida: acrescentadas duas aulas de aprofundamento por módulo, totalizando 16 novas aulas complementares em oito módulos; exemplos práticos correspondentes foram adicionados à camada de enriquecimento existente.
- Programação Assistida por IA: banco de avaliação ampliado de 12 para 32 questões formativas, distribuídas por lógica, HTML, CSS, JavaScript, APIs, segurança, QA e implantação.
- Certificação de Programação: removida a geração de prévia local que poderia ser confundida com emissão oficial; agora a conclusão é sincronizada, a solicitação é registrada no backend, e a apresentação do certificado depende de registro emitido e não revogado.
- Certificado: criado renderizador premium dinâmico para cursos, seguindo a linguagem visual do certificado da IA Estendida (A4 horizontal, azul-marinho, dourado e QR Code de validação).
- Adaptador da plataforma: adicionadas consultas autenticadas da solicitação e do certificado emitido.
- IA Estendida: incluída a folha de estilos premium referenciada pela página, que não estava presente no caminho esperado do repositório.
- CI: adicionado workflow de QA estático para verificar estrutura HTML, sintaxe JavaScript inline, recursos locais, matrizes horárias e integração de certificação.

## 2. Matrizes e conteúdo

### Inteligência Artificial Estendida — 80 horas

| Módulo | Carga |
|---|---:|
| Fundamentos e responsabilidade | 8h |
| Prompts e raciocínio estruturado | 10h |
| Aplicações web com HTML, CSS e JS | 12h |
| Automação e IA local | 12h |
| Supabase, identidade e segurança | 10h |
| UX, QA e qualidade de entrega | 10h |
| Publicação e mercado | 8h |
| Projeto profissional aplicado | 10h |
| **Total** | **80h** |

A página já possuía três aulas por módulo, leituras/mapas e camada de exemplos. Foram adicionadas duas aulas por módulo:
1. Ciclo de vida e avaliação de sistemas de IA; matriz de riscos e governança.
2. Prompts como especificações testáveis; verificação factual e prevenção de alucinações.
3. Arquitetura web segura; integração e testes de interface.
4. Automação confiável e idempotência; IA local, privacidade e limites.
5. Identidade/autenticação/autorização; dados, APIs e proteção operacional.
6. Estratégia de testes e rastreabilidade; aceite, observabilidade e melhoria contínua.
7. Precificação e sustentabilidade; operação, atendimento e direitos do consumidor.
8. Projeto aplicado; apresentação técnica e defesa de decisões.

As aulas adicionais mantêm a carga horária original; são aprofundamentos dentro das unidades, não acréscimo à carga oficial.

### Programação Assistida por IA — 100 horas

| Unidade | Carga |
|---|---:|
| Fundamentos de desenvolvimento e IA estendida | 6h |
| Lógica computacional e algoritmos | 8h |
| Engenharia de prompts e colaboração com IA | 8h |
| HTML semântico e arquitetura da interface | 8h |
| CSS, responsividade e UX | 8h |
| JavaScript: comportamento, DOM e tratamento de erros | 12h |
| Dados, persistência e APIs | 8h |
| QA, segurança, privacidade e confiabilidade | 10h |
| Entrega de produto, implantação e manutenção | 12h |
| Laboratório técnico autoral e banca de projeto | 20h |
| **Total** | **100h** |

A estrutura existente já continha objetivos, tópicos, texto de estudo, exemplos, atividades, entregáveis, listas de verificação e sequência pedagógica por unidade. O banco formativo foi ampliado de 12 para 32 questões, reforçando casos de teste, semântica HTML, acessibilidade, responsividade, segurança, APIs, backup, regressão, evidências de QA e handoff de implantação.

O Write and Back Lab permanece recurso integrado ao desenvolvimento web com IA, não um curso separado.

## 3. Certificação — padrão da IA Estendida

### IA Estendida
A página mantém seu fluxo de certificação próprio e o renderizador premium existente, com verificação por código/QR e validação administrativa. Não foi substituído o modelo já utilizado.

### Programação Assistida por IA
A implementação anterior apresentava uma prévia local de certificado, com identificação de “prévia de conclusão”, sem emissão institucional. Isso não era equivalente ao fluxo de certificado da IA Estendida.

A nova implementação:
1. exige os critérios locais de conclusão do curso;
2. sincroniza o estado final com o backend;
3. solicita o certificado por RPC autenticada;
4. respeita a exigência de matrícula ativa;
5. informa que a solicitação aguarda análise administrativa;
6. consulta o registro emitido no banco, sem permitir que o navegador invente um código ou data;
7. renderiza o certificado apenas quando há registro emitido e não revogado;
8. inclui link e QR Code para validação online.

A arte é dinâmica para suportar o título e a carga horária do curso de 100h, mantendo a linguagem visual azul-marinho/dourado do modelo de referência. O emissor é obtido do registro oficial.

## 4. Verificação do backend consultado

O projeto Supabase associado ao portal contém:
- dois cursos cadastrados como publicados: IA Estendida (80h) e Programação Assistida por IA (100h);
- tabelas próprias para cursos, matrículas, progresso, solicitações e certificados;
- RLS habilitada nas tabelas `lvc_*` consultadas;
- funções de solicitação, emissão administrativa e verificação de certificados.

A função `lvc_request_certificate` aceita a solicitação do curso `programacao-assistida-ia`, exige autenticação, matrícula ativa e progresso registrado em 100%. A emissão administrativa verifica novamente progresso e matrícula antes de criar o certificado.

**Estado observado no banco durante a auditoria:** zero matrículas, zero linhas de progresso, zero solicitações e zero certificados nas tabelas gerais `lvc_*`. Portanto, não havia conta/aluno matriculado com a qual executar o fluxo real de ponta a ponta. A IA Estendida mantém seu fluxo legado específico e registros próprios.

## 5. QA realizado e evidências

### Verificações estáticas realizadas
- Confirmada matriz IA Estendida: oito módulos e soma de 80h.
- Confirmada matriz Programação Assistida: dez unidades e soma de 100h.
- Confirmada inclusão de 16 aulas adicionais na IA Estendida e exemplos correspondentes.
- Confirmado banco de 32 questões na Programação Assistida.
- Confirmada chamada do fluxo de solicitação de certificado pelo backend.
- Confirmada consulta autenticada dos certificados emitidos.
- Confirmado uso do renderizador premium e do QR Code.
- Confirmada inclusão do CSS premium ausente no caminho referenciado.
- Confirmada correspondência entre tags de abertura e fechamento de scripts nos arquivos principais.

### Limitações da homologação
O ambiente disponível não forneceu uma execução de navegador automatizada nem contas de teste com matrículas ativas. O workflow GitHub Actions foi adicionado, mas não retornou execução/status para os commits consultados. Assim, não é correto declarar aprovados:
- teste real em Android e desktop;
- navegação visual e todos os cliques;
- login/logout/Google OAuth em sessão real;
- matrícula, checkout e webhook ponta a ponta;
- sincronização concorrente e recuperação de progresso;
- solicitação, aprovação e renderização de certificado com registro real;
- impressão física/PDF em diferentes navegadores;
- avaliação pedagógica por especialista externo.

## 6. Riscos e ações restantes para homologação final

1. Executar o workflow de QA estático no GitHub e corrigir qualquer falha encontrada.
2. Realizar teste guiado em navegador desktop e Android.
3. Criar conta de homologação e matrícula de teste com validade controlada.
4. Validar progresso em 100%, solicitação pendente, aprovação administrativa, emissão, consulta pública e revogação de certificado.
5. Validar autenticação e recuperação de sessão, inclusive Google OAuth, se habilitado no projeto.
6. Conferir impressão A4 horizontal, QR Code, legibilidade e dados do certificado.
7. Fazer revisão pedagógica final, inclusive adequação das horas, atividades, instrumentos e critérios de aprovação.
8. Atualizar Termos de Uso, Política de Privacidade, suporte, preços e regras comerciais antes da publicação.

## 7. Conclusão

A branch contém evolução concreta de conteúdo, avaliação e certificação, preservando as matrizes de 80h e 100h e a separação da SWIRI Academy. A certificação da Programação Assistida foi aproximada do padrão institucional da IA Estendida e deixou de gerar uma prévia local com aparência de conclusão oficial.

**Status recomendado: candidato de homologação técnica e pedagógica — não publicar ainda como release final.** A etapa restante depende de testes reais de navegador, conta matriculada, aprovação administrativa e revisão institucional. A branch principal e a produção não foram alteradas.

## 8. Commits desta branch

- `748cde1` — consultas de solicitação e certificado no adaptador.
- `7a6b496` — renderizador premium dinâmico.
- `b14c331` / `99a94a5` — integração do fluxo de certificado da Programação Assistida.
- `6f0865b` — 16 aulas de aprofundamento da IA Estendida.
- `12fca18` / `88d710b` — ampliação e correção do banco de questões da Programação Assistida.
- `6d2bfec` — workflow de QA estático.
- `ce40bb2` — folha de estilos premium ausente.
- `182c3d9` — correção das expressões regulares do workflow de QA.
