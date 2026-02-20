let ingredients = [];

/* INGREDIENT TAGS */
const ingredientInput = document.getElementById("ingredientInput");
const ingredientsBox = document.getElementById("ingredientsBox");

ingredientInput.addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    e.preventDefault();
    if(ingredientInput.value.trim() === "") return;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.innerText = ingredientInput.value;

    ingredients.push(ingredientInput.value);
    ingredientsBox.insertBefore(tag, ingredientInput);
    ingredientInput.value = "";
  }
});

/* STEPS */
const addStepBtn = document.getElementById("addStepBtn");
const stepsBox = document.getElementById("stepsBox");

addStepBtn.addEventListener("click", function(){
  const input = document.createElement("input");
  input.placeholder = "Enter step";
  stepsBox.appendChild(input);
});

/* IMAGE UPLOAD */
const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("recipeImage");
const preview = document.getElementById("preview");

uploadBox.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if(!file) return;
  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";
});

/* SAVE */
document.getElementById("recipeForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Recipe saved successfully ✅");
});
