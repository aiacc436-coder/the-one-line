'use client';
import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';

export default function TheOneLine() {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'typing' | 'sending' | 'received'>(
    'typing'
  );
  const [receivedMsg, setReceivedMsg] = useState('');
  const [error, setError] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  const URL_REGEX =
    /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.[a-zA-Z]{2,})/i;

  const handleSend = async () => {
    if (!input.trim()) return;
    if (input.length > 300) {
      setError('Слишком длинная мысль. Максимум 300 символов.');
      return;
    }
    if (URL_REGEX.test(input)) {
      setError('Никаких ссылок. Только ваши слова.');
      return;
    }

    setError('');
    setStatus('sending');

    // Имитация бэкенда, пока не подключим Cloudflare D1
    setTimeout(() => {
      setReceivedMsg('Пока тишина. Будьте первым, кто нарушит её.');
      setStatus('received');
    }, 1500);
  };

  const handleShare = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        backgroundColor: '#121212',
      });
      const link = document.createElement('a');
      link.download = 'the-one-line.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#121212',
        color: '#E0E0E0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      {status === 'typing' && (
        <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
          <textarea
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="О чём вы думаете прямо сейчас?"
            style={{
              width: '100%',
              background: 'transparent',
              color: 'white',
              fontSize: '1.5rem',
              textAlign: 'center',
              border: 'none',
              outline: 'none',
              resize: 'none',
            }}
            rows={3}
            maxLength={300}
          />
          {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            style={{
              marginTop: '3rem',
              padding: '10px 20px',
              background: 'transparent',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              cursor: 'pointer',
              textTransform: 'uppercase',
            }}
          >
            Отправить в никуда
          </button>
        </div>
      )}

      {status === 'sending' && (
        <div style={{ color: '#D4AF37' }}>Отправка...</div>
      )}

      {status === 'received' && (
        <div
          style={{
            width: '100%',
            maxWidth: '600px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            ref={cardRef}
            style={{
              padding: '3rem',
              background: '#121212',
              border: '1px solid #333',
            }}
          >
            <p
              style={{
                fontSize: '0.8rem',
                color: '#888',
                textTransform: 'uppercase',
                marginBottom: '2rem',
              }}
            >
              Мне прилетело:
            </p>
            <p style={{ fontSize: '2rem', color: 'white' }}>«{receivedMsg}»</p>
            <p
              style={{
                fontSize: '0.7rem',
                color: '#666',
                marginTop: '3rem',
                textTransform: 'uppercase',
              }}
            >
              The One Line
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              onClick={handleShare}
              style={{
                padding: '10px 20px',
                background: '#333',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Поделиться
            </button>
            <button
              onClick={() => {
                setInput('');
                setStatus('typing');
              }}
              style={{
                padding: '10px 20px',
                background: '#D4AF37',
                color: 'black',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Отправить ещё
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
