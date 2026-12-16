import { useEffect, useState } from 'react';
import {apiDelete, apiGet, apiPut} from '../../../services/api.js';

import './Messages.css';

function Messages() {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedMessage, setSelectedMessage] = useState(null);


    useEffect(() => {
        loadMessages();
    }, []);

    const filteredMessages = messages.filter(message => {
        const matchesFilter =
            filter === 'all' ||
            (filter === 'unread' && !message.is_read) ||
            (filter === 'read' && message.is_read);

        const searchTerm = search.toLowerCase();

        const matchesSearch =
            message.name.toLowerCase().includes(searchTerm) ||
            message.email.toLowerCase().includes(searchTerm) ||
            (message.subject || '').toLowerCase().includes(searchTerm);

        return matchesFilter && matchesSearch;
    });
    async function loadMessages() {
        try {
            setLoading(true);
            setError('');

            const result = await apiGet('admin/messages');
            setMessages(result);
        } catch (err) {
            setError('Failed to load messages.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    async function openMessage(message) {
        setSelectedMessage(message);

        if (message.is_read) {
            return;
        }

        try {
            await apiPut(`admin/messages/${message.id}/read`, {});

            const updatedMessage = {
                ...message,
                is_read: true,
            };

            setMessages(prev =>
                prev.map(item =>
                    item.id === message.id ? updatedMessage : item
                )
            );

            setSelectedMessage(updatedMessage);
        } catch (err) {
            console.error(err);
            alert('Failed to mark message as read.');
        }
    }

    function closeMessage() {
        setSelectedMessage(null);
    }

    async function deleteMessage() {
        if (!selectedMessage) {
            return;
        }

        const confirmed = window.confirm(
            'Are you sure you want to delete this message?'
        );

        if (!confirmed) {
            return;
        }

        try {
            await apiDelete(`admin/messages/${selectedMessage.id}`);

            setMessages(prev =>
                prev.filter(message => message.id !== selectedMessage.id)
            );

            setSelectedMessage(null);
        } catch (err) {
            console.error(err);
            alert('Failed to delete message.');
        }
    }

    if (loading) {
        return <div className="messages-loading">Loading messages...</div>;
    }

    if (error) {
        return <div className="messages-error">{error}</div>;
    }

    return (
        <div className="messages-page">
            <div className="messages-header">
                <div>
                    <h1>Messages</h1>
                    <p>Manage messages received from your website.</p>
                </div>

                <button onClick={loadMessages} className="messages-refresh">
                    Refresh
                </button>
            </div>

            <div className="messages-stats">
                <div className="messages-stat-card">
                    <span>Total Messages</span>
                    <strong>{messages.length}</strong>
                </div>

                <div className="messages-stat-card">
                    <span>Unread Messages</span>
                    <strong>
                        {messages.filter(message => !message.is_read).length}
                    </strong>
                </div>
            </div>


            <div className="messages-toolbar">
                <input
                    type="text"
                    className="messages-search"
                    placeholder="Search by name, email or subject..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <div className="messages-filters">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>

                    <button
                        className={filter === 'unread' ? 'active' : ''}
                        onClick={() => setFilter('unread')}
                    >
                        Unread
                    </button>

                    <button
                        className={filter === 'read' ? 'active' : ''}
                        onClick={() => setFilter('read')}
                    >
                        Read
                    </button>
                </div>
            </div>

            <div className="messages-list">
                {filteredMessages.length === 0 ? (
                    <div className="messages-empty">
                        <h3>No messages found</h3>
                        <p>Try changing your search or filter.</p>
                    </div>
                ) : (
                    filteredMessages.map(message => (
                        <div
                            key={message.id}
                            className={`message-card ${!message.is_read ? 'unread' : ''}`}
                            onClick={() => openMessage(message)}
                        >
                            <div className="message-card-info">
                                <h3>{message.name}</h3>
                                <span>{message.email}</span>
                                <p>{message.subject || 'No subject'}</p>
                            </div>

                            <div className="message-card-meta">
                                <span>
                                    {new Date(message.created_at).toLocaleDateString()}
                                </span>

                                {!message.is_read && (
                                    <span className="message-unread-badge">
                                        Unread
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedMessage && (
                <div className="message-modal-overlay" onClick={closeMessage}>
                    <div
                        className="message-modal"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="message-modal-header">
                            <h2>Message Details</h2>

                            <button
                                className="message-modal-close"
                                onClick={closeMessage}
                            >
                                ×
                            </button>
                        </div>

                        <div className="message-modal-info">
                            <div>
                                <span>From</span>
                                <strong>{selectedMessage.name}</strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>{selectedMessage.email}</strong>
                            </div>

                            <div>
                                <span>Subject</span>
                                <strong>
                                    {selectedMessage.subject || 'No subject'}
                                </strong>
                            </div>

                            <div>
                                <span>Date</span>
                                <strong>
                                    {new Date(selectedMessage.created_at).toLocaleString()}
                                </strong>
                            </div>
                        </div>

                        <div className="message-modal-body">
                            <span>Message</span>
                            <p>{selectedMessage.message}</p>
                        </div>

                        <div className="message-modal-footer">
                            <span className="message-read-status">
                                {selectedMessage.is_read ? 'Read' : 'Unread'}
                            </span>

                            <div className="message-modal-actions">
                                <a
                                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                                        `Re: ${selectedMessage.subject || 'Your message'}`
                                    )}`}
                                    className="message-reply-button"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Reply
                                </a>
                                <button
                                    onClick={deleteMessage}
                                    className="message-delete-button"
                                >
                                    Delete
                                </button>

                                <button
                                    onClick={closeMessage}
                                    className="messages-refresh"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Messages;
