# Contribuir

¡Gracias por querer mejorar vue-rolekit!

## Poner en marcha

```bash
pnpm install
pnpm dev     # documentación con recarga en http://localhost:5173
pnpm test    # Vitest
pnpm build   # comprueba tipos y genera dist/
```

## Antes de abrir un pull request

- Un cambio por pull request, con una descripción de qué resuelve y cómo probarlo.
- Tests en `tests/` para el comportamiento nuevo, sobre todo el de teclado y accesibilidad.
- Si cambia la API, actualiza la página del componente en `src/docs/pages/`.
- Revisa el cambio en tema claro y oscuro, y con `prefers-reduced-motion`.
- Mensajes de commit en inglés con [Conventional Commits](https://www.conventionalcommits.org/): `feat(select): …`, `fix(table): …`.

## Informar de un error

Abre un [issue](https://github.com/jsalascan/vue-rolekit/issues) con la versión, los pasos para reproducirlo y, si puedes, un ejemplo mínimo.
