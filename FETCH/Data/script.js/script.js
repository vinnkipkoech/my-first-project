console.log('It works')

const base_url = "http://localhost:3000/characters"

fetch(base_url)
  .then(res => console.log(res))
  .then(data => console.log(data))


  // Function Syntax
  // function nameOfFunction() {
  // }

  function displayContent(data) {
    const dataContainer = document.getElementById('data')
    dataContainer.innerHTML = ''

    data.forEach(items => {
        const itemElement = document.createElement('div')
        itemElement.textContent = `ID: ${items.id} Name: ${items.name}`;

        // image
        const imageElement = document.createElement('img')
        imageElement.src = items.image;
        imageElement.alt = items.name;
        imageElement.style.width = "100px"; // Optional: keep it small

        itemElement.appendChild(imageElement);
        dataContainer.appendChild(itemElement);
    });
}