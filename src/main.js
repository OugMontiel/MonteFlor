import "./assets/style.css";

import {createApp} from "vue";
import App from "./App.vue";
import router from "./router";
import PrimeVue from "primevue/config";
import MonyMontyPreset from "@/theme/monyMontyPreset.js";
import "primeicons/primeicons.css";

// Componentes primevue
import Button from "primevue/button";
import Divider from "primevue/divider";
import Card from "primevue/card";

const app = createApp(App);

app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: MonyMontyPreset,
    options: {
      darkModeSelector: ".app-dark",
    },
  },
});

// Registrar Componentes primevue
app.component("Button", Button);
app.component("Divider", Divider);
app.component("Card", Card);

app.mount("#app");
