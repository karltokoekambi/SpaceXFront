import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://api.spacexdata.com/v5',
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
