import { useEffect, useState } from "react";
import AddPost from "./AddPost";
import Post from "./Post";
import { useQuery } from "@tanstack/react-query";
import { getAllPost } from "../Services/postApis";

export default function Home() {

  // const {data, error, isLoading} = useQuery(['posts'], getAllPost);
  const {data, error, isError,isLoading} = useQuery({
    queryKey: ['posts'], 
    queryFn: getAllPost,
    // 1000 -> ثانيه 
    staleTime: 1000 * 60
  });

  if (isLoading) return <div>Loadding .... </div>
  if (isError) return <div> Error 🚫 {error.message}</div>

  return (
    <div className=" bg-gray-50 h-full p-10 flex flex-col gap-1">
      <AddPost />
      {data.length <= 0 && <p>MT NO POST YET</p>}
      {data.map((post, i) => <Post key={i} post={post} />)}
    </div>
  )
}
