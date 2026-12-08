// Optional: edit these in GitHub. Leave email blank to keep it off the public site.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I build inspection systems, custom hardware, and tools that bring software and machinery together.",
  about: "I started in graphic design, making technical renderings for signs that had to fit real buildings and be practical to manufacture and install. That experience taught me to think beyond how something looks. Now I bring that same mindset to hardware and automation as an IT & Engineering Assistant at Penn State, where I earned my IT degree at Abington.",
  aboutProjects: "I take the lead on most of my projects and stay hands-on across CAD, fabrication, electronics, software, and testing. I led a student team building a horn antenna radio telescope, designed and built a portable Linux Cyberdeck, and helped take a can-inspection prototype to final testing on a conveyor supplied by Yards Brewing.",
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
