const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLNonNull,
} = require('graphql');

const PostType = new GraphQLObjectType({
    name: "Post",
    fields: () => {
        return {
            id: {
                type: GraphQLID
            },
            title: {
                type: new GraphQLNonNull(GraphQLString)
            },
            content: {
                type: new GraphQLNonNull(GraphQLString)
            }
        }
    }
})

module.exports = PostType;