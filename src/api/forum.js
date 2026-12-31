import { request } from './auth';

export const forumApi = {
    getTopics: () => request('/forum'),

    getTopic: (topicId) => request(`/forum/${topicId}`),

    createTopic: ({ title, body, files }) => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('body', body);
        files.forEach((file) => formData.append('files', file));

        return request('/forum', {
            method: 'POST',
            data: formData,
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },

    createReply: (topicId, body) =>
        request(`/forum/${topicId}/replies`, {
            method: 'POST',
            data: { body },
        }),
};