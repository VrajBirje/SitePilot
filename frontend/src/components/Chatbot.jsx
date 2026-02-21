import { useState } from 'react';
import { X, MessageSquare } from 'lucide-react';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: '#000000',
                        border: '1px solid #333333',
                        color: '#ffffff',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                    }}
                >
                    <MessageSquare size={24} />
                </button>
            )}

            {/* Chat Modal */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        width: '100%',
                        maxWidth: 400,
                        height: 600,
                        borderRadius: 12,
                        boxShadow: '0 8px 40px rgba(0, 0, 0, 0.12)',
                        background: '#ffffff',
                        border: '1px solid #eaeaea',
                        display: 'flex',
                        flexDirection: 'column',
                        zIndex: 1000,
                        overflow: 'hidden',
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: '16px 20px',
                            background: '#ffffff',
                            color: '#000000',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            borderBottom: '1px solid #eaeaea',
                        }}
                    >
                     
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#000000',
                                cursor: 'pointer',
                                padding: 4,
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'opacity 0.2s ease'                                
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.5'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chatbot iframe */}
                    <iframe
                        src="https://www.chatbase.co/chatbot-iframe/I9J_1DGvLlNwefdC6AsGp"
                        width="100%"
                        style={{
                            flex: 1,
                            border: 'none',
                            borderRadius: '0 0 12px 12px',
                            backgroundColor: '#fafafa'
                        }}
                        frameBorder="0"
                        title="Site Pilot Support Chat"
                    />
                </div>
            )}
        </>
    );
}