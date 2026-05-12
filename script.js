/*
  Slow Garden Cafe JavaScript
  - 메뉴/버튼 클릭 시 부드럽게 이동
  - 스크롤 시 섹션과 카드가 자연스럽게 등장
  - 상단 메뉴 배경을 스크롤 위치에 따라 변경
*/

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".site-header");
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const revealItems = document.querySelectorAll(".reveal");

  // 상단 메뉴 높이를 고려해 원하는 섹션으로 부드럽게 이동합니다.
  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      // 실제 링크를 나중에 넣기 위한 href="#" 버튼은 기본 동작만 막습니다.
      if (targetId === "#") {
        event.preventDefault();
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (!targetElement) {
        return;
      }

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight + 4;

      window.scrollTo({
        top: targetTop,
        behavior: "smooth"
      });
    });
  });

  // 스크롤 위치에 따라 헤더 스타일을 바꿉니다.
  function updateHeader() {
    if (!header) {
      return;
    }

    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader);

  // 화면에 들어온 요소에 is-visible 클래스를 붙여 등장 애니메이션을 실행합니다.
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
});
