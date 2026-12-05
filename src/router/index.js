import {createRouter, createWebHistory} from "vue-router";

// Rutas Principales
import HomeMonteFlor from "@/feature/monteflor/home/HomeMonteFlor.vue";
import LandingMonyMonty from "@/feature/monymonty/landing/LandingMonyMonty.vue";
import {MOSTRAR_DOCS} from "@/feature/monymonty/landing/landingConstants.js";

// Documentación técnica: solo existe cuando MOSTRAR_DOCS es true (desarrollo).
// Las vistas se cargan con import() para que no entren al bundle de producción.
const rutasDocumentacion = MOSTRAR_DOCS
  ? [
      {
        path: "/documentacion",
        name: "documentacion",
        component: () => import("@/views/paginaDocumentacion/documentation.vue"),
        children: [
          {
            path: "MonyMonty",
            name: "monyMonty",
            component: () => import("@/views/paginaDocumentacion/MonyMonty/principal.vue"),
            children: [
              {
                path: "",
                name: "monyMontyHome",
                component: () => import("@/views/paginaDocumentacion/MonyMonty/api/api.vue"),
              },
              {
                path: "ApiUser",
                name: "monyMontyApiUser",
                component: () => import("@/views/paginaDocumentacion/MonyMonty/api/apiUser.vue"),
              },
              {
                path: "ApiAuth",
                name: "monyMontyApiAuth",
                component: () => import("@/views/paginaDocumentacion/MonyMonty/api/apiAuth.vue"),
              },
            ],
          },
        ],
      },
    ]
  : // En producción cualquier /documentacion vuelve al landing de MonyMonty.
    [{path: "/documentacion/:resto(.*)*", redirect: "/MonyMonty"}];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Página principal de MonteFlor (trae su propio header y footer)
    {
      path: "/",
      name: "home",
      component: HomeMonteFlor,
    },

    // Landing pública de MonyMonty (trae su propio header y footer)
    {
      path: "/MonyMonty",
      name: "MonyMonty",
      component: LandingMonyMonty,
    },

    ...rutasDocumentacion,
  ],
});

export default router;
