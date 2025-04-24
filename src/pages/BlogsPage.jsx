// import React, { useEffect } from "react";
import { useLoaderData } from "react-router";

const BlogsPage = () => {
  const data = useLoaderData();
  // console.log(data);

  // useEffect(()=>{
  //   const blogs=data.map((blog)=>)
  // })
  return (
    <div className="text-center my-10 sm:w-10/12 w-11/12 mx-auto">
      <h1 className="text-3xl font-bold">Blogs</h1>
      <p className="text-gray-500">Let's explore a bit about our service.</p>
      <div className="text-start ">
        {data.map((blog) => (
          <div key={blog.id}>
            <div className="bg-white my-8 rounded-xl p-4">
              <h1 className="sm:text-xl text-sm font-semibold">
                {blog.question}
              </h1>
              <p className="border border-dashed border-gray-300 my-3"></p>
              <p className="text-blue-700">Answer :</p>
              <p>{blog.answer}</p>
            </div>
          </div>
        ))}
      </div>
      <h1>hello blog</h1>
    </div>
  );
};

export default BlogsPage;
