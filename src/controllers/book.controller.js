import * as bookService from '../services/book.service.js';

export const addBook = async (req, res, next) => {
    try {
        await bookService.addBook(req.body);
        res.sendStatus(201);
    } catch (e) {
        return next(e);
    }
}

export const findBookByISBN = async (req, res, next) => {
    try {
        const book = await bookService.findBookByIsbn(req.params.isbn);
        return res.json(book);
    } catch (e) {
        return next(e);
    }
}

export const removeBook = async (req, res, next) => {
    try {
        const book = await bookService.removeBook(req.params.isbn);
        return res.json(book);
    } catch (e) {
        return next(e);
    }
}

export const updateBookTitle = async (req, res, next) => {
    try {
        const book = await bookService.updateBookTitle(req.params.isbn, req.params.title);
        return res.json(book);
    } catch (e) {
        return next(e);
    }
}

export const findBooksByAuthor = async (req, res, next) => {
    try {
        const books = await bookService.findBooksByAuthor(req.params.authorName);
        return res.json(books);
    } catch (e) {
        return next(e);
    }
}

export const findBooksByPublisher = async (req, res, next) => {
    try {
        const books = await bookService.findBooksByPublisher(req.params.publisherName);
        return res.json(books);
    } catch (e) {
        return next(e);
    }
}