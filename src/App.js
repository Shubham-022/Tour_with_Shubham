import React from "react";
import data from "./data";
import { useState } from "react";
import Tours from "./component/Tours";
import Refresh from "./component/Refresh"

const App = () => {

  const [tours, setTours] = useState(data);
  function removeTour(id) {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 py-10">
      <div className="w-full max-w-6xl">
        <Tours tours={tours} removeTour={removeTour} />
        {tours.length === 0 && <Refresh setTours={setTours} data={data} />}
      </div>
    </div>
  )
};

export default App;