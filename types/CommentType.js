const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLNonNull,
    GraphQLEnumType,
    GraphQLUnionType,
} = require('graphql');
const PostType = require('./PostType');
const VideoType = require('./VideoType');
const Post = require('../models/Post');
const Video = require('../models/Video');

 const CommentEnumType = new GraphQLEnumType({
    name: "CommentType",
    values: {
        POST: { value: "Post" },
        VIDEO: { value: "Video" }
    }
})

const commentTableType = new GraphQLUnionType({
    name: "CommentTableUninon",
    description: "Comment based on content",
    types: [PostType, VideoType],
    resolveType: (value) => {
        console.log("value", value);

        if(value.url){
            return "Video"
        }

        return "Post"
    }
})

const CommentType = new GraphQLObjectType({
    name: "Comment",
    fields: () => {
        return {
            id: {
                type: GraphQLID
            },
            content: {
                type: new GraphQLNonNull(GraphQLString)
            },
            commentTableId: {
                type: GraphQLID
            },
            commentTableType: {
                type: new GraphQLNonNull(CommentEnumType),
            },
            commentTableData: {
                type: commentTableType,
                async resolve(parent) {
                    if(parent.commentTableType == "Post"){
                        return await Post.findById(parent.commentTableId)
                    }
                    if(parent.commentTableType == "Video"){
                        return await Video.findById(parent.commentTableId)
                    }

                    return null
                }
            }
        }   
    }
})

module.exports = {
    CommentEnumType,
    CommentType
};