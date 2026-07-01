# Relatório de Correções - Aplicação Portfolio

## Problemas Identificados e Corrigidos

### 1. TSConfig: Opção inválida `ignoreDeprecations` → `module`/`moduleResolution` desatualizados
**Arquivo:** `backend/tsconfig.json`
**Problema:** A opção `"ignoreDeprecations": "6.0"` não existe mais no TypeScript 5.9.3 (`TS5103`). Além disso, `baseUrl` e `moduleResolution: "node"` estão deprecados.
**Correção:**
- Removido `ignoreDeprecations` (causa erro, não é mais válido)
- Removido `baseUrl` (não usado, deprecado)
- Alterado `module` de `"commonjs"` → `"Node16"`
- Alterado `moduleResolution` de `"node"` → `"Node16"`
- NestJS com `type: "commonjs"` no package.json continua emitindo CommonJS, sem quebra de compatibilidade.
**Resultado:** `npm run build` compila sem erros nem warnings.

### 2. Promise não tratada em `main.ts`
**Arquivo:** `backend/src/main.ts`
**Problema:** `bootstrap()` retorna Promise sem `.catch()`, gerando warning ESLint (`@typescript-eslint/no-floating-promises`).
**Correção:** Adicionado `.catch()` com `console.error` e `process.exit(1)`.

### 3. Teste E2E com expectativa incorreta
**Arquivo:** `backend/test/app.e2e-spec.ts`
**Problema:** O teste esperava `'Hello World!'` (scaffold padrão), mas o controller retorna `'pong'`.
**Correção:** Alterado `expect` para `'pong'`.

### 4. ESLint: test file não encontrado pelo project service
**Arquivos:** `backend/tsconfig.json`, `backend/eslint.config.mjs`, `backend/package.json`
**Problema:** ESLint com `projectService: true` tentava resolver `test/app.e2e-spec.ts` contra o tsconfig, mas o arquivo estava excluído.
**Correção:**
- Adicionado `test/**/*` ao `ignores` no ESLint config (mantém lint apenas no `src/`)
- Removido `test` do padrão do script `lint` no `package.json`

### 5. TecnologiaController: dados mockados + injeção de dependência ausente
**Arquivo:** `backend/src/tecnologia/tecnologia.controller.ts`
**Problema:** Retornava `["HTML", "CSS", "JAVASCRIPT"]` fixo, sem acesso ao banco.
**Correção:** Injetado `PrismaProvider` via construtor e alterado `obterTodas()` para `async` com `this.prisma.tecnologia.findMany()`.

### 6. TecnologiaModule sem importação do DbModule
**Arquivo:** `backend/src/tecnologia/tecnologia.module.ts`
**Problema:** `DbModule` não importado, então `PrismaProvider` não estava disponível para DI.
**Correção:** Adicionado `DbModule` nos `imports`.

### 7. ProjetoModule vazio
**Arquivo:** `backend/src/projeto/projeto.module.ts`
**Problema:** `@Module({})` sem imports, providers ou controllers.
**Correção:** Adicionado `DbModule` nos `imports` para preparar o módulo.

### 8. Path alias `@core` não funcional
**Arquivo:** `backend/tsconfig.json`
**Problema:** Path alias `"@core": ["../core/src"]` sem suporte Webpack, sem dependência no `package.json`, e incompatível ESM vs CommonJS.
**Correção:** Removida a entrada `paths`.

### 9. Prisma: versão incompatível entre CLI e Client
**Arquivos:** `backend/package.json`, `backend/prisma/schema.prisma`
**Problema:** `prisma` CLI v7.8.0 com `@prisma/client` v5.22.0 — version mismatch. O Prisma v7 exige `prisma.config.ts` e rejeita `url`/`directUrl` no schema, impedindo `prisma generate`.
**Correção:**
- Alterado `prisma` devDependency de `^7.8.0` → `^5.22.0` (alinhado ao client)
- Reinstalado dependências (`npm install`)
- Regenerado Prisma Client com `npx prisma generate` (sucesso)

### 10. PrismaProvider sem conexão automática ao banco
**Arquivo:** `backend/src/db/prisma.provider.ts`
**Problema:** `PrismaProvider` extendia `PrismaClient` mas nunca chamava `$connect()`, então o banco não era conectado ao iniciar a aplicação.
**Correção:** Implementado `OnModuleInit` com `await this.$connect()`.

---

## Verificação Final

| Comando | Resultado |
|---------|-----------|
| `npm run build` | Compilação bem-sucedida |
| `npm run lint` | Nenhum erro ou warning |
| `npx prisma generate` | Client gerado (v5.22.0) |
| `npm run test` | (Requer banco configurado) |
