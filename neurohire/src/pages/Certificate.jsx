import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Share2, Link as LinkIcon, Award, ShieldCheck, ArrowLeft, Trophy, Star, Zap } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { QRCodeCanvas } from 'qrcode.react';
import './Certificate.css';

const Certificate = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const certRef = useRef(null);

  // Load session from history
  const history = JSON.parse(localStorage.getItem('interviewHistory') || '[]');
  const session = history.find(s => s.id.toString() === sessionId) || {
    role: 'Software Engineer',
    score: 85,
    date: new Date().toLocaleDateString(),
    badge: 'SILVER',
    stats: { logic: 8, comm: 9, design: 7, behavioral: 9 }
  };

  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{"name": "Candidate Name"}');

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'GOLDEN': return <Trophy className="cert-badge-icon golden" size={80} />;
      case 'SILVER': return <Star className="cert-badge-icon silver" size={80} />;
      case 'ELITE': return <Zap className="cert-badge-icon elite" size={80} />;
      default: return <Award className="cert-badge-icon standard" size={80} />;
    }
  };

  const handleDownload = async () => {
    const element = certRef.current;
    
    // Slight delay to ensure fonts & QR code are fully rendered
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#060A0D',
      useCORS: true,
      logging: false,
      scrollY: -window.scrollY,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`NeuroHire_Certificate_${userProfile.name.replace(' ', '_')}.pdf`);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="certificate-page">
      <div className="cert-actions-top">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>

      <div className="certificate-wrapper" ref={certRef}>
        <div className="certificate-inner">
          {/* Background Decorative Elements */}
          <div className="cert-glow cert-glow-1" data-html2canvas-ignore="true"></div>
          <div className="cert-glow cert-glow-2" data-html2canvas-ignore="true"></div>
          
          <header className="cert-header">
            <div className="cert-logo">
              <div className="logo-icon">NH</div>
              <span>NeuroHire.<span className="accent">AI</span></span>
            </div>
            <div className="cert-verify-badge">
              <ShieldCheck size={20} color="#0ECFB4" />
              <span>VERIFIED CERTIFICATE</span>
            </div>
          </header>

          <main className="cert-body">
            <h4 className="cert-pre-title">This official certificate is awarded to</h4>
            <div className="name-wrapper">
               <h1 className="cert-candidate-name">{userProfile.name}</h1>
            </div>
            <p className="cert-description">
              for successfully completing the AI-driven adaptive interview simulation for the position of
              <br />
              <strong>{session.role}</strong>
            </p>

            <div className="cert-stats-container">
              <div className="cert-score-box">
                <span className="label">Consolidated Score</span>
                <span className="value">{Math.round(session.score)}%</span>
              </div>
              <div className="cert-stats-grid">
                <div className="mini-stat">Logic: {session.stats.logic}/10</div>
                <div className="mini-stat">Comm: {session.stats.comm}/10</div>
                <div className="mini-stat">Behavioral: {session.stats.behavioral}/10</div>
              </div>
            </div>

            <div className="cert-badge-container">
              {getBadgeIcon(session.badge)}
              <span className={`cert-tier-text ${session.badge?.toLowerCase()}`}>
                {session.badge} TIER ACHIEVED
              </span>
            </div>
          </main>

          <footer className="cert-footer">
            <div className="footer-left">
              <p className="cert-id">Serial ID: NH-CERT-{session.id}</p>
              <p className="cert-date">Date Issued: {session.date}</p>
            </div>
            <div className="cert-signatures">
              <div className="signature">
                <div className="sig-line"></div>
                <span>Dr. Alex Sterling</span>
                <p>Chief AI Scientist</p>
              </div>
              <div className="signature">
                <div className="sig-line"></div>
                <span>NeuroHire AI Panel</span>
                <p>Adaptive Calibration Unit</p>
              </div>
            </div>
            <div className="cert-qr-container">
               <div className="qr-box">
                 <QRCodeCanvas 
                    value={window.location.href} 
                    size={50}
                    bgColor={"#FFFFFF"}
                    fgColor={"#000000"} 
                    level={"H"}
                    includeMargin={false}
                 />
               </div>
               <span>Scan to Verify</span>
            </div>
          </footer>
        </div>
      </div>

      <div className="cert-actions-bottom">
        <button className="cert-btn download" onClick={handleDownload}>
          <Download size={20} /> Download PDF
        </button>
        <button className="cert-btn share" onClick={copyLink}>
          <LinkIcon size={20} /> Copy Link
        </button>
        <button className="cert-btn social">
          <Share2 size={20} /> Share Achievement
        </button>
      </div>
    </div>
  );
};

export default Certificate;
