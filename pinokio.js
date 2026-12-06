// Launcher de Pinokio para TOP TEN COMMAND CENTER (TTCC).
// Menú en español. "Abrir DEMO" no se conecta a ninguna base de datos.
// "Abrir con mi Supabase" usa las llaves del archivo .env.local de esta carpeta.
module.exports = {
  version: "8.0.0",
  title: "Top Ten Command Center",
  description: "CRM y tablero de comisiones de Top Ten Property (Querétaro). Pipeline, leads, propiedades y meta mensual.",
  icon: "icon.png",
  menu: async (kernel, info) => {
    const instalado = info.exists("node_modules");
    const instalando = info.running("install.js");
    const actualizando = info.running("update.js");
    const reiniciando = info.running("reset.js");
    const demoCorriendo = info.running("start.js");
    const privadoCorriendo = info.running("start-privado.js");

    if (instalando) {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Instalando…", href: "install.js" }];
    }
    if (actualizando) {
      return [{ default: true, icon: "fa-solid fa-rotate", text: "Actualizando…", href: "update.js" }];
    }
    if (reiniciando) {
      return [{ default: true, icon: "fa-solid fa-broom", text: "Reiniciando…", href: "reset.js" }];
    }
    if (!instalado) {
      return [{ default: true, icon: "fa-solid fa-plug", text: "Instalar", href: "install.js" }];
    }

    const corriendo = demoCorriendo ? "start.js" : privadoCorriendo ? "start-privado.js" : null;
    if (corriendo) {
      const memoria = info.local(corriendo);
      const menu = [];
      if (memoria && memoria.url) {
        menu.push({ default: true, icon: "fa-solid fa-rocket", text: "Abrir TTCC", href: memoria.url });
      }
      menu.push({
        default: !(memoria && memoria.url),
        icon: "fa-solid fa-terminal",
        text: demoCorriendo ? "Consola (DEMO)" : "Consola (privado)",
        href: corriendo,
      });
      return menu;
    }

    return [
      { default: true, icon: "fa-solid fa-power-off", text: "Abrir DEMO (datos de ejemplo)", href: "start.js" },
      { icon: "fa-solid fa-lock", text: "Abrir con mi Supabase (privado)", href: "start-privado.js" },
      { icon: "fa-solid fa-rotate", text: "Actualizar", href: "update.js" },
      { icon: "fa-solid fa-plug", text: "Reinstalar", href: "install.js" },
      { icon: "fa-solid fa-broom", text: "Reiniciar (borra dependencias)", href: "reset.js" },
    ];
  },
};
