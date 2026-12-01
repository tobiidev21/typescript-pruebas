export const sum = (a: number, b: number): number => a + b 

// Typecheck solo falla cuando aquí, cuando ejecuto la función con un parámetro inválido o si guardo el resultado en una variable inválida
const num: number = sum(1, 2)