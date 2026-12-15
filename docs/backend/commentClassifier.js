function classifyComment(comment){
    const text = comment.toLowerCase();

    if(
        text.includes("price") ||    
        text.includes("price ?") ||
        text.includes("kitne ka hai") ||
        text.includes("कितने का है ")
    ){
        return "PRICE";
    }
    if(
        text.includes("link") ||
        text.includes("buy") ||
        text.includes("order")
    ){
        return "LINK";
    }
    return "OTHER";
}

module.exports = classifyComment; 

