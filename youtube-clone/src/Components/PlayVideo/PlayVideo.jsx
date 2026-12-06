import "./PlayVideo.css";

import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";

import { useState } from "react";
import { API_KEY, value_converter } from "../../data";
import { useEffect } from "react";
import moment from "moment";
import { useParams } from "react-router-dom";

const PlayVideo = () => {
  const { videoId } = useParams();
  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);

  const [videoError, setVideoError] = useState("");
  const [channelError, setChannelError] = useState("");
  const [commentError, setCommentError] = useState("");

  const fetchVideoData = async (signal) => {
    const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    setVideoError("");

    try {
      const response = await fetch(videoDetails_url, { signal: signal });

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const result = await response.json();

      if (!Array.isArray(result.items) || result.items.length === 0) {
        throw new Error("Video not found");
      }

      if (signal.aborted) return;
      setApiData(result.items[0]);
    } catch (error) {
      if (signal.aborted) return;

      console.error("Failed to load video:", error);

      setApiData(null);

      setVideoError("Could not load video details.");
    }
  };

  const fetchOtherData = async (signal) => {
    // fetching Channel data
    const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
    setChannelError("");

    try {
      const response = await fetch(channelData_url, { signal: signal });

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const result = await response.json();

      if (!Array.isArray(result.items) || result.items.length === 0) {
        throw new Error("Channel not found");
      }

      if (signal.aborted) return;
      setChannelData(result.items[0]);
    } catch (error) {
      if (signal.aborted) return;
      console.error("Failed to load channel:", error);

      setChannelData(null);

      setChannelError("Could not load channel details.");
    }

    // fetching Comment data
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=100&order=relevance&videoId=${videoId}&key=${API_KEY}`;
    setCommentError("");

    try {
      const response = await fetch(comment_url, { signal: signal });

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const result = await response.json();

      if (!Array.isArray(result.items)) {
        throw new Error("Invalid comment data");
      }

      if (signal.aborted) return;
      setCommentData(result.items);
    } catch (error) {
      if (signal.aborted) return;
      console.error("Failed to load comments:", error);

      setCommentData([]);

      setCommentError("Could not load comments.");
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    fetchVideoData(controller.signal);

    return () => controller.abort();
  }, [videoId]);

  useEffect(() => {
    const controller = new AbortController();

    if (apiData?.id === videoId) {
      fetchOtherData(controller.signal);
    }

    return () => controller.abort();
  }, [apiData, videoId]);

  return (
    <div className="play-video">
      {videoError && <p role="alert">{videoError}</p>}

      <iframe
        title="YouTube video player"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>
      <div className="play-video-info">
        <p>
          {apiData ? value_converter(apiData.statistics.viewCount) : ""} views
          &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ""}
        </p>
        <div>
          <span>
            <img src={like} alt="" />{" "}
            {apiData ? value_converter(apiData.statistics.likeCount) : ""}
          </span>
          <span>
            <img src={dislike} alt="" />
          </span>
          <span>
            <img src={share} alt="" /> Share
          </span>
          <span>
            <img src={save} alt="" /> Save
          </span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        {channelError && <p role="alert">{channelError}</p>}
        <img
          src={channelData ? channelData.snippet.thumbnails.default.url : ""}
          alt=""
        />
        <div>
          <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
          <span>
            {value_converter(
              channelData ? channelData.statistics.subscriberCount : "",
            )}{" "}
            Subscribers
          </span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="video-description">
        {apiData ? apiData.snippet.description : "Description Here"}
        <hr />
        <h4>
          {apiData ? value_converter(apiData.statistics.commentCount) : ""}{" "}
          Comments
        </h4>

        {commentError && <p role="alert">{commentError}</p>}
        {commentData.map((item) => {
          return (
            <div key={item.id} className="comment">
              <img
                src={item.snippet.topLevelComment.snippet.authorProfileImageUrl}
                alt=""
              />
              <div>
                <h3>
                  {item.snippet.topLevelComment.snippet.authorDisplayName}{" "}
                  <span>
                    {moment(
                      item.snippet.topLevelComment.snippet.publishedAt,
                    ).fromNow()}
                  </span>
                </h3>
                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                <div className="comment-action">
                  <img src={like} alt="" />
                  <span>
                    {value_converter(
                      item.snippet.topLevelComment.snippet.likeCount,
                    )}
                  </span>
                  <img src={dislike} alt="" />
                  <span></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PlayVideo;
