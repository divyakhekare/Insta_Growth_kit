const replies = {
    PRICE:"Thanks for your interest Please check the product details.",
    LINK:"Thanks! Please visit our shop link to explore the product."
};
function getReply(commentType){
    return replies[commentType] || null;
}
module.exports = getReply;