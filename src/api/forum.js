import axios from 'axios';

export const forumApi = {
    getTopics: async () => {
        const response = await axios.get('/api/forum');
        return response.data.topics;
    },
};