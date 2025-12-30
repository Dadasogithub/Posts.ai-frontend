import { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
import { API_ENDPOINTS } from "../config/api";

const PostsContext = createContext();

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const { token } = useAuth();

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  // Fetch user profile
  const fetchUserProfile = useCallback(async () => {
    try {
      const res = await axios.get(API_ENDPOINTS.POSTS.PROFILE, axiosConfig);
      setUserProfile(res.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  }, [token]);

  // Fetch posts with search and pagination
  const fetchPosts = useCallback(async (search = "", page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      params.append('page', page);

      const res = await axios.get(`${API_ENDPOINTS.POSTS.LIST}?${params}`, axiosConfig);
      setPosts(res.data.posts);
      return res.data;
    } catch (error) {
      console.error("Error fetching posts:", error);
      return { posts: [], totalPages: 0, currentPage: 1, total: 0 };
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Create post
  const createPost = useCallback(async (postData) => {
    try {
      const res = await axios.post(API_ENDPOINTS.POSTS.CREATE, postData, axiosConfig);
      // Don't update local state immediately - let the search re-fetch to ensure consistency
      return res.data;
    } catch (error) {
      throw error;
    }
  }, [token]);

  // Update post
  const updatePost = useCallback(async (id, postData) => {
    try {
      const res = await axios.put(API_ENDPOINTS.POSTS.UPDATE(id), postData, axiosConfig);
      // Don't update local state immediately - let the search re-fetch to ensure consistency
      return res.data;
    } catch (error) {
      throw error;
    }
  }, [token]);

  // Delete post
  const deletePost = useCallback(async (id) => {
    try {
      await axios.delete(API_ENDPOINTS.POSTS.DELETE(id), axiosConfig);
      // Don't update local state immediately - let the search re-fetch to ensure consistency
    } catch (error) {
      throw error;
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchUserProfile();
      fetchPosts();
    }
  }, [token, fetchUserProfile, fetchPosts]);

  return (
    <PostsContext.Provider value={{
      posts,
      loading,
      userProfile,
      fetchPosts,
      createPost,
      updatePost,
      deletePost,
      fetchUserProfile
    }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => useContext(PostsContext);