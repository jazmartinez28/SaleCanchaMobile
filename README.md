# Sale Cancha Mobile

Aplicación nativa para iOS y Android conectada al backend productivo de Sale Cancha. La web publicada en Vercel continúa funcionando de forma independiente.

## Ejecutar

```bash
npm install
copy .env.example .env
npx expo start
```

## Verificaciones

```bash
npm run lint
npx tsc --noEmit
npx expo export --platform web
```

## Publicar

1. Iniciar sesión con `eas login`.
2. Crear/vincular el proyecto con `eas init`.
3. Completar los identificadores de App Store Connect y Google Play en `eas.json`.
4. Ejecutar `eas build --platform all --profile production`.
5. Ejecutar `eas submit --platform ios` y `eas submit --platform android` cuando las fichas de las tiendas estén completas.

Los tokens de sesión se guardan en el almacenamiento seguro del dispositivo. El acceso móvil usa tokens breves y renovación rotativa revocable; no comparte las cookies de la web.
