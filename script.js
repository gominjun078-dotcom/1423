document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const items = [
    {name:"투명 페트병",category:"플라스틱",emoji:"🧴",guide:"내용물을 완전히 비우고 물로 헹군 뒤 라벨을 제거하세요. 페트병을 찌그러뜨려 부피를 줄이고 뚜껑을 닫아 투명 페트병 전용 수거함에 배출합니다. 지역별 세부 기준은 지자체 안내를 확인하세요."},
    {name:"플라스틱 용기",category:"플라스틱",emoji:"🥡",guide:"음식물 등 내용물을 비우고 가능한 한 깨끗하게 헹굽니다. 다른 재질의 뚜껑·펌프·라벨 등은 분리하고, 재질 표시와 지역 수거 기준에 따라 배출하세요."},
    {name:"비닐 포장재",category:"플라스틱",emoji:"🛍️",guide:"내용물을 비우고 이물질을 제거한 뒤 깨끗하고 마른 비닐류만 모아 배출합니다. 음식물 등으로 오염되어 세척하기 어려운 비닐은 종량제 봉투 등 지자체 기준에 따라 배출하세요."},
    {name:"종이 상자",category:"종이",emoji:"📦",guide:"상자에 붙은 테이프, 운송장, 비닐 등 다른 재질을 제거하고 펼쳐서 묶어 종이류로 배출합니다. 젖거나 음식물로 오염된 종이는 재활용이 어려울 수 있습니다."},
    {name:"신문·책자",category:"종이",emoji:"📰",guide:"신문과 책자는 물기에 젖지 않도록 모아 배출합니다. 비닐 코팅 표지, 스프링, 플라스틱 부속품 등 다른 재질은 분리하세요."},
    {name:"종이팩",category:"종이",emoji:"🥛",guide:"내용물을 비우고 물로 헹군 다음 펼쳐서 말립니다. 일반 종이와 분리해 종이팩 전용 수거함에 배출하고, 전용 수거함이 없다면 주민센터 또는 지자체 안내를 확인하세요."},
    {name:"유리병",category:"유리",emoji:"🍾",guide:"내용물을 비우고 헹군 뒤 병뚜껑 등 다른 재질을 분리해 배출합니다. 깨진 유리는 유리병 수거함에 넣지 말고 신문지 등으로 안전하게 감싸 지자체 기준에 따라 배출하세요."},
    {name:"음료 캔",category:"캔",emoji:"🥫",guide:"내용물을 비우고 가능하면 물로 헹군 뒤 캔류 수거함에 배출합니다. 부피를 줄일 때는 안전에 주의하고, 내용물이 남지 않도록 해주세요."},
    {name:"고철류",category:"캔",emoji:"🔩",guide:"금속이 아닌 플라스틱·고무 등의 부속품을 분리한 뒤 고철류로 배출합니다. 날카로운 부분은 다치지 않도록 안전하게 포장하고 대형 금속류는 지자체 배출 방법을 확인하세요."},
    {name:"폐건전지",category:"기타",emoji:"🔋",guide:"일반 쓰레기나 재활용품과 섞지 말고 주민센터, 공동주택 등에 설치된 폐건전지 전용 수거함에 배출합니다. 부풀거나 손상된 배터리는 임의로 분해하지 말고 지자체 안내를 따르세요."},
    {name:"형광등",category:"기타",emoji:"💡",guide:"깨지지 않도록 주의해 폐형광등 전용 수거함에 배출합니다. 깨진 형광등은 전용 수거함에 넣지 말고, 안전하게 처리할 수 있도록 지자체의 별도 안내를 확인하세요."},
    {name:"의류",category:"기타",emoji:"👕",guide:"다시 입을 수 있고 깨끗한 의류는 의류수거함에 배출할 수 있습니다. 젖었거나 심하게 오염된 옷, 솜이불·베개 등은 수거함 대상이 아닐 수 있으므로 지자체 기준을 확인하세요."}
  ];

  const get = (id) => document.getElementById(id);
  const results = get("itemResults");
  const searchInput = get("itemSearch");
  const resultCount = get("resultCount");
  const searchForm = get("searchForm");
  const categoryChips = get("categoryChips");

  let selectedCategory = "전체";

  function renderItems() {
    if (!results || !searchInput || !resultCount) return;

    const query = searchInput.value.trim().toLocaleLowerCase("ko-KR");
    const filtered = items.filter((item) => {
      const categoryMatch = selectedCategory === "전체" || item.category === selectedCategory;
      return categoryMatch && (!query || item.name.toLocaleLowerCase("ko-KR").includes(query));
    });

    resultCount.textContent = `${filtered.length}개 품목`;

    if (filtered.length === 0) {
      results.innerHTML = '<div class="empty-result">검색 결과가 없습니다.<br>다른 품목명으로 검색해 보세요.</div>';
      return;
    }

    results.innerHTML = filtered.map((item, index) => {
      return `
        <details class="item-detail" ${index === 0 && query ? "open" : ""}>
          <summary>
            <span class="item-illustration" aria-hidden="true">${item.emoji}</span>
            <span class="item-title">${item.name}</span>
            <span class="item-category">${item.category}</span>
            <span class="item-chevron" aria-hidden="true">＋</span>
          </summary>
          <div class="item-detail-body">
            <p>${item.guide}</p>
            <div class="item-sources">
              <span>참고 출처</span>
              <a href="https://www.recycling-info.or.kr/act4r/main.do" target="_blank" rel="noopener noreferrer">한국환경공단 분리배출 정보</a>
            </div>
            <p class="source-note">※ 실제 배출 전에는 거주 지역의 지자체 기준도 함께 확인해 주세요.</p>
          </div>
        </details>
      `;
    }).join("");
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderItems();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderItems);
  }

  if (categoryChips) {
    categoryChips.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;

      selectedCategory = button.dataset.category || "전체";
      categoryChips.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("active", chip === button);
      });
      renderItems();
    });
  }

  const menuToggle = get("menuToggle");
  const mainNav = get("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "메뉴 열기");
        menuToggle.textContent = "☰";
      });
    });
  }


  const pledgeChecks = Array.from(document.querySelectorAll(".pledge-options input"));
  const pledgeCount = get("pledgeCount");
  const pledgeReset = get("pledgeReset");
  const pledgeMessage = get("pledgeMessage");

  function updatePledgeCount() {
    const count = pledgeChecks.filter((input) => input.checked).length;
    if (pledgeCount) pledgeCount.textContent = `${count}개 실천 선택`;

    if (pledgeMessage) {
      const compliments = {
        1: "🌱 좋은 시작이에요! 작은 실천 하나가 환경을 지키는 첫걸음이에요.",
        2: "🌿 아주 잘하고 있어요! 두 가지 실천이 모여 더 큰 변화를 만들어요.",
        3: "🌳 정말 멋져요! 세 가지 약속을 지키며 지구에 힘을 보태고 있어요.",
        4: "🎉 대단해요! 네 가지 약속을 모두 실천했어요. 오늘의 환경 지킴이는 바로 당신이에요!"
      };
      pledgeMessage.classList.toggle("show", count > 0);
      pledgeMessage.textContent = compliments[count] || "";
    }
  }

  pledgeChecks.forEach((input) => input.addEventListener("change", updatePledgeCount));
  if (pledgeReset) {
    pledgeReset.addEventListener("click", () => {
      pledgeChecks.forEach((input) => { input.checked = false; });
      updatePledgeCount();
    });
  }

  const themeToggle = get("themeToggle");

  function applyTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      themeToggle.setAttribute("aria-label", dark ? "밝은 화면으로 전환" : "어두운 화면으로 전환");
      themeToggle.innerHTML = dark ? "☀ <span>화면 모드</span>" : "☾ <span>화면 모드</span>";
    }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("greenCycleTheme") || "light";
  } catch (error) {
    savedTheme = "light";
  }
  applyTheme(savedTheme === "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const dark = !document.body.classList.contains("dark-mode");
      applyTheme(dark);
      try {
        localStorage.setItem("greenCycleTheme", dark ? "dark" : "light");
      } catch (error) {
        // 저장이 차단된 브라우저에서도 현재 페이지의 화면 전환은 동작합니다.
      }
    });
  }

  const effortCards = document.querySelectorAll(".reveal-scale");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.22 });
    effortCards.forEach((card) => observer.observe(card));
  } else {
    effortCards.forEach((card) => card.classList.add("is-visible"));
  }


  // 자원순환 카드의 실천 방법을 버튼 아래에 펼쳐 보여줍니다.
  document.querySelectorAll(".resource-expand").forEach((button) => {
    button.addEventListener("click", () => {
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? get(panelId) : null;
      if (!panel) return;

      const willOpen = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(willOpen));
      panel.hidden = !willOpen;
      button.querySelector("b").textContent = willOpen ? "－" : "＋";
      button.classList.toggle("is-open", willOpen);
    });
  });

  // 자원순환 페이지의 콘텐츠가 화면에 들어올 때 천천히 나타납니다.
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  renderItems();
});
