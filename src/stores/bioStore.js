import { defineStore } from 'pinia';

export const useBioStore = defineStore('bioStore', {
  state: () => ({
    bioCN: {
      name: '胡臻騏 Hu, Chen-Chi',
      role: '助理教授 · 資訊工程',

      /** ★ 將原本的純文字 paragraphs 改為 { id, text } */
      paragraphs: [
        {
          id: 'p1',
          text: '我畢業於國立政治大學資訊科學博士，研究領域包含電腦圖學、大數據視覺化、虛擬實境、機器學習、人機互動與前端工程。',
        },
        {
          id: 'p2',
          text: '擁有超過十年軟體專案與研究經驗，熟悉 D3.js、Node.js、C++, Python 等技術，擅長視覺化、電腦圖學與機器學習。',
        },
      ],

      /** ★ tags 也變成 { id, text } */
      tags: [
        { id: 't1', text: 'Visual analytics' },
        { id: 't2', text: 'Machine learning' },
        { id: 't3', text: 'Data Scientist' },
      ],
    },

    bioEN: {
      name: 'Hu, Chen-Chi',
      role: 'Assistant Professor · Computer Science',

      paragraphs: [
        {
          id: 'p1',
          text: 'PhD in Computer Science from NCCU. Research areas include computer graphics, big data visualization, VR, machine learning, HCI, and front-end development.',
        },
        {
          id: 'p2',
          text: 'Over 10 years of software engineering experience, skilled in D3.js, Node.js, C++, Python, visualization, and machine learning tools.',
        },
      ],

      tags: [
        { id: 't1', text: 'Visual analytics' },
        { id: 't2', text: 'Machine learning' },
        { id: 't3', text: 'Data Scientist' },
      ],
    },
  }),

  actions: {
    /* ===== 更新資料 ===== */
    updateBioCN(data) {
      this.bioCN = { ...this.bioCN, ...data };
    },

    updateBioEN(data) {
      this.bioEN = { ...this.bioEN, ...data };
    },

    /* ===== 拖曳同步：段落 ===== */
    reorderParagraphs(newOrder) {
      this.bioCN.paragraphs = newOrder.cn;
      this.bioEN.paragraphs = newOrder.en;
    },

    /* ===== 拖曳同步：標籤 ===== */
    reorderTags(newOrder) {
      this.bioCN.tags = newOrder.cn;
      this.bioEN.tags = newOrder.en;
    },
  },
});
