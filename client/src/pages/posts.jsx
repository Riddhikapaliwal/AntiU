
import * as React from "react";
import { useNavigate } from "react-router";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  ArrowBackRounded,
  FeedOutlined,
  RefreshRounded,
} from "@mui/icons-material";

import AppTheme from "../shared-theme/AppTheme";
import PostComposer from "../components/PostComposer";

const API_BASE = "http://localhost:3000";

// Existing backend endpoints
const FEED_URL = `${API_BASE}/home/feed`;
const CREATE_POST_URL = `${API_BASE}/home/addPost`;

// Generate initials from name
function initialsFor(name) {
  return (name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

// Format post date
function dateFor(value) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
}

// Individual community post
function PostCard({ post }) {
  const name = post.name?.trim() || "Unknown user";

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2.5, sm: 3 },
          "&:last-child": { pb: 3 },
        }}
      >
        {/* Author Information */}
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
        >
          <Avatar
            sx={{
              bgcolor: "#DBEAFE",
              color: "#303B60",
              fontWeight: 700,
              width: 46,
              height: 46,
            }}
          >
            {initialsFor(name)}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Typography fontWeight={700}>
              {name}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {[
                post.college,
                dateFor(post.created_at),
              ]
                .filter(Boolean)
                .join(" · ")}
            </Typography>
          </Box>
        </Stack>

        {/* Post Content */}
        <Typography
          sx={{
            mt: 2.5,
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            lineHeight: 1.7,
          }}
        >
          {post.post_content}
        </Typography>

        {/* Optional Post Image */}
        {post.media_link && (
          <Box
            component="img"
            src={post.media_link}
            alt="Community post attachment"
            loading="lazy"
            sx={{
              width: "100%",
              maxHeight: 440,
              objectFit: "contain",
              mt: 2,
              borderRadius: 2,
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}

// Main posts page
function PostsContent() {
  const navigate = useNavigate();

  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [feedError, setFeedError] = React.useState("");

  // LinkedIn-style composer
  const [composerOpen, setComposerOpen] = React.useState(false);

  const [success, setSuccess] = React.useState("");

  // Fetch community posts
  const fetchPosts = React.useCallback(async (signal) => {
    setLoading(true);
    setFeedError("");

    try {
      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(FEED_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        ...(signal ? { signal } : {}),
      });

      if (!response.ok) {
        throw new Error(
          `Unable to fetch posts (${response.status}).`
        );
      }

      const data = await response.json();

      if (!signal?.aborted) {
        setPosts(
          Array.isArray(data.post) ? data.post : []
        );
      }

    } catch (error) {
      if (
        error.name !== "AbortError" &&
        !signal?.aborted
      ) {
        console.error("POST FEED ERROR:", error);
        setFeedError(error.message);
      }

    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Load posts when page opens
  React.useEffect(() => {
    const controller = new AbortController();

    fetchPosts(controller.signal);

    return () => controller.abort();
  }, [fetchPosts]);

  // Publish a new post
  const handlePublishPost = async (payload) => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      throw new Error("Please log in again.");
    }

    const response = await fetch(CREATE_POST_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();

      throw new Error(
        `Could not publish post (${response.status}). ${errorText}`
      );
    }

    setSuccess("Your post was published successfully!");

    // Fetch latest posts after publishing
    await fetchPosts();
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "background.default",
        py: { xs: 2, md: 5 },
        px: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          maxWidth: 850,
          mx: "auto",
        }}
      >

        {/* Back Navigation */}
        <Button
          startIcon={<ArrowBackRounded />}
          onClick={() => navigate("/home")}
          sx={{
            textTransform: "none",
            mb: 3,
          }}
        >
          Back to Home
        </Button>

        {/* Page Heading */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{
            xs: "stretch",
            sm: "center",
          }}
          gap={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              letterSpacing="-0.7px"
            >
              Community Posts
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              Share what you're learning.
              Discover what others are building.
            </Typography>
          </Box>

          {/* Add a Post Button */}
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={() => setComposerOpen(true)}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              flexShrink: 0,
            }}
          >
            Add a Post
          </Button>
        </Stack>

        {/* Quick Post Composer */}
        <Card
          variant="outlined"
          sx={{
            borderRadius: 3,
            mb: 3,
          }}
        >
          <CardContent
            sx={{
              p: 2.5,
              "&:last-child": { pb: 2.5 },
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <Avatar
                sx={{ bgcolor: "primary.main" }}
              >
                Y
              </Avatar>

              <Button
                onClick={() => setComposerOpen(true)}
                fullWidth
                variant="outlined"
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  borderRadius: 5,
                  color: "text.secondary",
                  py: 1.2,
                }}
              >
                Write a post. Share your progress...
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Success Message */}
        {success && (
          <Alert
            severity="success"
            onClose={() => setSuccess("")}
            sx={{ mb: 2 }}
          >
            {success}
          </Alert>
        )}

        {/* Community Feed Heading */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
          >
            Latest from the community
          </Typography>

          <IconButton
            aria-label="Refresh posts"
            onClick={() => fetchPosts()}
            disabled={loading}
          >
            <RefreshRounded />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        {/* Community Feed */}
        {loading ? (
          <Box
            sx={{
              py: 7,
              textAlign: "center",
            }}
          >
            <CircularProgress />
          </Box>
        ) : feedError ? (
          <Alert
            severity="error"
            action={
              <Button
                onClick={() => fetchPosts()}
                color="inherit"
                size="small"
              >
                Retry
              </Button>
            }
          >
            {feedError}
          </Alert>
        ) : posts.length === 0 ? (
          <Box
            sx={{
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              textAlign: "center",
              py: 7,
            }}
          >
            <FeedOutlined
              sx={{
                fontSize: 44,
                color: "text.secondary",
              }}
            />

            <Typography
              fontWeight={700}
              sx={{ mt: 1 }}
            >
              No posts yet
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Be the first to share something
              with the community.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {posts.map((post) => (
              <PostCard
                key={post.post_id}
                post={post}
              />
            ))}
          </Stack>
        )}

        {/* LinkedIn-Style Post Composer */}
        <PostComposer
          open={composerOpen}
          onClose={() => setComposerOpen(false)}
          onPublish={handlePublishPost}
        />

      </Box>
    </Box>
  );
}

// Apply existing LoopOUT theme
export default function Posts(props) {
  return (
    <AppTheme {...props}>
      <PostsContent />
    </AppTheme>
  );
}
