// 業界別モデルのデータ
const industryModel = {
  keiei: {
    issue: "全部を一人で抱え、考える時間がない",
    change: "議事録、資料作成、営業文、採用文などをAIで下書き化",
    community: "経営者同士の挑戦共有、壁打ち、紹介",
    corporate: "社員にもAI活用を広げたいと思った時"
  },
  kensetsu: {
    issue: "日報、見積、安全書類に時間を取られ、現場や若手育成に時間がない",
    change: "日報、見積説明文、現場報告、若手教育資料",
    community: "現場改善事例、若手育成相談、協力会社紹介",
    corporate: "複数現場・会社全体に広げたい時"
  },
  fukushi: {
    issue: "記録、報告、家族連絡に追われ、利用者と向き合う時間が足りない",
    change: "ケア記録、家族連絡文、ヒヤリハット、研修資料",
    community: "現場改善、人材相談、家族対応事例、AI活用共有",
    corporate: "施設全体で業務改善したい時"
  },
  backoffice: {
    issue: "メール、資料、定型作業に追われ、改善提案まで手が回らない",
    change: "メール返信、議事録、業務マニュアル、求人票、問い合わせ対応",
    community: "業務改善事例、社内提案相談、テンプレ共有",
    corporate: "部署や会社全体の業務フローを変えたい時"
  }
};

const tabButtons = document.querySelectorAll("[data-tabs] .tab-btn");
const panel = document.querySelector("[data-panel]");
const issueEl = document.querySelector("[data-issue]");
const changeEl = document.querySelector("[data-change]");
const communityEl = document.querySelector("[data-community]");
const corporateEl = document.querySelector("[data-corporate]");

function renderIndustry(key) {
  const data = industryModel[key];
  if (!data) return;

  tabButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.industry === key);
  });

  panel.classList.add("is-fading");
  setTimeout(() => {
    issueEl.textContent = data.issue;
    changeEl.textContent = data.change;
    communityEl.textContent = data.community;
    corporateEl.textContent = data.corporate;
    panel.classList.remove("is-fading");
  }, 200);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderIndustry(btn.dataset.industry);
  });
});

renderIndustry("keiei");

// CTAクリック
const ctaBtn = document.querySelector("[data-cta]");
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    alert("準備中です");
  });
}

// スムーズスクロール（ページ内リンク用）
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// スクロールでフェードイン
const fadeTargets = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeTargets.forEach((el) => observer.observe(el));
