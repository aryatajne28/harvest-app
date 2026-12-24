function addActivity(activity, activities) {
    activities.push({ ...activity, id: crypto.randomUUID() });
};

export { addActivity };