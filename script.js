async function loadFiles() {
  const res = await fetch("/files");
  const files = await res.json();

  const container = document.getElementById("files");
  container.innerHTML = "";

  files.forEach(file => {
    const div = document.createElement("div");

    div.innerHTML = `
      <a href="/uploads/${file}" target="_blank">${file}</a>
      <button onclick="deleteFile('${file}')">Delete</button>
    `;

    container.appendChild(div);
  });
}

async function uploadFile() {
  const input = document.getElementById("fileInput");
  const formData = new FormData();
  formData.append("file", input.files[0]);

  await fetch("/upload", {
    method: "POST",
    body: formData
  });

  loadFiles();
}

async function deleteFile(name) {
  await fetch("/delete/" + name, { method: "DELETE" });
  loadFiles();
}

loadFiles();