import React from "react"

const Refresh = ({ setTours, data }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] bg-white p-10 rounded-xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">No Tours Left</h2>
            <button
                onClick={() => setTours(data)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
                Refresh
            </button>
        </div>
    )
}
export default Refresh;