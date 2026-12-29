
document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-button");
  const views = document.querySelectorAll(".view");

  // Переключение между разделами сайта
  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.view;

      navButtons.forEach((item) => item.classList.remove("active"));

      views.forEach((view) => {
        view.classList.remove("active");
        view.hidden = true;
      });

      button.classList.add("active");

      const selectedView = document.getElementById(target);

      if (selectedView) {
        selectedView.hidden = false;
        selectedView.classList.add("active");
      }
    });
  });

  loadRadarData();
});

// Загрузка опубликованных данных
async function loadRadarData() {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error("Не удалось загрузить данные радара");
    }

    const data = await response.json();

    renderNews(data.news || [], "weekly-news");
    renderNews(data.news || [], "all-news");
    renderTrends(data.trends || []);
    renderArchive(data.archive || []);
  } catch (error) {
    console.error("Ошибка загрузки радара:", error);
  }
}

// Создание текстовых элементов
function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

// Отображение карточек новостей
function renderNews(news, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.replaceChildren();

  if (!news.length) {
    container.append(
      createElement("p", "empty-state", "Пока нет опубликованных новостей.")
    );
    return;
  }

  news.forEach((item) => {
    const card = createElement("article", "news-card");

    // Заголовок новости
    card.append(
      createElement("h3", "", item.title || "Без заголовка")
    );

    // Компания или источник
    if (item.company) {
      card.append(
        createElement("div", "news-company", item.company)
      );
    }

    // Дата публикации и дата события
    const dates = [
      item.date,
      item.event_date ? `Событие: ${item.event_date}` : ""
    ].filter(Boolean).join(" · ");

    if (dates) {
      card.append(
        createElement("div", "news-meta", dates)
      );
    }

    // География
    if (item.region) {
      card.append(
        createElement("div", "news-meta", item.region)
      );
    }

    // Краткое описание
    if (item.description) {
      card.append(
        createElement("p", "news-description", item.description)
      );
    }

    // Кнопка перехода к полной статье
    if (item.url) {
      const readMore = createElement(
        "a",
        "read-more",
        "Читать полностью"
      );

      readMore.href = item.url;
      readMore.target = "_blank";
      readMore.rel = "noopener noreferrer";

      card.append(readMore);
    }

    // Тематические теги
    if (Array.isArray(item.tags) && item.tags.length) {
      const tags = createElement("div", "tags");

      item.tags.forEach((tag) => {
        tags.append(
          createElement("span", "tag", tag)
        );
      });

      card.append(tags);
    }

    container.append(card);
  });
}

// Отображение направлений и трендов
function renderTrends(trends) {
  const container = document.getElementById("trends-content");
  if (!container) return;

  container.replaceChildren();

  if (!trends.length) {
    container.append(
      createElement(
        "p",
        "empty-state",
        "Пока нет опубликованных направлений и трендов."
      )
    );
    return;
  }

  trends.forEach((item) => {
    const card = createElement("article", "news-card");

    card.append(
      createElement("h3", "", item.title || "Без названия")
    );

    if (item.description) {
      card.append(
        createElement("p", "news-description", item.description)
      );
    }

    container.append(card);
  });
}

// Отображение архива выпусков
function renderArchive(archive) {
  const container = document.getElementById("archive-content");
  if (!container) return;

  container.replaceChildren();

  if (!archive.length) {
    container.append(
      createElement("p", "empty-state", "Архив пока пуст.")
    );
    return;
  }

  archive.forEach((item) => {
    const card = createElement("article", "news-card");

    card.append(
      createElement("h3", "", item.title || "Выпуск")
    );

    if (item.date) {
      card.append(
        createElement("div", "news-meta", item.date)
      );
    }

    if (item.url) {
      const link = createElement("a", "read-more", "Открыть выпуск");

      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      card.append(link);
    }

    container.append(card);
  });
}
