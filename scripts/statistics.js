function calculateAreaTotals(activities, areas) {
    const activityTotalElement = document.getElementById('activity-totals')
    activityTotalElement.innerHTML = '';
    areas.forEach((area) => {
        let total = 0;
        activities.forEach((activity) => {
            if (area === activity.area) {
                total += activity.time;
            }
        })

        const li = document.createElement('li');
        li.textContent = `${area} - ${total} minutes`;
        activityTotalElement.appendChild(li);
    });
}

export { calculateAreaTotals };