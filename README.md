# platform

Landing y plataforma de Vixel Media.

Hoy (etapa 1) es la home estática de Vixel Media, consultora de datos y tecnología, con un formulario para pedir una sesión de claridad que valida los datos y los muestra en la consola del navegador. No guarda nada todavía. Se publica sola en GitHub Pages cada vez que cambia `web/` en `main`.

## Ver la página en tu compu

```
cd web
py -m http.server 8000
```

Después abrí <http://localhost:8000>. Para cortar el servidor, `Ctrl+C` en la terminal.

Si hacés doble clic en `index.html`, la página se ve pero el formulario no funciona: el navegador bloquea los módulos de JavaScript que se abren como archivo suelto. Por eso se usa el servidor local.

## Estructura

```
platform/
├── web/                  ← lo que se publica (HTML, CSS, JS, fuentes, imágenes)
│   ├── index.html
│   ├── css/              ← tokens.css (marca), base.css, layout.css, effects.css
│   ├── js/
│   │   ├── theme.js      ← modo claro/oscuro
│   │   ├── motion.js     ← animaciones encendidas o en pausa
│   │   ├── contract.js   ← contrato de datos del registro
│   │   ├── form.js       ← lógica del formulario
│   │   ├── submit/       ← adaptadores de envío (el "enchufe")
│   │   └── fx/           ← efectos visuales: pixeles, 2.5D, glitch
│   ├── fonts/
│   └── img/
├── docs/                 ← arquitectura, contrato, plan y decisiones (ADR)
└── .github/workflows/    ← publicación automática
```

## Documentación

- [Arquitectura](docs/ARQUITECTURA.md): etapas, costuras y convenciones.
- [Contrato del registro](docs/contrato-registro.md): campos y reglas.
- [Plan de la etapa 1](docs/plan-etapa-1.md): tareas y consignas.
- [Flujo de trabajo con Git](docs/flujo-git.md): ramas, commits y Pull Requests.
- [Decisiones](docs/decisiones/README.md): registro de decisiones de arquitectura.
