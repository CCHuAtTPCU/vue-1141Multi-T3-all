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

    <h1 class="title">編輯自傳 / Edit Biography</h1>

    <!-- ===== NAME ===== -->
    <div class="title2">
      <div class="title-box">姓名<br />Name</div>
    </div>

    <div class="grid-2">
      <div><input v-model="bioCN.name" /></div>
      <div><input v-model="bioEN.name" /></div>
    </div>

    <!-- ===== ROLE ===== -->
    <div class="title2">
      <div class="title-box">職稱<br />Role</div>
    </div>

    <div class="grid-2">
      <div><input v-model="bioCN.role" /></div>
      <div><input v-model="bioEN.role" /></div>
    </div>

    <!-- ===== PARAGRAPHS ===== -->
    <h2 class="sub">段落 / Paragraphs</h2>

    <ul ref="paraList" class="pair-list">
      <li
        v-for="(p, index) in bioCN.paragraphs"
        :key="p.id"
        class="pair-item"
        :data-id="p.id"
      >
        <div class="drag-handle">☰</div>

        <div class="pair-grid">
          <div class="column">
            <textarea v-model="bioCN.paragraphs[index].text"></textarea>
          </div>

          <div class="column">
            <textarea v-model="bioEN.paragraphs[index].text"></textarea>
          </div>
        </div>

        <button class="del" @click="deleteParagraph(index)">✕</button>
      </li>
    </ul>

    <button class="add-btn" @click="addParagraph">＋ 新增段落</button>

    <!-- ===== TAGS ===== -->
    <h2 class="sub">標籤 / Tags</h2>

    <ul ref="tagList" class="pair-list">
      <li
        v-for="(t, index) in bioCN.tags"
        :key="t.id"
        class="pair-item"
        :data-id="t.id"
      >
        <div class="drag-handle">☰</div>

        <div class="pair-grid">
          <div class="column">
            <input v-model="bioCN.tags[index].text" />
          </div>

          <div class="column">
            <input v-model="bioEN.tags[index].text" />
          </div>
        </div>

        <button class="del" @click="deleteTag(index)">✕</button>
      </li>
    </ul>

    <button class="add-btn" @click="addTag">＋ 新增標籤</button>

    <!-- ===== BUTTONS ===== -->
    <div class="btn-row">
      <button class="cancel" @click="$router.push('/bio')">
        取消 / Cancel
      </button>
      <button class="save" @click="saveChanges">儲存 / Save</button>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import Sortable from 'sortablejs';
import { useBioStore } from '../stores/bioStore';

export default {
  components: { Header },
  props: ['currentLang', 'isDarkMode'],

  setup() {
    const store = useBioStore();
    return { store };
  },

  data() {
    return {
      bioCN: JSON.parse(JSON.stringify(this.store.bioCN)),
      bioEN: JSON.parse(JSON.stringify(this.store.bioEN)),
    };
  },

  mounted() {
    /* 1️⃣ 初始化補上缺失 id（舊資料沒有 id 時） */
    this.bioCN.paragraphs.forEach((p, i) => {
      if (!p.id) p.id = `p_${Date.now()}_${i}`;
    });
    this.bioEN.paragraphs.forEach((p, i) => {
      if (!p.id) p.id = this.bioCN.paragraphs[i].id;
    });

    this.bioCN.tags.forEach((t, i) => {
      if (!t.id) t.id = `t_${Date.now()}_${i}`;
    });
    this.bioEN.tags.forEach((t, i) => {
      if (!t.id) t.id = this.bioCN.tags[i].id;
    });

    /* 2️⃣ Paragraph Sorting */
    this.paraSortable = Sortable.create(this.$refs.paraList, {
      animation: 150,
      handle: '.drag-handle',
      onEnd: this.syncParagraphs,
    });

    /* 3️⃣ Tag Sorting */
    this.tagSortable = Sortable.create(this.$refs.tagList, {
      animation: 150,
      handle: '.drag-handle',
      onEnd: this.syncTags,
    });
  },

  methods: {
    /* === 同步段落 === */
    syncParagraphs() {
      const order = [...this.$refs.paraList.children].map(
        (li) => li.dataset.id
      );

      this.bioCN.paragraphs = order.map((id) =>
        this.bioCN.paragraphs.find((p) => p.id === id)
      );
      this.bioEN.paragraphs = order.map((id) =>
        this.bioEN.paragraphs.find((p) => p.id === id)
      );
    },

    /* === 同步標籤 === */
    syncTags() {
      const order = [...this.$refs.tagList.children].map((li) => li.dataset.id);

      this.bioCN.tags = order.map((id) =>
        this.bioCN.tags.find((t) => t.id === id)
      );
      this.bioEN.tags = order.map((id) =>
        this.bioEN.tags.find((t) => t.id === id)
      );
    },

    /* === 新增段落 === */
    addParagraph() {
      const id = `p_${Date.now()}`;
      this.bioCN.paragraphs.push({ id, text: '' });
      this.bioEN.paragraphs.push({ id, text: '' });
    },

    /* === 刪除段落 === */
    deleteParagraph(i) {
      this.bioCN.paragraphs.splice(i, 1);
      this.bioEN.paragraphs.splice(i, 1);
    },

    /* === 新增標籤 === */
    addTag() {
      const id = `t_${Date.now()}`;
      this.bioCN.tags.push({ id, text: '' });
      this.bioEN.tags.push({ id, text: '' });
    },

    /* === 刪除標籤 === */
    deleteTag(i) {
      this.bioCN.tags.splice(i, 1);
      this.bioEN.tags.splice(i, 1);
    },

    /* === 儲存 === */
    saveChanges() {
      this.store.updateBioCN(this.bioCN);
      this.store.updateBioEN(this.bioEN);
      this.$router.push('/bio');
    },

    /* Header emits */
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
/* 保持你的 CSS 完整一致 */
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
.title2 {
  text-align: center;
  margin: 20px 0;
  font-size: 1.2em;
  font-weight: bold;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr !important;
  gap: 20px;
  margin-bottom: 20px;
}

/* pair list */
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

/* drag handle */
.drag-handle {
  cursor: grab;
  font-size: 20px;
  margin-bottom: 10px;
  color: #777;
}
.drag-handle:active {
  cursor: grabbing;
}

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
  font-size: 1em;
  background: white;
}
textarea {
  min-height: 90px;
  resize: vertical;
}
.edit-wrapper.dark input,
.edit-wrapper.dark textarea {
  background: #333;
  border: 1px solid #555;
  color: white;
}

.del {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  color: #d9534f;
  border: none;
  cursor: pointer;
  font-size: 20px;
}

.add-btn {
  width: 100%;
  padding: 14px;
  margin-bottom: 25px;
  background: #ff6a00;
  color: white;
  border-radius: 8px;
  font-weight: bold;
}

.btn-row {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

.cancel,
.save {
  padding: 12px 28px;
  color: white;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
.cancel {
  background: gray;
}
.save {
  background: #ff6a00;
}
</style>
