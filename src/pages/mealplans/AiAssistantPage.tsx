import React, { useState } from 'react';
import { Type } from "@google/genai";
import { ai } from '../../services/gemini';

export const AiAssistantPage = () => {
    const [prompt, setPrompt] = useState('low-carb chicken dinner');
    const [recipe, setRecipe] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
  
    const handleGenerate = async () => {
      if (!prompt) {
        setError('Please enter a recipe idea.');
        return;
      }
      setLoading(true);
      setError('');
      setRecipe(null);
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `Generate a recipe for: ${prompt}. Include a creative recipe name, a list of ingredients with quantities, step-by-step instructions, and an estimated calorie count.`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                recipeName: { type: Type.STRING, description: 'The creative name of the recipe.' },
                description: { type: Type.STRING, description: 'A brief, appealing description of the dish.' },
                calories: { type: Type.NUMBER, description: 'Estimated total calories for the recipe.' },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'List of ingredients with measurements.' },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Step-by-step cooking instructions.' },
              },
              required: ["recipeName", "description", "calories", "ingredients", "instructions"]
            },
          },
        });
  
        let jsonString = response.text.trim();
        // Clean the string if it's wrapped in markdown
        if (jsonString.startsWith("```json")) {
            jsonString = jsonString.substring(7, jsonString.length - 3).trim();
        }
        
        const generatedJson = JSON.parse(jsonString);
        setRecipe(generatedJson);
  
      } catch (e) {
        console.error(e);
        setError('Failed to generate or parse recipe. The format might be invalid. Please try again.');
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <div className="card">
        <div style={{ maxWidth: '800px', margin: 'auto' }}>
          <h3 style={{ marginTop: 0, color: 'var(--accent-primary)' }}>AI Recipe Assistant</h3>
          <p style={{color: 'var(--text-secondary)'}}>Describe the kind of recipe you want to create, and the AI will generate it for you, including ingredients, steps, and calorie counts.</p>
          <textarea
            className="textarea"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., healthy vegan pasta for two people"
            aria-label="Recipe prompt"
          />
          <button className="button" onClick={handleGenerate} disabled={loading}>
            {loading ? 'Generating...' : '✨ Generate Recipe'}
          </button>
          
          {loading && <div className="spinner"></div>}

          {error && <p style={{ color: '#dc3545', marginTop: '1rem' }}>{error}</p>}
          
          {!loading && recipe && (
            <div className="page-content-animation" style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <h2 style={{color: 'var(--accent-primary)'}}>{recipe.recipeName}</h2>
              <p><em>{recipe.description}</em></p>
              <p><strong>Estimated Calories:</strong> {recipe.calories} kcal</p>
              
              <h4 style={{marginBottom: '0.5rem'}}>Ingredients:</h4>
              {Array.isArray(recipe.ingredients) ? (
                  <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                    {recipe.ingredients.map((item: string, index: number) => <li key={index} style={{marginBottom: '0.5rem'}}>{item}</li>)}
                  </ul>
              ) : <p>Ingredients not available.</p>}
    
              <h4 style={{marginBottom: '0.5rem', marginTop: '1.5rem'}}>Instructions:</h4>
              {Array.isArray(recipe.instructions) ? (
                  <ol style={{ paddingLeft: '20px' }}>
                    {recipe.instructions.map((step: string, index: number) => <li key={index} style={{marginBottom: '0.75rem'}}>{step}</li>)}
                  </ol>
              ) : <p>Instructions not available.</p>}
            </div>
          )}
        </div>
      </div>
    );
};