# API REST do Conecta 60+

## Instalação e banco

Requisitos: Node.js 22 ou superior, MySQL 8 ou MariaDB e um banco com `utf8mb4`. Preserve um backup antes de migrar uma base existente. Crie o banco e uma conta de banco próprias conforme sua instalação; não coloque credenciais no código nem nos exemplos compartilhados.

Aplique `database/family-schema.sql`, `database/admin-schema.sql` e `database/rest-schema.sql`, nessa ordem. Os scripts usam `CREATE TABLE IF NOT EXISTS` e não removem tabelas existentes. Os usuários e sessões continuam em `family_users` e `family_sessions`; administradores em `admin_users` e `admin_sessions`; vínculos e consentimentos em `family_links` e `learning_history`. Tutoriais continuam em `managed_tutorials`. As tabelas `categorias`, `dispositivos`, `compatibilidade_tutorial`, `etapas_tutorial` e `progresso_usuario` adicionam relacionamentos com chaves estrangeiras. Os dados familiares e o histórico não são copiados para contas de terceiros.

Configure as variáveis `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` e, para banco remoto, `DB_TLS_CA`. Há um exemplo de configuração sem exibir a senha no `README.md`. Execute:

```powershell
npm install
npm run build:firebase
npm run db:migrate
npm start
```

Execute a migração com o servidor e outros processos que escrevam no banco parados, usando uma conta autorizada a ler e gravar nas tabelas. Ela adiciona os tutoriais locais ausentes, cria relações para os tutoriais existentes e copia o histórico salvo. Os dados originais não são removidos; os próximos salvamentos atualizam os dois formatos na mesma transação. A migração é executada uma vez, com bloqueio e rollback em caso de erro; reaplicá-la não restaura progressos removidos. Se as novas tabelas de compatibilidade, etapas ou progresso já tiverem registros e não houver marca de migração, a operação será interrompida para revisão e reconciliação manual, sem sobrescrevê-los. Dados antigos incompatíveis também interrompem a migração sem alterações. Os esquemas são aditivos, mas não alteram definições de tabelas pré-existentes incompatíveis.

O servidor escuta em `http://127.0.0.1:8788` por padrão. Para uso fora da máquina, configure proxy HTTPS e `PUBLIC_ORIGIN`, conforme o `README.md`; não exponha diretamente o banco. Imagens enviadas ficam em `uploads/`, que deve ser incluída no backup. O servidor PowerShell e o arquivo aberto diretamente não oferecem esta API.

## Autenticação e Postman

No Postman, configure a variável `baseUrl` como `http://127.0.0.1:8788`. Para cada `POST`, `PUT` ou `DELETE`, envie o cabeçalho `Origin: {{baseUrl}}` e `Content-Type: application/json`, mesmo para corpo `{}`. Isso é necessário para a proteção contra requisições de outras origens. O envio de imagem é `multipart/form-data` e mantém o cabeçalho `Origin`.

As sessões usam cookies HttpOnly e SameSite; mantenha o cookie jar do Postman ativado. Uma sessão familiar usa `conecta_session` com caminho `/api/family`; uma sessão administrativa usa `conecta_admin` com caminho `/api/admin`. Elas são independentes. Use jars separados ou limpe os cookies ao testar pessoas diferentes. Nunca coloque senhas, códigos de convite ou cookies em coleções públicas.

`POST {{baseUrl}}/api/family/register` cria apenas contas `senior` ou `family`:

```json
{"name":"Pessoa Exemplo","username":"pessoa.exemplo","password":"SENHA_DE_TESTE","role":"senior"}
```

Resposta `201`: `{"message":"Conta criada. Agora entre com seus dados."}`. A senha deve ter ao menos 10 caracteres e no máximo 72 bytes. Entre com `POST /api/family/login` usando `{"username":"pessoa.exemplo","password":"SENHA_DE_TESTE"}`; resposta `200`: `{"message":"Entrada realizada."}` e cookie de sessão. `GET /api/family/me` retorna `{"user":{"id":1,"display_name":"Pessoa Exemplo","username":"pessoa.exemplo","role":"senior"}}`, ou `{"user":null}` sem sessão. `POST /api/family/logout` com `{}` encerra a sessão.

