import axios from 'axios';

export const httpClient = axios.create({
  baseURL: 'https://415gtrqutk.execute-api.us-east-1.amazonaws.com', // Replace with your API base URL
 
});

