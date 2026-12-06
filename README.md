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

## Arquitectura

El proyecto se organiza en capas para separar el enrutamiento, el procesamiento de solicitudes, la lógica de negocio y el acceso a datos.

```mermaid
flowchart TD
    A[Cliente HTTP] --> B[Express / Routes]
    B -->|Operaciones protegidas| C[Middleware JWT]
    C --> D[Products Controllers]
    B -->|Consultas públicas| D
    D --> E[Products Services]
    E --> F[Products Models]
    F --> G[(Cloud Firestore)]
    B -->|Login| H[Auth Controller]
    H --> I[Token Generator]
```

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

3. Crear un archivo `.env` en la raíz del proyecto:

   ```dotenv
   FIREBASE_API_KEY=tu_api_key
   FIREBASE_AUTH_DOMAIN=tu_auth_domain
   FIREBASE_STORAGE_BUCKET=tu_storage_bucket
   FIREBASE_APP_ID=tu_app_id
   JWT_SECRET_KEY=tu_clave_secreta_segura
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=tu_contraseña_segura
   ```

4. Configurar Firebase. En `src/data/data.js`, `projectId` y `messagingSenderId` están definidos directamente en el código. Si se utiliza otro proyecto de Firebase, actualizar ambos valores. La colección utilizada es `products`.

   Las reglas de seguridad de Firestore deben permitir las operaciones de la aplicación según un diseño de acceso seguro. El JWT propio de esta API no autentica automáticamente al SDK de Firebase ante Firestore.

> No publicar el archivo `.env`, contraseñas ni claves secretas en el repositorio.

## Ejecución del servidor

```bash
npm start
```

URL local: `http://localhost:3000`.

API desplegada: [Vercel](https://entrega-proyecto-final-beryl.vercel.app/api/products).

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

Firestore genera el identificador del documento, que se devuelve como `id` en las respuestas de creación y consulta.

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

## Pruebas manuales con Postman

Se realizaron las siguientes pruebas manuales en el entorno local, con resultados satisfactorios:

| Caso de prueba | Estado HTTP |
| --- | --- |
| Inicio de sesión válido | 200 |
| Listado de productos | 200 |
| Creación de producto válido | 201 |
| Consulta por ID | 200 |
| Eliminación de producto | 200 |
| Creación con datos inválidos | 400 |
| Petición protegida sin token | 401 |
| Petición protegida con token inválido | 403 |
| Consulta de producto inexistente | 404 |
| Inicio de sesión con credenciales incorrectas | 401 |
| Consulta de ruta inexistente | 404 |

También se comprobó la persistencia de los productos en la colección `products` de Cloud Firestore. No se incluye una suite de pruebas automatizadas.

## Seguridad y mejoras futuras

La autenticación JWT protege las rutas de creación y eliminación en Express. La configuración actual utiliza el SDK cliente de Firebase y reglas de Firestore públicas, propias de este entorno de práctica. Estas reglas permiten acceder directamente a la base de datos sin pasar por el middleware de la API, por lo que el despliegue no debe considerarse apto para producción segura.

Como mejora prioritaria, se propone migrar el acceso a datos a Firebase Admin SDK, utilizar credenciales de servicio exclusivamente en el backend y restringir el acceso directo mediante las reglas de Firestore. También se propone incorporar pruebas automatizadas y operaciones de actualización de productos.

## Autora

**Natalia Cabezas** — [GitHub](https://github.com/naticabezas)
