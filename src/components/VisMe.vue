<template>
  <div
    class="visme-wrapper"
    :class="{ dark: isDarkMode }"
    :style="{ fontSize: currentFontSize + 'px' }"
  >
    <!-- ===== HEADER ===== -->
    <!-- Header -->
    <Header
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @font-small="$emit('updateFontSize', 14)"
      @font-medium="$emit('updateFontSize', 16)"
      @font-large="$emit('updateFontSize', 18)"
      @toggle-lang="$emit('updateLang', currentLang === 'zh' ? 'en' : 'zh')"
      @toggle-dark="$emit('updateDarkMode', !isDarkMode)"
    />

    <!-- ===== HERO SECTION ===== -->
    <section class="hero">
      <!-- Text Part -->
      <div class="hero-text">
        <p class="hello">{{ t.hello }}</p>
        <h1 class="name">{{ t.name }}</h1>
        <h3 class="title">
          <span class="highlight">{{ t.title }}</span>
        </h3>

        <p class="description">{{ t.description }}</p>

        <!-- 手機圖片 -->
        <div class="mobile-image-container mobile-only">
          <div class="image-wrapper">
            <img :src="profileImg" class="mobile-image" />

            <div class="skill-group mobile-only">
              <span class="skill-item item1 mobile-skill">{{ t.skill1 }}</span>
              <span class="skill-item item2 mobile-skill">{{ t.skill2 }}</span>
              <span class="skill-item item3 mobile-skill">{{ t.skill3 }}</span>
            </div>
          </div>
        </div>

        <div class="actions">
          <button class="about-btn" @click="goAbout">
            {{ t.aboutMe }}
          </button>
        </div>
      </div>

      <!-- Desktop Image -->
      <div class="hero-image desktop-only">
        <img :src="profileImg" />

        <div class="skill-group desktop-only">
          <span class="skill-item item1" :title="fullSkillName.skill1">
            {{ t.skill1 }}
          </span>

          <span class="skill-item item2" :title="fullSkillName.skill2">
            {{ t.skill2 }}
          </span>

          <span class="skill-item item3" :title="fullSkillName.skill3">
            {{ t.skill3 }}
          </span>
        </div>
      </div>
    </section>
  </div>
  <Footer
    :currentLang="currentLang"
    :currentFontSize="currentFontSize"
    :isDarkMode="isDarkMode"
  />

</template>

<script>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';


export default {
  name: 'VisMe',
  components: { Header,Footer },
  props: ['currentFontSize', 'currentLang', 'isDarkMode'],
  data() {
    return {
      profileImg:
        'https://drive.google.com/thumbnail?id=1b5DzQQYxTFkibu0k4Wnx1QSZ0L1Dfbff',

      langPack: {
        zh: {
          hello: '你好，我是',
          name: '胡臻騏',
          title: '台北城市科技大學資工系教授',
          description:
            '我熱愛資訊科技、藝術鑑賞與旅遊，透過探索世界獲得更多靈感。我致力於資訊工程教育，希望帶給學生新的視野與學習體驗。',
          aboutMe: '更多關於我',
          skill1: '電腦圖學',
          skill2: '資訊視覺化',
          skill3: '人機互動',
        },

        en: {
          hello: "Hello, I'm",
          name: 'Dr. Hu, Chen-Chi',
          title: 'Professor of Computer Science at TPCU',
          description:
            'I specialize in computer science, visualization, and digital learning. I enjoy exploring the world and helping students grow in new directions.',
          aboutMe: 'About Me',
          skill1: 'CG',
          skill2: 'VIS',
          skill3: 'HCI',
        },
      },
    };
  },

  computed: {
    t() {
      return this.langPack[this.currentLang];
    },
    // ★ tooltip 字典（完整英文名稱固定）
    fullSkillName() {
      return {
        skill1: 'Computer Graphics',
        skill2: 'Information Visualization',
        skill3: 'Human–Computer Interaction',
      };
    },
  },

  methods: {
    goAbout() {
      this.$router.push('/about');
    },
  },
};
</script>

<style scoped>
/* ========== (以下 CSS 完全沿用你的，不改動) ========== */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.visme-wrapper {
  min-height: 100vh;
  padding: 24px 64px;
  background: #f7f7f7;
  transition: 0.3s;
}
.visme-wrapper.dark {
  background: #1e1e1e;
  color: white;
}

/* Desktop / Mobile */
.desktop-only {
  display: block;
}
.mobile-only {
  display: none;
}

