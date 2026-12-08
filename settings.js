// Optional: edit the portfolio copy in GitHub.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I went from designing things for other people to fabricate to building them myself. Today I work across CAD, electronics, and fabrication, and I write the software that makes the hardware run.",
  about: "At Penn State Abington, I work as an IT & Engineering Assistant focused on hardware integration and automation. It’s also where I earned my bachelor’s degree in Information Technology.",
  aboutBackground: "I started in graphic design, creating technical renderings and 3D models for signage. Designing around material dimensions, fabrication methods, and installation constraints taught me to think about how a design gets built. I bring that same approach to my hardware projects at Penn State.",
  aboutProjects: "I often lead projects from early design through testing and stay hands-on with Fusion 360 CAD/CAM, CNC fabrication, 3D printing, embedded controls, and software. I also assemble and troubleshoot electronics and support IT infrastructure, including server racks, backup power, networking, and cabling."
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  if (settings.aboutBackground && document.getElementById("about-background")) document.getElementById("about-background").textContent = settings.aboutBackground;
  if (settings.aboutProjects && document.getElementById("about-projects")) document.getElementById("about-projects").textContent = settings.aboutProjects;
})();
