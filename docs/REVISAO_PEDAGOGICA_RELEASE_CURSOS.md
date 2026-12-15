# Revisão pedagógica e preparação de release — Lima Virtual Cursos

**Branch:** `release/cursos-mercado-2026`  
**Status:** versão candidata; não publicar como versão final até concluir homologação funcional, pedagógica e comercial.

## Escopo e preservação

- Preservar as matrizes e cargas horárias existentes: IA Estendida (80h) e Programação Assistida por IA (100h).
- Manter SWIRI Academy (20h) como formação independente da Academia Lima Virtual; não incorporá-la como curso do catálogo Lima Virtual Cursos sem decisão institucional específica.
- Manter Write and Back como recurso educacional integrado aos ambientes de desenvolvimento web com IA, sem cartão de produto/curso independente no catálogo.
- Não excluir arquivos, conteúdos, integrações ou dados de cursos durante a reorganização do catálogo.

## Matrizes verificadas

### Inteligência Artificial Estendida — 80h

| Módulo | Horas |
|---|---:|
| Fundamentos e responsabilidade | 8 |
| Prompts e raciocínio estruturado | 10 |
| Aplicações web com HTML, CSS e JS | 12 |
| Automação e IA local | 12 |
| Supabase, identidade e segurança | 10 |
| UX, QA e qualidade de entrega | 10 |
| Publicação e mercado | 8 |
| Projeto profissional aplicado | 10 |
| **Total** | **80** |

A página do curso agora explicita uma distribuição de planejamento por módulo: 30% estudo orientado, 40% práticas, 20% aplicação/projeto e 10% avaliação/reflexão. Trata-se de estimativa pedagógica, não de comprovação automática de frequência.

### Programação Assistida por IA — 100h

| Unidade | Horas |
|---|---:|
| Fundamentos de desenvolvimento e IA estendida | 6 |
| Lógica computacional e algoritmos | 8 |
| Engenharia de prompts e colaboração com IA | 8 |
| HTML semântico e arquitetura da interface | 8 |
| CSS, responsividade e UX | 8 |
| JavaScript: comportamento, DOM e erros | 12 |
| Dados, persistência e APIs | 8 |
| QA, segurança, privacidade e confiabilidade | 10 |
| Entrega, implantação e manutenção | 12 |
| Laboratório técnico autoral e banca de projeto | 20 |
| **Total** | **100** |

A página agora apresenta a distribuição de horas na aula guiada de cada unidade. O laboratório final foi explicitado como 4h de estudo orientado, 8h de construção/experimentação, 6h de integração/documentação e 2h de banca/avaliação/reflexão.

### SWIRI Academy — 20h (projeto independente)

| Módulo | Horas |
|---|---:|
| Fundamentos, governança e escopo operacional | 5 |
| Telemetria, análise defensiva e inteligência de ameaças | 5 |
| Detecção, resposta e recuperação | 5 |
| Inteligência operacional, painel e exercício final | 5 |
| **Total** | **20** |

Foi preparada uma cópia curricular enriquecida com distribuição pedagógica de tempo para cada módulo. A versão continua identificada como em homologação pedagógica. O próprio material informa que matrícula, progresso remoto, tutor de IA, certificação e venda não estão habilitados até integrações e aprovações específicas.

## Alterações aplicadas nesta branch

1. IA Estendida: inserida orientação de distribuição da carga horária e evidências de aprendizagem em cada módulo.
2. Programação Assistida por IA: inserida distribuição de tempo por unidade e planejamento específico do laboratório autoral.
3. Catálogo: Write and Back deixou de ser apresentado como curso independente; o cartão passou a representar o ambiente integrado de Desenvolvimento Web com IA, preservando o acesso pelo laboratório.
4. SWIRI Academy: cópia curricular independente enriquecida em arquivo separado; não foi publicada dentro do repositório principal.

## Requisitos para aprovação final

### Pedagógicos
- Revisão de especialista de cada matriz, conteúdo, referências e instrumentos de avaliação.
- Conferência de que cada atividade corresponde ao objetivo e à carga horária estimada.
- Revisão de linguagem, consistência terminológica e atualidade dos links externos.
- Rubricas com critérios objetivos, pesos, nota mínima e política de recuperação explicitados.
- Diferenciar carga horária planejada, progresso registrado e tempo efetivamente comprovado.

### Funcionais e técnicos
- Testar login, logout, recuperação de sessão, persistência e permissões.
- Testar todos os menus, navegação, botões, formulários, atividades, avaliações, exportações e links.
- Testar em Android/mobile, desktop, teclado e leitores de tela quando aplicável.
- Verificar console, erros de rede, caminhos relativos, dependências, políticas de segurança e proteção de dados.
- Testar fluxo completo de aluno e de administrador, inclusive estados sem licença e sem autenticação.
- Confirmar que certificado de demonstração não seja apresentado como emissão oficial.

### Comerciais e institucionais
- Confirmar preços, páginas de venda, checkout, política de reembolso, suporte e validade de licença.
- Aprovar Termos de Uso, Política de Privacidade, LGPD e direitos autorais.
- Confirmar identidade da instituição emissora, critérios de certificação e processo de validação.
- Remover rótulos de homologação somente após aprovação documentada.
- Validar todos os recursos anunciados na página comercial contra o produto efetivamente disponível.

## Limites desta entrega

Esta branch registra alterações curriculares e de catálogo. Não representa, por si só, homologação integral, validação jurídica, emissão de certificados, testes reais em dispositivos, integração comercial completa ou publicação em produção. A versão estável deve permanecer intacta até que os itens de aceite sejam executados e documentados.
