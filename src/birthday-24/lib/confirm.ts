// Evento de confirmación del RSVP. Rsvp.astro lo despacha con las coordenadas de viewport
// (px) del botón Confirmar (origen) y de la tarjeta de confirmación "Estás en la lista" (destino).
// Sea.astro lanza el enjambre de partículas de origen a destino; Rsvp.astro hace el flash de la tarjeta.

export const CONFIRM_EVENT = "birthday24:confirmed";

export interface ConfirmRoute {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

// Cuándo llega la mayor parte del enjambre (ver SWARM_* en Sea.astro): flash de la tarjeta de confirmación
export const CONFIRM_FLASH_DELAY_MS = 1050;
