# ECO-38 · Evidencia de la entrega 3

Verificación del 6 de diciembre de 2026 (hora de Colombia). La captura de inicio de sesión incluida muestra la contraseña oculta. Los resultados de las consultas independientes están en el [registro de pruebas](../../pruebas.md#eco-38--verificación-de-la-entrega-3).

1. Abre el [estado de la API](https://ecoruta-api-1aju.onrender.com/api/health) y espera la respuesta con `estado: "ok"` antes de iniciar sesión.
2. Abre el [login público](https://ecoruta-buenaventura.netlify.app/login), entra con el acceso de demostración facilitado por el equipo y verifica que se muestra el panel. [Captura del login con contraseña oculta](01-login-censurado.jpg).
3. Abre [Barrios y Rutas](https://ecoruta-buenaventura.netlify.app/barrios) y comprueba que aparecen los barrios y las rutas.
4. Abre el [Mapa de Rutas](https://ecoruta-buenaventura.netlify.app/mapa-rutas) y selecciona Ruta 1 · Centro. Comprueba que el mapa, el perímetro y el trazado de cinco puntos se ven. Recarga y selecciona la misma ruta para repetir la comprobación visual.

## Pruebas automáticas de barrios (RF-13)

En `backend/`, ejecuta `npm ci`. Define `TEST_DATABASE_URL` con la conexión de la rama `test` de Neon con las migraciones aplicadas y ejecuta `npm test -- tests/barrios.test.js` o `npm test` para la suite completa. Se puede usar también una base PostgreSQL local dedicada con las migraciones. Los casos generan nombres únicos y limpian sus propios registros. Sin `TEST_DATABASE_URL`, Vitest omite estos cuatro casos.
