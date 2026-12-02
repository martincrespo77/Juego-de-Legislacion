# Ingeniero Legal — Legislación FIE

Juego de estudio de la materia Legislación (FIE, 5.º año). Corre en el navegador, sin backend: el progreso se guarda en `localStorage`.

## Características

- **Campaña por unidades:** partida de 10 preguntas o unidad completa, con estrellas, mejor precisión y cobertura.
- **Simulacros:** Primer Parcial (15 preguntas, U1–U5) y Final Integrador (16 preguntas, U1–U8).
- **Modo Primer Parcial (U1–U5):** limita las partidas y el repaso a los temas marcados para el parcial.
- **Cuatro tipos de pregunta:** opción múltiple, verdadero/falso justificado, caso de ingeniería y ordenar secuencia. Cada respuesta muestra explicación y fuente legal.
- **XP, rachas y rangos:** de *Cadete de Ingeniería* a *Perito Ingeniero Consultor*.
- **Mazo de Errores:** cada fallo entra al mazo y sale tras 2 aciertos consecutivos en sesiones de repaso.
- **Pizarrón y Guía Oral:** resumen, puntos clave, pizarrón de examen y preguntas del profesor por unidad.
- **Glosario** técnico y latino con búsqueda y filtro por unidad.
- **Perfil:** estadísticas, exportar e importar el progreso (`.json`) y reinicio.
- **Atajos de teclado:** `1`–`4` para elegir, `V` / `F` en verdadero/falso, `Enter` para confirmar y avanzar.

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
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas del motor, del banco de preguntas y de integración de la interfaz |
| `npm run lint` | Chequeo de tipos |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de producción |

## Estructura

- `src/data/` — banco de preguntas, glosario y validador de integridad.
- `src/engine/` — reglas del juego puras (evaluación, XP, mazo, sesiones, persistencia).
- `src/app/`, `src/components/`, `src/hooks/`, `src/ui/` — interfaz.
- `src/__tests__/` — pruebas de integración de la interfaz.
