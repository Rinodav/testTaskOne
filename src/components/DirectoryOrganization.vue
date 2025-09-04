<template>
  <div class="directory-organization">
    <div class="directory-organization__header">
      <div class="search-input">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Найти по ФИО..."
        />
      </div>
      <button @click="isModalOpen = true" class="add-button">Добавить</button>
    </div>
    <div class="directory-organization__content">
      <TableOrganization
        :organizations="paginatedOrganizations"
        @delete-organization="handleDelete"
        :sort-key="sortKey"
        :sort-direction="sortDirection"
        @sort-by="handleSort"
      />
      <div class="pagination">
        <button @click="currentPage--" :disabled="currentPage === 1"><=</button>
        <span>Страница {{ currentPage }} из {{ totalPages }}</span>
        <button @click="currentPage++" :disabled="currentPage === totalPages">
          =>
        </button>
      </div>
    </div>
  </div>
  <AddOrganizationModal
    :isOpen="isModalOpen"
    @close="isModalOpen = false"
    @add-organization="handleAddOrganization"
  />
</template>

<script setup>
import AddOrganizationModal from "./tableDirectory/addOrganizationModal.vue";
import TableOrganization from "./tableDirectory/TableOrganization.vue";
import { useOrganizationsStore } from "@/stores/organizations";
import { computed, ref } from "vue";

const organizationsStore = useOrganizationsStore();
const organizationsList = computed(() => organizationsStore.organizations);

const searchQuery = ref("");
const sortKey = ref("");
const sortDirection = ref("asc");

const currentPage = ref(1);
const pageSize = ref(5);

const handleDelete = (id) => {
  organizationsStore.deleteOrganization(id);
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value || 1;
  }
};
const isModalOpen = ref(false);

const handleAddOrganization = async (newOrg) => {
  try {
    await organizationsStore.addOrganization(newOrg);
  } catch (error) {
    console.error("Error adding organization:", error);
  }
};

const filteredAndSortedOrganizations = computed(() => {
  let temp = [...organizationsStore.organizations];

  if (searchQuery.value) {
    temp = temp.filter((org) =>
      org.director.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  if (sortKey.value) {
    temp.sort((a, b) => {
      const aVal = a[sortKey.value].toLowerCase();
      const bVal = b[sortKey.value].toLowerCase();
      if (aVal < bVal) return sortDirection.value === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection.value === "asc" ? 1 : -1;
      return 0;
    });
  }

  return temp;
});

const paginatedOrganizations = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredAndSortedOrganizations.value.slice(
    start,
    start + pageSize.value
  );
});

const totalPages = computed(() => {
  return Math.ceil(
    filteredAndSortedOrganizations.value.length / pageSize.value
  );
});

const handleSort = (key) => {
  if (sortKey.value === key) {
    sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
  } else {
    sortKey.value = key;
    sortDirection.value = "asc";
  }
};
</script>

<style lang="scss" scoped>
.directory-organization {
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .search-input {
      input {
        padding: 10px 10px;
      }
    }
    .add-button {
      padding: 10px 10px;
    }
  }
  &__content {
    margin-top: 16px;
  }
}
</style>
