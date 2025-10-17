import React from 'react';
import { ICON_DATA } from '../../constants';

export const Icon = ({ name, size }: { name: string, size?: number }) => {
    const iconData = ICON_DATA[name];
    if (!iconData) {
        // Return a default or empty element if the icon name is not found
        return <svg width={size || 24} height={size || 24} />;
    }
    
    const finalSize = size || iconData.size || 24;
    
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width={finalSize} 
            height={finalSize} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        >
            {iconData.path}
        </svg>
    );
};