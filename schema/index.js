const { GraphQLObjectType, GraphQLString, GraphQLSchema, GraphQLID, GraphQLNonNull, GraphQLList, GraphQLInt } = require("graphql");
const AuthorType = require("../types/AuthorType");
const BookType = require("../types/BookType");
const Author = require("../models/Author");
const Book = require("../models/Book");
const BookPaginationType = require("../types/BookPaginationType");
const Category = require("../models/Category");
const BookCategorytype = require("../types/BookCategoryType");
const PostType = require("../types/PostType");
const VideoType = require("../types/VideoType");
const { CommentType, CommentEnumType } = require("../types/CommentType");
const Post = require("../models/Post");
const Video = require("../models/Video");
const Comment = require("../models/Comment");


const MutationType = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        addAuthor: {
            type: AuthorType,
            args: {
                name: {
                    type: new GraphQLNonNull(GraphQLString)
                }
            },
            async resolve(parent, { name }) {
                const author = new Author({ name });
                return author.save();
            }
        },

        addCategory: {
            type: new GraphQLNonNull(BookCategorytype),
            args: {
                name: {
                    type: new GraphQLNonNull(GraphQLString)
                },
                parentCategory: {
                    type: GraphQLID
                }
            },
            async resolve(parent, { name, parentCategory }) {
                return await new Category({ name, parentCategory }).save();
            }
        },

        addBook: {
            type: BookType,
            args: {
                title: {
                    type: new GraphQLNonNull(GraphQLString)
                },
                authorId: {
                    type: new GraphQLNonNull(GraphQLID)
                },
                categoryIds: {
                    type: new GraphQLList(GraphQLID)
                }
            },
            async resolve(parent, { title, authorId, categoryIds }) {
                const book = new Book({ title, authorId, categoryIds });
                return book.save();
            }
        },

        addPost: {
            type: PostType,
            args: {
                title: {
                    type: new GraphQLNonNull(GraphQLString)
                },
                content: {
                    type: new GraphQLNonNull(GraphQLString)
                },
            },
            async resolve(parent, { title, content }) {
                return await Post({
                    title,
                    content
                }).save();
            }
        },

        addVideo: {
            type: VideoType,
            args: {
                title: {
                    type: new GraphQLNonNull(GraphQLString)
                },
                url: {
                    type: new GraphQLNonNull(GraphQLString)
                },
            },
            async resolve(parent, { title, url }) {
                return await Video({
                    title,
                    url
                }).save();
            }
        },
        
        addComment: {
            type: CommentType,
            args: {
                content: {
                    type: new GraphQLNonNull(GraphQLString)
                },
                commentTableId: {
                    type: new GraphQLNonNull(GraphQLID)
                },
                commentTableType: {
                    type: new GraphQLNonNull(CommentEnumType)
                },
            },
            async resolve(parent, { content, commentTableId, commentTableType }) {
                return await Comment({
                    content,
                    commentTableId,
                    commentTableType
                }).save();
            }
        },
    }
})

const QueryType = new GraphQLObjectType({
    name: "Query",
    fields: {
        authors: {
            type: new GraphQLList(AuthorType),
            async resolve() {
                return Author.find({});
            }
        },
        categories: {
            type: new GraphQLList(BookCategorytype),
            async resolve() {
                return await Category.find({});
            }
        },
        category: {
            type: BookCategorytype,
            args: {
                id: {
                    type: new GraphQLNonNull(GraphQLID)
                }
            },
            async resolve(parent, { id }) {
                return await Category.findById(id);
            }
        },
        books: {
            // type: new GraphQLList(BookType),
            type: BookPaginationType,
            args: {
                authorId: {
                    type: new GraphQLNonNull(GraphQLID)
                },
                page: {
                    type: new GraphQLNonNull(GraphQLInt)
                }
            },
            async resolve(parent, { authorId, page = 1 }) {
                //  return Book.find({ authorId }).skip(0).limit(10);
                const PAGE_SIZE = 10;
                const skip = (page - 1) * PAGE_SIZE;
                if (!authorId) {
                    return Book.find({}).skip(skip).limit(PAGE_SIZE);
                }
                const books = await Book.find({ authorId }).skip(skip).limit(PAGE_SIZE);
                const totalBooks = await Book.countDocuments({ authorId });
                const totalPages = Math.ceil(totalBooks / PAGE_SIZE);
                return {
                    books,
                    totalPages,
                    currentPage: page,
                    hasNextPage: page < totalPages,
                    hasPreviousPage: page > 1
                };
            }
        },
        posts: {
            type: new GraphQLList(PostType),
            async resolve(parent, { page=1 }) {
                const PAGE_SIZE = 10;
                const skip = (page - 1) * PAGE_SIZE;
                return await Post.find({}).skip(skip).limit(PAGE_SIZE);
            }
        },
        videos: {
            type: new GraphQLList(VideoType),
            async resolve(parent, { page=1 }) {
                const PAGE_SIZE = 10;
                const skip = (page - 1) * PAGE_SIZE;
                return await Video.find({}).skip(skip).limit(PAGE_SIZE);;
            }
        },
        comments: {
            type: new GraphQLList(CommentType),
            async resolve(parent, { page=1 }) {
                const PAGE_SIZE = 10;
                const skip = (page - 1) * PAGE_SIZE;
                return await Comment.find({}).skip(skip).limit(PAGE_SIZE);;
            }
        },
    }

});

const schema = new GraphQLSchema({
    name: "Schema",
    description: "Schema for Authors and Books",
    query: QueryType,
    mutation: MutationType
});

module.exports = schema;