# API REST - Gestión de Productos

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black) ![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

Proyecto Final Integrador del curso de Node.js de Talento Tech.

**Demo:** [API REST en Vercel](https://entrega-proyecto-final-beryl.vercel.app/api/products).

API REST orientada a la administración de un catálogo de productos, desarrollada con Node.js y Express. Utiliza Cloud Firestore como base de datos NoSQL y JSON Web Tokens (JWT) para proteger las operaciones de escritura.

## Funcionalidades

- Listado de productos y consulta por identificador.
- Creación y eliminación de productos.
- Inicio de sesión de un administrador mediante credenciales configuradas en variables de entorno.
- Autenticación mediante JWT con una duración de una hora.
- Validación de datos de productos y manejo de errores HTTP.
- Persistencia de datos en Cloud Firestore.

## Tecnologías utilizadas

| Tecnología | Propósito |
| --- | --- |
| Node.js | Entorno de ejecución de JavaScript. |
| Express.js | Servidor HTTP y definición de rutas. |
| Firebase / Cloud Firestore | Persistencia de documentos en la nube. |
| jsonwebtoken | Generación y verificación de tokens JWT. |
| dotenv | Carga de variables de entorno. |
| cors | Configuración de solicitudes de origen cruzado. |
| body-parser | Interpretación de cuerpos JSON. |
| Vercel | Plataforma de despliegue. |

## Requisitos previos

- Node.js y npm.
- Un proyecto de Firebase con Cloud Firestore habilitado.
- Configuración de Firebase y credenciales del administrador de la API.

## Instalación y configuración

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/naticabezas/entrega-proyecto-final.git
   cd entrega-proyecto-final
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear el archivo `.env` a partir de la plantilla `.env.example` incluida en el repositorio:



   ```dotenv
   # Firebase Configuration
   FIREBASE_API_KEY=your_api_key
   FIREBASE_AUTH_DOMAIN=your_auth_domain
   FIREBASE_STORAGE_BUCKET=your_storage_bucket
   FIREBASE_APP_ID=your_app_id

   # JWT Configuration
   JWT_SECRET_KEY=your_secret_key

   # Administrator Credentials
   ADMIN_EMAIL=your_email
   ADMIN_PASSWORD=your_password
   ```

4. Configurar Firebase. En `src/data/data.js`, `projectId` y `messagingSenderId` están definidos directamente en el código. Si se utiliza otro proyecto de Firebase, actualizar ambos valores. La colección utilizada es `products`.

## Ejecución del servidor

```bash
npm start
```

URL local: `http://localhost:3000`.

## Endpoints de la API

| Método | Ruta | Descripción | JWT requerido |
| --- | --- | --- | --- |
| POST | `/auth/login` | Autenticar al administrador y obtener un token. | No |
| GET | `/api/products` | Obtener todos los productos. | No |
| GET | `/api/products/:id` | Obtener un producto por su ID. | No |
| POST | `/api/products/create` | Crear un producto. | Sí |
| DELETE | `/api/products/:id` | Eliminar un producto. | Sí |

## Estructura de un producto

Ejemplo de cuerpo JSON:

```json
{
  "name": "Teclado mecánico",
  "category": "Tecnología",
  "price": 45000,
  "stock": 15
}
```

| Campo | Tipo | Validación |
| --- | --- | --- |
| `name` | String | Obligatorio, no vacío. |
| `category` | String | Obligatorio, no vacío. |
| `price` | Number | Número finito mayor a cero. |
| `stock` | Number | Entero mayor o igual a cero. |

## Ejemplos de uso

### Iniciar sesión

```bash
curl -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"tu_contraseña_segura"}'
```

Usar las credenciales configuradas en `.env`. Respuesta esperada:

```json
{
  "token": "TOKEN_JWT"
}
```

El token tiene una vigencia de una hora. Para las operaciones protegidas, enviar el encabezado `Authorization: Bearer TOKEN_JWT`.

### Listar productos

```bash
curl http://localhost:3000/api/products
```

### Consultar un producto

```bash
curl http://localhost:3000/api/products/ID_DEL_PRODUCTO
```

### Crear un producto

```bash
curl -X POST http://localhost:3000/api/products/create \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer TOKEN_JWT' \
  -d '{"name":"Teclado mecánico","category":"Tecnología","price":45000,"stock":15}'
```

Ejemplo de respuesta exitosa (HTTP 201):

```json
{
  "message": "Producto creado correctamente",
  "error": false,
  "data": {
    "name": "Teclado mecánico",
    "category": "Tecnología",
    "price": 45000,
    "stock": 15,
    "id": "ID_DEL_PRODUCTO"
  }
}
```

### Eliminar un producto

```bash
curl -X DELETE http://localhost:3000/api/products/ID_DEL_PRODUCTO \
  -H 'Authorization: Bearer TOKEN_JWT'
```

## Manejo de errores

Los controladores de productos utilizan la clase personalizada `AppError` para distinguir errores de aplicación de fallos inesperados. Los códigos de respuesta contemplados son:

| Código | Descripción |
| --- | --- |
| 200 | Consulta, inicio de sesión o eliminación exitosa. |
| 201 | Producto creado correctamente. |
| 400 | Datos de producto inválidos. |
| 401 | Credenciales inválidas o token ausente. |
| 403 | Token inválido o expirado. |
| 404 | Producto o ruta inexistente. |
| 500 | Error interno o fallo de acceso a datos. |

## Estructura del proyecto

```text
.
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
├── README.md
├── src/
│   ├── controllers/
│   │   ├── auth.controllers.js
│   │   └── products.controllers.js
│   ├── data/
│   │   └── data.js
│   ├── errors/
│   │   └── appError.js
│   ├── middleware/
│   │   └── authentication.js
│   ├── models/
│   │   └── products.models.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── products.routes.js
│   ├── services/
│   │   └── products.services.js
│   └── utils/
│       └── token-generator.js
└── vercel.json
```

## Despliegue en Vercel

La aplicación se encuentra desplegada en Vercel.

- URL base: https://entrega-proyecto-final-beryl.vercel.app/
- Listado de productos: https://entrega-proyecto-final-beryl.vercel.app/api/products

El archivo `vercel.json` contiene la configuración del despliegue. Para reproducirlo, importar el repositorio en Vercel y configurar las variables de entorno indicadas anteriormente. Las peticiones de ejemplo pueden adaptarse reemplazando la URL local por la URL base de Vercel. La ruta raíz no está definida como endpoint de la API.

## Seguridad y mejoras futuras

La autenticación JWT protege las rutas de creación y eliminación en Express. La configuración actual utiliza el SDK cliente de Firebase y reglas de Firestore públicas, propias de este entorno de práctica. Estas reglas permiten acceder directamente a la base de datos sin pasar por el middleware de la API, por lo que el despliegue no debe considerarse apto para producción segura.

Como mejora prioritaria, se propone migrar el acceso a datos a Firebase Admin SDK, utilizar credenciales de servicio exclusivamente en el backend y restringir el acceso directo mediante las reglas de Firestore. También se propone incorporar pruebas automatizadas y operaciones de actualización de productos.

## Autora

**Natalia Cabezas** — [GitHub](https://github.com/naticabezas)
