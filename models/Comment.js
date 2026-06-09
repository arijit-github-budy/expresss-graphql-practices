const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    commentTableId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    commentTableType: {
        type: String,
        enum: ["Post", "Video"],
        required: true
    }
});

const Comment = mongoose.model('Comment', CommentSchema);

module.exports = Comment;