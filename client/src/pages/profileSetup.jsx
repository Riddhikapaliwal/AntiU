
import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import AddressForm from '../components/profileComponents/AddressForm';
import AppTheme from '../shared-theme/AppTheme';
import ColorModeIconDropdown from '../shared-theme/ColorModeIconDropdown';
import { useNavigate } from 'react-router';

export default function ProfileSetup(props) {
  const navigate = useNavigate();

  const [profileData, setProfileData] = React.useState({
    name: '',
    college: '',
    course: '',
    branch: '',
    current_year: '',
    heroline: '',
    age: '',
    address: ''
  });

  const [skills, setSkills] = React.useState([]);
  const [experiences, setExperiences] = React.useState([]);
  const [serverError, setServerError] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [profileLoading, setProfileLoading] = React.useState(true);


 React.useEffect(() => {
  const fetchProfile = async () => {
    try {
      const token = sessionStorage.getItem('token');

      if (!token) {
        throw new Error('Please log in again.');
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [profileResponse, skillsResponse, experiencesResponse] =
        await Promise.all([
          fetch('http://localhost:3000/profile/view', { headers }),
          fetch('http://localhost:3000/skill/view', { headers }),
          fetch('http://localhost:3000/experience/view', { headers }),
        ]);

      if (!profileResponse.ok || !skillsResponse.ok || !experiencesResponse.ok) {
        throw new Error('Failed to load profile information');
      }

      const [profile, savedSkills, savedExperiences] =
        await Promise.all([
          profileResponse.json(),
          skillsResponse.json(),
          experiencesResponse.json(),
        ]);

      setProfileData((prev) => ({
        ...prev,
        name: profile.name ?? '',
        college: profile.college ?? '',
        course: profile.course ?? '',
        branch: profile.branch ?? '',
        current_year: profile.current_year ?? '',
        heroline: profile.heroline ?? '',
        age: profile.age ?? '',
        address: profile.address ?? '',
      }));

      setSkills(savedSkills);

      setExperiences(
        savedExperiences.map((experience) => ({
          ...experience,
          start_date: experience.start_date?.slice(0, 10) || '',
          end_date: experience.end_date?.slice(0, 10) || '',
        }))
      );

    } catch (error) {
      console.error('Profile fetch error:', error);
      setServerError(error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  fetchProfile();
}, []);

  const handleSubmit = async () => {
    try {
      setServerError('');
      setLoading(true);

      const token = sessionStorage.getItem('token');

      if (!token) {
        throw new Error('Please log in again.');
      }

      const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };

      // 1. Save profile details
      const profilePayload = {
        ...profileData,
        current_year: profileData.current_year === ''
          ? null
          : Number(profileData.current_year),
        age: profileData.age === ''
          ? null
          : Number(profileData.age),
      };

      const profileResponse = await fetch(
        'http://localhost:3000/profile/edit',
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify(profilePayload),
        }
      );

      if (!profileResponse.ok) {
        throw new Error(await profileResponse.text());
      }

      // 2. Save offered and wanted skills
      for (const skill of skills) {
        const skillPayload = {
          skill_name: skill.skill_name,
          skill_type: skill.skill_type,
          self_rating: skill.skill_type === 'offer'
            ? skill.self_rating
            : null,
          proof_of_work: skill.skill_type === 'offer'
            ? skill.proof_of_work || null
            : null,
        };

        const skillResponse = await fetch(
          'http://localhost:3000/skill/add',
          {
            method: 'POST',
            headers,
            body: JSON.stringify(skillPayload),
          }
        );

        if (!skillResponse.ok) {
          const error = await skillResponse.text();

          throw new Error(
            `Failed to save ${skill.skill_name}: ${error}`
          );
        }
      }

      // 3. Save experiences
      for (const experience of experiences) {
        const experienceResponse = await fetch(
          'http://localhost:3000/experience/add',
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              organisation: experience.organisation,
              designation: experience.designation,
              description: experience.description,
              start_date: experience.start_date,
              end_date: experience.end_date || null,
            }),
          }
        );

        if (!experienceResponse.ok) {
          throw new Error(await experienceResponse.text());
        }
      }

      console.log('Profile, skills and experiences saved successfully');

      navigate('/home');

    } catch (error) {
      console.error(error);
      setServerError(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />

      <Box
        sx={{
          position: 'fixed',
          top: '1.5rem',
          right: '1.5rem',
          zIndex: 1000
        }}
      >
        <ColorModeIconDropdown />
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100dvh',
          py: { xs: 4, sm: 8 },
          px: { xs: 2, sm: 4 },
          backgroundColor: 'background.default',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: '850px',
          }}
        >
          <Card
            variant="outlined"
            sx={{
              borderRadius: 2,
              backgroundColor: 'background.paper',
              borderColor: 'divider',
              boxShadow: theme =>
                theme.palette.mode === 'dark'
                  ? '0 8px 32px rgba(0, 0, 0, 0.4)'
                  : '0 8px 32px rgba(0, 0, 0, 0.08)',
              overflow: 'hidden',
            }}
          >
            <CardContent sx={{ p: { xs: 3, sm: 5 } }}>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h4"
                  component="h1"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    fontSize: {
                      xs: '1.75rem',
                      sm: '2.125rem'
                    }
                  }}
                >
                  Complete your profile
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    maxWidth: '650px',
                    mt: 1
                  }}
                >
                  Tell us a bit about your academics, skills, and experience so others can get to know you.
                </Typography>
              </Box>

              <Divider sx={{ mb: 4 }} />

              <AddressForm
                profileData={profileData}
                setProfileData={setProfileData}
                skills={skills}
                setSkills={setSkills}
                experiences={experiences}
                setExperiences={setExperiences}
              />

              {serverError && (
                <Typography color="error" sx={{ mt: 3 }}>
                  {serverError}
                </Typography>
              )}

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  mt: 4
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSubmit}
                  disabled={loading || profileLoading}
                  sx={{
                    textTransform: 'none',
                    px: 4,
                    borderRadius: 1
                  }}
                >
                  {loading ? (
                    <>
                      <CircularProgress
                        size={20}
                        color="inherit"
                        sx={{ mr: 1 }}
                      />
                      Saving...
                    </>
                  ) : (
                    'Save & Proceed'
                  )}
                </Button>
              </Box>

            </CardContent>
          </Card>
        </Box>
      </Box>
    </AppTheme>
  );
}
