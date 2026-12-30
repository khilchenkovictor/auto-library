import { request } from './auth';

export const materialsApi = {
    getBySection: (sectionId) =>
        request('/materials', {
            params: { sectionId },
        }),

    upload: ({ title, sectionId, file }) => {
        const formData = new FormData();
        formData.append('sectionId', sectionId);
        formData.append('file', file);

        return request('/materials', {
            method: 'POST',
            data: formData,
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },

    download: (materialId) =>
        request(`/materials/${materialId}/download`, {
            responseType: 'blob',
        }),

    remove: (materialId) =>
        request(`/materials/${materialId}`, {
            method: 'DELETE',
        }),

    getCounts: () => 
        request('/materials/counts'),
}