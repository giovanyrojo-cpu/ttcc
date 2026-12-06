// Borra dependencias y compilados (node_modules y .next) para reinstalar limpio.
// No toca tu código ni tu archivo .env.local.
module.exports = {
  run: [
    {
      method: "fs.rm",
      params: {
        path: "node_modules",
      },
    },
    {
      method: "fs.rm",
      params: {
        path: ".next",
      },
    },
  ],
};
