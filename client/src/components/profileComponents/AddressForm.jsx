
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import ExperienceSection from './experienceSection.jsx';

import {
  Box,
  Button,
  MenuItem,
  Select,
  FormControl,
  Chip,
  Checkbox,
  FormControlLabel,
  FormLabel,
  Grid,
  OutlinedInput,
  Typography,
  Divider,
} from '@mui/material';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

const availableSkills = [
  'React.js',
  'JavaScript',
  'Python',
  'Java',
  'C++',
  'Node.js',
  'UI/UX Design',
  'Figma',
  'SQL',
  'Communication',
  'Cooking',
  'Abstract Art',
  'Origami',
  'Guitar',
  'Dancing'
];

export default function AddressForm({
  profileData,
  setProfileData,
  skills,
  setSkills,
  experiences,
  setExperiences
}) {

  const [selectedSkill, setSelectedSkill] = useState('');
  const [rating, setRating] = useState('');
  const [skillType, setSkillType] = useState('offer');

  const handleAddSkill = () => {
    if (!selectedSkill) return;

    if (skillType === 'offer' && !rating) return;

    const alreadyAdded = skills.some(
      skill =>
        skill.skill_name === selectedSkill &&
        skill.skill_type === skillType
    );

    if (alreadyAdded) {
      alert('You have already added this skill in this category');
      return;
    }

    const newSkill = {
      skill_name: selectedSkill,
      skill_type: skillType,
      self_rating: skillType === 'offer' ? Number(rating) : null,
      proof_of_work: null
    };

    setSkills(prev => [...prev, newSkill]);

    setSelectedSkill('');
    setRating('');
  };

  const handleDeleteSkill = (skillName, type) => {
    setSkills(prev =>
      prev.filter(
        skill =>
          !(skill.skill_name === skillName &&
            skill.skill_type === type)
      )
    );
  };

  const offeredSkills = skills.filter(
    skill => skill.skill_type === 'offer'
  );

  const wantedSkills = skills.filter(
    skill => skill.skill_type === 'learn'
  );

  return (
    <Grid container spacing={3}>

      <FormGrid size={{ xs: 12, md: 6 }}>
        <FormLabel htmlFor="name" required>
          Full name
        </FormLabel>
        <OutlinedInput
          id="name"
          name="name"
          type="text"
          placeholder="Your full name"
          required
          size="small"
          value={profileData.name}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              name: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 12, md: 6 }}>
        <FormLabel htmlFor="age" required>
          Age
        </FormLabel>
        <OutlinedInput
          id="age"
          name="age"
          type="text"
          placeholder="19"
          required
          size="small"
          value={profileData.age}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              age: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <FormLabel htmlFor="heroline" required>
          Hero line for you
        </FormLabel>
        <OutlinedInput
          id="heroline"
          name="heroline"
          type="text"
          placeholder="My ability to learn holistically is my biggest unfair advantage!"
          required
          size="small"
          value={profileData.heroline}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              heroline: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <FormLabel htmlFor="address" required>
          Current address
        </FormLabel>
        <OutlinedInput
          id="address"
          name="address"
          type="text"
          placeholder="BH-2, JU hostel, Sitapura, Jaipur"
          required
          size="small"
          value={profileData.address}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              address: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 6 }}>
        <FormLabel htmlFor="college" required>
          College / University
        </FormLabel>
        <OutlinedInput
          id="college"
          name="college"
          type="text"
          placeholder="JECRC University"
          required
          size="small"
          value={profileData.college}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              college: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 6 }}>
        <FormLabel htmlFor="course" required>
          Course
        </FormLabel>
        <OutlinedInput
          id="course"
          name="course"
          type="text"
          placeholder="B.Tech."
          required
          size="small"
          value={profileData.course}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              course: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 6 }}>
        <FormLabel htmlFor="branch" required>
          Branch
        </FormLabel>
        <OutlinedInput
          id="branch"
          name="branch"
          type="text"
          placeholder="CSE"
          required
          size="small"
          value={profileData.branch}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              branch: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 6 }}>
        <FormLabel htmlFor="current_year" required>
          Current graduation year
        </FormLabel>
        <OutlinedInput
          id="current_year"
          name="current_year"
          type="text"
          placeholder="2"
          required
          size="small"
          value={profileData.current_year}
          onChange={e =>
            setProfileData(prev => ({
              ...prev,
              current_year: e.target.value
            }))
          }
        />
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <Divider sx={{ my: 1 }} />
        <Typography variant="h6" fontWeight={600}>
          Your Skills
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tell the community what you can teach and what you want to learn.
        </Typography>
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <FormLabel>Skill category</FormLabel>
        <FormControl fullWidth size="small">
          <Select
            value={skillType}
            onChange={e => {
              setSkillType(e.target.value);
              setSelectedSkill('');
              setRating('');
            }}
          >
            <MenuItem value="offer">
              Skills I Can Offer
            </MenuItem>
            <MenuItem value="learn">
              Skills I Want to Learn
            </MenuItem>
          </Select>
        </FormControl>
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <FormLabel>
          {skillType === 'offer'
            ? 'Select a skill you can teach'
            : 'Select a skill you want to learn'}
        </FormLabel>

        <FormControl fullWidth size="small">
          <Select
            displayEmpty
            value={selectedSkill}
            onChange={e => setSelectedSkill(e.target.value)}
            renderValue={value =>
              value || (
                <span style={{ opacity: 0.6 }}>
                  Choose a skill
                </span>
              )
            }
          >
            {availableSkills.map(skill => (
              <MenuItem key={skill} value={skill}>
                {skill}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </FormGrid>

      {skillType === 'offer' && (
        <FormGrid size={{ xs: 12 }}>
          <FormLabel>Proficiency Rating</FormLabel>

          <FormControl fullWidth size="small">
            <Select
              displayEmpty
              value={rating}
              onChange={e => setRating(e.target.value)}
              renderValue={value =>
                value
                  ? `${value} - ${[
                      'Beginner',
                      'Basic',
                      'Intermediate',
                      'Advanced',
                      'Expert'
                    ][value - 1]}`
                  : (
                    <span style={{ opacity: 0.6 }}>
                      Choose your rating
                    </span>
                  )
              }
            >
              <MenuItem value={1}>1 - Beginner</MenuItem>
              <MenuItem value={2}>2 - Basic</MenuItem>
              <MenuItem value={3}>3 - Intermediate</MenuItem>
              <MenuItem value={4}>4 - Advanced</MenuItem>
              <MenuItem value={5}>5 - Expert</MenuItem>
            </Select>
          </FormControl>
        </FormGrid>
      )}

      <FormGrid size={{ xs: 12 }}>
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={handleAddSkill}
          disabled={!selectedSkill || (skillType === 'offer' && !rating)}
        >
          + Add {skillType === 'offer' ? 'Offered' : 'Learning'} Skill
        </Button>
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          Skills I Can Offer ({offeredSkills.length})
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
          {offeredSkills.map(skill => (
            <Chip
              key={`${skill.skill_name}-offer`}
              label={`${skill.skill_name} - ${skill.self_rating}/5`}
              onDelete={() =>
                handleDeleteSkill(skill.skill_name, 'offer')
              }
              variant="outlined"
              color="primary"
            />
          ))}

          {offeredSkills.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No offered skills added yet.
            </Typography>
          )}
        </Box>
      </FormGrid>

      <FormGrid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          Skills I Want to Learn ({wantedSkills.length})
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
          {wantedSkills.map(skill => (
            <Chip
              key={`${skill.skill_name}-learn`}
              label={skill.skill_name}
              onDelete={() =>
                handleDeleteSkill(skill.skill_name, 'learn')
              }
              variant="outlined"
              color="secondary"
            />
          ))}

          {wantedSkills.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No learning goals added yet.
            </Typography>
          )}
        </Box>
      </FormGrid>

      <ExperienceSection
        experiences={experiences}
        setExperiences={setExperiences}
      />

      <FormGrid size={{ xs: 12 }}>
        <FormControlLabel
          control={<Checkbox name="saveAddress" value="yes" />}
          label="Use the college name and address for networking"
          sx={{ color: 'text.primary' }}
        />
      </FormGrid>

    </Grid>
  );
}
