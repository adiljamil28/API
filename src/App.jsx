import axios from "axios";
import { useEffect, useState } from "react";
import PostForm from "./components/PostForm";

const Axios = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(0); // current page
  const perPage = 20; // records per page

  const getData = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/albums/1/photos")
      .then((response) => {
        setPhotos(response.data); // Handle both cases
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  const start = page * perPage;
  const end = start + perPage;
  const displayPhotos = photos.slice(start, end);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Album Photos (Page {page + 1})</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {displayPhotos.map((photo) => (
          <div
            key={photo.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "150px",
              borderRadius: "6px",
            }}
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              style={{ width: "100%", borderRadius: "4px" }}
            />
            <h4 style={{ fontSize: "12px", margin: "6px 0" }}>
              Album ID: {photo.albumId}
            </h4>
            <p style={{ fontSize: "12px" }}>ID: {photo.id}</p>
            <p style={{ fontSize: "12px" }}>{photo.title}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 0}
          style={{ marginRight: "10px", padding: "6px 12px" }}
        >
          Prev
        </button>

        <button
          onClick={() => setPage(page + 1)}
          disabled={end >= photos.length}
          style={{ padding: "6px 12px" }}
        >
          Next
        </button>
      </div>

      <PostForm />
    </div>
  );
};

export default Axios;
