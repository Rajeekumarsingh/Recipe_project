let food = document.querySelector('.food');

let indian = document.querySelector('#indian');
let canadian = document.querySelector('#canadian');
let american = document.querySelector('#american');
let british = document.querySelector('#british');
let thai = document.querySelector('#thai');
let russian = document.querySelector('#russian');


let recipe;

// fetech data from api

const fetchData = async (area) =>{
    const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await api.json();

    recipe = data.meals;
    console.log("my recipe is: ", recipe);

    showData(recipe);
}
// search by name
const search = ()=>{
    let input = document.querySelector('#search-btn');
    input.addEventListener("keydown", async (event)=>{
        if(event.key === "Enter"){
          let  inputVal = input.value;

            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputVal}`);
            const data = await api.json();

            recipe = data.meals;
            showData(recipe);
        }
    })
}


search();




fetchData('indian');


// show data

let showData = (item) =>{
    food.innerHTML = item.map((meal)=>`
    <div>
        <div> 
        <img src=${meal.strMealThumb} class="img" />
        </div>
        <h5 style="text-align:center ; margin-top:15px">${meal.strMeal}</h5>
     </div>`).join(" ")

}


indian.addEventListener('click', ()=>{
    fetchData('indian');
})

canadian.addEventListener('click', ()=>{
    fetchData('canadian');
})

american.addEventListener("click", ()=>{
    fetchData('american')
})

british.addEventListener('click', ()=>{
    fetchData('british');
})

thai.addEventListener('click', ()=>{
    fetchData('thai');
})

.russian.addEventListener('click', ()=>{
    fetchData('russian');
})