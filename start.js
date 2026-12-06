// Abre TTCC en MODO DEMO: sin login y sin conexión a Supabase.
// Solo muestra los datos de ejemplo de lib/seed-data.ts.
module.exports = {
  daemon: true,
  run: [
    {
      method: "shell.run",
      params: {
        env: {
          NEXT_PUBLIC_TTCC_DEMO: "1",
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
