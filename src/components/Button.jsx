import React from 'react'

function Button({ children, onClick }) {
    return (
        <button onClick={onClick} className="flex-1 flex items-center justify-center gap-2 bg-[#C4873D] hover:bg-[#D4944C] text-white font-semibold rounded-full py-3 transition">
            {children}
        </button>
    )
}

export default Button
