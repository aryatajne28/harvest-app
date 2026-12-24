function loadActivities() {
    let activities = [];
    try {
        const savedActivities = localStorage.getItem('activities');
        const parsedActivities = JSON.parse(savedActivities);
        if (Array.isArray(parsedActivities)) {
            activities = parsedActivities;
        }
    } catch (error) {
        console.error('Could not load activities:', error);
        alert('Could not load saved activities');
    };
    return activities;
}

function saveActivitiesToLocalStorage(activities) {
    localStorage.setItem('activities', JSON.stringify(activities));
}

export { loadActivities, saveActivitiesToLocalStorage }; 