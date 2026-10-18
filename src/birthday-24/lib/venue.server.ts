// SERVER-ONLY: solo lo importa src/pages/api/birthday-24/rsvp.json.ts.
// Nunca importar desde .astro, componentes ni content.ts: la ubicación no puede llegar al HTML/JS estático.
export const venue = {
  zone: "Barrio Alto Senac",
  reference: "Parada de la banderita azul",
  mapsUrl: "https://maps.app.goo.gl/ZqiDW9G24D8NezQb7",
};
