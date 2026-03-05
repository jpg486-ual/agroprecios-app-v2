# Agroprecios App

Aplicación Angular para visualizar subastas hortofrutícolas y sus precios de corte por fecha.

## Requisitos

- Node.js (recomendado LTS)
- npm

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

Necesitas **2 terminales** abiertas en la raíz del proyecto.

### 1) API local con json-server

```bash
npm run db:start
```

Este comando:

1. Fusiona `data/subastas.json`, `data/familias.json`, `data/productos.json` y `data/preciosubasta.json` en `db.json`.
2. Levanta `json-server` en `http://localhost:3000`.

Endpoints principales:

- `http://localhost:3000/subastas`
- `http://localhost:3000/familias`
- `http://localhost:3000/productos`
- `http://localhost:3000/preciosubasta`

### 2) Frontend Angular

```bash
npm start
```

La app queda disponible en `http://localhost:4200`.

## Flujo con scraper (datos separados)

Si el scraper vuelve a generar archivos separados en `data/`, ejecuta:

```bash
npm run db:merge
```

Esto actualiza `db.json` sin arrancar el servidor.

## Otros comandos útiles

```bash
npm run build     # Build de producción
npm run watch     # Build en modo watch
npm run db:serve  # Levantar json-server con db.json existente
```

## Notas

- La app intenta consumir primero `json-server` (`localhost:3000`).
- Si no está disponible, tiene fallback a archivos estáticos en `/data`.
