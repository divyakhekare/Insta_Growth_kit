
const repliedComments = new Set();

function canReply(commentType, commentId) {
    if (commentType !== "PRICE" && commentType !== "LINK") {
        return false;
    }

    if (!commentId || repliedComments.has(commentId)) {
        return false;
    }

    repliedComments.add(commentId);
    return true;
}

module.exports = canReply;