import React, { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import MyCard from './components/MyCard';
import MatchDetail from './components/MatchDetail';
import { getMatches, getMatchDetail } from './api/api';
import {
  Container,
  Grid,
  Typography,
  CircularProgress,
  ThemeProvider,
  createMuiTheme,
  CssBaseline,
} from '@material-ui/core';

// Create a dark theme instance
const darkTheme = createMuiTheme({
  palette: {
    type: 'dark',
    background: {
      default: '#1a1a1a', // Main background
      paper: '#2d3436', // Card and paper background
    },
    primary: {
      main: '#00ff87', // A vibrant accent
    },
    secondary: {
      main: '#dfe6e9', // Text color
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
    },
  },
});

function App() {
  const [matches, setMatches] = useState([]);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMatches()
      .then((data) => {
        setMatches(data?.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching matches:', error);
        setLoading(false);
      });
  }, []);

  const handleCardClick = (id) => {
    setLoading(true);
    setDetail(null);
    getMatchDetail(id)
      .then((data) => {
        setDetail(data?.data || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching match detail:', error);
        setLoading(false);
      });
  };

  const handleBack = () => {
    setDetail(null);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
          <CircularProgress />
        </div>
      );
    }
    if (detail) {
      return <MatchDetail detail={detail} handleBack={handleBack} />;
    }
    return (
      <Grid container spacing={3}>
        {matches?.length > 0 ? (
          matches.map((match) => (
            <Grid item xs={12} sm={6} lg={4} key={match.id}>
              <MyCard match={match} onClick={handleCardClick} />
            </Grid>
          ))
        ) : (
          <Typography style={{ marginTop: 40, width: '100%', textAlign: 'center' }}>
            No upcoming matches found.
          </Typography>
        )}
      </Grid>
    );
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline /> {/* Helps enforce dark background and text colors */}
      <div className="App">
        <Navbar />
        <Container style={{ marginTop: 20, marginBottom: 20 }}>
          {renderContent()}
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;