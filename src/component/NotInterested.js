import React from "react";


const NotInterested = ({ removeTour, id }) => {
    return (
        <div>
            <button
                onClick={() => removeTour(id)}
                className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-2 px-10 rounded-full transition-all duration-300 uppercase tracking-widest text-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
            >
                Not Interested
            </button>
        </div>
    )
}

export default NotInterested;