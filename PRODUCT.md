# Product

<!-- impeccable:product-schema 1 -->

## Platform

native mobile app for iOS and Android

## Users

- El jugador busca una cancha cercana, compara horarios y precio final, reserva, paga cuando corresponde y administra sus partidos desde el teléfono.
- El dueño o encargado de un complejo publica canchas y gestiona agenda, reservas, horarios, precios, señas, bloqueos, equipo y reportes desde el mismo teléfono.
- El administrador de Sale Cancha conserva el panel web como consola principal; la app no reemplaza esa superficie sensible.

## Product Purpose

Sale Cancha combina un marketplace público de disponibilidad con el software operativo de cada complejo. La aplicación móvil comparte datos y reglas con la plataforma web publicada, pero es un cliente nativo separado: no es un WebView ni reemplaza el despliegue de Vercel.

## Positioning

La diferencia es resolver una búsqueda local de Zona Norte con disponibilidad real, distancia y precio final antes de pedir una cuenta, y convertir esa reserva en un turno visible inmediatamente para el complejo.

## Operating Context

- El jugador organiza partidos en movimiento y coordina con amigos por WhatsApp.
- El encargado consulta y modifica una grilla diaria durante su jornada, a menudo con una sola mano.
- El dueño revisa ocupación, cobros y equipo con menos frecuencia pero necesita datos claros.
- El lanzamiento inicial cubre Vicente López, San Isidro y el corredor norte de Buenos Aires.

## Capabilities and Constraints

- Un solo binario ofrece modo jugador y modo complejo según los roles reales de la cuenta.
- Buscar y ver disponibilidad no requiere iniciar sesión; reservar, pagar, cancelar y guardar datos sí.
- La reserva se refleja en perfil, panel del complejo y panel administrador mediante la misma API y base PostgreSQL.
- Cada complejo sólo ve los complejos vinculados a su membresía y los permisos asignados por el dueño.
- Mercado Pago pertenece a cada complejo; Sale Cancha no guarda tarjetas ni recibe el dinero.
- La app debe contemplar estados sin conexión, reintentos, enlaces profundos y notificaciones, sin afirmar que una operación se completó si el servidor no la confirmó.
- Jugadores y complejos acceden gratis, sin suscripción ni comisión de Sale Cancha.
- El catálogo editorial inicial usa complejos ficticios y no representa afiliaciones reales.

## Brand Commitments

- Nombre: Sale Cancha.
- Voz directa, clara, argentina y breve.
- Se preservan el verde lima, verde cancha, blanco cálido, alto contraste y limpieza de la web.
- El resultado debe sentirse deportivo y operativo, no infantil, genérico ni copiado de ATC.
- Iconos vectoriales consistentes; nunca emojis como controles.

## Existing System Truth

- La web de producción vive en `https://salecancha.vercel.app` y debe permanecer intacta.
- El backend actual está en el proyecto hermano `salecancha` y cualquier cambio para móvil debe ser aditivo y compatible.
- Ya existen autenticación por email, roles, permisos, reservas, bloqueos, turnos fijos, pagos, auditoría y sesiones revocables.
- El logo oficial se conserva en el proyecto web y debe reutilizarse sin deformarlo.

## Product Principles

1. Resolver primero y pedir datos después.
2. Una reserva tiene una sola verdad en todos los canales.
3. El rol decide lo que se ve; nunca un selector cosmético.
4. Precio, distancia, reglas y estado deben estar claros antes de confirmar.
5. Cada acción sensible necesita estado de carga, confirmación y recuperación de error.
6. La interfaz debe funcionar con una mano, lectores de pantalla, texto ampliado y movimiento reducido.
