import {RUTAS_APP} from "../landingConstants.js";

export function urlRegistro(planId) {
  const parametros = new URLSearchParams({plan: planId});
  return `${RUTAS_APP.registro}?${parametros.toString()}`;
}
