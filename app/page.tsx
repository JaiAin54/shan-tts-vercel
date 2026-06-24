"use client";
import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [speed, setSpeed] = useState(1.0);
  const [audioUrl, setAudioUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!text) return alert("กรุณากรอกข้อความก่อนครับ");
    
    setLoading(true);
    try {
      // เรียกใช้งานไปยัง API หลังบ้านที่เราสร้างไว้
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speed })
      });
      
      const result = await response.json();
      if (result.error) throw new Error(result.error);
      
      setAudioUrl(result.data);
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการสร้างเสียง");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#4e54c8', textAlign: 'center' }}>🎙️ Shan TTS Generator</h1>
      
      <textarea 
        onChange={(e) => setText(e.target.value)} 
        placeholder="พิมพ์ข้อความภาษาไทใหญ่ที่นี่..." 
        style={{ width: '100%', height: '120px', marginBottom: '15px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
      />
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>ความเร็วเสียง: {speed}</label>
        <input 
          type="range" min="0.5" max="2.0" step="0.1" value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <button 
        onClick={handleGenerate} 
        disabled={loading}
        style={{ 
          width: '100%', padding: '15px', background: loading ? '#aaa' : '#4e54c8', 
          color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold'
        }}
      >
        {loading ? 'กำลังประมวลผลเสียง...' : 'แปลงเป็นเสียงไทใหญ่'}
      </button>
      
      {audioUrl && (
        <div style={{ marginTop: '25px', textAlign: 'center', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: '0 0 10px 0', color: '#555' }}>ฟังเสียงที่สร้างสำเร็จ:</p>
          <audio controls src={audioUrl} style={{ width: '100%' }} />
        </div>
      )}
    </div>
  );
}