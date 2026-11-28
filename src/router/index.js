import {createRouter, createWebHistory} from "vue-router";

// Rutas Principales
import HomeMonteFlor from "@/feature/monteflor/home/HomeMonteFlor.vue";
import LandingMonyMonty from "@/feature/monymonty/landing/LandingMonyMonty.vue";

import Document from "@/views/paginaDocumentacion/documentation.vue";
// Rutas hijas de Documentacion
import MonyMonty from "@/views/paginaDocumentacion/MonyMonty/principal.vue";
import MonteFlor from "@/views/paginaDocumentacion/MonteFlor/principal.vue";

// Rutas hijas de MonyMonty
import MonyMontyApi from "@/views/paginaDocumentacion/MonyMonty/api/api.vue";
import MonyMontyApiUser from "@/views/paginaDocumentacion/MonyMonty/api/apiUser.vue";
import MonyMontyApiAuth from "@/views/paginaDocumentacion/MonyMonty/api/apiAuth.vue";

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

    // Vista estática de la documentación
    {
      path: "/documentacion",
      name: "documentacion",
      component: Document,
      children: [
        {
          path: "MonyMonty",
          name: "monyMonty",
          component: MonyMonty,
          children: [
            {
              path: "",
              name: "monyMontyHome",
              component: MonyMontyApi,
            },
            {
              path: "ApiUser",
              name: "monyMontyApiUser",
              component: MonyMontyApiUser,
            },
            {
              path: "ApiAuth",
              name: "monyMontyApiAuth",
              component: MonyMontyApiAuth,
            },
          ],
        },
        {
          path: "MonteFlor",
          name: "monteFlor",
          component: MonteFlor,
        },
      ],
    },
  ],
});

export default router;
