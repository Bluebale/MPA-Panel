import React from 'react';
import { MOCK_DATA } from '../../data/mockData';
import { Icon } from '../../components/common/Icon';

const ImageManager = ({ label, currentImage, placeholder }: { label: string, currentImage: string | null, placeholder: string }) => {
    const styles = {
        container: {
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            backgroundColor: 'var(--background-secondary)',
        } as React.CSSProperties,
        preview: {
            width: '64px',
            height: '64px',
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)',
            fontSize: '0.8rem',
            textAlign: 'center' as 'center',
        } as React.CSSProperties,
        previewImage: {
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain' as 'contain',
        },
        actions: {
            display: 'flex',
            gap: '0.5rem',
        } as React.CSSProperties,
        actionButton: {
            background: 'var(--background-primary)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 500,
            transition: 'background-color 0.2s, color 0.2s',
        } as React.CSSProperties,
    };

    return (
        <div className="form-group">
            <label>{label}</label>
            <div style={styles.container}>
                <div style={styles.preview}>
                    {currentImage ? <img src={currentImage} alt={label} style={styles.previewImage}/> : <span>{placeholder}</span>}
                </div>
                <div style={styles.actions}>
                    <button className="button" style={{backgroundColor: 'var(--background-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)'}}>
                        <Icon name="UPLOAD" size={16} /> Change
                    </button>
                    {currentImage && 
                        <button className="button" style={{backgroundColor: 'var(--background-primary)', color: '#dc3545', border: '1px solid var(--border-color)'}}>
                            <Icon name="TRASH" size={16} /> Delete
                        </button>
                    }
                </div>
            </div>
        </div>
    );
};


export const GeneralPage = () => {
    const { settings } = MOCK_DATA;
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>General Settings</h3>
            <div className="form-group">
                <label htmlFor="site-name">Site Name</label>
                <input id="site-name" type="text" className="input" defaultValue={settings.general.siteName} />
            </div>

            <ImageManager 
                label="Logo"
                currentImage="https://i.imgur.com/3Z4Q5g6.png"
                placeholder="No logo"
            />

            <ImageManager 
                label="Favicon"
                currentImage="https://i.imgur.com/3Z4Q5g6.png"
                placeholder="No favicon"
            />
            
            <div className="form-group">
                <label>
                    <input type="checkbox" defaultChecked={settings.general.maintenanceMode} style={{ marginRight: '0.5rem' }} />
                    Enable Maintenance Mode
                </label>
            </div>
            <button className="button">Save Settings</button>
        </div>
    );
};