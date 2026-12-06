# TTCC con un clic en Pinokio

Top Ten Command Center (TTCC) se abre desde [Pinokio](https://pinokio.co) sin usar la terminal.

## Instalar (una sola vez)

1. Descarga e instala Pinokio en tu Mac.
2. En Pinokio elige **Download from URL** (descargar desde URL) y pega:
   `https://github.com/giovanyrojo-cpu/ttcc`
   *(Mientras esto esté en la rama de prueba, usa la rama `pinokio-launcher`.)*
3. Pulsa **Instalar**. Pinokio usa su propio Node.js; no necesitas instalar nada más.

## Usar

| Botón | Qué hace |
|---|---|
| **Abrir DEMO (datos de ejemplo)** | Abre TTCC sin login y sin conectarse a ninguna base de datos. Muestra solo datos ficticios marcados como ejemplo. Es la opción para mostrarlo a otras personas. |
| **Abrir con mi Supabase (privado)** | Abre TTCC con login, conectado a la base de datos que indique el archivo `.env.local` de la carpeta de la app. |
| **Abrir TTCC** | Aparece cuando la app ya está corriendo; abre la página. |
| **Actualizar** | Baja la última versión del repositorio. |
| **Reiniciar** | Borra dependencias (`node_modules`, `.next`) para reinstalar limpio. No toca tu código ni tus llaves. |

## Modo privado con tus propias llaves

Si la carpeta no tiene `.env.local`, copia `.env.example` como `.env.local` y pon:

```
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU-ANON-KEY
```

## Aviso de seguridad (leer antes de compartir)

- El repositorio es **público** y el archivo `.env.local` con la URL y la llave *anon* de Supabase **ya está en el historial**.
- La llave *anon* está pensada para ir en el navegador y las tablas tienen seguridad por usuario (RLS), así que nadie lee tus datos sin iniciar sesión. Aun así, cualquiera que clone el repo apunta a tu proyecto de Supabase.
- Recomendado antes de difundir el enlace: sacar `.env.local` del repo, desactivar el registro abierto de usuarios en Supabase (Authentication → Sign In / Providers) y, si quieres cero exposición, rotar las llaves del proyecto.

## Archivos del launcher

`pinokio.js` (menú), `install.js`, `start.js` (DEMO), `start-privado.js`, `update.js`, `reset.js`, `icon.png`.
El modo DEMO se activa con la variable `NEXT_PUBLIC_TTCC_DEMO=1` (ver `lib/modo.ts`).
