import { createContext, useReducer, useState } from "react";
const DEFAULT_CONTEXT_VALUE = {
  postList: [],
  addpost: () => { },
  deletepost: () => { },
  editpost: () => { },
};
export const PostListContext = createContext(DEFAULT_CONTEXT_VALUE);

const postListReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_POST':
      return [...state, action.payload];
    case 'DELETE_POST':
      return state.filter(post => post.id !== action.payload);
    case 'EDIT_POST':
      return state.map(post => post.id === action.payload.id ? action.payload : post);
    default:
      return state;
  }
};

export default function PostListProvider({ children }) {
  const [postList, dispatchPostList] = useReducer([postListReducer, { postList: [], addpost, deletepost, editpost }]);

  const addpost = (post) => { };
  const deletepost = (postId) => { };
  const editpost = (postId, updatedPost) => { };
  return (
    <PostListContext.Provider value={{ postList: postList, addpost: addpost, deletepost: deletepost, editpost: editpost }}>
      {children}
    </PostListContext.Provider>
  );
};

