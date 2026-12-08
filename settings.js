// Optional: edit these in GitHub. Leave email blank to keep it off the public site.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I build inspection systems, custom hardware, and tools that bring software and machinery together.",
  about: "I started in graphic design, creating technical renderings and 3D models for signage. The work meant designing around material dimensions, fabrication methods, and installation constraints. I earned my IT degree at Penn State Abington and now work at Penn State as an IT & Engineering Assistant, focused on hardware integration and automation.",
  aboutProjects: "I often lead projects from early design through testing and stay hands-on with Fusion 360 CAD/CAM, CNC fabrication, embedded controls, and software. I led a student team that built and calibrated a horn antenna radio telescope, designed and fabricated a Raspberry Pi Cyberdeck, and worked on camera mounting, motion control, and image capture timing for a can-inspection system now in final testing on a conveyor supplied by Yards Brewing.",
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
