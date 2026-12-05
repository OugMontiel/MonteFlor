import {EFECTOS, TIEMPOS} from "../landingConstants.js";

export const DIGITOS = Array.from({length: 10}, (_, digito) => digito);

const ES_DIGITO = /^\d$/;

// Split text: agrupa letras por palabra con un retraso escalonado.
export function dividirEnLetras(texto) {
  let indice = 0;
  return texto.split(" ").map((palabra, posicion) => ({
    clave: `${posicion}-${palabra}`,
    letras: Array.from(palabra).map((letra) => {
      indice += 1;
      return {letra, retraso: `${indice * TIEMPOS.pasoLetra}ms`};
    }),
  }));
}

// Odómetro: cada dígito se vuelve un rodillo; el resto queda fijo.
export function dividirValor(valor) {
  const lista = Array.from(valor);
  return lista.map((caracter, posicion) => {
    const esDigito = ES_DIGITO.test(caracter);
    return {
      clave: `${posicion}-${caracter}`,
      caracter,
      esDigito,
      destino: esDigito ? Number(caracter) : 0,
      retraso: `${(lista.length - posicion) * TIEMPOS.pasoDigito}ms`,
    };
  });
}

// Fly to cart: arco entre el botón de origen y el destino del header.
export function trayectoriaVuelo({desde, hasta}) {
  const medioX = (desde.x + hasta.x) / 2;
  const medioY = Math.min(desde.y, hasta.y) - EFECTOS.alturaArco;
  return [
    {
      transform: `translate(${desde.x}px, ${desde.y}px) translate(-50%, -50%) scale(1)`,
      opacity: 1,
    },
    {
      transform: `translate(${medioX}px, ${medioY}px) translate(-50%, -50%) scale(1.15)`,
      opacity: 1,
      offset: 0.45,
    },
    {
      transform: `translate(${hasta.x}px, ${hasta.y}px) translate(-50%, -50%) scale(0.3)`,
      opacity: 0.2,
    },
  ];
}
