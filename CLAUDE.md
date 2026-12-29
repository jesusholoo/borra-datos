# Fuera mis datos: contexto para seguir trabajando

Web estática en español para residentes en España. Redacta correos RGPD para pedir a empresas que borren datos o paren la publicidad. El usuario los envía desde su cuenta.

## Reglas del proyecto

- Todo en `index.html`: HTML, CSS y JavaScript sin compilar ni dependencias. Se abre con doble clic.
- Sin servidor, base de datos, cookies, estadísticas ni recursos externos. La Content-Security-Policy del principio bloquea conexiones: no la relajes.
- La web nunca envía correos. Con Gmail abre un borrador. Con cualquier otro correo muestra destinatarios, asunto y contenido con botones de copiar. No añadas casos especiales para otros proveedores.
- Si el usuario tiene cuenta y la usa, la carta solo pide parar la publicidad. Si no, pide borrar los datos.
- Nunca inventes un correo de privacidad. Solo vale si aparece en la web de la empresa. Añádelo a `DIR` y, si lo has leído allí, también a `SEEN`.
- Textos claros, en español de España, una pregunta por pantalla, legible a 360 px.
- `KEY` y la forma de `S` en `localStorage` guardan el progreso de la gente: si las cambias, `valid()` debe seguir leyendo lo anterior.

## Mapa de `index.html`

- `DIR`: web de la empresa -> correo de privacidad (Datenanfragen, CC0, y webs de empresas).
- `FORM`: empresas que solo atienden por formulario. `POP`: marcas que se muestran para tocar.
- `C`: empresas que venden datos (`m`) y de datos profesionales (`b`).
- `letter()`: todas las cartas. `V`: pantallas 0 a 5 (inicio, venden datos, elegir, cuentas, correo, solicitudes).
- `SCRIPT`: copia de `script-gmail.gs`. Si cambias uno, cambia el otro.

## Pendiente

1. Repositorio público y GitHub Pages desde `main`, carpeta raíz.
2. Probar con un Gmail real el script y el envío. Solo se ha probado con datos inventados.
3. Volver a mirar https://www.iberinform.es/gdpr cuando funcione. El 29/12/2026 daba error de servidor. El correo de Iberinform viene de la Cámara de Valencia.
4. Confirmar en su web los correos de Amazon, Airbnb, AliExpress, Duolingo, Twitch y ASOS.
5. Repetir la revisión de direcciones cada 3 o 6 meses. En eDreams no usar dpo@edreamsodigeo.com: viene de su política de 2018.
6. Fase 2, sin empezar: lista compartida con búsqueda automática, límite diario global y por usuario, y cola. Solo guardaría datos de empresas.
