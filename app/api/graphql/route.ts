// app/api/graphql/route.ts

import { createSchema, createYoga } from 'graphql-yoga';
import { prisma } from '@/lib/prisma';

const { handleRequest } = createYoga({
    schema: createSchema({
        typeDefs: `
            type Author {
                id: String!
                name: String!
                createdAt: String!
                books: [Book!]!
            }

            type Book {
                id: String!
                title: String!
                authorId: String!
                author: Author!
            }

            type Query {
                greetings: String!
                
                authors: [Author!]!
                author(id: String!): Author

                books: [Book!]!
                book(id: String!): Book
            }

            type Mutation {
                createAuthor(name: String!): Author!

                createBook(title: String!, authorId: String!): Book!

                deleteBook(id: String!): Book
            }
        `,

        resolvers: {
            Query: {

                greetings: () => "Hello world!",

                // Get all authors (with books)
                authors: async () => {
                    return prisma.author.findMany({
                        include: { books: true },
                    });
                },

                // Get single author
                author: async (_: any, { id }: { id: string }) => {
                    return prisma.author.findUnique({
                        where: { id },
                        include: { books: true },
                    });
                },

                // Get all books (with author)
                books: async () => {
                    return prisma.book.findMany({
                        include: { author: true },
                    });
                },

                // Get single book
                book: async (_: any, { id }: { id: string }) => {
                    return prisma.book.findUnique({
                        where: { id },
                        include: { author: true },
                    });
                },
            },

            Mutation: {
                // Create author
                createAuthor: async (_: any, { name }: { name: string }) => {
                    return prisma.author.create({
                        data: { name },
                    });
                },


                createBook: async (
                    _: any,
                    { title, authorId }: { title: string; authorId: string }
                ) => {
                    return prisma.book.create({
                        data: {
                            title,
                            authorId,
                        },
                        include: { author: true },
                    });
                },

                deleteBook: async (_: any, { id }: { id: string }) => {
                    return prisma.book.delete({
                        where: { id },
                    });
                },
            },
        },
    }),

    graphqlEndpoint: '/api/graphql',
    fetchAPI: { Response },
});

export { handleRequest as GET, handleRequest as POST };