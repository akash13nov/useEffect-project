import React, { useEffect, useState } from "react";
import axios from "axios";
import Disney from "./components/Disney";

const App = () => {
  const [disneyChar, setDisneyChar] = useState([]);
  const getData = async () => {
    const response = await axios.get(
      "https://api.disneyapi.dev/character?pageSize=10"
    );
    const filteredData = response.data.data.map(
      ({ imageUrl, name, films, tvShows, videoGames }) => ({
        imageUrl,
        name,
        films,
        tvShows,
        videoGames,
      })
    );

    setDisneyChar(filteredData);
  };
  useEffect(function () {
    getData();
  }, []);
  return (
    <div className="w-full min-h-screen bg-sky-400 flex flex-wrap items-center justify-center flex-col gap-2 p-6">
      {disneyChar.map((char, idx) => (
        <div key={idx}>
          <Disney char={char} />
        </div>
      ))}
    </div>
  );
};

export default App;
