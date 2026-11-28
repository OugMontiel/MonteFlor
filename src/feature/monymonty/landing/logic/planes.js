import {RUTAS_APP, TEXTOS_PRECIO} from "../landingConstants.js";

function precioGratis() {
  return {precio: "$ 0", periodo: TEXTOS_PRECIO.gratis, nota: ""};
}

// Precio, sufijo y nota de un plan según el periodo elegido.
export function precioDePlan(plan, periodo) {
  if (plan.id === "free") return precioGratis();
  if (periodo === "anual") {
    return {
      precio: plan.anual,
      periodo: TEXTOS_PRECIO.anio,
      nota: `${TEXTOS_PRECIO.equivale} ${plan.equivalente} ${TEXTOS_PRECIO.alMes}`,
    };
  }
  return {
    precio: plan.mensual,
    periodo: TEXTOS_PRECIO.mes,
    nota: `${TEXTOS_PRECIO.oAnual} ${plan.anual} ${TEXTOS_PRECIO.alAnio}`,
  };
}

export function urlRegistro(planId) {
  const parametros = new URLSearchParams({plan: planId});
  return `${RUTAS_APP.registro}?${parametros.toString()}`;
}
