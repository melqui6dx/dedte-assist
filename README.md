# Sistema de Soporte DEDTE

Sistema de soporte estudiantil para el Departamento de Educación a Distancia y Tecnologías Educativas de la UAGRM.

## Características

- ✅ **Automatización de soporte** - FAQ y tutoriales con contenido multimedia
- ✅ **Sistema de tickets** - Gestión completa de solicitudes con archivos adjuntos
- ✅ **Gestión de estudiantes** - Registro e historial de problemas
- ✅ **Panel administrativo** - CRUD completo para todas las entidades
- ✅ **Analytics** - Análisis de categorías de problemas más frecuentes
- ✅ **TypeScript estricto** - Tipado fuerte en todo el proyecto

## Stack Tecnológico

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Query
- React Router DOM
- React Hook Form + Zod
- Recharts (para analytics)

### Backend
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (archivos multimedia)
- Express Validator

### Estructura del Proyecto

```
dedte-assist/
├── frontend/          # Aplicación React
├── backend/           # API REST con Express
├── shared/            # Tipos TypeScript compartidos
└── pnpm-workspace.yaml
```

## Configuración

### 1. Instalar dependencias

```bash
pnpm install
```

### 2. Configurar variables de entorno

Copiar `.env.example` a `.env` en el directorio `backend/`:

```bash
cp backend/.env.example backend/.env
```

Configurar las siguientes variables:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dedte-assist
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Ejecutar en desarrollo

```bash
# Ejecutar todo el proyecto
pnpm dev

# O ejecutar individualmente
pnpm --filter @dedte-assist/backend dev
pnpm --filter @dedte-assist/frontend dev
```

## Scripts Disponibles

- `pnpm dev` - Ejecutar frontend y backend en desarrollo
- `pnpm build` - Construir todos los proyectos
- `pnpm lint` - Ejecutar linting en todos los proyectos
- `pnpm type-check` - Verificar tipos TypeScript

## Características TypeScript

El proyecto utiliza configuración TypeScript estricta:

- `strict: true`
- `noImplicitAny: true`
- `strictNullChecks: true`
- `noUncheckedIndexedAccess: true`
- `exactOptionalPropertyTypes: true`

## Endpoints de API

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

### Próximamente
- Tickets, Estudiantes, Categorías, FAQ, Analytics

## Estado del Proyecto

✅ **Fase 1 Completada**: Configuración base del monorepo con TypeScript estricto
- Monorepo con pnpm workspaces
- Backend con Express + TypeScript + MongoDB
- Frontend con React + TypeScript + Vite
- Tipos compartidos
- Autenticación JWT
- Modelos de base de datos

✅ **Fase 2 Completada**: Sistema de gestión de tickets con interfaz moderna
- Interfaz de tablas profesional con filtros y ordenamiento
- Panel de detalles completo con pestañas organizadas
- Sistema de estados visuales con badges y colores
- Gestión de documentos adjuntos
- Sistema de comentarios y resolución de tickets
- Analytics en tiempo real
- Backend con endpoints para form-responses
- Configuración de entorno lista para producción

🚀 **Estado Actual**: Sistema funcional con interfaz moderna
- Frontend: http://localhost:5173/
- Backend: Puerto 3000 (funciona con/sin MongoDB)
- Segunda Fase: http://localhost:5173/segunda-fase

🔄 **Próximos Pasos**:
- Conectar APIs frontend-backend
- Implementar autenticación completa
- Configurar MongoDB para persistencia
- Añadir tests unitarios e integración