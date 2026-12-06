// Instala las dependencias de TTCC con el Node.js que trae Pinokio.
module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: "npm install",
      },
    },
    {
      method: "notify",
      params: {
        html: "TTCC instalado. Pulsa 'Abrir DEMO' o 'Abrir con mi Supabase'.",
      },
    },
  ],
};
