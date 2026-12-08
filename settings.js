// Optional: edit the portfolio copy in GitHub.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I went from designing things for other people to fabricate to building them myself. Today I work across CAD, electronics, and fabrication, and I write the software that makes the hardware run.",
  about: "At Penn State Abington, I work as an IT & Engineering Assistant focused on hardware integration and automation. It’s also where I earned my bachelor’s degree in Information Technology.",
  aboutBackground: "I started in graphic design, creating technical renderings and 3D models for signage. Designing around real materials, fabrication methods, and installation constraints taught me to think about how a design gets built. I bring that same thinking to the parts I make and test at Penn State.",
  aboutProjects: "At Penn State, I led a student team that built and calibrated a horn antenna radio telescope. On the university’s can-inspection project for Yards Brewing, I handled most of the hardware work, from mounting and adjusting the cameras to integrating the system with the conveyor. I also contributed to the software for image capture and inspection.",
  aboutSkills: "My work also includes Fusion 360 CAD/CAM, CNC fabrication, 3D printing, electronics troubleshooting, and IT infrastructure. The projects here are a sample of what I do. On my own time, I might be repairing electronics, working on a watch, or making a part out of wood or metal."
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  if (settings.aboutBackground && document.getElementById("about-background")) document.getElementById("about-background").textContent = settings.aboutBackground;
  if (settings.aboutProjects && document.getElementById("about-projects")) document.getElementById("about-projects").textContent = settings.aboutProjects;
  if (settings.aboutSkills && document.getElementById("about-skills")) document.getElementById("about-skills").textContent = settings.aboutSkills;
})();
