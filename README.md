#  App de Listas con Búsqueda — Seguridad Privada

##  Descripción del Proyecto

Esta aplicación móvil fue desarrollada en React Native utilizando Expo.
Permite visualizar y filtrar en tiempo real una lista de vigilantes pertenecientes a una empresa de seguridad privada.

El objetivo principal es aplicar componentes como **FlatList** y **TextInput**, junto con optimizaciones de rendimiento usando **useMemo** y **useCallback**, además de mantener un diseño consistente mediante un sistema de **theming**.

---

##  Dominio del Proyecto

**Empresa de Seguridad Privada**

Se trabajó con la entidad principal:

*  **Guard (Vigilante)**

### Campos utilizados:

* `name`: Nombre del vigilante
* `zone`: Zona asignada (Centro, Norte, Sur…)
* `shift`: Turno (Diurno / Nocturno)
* `status`: Estado (Activo / Inactivo)

---

##  Funcionalidades Implementadas

*  Lista de vigilantes con **FlatList**
*  Búsqueda en tiempo real por nombre
*  Filtrado optimizado con `useMemo`
*  Renderizado optimizado con `useCallback`
*  Componente reutilizable `ItemCard`
*  Estado vacío personalizado cuando no hay resultados
*  Manejo del teclado con `KeyboardAvoidingView`
*  Uso de constantes de estilo (`COLORS`, `SPACING`, `TYPOGRAPHY`)

---

##  Estructura del Proyecto

```
src/
├── types/         → Definición de interfaces
├── data/          → Datos mock (10+ vigilantes)
├── components/    → Componente ItemCard
├── screens/       → HomeScreen (lógica principal)
└── theme/         → Estilos globales
```

---

##  Vista de la Aplicación

Pantalla principal:

* Campo de búsqueda en la parte superior
* Lista de vigilantes con:

  * Nombre
  * Zona
  * Turno
  * Estado (badge)
* Mensaje cuando no hay resultados de búsqueda

---

##  Decisiones de Diseño

* Se utilizó un diseño limpio y minimalista para facilitar la lectura
* Los estados de los vigilantes se representan mediante un **badge visual**
* Se aplicó un sistema de diseño centralizado para mantener consistencia
* Se priorizó la experiencia de usuario evitando que el teclado tape el contenido

---

##  Cómo ejecutar el proyecto

```bash
cd starter
pnpm install
pnpm start
```

Luego abrir en:

*  Emulador Android
*  Simulador iOS
*  Expo Go

---

## Cumplimiento de Requisitos

✔ FlatList con keyExtractor por ID
✔ Búsqueda funcional con TextInput
✔ useMemo para filtrado
✔ useCallback para renderizado
✔ Componente con 3+ campos
✔ Estado vacío personalizado
✔ KeyboardAvoidingView implementado
✔ Uso de constantes de tema
✔ TypeScript sin uso de `any`

---

##  Conclusión

Este proyecto permitió aplicar conceptos clave de desarrollo móvil con React Native, enfocándose en rendimiento, organización del código y experiencia de usuario.

---

##  Autor

Vannesa Quiroga