Administradores são criados somente pelo comando `npm run admin:create`, com `ADMIN_USERNAME` e `ADMIN_PASSWORD` no ambiente; o `README.md` mostra como informar a senha diretamente no terminal. Use `POST /api/admin/login` com `{"username":"administrador","password":"SENHA_DE_TESTE"}` e, depois, `GET /api/admin/me` ou `POST /api/admin/logout` com `{}`. Conta familiar não concede acesso administrativo.

## Tutoriais públicos

| Método e rota | Uso | Resposta |
| --- | --- | --- |
| `GET /api/tutorials` | Lista tutoriais publicados. Filtros opcionais: `search`, `brand`, `os`, `model`, `version`, `category`. | `200` com `tutorials`. |
| `GET /api/tutorials/:id` | Detalhes e etapas de um tutorial publicado. | `200` com `tutorial`; `404` se indisponível. |
| `GET /api/tutorials/:id/steps` | Etapas ordenadas, com instrução, imagem e áudio. | `200` com `tutorialId` e `steps`. |
| `GET /api/categories` | Categorias com tutoriais publicados. | `200` com `categories`. |

Exemplo: `GET {{baseUrl}}/api/tutorials?search=Quero%20aumentar%20as%20letras&brand=Samsung&os=Android`.

```json
{"tutorials":[{"id":"aumentar-letras","title":"Aumentar o tamanho das letras","description":"Deixe as palavras do celular maiores e mais fáceis de ler.","task":"Aumentar o tamanho das letras do celular","category":"Celular","difficulty":"Fácil","operatingSystem":"Android","brand":null,"model":null,"version":null,"compatibility":"generic","lastReviewed":"2026-11-10","stepCount":3}]}
```

Os filtros de dispositivo incluem alternativas genéricas quando os campos de compatibilidade não restringem o aparelho. Isso não confirma que uma alternativa genérica corresponda ao modelo. A busca reaproveita os sinônimos do catálogo. Os resultados de segurança interativos continuam no módulo local e não são apresentados como tutoriais de etapas nesta API.

## Administração de tutoriais

| Método e rota | Uso | Resposta |
| --- | --- | --- |
| `GET /api/admin/tutorials` | Lista conteúdos de todos os status. | `200` com `tutorials`. |
| `POST /api/admin/tutorials` | Cadastra um tutorial. | `201` com `id` e `message`. |
| `PUT /api/admin/tutorials/:id` | Substitui os dados editáveis do tutorial. | `200` com `message`; `404` se inexistente. |
| `POST /api/admin/images` | Envia um arquivo no campo `image`. | `201` com `image`; imagens de rascunhos só são vistas no painel autenticado. |

Exemplo de corpo para criação ou atualização:

```json
{
  "title":"Encontrar uma opção", "description":"Uma orientação simples.",
  "task":"Encontrar uma opção", "category":"Celular", "difficulty":"Fácil",
  "brand":null, "model":null, "operatingSystem":"Android", "version":null,
  "compatibility":"generic", "status":"draft", "lastReviewed":"2026-11-11",
  "keywords":["encontrar opção"],
  "steps":[{"title":"Primeira etapa","text":"Procure a opção.","audioText":"Procure a opção.","image":"","imageAlt":"","help":"Use a busca das configurações."}]
}
```

Status: `draft`, `review`, `published`, `outdated`. Compatibilidade: `specific`, `partial`, `generic`. A publicação exige título, descrição, tarefa, categoria, sistema, revisão e etapas com título, instrução e áudio; imagem é opcional, mas precisa de texto alternativo quando presente. Para despublicar, atualize o status para `draft`, `review` ou `outdated`. O painel sinaliza etapas sem imagem. URLs externas não são aceitas como imagem.

## Progresso e consentimento

Estas rotas exigem sessão da pessoa que aprende (`senior`). A identidade vem da sessão; dados de outros usuários não são consultados nem atualizados.

| Método e rota | Uso | Resposta |
| --- | --- | --- |
| `GET /api/family/consents` | Consulta autorização de histórico e por familiar. | `200` com `learningEnabled` e `family`. |
| `POST /api/family/learning/settings` | Autoriza ou desativa o histórico na conta. | `200` com `enabled`. |
| `POST /api/family/consents/history/revoke` | Desativa novas gravações do histórico. | `200` com `message`; não apaga registros existentes. |
| `GET /api/family/progress` | Lista o progresso da própria conta. | `200` com `progress`. |
| `GET /api/family/progress/completed` | Lista tutoriais concluídos da própria conta. | `200` com `tutorials`. |
| `PUT /api/family/progress/:id` | Cria ou atualiza progresso, somente com autorização ativa. | `200` com `message`. |
| `DELETE /api/family/progress/:id` | Remove o próprio progresso, inclusive após revogação. | `200` com `message`. |

