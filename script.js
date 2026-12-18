document.getElementById("btnCarregar").addEventListener("click", () => {
  fetch("biblioteca.xml")
    .then(resposta => resposta.text())
    .then(text => {
      const xml = new DOMParser().parseFromString(text, "application/xml");
      const llibres = xml.getElementsByTagName("llibre");
      const tbody = document.querySelector("#taula tbody");
      tbody.innerHTML = ""; // para que no se dupliquen las filas

      for (const llibre of llibres) {
        const fila = document.createElement("tr");
        ["titol", "autor", "any", "genere"].forEach(camp => {
          const td = document.createElement("td");
          td.textContent = llibre.getElementsByTagName(camp)[0].textContent;
          fila.appendChild(td);
        });
        tbody.appendChild(fila);
      }
    })
    .catch(error => console.error("Error carregant l'XML:", error));
});