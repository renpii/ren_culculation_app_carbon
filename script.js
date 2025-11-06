let totalS = 0; 
let totalC = 0; 
let fooddata = {};

const categorySelect = document.getElementById("category");
const foodselector = document.getElementById("foodselect");
const foodweight = document.getElementById("foodweight");
const addbtn = document.getElementById("addbtn");
const tbody = document.querySelector('tbody');
const foodtable = document.querySelector("#foodtable tbody");
const totalcarbonhydrate = document.getElementById("totalcarbonhydrate");
const totalcalorie = document.getElementById("totalcalorie");


categorySelect.addEventListener("change", async () => {
    const category = categorySelect.value;

    if (!category) {
        foodselector.innerHTML = `<option value="">カテゴリを選択してください</option>`;
        foodselector.disabled = true;
        return;
    }

    try {
        const res = await fetch(`foods/${category}.json`);
        const currentfoods = await res.json();
        fooddata = currentfoods;

        if (category)
            {foodselector.innerHTML = Object.keys(currentfoods)
            .map(name => `<option value="${name}">${name}</option>`)
            .join("");

        foodselector.disabled = false;}
    } catch (err) {
        console.error(err);
        alert("食品データを読み取れませんでした。");
    }
});

function updatetotal () {
    let sugarsum =0;
    let caloriesum = 0;
    tbody.querySelectorAll('tr').forEach ( row =>{
        const tds = row.querySelectorAll('td');
        sugarsum += parseFloat(tds[2].textContent );
        caloriesum += parseFloat(tds[3].textContent);
    });
    totalS =sugarsum ; 
    totalC = caloriesum;
    totalcarbonhydrate.textContent = totalS.toFixed(1);
    totalcalorie.textContent  = totalC.toFixed(1);
}


addbtn.addEventListener("click", () => {
    const name = foodselector.value;
    const weight = parseFloat(foodweight.value);

    if (!name) {
        alert("食材を選択してください！");
        return;
    }
    if (isNaN(weight) || weight <= 0) {
        alert("量を正しく入力してください！");
        return;
    }

    const data = fooddata[name];
    if (!data) {
        alert("食品データが見つかりません。");
        return;
    }

    const info = data;
    const carbon = (info.carbon * weight) ;
    const calorie = (info.calorie * weight) ;

  
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${name}</td>
        <td>${weight}</td>
        <td>${carbon.toFixed(1)}</td>
        <td>${calorie.toFixed(1)}</td>
        <td><button class="delete-btn">削除</button></td>
    `;
    foodtable.appendChild(row);
    
    updatetotal();

    
    foodselector.value = "";
    foodweight.value = "";

    const deletebtn = row.querySelector(".delete-btn");
    deletebtn.addEventListener("click", () => {
        row.remove();
        updatetotal();
    });
});
