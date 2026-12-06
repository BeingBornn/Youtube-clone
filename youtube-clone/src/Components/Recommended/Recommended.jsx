import "./Recommended.css";
import { useState } from "react";
import { API_KEY, value_converter } from "../../data";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;

    setError("");

    try {
      const response = await fetch(relatedVideo_url);

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const result = await response.json();

      if (!Array.isArray(result.items)) {
        throw new Error("Invalid video data received");
      }

      setApiData(result.items);
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
      setApiData([]);
      setError("Could not load recommendations.");
    }
  };

  useEffect(() => {
    fetchData();
  }, [categoryId]);

  return (
    <div className="recommended">
      {error && <p role="alert">{error}</p>}

      {apiData.map((item) => {
        return (
          <Link
            to={`/video/${item.snippet.categoryId}/${item.id}`}
            key={item.id}
            className="side-video-list"
          >
            <img src={item.snippet.thumbnails.medium.url} alt="" />
            <div className="video-info">
              <h4>{item.snippet.title}</h4>
              <p>{item.snippet.channelTitle}</p>
              <p>{value_converter(item.statistics.viewCount)} views</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Recommended;
