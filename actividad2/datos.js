// 1. Array de 8 objetos con 4 propiedades cada uno:
// id, nombre, categoria, precio, disponible
const catalogoOrganizacion = [
  { id: 1, nombre: "Plan Inicial", categoria: "membresia", precio: 25, disponible: true },
  { id: 2, nombre: "Taller JavaScript", categoria: "curso", precio: 45, disponible: true },
  { id: 3, nombre: "Asesoría Técnica", categoria: "servicio", precio: 60, disponible: false },
  { id: 4, nombre: "Kit de Bienvenida", categoria: "producto", precio: 30, disponible: true },
  { id: 5, nombre: "Curso Git y GitHub", categoria: "curso", precio: 35, disponible: true },
  { id: 6, nombre: "Auditoría Básica", categoria: "servicio", precio: 80, disponible: true },
  { id: 7, nombre: "Plan Avanzado", categoria: "membresia", precio: 50, disponible: false },
  { id: 8, nombre: "Guía Impresa", categoria: "producto", precio: 20, disponible: true }
];

// 2. filter: obtener un subconjunto (ej. ítems disponibles)
const itemsDisponibles = catalogoOrganizacion.filter((item) => item.disponible === true);

// 3. map: transformar los datos (ej. resumen con precio final con 10% de recargo/impuesto)
const resumenItems = catalogoOrganizacion.map((item) => ({
  nombre: item.nombre,
  categoria: item.categoria,
  precioFinal: Number((item.precio * 1.1).toFixed(2))
}));

// 4. reduce: calcular un total (y promedio)
const sumaPrecios = catalogoOrganizacion.reduce((acumulador, item) => acumulador + item.precio, 0);
const promedioPrecios = Number((sumaPrecios / catalogoOrganizacion.length).toFixed(2));

// 5. Persistencia en localStorage con JSON.stringify y lectura con JSON.parse
const CLAVE_STORAGE = "a2_catalogo_organizacion";

if (typeof localStorage !== "undefined") {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(catalogoOrganizacion));

  const textoRecuperado = localStorage.getItem(CLAVE_STORAGE);
  const datosRecuperados = textoRecuperado ? JSON.parse(textoRecuperado) : [];

  console.log("Recuperados desde localStorage:", datosRecuperados.length, "registros");
} else {
  // Simulación si se ejecuta directamente en Node.js sin navegador
  const jsonString = JSON.stringify(catalogoOrganizacion);
  const datosRecuperados = JSON.parse(jsonString);
  console.log("Simulación JSON.parse:", datosRecuperados.length, "registros");
}

console.log("Disponibles (filter):", itemsDisponibles);
console.log("Resumen transformado (map):", resumenItems);
console.log("Suma total (reduce):", sumaPrecios, "| Promedio:", promedioPrecios);