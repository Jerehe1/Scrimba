import React, { useRef } from "react"
import Claude from "./ClaudeRecipe/"
import MainList from "./IngredientsList/"


export default function Main(){
const [ingredients, setIngredients] =React.useState([])
const[isShown, setIsShown] = React.useState(false)
const recipeRef = useRef(null);

function getRecipe(){
    setIsShown(prev => !prev)}



function listForm(formData){
    const newIngredient = formData.get("ingredient")
    setIngredients(prev =>[...prev, newIngredient])

}

return (
    <main>
        <form className="add-ingredient-form" action={listForm}>
            <input 
                type="text"
                placeholder="oregano"
                aria-label="Add ingredient"
                name="ingredient"
            />
            <button> Add ingredient</button>
        </form>

        {ingredients.length > 0 && 
        <MainList 
        ingredients={ingredients} 
        recipeToggle={getRecipe} 
        />
        }
        
            
        {isShown && <Claude ingredients={ingredients} refProp={recipeRef} />}
        </main>
    )
}
