import * as React from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  Typography,
  Alert,
} from "@mui/material";

import {
  CloseRounded,
  SchoolOutlined,
  WorkOutlineRounded,
  SwapHorizRounded,
  AutoAwesomeRounded,
} from "@mui/icons-material";
// import ExchangeRequestForm from './ExchangeRequestForm.jsx';
import ExchangeRequestForm from "./ExchangeRequestsForm";

const API_BASE = "http://localhost:3000";

function formatDate(date) {
  if (!date) return "Present";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Unknown";

  return parsed.toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });
}

export default function UserProfileSheet({ student, onClose }) {
  const [profile, setProfile] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!student?.id) {
      setProfile(null);
      setError("");
      return;
    }

    const controller = new AbortController();

    const fetchPublicProfile = async () => {
      setLoading(true);
      setError("");
      setProfile(null);

      try {
        const token = sessionStorage.getItem("token");

        if (!token) {
          throw new Error("Please log in again.");
        }

        const response = await fetch(
          `${API_BASE}/profile/public/${student.id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "This user profile was not found."
              : `Failed to load profile (${response.status})`,
          );
        }

        const data = await response.json();
        setProfile(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("PUBLIC PROFILE ERROR:", err);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPublicProfile();

    return () => controller.abort();
  }, [student?.id]);

  const offeredSkills = (profile?.skills || []).filter(
    (skill) => skill.skill_type?.toLowerCase() === "offer",
  );

  const wantedSkills = (profile?.skills || []).filter(
    (skill) => skill.skill_type?.toLowerCase() === "learn",
  );

  const experiences = profile?.experiences || [];

  const posts = profile?.posts || [];

  const name = profile?.name || student?.name || "Student";

  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

    const [showExchangeForm, setShowExchangeForm] = React.useState(false);
const exchangeFormRef = React.useRef(null);

React.useEffect(() => {
  if (!showExchangeForm) return;

  const frame = requestAnimationFrame(() => {
    exchangeFormRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  });

  return () => cancelAnimationFrame(frame);
}, [showExchangeForm]);

React.useEffect(() => {
  setShowExchangeForm(false);
}, [student?.id]);

  return (
    <Drawer
      anchor="bottom"
      open={Boolean(student)}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            height: "85dvh",
            maxWidth: 1050,
            width: "100%",
            mx: "auto",
            borderRadius: "24px 24px 0 0",
            overflow: "hidden",
            bgcolor: "background.paper",
          },
        },
      }}
    >
      {/* Fixed top bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, sm: 4 },
          py: 2,
          borderBottom: 1,
          borderColor: "divider",
          flexShrink: 0,
        }}
      >
        <Typography fontWeight={700} fontSize={16}>
          Student Profile
        </Typography>

        <IconButton onClick={onClose} aria-label="Close profile">
          <CloseRounded />
        </IconButton>
      </Box>

      {/* Scrollable profile content */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 300,
            }}
          >
            <CircularProgress />
          </Box>
        ) : error ? (
          <Box sx={{ p: 4 }}>
            <Alert severity="error">{error}</Alert>
          </Box>
        ) : profile ? (
          <>
            {/* Profile banner */}
            <Box
              sx={{
                height: { xs: 110, sm: 150 },
                background:
                  "linear-gradient(120deg, #DCE4FF 0%, #EDE9FE 55%, #F4F1FF 100%)",
              }}
            />

            <Box
              sx={{
                px: { xs: 2.5, sm: 5 },
                pb: 5,
              }}
            >
              {/* Avatar */}
              <Avatar
                sx={{
                  width: 88,
                  height: 88,
                  mt: "-44px",
                  mb: 2,
                  bgcolor: "#5267DF",
                  color: "#fff",
                  fontSize: 28,
                  fontWeight: 700,
                  border: "4px solid",
                  borderColor: "background.paper",
                }}
              >
                {initials}
              </Avatar>

              {/* Personal details */}
              <Typography
                variant="h4"
                fontWeight={800}
                sx={{ letterSpacing: "-0.5px" }}
              >
                {name}
              </Typography>

              {profile.heroline && (
                <Typography
                  color="text.secondary"
                  sx={{ mt: 1, maxWidth: 700 }}
                >
                  {profile.heroline}
                </Typography>
              )}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1,
                  mt: 2,
                }}
              >
                <SchoolOutlined color="action" fontSize="small" />

                <Typography variant="body2" color="text.secondary">
                  {[
                    profile.college,
                    profile.course,
                    profile.branch,
                    profile.current_year
                      ? `Year ${profile.current_year}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "Academic details not provided"}
                </Typography>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Offered skills */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" fontWeight={700}>
                  Skills I Can Teach
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5, mb: 2 }}
                >
                  Skills this student can share with others.
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {offeredSkills.length > 0 ? (
                    offeredSkills.map((skill, index) => (
                      <Chip
                        key={`${skill.skill_name}-${index}`}
                        label={
                          skill.self_rating != null
                            ? `${skill.skill_name} · ${skill.self_rating}/5`
                            : skill.skill_name
                        }
                        variant="outlined"
                        color="primary"
                        sx={{ borderRadius: 2 }}
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No teaching skills added yet.
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* Wanted skills */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" fontWeight={700}>
                  Skills I Want to Learn
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5, mb: 2 }}
                >
                  Topics this student is interested in learning.
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {wantedSkills.length > 0 ? (
                    wantedSkills.map((skill, index) => (
                      <Chip
                        key={`${skill.skill_name}-${index}`}
                        label={skill.skill_name}
                        sx={{
                          borderRadius: 2,
                          bgcolor: "action.hover",
                        }}
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No learning skills added yet.
                    </Typography>
                  )}
                </Box>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Experience section */}
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <WorkOutlineRounded color="primary" />

                  <Typography variant="h6" fontWeight={700}>
                    Experience
                  </Typography>
                </Box>

                {experiences.length > 0 ? (
                  experiences.map((experience, index) => (
                    <Box
                      key={experience.experience_id || index}
                      sx={{
                        display: "flex",
                        gap: 2,
                        mb: 3,
                      }}
                    >
                      <Avatar
                        variant="rounded"
                        sx={{
                          bgcolor: "action.hover",
                          color: "primary.main",
                        }}
                      >
                        <WorkOutlineRounded />
                      </Avatar>

                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700}>
                          {experience.designation}
                        </Typography>

                        <Typography variant="body2">
                          {experience.organisation}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block", mt: 0.5 }}
                        >
                          {formatDate(experience.start_date)}
                          {" — "}
                          {formatDate(experience.end_date)}
                        </Typography>

                        {experience.description && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1 }}
                          >
                            {experience.description}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No experiences added yet.
                  </Typography>
                )}
              </Box>

              {/* Community Activity */}
              <Divider sx={{ my: 4 }} />

              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Recent Activity
                </Typography>

                {posts.length > 0 ? (
                  posts.map((post) => (
                    <Box
                      key={post.post_id}
                      sx={{
                        border: 1,
                        borderColor: "divider",
                        borderRadius: 3,
                        p: 2.5,
                        mb: 2,
                        bgcolor: "background.paper",
                      }}
                    >
                      {/* Post author */}
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                      >
                        <Avatar sx={{ bgcolor: "#5267DF" }}>{initials}</Avatar>

                        <Box>
                          <Typography fontWeight={700}>{name}</Typography>

                          <Typography variant="caption" color="text.secondary">
                            {new Date(post.created_at).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Post content */}
                      <Typography
                        variant="body2"
                        sx={{ mt: 2, whiteSpace: "pre-wrap" }}
                      >
                        {post.post_content}
                      </Typography>

                      {/* Optional media */}
                      {post.media_link && (
                        <Box
                          component="img"
                          src={post.media_link}
                          alt="Post attachment"
                          sx={{
                            width: "100%",
                            maxHeight: 400,
                            objectFit: "contain",
                            borderRadius: 2,
                            mt: 2,
                          }}
                        />
                      )}
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No posts shared yet.
                  </Typography>
                )}
              </Box>
            </Box>
            {showExchangeForm && (
  <Box
    ref={exchangeFormRef}
    sx={{
      mt: 3,
      mb: 4,
      scrollMarginTop: 24,
    }}
  >
    <ExchangeRequestForm
      receiverId={profile.user_id}
      receiverName={profile.name}
      receiverSkills={profile.skills || []}
      onCancel={() => setShowExchangeForm(false)}
      onSuccess={() => {}}
    />
  </Box>
)}
          </>
          
        ) : null}
      </Box>

      {/* Bottom action area */}
      {profile && !loading && (
        <Box
          sx={{
            px: { xs: 2.5, sm: 5 },
            py: 2,
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            flexShrink: 0,
          }}
        >
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={() => setShowExchangeForm(true)}
            startIcon={<SwapHorizRounded />}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              py: 1.2,
            }}
          >
            Request Skill Exchange
          </Button>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              textAlign: "center",
              mt: 1,
            }}
          >
            Exchange requests will be connected next.
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
