const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let people = [];

function addPeople() {
    console.log("Enter data for 10 people\n");

    function addPerson(i) {
        if (i === 10) {
            showMenu();
            return;
        }

        console.log("Person " + (i + 1) + ":");

        rl.question("ID: ", (id) => {
            rl.question("First name: ", (firstName) => {
                rl.question("Last name: ", (lastName) => {
                    rl.question("Age: ", (age) => {
                        rl.question("City: ", (city) => {
                            people.push({
                                id: Number(id),
                                firstName: firstName,
                                lastName: lastName,
                                age: Number(age),
                                city: city
                            });
                            addPerson(i + 1);
                        });
                    });
                });
            });
        });
    }

    addPerson(0);
}

function showMenu() {
    console.log(`
MENU
1. View all people
2. View a specific person
3. Delete all people
4. Delete a specific person
5. View full name and city
6. Exit
`);

    rl.question("Choose option: ", (choice) => {
        switch (choice) {
            case "1":
                viewAll();
                break;
            case "2":
                viewSpecific();
                break;
            case "3":
                deleteAll();
                break;
            case "4":
                deleteSpecific();
                break;
            case "5":
                viewNames();
                break;
            case "6":
                rl.close();
                break;
            default:
                showMenu();
        }
    });
}

function viewAll() {
    if (people.length === 0) {
        console.log("\nNo people found.\n");
        showMenu();
        return;
    }

    people.forEach((p) => {
        console.log(p.id + " | " + p.firstName + " " + p.lastName + " | " + p.age + " | " + p.city);
    });

    showMenu();
}

function viewSpecific() {
    rl.question("\nEnter ID: ", (id) => {
        let person = people.find((p) => p.id === Number(id));

        if (person) {
            console.log(person.id + " | " + person.firstName + " " + person.lastName + " | " + person.age + " | " + person.city);
        } else {
            console.log("\nPerson not found.\n");
        }

        showMenu();
    });
}

function deleteAll() {
    people = [];
    console.log("\nAll people deleted.\n");
    showMenu();
}

function deleteSpecific() {
    rl.question("\nEnter ID: ", (id) => {
        let index = people.findIndex((p) => p.id === Number(id));

        if (index !== -1) {
            people.splice(index, 1);
            console.log("\nPerson deleted.\n");
        } else {
            console.log("\nPerson not found.\n");
        }

        showMenu();
    });
}

function viewNames() {
    if (people.length === 0) {
        console.log("\nNo people found.\n");
        showMenu();
        return;
    }

    people.forEach((p) => {
        console.log(p.firstName + " " + p.lastName + " | " + p.city);
    });

    showMenu();
}

addPeople();