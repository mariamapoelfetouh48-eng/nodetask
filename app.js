const data = require("./data")
const yargs = require("yargs")

yargs.command({
    command: "add",
    describe: "to add an item",
    builder: {
        id: {
            describe: "id",
            demandOption: true,
            type: "number"
        },
        fname: {
            describe: "first name",
            demandOption: true,
            type: "string"
        },
        lname: {
            describe: "last name",
            demandOption: true,
            type: "string"
        },
        age: {
            describe: "age",
            demandOption: true,
            type: "number"
        },
        city: {
            describe: "city",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        data.addPerson(x.id, x.fname, x.lname, x.age, x.city)
    }
})

yargs.command({
    command: "read",
    describe: "to read an item",
    builder: {
        id: {
            describe: "id",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        data.readData(x.id)
    }
})

yargs.command({
    command: "list",
    describe: "to list data",
    handler: () => {
        data.listData()
    }
})

yargs.command({
    command: "delete",
    describe: "to delete an item",
    builder: {
        id: {
            describe: "id",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        data.deleteData(x.id)
    }
})

yargs.command({
    command: "deleteAll",
    describe: "to delete all items",
    handler: () => {
        data.deleteAllData()
    }
})

yargs.parse()