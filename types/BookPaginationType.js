const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLList,
    GraphQLNonNull,
    GraphQLInt,
    GraphQLBoolean
} = require('graphql');


const BookPaginationType = new GraphQLObjectType({
    name: "BookPagination",
    fields: () => {
        const BookType = require('./BookType');
        return {
            books: {
                type: new GraphQLList(BookType)
            },
            totalPages: {
                type: new GraphQLNonNull(GraphQLInt)
            },
            currentPage: {
                type: new GraphQLNonNull(GraphQLInt)
            },
            hasNextPage: {
                type: new GraphQLNonNull(GraphQLBoolean)
            },
            hasPreviousPage: {
                type: new GraphQLNonNull(GraphQLBoolean)
            }
        }
    }
});

module.exports = BookPaginationType;