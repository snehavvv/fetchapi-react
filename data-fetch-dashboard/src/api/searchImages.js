import axios from 'axios';

const searchImages = async (query) => {
  const response = await axios.get('https://api.sampleapis.com/coffee/hot', {
    headers: {
      Authorization: 'Client-ID 1rFeoOS9I52kv8PwBplvuPf8yARRDdV3y_Yw7vDLVyI',
    },
    params: {
      query: query,
    },
  });

  return response.data;
};

export default searchImages;
