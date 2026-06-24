"use client";
import { useState, useEffect } from 'react';

// 🗂️ คลังข้อมูลสุภาษิตจำลอง (จัดหมวดหมู่ตามตัวอักษรไทใหญ่ตามภาพต้นฉบับ)
const mockProverbs = [
  { "id": "1", "text": "ၵိၼ်သုၵ်း တႅၼ်းၵိၼ်ၵူၺ်ႈ", "category": "ၵ" },
  { "id": "2", "text": "ၵႂႃႇလူၺ်ႈၵၼ် ၵိၼ်လူၺ်ႈၵၼ်", "category": "ၵ" },
  { "id": "3", "text": "ၶႅၼ်းၵေႃႉၵေႃႉ ၵူၼ်းၵေႃႉပိူၼ်ႈ", "category": "ၶ" },
  { "id": "4", "text": "ငိၼ်းသဵင်ၵွင် တေႃႉမၼ်းၵႃႈ", "category": "င" }
];

// รายการหมวดหมู่ตัวอักษร (ตามภาพ Explore by Category)
const categoryList = [
  { name: "ၵ", count: 403 },
  { name: "ၶ", "count": 93 },
  { name: "င", "count": 106 },
  { name: "ၸ", "count": 155 },
  { name: "သ", "count": 175 },
  { name: "ၺ", "count": 35 },
  { name: "တ", "count": 199 },
  { name: "ထ", "count": 124 },
  { name: "ၼ", "count": 141 }
];

