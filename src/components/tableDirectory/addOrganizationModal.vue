<template>
  <div
    class="add-organization-modal-overlay"
    v-if="isOpen"
    @click.self="closeModal"
  >
    <div class="add-organization-modal">
      <div class="add-organization-modal__header">
        <h2>Добавить организацию</h2>
        <button
          class="add-organization-modal__close-button"
          @click="closeModal"
        >
          X
        </button>
      </div>

      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="name">Название</label>
          <input type="text" id="name" v-model="form.name" required />
        </div>
        <div class="form-group">
          <label for="director">ФИО директора</label>
          <input type="text" id="director" v-model="form.director" required />
        </div>
        <div class="form-group">
          <label for="phone">Номер телефона</label>
          <input type="tel" id="phone" v-model="form.phone" required />
        </div>

        <div class="form-actions">
          <button type="button" class="add-button" @click="closeModal">
            Отмена
          </button>
          <button type="submit" :disabled="!isFormValid" class="add-button">
            Ок
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from "vue";
import { useOrganizationsStore } from "@/stores/organizations";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(["close", "add-organization"]);

const organizationsStore = useOrganizationsStore();

const form = ref({
  name: "",
  director: "",
  phone: "",
});

const isFormValid = computed(() => {
  return (
    form.value.name.trim() !== "" &&
    form.value.director.trim() !== "" &&
    form.value.phone.trim() !== ""
  );
});

const submitForm = () => {
  if (isFormValid.value) {
    emit("add-organization", { ...form.value });
    resetForm();
    closeModal();
  }
};

const closeModal = () => {
  emit("close");
};

const resetForm = () => {
  form.value = {
    name: "",
    director: "",
    phone: "",
  };
};
</script>

<style lang="scss" scoped>
.add-organization-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
}

.add-organization-modal {
  background: black;
  border: 2px solid #fdfdfd;
  padding: 24px;
  border-radius: 8px;
  width: 100%;
  max-width: 400px;
  &__header {
    margin-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  &__close-button {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: white;
  }

  .form-group {
    margin-bottom: 16px;
    label {
      display: block;
      margin-bottom: 4px;
      font-weight: bold;
    }

    input {
      width: 100%;
      padding: 8px;
      box-sizing: border-box;
    }
  }
  .form-actions {
    display: flex;
    justify-content: space-around;
    margin-top: 24px;
  }
  .add-button {
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
  }
}
</style>
