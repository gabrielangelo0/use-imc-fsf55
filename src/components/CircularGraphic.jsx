import React from 'react'

function CircularGraphic({ imc = "-" }) {
    return (
        <div className="relative flex items-center justify-center mb-6">
            <svg width="180" height="180" viewBox="0 0 180 180">
                <circle
                    cx="90"
                    cy="90"
                    r="78"
                    fill="none"
                    stroke="#2A2A32"
                    strokeWidth="8"
                />
                <circle
                    cx="90"
                    cy="90"
                    r="78"
                    fill="none"
                    stroke="#4A4A52"
                    strokeWidth="8"
                    strokeDasharray="490"
                    strokeDashoffset="245"
                    strokeLinecap="round"
                    transform="rotate(-90 90 90)"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold text-gray-400">{imc}</span>
                <span className="text-sm text-gray-500 mt-1">IMC</span>
            </div>
        </div>
    )
}

export default CircularGraphic
