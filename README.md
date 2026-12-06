# Book Tracking Site (Bookbox)

A website about book tracking made by 4 Çukurova University 2nd class students for the CEN227 Internet Programming midterm project.
Users can browse books, see their details, add new books or reviews, and see their reading history.

## Group Members

 - İbrahim Düşürge - 2025555035
- Recep Akti - 2024555005
- Berke Nergizli - 2025555059
- Furkan Çolak - 2024555026

## Pages

| Page | File | Description |
|---|---|---|
| Home | `ana-sayfa/index.html` | Welcome page with shelves showing the 10 highest rated books. |
| List | `kitapligim/library.html` | Lists all books. Books can be searched and filtered by status (To Read, Reading, Read), and shown as cards or as a list. |
| Detail | `kitap-detayi/details.html` | Shows all information about the selected book: cover, author, pages, genre, summary, rating and reviews. The reading status can be changed and a review can be written. |
| Form | `kitap-ekle/add-book.html` | Form for adding a new book. Fields are validated before saving. |
| Table | `okuma-gecmisi/history.html` | Shows reading statistics (books read, pages read, currently reading) and the books read. |

## User Flow

1. Choose a book on the **Library** page.
2. Its information opens on the **Book Details** page (the book's id is sent in the URL, e.g. `details.html?id=3`).
3. Change its status or write a review, or add a new book with the **Add Book** form.
4. See all reading data together on the **Reading History** page.

## Technologies

- **HTML** for page structure
- **CSS** for design (box model, flexbox, positioning, media queries)
- **JavaScript** for dynamic content, passing data between pages (URL parameters and `localStorage`) and form validation

## Folder Structure

```
Book Tracking/
├── ana-sayfa/       Home page
├── kitapligim/      List page
├── kitap-detayi/    Detail page
├── kitap-ekle/      Form page
├── okuma-gecmisi/   Table page
├── kapaklar/        Book cover images
└── ortak/           Shared files (books.js, reviews.js, ortak.js, style.css)
```

## How to Run

No installation is needed. Download the project and open `Book Tracking/ana-sayfa/index.html` in a web browser.
