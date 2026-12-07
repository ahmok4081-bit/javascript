const student = {
    name: "Sakada",
    age: 19,
    major: "Computer Science",
    university: "NUM"
};

for (const key of Object.keys(student)) {
    console.log(key + ": " + student[key]);
}