const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let people = [];

function addPeople() {
    let count = 0;

    function addPerson() {
        let person = {};

        console.log(`\n=========== ADD PERSON ${count + 1} OF 10 ===========`);

        function askField(field) {
            switch (field) {
                case "id":
                    rl.question("  ID: ", (value) => {
                        let id = Number(value);

                        if (value.trim() === "" || !Number.isInteger(id) || id <= 0) {
                            console.log("  Invalid ID. ID must be a positive number.\n");
                            askField("id"); 
                        } else {
                            person.id = id;
                            askField("firstName");
                        }
                    });
                    break;

                case "firstName":
                    rl.question("  First Name: ", (value) => {
                        if (value.trim() === "") {
                            console.log("  First name cannot be empty.\n");
                            askField("firstName");
                        } else {
                            person.firstName = value.trim();
                            askField("lastName");
                        }
                    });
                    break;

                case "lastName":
                    rl.question("  Last Name: ", (value) => {
                        if (value.trim() === "") {
                            console.log("  Last name cannot be empty.\n");
                            askField("lastName");
                        } else {
                            person.lastName = value.trim();
                            askField("age");
                        }
                    });
                    break;

                case "age":
                    rl.question("  Age: ", (value) => {
                        let age = Number(value);

                        if (value.trim() === "" || !Number.isInteger(age) || age <= 0 || age > 120) {
                            console.log("  Invalid age. Age must be a number between 1 and 120.\n");
                            askField("age");
                        } else {
                            person.age = age;
                            askField("city");
                        }
                    });
                    break;

                case "city":
                    rl.question("  City: ", (value) => {
                        if (value.trim() === "") {
                            console.log("  City cannot be empty.\n");
                            askField("city");
                        } else {
                            person.city = value.trim();
                            people.push(person);
                            count++;
                            console.log(`\n  [PERSON ${count} ADDED SUCCESSFULLY]\n`);
                            if (count < 10) {
                                addPerson();
                            } else {
                                console.log("------------------------------------------");
                                console.log("        10 PEOPLE ADDED SUCCESSFULLY!");
                                console.log("------------------------------------------");
                                showMenu();
                            }
                        }
                    });
                    break;
            }
        }
        askField("id");
    }
    addPerson();
}

function viewAllPeople() {
    if (people.length === 0) {
        console.log("\nThere are no people in the list.\n");
        showMenu();
        return;
    }

    console.log("\n============== ALL PEOPLE ==============\n");
    people.forEach((person) => {
        console.log(`  ID: ${person.id}`);
        console.log(`  Name: ${person.firstName} ${person.lastName}`);
        console.log(`  Age: ${person.age}`);
        console.log(`  City: ${person.city}`);
        console.log("  ------------------------------");
    });

    showMenu();
}

function viewSpecificPerson() {
    if (people.length === 0) {
        console.log("\nThere are no people in the list.\n");
        showMenu();
        return;
    }

    rl.question("  Enter person ID: ", (id) => {
        let person = people.find((p) => p.id === Number(id));

        if (person) {
            console.log("\n========== PERSON INFORMATION ==========");
            console.log(`  ID: ${person.id}`);
            console.log(`  First Name: ${person.firstName}`);
            console.log(`  Last Name: ${person.lastName}`);
            console.log(`  Age: ${person.age}`);
            console.log(`  City: ${person.city}`);
        } else {
            console.log("\n  Person not found.\n");
        }

        showMenu();
    });
}
function deleteAllPeople() {
    people = [];
    console.log("\n  All people have been deleted.\n");
    showMenu();
}

function deleteSpecificPerson() {
    if (people.length === 0) {
        console.log("\nThere are no people in the list.\n");
        showMenu();
        return;
    }

    rl.question("  Enter person ID to delete: ", (id) => {
        let index = people.findIndex((p) => p.id === Number(id));

        if (index !== -1) {
            people.splice(index, 1);
            console.log("\n  Person deleted successfully.\n");
        } else {
            console.log("\n  Person not found.\n");
        }
        showMenu();
    });
}

function showNamesAndCities() {
    if (people.length === 0) {
        console.log("\nThere are no people in the list.\n");
        showMenu();
        return;
    }

    console.log("\n========== FULL NAME & CITY ==========\n");

    people.forEach((person) => {
        console.log(`  ${person.firstName} ${person.lastName}  ->  ${person.city}`);
    });

    showMenu();
}

function showMenu() {
    console.log(`
====================================
          PEOPLE MANAGEMENT
====================================

  1. View all people
  2. View a specific person by ID
  3. Delete all people
  4. Delete a specific person by ID
  5. View the full name and city of each person
  6. Exit
`);

    rl.question("  Choose an option (1-6): ", (choice) => {
        switch (choice) {
            case "1":
                viewAllPeople();
                break;

            case "2":
                viewSpecificPerson();
                break;

            case "3":
                deleteAllPeople();
                break;

            case "4":
                deleteSpecificPerson();
                break;

            case "5":
                showNamesAndCities();
                break;

            case "6":
                console.log("\n  Goodbye!\n");
                rl.close();
                break;

            default:
                console.log("\n  Invalid option. Please choose a number from 1 to 6.\n");
                showMenu();
        }
    });
}

console.log("====================================");
console.log("   PLEASE ENTER DATA FOR 10 PEOPLE");
console.log("====================================");

addPeople();