import * as React from 'react';
import {
  Box, Typography, Tabs, Tab, Card, CardContent,
  Button, Chip, Avatar, Alert, CircularProgress,
} from '@mui/material';
import {
  ArrowBackRounded,
  SwapHorizRounded,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';
import AppTheme from '../shared-theme/AppTheme';

const API_BASE = 'http://localhost:3000';

// Replace these with the actual GET paths from exchangeRoutes.js
const RECEIVED_URL = `${API_BASE}/exchange/viewReceivedReq`;
const SENT_URL = `${API_BASE}/exchange/viewSendReq`;

const tabs = ['Received', 'Sent', 'Active', 'Completed'];

export default function Exchanges(props) {
  const navigate = useNavigate();

  const [tab, setTab] = React.useState(0);
  const [received, setReceived] = React.useState([]);
  const [sent, setSent] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  const fetchRequests = React.useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const token = sessionStorage.getItem('token');

      if (!token) {
        throw new Error('Please log in again.');
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [receivedRes, sentRes] = await Promise.all([
        fetch(RECEIVED_URL, { headers }),
        fetch(SENT_URL, { headers }),
      ]);

      if (!receivedRes.ok || !sentRes.ok) {
        throw new Error('Unable to fetch exchanges.');
      }

      const [receivedData, sentData] = await Promise.all([
        receivedRes.json(),
        sentRes.json(),
      ]);

      setReceived(receivedData);
      setSent(sentData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const displayedRequests =
    tab === 0
      ? received.filter(r => r.status === 'pending')
      : tab === 1
        ? sent
        : tab === 2
          ? [...received, ...sent].filter(
              r => r.status === 'accepted'
            )
          : [...received, ...sent].filter(
              r => r.status === 'completed'
            );

  return (
    <AppTheme {...props}>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          p: { xs: 2, md: 5 },
        }}
      >
        <Button
          startIcon={<ArrowBackRounded />}
          onClick={() => navigate('/home')}
          sx={{ mb: 3, textTransform: 'none' }}
        >
          Back to Home
        </Button>

        <Typography variant="h4" fontWeight={800}>
          My Exchanges
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Manage your learning partnerships and exchange requests.
        </Typography>

        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mt: 4, mb: 3 }}
        >
          {tabs.map(label => (
            <Tab key={label} label={label} />
          ))}
        </Tabs>

        {error && <Alert severity="error">{error}</Alert>}

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : displayedRequests.length === 0 ? (
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ textAlign: 'center', py: 7 }}>
              <SwapHorizRounded
                sx={{ fontSize: 45, color: 'text.secondary' }}
              />

              <Typography fontWeight={700} sx={{ mt: 2 }}>
                No {tabs[tab].toLowerCase()} exchanges
              </Typography>

              <Typography color="text.secondary" variant="body2">
                Your exchange requests will appear here.
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Box sx={{ display: 'grid', gap: 2 }}>
            {displayedRequests.map(request => {
              const name = request.sender_name ||
                request.receiver_name || 'Student';

              return (
                <Card
                  key={`${request.sender_id}-${request.request_id}`}
                  variant="outlined"
                  sx={{ borderRadius: 3 }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 2,
                        alignItems: 'center',
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Avatar>{name.charAt(0)}</Avatar>

                        <Box>
                          <Typography fontWeight={700}>
                            {name}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            {new Date(request.created_at)
                              .toLocaleDateString('en-IN')}
                          </Typography>
                        </Box>
                      </Box>

                      <Chip
                        size="small"
                        label={request.status}
                        variant="outlined"
                        color={
                          request.status === 'accepted'
                            ? 'success'
                            : 'default'
                        }
                      />
                    </Box>

                    <Typography sx={{ mt: 2 }} variant="body2">
                      Requested: {request.requested_skill}
                    </Typography>

                    <Typography variant="body2">
                      Offered: {request.offered_skill || 'None'}
                    </Typography>

                    {request.message && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 2 }}
                      >
                        {request.message}
                      </Typography>
                    )}

                    {tab === 0 && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mt: 2 }}
                      >
                        Accept and Decline actions will be connected next.
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        )}
      </Box>
    </AppTheme>
  );
}
