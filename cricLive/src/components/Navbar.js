import React from 'react';
import { AppBar, Toolbar, Typography, makeStyles } from '@material-ui/core';
import SportsCricketIcon from '@material-ui/icons/SportsCricket';

const useStyles = makeStyles((theme) => ({
  appBar: {
    // A semi-transparent dark background for a modern look
    background: 'rgba(30, 30, 30, 0.8)',
    backdropFilter: 'blur(10px)',
    color: '#fff',
    boxShadow: 'none',
  },
  title: {
    flexGrow: 1,
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
  },
  icon: {
    marginRight: theme.spacing(1),
  },
}));

const Navbar = () => {
  const classes = useStyles();
  return (
    <AppBar position="sticky" elevation={2} className={classes.appBar}>
      <Toolbar>
        <Typography variant="h6" className={classes.title}>
          <SportsCricketIcon className={classes.icon} />
          CricLive
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;