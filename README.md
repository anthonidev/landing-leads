# Landing Leads - Sistema de Gestion de Leads

Sistema de gestion de leads desarrollado en NestJS para capturar y administrar prospectos de proyectos inmobiliarios de Inmobiliaria Huertas.

## Arquitectura

- **Backend**: NestJS con TypeScript
- **Base de datos**: PostgreSQL con Prisma ORM
- **Email**: AWS SES (Simple Email Service)
- **Contenedores**: Docker
- **Despliegue**: Railway

## Caracteristicas

- **Captura de leads** con informacion de contacto
- **Clasificacion por proyectos** (APOLO, OLIVAR, BICENTENARIO, HUERTAS)
- **Notificaciones automaticas** por email con plantilla HTML
- **Exportacion CSV** con filtrado por fechas
- **API REST** completa con paginacion
- **Validacion de datos** con DTOs
- **Configuracion centralizada** con validacion Joi

## Requisitos

- Node.js 24+
- pnpm
- PostgreSQL
- Cuenta AWS SES configurada

## Instalacion

```bash
# Clonar repositorio
git clone <repository-url>
cd landing-leads

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env
```

## Variables de Entorno

```bash
# Base de datos
DATABASE_URL="postgresql://user:password@host:port/database"

# Servidor
PORT=3000
NODE_ENV=development

# AWS SES
AWS_SES_SMTP_USERNAME=your_username
AWS_SES_SMTP_PASSWORD=your_password
EMAIL_FROM=noreply@yourdomain.com
```

## Base de Datos

```bash
# Generar cliente Prisma
pnpm prisma generate

# Ejecutar migraciones
pnpm prisma migrate dev

# Ver base de datos (opcional)
pnpm prisma studio
```

## Desarrollo

```bash
# Modo desarrollo con hot reload
pnpm run start:dev

# Modo debug
pnpm run start:debug

# Ejecutar tests
pnpm run test

# Linting y formato
pnpm run lint
pnpm run format
```

## Produccion

```bash
# Build
pnpm run build

# Iniciar en produccion
pnpm run start:prod

# Deploy (migraciones + inicio)
pnpm run deploy
```

## Docker

```bash
# Build imagen
docker build -t landing-leads .

# Ejecutar contenedor
docker run -p 3000:3000 --env-file .env landing-leads
```

## Despliegue en Railway

1. Conectar repositorio a Railway
2. Agregar base de datos PostgreSQL
3. Configurar variables de entorno
4. Railway detectara automaticamente el Dockerfile

## API Endpoints

### Leads

```http
# Crear lead
POST /lead
Content-Type: application/json

{
  "firstName": "Juan",
  "lastName": "Perez",
  "email": "juan@email.com",
  "phone": "+57300123456",
  "message": "Interesado en el proyecto",
  "project": "HUERTAS"
}

# Listar leads (con paginacion)
GET /lead?page=1&limit=10&startDate=2024-01-01&endDate=2024-12-31

# Exportar CSV
GET /lead/export/csv?startDate=2024-01-01&endDate=2024-12-31
```

## Notificaciones Email

Cada lead nuevo genera automaticamente:
- Email HTML a `desarrollohuertas@inmobiliariahuertas.com`
- Template responsive con informacion completa
- Enlaces directos para contactar al prospecto
- Branding corporativo de Inmobiliaria Huertas

## Testing

```bash
# Tests unitarios
pnpm run test

# Tests con cobertura
pnpm run test:cov

# Tests e2e
pnpm run test:e2e

# Tests en modo watch
pnpm run test:watch
```

## Estructura del Proyecto

```
src/
├── config/           # Configuracion y variables de entorno
├── email/            # Servicio de email y templates
│   └── templates/    # Plantillas HTML
├── lead/             # Modulo principal de leads
│   └── dto/         # Data Transfer Objects
└── prisma/          # Esquemas y migraciones
```

## Contribucion

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Add: nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

## Licencia

Uso privado - Inmobiliaria Huertas

## Soporte

Para reportar issues o solicitar nuevas funcionalidades, contactar al equipo de desarrollo.

---

**Inmobiliaria Huertas** - Sistema de Gestion de Leads v0.0.1