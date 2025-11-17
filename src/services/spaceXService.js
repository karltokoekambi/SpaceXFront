import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://api.spacexdata.com/v4',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getLaunches = () => {
    return apiClient.get('/launches');
};

export const getLatestLaunch = () => {
    return apiClient.get('/launches/latest');
};

export const getNextLaunch = () => {
    return apiClient.get('/launches/next');
};

export const getUpcomingLaunches = () => {
    return apiClient.get('/launches/upcoming');
};

export const getLaunchById = (id) => {
    return apiClient.get(`/launches/${id}`);
};

export const getRocketById = (id) => {
    return apiClient.get(`/rockets/${id}`);
};

export const getCapsuleById = (id) => {
    return apiClient.get(`/capsules/${id}`);
};

export const getCrewMemberById = (id) => {
    return apiClient.get(`/crew/${id}`);
};

export const getCoreById = (id) => {
    return apiClient.get(`/cores/${id}`);
};
