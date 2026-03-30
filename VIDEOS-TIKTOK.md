# 📹 Guía para Actualizar Videos de TikTok

## 🎯 Cómo Cambiar los Videos de la Galería

Los videos de la sección "Nuestras Presentaciones" se cargan desde URLs de TikTok y son completamente editables.

### 📝 Instrucciones Paso a Paso

1. **Abre el archivo JavaScript:**
   ```
   js/main.js
   ```

2. **Busca la sección `EDITABLE_VIDEOS_DATA`** (aproximadamente línea 920)

3. **Obtén las URLs de tus videos de TikTok:**
   - Ve a tu perfil de TikTok: https://www.tiktok.com/@epicmotionds
   - Abre el video que quieres mostrar
   - Copia la URL completa (ejemplo: `https://www.tiktok.com/@epicmotionds/video/7450000000000000001`)

4. **Actualiza las URLs en el código:**
   ```javascript
   const EDITABLE_VIDEOS_DATA = [
       {
           url: 'https://www.tiktok.com/@epicmotionds/video/TU_VIDEO_ID_1',
           title: 'Presentación de Ballet',
           description: 'Increíble presentación de nuestras alumnas de ballet'
       },
       {
           url: 'https://www.tiktok.com/@epicmotionds/video/TU_VIDEO_ID_2',
           title: 'Presentación de Hip-hop',
           description: 'Energía y talento en nuestra clase de hip-hop'
       },
       {
           url: 'https://www.tiktok.com/@epicmotionds/video/TU_VIDEO_ID_3',
           title: 'Presentación de Contemporáneo',
           description: 'Arte y expresión en danza contemporánea'
       }
   ];
   ```

5. **Guarda el archivo y recarga la página** (Ctrl+Shift+R)

---

## ➕ Agregar Más Videos

Para agregar más videos, simplemente añade más objetos al array:

```javascript
const EDITABLE_VIDEOS_DATA = [
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_1',
        title: 'Presentación de Ballet',
        description: 'Descripción del video'
    },
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_2',
        title: 'Presentación de Hip-hop',
        description: 'Descripción del video'
    },
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_3',
        title: 'Presentación de Contemporáneo',
        description: 'Descripción del video'
    },
    // ➕ Agregar más videos aquí
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_4',
        title: 'Nuevo Video',
        description: 'Descripción del nuevo video'
    }
];
```

---

## ➖ Eliminar Videos

Para eliminar un video, simplemente borra el objeto completo del array:

```javascript
const EDITABLE_VIDEOS_DATA = [
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_1',
        title: 'Presentación de Ballet',
        description: 'Descripción del video'
    },
    // ❌ Video eliminado
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/VIDEO_ID_3',
        title: 'Presentación de Contemporáneo',
        description: 'Descripción del video'
    }
];
```

---

## 📱 Responsive y Compatibilidad

- ✅ Los videos se adaptan automáticamente a todos los tamaños de pantalla
- ✅ En móvil, los videos se muestran en una sola columna
- ✅ En desktop, se distribuyen en una cuadrícula
- ✅ Los embeds de TikTok son completamente interactivos (like, comentar, compartir)

---

## 🔧 Solución de Problemas

### Los videos no se muestran
1. Verifica que las URLs sean correctas y completas
2. Asegúrate de que los videos sean públicos en TikTok
3. Revisa la consola del navegador (F12) para ver errores

### El formato no es correcto
- Cada video debe tener `url`, `title` y `description`
- No olvides las comas entre objetos
- Mantén las comillas en las URLs

### Videos muy antiguos
- Cambia las URLs por videos más recientes desde tu perfil de TikTok
- Los videos pueden actualizarse en cualquier momento sin afectar el resto del sitio

---

## 💡 Mejores Prácticas

1. **Usa videos verticales** (formato TikTok 9:16) para mejor visualización
2. **Selecciona videos de alta calidad** que representen bien tu academia
3. **Actualiza regularmente** con presentaciones recientes
4. **Varía el contenido** (ballet, hip-hop, contemporáneo, etc.)
5. **Mantén un máximo de 3-6 videos** para no saturar la página

---

## 📞 ¿Necesitas Ayuda?

Si tienes problemas para actualizar los videos, contacta al desarrollador de la página.

**Última actualización:** Marzo 2026
