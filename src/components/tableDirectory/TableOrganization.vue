<template>
  <div class="table-organization">
    <div class="table-organization__content">
      <table>
        <thead>
          <tr>
            <th
              @click="sortBy('name')"
              :class="{ sortable: true, sorted: sortKey === 'name' }"
            >
              Название
              <span v-if="sortKey === 'name'">
                <span v-if="sortDirection === 'asc'">▲</span>
                <span v-else>▼</span>
              </span>
            </th>

            <th
              @click="sortBy('director')"
              :class="{ sortable: true, sorted: sortKey === 'director' }"
            >
              ФИО директора
              <span v-if="sortKey === 'director'">
                <span v-if="sortDirection === 'asc'">▲</span>
                <span v-else>▼</span>
              </span>
            </th>
            <th>Номер телефона</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="organizations.length === 0">
            <td colspan="4" class="organizations-table__empty">
              Нет организаций.
            </td>
          </tr>
          <tr v-for="organization in organizations" :key="organization.id">
            <td>{{ organization.name }}</td>
            <td>{{ organization.director }}</td>
            <td>{{ organization.phone }}</td>
            <td>
              <button @click="deleteOrganization(organization.id)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  organizations: {
    type: Array,
    required: true,
  },
  sortKey: {
    type: String,
    default: "",
  },
  sortDirection: {
    type: String,
    default: "asc",
  },
});

const emit = defineEmits(["delete-organization", "sort-by"]);

const deleteOrganization = (id) => {
  emit("delete-organization", id);
};

const sortBy = (key) => {
  emit("sort-by", key);
};
</script>

<style lang="scss" scoped>
.table-organization {
  &__empty-cell {
    text-align: center;
    font-style: italic;
    color: #888;
  }
  &__content {
    overflow-x: auto;
    table {
      width: 100%;
      border-collapse: collapse;
      th,
      td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
      }

      th {
        font-weight: bold;
        background-color: #3c3b3b;
        cursor: pointer;
      }
    }
  }
  width: 100%;
}
</style>
