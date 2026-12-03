# Ingeniero Legal — Legislación FIE

Juego de estudio de la materia Legislación (FIE, 5.º año). Corre en el navegador, sin backend: el progreso se guarda en `localStorage`.

## Características

- **Campaña por unidades:** partida de 10 preguntas o unidad completa, con estrellas, mejor precisión y cobertura.
- **Simulacros:** Primer Parcial (15 preguntas, U1–U5) y Final Integrador (16 preguntas, U1–U8).
- **Modo Primer Parcial (U1–U5):** limita las partidas y el repaso a los temas marcados para el parcial.
- **Cinco tipos de pregunta:** opción múltiple, verdadero/falso justificado, caso de ingeniería, ordenar secuencia y completar esquemas gráficos conceptuales (elemento o definición faltante; al menos 4 por unidad). Cada respuesta muestra explicación y fuente legal. El banco tiene 256 preguntas.
- **XP, rachas y rangos:** de *Cadete de Ingeniería* a *Perito Ingeniero Consultor*.
- **Mazo de Errores:** cada fallo entra al mazo y sale tras 2 aciertos consecutivos en sesiones de repaso.
- **Pizarrón y Guía Oral:** resumen de cátedra completo de U1 a U8: pizarrón, guión oral columna por columna, palabras que suman, cuadros sinópticos, tablas comparativas, notas de clase y preguntas del profesor.
- **Glosario** técnico y latino con búsqueda y filtro por unidad.
- **Perfil:** estadísticas, exportar e importar el progreso (`.json`) y reinicio.
- **Atajos de teclado:** `1`–`4` para elegir, `V` / `F` en verdadero/falso, `Enter` para confirmar y avanzar.
- **Sonido ambiental y efectos** sintetizados en el navegador, con controles en el encabezado y en Perfil.
- **App instalable (PWA)** que funciona sin conexión, y modo celular por Tailscale.

## Unidades

| Unidad | Tema | Primer Parcial |
|---|---|---|
| U1 | El Derecho, el Estado y sus fuentes | Sí |
| U2 | Sujetos del derecho, hechos y actos jurídicos, bienes y cosas | Sí |
| U3 | Obligaciones y responsabilidad civil | Sí |
| U4 | Contratos | Sí |
| U5 | Contratos administrativos y contrataciones públicas | Sí |
| U6 | Derechos reales | No |
| U7 | Sociedades en el Código Civil y Comercial | No |
| U8 | Contrato de trabajo | No |

## Cómo usarlo

Requiere [Node.js](https://nodejs.org) `^20.19.0` o `>=22.12.0`.

En Windows, doble clic en **`Iniciar-Juego.bat`**: instala las dependencias si faltan, levanta el servidor y abre el navegador.

| Comando | Qué hace |
|---|---|
| `Iniciar-Juego.bat` | Inicio rápido en Windows |
| `Iniciar-Tailscale.bat` | Compila y sirve el juego para jugarlo desde el celular |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas del motor, del banco de preguntas y de integración de la interfaz |
| `npm run lint` | Chequeo de tipos |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de producción |

## Jugar desde el celular (Tailscale + PWA Offline)

1. Instalá [Tailscale](https://tailscale.com/download) en la PC y en el celular, con la misma cuenta.
2. En la PC, doble clic en **`Iniciar-Tailscale.bat`**. El script:
   - instala las dependencias si faltan y ejecuta `npm run build` (versión optimizada con Service Worker);
   - detecta la IP de Tailscale (`tailscale ip -4`) y las IP de la red local;
   - consulta (sin modificar) si el Firewall de Windows permite el puerto `4173` y, si no, muestra el comando para habilitarlo;
   - sirve el juego con `vite preview --host 0.0.0.0 --port 4173 --strictPort`.
3. En el celular, abrí la URL que se imprime: `http://<IP-TAILSCALE>:4173/`.

Si el celular no conecta, abrí PowerShell **como Administrador** y habilitá el puerto sólo para Tailscale y la red local:

```powershell
New-NetFirewallRule -DisplayName 'Ingeniero Legal 4173' -Direction Inbound -Protocol TCP -LocalPort 4173 -Action Allow -RemoteAddress 100.64.0.0/10,LocalSubnet
```

### Instalarlo como app y jugar sin conexión

Chrome (Android) y Safari (iOS) sólo instalan la app y activan el modo offline sobre **HTTPS**. Por `http://<IP>:4173/` el juego funciona igual en el navegador, pero sin Service Worker.

Para tener HTTPS con Tailscale:

1. En Tailscale Admin → **DNS**, activá **MagicDNS** y **HTTPS Certificates**.
2. Con el script corriendo, en otra consola ejecutá `tailscale serve --bg 4173`.
3. Abrí en el celular `https://<tu-equipo>.<tu-tailnet>.ts.net/` (Tailscale muestra la URL exacta).
4. Chrome → menú → **Instalar app**; Safari → Compartir → **Agregar a inicio**. En Chrome de escritorio aparece además el botón **Instalar app** en el encabezado.

Una vez instalada, la app abre sin conexión: el Service Worker precachea HTML, JS, CSS e íconos. Las tipografías web se guardan en el primer uso; sin ellas se usan las del sistema. Para dejar de publicar por HTTPS: `tailscale serve reset`.

## Sonido ambiental y efectos

Todo el audio se sintetiza con Web Audio API: no hay archivos de sonido y funciona sin conexión.

- **Efectos:** clic suave en navegación y filtros, tono breve al elegir opciones o reordenar, acorde ascendente al acertar, dos notas graves apagadas al errar y una fanfarria corta al cerrar una partida con estrellas, subir de rango o dominar una pregunta del Mazo de Errores.
- **Música de fondo:** pad cálido tipo lo-fi (Fmaj7 → Em7 → Dm7 → Cmaj7 a 68 BPM) con filtro pasa-bajos y volumen muy bajo, pensado para acompañar la lectura.
- **Controles:** botones **Efectos** y **Música** en el encabezado, y en **Perfil → Sonido y ambiente de estudio** los switches y los volúmenes de cada canal. Las preferencias se guardan en este navegador.
- Por la política de reproducción automática de los navegadores, la música arranca con la primera interacción (clic o tecla). Se pausa sola cuando la pestaña queda en segundo plano y vuelve al regresar.
- En el celular, el modo silencio del dispositivo puede silenciar el audio web.

## Estructura

- `src/data/` — banco de preguntas, glosario y validador de integridad.
- `src/engine/` — reglas del juego puras (evaluación, XP, mazo, sesiones, persistencia).
- `src/audio/` — preferencias y motor de sonido (Web Audio API).
- `src/app/`, `src/components/`, `src/hooks/`, `src/ui/` — interfaz.
- `public/icons/` — íconos de la app (SVG y PNG para la PWA).
- `scripts/start-tailscale.ps1` — modo celular (lo invoca `Iniciar-Tailscale.bat`).
- `src/__tests__/` — pruebas de integración de la interfaz.