/* ===== Desktop Hero Layout (40% / 40%) ===== */
.hero {
  margin-top: 60px;
  display: grid;
  grid-template-columns: 0.4fr 0.4fr; /* ★ 左 40% + 右 40% */
  justify-content: center; /* ★ 置中整個 layout */
  align-items: start;
  gap: 40px;
}

/* 左側文字區 */
.hero-text {
  width: 100%;
  max-width: 520px;
  justify-self: center;
  text-align: left;
}

/* 右側圖片區 */
.hero-image {
  width: 100%;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.name {
  font-size: 3.5em;
  margin: 20px 0;
}

.highlight {
  color: #1abc9c;
  font-weight: bold;
}

.description {
  margin-top: 10px;
  line-height: 1.8;
}

/* Button */
.about-btn {
  margin-top: 20px;
  padding: 12px 24px;
  border-radius: 30px;
  background: #ff6a00;
  color: white;
  border: none;
  font-size: 1.1em;
  cursor: pointer;
}
.about-btn:hover {
  background: #ff8d33;
}

/* Skills */
.skill-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}

.skill-item {
  padding: 8px 14px;
  border-radius: 20px;
  font-weight: bold;
  white-space: nowrap;
  transition: 0.25s;
}

/* Light RGB text */
.visme-wrapper:not(.dark) .item1 {
  color: red;
  background: #f2e6ff;
}
.visme-wrapper:not(.dark) .item2 {
  color: rgb(0, 180, 0);
  background: #f2e6ff;
}
.visme-wrapper:not(.dark) .item3 {
  color: blue;
  background: #f2e6ff;
}

/* Dark RGB background */
.visme-wrapper.dark .item1 {
  background: red;
  color: white;
}
.visme-wrapper.dark .item2 {
  background: rgb(0, 180, 0);
  color: white;
}
.visme-wrapper.dark .item3 {
  background: blue;
  color: white;
}
/* === Desktop: Support proportional scaling === */
.hero-image {
  display: flex;
  flex-direction: column;
  align-items: center; /* ★ 圖片置中 */
}

.hero-image img {
  width: calc(180px + 8vw); /* ★ 依字型/螢幕比例自動縮放 */
  max-width: 360px;
  height: auto;
}

.skill-group.desktop-only .skill-item {
  font-size: 1em; /* ★ 跟隨 currentFontSize */
  transform: scale(1); /* 保持等比例 */
}

@media (max-width: 768px) {
  /* 整個 hero 區塊置中 */
  .hero {
    flex-direction: column;
    text-align: center;
    align-items: center; /* ★ 確保所有內容置中 */
  }

  /* 照片外層包裝 */
  .mobile-image-container {
    display: flex;
    justify-content: center;
    width: 100%; /* ★ 撐滿可置中 */
  }

  .image-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center; /* ★ 圖片置中 */
  }

  /* 圖片保持等比例縮放 */
  .mobile-image,
  .hero-image img {
    width: 65vw; /* 依螢幕等比例縮放 */
    max-width: 260px;
    height: auto;
    margin: 0 auto; /* ★ 置中 */
  }

  /* skill tag 縱向排列 + 置中 */
  .skill-group {
    display: flex;
    flex-direction: column; /* ★ 直式 */
    align-items: center; /* ★ 置中 */
    width: 100%;
    margin-top: 14px;
    gap: 10px;
  }

  .skill-item {
    font-size: 1em; /* ★ 跟著字體縮放 */
    padding: 10px 18px;
    display: inline-block;
  }
}
/* ===== Custom Tooltip Style ===== */
.skill-item {
  position: relative;
}

/* tooltip 基本樣式 */
.skill-item:hover::after {
  content: attr(title); /* 顯示 tooltip 文字 */
  position: absolute;
  bottom: 130%; /* 往上浮出 */
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.85);
  color: #fff;
  padding: 6px 10px;
  border-radius: 6px;
  white-space: nowrap;
  font-size: 0.8em;
  z-index: 30;
  pointer-events: none; /* 滑過不會抖動 */
}

/* tooltip 小箭頭 */
.skill-item:hover::before {
  content: '';
  position: absolute;
  bottom: 120%;
  left: 50%;
  transform: translateX(-50%);
  border-width: 6px;
  border-style: solid;
  border-color: rgba(0, 0, 0, 0.85) transparent transparent transparent;
  z-index: 29;
}

/* 深色模式下 tooltip 顏色不變（保持可視） */
.visme-wrapper.dark .skill-item:hover::after {
  background: rgba(255, 255, 255, 0.9);
  color: #000;
}
.visme-wrapper.dark .skill-item:hover::before {
  border-color: rgba(255, 255, 255, 0.9) transparent transparent transparent;
}
</style>
