

const users = [
    { id: 101, name: " Ada ", scores: [10, 20, 30] },
    { id: 102, name: "", scores: [5, 0, 15] },
    { id: 103, name: null, scores: [7, 14] },
    { id: 104, scores: [3, 3, 3, 3] },
    { id: 105, name: "Grace", scores: [] }
];
function normalizeName(value) {
    if (value === null || typeof value === "undefined") {
        return "Unknown";
    }
    if (typeof value !== "string") {
        return "Unknown";
    }
    if (value.trim() === "") {
        return "Unknown";
    }
    return value.trim();
}
console.log(normalizeName("sakada "));
//2222222222
function averageScore(scores){
    if (!Array.isArray(scores)){
        throw  new Error("score must be an array");
    }
    if (scores.length == 0){
        return null
    }else{
        /// this is my idea
        let total = 0;

        for (let i = 0; i < scores.length; i++) {
            total += scores[i];
        return Math.round((total / scores.length) * 100) /100;
        }
        
    }
}
console.log(averageScore([2,34,54,5,456,6]))

//3333333
function bulidUserSummary(user) {
    if (user !== null || typeof user === "object" || Array.isArray(user)){
        throw new console.error("user must be an object");
        
    }
    const scores = Array.isArray(user.scores) ? user.scores : [];
    const name = normalizeName(user["name"]);

    return {
        id: user.id,
        name: name,
        scoreCount: scores.length,
        avg: averageScore(scores)
    };

}
function summarizeUSers(userArray){
    if (!Array.isArray){
        throw error("userArray must be an Array");
    }
    return userArray.map(bulidUserSummary);
}
function safeSummarizeUsers(userArray){
    try{
        const data = safeSummarizeUsers(userArray);
        return { ok: true, data};
    } catch (err){
        return { ok: false, error: err.message };
    }
}