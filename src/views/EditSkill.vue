<template>
  <div class="edit-wrapper" :class="{ dark: isDarkMode }">
    <!-- HEADER -->
    <Header
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @font-small="emitFontSmall"
      @font-medium="emitFontMedium"
      @font-large="emitFontLarge"
      @toggle-lang="emitToggleLang"
      @toggle-dark="emitToggleDark"
    />

    <h1 class="title">編輯技能樹 / Edit Skills</h1>

    <!-- ===== SKILL INTRO ===== -->
    <div class="title2">
      <div class="title-box">技能樹敘述<br />Skill Intro</div>
    </div>

    <div class="grid-2">
      <div>
        <textarea v-model="skillCN.intro"></textarea>
      </div>

      <div>
        <textarea v-model="skillEN.intro"></textarea>
      </div>
    </div>

    <!-- ===== SKILL ITEMS ===== -->
    <h2 class="sub">技能項目 / Skill Items</h2>

    <ul ref="skillList" class="pair-list">
      <li
        v-for="(cnItem, index) in skillCN.items"
        :key="cnItem.id"
        class="pair-item"
        :data-id="cnItem.id"
      >
        <!-- 拖曳手把 -->
        <div class="drag-handle">☰</div>

        <div class="pair-grid">
          <!-- Chinese -->
          <div class="column">
            <input
              v-model="skillCN.items[index].title"
              placeholder="技能名稱 (中文)"
            />
            <textarea
              v-model="skillCN.items[index].desc"
              placeholder="技能敘述 (中文)"
            ></textarea>
          </div>

          <!-- English -->
          <div class="column">
            <input
              v-model="skillEN.items[index].title"
              placeholder="Skill Title (EN)"
            />
            <textarea
              v-model="skillEN.items[index].desc"
              placeholder="Skill Description (EN)"
            ></textarea>
          </div>
        </div>

        <button class="del" @click="deleteSkill(index)">✕</button>
      </li>
    </ul>

    <button class="add-btn" @click="addSkill">＋ 新增技能項目</button>

    <!-- ===== BUTTONS ===== -->
    <div class="btn-row">
      <button class="cancel" @click="$router.push('/skills')">
        取消 / Cancel
      </button>
      <button class="save" @click="saveChanges">儲存 / Save</button>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import Sortable from 'sortablejs';
import { useSkillStore } from '../stores/skillStore';

export default {
  components: { Header },
  props: ['currentLang', 'isDarkMode'],

  setup() {
    const store = useSkillStore();
    return { store };
  },

  data() {
    return {
      skillCN: JSON.parse(JSON.stringify(this.store.skillCN)),
      skillEN: JSON.parse(JSON.stringify(this.store.skillEN)),
    };
  },

  mounted() {
    // 1️⃣ 確保 CN/EN 都有 id
    this.skillCN.items.forEach((item, i) => {
      if (!item.id) item.id = `id_${Date.now()}_${i}`;
    });

    this.skillEN.items.forEach((item, i) => {
      if (!item.id) item.id = this.skillCN.items[i].id;
    });

    // 2️⃣ 啟動 Sortable
    this.mainSortable = Sortable.create(this.$refs.skillList, {
      animation: 150,
      handle: '.drag-handle',
      onEnd: this.syncMove,
    });
  },

  methods: {
    /* =============================
     拖曳同步（依 id 重建排序）
     ============================= */
    syncMove() {
      const newOrderIds = [...this.$refs.skillList.children].map(
        (li) => li.dataset.id
      );

      this.skillCN.items = newOrderIds.map((id) =>
        this.skillCN.items.find((item) => item.id === id)
      );

      this.skillEN.items = newOrderIds.map((id) =>
        this.skillEN.items.find((item) => item.id === id)
      );
    },

    /* 新增技能 */
    addSkill() {
      const id = Date.now().toString(); // 字串才安全

      this.skillCN.items.push({ id, title: '', desc: '' });
      this.skillEN.items.push({ id, title: '', desc: '' });
    },

    /* 刪除技能 */
    deleteSkill(i) {
      this.skillCN.items.splice(i, 1);
      this.skillEN.items.splice(i, 1);
    },

    /* 儲存 */
    saveChanges() {
      this.store.updateSkillCN(this.skillCN);
      this.store.updateSkillEN(this.skillEN);
      this.$router.push('/skills');
    },

    /* Header Emits */
    emitFontSmall() {
      this.$emit('updateFontSize', 14);
    },
    emitFontMedium() {
      this.$emit('updateFontSize', 16);
    },
    emitFontLarge() {
      this.$emit('updateFontSize', 18);
    },
    emitToggleLang() {
      this.$emit('updateLang', this.currentLang === 'zh' ? 'en' : 'zh');
    },
    emitToggleDark() {
      this.$emit('updateDarkMode', !this.isDarkMode);
    },
  },
};
</script>

<style scoped>
.edit-wrapper {
  max-width: 1200px;
  margin: 20px auto;
  padding: 16px;
}
.edit-wrapper.dark {
  background: #1a1a1a;
  color: white;
}

.title {
  text-align: center;
  margin: 20px 0;
  font-size: 1.8em;
  font-weight: bold;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

/* === Skill Pair List === */
.pair-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.pair-item {
  background: #f0f0f0;
  padding: 14px;
  margin-bottom: 12px;
  border-radius: 10px;
  position: relative;
}
.edit-wrapper.dark .pair-item {
  background: #333;
}

/* 拖曳手把 */
.drag-handle {
  cursor: grab;
  font-size: 20px;
  margin-bottom: 10px;
  color: #777;
}
.drag-handle:active {
  cursor: grabbing;
}

/* 每組兩欄 */
.pair-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

input,
textarea {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background: white;
  font-size: 1em;
}
textarea {
  min-height: 90px;
  resize: vertical;
}
.edit-wrapper.dark input,
.edit-wrapper.dark textarea {
  background: #2a2a2a;
  border: 1px solid #555;
  color: white;
}

/* 刪除按鈕 */
.del {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  color: #d9534f;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

/* 新增 */
.add-btn {
  width: 100%;
  padding: 14px;
  background: #ff6a00;
  color: white;
  border-radius: 8px;
  border: none;
  margin-bottom: 25px;
  cursor: pointer;
  font-size: 1em;
}

/* Save/Cancel */
.btn-row {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}
.cancel,
.save {
  padding: 12px 28px;
  font-size: 1.1em;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 8px;
}
.cancel {
  background: gray;
}
.save {
  background: #ff6a00;
}

@media (max-width: 768px) {
  .pair-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
