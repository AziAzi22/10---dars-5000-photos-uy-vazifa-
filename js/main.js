const myContainer = document.createElement("div");

async function uyvazifa4() {
  const response = await fetch("https://jsonplaceholder.typicode.com/photos");
  const data = await response.json();
  data.forEach((albumId) => {
    /// create elements
    const myBox = document.createElement("div");
    const myH2 = document.createElement("h2");
    const myP = document.createElement("p");
    const myImgOne = document.createElement("img");
    const myImgTwo = document.createElement("img");
    const myImgs = document.createElement("div");

    //// set attributes
    myContainer.classList.add("container");
    myBox.classList.add("box");
    myImgs.classList.add("imgs");

    //// text content
    myH2.textContent = "ID: " + albumId.id;
    myP.textContent = "  Title: " + albumId.title;
    myImgOne.src = `https://placecats.com/300/200`;
    myImgTwo.src = `https://placecats.com/neo_banana/300/200`;

    //// append

    myImgs.append(myImgOne, myImgTwo);
    myBox.append(myH2, myP, myImgs);
    myContainer.append(myBox);
    document.body.append(myContainer);
  });
}
uyvazifa4();
