// Optional: edit these in GitHub. Leave email blank to keep it off the public site.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I build inspection systems, custom hardware, and tools that bring software and machinery together.",
  about: "I’m a Penn State Abington IT graduate and an IT & Engineering Assistant at Penn State. I take the lead on most of my projects and stay hands-on from start to finish: planning the build, coordinating the team, designing and fabricating parts, integrating electronics and software, and testing the system.",
  aboutProjects: "I led a student team building a horn antenna radio telescope, designed and built a portable Linux Cyberdeck, and helped take a can-inspection prototype onto a conveyor supplied by Yards Brewing. My background in graphic design still shapes how I build: I think about how things will be made, installed, and used.",
  email: ""
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  if (settings.aboutProjects && document.getElementById("about-projects")) document.getElementById("about-projects").textContent = settings.aboutProjects;
  const contact = document.getElementById("contact");
  if (contact && typeof settings.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
    contact.href = "mailto:" + encodeURI(settings.email);
    contact.hidden = false;
  }
})();
