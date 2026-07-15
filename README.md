Final TP2 - API Gestión de Habitaciones

Es una API REST desarrollada con Node.js y Express para gestionar habitaciones, usando persistencia de datos en un archivo JSON. También incluye un sistema de autenticación con JWT y un endpoint extra que consume una API externa (PokeAPI) para armar un archivo CSV.

Aclaraciones sobre el desarrollo
Para mantener el código limpio y cumplir con las pautas:

El proyecto está hecho con ES6.

En todas las funciones y controladores utilicé siempre un único return, para realizar una buena práctica de programación.

Cómo levantar el proyecto
Clonar el repositorio.

Instalar las dependencias corriendo:

Bash
npm install
Crear un archivo .env en la raíz del proyecto. Dejo los datos base acá:

PORT=3000
JWT_SECRET=clave_secreta_parcial
AUTH_USER=admin
AUTH_PASSWORD=admin123
DB_PROVIDER=json
Levantar el servidor con nodemon:

Bash
npm run dev
Pruebas y Endpoints
Dentro de la carpeta tests dejé el archivo test.endpoints.http con todas las peticiones listas para probar usando la extensión REST Client de Visual Studio Code.

El orden de los endpoints armados es el siguiente:

Seguridad:

POST /api/v1/auth/login: Valida usuario/contraseña y devuelve el JWT.

Habitaciones (Públicos):

POST /api/v1/habitaciones: Crea una habitación nueva (valida nombre y plazas).

GET /api/v1/habitaciones: Trae todas (se puede usar ?disponible=true para filtrar).

GET /api/v1/habitaciones/:id: Busca por ID.

Habitaciones (Protegidos por JWT):

PUT /api/v1/habitaciones/:id: Edita la habitación. Tiene una validación estricta para que las plazas solo puedan quedar igual o subir en 1.

DELETE /api/v1/habitaciones/:id: Borra la habitación.

API Externa:

GET /api/v1/pokemon/generar-csv: Se conecta a la PokeAPI usando Axios, trae los primeros 150 y guarda el archivo pokemones.csv en la carpeta principal.