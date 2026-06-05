// App.js
import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import BookList from './BookList';
import BookDetail from './BookDetail';
import MemberList from './MemberList';
import MemberDetail from './MemberDetail';
import BorrowingList from './BorrowingList';
import BorrowingDetail from './BorrowingDetail';
import FineList from './FineList';
import FineDetail from './FineDetail';

function App() {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [borrowings, setBorrowings] = useState([]);
  const [fines, setFines] = useState([]);
  const [token, setToken] = useState('');

  useEffect(() => {
    fetch('/api/books')
      .then(response => response.json())
      .then(data => setBooks(data));

    fetch('/api/members')
      .then(response => response.json())
      .then(data => setMembers(data));

    fetch('/api/borrowings')
      .then(response => response.json())
      .then(data => setBorrowings(data));

    fetch('/api/fines')
      .then(response => response.json())
      .then(data => setFines(data));
  }, []);

  const handleLogin = (username, password) => {
    fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })
      .then(response => response.json())
      .then(data => setToken(data.token));
  };

  const handleRegister = (username, password) => {
    fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })
      .then(response => response.json())
      .then(data => console.log(data));
  };

  return (
    <div>
      <Navbar token={token} />
      <Sidebar />
      <div>
        <BookList books={books} />
        <BookDetail book={books[0]} />
        <MemberList members={members} />
        <MemberDetail member={members[0]} />
        <BorrowingList borrowings={borrowings} />
        <BorrowingDetail borrowing={borrowings[0]} />
        <FineList fines={fines} />
        <FineDetail fine={fines[0]} />
      </div>
    </div>
  );
}

export default App;