import axios from 'axios';

const fetchMenu = async () => {
  const response = await axios.get('https://api.sampleapis.com/coffee/hot');
  return response.data;
};


export default fetchMenu;
