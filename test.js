let searchItems = document.querySelector("#search")
let searchbtn = document.querySelector("#btn")
let itemContainer = document.querySelector(".content")
let statusText = document.querySelector(".status")

async function fetchingData() {

    try {
        let fechData = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchItems.value}`);
        let datas = await fechData.json();
        let dataArr = datas.meals
        console.log(dataArr[2])
        itemContainer.innerHTML = ""

        for (let data of dataArr) {
            statusText.innerText = "Searching Datas..."
            let content = document.createElement("div")
            content.classList = "dataContainer"
            content.innerHTML = `
            <h2 class="dataName">${data.strMeal}</h2>
            <img class ="dataImage"src="${data.strMealThumb}" alt="">
        `

            itemContainer.appendChild(content)
            searchItems.value = ""
        }
        if (itemContainer) {
            statusText.innerText = ""
        }
    } catch {
        statusText.innerText = "Data not Found"
        itemContainer.innerHTML = ""
        searchItems.value = ""
    }



}


searchbtn.addEventListener("click", fetchingData)