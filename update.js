// Baja la versión más reciente del repositorio y actualiza dependencias.
module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: ["git pull", "npm install"],
      },
    },
  ],
};
