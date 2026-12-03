<p align="center">
  <img src="assets/logo.svg" alt="Ingeniero Legal — Legislación FIE" width="760">
</p>

# ⚖️ Ingeniero Legal — Legislación FIE

> **Entrenamiento interactivo y guía de examen oral para la materia Legislación (5.º año) de la Facultad de Ingeniería del Ejército: campaña por unidades, simulacros de parcial y final, mazo de repaso de errores y pizarrón conceptual completo de U1 a U8, en una PWA que funciona sin conexión.**

---

## 📌 Contexto y Descripción Técnica

Legislación es una materia de mucha teoría para alumnos de ingeniería: fuentes del derecho, actos jurídicos, obligaciones, contratos civiles y administrativos, derechos reales, sociedades y contrato de trabajo. Para el examen oral no alcanza con reconocer la respuesta correcta: hay que poder **armar el pizarrón** (definición, clasificación y ejemplo de ingeniería), relacionar unidades y citar la norma.

**Ingeniero Legal** convierte el programa de la cátedra en un juego de estudio que corre íntegramente en el navegador:
- **Sin backend ni cuentas:** el progreso vive en `localStorage` y se puede exportar e importar como `.json`.
- **Motor de juego puro (`src/engine/`):** evaluación, armado de sesiones, XP, rangos y mazo de errores son funciones sin React ni I/O, cubiertas por tests unitarios.
- **Banco curricular validado (`src/data/`):** cada pregunta trae explicación y fuente legal; un validador de integridad bloquea sesgos de posición, de verdadero/falso y de longitud de la respuesta correcta.
- **Estudio para el oral:** resumen de cátedra, técnica del pizarrón, mapas conceptuales, pirámide normativa, línea de tiempo de contrataciones públicas y casos resueltos.
- **Uso móvil y offline:** PWA instalable con Service Worker (Workbox) y acceso desde el celular por Tailscale.

> ℹ️ **Estado del Proyecto:** **v1.0-PWA completa (Etapas 1 a 7).** **341 tests** aprobados en **10 archivos** de Vitest · **256 preguntas** · **33 esquemas conceptuales** · **41 cuadros sinópticos** · **21 tablas comparativas** · **28 términos en el glosario** · **PWA Offline** · **Web Audio API** · `tsc --noEmit` con **0 errores**. `validateContentBank` reporta el banco válido, sin violaciones.

---

## 🚀 Matriz de Módulos y Funcionalidades

| Módulo / Feature | Descripción Técnica | Estado |
|---|---|:---:|
| **Campaña por Unidades** | Partida de 10 preguntas o unidad completa por cada una de las 8 unidades, con estrellas, mejor precisión y cobertura. Simulacro de Primer Parcial (15 preguntas, U1–U5) y Final Integrador (16 preguntas, U1–U8). | `✅ Operativo` |
| **5 Tipos de Pregunta** | Opción múltiple, verdadero/falso con justificación, caso de ingeniería, ordenar secuencia y completar esquema gráfico conceptual. Cada respuesta muestra explicación y fuente legal. Atajos `1`–`4`, `V`/`F` y `Enter`. | `✅ Operativo` |
| **Filtro `★ Primer Parcial`** | El modo Primer Parcial limita partidas y repaso a U1–U5 (150 preguntas marcadas para el parcial). | `✅ Operativo` |
| **Mazo de Repaso de Errores** | Cada fallo entra al mazo; la pregunta sale sólo tras **2 aciertos consecutivos** en sesiones de repaso (graduación 2/2). | `✅ Operativo` |
| **Modo Oral Conceptual** | Sesión de 14 preguntas que alterna esquemas gráficos y preguntas conceptuales de todo el programa. | `✅ Operativo` |
| **Resumen de Cátedra y Pizarrón Oral** | Mapa General de la materia, Técnica del Pizarrón (Definición · Clasificación · Ejemplo y relación), Mapas Conceptuales de 3 niveles por unidad, Pirámide Normativa + Flujo de sanción de la ley en U1, Línea de Tiempo de 18 pasos en U5, Casos Resueltos, guión oral, cuadros sinópticos, tablas comparativas y preguntas del profesor. | `✅ Operativo` |
| **Glosario** | 28 términos latinos y técnicos con significado, ejemplo, búsqueda y filtro por unidad. | `✅ Operativo` |
| **Progresión** | XP, rachas y 6 rangos: de *Cadete de Ingeniería* a *Perito Ingeniero Consultor*. | `✅ Operativo` |
| **Motor de Sonido Web Audio API** | Efectos y pad ambiental lo-fi (Fmaj7 → Em7 → Dm7 → Cmaj7, 68 BPM) sintetizados en el navegador: sin archivos de audio, funciona offline. Volúmenes y switches por canal. | `✅ Operativo` |
| **PWA Offline + Tailscale** | Manifest, íconos y Service Worker con precache de HTML, JS, CSS e íconos. Instalación en Android/iOS por HTTPS con `tailscale serve`. | `✅ Operativo` |
| **Perfil JSON Portable** | Estadísticas, exportación e importación del progreso en `.json` (saneado al importar) y reinicio. | `✅ Operativo` |

