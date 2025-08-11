import React, { useEffect, useState } from "react";
import { InferenceClient } from "@huggingface/inference";
import ReactMarkdown from "react-markdown";

const HF_ACCESS_TOKEN = import.meta.env.VITE_HF_ACCESS_TOKEN?.toString();
const hf = new InferenceClient(HF_ACCESS_TOKEN); 

const SYSTEM_PROMPT = `You are a professional chef assistant. Given some ingredients, suggest a creative and tasty recipe.`;

export default function Claude({ ingredients, refProp}) {
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

async function getRecipeFromMistral(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");
   

  try {
    const response = await hf.chatCompletion({
      model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredientsString}. What recipe would you recommend?`,
        },
      ],
      max_tokens: 1024,
    });

    
    return response.choices[0].message.content;
  } catch (err) {
    throw new Error(err.message);
  }
}

  useEffect(() => {
    if (ingredients.length === 0) return;

    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getRecipeFromMistral(ingredients);
        setRecipe(result);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [ingredients]);
  useEffect(() => {
     if (recipe && refProp?.current) {
      refProp.current.scrollIntoView({ behavior: "smooth"});
     }
}, [recipe, refProp]);

  return (
    <section ref={refProp} className="suggested-recipe-container">
      <h2>Chef Mixtral Recommends:</h2>
      {loading && <p>Loading your recipe...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading && !error && recipe && (<ReactMarkdown>{recipe}</ReactMarkdown>)}
    </section>
  );
}

