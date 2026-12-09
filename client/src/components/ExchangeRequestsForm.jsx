
import * as React from 'react';

import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';

import {
  CloseRounded,
  ImageOutlined,
  PublicRounded,
} from '@mui/icons-material';

const MAX_LENGTH = 3000;
const API_BASE = 'http://localhost:3000';

export default function PostComposer({
  open,
  onClose,
  onPublish,
}) {
  const [authorName, setAuthorName] = React.useState('You');
  const [content, setContent] = React.useState('');
  const [mediaLink, setMediaLink] = React.useState('');
  const [showMediaInput, setShowMediaInput] = React.useState(false);
  const [publishing, setPublishing] = React.useState(false);
  const [error, setError] = React.useState('');

  // Load logged-in user's name
  React.useEffect(() => {
    if (!open) return;

    const controller = new AbortController();

    const fetchAuthor = async () => {
      try {
        const token = sessionStorage.getItem('token');

        if (!token) return;

        const response = await fetch(
          `${API_BASE}/profile/view`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) return;

        const data = await response.json();

        if (!controller.signal.aborted) {
          setAuthorName(data.name || 'You');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Unable to load author:', err);
        }
      }
    };

    fetchAuthor();

    return () => controller.abort();
  }, [open]);

  const initials = authorName
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const resetForm = () => {
    setContent('');
    setMediaLink('');
    setShowMediaInput(false);
    setError('');
  };

  const handleClose = () => {
    if (publishing) return;

    resetForm();
    onClose();
  };

  const handlePublish = async () => {
    if (!content.trim() || publishing) return;

    setPublishing(true);
    setError('');

    try {
      await onPublish({
        post_content: content.trim(),
        media_link: mediaLink.trim() || null,
      });

      resetForm();
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to publish post.');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          sx: {
            height: {
              xs: '100dvh',
              sm: 'min(80dvh, 700px)',
            },
            maxHeight: '100dvh',
            m: { xs: 0, sm: 2 },
            borderRadius: { xs: 0, sm: 3 },
            bgcolor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          px: { xs: 2.5, sm: 3.5 },
          pt: 3,
          pb: 2,
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 54,
              height: 54,
              bgcolor: '#5267DF',
              color: '#fff',
              fontWeight: 700,
              fontSize: 19,
            }}
          >
            {initials}
          </Avatar>

          <Box>
            <Typography
              fontWeight={700}
              fontSize={17}
            >
              {authorName}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.6,
                mt: 0.5,
                color: 'text.secondary',
              }}
            >
              <PublicRounded sx={{ fontSize: 16 }} />

              <Typography variant="caption">
                LoopOUT community
              </Typography>
            </Box>
          </Box>
        </Box>

        <IconButton
          onClick={handleClose}
          disabled={publishing}
          aria-label="Close composer"
          sx={{
            '&.Mui-disabled': {
              color: '#AEB5C2',
              opacity: 0.7,
            },
          }}
        >
          <CloseRounded />
        </IconButton>
      </Box>

      {/* WRITING AREA */}
      <DialogContent
        sx={{
          px: { xs: 2.5, sm: 3.5 },
          py: 1,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        <TextField
          multiline
          fullWidth
          autoFocus
          minRows={8}
          placeholder="Share your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          variant="standard"
          slotProps={{
            input: {
              disableUnderline: true,
              sx: {
                fontSize: 17,
                lineHeight: 1.8,
                alignItems: 'flex-start',

                // Soft, readable text in dark mode
                '& textarea': {
                  color: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '#D8DCE5'
                      : '#303746',
                },

                '& textarea::placeholder': {
                  color: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '#AEB5C2'
                      : '#8A93A3',
                  opacity: 1,
                },
              },
            },
            htmlInput: {
              maxLength: MAX_LENGTH,
              'aria-label': 'Write your post',
            },
          }}
          sx={{
            flex: 1,
            '& .MuiInputBase-root': {
              alignItems: 'flex-start',
            },
          }}
        />

        {/* OPTIONAL MEDIA LINK */}
        {showMediaInput && (
          <Box sx={{ mt: 2, mb: 2 }}>
            <TextField
              fullWidth
              size="small"
              label="Image URL"
              placeholder="https://example.com/image.jpg"
              value={mediaLink}
              onChange={(e) => setMediaLink(e.target.value)}
            />

            {mediaLink && (
              <Box
                component="img"
                src={mediaLink}
                alt="Post preview"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
                onLoad={(event) => {
                  event.currentTarget.style.display = 'block';
                }}
                sx={{
                  width: '100%',
                  maxHeight: 250,
                  objectFit: 'contain',
                  borderRadius: 2,
                  mt: 2,
                }}
              />
            )}
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      {/* EDITOR TOOLBAR */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: { xs: 2.5, sm: 3.5 },
          py: 1.5,
          flexShrink: 0,
        }}
      >
        <Button
          startIcon={<ImageOutlined />}
          onClick={() => setShowMediaInput((prev) => !prev)}
          disabled={publishing}
          color="inherit"
          sx={{
            textTransform: 'none',
            color: 'text.secondary',

            '&.Mui-disabled': {
              color: '#AEB5C2',
              opacity: 0.7,
            },
          }}
        >
          Add media
        </Button>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {content.length} / {MAX_LENGTH}
        </Typography>
      </Box>

      {/* FIXED FOOTER */}
      <Box
        sx={{
          borderTop: 1,
          borderColor: 'divider',
          px: { xs: 2.5, sm: 3.5 },
          py: 2,
          display: 'flex',
          justifyContent: 'flex-end',
          bgcolor: 'background.paper',
          flexShrink: 0,
        }}
      >
        <Button
          variant="contained"
          onClick={handlePublish}
          disabled={!content.trim() || publishing}
          sx={{
            px: 4,
            borderRadius: 5,
            fontWeight: 700,
            textTransform: 'none',
            minWidth: 110,

            // Original active button appearance
            bgcolor: 'primary.main',
            color: '#FFFFFF',

            // Visible disabled button
            '&.Mui-disabled': {
              bgcolor: '#3B404B',
              color: '#C8CDD6',
              opacity: 1,
              boxShadow: 'none',
            },
          }}
        >
          {publishing ? (
            <>
              <CircularProgress
                size={17}
                sx={{
                  mr: 1,
                  color: '#C8CDD6',
                }}
              />
              Posting...
            </>
          ) : (
            'Post'
          )}
        </Button>
      </Box>
    </Dialog>
  );
}
