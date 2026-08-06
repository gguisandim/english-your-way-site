# English / Your Way

Landing page estática em Next.js, React, TypeScript e Motion.

## Executar no computador

```bash
npm install
npm run dev:local
```

Abra `http://localhost:3000`.

## Abrir em outro aparelho da mesma rede

O comando padrão já inicia o Next.js em todas as interfaces de rede:

```bash
npm run dev
```

Depois, abra no outro aparelho:

```text
http://192.168.1.112:3000
```

O endereço `192.168.1.112` já está incluído em `allowedDevOrigins` no `next.config.ts`. Caso o IP do computador mude, substitua esse valor pelo novo IP e reinicie o servidor.

## Build estático

```bash
npm run build
```

O projeto usa `output: "export"`; o resultado é criado na pasta `out`.
