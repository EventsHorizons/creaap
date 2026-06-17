# Creaap — Definición de Producto (Fase 1)

## Propósito
Ecosistema creativo premium donde artistas y creadores descubren talento, muestran su obra, construyen reputación y convierten actividad en oportunidades reales.

## Usuario objetivo
Artistas emergentes y profesionales: fotógrafos, ilustradores, músicos, diseñadores, performers, cineastas y creativos digitales.

## Problema principal
Las redes sociales son ruidosas, los portafolios son estáticos y las plataformas de empleo son frías. Los creativos necesitan descubrimiento rápido, señales claras de afinidad y conexiones que lleven a colaboración.

## Propuesta de valor
- Descubrimiento gestual (scroll + swipe dual) que aprende en silencio
- Perfil = portafolio + reputación + oportunidades
- Match creativo → colaboración → crecimiento

## Funcionalidades núcleo (MVP)
1. Onboarding con disciplinas y objetivos
2. Discover: perfiles con video + swipe → (like persona) / ← (interés contenido)
3. Perfil creativo
4. Publicar contenido (imagen/video/texto)
5. Library: guardados y colecciones
6. Connect: matches y mensajes básicos
7. Auth JWT

## Flujo principal
App → Discover → gestos → perfil → guardar/colaborar → match → chat

## Pantallas MVP
Welcome, Auth, Onboarding (4), Discover, Feed, Profile, Create, Library, Connect, Settings

## Criterios de éxito
- App compila y corre en dev
- Usuario puede registrarse, ver discover, hacer swipe, ver perfil
- Backend persiste usuarios, swipes, perfiles
- Código modular listo para iterar
