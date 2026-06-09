const {
    GraphQLObjectType,
    GraphQLID,
    GraphQLString,
    GraphQLList,
} = require('graphql');

const Author = require('../models/Author');
const Category = require('../models/Category');
const BookCategorytype = require('./BookCategoryType');

const BookType = new GraphQLObjectType({
    name: "Book",
    fields: () => {
        const AuthorType = require('./AuthorType');
        return {
            id: {
                type: GraphQLID
            },
            title: {
                type: GraphQLString
            },
            authorId: {
                type: GraphQLID
            },
            author: {
                type: AuthorType,
                async resolve(parent) {
                    return await Author.findById(parent.authorId);
                }
            },
            categories: {
                type: new GraphQLList(BookCategorytype),
                async resolve(parent) {
                    const categories = await Category.find({ _id: { $in: parent.categoryIds } });
                    return categories.map(category => ({
                        id: category._id.toString(),
                        name: category.name,
                        authorId: parent.authorId
                    }));
                }
            }
        }
    }
})

module.exports = BookType;