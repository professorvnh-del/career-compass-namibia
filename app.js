const careers = [
  {
    title: "Software developer",
    category: "Technology",
    description: "Designs and builds apps, websites, and tools that help people solve problems.",
    study: "Computer science, software engineering, or related training",
    workplaces: "Technology firms, banks, public services, startups, or freelance teams",
    interests: "Problem solving · computers · creating things",
  },
  {
    title: "Nurse",
    category: "Health",
    description: "Cares for people, supports their recovery, and helps communities stay healthy.",
    study: "Nursing qualification accredited for practice in Namibia",
    workplaces: "Hospitals, clinics, community health services, or NGOs",
    interests: "Helping people · biology · teamwork",
  },
  {
    title: "Civil engineer",
    category: "Engineering",
    description: "Plans and improves roads, buildings, water systems, and other infrastructure.",
    study: "Civil engineering degree or an appropriate technical pathway",
    workplaces: "Engineering consultancies, construction companies, mines, or government",
    interests: "Maths · design · solving practical problems",
  },
  {
    title: "Agricultural scientist",
    category: "Science",
    description: "Uses science to improve crops, livestock, soil, and sustainable food production.",
    study: "Agriculture, agricultural science, or related degree",
    workplaces: "Farms, research organisations, agribusinesses, or public agencies",
    interests: "Nature · science · working outdoors",
  },
  {
    title: "Accountant",
    category: "Business",
    description: "Helps organisations understand their finances and make informed decisions.",
    study: "Accounting, finance, or a professional accounting pathway",
    workplaces: "Accounting firms, companies, banks, NGOs, or government",
    interests: "Numbers · organisation · business",
  },
  {
    title: "Teacher",
    category: "Education",
    description: "Helps learners build knowledge, confidence, and skills for their future.",
    study: "A recognised teaching qualification for the level and subject",
    workplaces: "Schools, training centres, education programmes, or tutoring",
    interests: "Explaining ideas · learning · supporting others",
  },
];

const universities = [
  {
    title: "University of Namibia (UNAM)",
    category: "Public university · Namibia",
    description: "A Namibian public university with programmes across a range of study areas.",
    meta: "Entry points: vary by programme and year. Check the latest prospectus for subject and grade requirements.",
    url: "https://www.unam.edu.na/",
    link: "Visit UNAM official site",
  },
  {
    title: "Namibia University of Science and Technology (NUST)",
    category: "Public university · Namibia",
    description: "A Namibian public university offering programmes in technology, business, applied sciences, and other fields.",
    meta: "Entry points: vary by programme and year. Confirm exact requirements in the current programme listing.",
    url: "https://www.nust.na/",
    link: "Visit NUST official site",
  },
  {
    title: "International University of Management (IUM)",
    category: "Private university · Namibia",
    description: "A Namibian private university with programmes in management and other disciplines.",
    meta: "Entry points and fees: confirm the latest details directly with IUM before applying.",
    url: "https://ium.edu.na/",
    link: "Visit IUM official site",
  },
];

const scholarships = [
  {
    title: "Namibia Students Financial Assistance Fund (NSFAF)",
    category: "Namibia · Student funding",
    description: "A key starting point for information about government student financial assistance in Namibia.",
    meta: "Eligibility, covered costs, application dates, and terms can change. Check the current official call.",
    url: "https://www.nsfaf.na/",
    link: "Visit NSFAF official site",
  },
  {
    title: "Chevening Scholarships",
    category: "United Kingdom · Postgraduate",
    description: "Scholarships for eligible students to pursue postgraduate study in the UK.",
    meta: "Country eligibility, application windows, and requirements vary by year. Check the official Namibia page.",
    url: "https://www.chevening.org/",
    link: "Visit Chevening official site",
  },
  {
    title: "DAAD scholarships and study funding",
    category: "Germany · International",
    description: "The German Academic Exchange Service provides scholarship and study-funding information.",
    meta: "Programmes have different eligibility and deadlines. Search the official scholarship database.",
    url: "https://www.daad.de/en/studying-in-germany/scholarships/",
    link: "Visit DAAD official site",
  },
];

