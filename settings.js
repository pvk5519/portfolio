// Optional: edit the portfolio copy in GitHub.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I started in graphic design and moved into IT and hardware. I build things with my hands and turn ideas into working prototypes.",
  about: "I started in graphic design, creating technical renderings and 3D models for signage. The work meant designing around material dimensions, fabrication methods, and installation constraints. I earned my IT degree at Penn State Abington and now work at Penn State as an IT & Engineering Assistant, focused on hardware integration and automation.",
  aboutProjects: "I often lead projects from early design through testing and stay hands-on with Fusion 360 CAD/CAM, CNC fabrication, embedded controls, and software. My experience also includes rapid prototyping with 3D printing, assembling and troubleshooting electronics, and supporting IT infrastructure, from server racks and backup power to networking and cabling."
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  if (settings.aboutProjects && document.getElementById("about-projects")) document.getElementById("about-projects").textContent = settings.aboutProjects;
})();
