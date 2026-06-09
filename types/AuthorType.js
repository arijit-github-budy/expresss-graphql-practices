const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLList,
    GraphQLNonNull,
    GraphQLInt,
} = require('graphql');

const Book = require('../models/Book');
const BookPaginationType = require('./BookPaginationType');

const AuthorType = new GraphQLObjectType({
    name: "Author",
    fields: () => {
        const BookType = require('./BookType');
        return {
            id: {
                type: GraphQLID
            },
            name: {
                type: GraphQLString
            },
            books: {
                // type: new GraphQLList(BookType),
                type: BookPaginationType,
                args: {
                    page: {
                        type: new GraphQLNonNull(GraphQLInt)
                    },
                },
                async resolve(parent, { page=1 }) {
                    const limit = 10;
                    const skip = (page - 1) * limit;

                    const books = await Book.find({ authorId: parent.id }).skip(skip).limit(limit);
                    const totalBooks = await Book.countDocuments({ authorId: parent.id });
                    const totalPages = Math.ceil(totalBooks / limit);

                    return {
                        books,
                        totalPages,
                        currentPage: page,
                        hasNextPage: page < totalPages,
                        hasPreviousPage: page > 1
                    };
                }
            }
        }
    }
})

module.exports = AuthorType;