import React from 'react'

function Category({ color, label, range, isSelected = false }) {
    return (
        <div className={"flex items-center justify-between border py-2 px-6 rounded-full " + (isSelected == true ? "border-yellow-500" : "border-transparent")}>
            <div className="flex items-center gap-3">
                <span className={"w-3 h-3 rounded-full " + color}></span>
                <p className="text-sm">{label}</p>
            </div>
            <p className="text-sm text-gray-400">{range}</p>
        </div>
    )
}

export default Category
