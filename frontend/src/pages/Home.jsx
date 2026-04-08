import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400);
        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get(`/events?search=${search}`);
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen px-4 md:px-10 bg-gradient-to-br from-gray-100 via-white to-gray-200">

            {/* HERO SECTION */}
            <div className="relative bg-black text-white rounded-3xl overflow-hidden mb-16 shadow-2xl border border-white/10">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">

                    <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/20">
                        Welcome to Eventora
                    </span>

                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
                        Find Your Next <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                            Unforgettable
                        </span> Experience
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                        Discover amazing tech conferences, music festivals and workshops happening near you.
                    </p>

                    {/* SEARCH */}
                    <div className="w-full max-w-2xl relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-6 text-gray-500 text-xl" />

                        <input
                            type="text"
                            placeholder="Search events..."
                            className="w-full pl-16 pr-6 py-5 rounded-full text-lg text-black bg-white/95 border-2 border-transparent focus:border-gray-500 focus:outline-none transition"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>


            {/* FEATURES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">

                <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition duration-300 text-center">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto">
                        <FaRegClock />
                    </div>

                    <h3 className="text-xl font-bold mb-3">Fast Booking</h3>

                    <p className="text-gray-500 text-sm">
                        Secure tickets instantly with our super fast booking system.
                    </p>
                </div>

                <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition duration-300 text-center">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto">
                        <FaTicketAlt />
                    </div>

                    <h3 className="text-xl font-bold mb-3">Seamless Access</h3>

                    <p className="text-gray-500 text-sm">
                        Download tickets instantly and manage them easily.
                    </p>
                </div>

                <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-md border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition duration-300 text-center">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto">
                        <FaShieldAlt />
                    </div>

                    <h3 className="text-xl font-bold mb-3">Secure Platform</h3>

                    <p className="text-gray-500 text-sm">
                        All bookings protected with OTP security and encryption.
                    </p>
                </div>

            </div>


            {/* EVENTS HEADER */}

            <div className="flex items-center justify-between mb-10 border-b pb-4">
                <h2 className="text-3xl font-extrabold">Upcoming Events</h2>
                <div className="text-gray-500">{events.length} results</div>
            </div>


            {/* EVENTS GRID */}

            {loading ? (
                <div className="text-center py-20 text-xl font-semibold">
                    Loading events...
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 text-xl text-gray-500">
                    No events found
                </div>
            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {events.map(event => (

                        <div
                            key={event._id}
                            className="group bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-2 flex flex-col border border-gray-100"
                        >

                            {/* IMAGE */}

                            <div className="h-52 overflow-hidden relative">

                                {(event.image || event.imageurl) ? (

                                    <img
                                        src={event.image || event.imageurl}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                ) : (

                                    <div className="w-full h-full flex items-center justify-center bg-gray-200 font-bold">
                                        {event.category}
                                    </div>

                                )}

                                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-bold shadow">
                                    {event.ticketPrice === 0 ? "FREE" : `₹${event.ticketPrice}`}
                                </div>

                            </div>


                            {/* CONTENT */}

                            <div className="p-6 flex flex-col flex-grow">

                                <div className="text-xs uppercase font-bold text-gray-600 mb-2">
                                    {event.category}
                                </div>

                                <h2 className="text-xl font-bold mb-3">
                                    {event.title}
                                </h2>


                                <div className="flex flex-col gap-2 text-gray-600 text-sm mb-4">

                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt />
                                        {new Date(event.date).toLocaleDateString()}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt />
                                        {event.location}
                                    </div>

                                </div>


                                {/* SEATS */}

                                <div className="mt-auto">

                                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">

                                        <div
                                            className="bg-gradient-to-r from-gray-800 to-black h-2 rounded-full"
                                            style={{
                                                width: `${(event.availableSeats / event.totalSeats) * 100}%`
                                            }}
                                        ></div>

                                    </div>

                                    <p className="text-xs text-gray-500 mb-4">
                                        {event.availableSeats} of {event.totalSeats} seats remaining
                                    </p>


                                    {/* BUTTON */}

                                    <Link
                                        to={`/events/${event._id}`}
                                        className="block w-full text-center bg-gradient-to-r from-gray-900 to-black hover:opacity-90 text-white font-semibold py-2.5 rounded-xl transition duration-300 shadow hover:shadow-lg"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}


            {/* FOOTER */}

            <footer className="mt-20 pt-10 pb-6 border-t text-center">

                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaTicketAlt className="text-2xl" />
                    <span className="text-xl font-bold">Eventora</span>
                </div>

                <p className="text-gray-500 text-sm max-w-md mx-auto mb-4">
                    Discover, manage and attend world class events near you.
                </p>

                <div className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Eventora Platform
                </div>

            </footer>

        </div>
    );
};

export default Home;