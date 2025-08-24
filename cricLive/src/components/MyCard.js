import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  makeStyles,
  Chip,
} from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  card: {
    background: '#2d3436',
    color: '#dfe6e9',
    borderRadius: '12px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
      transform: 'scale(1.03)',
      boxShadow: '0px 10px 20px rgba(0, 255, 135, 0.2)',
    },
    cursor: 'pointer',
    // --- Changes Start Here ---
    height: '100%', // Make the card fill the height of its container
    display: 'flex', // Use flexbox for the card's internal layout
    flexDirection: 'column', // Stack content vertically
    // --- Changes End Here ---
  },
  cardContent: {
    padding: '24px !important',
    // --- Changes Start Here ---
    flexGrow: 1, // Allows this area to grow and fill available space
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between', // Distributes content vertically
    // --- Changes End Here ---
  },
  teamName: {
    fontWeight: 'bold',
  },
  status: {
    fontWeight: 'bold',
    color: '#00ff87',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(1),
  },
  matchInfo: {
    color: '#b2bec3',
    fontSize: '0.8rem',
  },
  vsText: {
    color: '#00ff87',
    fontWeight: 'bold',
  },
  chip: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
}));

const MyCard = ({ match, onClick }) => {
  const classes = useStyles();

  return (
    <Card className={classes.card} onClick={() => onClick(match.id)}>
      <CardContent className={classes.cardContent}>
        {/* Top Section */}
        <div>
          <Grid container justifyContent="space-between" alignItems="center">
            <Grid item>
              <Typography className={classes.matchInfo}>{match.name}</Typography>
            </Grid>
            <Grid item>
              <Chip label={match.matchType} size="small" className={classes.chip} />
            </Grid>
          </Grid>
        </div>

        {/* Middle Section */}
        <div>
          <Grid container alignItems="center" justifyContent="center" spacing={2} style={{ margin: '16px 0' }}>
            <Grid item xs={5} style={{ textAlign: 'center' }}>
              <Typography variant="h6" className={classes.teamName}>
                {match.teams[0]}
              </Typography>
            </Grid>
            <Grid item xs={2} style={{ textAlign: 'center' }}>
              <Typography variant="h5" className={classes.vsText}>
                VS
              </Typography>
            </Grid>
            <Grid item xs={5} style={{ textAlign: 'center' }}>
              <Typography variant="h6" className={classes.teamName}>
                {match.teams[1]}
              </Typography>
            </Grid>
          </Grid>
        </div>

        {/* Bottom Section */}
        <div>
          <Typography align="center" className={classes.status}>
            {match.status}
          </Typography>
          <Typography align="center" className={classes.matchInfo}>
            {new Date(match.date).toDateString()}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyCard;