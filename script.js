function changeProfile() {
  document.getElementById("name").textContent = "Jane Smith";
  document.getElementById("title").textContent = "UI/UX Designer";
  document.getElementById("bio").textContent = "Creative designer with a passion for user-friendly interfaces and modern web design.";
  
  let skillList = document.getElementById("skillList");
  skillList.innerHTML = `
    <li>Figma</li>
    <li>Photoshop</li>
    <li>React</li>
  `;
}
