import { useEffect } from "react";
import "./Feed.css";
import { Link } from "react-router-dom";
import { API_KEY, value_converter } from "../../data.js";
import { useState } from "react";
import moment from "moment";

const Feed = ({ category }) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const fectchData = async () => {
    const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
    setError("");

    try {
      const response = await fetch(videoList_url);

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const result = await response.json();

      if (!Array.isArray(result.items)) {
        throw new Error("Invalid video data received");
      }

      setData(result.items);
    } catch (error) {
      console.error("Failed to fetch videos:", error);
      setData([]);
      setError("Could not load videos. Please try again later.");
    }
  };

  useEffect(() => {
    fectchData();
  }, [category]);

  return (
    <div className="feed">

      {error && <p role="alert">{error}</p>}
      
      {data.map((item) => {
        return (
          <Link
            key={item.id}
            to={`video/${item.snippet.categoryId}/${item.id}`}
            className="card"
          >
            <img src={item.snippet.thumbnails.medium.url} alt="" />
            <h2>{item.snippet.title}</h2>
            <h3>{item.snippet.channelTitle}</h3>
            <p>
              {value_converter(item.statistics.viewCount)} views &bull;{" "}
              {moment(item.snippet.publishedAt).fromNow()}{" "}
            </p>
          </Link>
        );
      })}
    </div>
  );
};

export default Feed;
