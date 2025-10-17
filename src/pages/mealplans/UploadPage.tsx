import React from 'react';

export const UploadPage = () => {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Bulk Upload Recipes</h3>
            <p>Upload a CSV file with recipe data to add multiple recipes at once.</p>
            <div style={{border: '2px dashed var(--border-color)', borderRadius: '10px', padding: '2rem', textAlign: 'center'}}>
                <input type="file" accept=".csv" />
                <p style={{color: 'var(--text-secondary)', marginTop: '1rem'}}>Drag & drop or click to select a file.</p>
            </div>
            <button className="button" style={{marginTop: '1.5rem'}}>Upload</button>
        </div>
    );
};