const views = {
  careers: {
    title: "Explore careers",
    eyebrow: "DISCOVER WHAT'S POSSIBLE",
    description: "Learn what different jobs involve, what you might study, and the kinds of organisations where those skills are used.",
    items: careers,
    searchLabel: "Search careers, fields, or interests",
    notice: "Career profiles are broad examples, not promises of a particular job or salary. Requirements differ; check professional accreditation and local opportunities.",
    countLabel: "career ideas",
  },
  universities: {
    title: "Namibian universities",
    eyebrow: "PLAN YOUR STUDIES",
    description: "Start with these institutions, then follow their official links for programme options and current admissions details.",
    items: universities,
    searchLabel: "Search universities or study areas",
    notice: "Entry points, subject requirements, fees, and deadlines differ by programme and intake. This prototype does not publish unverified point scores—always confirm in the institution’s current prospectus.",
    countLabel: "institutions",
  },
  scholarships: {
    title: "Scholarships & funding",
    eyebrow: "FIND WAYS TO FUND YOUR STUDIES",
    description: "Explore funding starting points in Namibia and abroad. Check eligibility and deadlines directly with each provider.",
    items: scholarships,
    searchLabel: "Search scholarships or destinations",
    notice: "Funding availability changes each year. Pathfinder does not guarantee awards; use only the provider’s official application page and never pay an agent to secure a scholarship.",
    countLabel: "funding sources",
  },
};

const navButtons = [...document.querySelectorAll(".nav-link")];
const homeView = document.querySelector("#home-view");
const exploreView = document.querySelector("#explore-view");
const searchInput = document.querySelector("#search-input");
let activeView = "home";

function renderResults() {
  const config = views[activeView];
  if (!config) return;
  const query = searchInput.value.trim().toLowerCase();
  const filtered = config.items.filter((item) =>
    Object.values(item).some((value) => String(value).toLowerCase().includes(query)),
  );
  document.querySelector("#results-count").textContent = `${filtered.length} ${config.countLabel}`;
  const grid = document.querySelector("#results-grid");
  grid.replaceChildren();

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No matches yet. Try another word or browse all options.";
    grid.append(empty);
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "result-card";
    const top = document.createElement("div");
    top.className = "result-card-top";
    const text = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    const tag = document.createElement("span");
    tag.className = "result-tag";
    tag.textContent = item.category;
    text.append(title, description);
    top.append(text, tag);
    card.append(top);

    if (item.study || item.workplaces || item.interests) {
      const meta = document.createElement("div");
      meta.className = "result-meta";
      if (item.study) meta.append(makeMetaLine("Study pathways", item.study));
      if (item.workplaces) meta.append(makeMetaLine("Where you could work", item.workplaces));
      if (item.interests) meta.append(makeMetaLine("You might enjoy", item.interests));
      card.append(meta);
    } else {
      const meta = document.createElement("div");
      meta.className = "result-meta";
      meta.textContent = item.meta;
      card.append(meta);
      const link = document.createElement("a");
      link.className = "source-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${item.link} ↗`;
      card.append(link);
    }
    grid.append(card);
  });
}

function makeMetaLine(label, value) {
  const line = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  line.append(strong, document.createTextNode(value));
  return line;
}

function showView(viewName) {
  activeView = viewName;
  navButtons.forEach((button) => {
    const selected = button.dataset.view === viewName;
    button.classList.toggle("active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  homeView.classList.toggle("hidden", viewName !== "home");
  exploreView.classList.toggle("hidden", viewName === "home");
  document.querySelector("#current-section").textContent = viewName.toUpperCase();
  if (viewName !== "home") {
    const config = views[viewName];
    document.querySelector("#view-title").textContent = config.title;
    document.querySelector("#view-eyebrow").textContent = config.eyebrow;
    document.querySelector("#view-description").textContent = config.description;
    document.querySelector("#explore-notice").textContent = config.notice;
    document.querySelector("#explore-notice").classList.remove("hidden");
    searchInput.placeholder = config.searchLabel;
    searchInput.setAttribute("aria-label", config.searchLabel);
    searchInput.value = "";
    renderResults();
  }
}

navButtons.forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => showView(button.dataset.go)));
searchInput.addEventListener("input", renderResults);

const focusLength = 25 * 60;
let remaining = focusLength;
let intervalId = null;
const timerDisplay = document.querySelector("#timer-display");
const timerToggle = document.querySelector("#timer-toggle");
const timerProgress = document.querySelector("#timer-progress");

function updateTimer() {
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
  timerProgress.style.strokeDashoffset = String(327 * (1 - remaining / focusLength));
}

timerToggle.addEventListener("click", () => {
  if (intervalId) {
    window.clearInterval(intervalId);
    intervalId = null;
    timerToggle.textContent = "Resume focus";
    return;
  }
  if (remaining === 0) remaining = focusLength;
  timerToggle.textContent = "Pause focus";
  intervalId = window.setInterval(() => {
    remaining -= 1;
    updateTimer();
    if (remaining <= 0) {
      window.clearInterval(intervalId);
      intervalId = null;
      timerToggle.textContent = "Start again";
      timerDisplay.textContent = "Done!";
    }
  }, 1000);
});

document.querySelector("#timer-reset").addEventListener("click", () => {
  if (intervalId) window.clearInterval(intervalId);
  intervalId = null;
  remaining = focusLength;
  timerToggle.textContent = "Start focus";
  updateTimer();
});
