import {BrowserRouter, Routes, Route } from 'react-router';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login.jsx';
import Account from './pages/Account';
import React from 'react';
//import './App.css';

 // our created Header component and the route to each page
export default function App() {
    return (
        <div>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/account" element={<Account />} />
                </Routes>
            </BrowserRouter>

        </div>

    )
};