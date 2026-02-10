import React, { useState } from 'react';
import './Chat.css';

const Chat = () => {
    const [messages, setMessages] = useState([
        { from: 'bot', text: 'How can I help you today?' }
    ]);
    const [input, setInput] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (input.trim()) {
            const userMessage = { from: 'user', text: input };
            setMessages(prev => [...prev, userMessage]);

            const token = localStorage.getItem('token');

            try {
                const response = await fetch('http://localhost:5000/api/chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ question: input })
                });

                const data = await response.json();
                const botReply = data.answer || 'Sorry, I could not understand.';

                setMessages(prev => [...prev, { from: 'bot', text: botReply }]);
            } catch (err) {
                console.error(err);
                setMessages(prev => [...prev, { from: 'bot', text: 'Error contacting chatbot API.' }]);
            }

            setInput('');
        }
    };

    return (
        <div className="chat-page">
            <div className="chat-container">
                <div className="messages">
                    {messages.map((msg, index) => (
                        <div key={index} className={`message ${msg.from}`}>
                            {msg.from === 'bot' && <img src="/bot.png" alt="bot" className="bot-icon"/>}
                            <span className="bubble">{msg.text}</span>
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="input-area">
                    <input
                        type="text"
                        placeholder="Ask me something"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit">Send</button>
                </form>
            </div>

            <div className="chat-image">
                <img src="/person.png" alt="Chat illustration" />
            </div>
        </div>
    );
};

export default Chat;
