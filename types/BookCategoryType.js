const { GraphQLObjectType, GraphQLNonNull, GraphQLID, GraphQLList, GraphQLString } = require("graphql");
const Book = require("../models/Book");
const Category = require("../models/Category");


const BookCategorytype = new GraphQLObjectType({
    name: "BookCategory",
    fields: () => {
        const BookType = require("./BookType");

        return {
            id: {
                type: new GraphQLNonNull(GraphQLID)
            },
            name: {
                type: new GraphQLNonNull(GraphQLString)
            },
            parentCategory: {
                type: BookCategorytype,
                async resolve(parent) {
                    return parent.parentCategory ? await Category.findById(parent.parentCategory) : null;
                }
            },
            subCategory: {
                type: new GraphQLList(BookCategorytype),
                async resolve(parent) {
                    return await Category.find({parentCategory: parent.id});
                }
            },
            books: {
                type: new GraphQLList(BookType),
                async resolve(parent) {
                    console.log(parent);
                    return await Book.find({
                        // authorId: parent.authorId,
                        categoryIds: { $in: [parent.id] }
                    });
                }
            }
        }
    }
});

module.exports = BookCategorytype;