---

## 🖼️ Vista Previa de la Aplicación

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-esquema.png" alt="Esquema conceptual interactivo" width="440"><br>
      <sub><b>Esquema conceptual interactivo</b> — pregunta de tipo esquema gráfico (U7, art. 320 CCyCN) con el nodo faltante completado.</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-piramide.png" alt="Pirámide normativa y sanción de la ley en la Pizarra" width="440"><br>
      <sub><b>Pirámide normativa y sanción de la ley en la Pizarra</b> — jerarquía normativa y flujo de sanción de U1.</sub>
    </td>
  </tr>
</table>

---

## 🏛️ Arquitectura del Sistema

La aplicación es una SPA 100 % cliente organizada en **4 niveles** con dependencias en un solo sentido: la interfaz consume el motor puro, el motor lee el banco validado y la persistencia sólo recibe perfiles saneados.

<p align="center">
  <img src="assets/architecture.svg" alt="Arquitectura de Ingeniero Legal" width="880">
</p>

### Diagrama de Flujo de Datos

```text
 ┌──────────────────────────────────────────────────────────────────────────────┐
 │ NAVEGADOR (PC o celular · PWA instalada o pestaña)                            │
 │                                                                              │
 │  [ Nivel 1 · React 19 + Tailwind v4 ]                                         │
 │   ├── Dashboard · Arena · Pizarrón · Mazo · Glosario · Perfil                 │
 │   ├── AudioProvider ──► soundEngine (Web Audio API, se activa al 1.er gesto)  │
 │   └── Service Worker (Workbox) ──► precache de dist/ para uso offline         │
 │        │  acciones del jugador                                               │
 │        ▼                                                                     │
 │  [ Nivel 2 · src/engine/ (funciones puras) ]                                  │
 │   ├── sessionBuilder ──► sesión con displayOrder (permutación de índices)     │
 │   ├── evaluator      ──► correcto / incorrecto contra el índice canónico      │
 │   ├── progression    ──► XP, estrellas, rangos                               │
 │   ├── mistakeDeck    ──► alta en el mazo / graduación 2/2                     │
 │   └── storage        ──► parseo y saneamiento del perfil (isSafeId)           │
 │        │                                        │                            │
 │        │ lectura readonly                       │ JSON saneado               │
 │        ▼                                        ▼                            │
 │  [ Nivel 3 · src/data/ ]               [ Nivel 4 · Persistencia ]            │
 │   ├── units/u1.ts … u8.ts              ├── localStorage (perfil v1)          │
 │   ├── glossary.ts · studyOverview.ts   └── respaldo .json (export/import)    │
 │   └── validator.ts (validateContentBank, ejecutado por la suite de tests)    │
 └──────────────────────────────────────────────────────────────────────────────┘
          ▲
          │ HTTP (LAN / Tailscale :4173) o HTTPS (tailscale serve)
 [ PC: vite preview --host 0.0.0.0 --port 4173 ]  ◄── Iniciar-Tailscale.bat
```

### Invariantes del Motor y del Validador

1. **Banco inmutable + `displayOrder`:** las preguntas nunca se reordenan ni se mutan. `sessionBuilder` mezcla mediante `displayOrder`, una permutación de índices canónicos; la posición mostrada `p` corresponde al índice `displayOrder[p]` y el evaluador siempre compara contra el índice canónico.
2. **Saneamiento anti-prototype pollution:** `storage.ts` valida todo perfil leído de `localStorage` o importado. `isSafeId` rechaza `__proto__`, `constructor` y `prototype`; sólo se aceptan objetos planos y versión `1`. El validador exige que todo `Question.id` del banco cumpla `isSafeId`.
3. **Graduación en el Mazo de Errores:** una pregunta fallada sale del mazo sólo con `MASTERY_REQUIRED_STREAK = 2` aciertos consecutivos en modo repaso; un error reinicia la racha.
4. **Control anti-sesgo de posición y longitud:** `validateContentBank` exige que cada `correctIndex` caiga entre el 15 % y el 40 % de las preguntas de 4 opciones, que las afirmaciones verdaderas sean entre el 35 % y el 65 % de las V/F, y que el largo promedio de la respuesta correcta sea **≤ 1,25×** el de los distractores.
5. **Pisos curriculares:** mínimo 27 preguntas por unidad (30 en U2, U3 y U5), 240 en total, 12 de Primer Parcial por unidad de U1–U5 y al menos 4 esquemas gráficos por unidad; pirámide (5 niveles) y flujo de ley (5 pasos) obligatorios en U1 y línea de tiempo de 18 pasos en U5.
6. **Audio desbloqueado por primer gesto:** respetando la política de autoplay, el `AudioContext` se reanuda recién con el primer `pointerdown`, `keydown` o `touchend`; la música se pausa con la pestaña en segundo plano.

