# OPN Report Kit · extensión Chrome/Edge 0.4.2

Esta carpeta contiene los archivos instalables y sus fuentes legibles, sin dependencias ni compilación adicional. El asistente incluye ficha de Steam, categorías y subcategorías, evidencia, varios motivos para el mismo jugador, resultados copiables y guardado local. Se conservan la guía independiente de Steam, Kudos y los siete idiomas.

## Instalar

1. Descarga [OPN-Chrome-0.4.2.zip](../downloads/OPN-Chrome-0.4.2.zip) y descomprímelo, o descarga esta carpeta completa.
2. Abre `chrome://extensions` o `edge://extensions` y activa el modo de desarrollador.
3. Pulsa **Cargar descomprimida** y elige la carpeta que contiene `manifest.json`.
4. Abre un perfil de Steam y pulsa el icono de OPN para iniciar el asistente con ese perfil.

Para actualizar conservando datos, exporta antes el JSON, sustituye los archivos dentro de la carpeta de la extensión ya instalada y pulsa **Recargar**. Cargar desde otra ruta puede crear una identidad e historial separados. Los datos del sitio web y de la extensión viven en orígenes diferentes y no se transfieren automáticamente.

## Bots y correo

Los reportes locales que incluyen bots entran automáticamente en el lote pendiente. **Copiar reporte de bots** copia destinatario, asunto y cuerpo juntos. **Abrir en mi correo** prepara un borrador `mailto:` en el correo predeterminado. **Borrar** pregunta si el correo ya se envió y vacía solo el lote preparado: conserva el historial y los bots nuevos. Las antiguas colas diarias del mismo origen se importan sin borrar sus datos originales.

Las sugerencias de mejora abren un borrador a `hola@gofiodesign.eu`. La extensión prepara textos; no envía denuncias ni correos automáticamente.

El avatar y alias se consultan en el perfil público de Steam. Si no están disponibles, se puede continuar con el enlace. El acceso a CSST.at (via SteamCommunity.rip) usa el SteamID64 y se abre en una pestaña nueva.

Código bajo la licencia incluida en `LICENSE`. No contiene tokens ni datos de reportes. La integración con GitHub utiliza la cuenta del usuario y requiere acceso al repositorio privado correspondiente.

La versión 0.4.2 admite los servidores de avatares de Steam, incluido Fastly, y reintenta en el servidor canónico si falla una imagen. Si Steam no devuelve el identificador, intenta obtenerlo de la URL final del redirect de SteamCommunity.rip o del campo público `data-steamid64` del perfil de csst.at. Una respuesta bloqueada o ambigua no se utiliza para asignar un identificador.

La versión 0.4.2 muestra aclaraciones traducidas en marquesina al pasar el ratón o enfocar las opciones; con movimiento reducido, el texto queda completo y estático. Escape oculta la aclaración. «Otro reporte de esta categoría» vuelve al mismo submenú y «Todas las categorías» abre el menú general sin perder el jugador ni los motivos. La transición muestra salida, pausa y entrada del menú siguiente.

Steam y GitHub usan sesiones independientes. Los botones de vinculación y borrador pasan por el acceso de GitHub y regresan al formulario conservando los datos. [Accede con una cuenta autorizada para OPN-Reports](https://github.com/login?return_to=%2FGofioDesign%2FOPN-Reports): el repositorio es privado y GitHub devuelve 404 si no tienes sesión o permisos. Iniciar sesión con Steam no concede acceso a GitHub.
