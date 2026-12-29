# Fuera mis datos

Web gratuita para pedir a las empresas que borren tus datos o dejen de enviarte publicidad. Escribe el correo y tú lo envías desde tu cuenta.

## Privacidad

- No hay servidor, base de datos, cookies ni estadísticas.
- Lo que escribes se guarda solo en tu navegador (`localStorage`).
- La política de seguridad de contenido (CSP) bloquea las peticiones de red del código y los recursos externos. Los enlaces sí permiten salir de la web. Al abrir Gmail, Google recibe la carta, tus correos y las direcciones de las empresas incluidas en el enlace, aunque no la envíes.
- Los enlaces de Gmail y `mailto:` incluyen tus correos y usan marcadores para el nombre, el teléfono, la persona representada y la fecha de solicitud. Marca los campos opcionales que quieras añadir y completa los corchetes en tu correo. Si hay una dirección introducida a mano, pega el lote completo en CCO.
- El historial conserva por envío el correo, nombre, persona representada, destinatarios, tipo de solicitud y fechas. Usa **Empezar de nuevo → Sí, borrar todo** para eliminarlo. Si el navegador bloquea el almacenamiento, verás un aviso.

Para comprobarlo, abre las herramientas de desarrollo del navegador, entra en Red y usa la web.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La web completa |
| `legal.html` | Aviso legal y privacidad |
| `script-gmail.gs` | Script opcional que lista las empresas que te escriben |
| `LICENSE` | Licencia MIT del código |
| `licencias.txt` | Licencias de los datos de otros proyectos |

## Seguimiento en España

El vencimiento es orientativo. En **Mis solicitudes → Me han contestado → Anotar recepción o prórroga** puedes registrar la recepción y una ampliación justificada. La web estima el máximo de tres meses si marcas la prórroga. Comprueba el plazo concreto y los festivos aplicables. Conserva los justificantes fuera de la web.

## Publicarla en GitHub Pages

1. Si publicas tu propia copia, cambia `jesusholoo` por tu usuario en `index.html`, `legal.html` y `README.md`. No cambies `LICENSE`: la licencia MIT pide conservar el autor original.
2. En GitHub, crea un repositorio público, por ejemplo `borra-datos`.
3. Pulsa **Add file**, **Upload files**, arrastra estos archivos y pulsa **Commit changes**.
4. Ve a **Settings**, **Pages**. En **Branch** elige `main` y `/ (root)`, y pulsa **Save**.
5. A los pocos minutos estará en `https://TU-USUARIO.github.io/borra-datos/`.

## Colaborar

- **¿Un correo falla o falta una empresa?** [Abre una incidencia](https://github.com/jesusholoo/borra-datos/issues/new) con el enlace a su política de privacidad. Es pública: no pongas datos personales.
- **¿Quieres cambiar algo?** Haz un fork, edita `index.html` y abre un pull request. No hay nada que instalar.

## Licencia

Código con licencia [MIT](LICENSE). Los datos de otros proyectos, en [licencias.txt](licencias.txt).

## Aviso

No es asesoramiento jurídico. Las direcciones de las empresas pueden cambiar. Si una falla, abre una incidencia con el enlace a su política de privacidad.
