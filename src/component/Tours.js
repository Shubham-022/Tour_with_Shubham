import React from "react";
import Tour from "./Tour";

const Tours = ({ tours, removeTour }) => {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-5xl font-bold mb-8 text-center text-gray-800 relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-1 after:bg-blue-500 after:rounded-full">
        Plan With Shubham
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4 w-full items-start auto-rows-auto">
        {tours.map((tour) => {
          return <Tour key={tour.id} tour={tour} removeTour={removeTour} />
        })}
      </div>
    </div>
  )
}
export default Tours;