export default function Home() {
  // ระบบจัดการสถานะหน้าเว็บ (home, category-detail, proverb-detail)
  const [view, setView] = useState<'home' | 'category' | 'detail'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProverb, setSelectedProverb] = useState<any>(mockProverbs[0]);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // ตรวจสอบ Deep Link (?id=...) เวลาคนอื่นกดลิงก์แชร์เข้ามา
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    if (idParam) {
      const found = mockProverbs.find(p => p.id === idParam);
      if (found) {
        setSelectedProverb(found);
        setView('detail');
      }
    }
  }, []);

  // ฟีเจอร์สุ่มสุภาษิตใหม่ (ปุ่ม New Proverb)
  const handleRandomProverb = () => {
    const randomIndex = Math.floor(Math.random() * mockProverbs.length);
    setSelectedProverb(mockProverbs[randomIndex]);
  };

  // 🔊 ระบบเรียกฟังเสียง TTS แยกตามการ์ด
  const handlePlayTTS = async (id: string, text: string) => {
    setPlayingId(id);
    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const result = await response.json();
      if (result.error) throw new Error(result.error);
      
      const audio = new Audio(result.data);
      audio.play();
      audio.onended = () => setPlayingId(null);
    } catch (error) {
      alert("ไม่สามารถเล่นเสียงได้ในขณะนี้");
      setPlayingId(null);
    }
  };

  // 📋 ฟีเจอร์คัดลอกข้อความ
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("📋 คัดลอกข้อความเรียบร้อยแล้วครับ!");
  };

  // 🔗 ฟีเจอร์แชร์ลิงก์ตรงดิ่งเข้าหาการ์ดใบนี้
  const handleShare = (id: string) => {
    const shareUrl = `${window.location.origin}?id=${id}`;
    navigator.clipboard.writeText(shareUrl);
    alert("🔗 คัดลอกลิงก์สําหรับแชร์เรียบร้อยแล้ว!");
  };

  // 🖼️ ฟีเจอร์บันทึกการ์ดเป็นไฟล์รูปภาพ (.png)
  const handleDownloadImage = async (id: string) => {
    const html2canvas = (await import('html2canvas')).default;
    const element = document.getElementById(`capture-card-${id}`);
    if (element) {
      const canvas = await html2canvas(element, { useCORS: true, backgroundColor: '#fcfbf9' });
      const imgData = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `shan-proverb-${id}.png`;
      link.href = imgData;
      link.click();
    }
  };

  return (
    <div style={{ backgroundColor: '#fcfbf9', minHeight: '100vh', fontFamily: 'serif', color: '#222' }}>
      
      {/* 🧭 แถบเมนูด้านบนสุด (Navbar) */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 40px', borderBottom: '1px solid #f0ede9', backgroundColor: '#fcfbf9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setView('home')}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '14px' }}>SP</div>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>Shan Proverbs</h3>
            <span style={{ fontSize: '11px', color: '#666' }}>ၸုမ်းၵႂၢမ်းၵၼ်းတႆး</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#444' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>🏠 Home</span>
          <span style={{ cursor: 'pointer' }}>🔍 Search</span>
          <span style={{ cursor: 'pointer' }}>{"</>"} API</span>
          <span style={{ cursor: 'pointer' }}>ℹ️ About</span>
        </div>
      </nav>

      {/* 🏠 หน้าหลัก: แสดงคำคมสุ่มเด่นๆ + รายการหมวดหมู่ */}
      {view === 'home' && (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
          
          {/* ส่วนแสดงการ์ดเด่นหน้าแรก (ตามภาพที่ 1) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '60px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #eae6e0', borderRadius: '12px', padding: '40px', maxWidth: '700px', width: '100%', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.01)' }}>
              <span style={{ fontSize: '14px', color: '#888', display: 'block', marginBottom: '15px' }}>✨ ၵႂၢမ်းၵၼ်းထုၵ်ႇတေႃႇ</span>
              <h2 style={{ fontSize: '26px', lineHeight: '1.6', margin: '0 0 15px 0', fontWeight: 'normal' }}>"{selectedProverb.text}"</h2>
              <span style={{ fontSize: '13px', color: '#666', background: '#f5f2eb', padding: '4px 12px', borderRadius: '15px' }}>Category: {selectedProverb.category}</span>
            </div>
            <button 
              onClick={handleRandomProverb}
              style={{ marginTop: '20px', background: '#ffffff', border: '1px solid #eae6e0', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}
            >
              🔀 New Proverb
            </button>
          </div>

          {/* โซน Explore by Category (ตามภาพที่ 2) */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>Explore by Category</h2>
            <p style={{ color: '#666', fontSize: '15px', margin: 0 }}>သႂ်ႇၵၼ် တၢင်းၵပ်းသႅၼ်း တူဝ်လိၵ်ႈၵႂၢမ်းတႆး</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {categoryList.map(cat => (
              <div 
                key={cat.name}
                onClick={() => { setSelectedCategory(cat.name); setView('category'); }}
                style={{ background: '#ffffff', border: '1px solid #eae6e0', borderRadius: '12px', padding: '20px 25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.2s' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#111' }}>{cat.name}</span>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '15px' }}>Category: {cat.name}</h4>
                    <span style={{ fontSize: '12px', color: '#888' }}>{cat.count} proverbs</span>
                  </div>
                </div>
                <span style={{ color: '#aaa', fontSize: '18px' }}>➔</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🗂️ หน้ารายการคำคมในหมวดหมู่ตัวอักษรนั้นๆ (ตามภาพที่ 3) */}
      {view === 'category' && (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
          <button onClick={() => setView('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666', marginBottom: '20px' }}>⬅️ Back to Categories</button>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold', border: '1px solid #ccc', borderRadius: '50%', width: '35px', height: '35px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{selectedCategory}</span>
            <h3 style={{ margin: '10px 0 5px 0' }}>Category</h3>
            <span style={{ fontSize: '14px', color: '#666' }}>{mockProverbs.filter(p => p.category === selectedCategory).length} proverbs in this category</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockProverbs.filter(p => p.category === selectedCategory).map(proverb => (
              <div 
                key={proverb.id}
                onClick={() => { setSelectedProverb(proverb); setView('detail'); }}
                style={{ background: '#ffffff', border: '1px solid #eae6e0', borderRadius: '12px', padding: '20px', cursor: 'pointer', fontSize: '18px', transition: 'all 0.2s' }}
              >
                {proverb.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🖼️ หน้าแสดงการ์ดเดี่ยวสไตล์คลีน สำหรับแชร์ คัดลอก ดาวน์โหลด และฟังเสียง (ตามภาพที่ 4) */}
      {view === 'detail' && (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '100%', maxWidth: '700px', textAlign: 'left', marginBottom: '20px' }}>
            <button onClick={() => setView('home')} style={{ background: '#ffffff', border: '1px solid #eae6e0', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>⬅️ Back</button>
          </div>

          {/* กล่องการ์ดที่จะโดน Capture เป็นรูปภาพ */}
          <div id={`capture-card-${selectedProverb.id}`} style={{ background: '#ffffff', border: '1px solid #eae6e0', borderRadius: '12px', padding: '50px 40px', maxWidth: '700px', width: '100%', textAlign: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '14px', color: '#888', display: 'block', marginBottom: '15px' }}>ၵႂၢမ်းၵၼ်းထုၵ်ႇတေႃႇ</span>
            <h2 style={{ fontSize: '28px', lineHeight: '1.6', margin: '0 0 20px 0', fontWeight: 'normal' }}>"{selectedProverb.text}"</h2>
            <span style={{ fontSize: '13px', color: '#666', background: '#f5f2eb', padding: '4px 12px', borderRadius: '15px' }}>Category: {selectedProverb.category}</span>
          </div>

          {/* 🛠️ แถบปุ่มฟังเสียง และจัดการตามภาพที่ 4 (เรียงสไตล์เดียวกันเป๊ะ เพิ่มเติมคือฟังเสียงได้!) */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              onClick={() => handlePlayTTS(selectedProverb.id, selectedProverb.text)}
              disabled={playingId === selectedProverb.id}
              style={{ background: '#1e293b', color: '#ffffff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
            >
              {playingId === selectedProverb.id ? '⏳ กําลังสร้างเสียง...' : '🔊 ฟังเสียงอ่าน'}
            </button>
            <button onClick={() => handleCopy(selectedProverb.text)} style={{ background: '#ffffff', border: '1px solid #eae6e0', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>📋 Copy Text</button>
            <button onClick={() => handleShare(selectedProverb.id)} style={{ background: '#ffffff', border: '1px solid #eae6e0', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>🔗 Share Link</button>
            <button onClick={() => handleDownloadImage(selectedProverb.id)} style={{ background: '#ffffff', border: '1px solid #eae6e0', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>📥 Save as Image</button>
          </div>

        </div>
      )}

    </div>
  );
}