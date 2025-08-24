import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  Grid,
  Button,
  makeStyles,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
  CircularProgress,
} from '@material-ui/core';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import EventIcon from '@material-ui/icons/Event';
import LocationOnIcon from '@material-ui/icons/LocationOn';
import GavelIcon from '@material-ui/icons/Gavel';
import EmojiEventsIcon from '@material-ui/icons/EmojiEvents';
import { getMatchDetail } from '../api/api'; // Make sure to import your API function

// Styles remain the same
const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3),
    background: 'transparent',
    color: '#fff',
    border: 'none',
    boxShadow: 'none',
  },
  header: {
    textAlign: 'center',
    marginBottom: theme.spacing(3),
  },
  status: {
    color: '#00ff87',
    fontWeight: 'bold',
    fontSize: '1.5rem',
  },
  scoreContainer: {
    background: '#2d3436',
    borderRadius: '12px',
    padding: theme.spacing(3),
    textAlign: 'center',
  },
  teamInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  teamLogo: {
    width: theme.spacing(8),
    height: theme.spacing(8),
    marginBottom: theme.spacing(1),
  },
  score: {
    fontWeight: 'bold',
    fontSize: '2rem',
  },
  overs: {
    color: '#b2bec3',
  },
  infoContainer: {
    background: '#2d3436',
    borderRadius: '12px',
    padding: theme.spacing(2),
    marginTop: theme.spacing(3),
  },
  listItemIcon: {
    color: '#00ff87',
  },
}));

// The 'detail' prop is now the initial data
const MatchDetail = ({ detail, handleBack }) => {
  const classes = useStyles();
  // Create a new state to hold the live data, initialized with the prop
  const [liveDetail, setLiveDetail] = useState(detail);

  useEffect(() => {
    // This function will fetch the latest match details
    const fetchLiveDetails = () => {
      // Only fetch if the match hasn't ended
      if (!liveDetail.matchEnded) {
        getMatchDetail(detail.id)
          .then((data) => {
            console.log('Live data updated!', data.data);
            setLiveDetail(data.data);
          })
          .catch((error) => console.error('Error polling for live data:', error));
      }
    };

    // Set up an interval to call fetchLiveDetails every 30 seconds
    const intervalId = setInterval(fetchLiveDetails, 15000);

    // This is a crucial cleanup step.
    // It clears the interval when the component is unmounted (e.g., when you click "Back").
    return () => {
      clearInterval(intervalId);
    };
  }, [detail.id, liveDetail.matchEnded]); // Rerun effect if the match ID changes or it ends

  // If for some reason liveDetail is null, show a loader
  if (!liveDetail) {
    return <CircularProgress />;
  }
  
  // Helper function to find team info
  const getTeamInfo = (teamName) =>
    liveDetail.teamInfo.find((team) => team.name === teamName);

  return (
    <Paper className={classes.root}>
      <Button
        variant="outlined"
        color="secondary"
        onClick={handleBack}
        startIcon={<ArrowBackIcon />}
        style={{ marginBottom: 20, color: '#00ff87', borderColor: '#00ff87' }}
      >
        Back to Matches
      </Button>

      {/* The rest of the component now uses 'liveDetail' state instead of the 'detail' prop */}
      <div className={classes.header}>
        <Typography variant="h5">{liveDetail.name}</Typography>
        <Typography variant="h4" className={classes.status}>
          {liveDetail.status}
        </Typography>
      </div>
      
      {/* Score Section */}
      <Grid container spacing={3} alignItems="center" justifyContent="center">
        {liveDetail.score?.map((score, index) => (
          <React.Fragment key={index}>
            <Grid item xs={12} md={5}>
              <Paper className={classes.scoreContainer}>
                <div className={classes.teamInfo}>
                  <Avatar
                    src={getTeamInfo(score.inning.replace(' Inning 1', ''))?.img}
                    className={classes.teamLogo}
                  />
                  <Typography variant="h6">
                    {score.inning.replace(' Inning 1', '')}
                  </Typography>
                </div>
                <Typography className={classes.score}>
                  {score.r}/{score.w}
                </Typography>
                <Typography className={classes.overs}>({score.o} overs)</Typography>
              </Paper>
            </Grid>
            {index === 0 && liveDetail.score.length > 1 && (
              <Grid item xs={12} md={2} style={{ textAlign: 'center' }}>
                <Typography variant="h4" style={{ color: '#00ff87' }}>VS</Typography>
              </Grid>
            )}
          </React.Fragment>
        ))}
      </Grid>
      
      {/* Match Info Section */}
      <Paper className={classes.infoContainer}>
        {/* ... The rest of the component remains the same, just ensure it uses 'liveDetail' */}
        <List>
          <ListItem>
            <ListItemIcon className={classes.listItemIcon}><EmojiEventsIcon /></ListItemIcon>
            <ListItemText primary="Match Winner" secondary={liveDetail.matchWinner || 'TBD'} />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem>
            <ListItemIcon className={classes.listItemIcon}><GavelIcon /></ListItemIcon>
            <ListItemText primary="Toss" secondary={`${liveDetail.tossWinner} won and chose to ${liveDetail.tossChoice}`} />
          </ListItem>
           {/* ... etc */}
        </List>
      </Paper>
    </Paper>
  );
};

export default MatchDetail;