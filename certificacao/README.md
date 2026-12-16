# Certificação institucional — Lima Virtual Cursos

## Cursos e parâmetros

- Inteligência Artificial Estendida: 80h.
- Inteligência Artificial Aplicada aos Negócios: carga horária pendente de homologação; emissão bloqueada até configuração.
- Desenvolvimento Web com IA: 100h, conforme matriz curricular registrada no pacote auditado.
- SWIRI Academy: 20h; ambiente operacional separado, com identidade visual compartilhada.

## Segurança e regras

1. O navegador não emite certificados oficiais e não determina aprovação.
2. A interface só renderiza um registro retornado pelo backend com `status=issued` e `verified=true`.
3. O backend deve conferir matrícula ativa, identidade autenticada, progresso remoto integral, avaliação aprovada, curso e carga horária homologados.
4. O código do certificado deve ser único e criado no servidor; o QR deve apontar para a rota HTTPS de validação pública.
5. A rota pública deve validar estado, curso, carga horária, titular, data, revogação e integridade do registro.
6. Nunca usar progresso de localStorage como prova de conclusão.
7. SWIRI Academy permanece em implantação separada. Não importar este módulo no produto SWIRI 3.11 nem misturar bancos/tenants.
8. A carga horária de IA Aplicada aos Negócios está intencionalmente sem valor até homologação documental; o motor bloqueia emissão enquanto estiver nula.

## Integração ainda necessária

O motor visual foi isolado em módulo reutilizável. Cada plataforma deve chamar o serviço autenticado de emissão e passar somente o registro oficial validado para `LVC_CERTIFICATE_ENGINE.renderIssued(record, mount)`. Não conectar emissão diretamente a um botão de prévia local.
