import { defineStore } from "pinia";
import { v4 as uuidv4 } from "uuid";

export const useOrganizationsStore = defineStore("organizations", {
  state: () => ({
    organizations: [
      {
        id: uuidv4(),
        name: 'ООО "Смешарики"',
        director: "Копат Копатыч Копатов",
        phone: "+79991234567",
      },
      {
        id: uuidv4(),
        name: 'ООО "Беседа"',
        director: "Альфредо Джеймс Пачино",
        phone: "+79991234567",
      },
    ],
  }),
  getters: {
    getOrganizations: (state) => state.organizations,

    getOrganizationsById: (state) => {
      return (id) => state.organizations.find((org) => org.id === id);
    },
  },
  actions: {
    addOrganization(organization) {
      this.organizations.push({ id: uuidv4(), ...organization });
    },
    deleteOrganization(id) {
      this.organizations = this.organizations.filter((org) => org.id !== id);
    },
  },
});
