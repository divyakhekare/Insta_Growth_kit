const classifyComment = require("./commentClassifier");

const comments = [
    "price please",
    "kitne ka hai",
    "send me link",
    "Nice product"
]

comments.forEach((comment) => {
     console.log(comment, "=>", classifyComment(comment));
})