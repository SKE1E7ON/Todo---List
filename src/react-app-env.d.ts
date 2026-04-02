// src/react-app-env.d.ts
/// <reference types="react-scripts" />

// Добавьте это объявление для SVG-компонентов
declare module '*.svg?react' {
  const content: React.FC<React.SVGProps<SVGSVGElement>>;
  export default content;
}