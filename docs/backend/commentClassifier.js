function classifyComment(comment){
    const text = comment.toLowerCase();

    if(
        text.includes("price") ||    
        text.include("price ?") ||
        text.include("kitne ka hai") ||
        text.include("कितने का है ")
    ){
        return "PRICE";
    }
    if(
        text.include("link") ||
        text.include("buy") ||
        text.include("order")
    ){
        return "LINK";
    }
    return "OTHER";
}

module.exports = classifyComment; 

