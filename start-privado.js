// Abre TTCC conectado a TU Supabase, con login.
// Lee las llaves del archivo .env.local que está en la carpeta de la app.
// Si no existe, copia .env.example como .env.local y llénalo con tus llaves.
module.exports = {
  daemon: true,
  run: [
    {
      method: "shell.run",
      params: {
        env: {
          NEXT_PUBLIC_TTCC_DEMO: "0",
        },
        message: "npx next dev -p {{port}}",
        on: [
          {
            event: "/http:\\/\\/[a-zA-Z0-9.:]+/",
            done: true,
          },
        ],
      },
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[0]}}",
      },
    },
  ],
};
