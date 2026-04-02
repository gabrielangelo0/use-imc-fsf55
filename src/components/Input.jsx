function Input({ label, placeholder, onChange, value }) {
    return (
        <div className="mb-6">
            <label className="text-sm font-semibold mb-2 block">
                {label}
            </label>
            <input
                type="number"
                onChange={onChange}
                placeholder={placeholder}
                value={value}
                className="w-full bg-[#2A2A32] border border-gray-600 rounded-full px-5 py-3 text-sm text-gray-300 placeholder-gray-500 outline-none focus:border-[#D4944C] transition"
            />
        </div>
    )
}

export default Input