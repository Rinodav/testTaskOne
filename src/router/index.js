import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "../layouts/DefaultLayout.vue";
import DirectoryView from "../pages/DirectoryView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "default",
      component: DefaultLayout,
      children: [
        {
          path: "",
          name: "directory",
          component: DirectoryView,
        },
      ],
    },
  ],
});

export default router;
