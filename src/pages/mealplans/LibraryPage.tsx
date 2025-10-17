import React from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const LibraryPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Recipes Library</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Recipe Name</th>
                            <th>Category</th>
                            <th>Difficulty</th>
                            <th>Created By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_DATA.recipes.map(recipe => (
                            <tr key={recipe.id}>
                                <td>{recipe.name}</td>
                                <td>{recipe.category}</td>
                                <td>{recipe.difficulty}</td>
                                <td>{recipe.createdBy}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};