---

## 📚 Cobertura Curricular (U1 a U8)

| Unidad | Tema | Rama del Derecho | 1.er Parcial | Preguntas | Esquemas | Cuadros sinópticos | Tablas | Casos resueltos | Material específico |
|---|---|---|:---:|:---:|:---:|:---:|:---:|:---:|---|
| **U1** | El Derecho, el Estado y sus fuentes | Base institucional | ✅ | 31 | 4 | 5 | 3 | 4 | Pirámide normativa + flujo de sanción de la ley |
| **U2** | Sujetos del derecho, hechos y actos jurídicos, bienes y cosas | Derecho privado | ✅ | 34 | 5 | 7 | 3 | 4 | — |
| **U3** | Obligaciones y responsabilidad civil | Derecho privado | ✅ | 34 | 4 | 8 | 5 | 4 | — |
| **U4** | Contratos | Derecho privado | ✅ | 30 | 4 | 4 | 3 | 4 | — |
| **U5** | Contratos administrativos y contrataciones públicas | Derecho público | ✅ | 35 | 4 | 7 | 3 | 6 | Línea de tiempo de 18 pasos (6 + 5 + 3 + 4) |
| **U6** | Derechos reales | Derecho privado | — | 31 | 4 | 4 | 2 | 4 | — |
| **U7** | Sociedades en el Código Civil y Comercial | Derecho privado | — | 29 | 4 | 3 | 1 | 3 | — |
| **U8** | Contrato de trabajo | Derecho laboral | — | 32 | 4 | 3 | 1 | 4 | — |
| **Total** | | | **U1–U5** | **256** | **33** | **41** | **21** | **33** | |

Distribución por tipo de pregunta: **120** opción múltiple · **61** verdadero/falso · **25** casos de ingeniería · **17** ordenar secuencia · **33** esquemas gráficos.

---

## 📂 Estructura del Repositorio

```text
juego-legislacion/
├── assets/                     # Recursos del README (no entran al build ni al precache PWA)
│   ├── logo.svg                # Banner hero
│   ├── architecture.svg        # Diagrama de arquitectura por capas
│   ├── preview-esquema.png     # Captura: esquema conceptual interactivo
│   └── preview-piramide.png    # Captura: pirámide normativa en la Pizarra
├── public/
│   └── icons/                  # Íconos de la app (SVG y PNG 192/512/maskable/apple-touch)
├── scripts/
│   └── start-tailscale.ps1     # Modo celular: build + detección de IPs + vite preview :4173
├── src/
│   ├── __tests__/              # Integración de la interfaz (App.integration + gameDriver)
│   ├── app/                    # Orquestación de sesión y mazo, actualización del Service Worker
│   ├── audio/                  # Preferencias y motor de sonido (Web Audio API)
│   ├── components/             # Vistas: campaña, arena, pizarrón, mazo, glosario, perfil
│   │   ├── game/               # Una vista por tipo de pregunta + feedback
│   │   ├── study/              # Mapa general y bloques visuales por unidad
│   │   └── ui/                 # Primitivas de interfaz
│   ├── data/                   # Banco curricular
│   │   ├── units/              # u1.ts … u8.ts: metadatos, pizarrón y preguntas
│   │   ├── glossary.ts         # 28 términos
│   │   ├── studyOverview.ts    # Mapa general y técnica del pizarrón
│   │   ├── builders.ts         # Constructores tipados de preguntas
│   │   ├── validator.ts        # validateContentBank y reglas del banco
│   │   └── index.ts            # Punto de entrada del banco
│   ├── engine/                 # Motor puro: evaluator, sessionBuilder, mistakeDeck, progression, storage
│   ├── hooks/                  # Perfil, audio, atajos, instalación y actualización PWA
│   ├── test/setup.ts           # Setup de Vitest (jsdom + jest-dom)
│   ├── types/game.ts           # Contratos de dominio
│   ├── ui/                     # Tema y formato
│   ├── App.tsx
│   ├── main.tsx                # Montaje y registro del Service Worker (sólo producción)
│   └── index.css
├── Iniciar-Juego.bat           # Inicio rápido en Windows
├── Iniciar-Tailscale.bat       # Modo celular (invoca scripts/start-tailscale.ps1)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts              # Vite 8 + React + Tailwind v4 + vite-plugin-pwa
```

