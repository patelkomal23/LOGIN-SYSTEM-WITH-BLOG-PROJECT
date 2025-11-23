import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "userModel",
        required: true
    }
}, { timestamps: true });

const CommentModel = mongoose.model('commentModel', commentSchema);
export default CommentModel;
