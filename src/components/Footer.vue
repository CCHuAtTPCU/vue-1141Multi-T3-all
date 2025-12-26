<template>
  <footer
    class="footer-wrapper"
    :class="{ dark: isDarkMode }"
    :style="{ fontSize: currentFontSize + 'px' }"
  >
    <!-- 左側文字 -->
    <div class="footer-text">
      <p v-if="currentLang === 'zh'">
        臺北城市科技大學 資訊工程系<br />
        地址：11202台北市北投區學園路2號
      </p>

      <p v-else>
        Department of Computer Science and Information Engineering<br />
        Taipei City University of Science and Technology<br />
        Address: No. 2, Xueyuan Rd., Beitou District, Taipei 11202
      </p>
    </div>

    <!-- 右側圖片 -->
    <div class="footer-image">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw4MtPBNaOBBBTMHuRR90QbbivaweqJx3zjA&s"
        alt="footer logo"
      />
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',

  props: ['currentFontSize', 'currentLang', 'isDarkMode'],

  emits: ['updateFontSize', 'updateLang', 'updateDarkMode'],
};
</script>

<style scoped>
.footer-wrapper {
  width: 100%;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #ffffff;
  color: #333;
  border-top: 2px solid #ccc;
  transition: 0.3s;
}

.footer-wrapper.dark {
  background: #1a1a1a;
  color: white;
  border-color: #444;
}

/* 左側文字 */
.footer-text {
  line-height: 1.6;
  text-align: left;
  max-width: 60%;
}

/* 右側圖片 */
.footer-image img {
  width: 120px;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
}

/* RWD — 手機版改上下排列 */
@media (max-width: 768px) {
  .footer-wrapper {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }

  .footer-text {
    max-width: 100%;
  }

  .footer-image img {
    width: 150px;
  }
}
</style>
