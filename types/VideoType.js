const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLNonNull,
} = require('graphql');

const VideoType = new GraphQLObjectType({
    name: "Video",
    fields: () => {
        return {
            id: {
                type: GraphQLID
            },
            title: {
                type: new GraphQLNonNull(GraphQLString)
            },
            url: {
                type: new GraphQLNonNull(GraphQLString)
            }
        }
    }
})

module.exports = VideoType;