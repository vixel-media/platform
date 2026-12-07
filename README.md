# platform

Plataforma digital de Vixel Media, consultora de datos y tecnología.

El proyecto se construye por etapas ([hoja de ruta](docs/proyecto/02-etapas-de-desarrollo.md)):
1. sitio institucional en el dominio de la empresa;
2. base de datos central en PostgreSQL (Supabase);
3. aplicación privada para clientes, proyectos, facturación, gastos y horas;
4. panel de indicadores;
5. estabilización.

**Hoy (Etapa 0 · Relevamiento)** el repositorio tiene el sitio institucional:
- la home de Vixel Media, con modo claro y oscuro y efectos visuales;
- un formulario para pedir una sesión de claridad, que valida los datos pero todavía no los guarda.

Se publica en [vixel-media.github.io/platform](https://vixel-media.github.io/platform/) cada vez que cambia `web/` en `main`. En la Etapa 1 pasa a Cloudflare, en el dominio propio.

## Ver el sitio en tu compu

```
cd web
py -m http.server 8000
```

Después abrí <http://localhost:8000>. Para cortar el servidor, `Ctrl+C` en la terminal.

Si hacés doble clic en `index.html`, la página se ve pero el formulario no funciona: el navegador bloquea los módulos de JavaScript que se abren como archivo suelto. Por eso se usa el servidor local.

## Estructura

```
platform/
├── web/                  ← sitio institucional (lo que se publica)
│   ├── index.html
│   ├── css/              ← tokens.css (marca), base.css, layout.css, effects.css
│   ├── js/
│   │   ├── theme.js      ← modo claro/oscuro
│   │   ├── motion.js     ← animaciones encendidas o en pausa
│   │   ├── contract.js   ← contrato de datos del formulario
│   │   ├── form.js       ← lógica del formulario
│   │   ├── submit/       ← adaptadores de envío (el "enchufe")
│   │   └── fx/           ← efectos visuales: pixeles, 2.5D, glitch
│   ├── fonts/
│   └── img/
├── docs/                 ← proyecto, arquitectura, planes, contrato y decisiones (ADR)
└── .github/workflows/    ← publicación en GitHub Pages (hasta la Etapa 1)

Se suman en próximas etapas: wrangler.jsonc (Cloudflare), supabase/ (esquema),
etl/ (Python) y app/ (aplicación privada). Los datos reales van en datos/, que nunca se sube.
```

## Documentación

**Proyecto**
- [01 · Descripción y alcance](docs/proyecto/01-descripcion-y-alcance.md): qué se construye y para qué.
- [02 · Etapas de desarrollo](docs/proyecto/02-etapas-de-desarrollo.md): hoja de ruta y criterios de salida.

**Técnica**
- [Arquitectura](docs/ARQUITECTURA.md): componentes, estructura, costuras, ambientes, seguridad y decisiones pendientes.
- [Decisiones (ADR)](docs/decisiones/README.md): por qué se eligió cada cosa.
- [Contrato del registro](docs/contrato-registro.md): campos del formulario y su futura tabla.
- [Flujo de trabajo con Git](docs/flujo-git.md): ramas, commits, Pull Requests y qué nunca se sube.

**Planes de trabajo**
- [Etapa 0 · Relevamiento y preparación](docs/plan-etapa-0.md) ← etapa actual
- [Etapa 1 · Publicación del sitio](docs/plan-etapa-1.md)
