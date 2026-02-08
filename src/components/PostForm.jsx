import axios from "axios";
import { useState } from "react";

const PostForm = () => {
  const  [title, setTitle] = useState("");
  const [albumId, setAlbumId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // const newPhoto = {
    //   title: title,
    //   albumId: parseInt(albumId),
    // };

    axios.post("http://localhost:5000/photos",{
        title: title,
        albumId: parseInt(albumId),
    })
 
      .then((response) => {
        console.log("Data submitted:", response.data);
      })
      .catch((error) => {
        console.error("Error submitting data:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div>
        <label>Album ID:</label>
        <input
          type="number"
          value={albumId}
          onChange={(e) => setAlbumId(e.target.value)}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default PostForm;
