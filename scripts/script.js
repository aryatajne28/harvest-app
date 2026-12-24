import { loadActivities, saveActivitiesToLocalStorage } from "./storage.js";
import { getTodayDate } from "./utils.js";
import { addActivity } from "./activities.js";
import { renderActivities } from "./ui.js";

const areas = ['Coding', 'Art', 'Reading'];

let activities = loadActivities();

const dropdownElement = document.getElementById('area');
const formTitle = document.getElementById('form-title');
const submitButton = document.getElementById('submit-button');

areas.forEach((area) => {
    const optionElement = document.createElement('option');
    optionElement.value = area;
    optionElement.textContent = area;
    dropdownElement.appendChild(optionElement);
})

const dateInput = document.getElementById('date');
const today = getTodayDate();

dateInput.defaultValue = today;
dateInput.max = today;

const addForm = document.getElementById('add-activity');

function syncActivities() {
    renderActivities(activities, editActivity, deleteActivity);
    calculateAreaTotals();
    saveActivitiesToLocalStorage(activities);
}

function deleteActivity(event) {
    const idToDelete = event.target.dataset.id;

    activities = activities.filter((activity) => activity.id !== idToDelete);
    if (isEditingFlag && idToEdit === idToDelete) {
        exitEditingMode();
        addForm.reset();
    }
    syncActivities();
};

let isEditingFlag = false;
let idToEdit = null;
let cancelButton = null;

function exitEditingMode() {
    isEditingFlag = false;
    idToEdit = null;
    removeCancelButton();
    formTitle.textContent = 'Add activity';
    submitButton.textContent = 'Log activity';
}

function addCancelButton() {
    if (cancelButton) return;
    cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        exitEditingMode();
        addForm.reset()
    });

    submitButton.after(cancelButton);

}

function removeCancelButton() {
    if (cancelButton) {
        cancelButton.remove();
        cancelButton = null;
    }
}

function editActivity(event) {
    idToEdit = event.target.dataset.id;
    isEditingFlag = true;
    addCancelButton();
    formTitle.textContent = 'Edit activity';
    submitButton.textContent = 'Update activity';

    const activityToEdit = activities.find((activity => activity.id === idToEdit));

    document.getElementById('activity_name').value = activityToEdit.activity_name;
    dropdownElement.value = activityToEdit.area;
    document.getElementById('time').value = activityToEdit.time;
    dateInput.value = activityToEdit.date;
    document.getElementById('notes').value = activityToEdit.notes;
};




function calculateAreaTotals() {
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

addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(addForm);
    const activity = Object.fromEntries(formData);
    activity.time = Number(activity.time);
    activity.activity_name = activity.activity_name.trim();

    if (activity.activity_name === "") {
        alert('Please enter name');
        return;
    }

    if (isEditingFlag) {
        const activityToEdit = activities.find((activity) => activity.id === idToEdit);
        activityToEdit.activity_name = activity.activity_name;
        activityToEdit.area = activity.area;
        activityToEdit.time = activity.time;
        activityToEdit.notes = activity.notes;
        activityToEdit.date = activity.date;

        exitEditingMode();
    }
    else addActivity(activity, activities);
    syncActivities();
    addForm.reset();
});

renderActivities(activities, editActivity, deleteActivity);
calculateAreaTotals();