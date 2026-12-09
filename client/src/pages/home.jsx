import * as React from "react";
import { useNavigate, useLocation } from "react-router";
import UserProfileSheet from "../components/UserProfileSheet";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";

import {
  HomeRounded,
  ArticleRounded ,
  PersonOutlineRounded,
  PsychologyOutlined,
  SwapHorizRounded,
  ChatBubbleOutlineRounded,
  BookmarkBorderRounded,
  SearchRounded,
  NotificationsNoneRounded,
  MenuRounded,
  AddRounded,
  MoreHorizRounded,
  TrendingUpRounded,
  AutoAwesomeRounded,
  ArrowForwardRounded,
  CloseRounded,
  PersonPinCircle,
} from "@mui/icons-material";

import { useTheme } from "@mui/material/styles";
import AppTheme from "../shared-theme/AppTheme";
import ColorModeIconDropdown from "../shared-theme/ColorModeIconDropdown";

const drawerWidth = 245;

const categories = [
  "All",
  "Development",
  "Design",
  "Programming",
  "Creative",
  "Out of league",
  "Weird",
];

const navigation = [
  { label: "Home", icon: <HomeRounded />, path: "/home" },
  {label : "Posts", icon:<ArticleRounded />, path:"/posts"},
  
  // { label: 'My Skills', icon: <PsychologyOutlined />, path: '/profileSetup#skills' },
  { label: "Exchanges", icon: <SwapHorizRounded />, path: "/exchanges" },
{
    label: "My Profile",
    icon: <PersonOutlineRounded />,
    path: "/profileSetup",
  },
  { label: "Messages", icon: <ChatBubbleOutlineRounded />, disabled: true },
  { label: "Saved People", icon: <BookmarkBorderRounded />, disabled: true },
];

function Sidebar({ onNavigate }) {
  const location = useLocation();

  const isSelected = (item) => {
    if (!item.path || item.disabled) return false;
    if (item.path === "/profileSetup") {
      return (
        location.pathname === "/profileSetup" && location.hash !== "#skills"
      );
    }
    return location.pathname === item.path;
  };
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 3, py: 3 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: 800, letterSpacing: "-1px" }}
        >
          Loop<span style={{ color: "#5267DF" }}>OUT</span>
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Learn together. Grow together.
        </Typography>
      </Box>

      <Divider />

      <Box sx={{ px: 2, py: 2 }}>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ px: 1.5, fontWeight: 700 }}
        >
          Workspace
        </Typography>

        <List sx={{ mt: 1 }}>
          {navigation.map((item) => (
            <ListItemButton
              key={item.label}
              disabled={Boolean(item.disabled)}
              selected={isSelected(item)}
              onClick={() => onNavigate?.(item.path)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                "&.Mui-selected": {
                  backgroundColor: "action.selected",
                  color: "primary.main",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "action.selected",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isSelected(item) ? "primary.main" : "text.secondary",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: isSelected(item) ? 700 : 500,
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <Box sx={{ mt: "auto", p: 2 }}>
        <Button
          size="small"
          fullWidth
          variant="contained"
          onClick={() => onNavigate?.("/login")}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
}

function StudentCard({ student, onViewProfile }) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        transition: "0.2s",
        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-3px)",
          boxShadow: 2,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 52,
              height: 52,
              bgcolor: student.color,
              color: "#303B60",
              fontWeight: 700,
            }}
          >
            {student.avatar}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={700} noWrap>
              {student.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {student.year} · {student.branch}
            </Typography>
          </Box>

          <IconButton size="small">
            <MoreHorizRounded />
          </IconButton>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2, minHeight: 40 }}
        >
          {student.headline}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="caption" color="text.secondary" fontWeight={700}>
          CAN TEACH
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7, mt: 1 }}>
          {student.skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              size="small"
              variant="outlined"
              sx={{ borderRadius: 1.5 }}
            />
          ))}
        </Box>

        <Box sx={{ mt: 2 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={700}>
            WANTS TO LEARN
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7, mt: 1 }}>
            {student.wants.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                size="small"
                sx={{
                  borderRadius: 1.5,
                  bgcolor: "action.hover",
                }}
              />
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2.5,
            gap: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {student.mutual} mutual connections
          </Typography>

          <Button
            size="small"
            variant="contained"
            onClick={() => onViewProfile(student)}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            View profile
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

function ActivitySidebar() {
  const navigate = useNavigate();
  const [requests, setRequests] = React.useState([]);

  React.useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/exchange/received",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to load requests");
        }

        const data = await response.json();

        setRequests(
          data.filter((request) => request.status === "pending").slice(0, 2),
        );
      } catch (error) {
        console.error(error);
      }
    };

    fetchRequests();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography fontWeight={700}>Exchange requests</Typography>
          <Badge badgeContent={requests.length} color="primary" />
        </Box>

        {requests.map((request) => (
          <Box key={request.sender_name} sx={{ mt: 2 }}>
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
              <Avatar sx={{ width: 38, height: 38 }}>{request.avatar}</Avatar>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography fontSize={13} fontWeight={700}>
                  {request.sender_name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {request.requested_skill}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 1, mt: 1.5 }}>
              <Button
                size="small"
                variant="contained"
                fullWidth
                sx={{ textTransform: "none" }}
              >
                Accept
              </Button>
              <Button
                size="small"
                variant="outlined"
                fullWidth
                sx={{ textTransform: "none" }}
              >
                Decline
              </Button>
            </Box>
            {request.sender_name !== "Kabir Jain" && <Divider sx={{ mt: 2 }} />}
          </Box>
        ))}

        <Button
          fullWidth
          endIcon={<ArrowForwardRounded />}
          sx={{ mt: 2, textTransform: "none" }}
          onClick={() => navigate("/exchanges")}
        >
          View all requests
        </Button>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <TrendingUpRounded color="primary" />
          <Typography fontWeight={700}>skills</Typography>
        </Box>

        {["React.js", "UI/UX Design", "Python", "Video Editing"].map(
          (skill, index) => (
            <Box
              key={skill}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                py: 1.5,
                borderBottom: index === 3 ? 0 : 1,
                borderColor: "divider",
              }}
            >
              <Typography fontSize={14}>{skill}</Typography>
              <Typography variant="caption" color="text.secondary">
                #{index + 1}
              </Typography>
            </Box>
          ),
        )}
      </Paper>

      <Paper
        variant="outlined"
        sx={{
          p: 2.5,
          borderRadius: 3,
          bgcolor: "action.hover",
          border: 0,
        }}
      >
        <AutoAwesomeRounded color="primary" />
        <Typography fontWeight={700} sx={{ mt: 1 }}>
          Your next opportunity
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Find someone who can teach you a skill you've always wanted to learn.
        </Typography>
        <Button
          endIcon={<ArrowForwardRounded />}
          sx={{ mt: 1, textTransform: "none", px: 0 }}
        >
          Explore skills
        </Button>
      </Paper>
    </Box>
  );
}

