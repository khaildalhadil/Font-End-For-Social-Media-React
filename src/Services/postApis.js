import axios from "axios";

export async function getAllPost() {
  const res = await fetch("https://localhost:7291/api/post");
  // if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
}

export async function addPost(post) {
  const userPost = {
      Name: "Khalid", 
      Message: message
    }
  const newPost = await axios.post("https://localhost:7291/api/post", post);
}