Para autorizar, obtenha o próprio `id` em `/api/family/me` e envie `POST /api/family/learning/settings` com `{"userId":1,"enabled":true}`. Em seguida, `PUT /api/family/progress/aumentar-letras`:

```json
{"step":1,"inProgress":true,"completed":false,"device":{"brand":"Samsung","model":"","os":"Android","version":""}}
```

`step` começa em zero. Resposta de `GET /api/family/progress`:

```json
{"progress":[{"tutorialId":"aumentar-letras","step":1,"inProgress":true,"completed":false,"updatedAt":"2026-11-11 12:00:00","device":{"brand":"Samsung","model":"","os":"Android","version":""},"title":"Aumentar o tamanho das letras"}]}
```

O progresso informado é salvo para a conta autenticada, mesmo que o corpo contenha outro identificador. O dispositivo é cadastrado automaticamente a partir dos dados informados, sem identificação automática. A revogação impede novas gravações, mas não exclui registros; use `DELETE` para removê-los. As rotas anteriores `/api/family/learning`, `/api/family/learning/entry` e `/api/family/learning/remove` continuam disponíveis para o aplicativo e atualizam as mesmas relações.

## Família e permissões

| Método e rota | Papel | Corpo e resultado |
| --- | --- | --- |
| `POST /api/family/invites` | `senior` | `{}`; `201` com código de uso único válido por 24 horas. |
| `POST /api/family/invites/redeem` | `family` | `{"code":"CODIGO_RECEBIDO"}`; cria pedido pendente. |
| `GET /api/family/state` | Ambos | Lista apenas vínculos e informações da própria conta. |
| `POST /api/family/links/:id/approve` | `senior` | `{}`; confirma vínculo sem compartilhar automaticamente. |
| `POST /api/family/links/:id/sharing` | `senior` | `{"enabled":true}` ou `false`; altera autorização para esse familiar. |
| `POST /api/family/consents/:id/revoke` | `senior` | `{}`; revoga a autorização de compartilhamento do vínculo. |
| `POST /api/family/links/:id/revoke` | Ambos vinculados | `{}`; encerra vínculo e bloqueia compartilhamento. |
| `POST /api/family/shared` | `senior` | `{"tutorialId":"aumentar-letras","stepIndex":1}`; escolha explícita; `stepIndex:null` compartilha apenas o tutorial. |
| `POST /api/family/shared/remove` | `senior` | `{"tutorialId":"aumentar-letras"}`; retira a escolha. |
| `GET /api/family/links/:id/shared` | `family` | Lista somente escolhas da pessoa quando o vínculo está ativo e autorizado. |
| `POST /api/family/links/:id/recommendations` | `family` | `{"tutorialId":"aumentar-letras"}`; envia recomendação. |
| `POST /api/family/recommendations/:id/decision` | `senior` | `{"decision":"accepted"}` ou `"ignored"`. |

Exemplo de consulta `GET /api/family/consents`: `{"learningEnabled":true,"family":[{"linkId":1,"name":"Familiar Exemplo","enabled":false}]}`. As mudanças de permissão são registradas em `family_permission_audit`; senha, mensagens privadas e dados bancários não são retornados. Autorizar um vínculo não autoriza automaticamente compartilhamento.

## Erros e testes

Erros usam `{"error":"Mensagem clara."}`: `400` para dados inválidos, `401` para ausência de sessão, `403` para acesso ou origem não autorizados, `404` para recurso indisponível, `409` para conflito, `413` para arquivo muito grande e `500` para falhas internas sem detalhes sensíveis. Requisições repetidas de login podem receber `429`.

Para verificar automaticamente, aplique os três esquemas e execute `npm run db:migrate` em um banco separado cujo nome termine em `_test`, configure as variáveis para esse banco e rode `npm test`. O teste de migração com dados legados requer outra base vazia `_test`, com os esquemas aplicados e ainda não migrada: `node --test tests/migration-check.js`. Os testes de interface usam Chrome local ou `CHROME_PATH`.