function HomeContent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [selectedStudent, setSelectedStudent] = React.useState(null);
  const [posts, setPosts] = React.useState([]);
  const [students, setStudents] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const fetchHomeFeed = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:3000/home/feed", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch home feed");
        }

        const data = await response.json();
        console.log("Posts from backend:", data.post);

        setPosts(data.post || []);

        const formattedStudents = (data.skillCards || []).map((user) => {
          const userSkills = user.skills || [];

          return {
            id: user.user_id,
            name: user.name,
            year: user.current_year,
            branch: user.branch,
            headline: user.heroline || "",

            avatar:
              user.name
                ?.split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")
                .toUpperCase() || "U",

            color: "#DBEAFE",

            skills: userSkills
              .filter((skill) => skill.skill_type?.toLowerCase() === "offer")
              .map((skill) => skill.skill_name),

            wants: userSkills
              .filter((skill) => skill.skill_type?.toLowerCase() === "learn")
              .map((skill) => skill.skill_name),

            mutual: 0,
          };
        });

        setStudents(formattedStudents);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeFeed();
  }, []);

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.headline.toLowerCase().includes(searchText) ||
      student.skills.some((skill) => skill.toLowerCase().includes(searchText));

    const matchesCategory =
      category === "All" ||
      (category === "Development" &&
        student.skills.some((s) =>
          ["React", "Node.js", "MongoDB", "Frontend Development"].includes(s),
        )) ||
      (category === "Design" &&
        student.skills.some((s) =>
          ["Figma", "UI/UX", "Prototyping", "Graphic Design"].includes(s),
        )) ||
      (category === "Programming" &&
        student.skills.some((s) =>
          ["C++", "DSA", "Python", "Problem Solving"].includes(s),
        )) ||
      (category === "Creative" &&
        student.skills.some((s) =>
          ["Illustration", "Canva", "Graphic Design"].includes(s),
        ));

    return matchesSearch && matchesCategory;
  });

  const navigate = useNavigate();

  const handleNavigation = (path) => {
    if (!path) return;
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <CssBaseline />

      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: 1,
              borderColor: "divider",
            },
          }}
        >
          <Sidebar onNavigate={handleNavigation} />
        </Drawer>
      )}

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth },
        }}
      >
        <Sidebar onNavigate={handleNavigation} />
      </Drawer>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Toolbar sx={{ gap: 2 }}>
            {isMobile && (
              <IconButton onClick={() => setMobileOpen(true)}>
                <MenuRounded />
              </IconButton>
            )}

            <Typography
              sx={{ display: { xs: "block", md: "none" }, fontWeight: 800 }}
            >
              Loop<span style={{ color: "#5267DF" }}>OUT</span>
            </Typography>

            <Box sx={{ flex: 1 }} />

            <ColorModeIconDropdown />

            <IconButton>
              <Badge color="error" variant="dot">
                <NotificationsNoneRounded />
              </Badge>
            </IconButton>

            <Avatar sx={{ width: 36, height: 36, bgcolor: "primary.main" }}>
              Y
            </Avatar>
          </Toolbar>
        </AppBar>

        <Box
          sx={{
            maxWidth: 1600,
            mx: "auto",
            p: { xs: 2, sm: 3, lg: 4 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, 1fr)",
                lg: "minmax(0, 2.1fr) minmax(260px, 0.9fr)",
                xl: "minmax(0, 2fr) minmax(280px, 0.85fr)",
              },
              gap: 3,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h4" fontWeight={800} letterSpacing="-1px">
                Discover people.
              </Typography>
              <Typography
                variant="h4"
                fontWeight={400}
                color="text.secondary"
                letterSpacing="-1px"
              >
                Discover skills.
              </Typography>

              <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                Connect with students, exchange knowledge, and grow together.
              </Typography>

              <TextField
                fullWidth
                placeholder="Search students, skills, or interests..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  mb: 2.5,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    bgcolor: "background.paper",
                  },
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  overflowX: "auto",
                  pb: 1,
                  mb: 3,
                }}
              >
                {categories.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    clickable
                    onClick={() => setCategory(item)}
                    color={category === item ? "primary" : "default"}
                    variant={category === item ? "filled" : "outlined"}
                    sx={{ borderRadius: 2 }}
                  />
                ))}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={750}>
                    People you might want to learn from
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Find your next learning partner.
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onViewProfile={setSelectedStudent}
                  />
                ))}
              </Box>

              {filteredStudents.length === 0 && (
                <Paper
                  variant="outlined"
                  sx={{ p: 4, textAlign: "center", borderRadius: 3 }}
                >
                  <SearchRounded color="disabled" sx={{ fontSize: 36 }} />
                  <Typography fontWeight={700} sx={{ mt: 1 }}>
                    No students found
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    Try another name or skill.
                  </Typography>
                </Paper>
              )}

              <Box sx={{ mt: 5 }}>
                <Typography variant="h6" fontWeight={750} sx={{ mb: 2 }}>
                  From the community
                </Typography>

                {loading ? (
                  <Typography color="text.secondary">
                    Loading posts...
                  </Typography>
                ) : error ? (
                  <Typography color="error">
                    Unable to load community posts.
                  </Typography>
                ) : posts.length === 0 ? (
                  <Typography color="text.secondary">
                    No community posts yet.
                  </Typography>
                ) : (
                  posts.map((post) => (
                    <Card
                      key={post.post_id}
                      variant="outlined"
                      sx={{ borderRadius: 3, mb: 2 }}
                    >
                      <CardContent sx={{ p: 2.5 }}>
                        {/* Author details */}
                        <Box
                          sx={{
                            display: "flex",
                            gap: 1.5,
                            alignItems: "center",
                          }}
                        >
                          <Avatar>
                            {post.name
                              ?.split(" ")
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join("")
                              .toUpperCase() || "U"}
                          </Avatar>

                          <Box>
                            <Typography fontWeight={700}>
                              {post.name}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {post.college} ·{" "}
                              {new Date(post.created_at).toLocaleDateString(
                                "en-IN",
                              )}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Actual post content */}
                        <Typography sx={{ mt: 2 }}>
                          {post.post_content}
                        </Typography>

                        {/* Optional image */}
                        {post.media_link && (
                          <Box
                            component="img"
                            src={post.media_link}
                            alt="Community post"
                            sx={{
                              width: "100%",
                              maxHeight: 400,
                              objectFit: "contain",
                              borderRadius: 2,
                              mt: 2,
                            }}
                          />
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </Box>
            </Box>

            <Box
              sx={{
                display: { xs: "none", lg: "block" },
                minWidth: 0,
              }}
            >
              <ActivitySidebar />
            </Box>
          </Box>
        </Box>
      </Box>

      <UserProfileSheet
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </Box>
  );
}

export default function Home(props) {
  return (
    <AppTheme {...props}>
      <HomeContent />
    </AppTheme>
  );
}
