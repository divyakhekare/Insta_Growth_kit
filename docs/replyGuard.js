function canReply(commentType) {
    if (commentType === 'PRICE' || commentType ==='LINK')
    {
        return true;
    }
    return false;
}

module.exports = canReply;