const fs = require("fs")

const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("data.json").toString()
        return JSON.parse(dataJson)
    }
    catch {
        return []
    }
}

const savealldata = (allData) => {
    const saveallDataJson = JSON.stringify(allData)
    fs.writeFileSync("data.json", saveallDataJson)
}

const addPerson = (id, fname, lname, age, city) => {
    const allData = loadInfo()

    const duplicatedData = allData.filter((obj) => {
        return obj.id === id
    })

    if (duplicatedData.length == 0) {
        allData.push({
            id: id,
            fname: fname,
            lname: lname,
            age: age,
            city: city
        })
        savealldata(allData)
        console.log("data added successfully")
    } else {
        console.log("ERROR DUPLICATED DATA")
    }
}

const deleteData = (id) => {
    const allData = loadInfo()

    const dataTokeep = allData.filter((obj) => {
        return obj.id !== id
    })

    savealldata(dataTokeep)
    console.log("data deleted successfully")
}

const deleteAllData = () => {
    const allData = []
    savealldata(allData)
    console.log("all data deleted successfully")
}

const readData = (id) => {
    const allData = loadInfo()

    const itemNeeded = allData.find((obj) => {
        return obj.id == id
    })

    if (itemNeeded) {
        console.log(itemNeeded)
    } else {
        console.log("ID NEEDED NOT FOUND")
    }
}

const listData = () => {
    const allData = loadInfo()

    allData.forEach((obj) => {
        console.log(obj.fname, obj.lname, obj.city)
    })
}

module.exports = {
    loadInfo,
    savealldata,
    addPerson,
    deleteData,
    deleteAllData,
    readData,
    listData
}