---

## 🛠️ Puesta en Marcha (Quickstart)

### Requisitos Previos
- **Node.js** `^20.19.0` o `>=22.12.0` y **npm**.
- Opcional, para el celular: **[Tailscale](https://tailscale.com/download)** en la PC y en el teléfono, con la misma cuenta.

### 1. PC con Windows

Doble clic en **`Iniciar-Juego.bat`**: instala las dependencias si faltan, levanta el servidor de desarrollo y abre el navegador. Equivalente por terminal:

```bash
npm install
npm run dev -- --open
```

### 2. Celular por Tailscale + PWA Offline

1. En la PC, doble clic en **`Iniciar-Tailscale.bat`**. El script ejecuta `npm run build`, detecta la IP de Tailscale (`tailscale ip -4`) y las de la red local, **consulta** (sin modificar) el Firewall de Windows y sirve el juego con `vite preview --host 0.0.0.0 --port 4173 --strictPort`.
2. En el celular, abrí la URL que se imprime: `http://<IP-TAILSCALE>:4173/`.
3. Si no conecta, habilitá el puerto sólo para Tailscale y la red local desde PowerShell **como Administrador**:

```powershell
New-NetFirewallRule -DisplayName 'Ingeniero Legal 4173' -Direction Inbound -Protocol TCP -LocalPort 4173 -Action Allow -RemoteAddress 100.64.0.0/10,LocalSubnet
```

**Instalación como app y modo offline (HTTPS):** Chrome (Android) y Safari (iOS) sólo instalan la PWA y activan el Service Worker sobre HTTPS. Por `http://<IP>:4173/` el juego funciona, pero sin modo offline.

1. En Tailscale Admin → **DNS**, activá **MagicDNS** y **HTTPS Certificates**.
2. Con el script corriendo, en otra consola:

```bash
tailscale serve --bg 4173
```

3. Abrí `https://<tu-equipo>.<tu-tailnet>.ts.net/` en el celular. Chrome → menú → **Instalar app**; Safari → Compartir → **Agregar a inicio**.
4. Para dejar de publicar por HTTPS: `tailscale serve reset`.

### 3. Linux / macOS / compilación manual

```bash
npm install          # dependencias
npm run dev          # servidor de desarrollo (http://localhost:5173)
npm run build        # tsc -b + vite build → dist/ con Service Worker y manifest
npm run preview      # sirve la compilación de producción
```

---

## 🧪 Pruebas Automatizadas y Calidad

```bash
# 1. Chequeo estático de tipos (TypeScript 7)
npm run lint         # tsc --noEmit

# 2. Suite completa de Vitest (motor, banco, audio, PWA e integración de la interfaz)
npm test             # vitest run

# 3. Compilación de producción
npm run build        # tsc -b && vite build
```

### Métricas de Calidad Consolidadas

| Suite (Vitest) | Alcance | Tests |
|---|---|:---:|
| `src/data/__tests__/bankIntegrity.test.ts` | Integridad del banco: pisos, anti-sesgo, pizarrón, glosario y material de estudio | 150 |
| `src/engine/__tests__/sessionBuilder.test.ts` | 6 modos de sesión y `displayOrder` | 35 |
| `src/__tests__/App.integration.test.tsx` | Flujos completos de la interfaz | 33 |
| `src/engine/__tests__/progression.test.ts` | XP, estrellas y rangos | 27 |
| `src/engine/__tests__/storage.test.ts` | Persistencia y saneamiento anti-prototype pollution | 26 |
| `src/audio/__tests__/soundEngine.test.ts` | Motor de sonido y desbloqueo por gesto | 23 |
| `src/engine/__tests__/evaluator.test.ts` | Evaluación de los 5 tipos de pregunta | 21 |
| `src/engine/__tests__/mistakeDeck.test.ts` | Alta y graduación 2/2 del mazo | 12 |
| `src/audio/__tests__/preferences.test.ts` | Preferencias de audio | 10 |
| `src/app/__tests__/pwaUpdate.test.ts` | Actualización del Service Worker | 4 |
| **Total** | **10 archivos** | **341** |

- **Tipos:** `tsc --noEmit` con **0 errores**.
- **Banco:** `validateContentBank` → `{ valid: true, errors: [] }`.
- **Build:** `npm run build` genera `dist/` con manifest y Service Worker de Workbox.

---

<p align="center">
  <sub>Desarrollado para la cátedra de Legislación · Facultad de Ingeniería del Ejército (FIE) · 5.º año</sub>
</p>
