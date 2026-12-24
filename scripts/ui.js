function renderActivities(activities, onEdit, onDelete) {
    const activityListElement = document.getElementById('activity-list');
    activityListElement.innerHTML = '';

    activities.forEach((activity) => {
        const listElement = document.createElement('li');
        listElement.textContent = `${activity.activity_name} - ${activity.area} - ${activity.time}`;

        const editButton = document.createElement('button');
        editButton.dataset.id = activity.id;
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', onEdit);

        const deleteButton = document.createElement('button');
        deleteButton.dataset.id = activity.id;
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', onDelete);

        listElement.appendChild(editButton);
        listElement.appendChild(deleteButton);
        activityListElement.appendChild(listElement);
    })
}

function renderAreaDropdown(areas) {
    const dropdownElement = document.getElementById('area');
    dropdownElement.innerHTML = '';

    areas.forEach((area) => {
        const optionElement = document.createElement('option');
        optionElement.value = area;
        optionElement.textContent = area;
        dropdownElement.appendChild(optionElement);
    });
}
export { renderActivities, renderAreaDropdown };