document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    setupFormHandler();
});

// Load all books
async function loadBooks() {
    try {
        const response = await fetch('/api/books', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error loading books:', error);
        alert('Error loading books');
    }
}

// Display books in the list
function displayBooks(books) {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = '';

    books.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-item';
        bookElement.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>ISBN:</strong> ${book.isbn}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Published Year:</strong> ${book.publishedYear}</p>
            <p><strong>Description:</strong> ${book.description}</p>
            <p><strong>Status:</strong> ${book.available ? 'Available' : 'Not Available'}</p>
            <button onclick="deleteBook('${book._id}')">Delete</button>
            <button onclick="toggleAvailability('${book._id}', ${!book.available})">
                ${book.available ? 'Mark as Unavailable' : 'Mark as Available'}
            </button>
        `;
        bookList.appendChild(bookElement);
    });
}

// Handle form submission
function setupFormHandler() {
    const form = document.getElementById('addBookForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            title: form.title.value,
            author: form.author.value,
            isbn: form.isbn.value,
            category: form.category.value,
            description: form.description.value,
            publishedYear: parseInt(form.publishedYear.value)
        };

        try {
            const response = await fetch('/api/books', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                form.reset();
                loadBooks();
                alert('Book added successfully!');
            } else {
                const error = await response.json();
                alert(error.message || 'Error adding book');
            }
        } catch (error) {
            console.error('Error adding book:', error);
            alert('Error adding book');
        }
    });
}

// Delete a book
async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) {
        return;
    }

    try {
        const response = await fetch(`/api/books/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadBooks();
            alert('Book deleted successfully!');
        } else {
            const error = await response.json();
            alert(error.message || 'Error deleting book');
        }
    } catch (error) {
        console.error('Error deleting book:', error);
        alert('Error deleting book');
    }
}

// Toggle book availability
async function toggleAvailability(id, newAvailability) {
    try {
        const response = await fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ available: newAvailability })
        });

        if (response.ok) {
            loadBooks();
            alert('Book availability updated successfully!');
        } else {
            const error = await response.json();
            alert(error.message || 'Error updating book availability');
        }
    } catch (error) {
        console.error('Error updating book:', error);
        alert('Error updating book availability');
    }
}