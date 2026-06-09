    const {
        GraphQLString,
        GraphQLObjectType,
        GraphQLSchema,
        GraphQLInt,
        GraphQLList,
        GraphQLInputObjectType,
        GraphQLNonNull
    } = require('graphql');

    const mockUser = [
    {
        "id": 1,
        "firstName": "Sheffie",
        "lastName": "Iddon",
        "email": "siddon0@usa.gov",
        "gender": "Male",
        "age": 22
    },
    {
        "id": 2,
        "firstName": "Iggy",
        "lastName": "Scrace",
        "email": "iscrace1@dell.com",
        "gender": "Male",
        "age": 24
    },
    {
        "id": 3,
        "firstName": "Belinda",
        "lastName": "Lyfield",
        "email": "blyfield2@elpais.com",
        "gender": "Female",
        "age": 27
    },
    {
        "id": 4,
        "firstName": "Nicholle",
        "lastName": "Fulep",
        "email": "nfulep3@examiner.com",
        "gender": "Female",
        "age": 29
    },
    {
        "id": 5,
        "firstName": "Bruno",
        "lastName": "Sellstrom",
        "email": "bsellstrom4@twitpic.com",
        "gender": "Male",
        "age": 29
    },
    {
        "id": 6,
        "firstName": "Zebulen",
        "lastName": "Buckam",
        "email": "zbuckam5@japanpost.jp",
        "gender": "Male",
        "age": 29
    },
    {
        "id": 7,
        "firstName": "Warren",
        "lastName": "Bottlestone",
        "email": "wbottlestone6@cnn.com",
        "gender": "Male",
        "age": 29
    },
    {
        "id": 8,
        "firstName": "Guenevere",
        "lastName": "Binyon",
        "email": "gbinyon7@livejournal.com",
        "gender": "Female",
        "age": 26
    },
    {
        "id": 9,
        "firstName": "Storm",
        "lastName": "MacCart",
        "email": "smaccart8@bing.com",
        "gender": "Female",
        "age": 28
    },
    {
        "id": 10,
        "firstName": "Kerby",
        "lastName": "Delgardo",
        "email": "kdelgardo9",
        "gender": "Male",
        "age": 29
    }
    ];

    const userInputType = new GraphQLInputObjectType({
        name: 'UserInput',
        fields: {
            firstName: {
                type: new GraphQLNonNull(GraphQLString)
            },
            lastName: {
                type: new GraphQLNonNull(GraphQLString)
            },
            email: {
                type: new GraphQLNonNull(GraphQLString)
            },
            gender: {
                type: new GraphQLNonNull(GraphQLString)
            },
            age: {
                type: new GraphQLNonNull(GraphQLInt)
            },
        }
    });

    const userQuerType = new GraphQLObjectType({
        name: 'User',
        fields: {
            id: {
                type: GraphQLString
            },
            firstName: {
                type: GraphQLString
            },
            lastName: {
                type: GraphQLString
            },
            email: {
                type: GraphQLString
            },
            gender: {
                type: GraphQLString
            },
            age: {
                type: GraphQLInt
            }
        }
    });

    const queryType = new GraphQLObjectType({
        name: 'Query',
        fields: {
            hello: {
                type: GraphQLString,
                resolve () {
                    return 'Hello, world!';
                }
            },
            hi: {
                type: GraphQLString,
                resolve () {
                    return 'Hi, there!';
                }
            },
            users: {
                type: new GraphQLList(userQuerType),
                async resolve () {
                    return mockUser;

                    // fetch users logic for Mongo db
                    // return await User.find();
                }
            },
            user: {
                type: userQuerType,
                args: { id: { type: GraphQLInt } },
                async resolve (parent, args) {
                    return mockUser.find(user => user.id === args.id);
                    
                    // fetch user by id logic for Mongo db
                    // return await User.findById(args.id);
                }
            }
        }
    });

    const mutationType = new GraphQLObjectType({
        name: "Mutation",
        fields: {
            createuser: {
                type: userQuerType,
                // args : {
                //     id: { type: GraphQLInt },
                //     firstName: { type: GraphQLString },
                //     lastName: { type: GraphQLString },
                //     email: { type: GraphQLString },
                //     gender: { type: GraphQLString },
                //     age: { type: GraphQLInt }
                // },
                args: {
                    input: {
                        type: userInputType
                    }
                },
                async resolve (parent, args) {
                    
                    const { input } = args;

                    if(!input.firstName || input.firstName.trim() === '' || !input.firstName.length < 3) {
                        throw new Error('First name is required and must be at least 3 characters long.');
                    }

                    const existingUser = mockUser.find(user => user.email === args.email);
                    if (existingUser) {
                        throw new Error(`User with email ${args.email} already exists.`);
                    }

                    const newUser = {
                        id: mockUser.length + 1,
                        firstName: args.firstName,
                        lastName: args.lastName,
                        email: args.email,  
                        gender: args.gender,
                        age: args.age,
                    };
                    mockUser.push(newUser);
                    return newUser;

                    // Mongo db save user logic
                    // const user = new User({
                    //     firstName: args.firstName,
                    //     lastName: args.lastName,
                    //     email: args.email,
                    //     gender: args.gender,
                    //     age: args.age
                    // });
                    // return await user.save();
                }
            },

            updaeUser: {
                type: userQuerType,
                args : {
                    id: { type: GraphQLInt },
                    firstName: { type: GraphQLString },
                    lastName: { type: GraphQLString },
                    email: { type: GraphQLString },
                },
                async resolve (parent, args) {
                    const user = mockUser.find(user => user.id === args.id);

                    if (!user) {
                        throw new Error(`User with id ${args.id} not found.`);
                    }   

                    user.firstName = args.firstName || user.firstName;
                    user.lastName = args.lastName || user.lastName;
                    user.email = args.email || user.email;

                    return user;

                    // // Mongo db update user logic
                    // const user = await User.findByIdAndUpdate(
                    //     args.id,
                    //     {
                    //         firstName: args.firstName,
                    //         lastName: args.lastName,
                    //         email: args.email
                    //     },
                    //     { new: true }
                    // )

                    // if(!user) {
                    //     throw new Error(`User with id ${args.id} not found.`);
                    // }

                    // return user;
                }
            },

            deleteUser: {
                type: userQuerType,
                args : {
                    id: { type: GraphQLInt }
                },
                async resolve (parent, args) {
                    const userIndex = mockUser.findIndex(user => user.id === args.id);

                    if (userIndex === -1) {
                        throw new Error(`User with id ${args.id} not found.`);
                    }
                    const deletedUser = mockUser.splice(userIndex, 1)[0];
                    return deletedUser;

                    // Delete user logic for Mongo db
                    // const user = await User.findByIdAndDelete(args.id);

                    // if (!user) {
                    //     throw new Error(`User with id ${args.id} not found.`);
                    // }

                    // return user;
                }
            }
        }
    });

    module.exports = new GraphQLSchema({
        name: 'MySchema',
        description: 'A simple GraphQL schema',
        query: queryType,
        mutation: mutationType
    })