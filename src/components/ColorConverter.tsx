import React, { useState, useEffect } from 'react';
import './ColorConverter.css';

const ColorConverter: React.FC = () => {
    const [hexValue, setHexValue] = useState<string>('');
    const [rgbValue, setRgbValue] = useState<string>('');
    const [backgroundColor, setBackgroundColor] = useState<string>('#ffffff');
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        if (hexValue.length === 7) {
            if (isValidHex(hexValue)) {
                const rgb = hexToRgb(hexValue);
                if (rgb) {
                    setRgbValue(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
                    setBackgroundColor(hexValue);
                    setError(false);
                } else {
                    setError(true);
                    setRgbValue('Ошибка');
                }
            } else {
                setError(true);
                setRgbValue('Ошибка');
            }
        }
    }, [hexValue]);

    const isValidHex = (hex: string): boolean => {
        const hexRegex = /^#[0-9A-F]{6}$/i;
        return hexRegex.test(hex);
    };

    const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16),
            }
            : null;
    };

    const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setHexValue(e.target.value);
    };

    return (
        <div className="converter-container" style={{ backgroundColor }}>
            <div className="converter-form">
                <input
                    type="text"
                    value={hexValue}
                    onChange={handleHexChange}
                    placeholder="#000000"
                    maxLength={7}
                    className="hex-input"
                />
                <div className={`rgb-output ${error ? 'error' : ''}`}>
                    {rgbValue}
                </div>
            </div>
        </div>
    );
};

export default ColorConverter;
