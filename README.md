# Aplicación de Notas Personales

**Estudiante:** Raysa Abreu Dominguez y Vanessa Almanzar Peña
**Matrícula:** 2023-0003 y 2023-0327 
**Materia:** Laboratorio de Programación III  
**Profesor:** Emilio Peña López  
**Fecha:** 9 de febrero de 2026

---

## Descripción

Aplicación web desarrollada con React y TypeScript que permite gestionar notas personales. Los usuarios pueden agregar, visualizar y eliminar notas de forma intuitiva con una interfaz moderna y responsiva.

---

## Tecnologías Utilizadas

- React 18
- TypeScript
- Vite
- CSS3

---

## Características Implementadas

- Agregar notas mediante campo de texto (textarea)
- Validación de campo vacío antes de agregar
- Eliminar notas individualmente con botón específico
- Contador de notas en tiempo real
- Notas mostradas en orden de inserción
- Diseño presentable con separación visual clara
- Interfaz responsive para diferentes dispositivos

---

## Estructura del Proyecto
```
PERSONALNOTES-MAIN/
├── public/
│   ├── note_logo.png
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── react.svg
│   ├── components/
│   │   ├── ListaNotas.tsx
│   │   ├── Nota.tsx
│   │   └── NotasApp.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Instalación y Ejecución

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos para ejecutar el proyecto

**1. Descomprimir el archivo** en una carpeta de tu preferencia

**2. Abrir la terminal** en la carpeta del proyecto

**3. Instalar las dependencias:**
```bash
npm install
```

**4. Ejecutar el servidor de desarrollo:**
```bash
npm run dev
```

**5. Abrir el navegador** en la URL mostrada en la terminal (generalmente http://localhost:5173)

---

## Uso de la Aplicación

1. Escribir una nota en el campo de texto
2. Presionar el botón "Agregar Nota" o usar Ctrl+Enter
3. La nota aparecerá en la lista inferior
4. Para eliminar una nota, hacer clic en el botón "Borrar" al lado de ella
5. El contador en la parte superior muestra la cantidad de notas actuales

---

## Componentes Desarrollados

### NotasApp.tsx
Componente principal que contiene el estado de las notas, la lógica para agregar y eliminar notas con validación, y la interfaz de usuario completa.

### ListaNotas.tsx
Componente que recibe el array de notas como prop y las renderiza usando el método map.

### Nota.tsx
Componente que representa cada nota individual con su contenido y botón de eliminación.

---

## Requisitos Cumplidos

### Requisitos Funcionales (8 puntos)

- (2 pts) Interfaz clara con campo de entrada, botón agregar y lista de notas
- (2 pts) Botón eliminar al lado de cada nota
- (1 pt) Notas mostradas en orden de inserción
- (2 pts) Validación de campo vacío
- (1 pt) Diseño presentable con CSS

### Requisitos Técnicos (2 puntos)

- (1 pt) Proyecto dividido en tres componentes
- (1 pt) Uso correcto de useState, props tipadas con TypeScript y keys en map

---

## Notas Técnicas

El proyecto utiliza Vite como herramienta de compilación para desarrollo rápido. TypeScript proporciona tipado estático para mayor seguridad en el código. Los componentes están modularizados siguiendo las mejores prácticas de React. El diseño es responsive y se adapta a diferentes tamaños de pantalla.

---

**Primer Parcial - Programación III**  
**Laboratorio - Emilio Peña López**