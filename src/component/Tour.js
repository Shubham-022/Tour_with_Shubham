import React from "react";
import NotInterested from "./NotInterested";
import { useState } from "react";


const Tour = ({ tour, removeTour }) => {
    const [readmore, setReadmore] = useState(false);
    const description = readmore ? tour.info : tour.info.substring(0, 200) + "....";
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col transform hover:-translate-y-1 transition-transform group">

            <div className="relative overflow-hidden">
                <img src={tour.image} alt={tour.name} className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500" />
                <p className="absolute top-4 right-4 bg-green-500 text-white font-bold py-1 px-3 rounded-md shadow-md z-10">
                    {tour.price}
                </p>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">{tour.name}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    {description}
                    <span
                        onClick={() => setReadmore(!readmore)}
                        className="text-blue-500 cursor-pointer ml-2 hover:text-blue-700 font-semibold underline decoration-transparent hover:decoration-blue-500 transition-all"
                    >
                        {readmore ? "Show Less" : "Show More"}
                    </span>
                </p>
                <div className="mt-auto flex justify-center pt-4">
                    <NotInterested removeTour={removeTour} id={tour.id} />
                </div>
            </div>

        </div>
    )
}
export default Tour;