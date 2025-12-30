import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Box,
  Alert,
  CircularProgress,
  Fab
} from "@mui/material";
import { Search, Add } from "@mui/icons-material";
import { usePosts } from "../context/PostsContext";
import PostCard from "./PostCard";
import PostForm from "./PostForm";

export default function PostsList() {
  const {
    posts,
    loading,
    fetchPosts,
    createPost,
    updatePost,
    deletePost,
    userProfile
  } = usePosts();

  const [searchTerm, setSearchTerm] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState("");

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPosts(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]); // Removed fetchPosts from dependencies

  const handleCreatePost = async (postData) => {
    setFormLoading(true);
    setError("");
    try {
      await createPost(postData);
      setFormOpen(false);
      // Re-fetch posts to show the new post
      await fetchPosts(searchTerm);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create post");
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdatePost = async (postData) => {
    setFormLoading(true);
    setError("");
    try {
      await updatePost(editingPost._id, postData);
      setFormOpen(false);
      setEditingPost(null);
      // Re-fetch posts to show the updated post
      await fetchPosts(searchTerm);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update post");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(postId);
        // Re-fetch posts to remove the deleted post
        await fetchPosts(searchTerm);
      } catch (err) {
        setError("Failed to delete post");
      }
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setFormOpen(true);
  };

  const handleFormSubmit = (postData) => {
    if (editingPost) {
      handleUpdatePost(postData);
    } else {
      handleCreatePost(postData);
    }
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingPost(null);
    setError("");
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      {/* User Profile Section */}
      {userProfile && (
        <Box sx={{ mb: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="h6" gutterBottom>
            Welcome back, {userProfile.email}!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your posts below. You can create, edit, and delete your own posts.
          </Typography>
        </Box>
      )}

      {/* Search and Create Section */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1, minWidth: 200 }}
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setFormOpen(true)}
          sx={{ minWidth: 140 }}
        >
          Create Post
        </Button>
      </Box>

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Loading State */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4, flex: 1 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Posts List */}
      {!loading && (
        <Box sx={{ flex: 1 }}>
          {posts.length === 0 && searchTerm && (
            <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', my: 8 }}>
              No posts found matching "{searchTerm}"
            </Typography>
          )}

          {posts.length === 0 && !searchTerm && (
            <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', my: 8 }}>
              No posts yet. Create your first post!
            </Typography>
          )}

          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onEdit={handleEditPost}
              onDelete={handleDeletePost}
              isOwner={userProfile && post.author._id === userProfile._id}
            />
          ))}
        </Box>
      )}

      {/* Floating Action Button for Mobile */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: 'fixed', bottom: 16, right: 16, display: { xs: 'flex', md: 'none' } }}
        onClick={() => setFormOpen(true)}
      >
        <Add />
      </Fab>

      {/* Post Form Dialog */}
      <PostForm
        open={formOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        post={editingPost}
        loading={formLoading}
      />
    </Container>
  );
}