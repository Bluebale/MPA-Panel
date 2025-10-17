import React from 'react';

export const CreateThemePage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Create/Upload Theme</h3>
            <p>Design a new theme or upload an existing theme file.</p>
             <div className="form-group">
                <label htmlFor="theme-name">Theme Name</label>
                <input id="theme-name" type="text" className="input" placeholder="e.g., Spring Pastel" />
            </div>
            <button className="button">Save Theme</button>
        </div>
    );
};