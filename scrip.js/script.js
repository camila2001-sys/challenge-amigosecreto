let names = [];

function addName() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (name === "") {
    alert("Escribe un nombre válido");
    return;
  }

  names.push(name);
  input.value = "";

  showNames();
}

function showNames() {
  const list = document.getElementById("nameList");
  list.innerHTML = "";
  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
}

function drawName() {
  if (names.length < 2) {
    alert("Necesitas al menos 2 nombres para sortear");
    return;
  }

  const randomIndex = Math.floor(Math.random() * names.length);
  const chosen = names[randomIndex];
  document.getElementById("result").textContent =
    "🎉 El amigo secreto es: " + chosen + " 🎉";
}
