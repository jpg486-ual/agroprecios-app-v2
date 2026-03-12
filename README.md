# Agroprecios App

Aplicación Angular para visualizar subastas hortofruticolas y sus precios de corte por fecha.

## Requisitos

- Node.js (recomendado LTS)
- npm

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

Necesitas **2 terminales** abiertas: una para backend y otra para frontend.

### 1) Backend Spring + PostgreSQL

En la carpeta `../agroprecios-backend`:

```bash
./mvnw spring-boot:run
```

El backend queda disponible en `http://localhost:8080/api` y la app Angular consume estos endpoints:

- `http://localhost:8080/api/subastas`
- `http://localhost:8080/api/familias`
- `http://localhost:8080/api/productos`
- `http://localhost:8080/api/preciosubasta?subasta_id=1`

Notas del backend:

- Usa PostgreSQL para persistencia.
- Carga datos iniciales desde `demo/src/main/resources/seed/db.json` si la base de datos esta vacia.

### 2) Frontend Angular

```bash
npm start
```

La app queda disponible en `http://localhost:4200`.

## Otros comandos utiles

```bash
npm run build  # Build de producción
npm run watch  # Build en modo watch
```

## Notas

- La app consume unicamente la WebAPI de `agroprecios-backend` (`localhost:8080/api`).
- Si backend o base de datos no estan disponibles, no podra cargar informacion de subastas.
