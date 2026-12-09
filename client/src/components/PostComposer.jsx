
import * as React from 'react';

import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  IconButton,
  TextField,
  Typography,
  useTheme,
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
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [authorName, setAuthorName] = React.useState('You');
  const [content, setContent] = React.useState('');
  const [mediaLink, setMediaLink] = React.useState('');
  const [showMediaInput, setShowMediaInput] = React.useState(false);
  const [publishing, setPublishing] = React.useState(false);
  const [error, setError] = React.useState('');

  // Soft, readable colors for both themes
  const colors = {
    background: isDark ? '#252830' : '#FFFFFF',
    footer: isDark ? '#252830' : '#FFFFFF',
    primaryText: isDark ? '#E1E4EB' : '#303746',
    secondaryText: isDark ? '#B7BECA' : '#677184',
    placeholder: isDark ? '#A7AFBD' : '#8A93A3',
    border: isDark ? '#3F4551' : '#E5E8EE',
    hover: isDark ? '#373C47' : '#F1F3F7',
    disabledBackground: isDark ? '#464C58' : '#E3E6EC',
    disabledText: isDark ? '#C2C8D3' : '#687182',
    activeBackground: isDark ? '#5267DF' : '#4059CB',
    activeText: '#FFFFFF',
  };

  // Fetch logged-in user's profile name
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
          setAuthorName(data.name?.trim() || 'You');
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
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');

  const resetForm = () => {
    setContent('');
    setMediaLink('');
    setShowMediaInput(false);
    setError('');
  };

  const handleClose = () => {
    if (publishing) return;

    resetForm();
    onClose?.();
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
      onClose?.();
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
            bgcolor: colors.background,
            color: colors.primaryText,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: isDark
              ? '0 24px 70px rgba(0,0,0,0.55)'
              : '0 24px 70px rgba(20,30,50,0.16)',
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
              color: '#FFFFFF',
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
              sx={{ color: colors.primaryText }}
            >
              {authorName}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.6,
                mt: 0.5,
              }}
            >
              <PublicRounded
                sx={{
                  fontSize: 16,
                  color: colors.secondaryText,
                }}
              />

              <Typography
                variant="caption"
                sx={{ color: colors.secondaryText }}
              >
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
            color: colors.secondaryText,
            borderRadius: 2,
            '&:hover': {
              bgcolor: colors.hover,
            },
            '&.Mui-disabled': {
              color: colors.disabledText,
            },
          }}
        >
          <CloseRounded />
        </IconButton>
      </Box>

      {/* WRITING AREA */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          px: { xs: 2.5, sm: 3.5 },
          pt: 1,
          pb: 2,
          minHeight: 0,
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
                color: colors.primaryText,
                '& textarea::placeholder': {
                  color: colors.placeholder,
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

        {/* OPTIONAL MEDIA */}
        {showMediaInput && (
          <Box sx={{ mt: 2, mb: 2 }}>
            <TextField
              fullWidth
              size="small"
              label="Image URL"
              placeholder="https://example.com/image.jpg"
              value={mediaLink}
              onChange={(e) => setMediaLink(e.target.value)}
              slotProps={{
                inputLabel: {
                  sx: {
                    color: colors.secondaryText,
                    '&.Mui-focused': {
                      color: '#8295F5',
                    },
                  },
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: colors.primaryText,
                  bgcolor: colors.background,
                  '& fieldset': {
                    borderColor: colors.border,
                  },
                  '&:hover fieldset': {
                    borderColor: colors.secondaryText,
                  },
                },
                '& input::placeholder': {
                  color: colors.placeholder,
                  opacity: 1,
                },
              }}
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
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </Box>

      {/* EDITOR TOOLBAR */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2.5, sm: 3.5 },
          py: 1.5,
          flexShrink: 0,
        }}
      >
        <Button
          startIcon={<ImageOutlined />}
          onClick={() => setShowMediaInput((prev) => !prev)}
          disabled={publishing}
          sx={{
            textTransform: 'none',
            color: colors.secondaryText,
            borderRadius: 2,
            px: 1.5,
            '&:hover': {
              bgcolor: colors.hover,
            },
            '&.Mui-disabled': {
              color: colors.disabledText,
            },
          }}
        >
          Add media
        </Button>

        <Typography
          variant="caption"
          sx={{
            color: colors.secondaryText,
            fontWeight: 500,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {content.length} / {MAX_LENGTH}
        </Typography>
      </Box>

      {/* FIXED FOOTER */}
      <Box
        sx={{
          borderTop: '1px solid',
          borderColor: colors.border,
          bgcolor: colors.footer,
          px: { xs: 2.5, sm: 3.5 },
          py: 2,
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <Button
          variant="contained"
          onClick={handlePublish}
          disabled={!content.trim() || publishing}
          sx={{
            px: 4,
            py: 1,
            minWidth: 110,
            borderRadius: 5,
            fontWeight: 700,
            fontSize: 14,
            textTransform: 'none',

            bgcolor: colors.activeBackground,
            color: colors.activeText,

            '&:hover': {
              bgcolor: isDark ? '#6478E9' : '#344BB8',
            },

            // Disabled button must remain readable
            '&.Mui-disabled': {
              bgcolor: colors.disabledBackground,
              color: colors.disabledText,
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
                  color: colors.disabledText,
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
