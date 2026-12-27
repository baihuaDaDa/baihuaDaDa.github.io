const toggle = document.querySelector(".contents-toggle");
const contents = document.getElementById("home-contents");
const links = Array.from(contents.querySelectorAll("a"));
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
const masthead = document.querySelector(".masthead");

toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});

function closeContents() {
  toggle.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) closeContents();
});
document.addEventListener("focusin", event => {
  if (event.target !== toggle && !contents.contains(event.target)) closeContents();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeContents();
    toggle.focus();
  }
});

// On tall screens, multiple headings can share the same bottom scroll position.
let currentLink;
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const offset = masthead.offsetHeight;
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= offset + 44);
  if (atEnd) {
    const target = links.findIndex(link => link.hash === location.hash);
    index = target >= 0 && sections[target].getBoundingClientRect().top >= offset - 2
      ? target : links.length - 1;
  }
  if (links[index] === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  currentLink = links[index];
  currentLink?.setAttribute("aria-current", "location");
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("hashchange", markSection);
window.addEventListener("resize", markSection);
window.addEventListener("load", markSection);

// Several papers can share a repository. Fetch each count once per page load.
const starLinks = document.querySelectorAll(".publication [data-repo]");
const repos = new Set(Array.from(starLinks, link => link.dataset.repo));

async function getStars(repo) {
  try {
    const response = await fetch("https://api.github.com/repos/" + repo, { signal: AbortSignal.timeout(5000) });
    if (response.ok) {
      const { stargazers_count: count } = await response.json();
      if (Number.isSafeInteger(count) && count >= 0) return count.toLocaleString("en-US");
    }
  } catch {
    // GitHub can be unavailable or rate-limited on shared networks.
  }

  const badge = await fetch("https://img.shields.io/github/stars/" + repo + ".json");
  if (!badge.ok) return;
  const { message } = await badge.json();
  if (/^\d+(?:\.\d+)?[km]?$/i.test(message)) return "≈" + message;
}

repos.forEach(async repo => {
  const count = await getStars(repo).catch(() => null);
  if (!count) return;
  for (const link of starLinks) {
    if (link.dataset.repo !== repo) continue;
    link.querySelector("span").textContent = "★ " + count;
    link.title = repo + " · " + count + " GitHub stars";
    link.setAttribute("aria-label", link.title);
    link.hidden = false;
  }
});
