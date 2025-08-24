const API_KEY = "8587014c-54b0-4529-b4c0-739c50fec6a3";

export const getMatches = () => {
  const url = `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}`;
  console.log("URL", url);
  return fetch(url)
    .then((response) => {
      return response.json();
    })
    .catch((error) => {
      console.log("ERROR ", error);
    });
};

//get the score of the cuurent match

export const getMatchDetail = (id) => {
  const url = `https://api.cricapi.com/v1/match_info?apikey=${API_KEY}&id=${id}`;
  return fetch(url)
    .then((response) => response.json())
    .catch((error) => console.log("ERROR: ", error));
};