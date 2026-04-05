import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Mic, Video, VideoOff, Settings, CheckCircle2, ChevronRight, Timer, Award, AlertCircle, Eye, Activity } from 'lucide-react';
import { ROLE_QUESTIONS } from '../data/roleQuestions';
import './InterviewSession.css';

// Global MediaPipe access
const { FaceMesh, Camera } = window;

const QUESTIONS = [
  { id: 1, category: 'Coding', text: "What is the output of 'typeof undefined' in JavaScript?", options: ['"number"', '"object"', '"NaN"', '"undefined"'], correct: 3 },
  { id: 2, category: 'Algorithms', text: "What is the time complexity of searching for an element in a balanced Binary Search Tree?", options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correct: 2 },
  { id: 3, category: 'Systems', text: "Which is NOT an ACID property in database management systems?", options: ['Atomicity', 'Consistency', 'Isolation', 'Duplicity'], correct: 3 },
  { id: 4, category: 'Coding', text: "What does [] + [] evaluate to in modern JavaScript?", options: ['[]', '""', 'undefined', 'TypeError'], correct: 1 },
  { id: 5, category: 'Web Architecture', text: "Which HTTP status code represents 'Internal Server Error'?", options: ['404', '500', '403', '201'], correct: 1 },
  { id: 6, category: 'Coding', text: "In Python, what does `list.append()` return?", options: ['The appended element', 'The updated list', 'None', 'True'], correct: 2 },
  { id: 7, category: 'Design Patterns', text: "Which design pattern ensures a class only has one instance?", options: ['Factory', 'Decorator', 'Singleton', 'Observer'], correct: 2 },
  { id: 8, category: 'Algorithms', text: "In a worst-case scenario, what is the time complexity of QuickSort?", options: ['O(n log n)', 'O(n^2)', 'O(n)', 'O(log n)'], correct: 1 },
  { id: 9, category: 'Coding', text: "What is the default port for local React development using Create React App/Vite by default typically?", options: ['8080/3000', '3000/5173', '80/443', '5000/6000'], correct: 1 },
  { id: 10, category: 'Coding', text: "What does the '==' operator do differently from '===' in JavaScript?", options: ['It compares types, not just values', 'It coerces the types before comparison', 'It assigns a value', 'It deletes the variable'], correct: 1 }
];

const InterviewSession = () => {
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState({ firstName: 'Candidate', role: 'Software Engineer' });
  const [sessionQuestions, setSessionQuestions] = useState(QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [stream, setStream] = useState(null);
  const [timer, setTimer] = useState(0);
  
  // Biometric State
  const [eyeContact, setEyeContact] = useState(90);
  const [vocalConfidence, setVocalConfidence] = useState(85);
  const [hudAlert, setHudAlert] = useState("");
  const [biometricLog, setBiometricLog] = useState({ eyes: [], vocal: [] });

  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const faceMeshRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyzerRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem('candidateInfo');
    if (stored) {
      const parsed = JSON.parse(stored);
      setCandidate(parsed);

      // Load specialized questions if role exists in ROLE_QUESTIONS
      if (ROLE_QUESTIONS[parsed.role]) {
        setSessionQuestions(ROLE_QUESTIONS[parsed.role].sort(() => 0.5 - Math.random()).slice(0, 10));
      } else {
        setSessionQuestions(QUESTIONS);
      }
    }
    
    timerRef.current = setInterval(() => setTimer(prev => prev + 1), 1000);

    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // --- Vision Intelligence (MediaPipe) ---
  useEffect(() => {
    let faceMesh = null;
    let cameraInstance = null;

    if (isCameraOn && videoRef.current) {
      faceMesh = new FaceMesh({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      });

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      faceMesh.onResults((results) => {
        if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
          const landmarks = results.multiFaceLandmarks[0];
          // Simple Eye Contact Calculation: Check the 'iris' landmarks
          // Points 468-472 are iris landmarks. We check their deviation from facial center.
          const irisPos = landmarks[468]; 
          const noseTip = landmarks[1];
          const deviation = Math.abs(irisPos.x - noseTip.x);
          
          const score = Math.max(0, 100 - deviation * 500); 
          setEyeContact(prev => Math.round(prev * 0.9 + score * 0.1)); // Smooth
          
          if (score < 60) setHudAlert("EYE CONTACT LOST");
          else setHudAlert(prev => prev === "EYE CONTACT LOST" ? "" : prev);
        }
      });

      faceMeshRef.current = faceMesh;

      if (window.Camera) {
        cameraInstance = new window.Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current) await faceMesh.send({ image: videoRef.current });
          },
          width: 640,
          height: 480,
        });
        cameraInstance.start();
      }
    }

    return () => {
      if (cameraInstance) {
        cameraInstance.stop();
      }
      if (faceMesh) {
        faceMesh.close();
      }
      setHudAlert("");
    };
  }, [isCameraOn]);

  // --- Vocal Intelligence ---
  useEffect(() => {
    let isActive = true;
    let audioCtx = null;
    let audioStream = null;
    let frames = 0;

    if (isCameraOn) {
      const initAudio = async () => {
        try {
          audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const analyzer = audioCtx.createAnalyser();
          const source = audioCtx.createMediaStreamSource(audioStream);
          source.connect(analyzer);
          analyzer.fftSize = 256;
          
          audioCtxRef.current = audioCtx;
          analyzerRef.current = analyzer;

          const bufferLength = analyzer.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);

          const checkAudio = () => {
            if (!isActive || !analyzerRef.current) return;
            frames++;
            analyzerRef.current.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < bufferLength; i++) sum += dataArray[i];
            const volume = sum / bufferLength;

            // Confidence is based on volume stability
            const currentConfidence = Math.min(100, volume * 2 + 30);
            setVocalConfidence(prev => Math.round(prev * 0.95 + currentConfidence * 0.05));
            
            if (volume < 5 && frames % 300 === 0) setHudAlert("Vocal Hesitation Detected");
            else setHudAlert(prev => prev === "Vocal Hesitation Detected" ? "" : prev);
            
            if (isActive) requestAnimationFrame(checkAudio);
          };
          checkAudio();
        } catch (err) {
          console.error("Audio Access Denied", err);
        }
      };
      initAudio();
    }

    return () => {
      isActive = false;
      analyzerRef.current = null;
      if (audioCtx) audioCtx.close();
      if (audioStream) audioStream.getTracks().forEach(track => track.stop());
    };
  }, [isCameraOn]);

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (stream) stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCameraOn(false);
    } else {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
        setIsCameraOn(true);
      } catch (err) {
        alert("Camera and Mic access required for AI Analytics.");
      }
    }
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const currentQuestion = sessionQuestions[currentIdx];
    const isCorrect = selectedOption === currentQuestion.correct;
    if (isCorrect) setScore(prev => prev + 1);
    
    // Log biometrics for final report
    setBiometricLog(prev => ({
      eyes: [...prev.eyes, eyeContact],
      vocal: [...prev.vocal, vocalConfidence]
    }));

    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
    } else {
      finishInterview(isCorrect ? score + 1 : score);
    }
  };

  const finishInterview = (finalScore) => {
    setIsFinished(true);
    const finalPercent = (finalScore / sessionQuestions.length) * 100;
    
    // Determine Badge Type
    let badgeType = "PARTICIPANT";
    if (finalPercent >= 90) badgeType = "GOLDEN";
    else if (finalPercent >= 75) badgeType = "SILVER";
    else if (finalPercent >= 60) badgeType = "ELITE";

    const avgEyes = Math.round(biometricLog.eyes.reduce((a, b) => a + b, 0) / sessionQuestions.length) || eyeContact;
    const avgVocal = Math.round(biometricLog.vocal.reduce((a, b) => a + b, 0) / sessionQuestions.length) || vocalConfidence;

    const sessionHistory = JSON.parse(localStorage.getItem('interviewHistory') || '[]');
    const newSession = {
      id: Date.now(),
      role: candidate.role,
      score: finalPercent,
      badge: badgeType,
      date: new Date().toLocaleDateString(),
      time: Math.floor(timer / 60) + ':' + (timer % 60).toString().padStart(2, '0'),
      stats: {
        logic: finalPercent >= 80 ? 9 : (finalPercent >= 50 ? 6 : 4),
        comm: avgVocal >= 80 ? 9 : (avgVocal >= 60 ? 7 : 5),
        design: finalPercent >= 70 ? 8 : 5,
        behavioral: avgEyes >= 80 ? 9 : (avgEyes >= 60 ? 7 : 4)
      }
    };
    
    localStorage.setItem('interviewHistory', JSON.stringify([newSession, ...sessionHistory]));
    setTimeout(() => navigate('/performance'), 2500);
  };

  if (isFinished) {
    return (
      <div className="finish-overlay">
        <div className="finish-card glass-panel">
          <Award size={64} color="#0ECFB4" className="finish-icon" />
          <h2 className="text-gradient">Biometric Analysis Complete</h2>
          <p>Saving your results and behavioral breakdown...</p>
          <div className="loading-bar-full"><div className="loading-progress"></div></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mcq-container">
      {/* HUD Alert Notification */}
      {hudAlert && (
          <div className="hud-diagnostic-alert">
            <AlertCircle size={14} /> {hudAlert}
          </div>
      )}

      {/* Floating PIP Camera (Top Right) */}
      <div className={`pip-camera glass-panel ${isCameraOn ? 'active' : 'inactive'}`}>
        <div className="pip-header">
          <div className={`status-dot ${isCameraOn ? 'live' : ''}`}></div>
          <span>{isCameraOn ? 'NEURO-VISION ACTIVE' : 'CAMERA STANDBY'}</span>
        </div>
        <div className="pip-view">
          {isCameraOn ? (
            <video ref={videoRef} autoPlay playsInline muted className="pip-video" />
          ) : (
            <div className="pip-placeholder"><VideoOff size={24} color="rgba(255,255,255,0.2)" /></div>
          )}
        </div>
        
        {/* Real-time Biometrics */}
        {isCameraOn && (
           <div className="biometric-overlay">
             <div className="biometric-item">
               <div className="bio-label"><Eye size={12} /> Eye Contact</div>
               <div className="bio-track"><div className="bio-fill" style={{ width: `${eyeContact}%`, background: eyeContact < 60 ? '#ff4848' : '#0ECFB4' }}></div></div>
               <div className="bio-value">{eyeContact}%</div>
             </div>
             <div className="biometric-item">
               <div className="bio-label"><Activity size={12} /> Confidence</div>
               <div className="bio-track"><div className="bio-fill" style={{ width: `${vocalConfidence}%`, background: vocalConfidence < 60 ? '#ff4848' : '#02C5FF' }}></div></div>
               <div className="bio-value">{vocalConfidence}%</div>
             </div>
           </div>
        )}
        
        <button className="pip-toggle" onClick={toggleCamera}>
          {isCameraOn ? 'System Override' : 'Initialize Biometrics'}
        </button>
      </div>

      <div className="mcq-session-layout">
        <div className="mcq-header">
          <div className="mcq-meta">
            <span className="mcq-category-pill">{sessionQuestions[currentIdx]?.category}</span>
            <span className="mcq-timer"><Timer size={14} /> {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="mcq-progress">
            <div className="progress-text">Question {currentIdx + 1} of {sessionQuestions.length}</div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}></div></div>
          </div>
        </div>

        <main className="mcq-main-card glass-panel">
          <div className="mcq-question-area">
            <h1 className="mcq-question-text">{sessionQuestions[currentIdx]?.text}</h1>
          </div>

          <div className="mcq-options-grid">
            {sessionQuestions[currentIdx]?.options?.map((option, i) => (
              <button key={i} className={`mcq-option-btn ${selectedOption === i ? 'selected' : ''}`} onClick={() => setSelectedOption(i)}>
                <div className="option-letter">{String.fromCharCode(65 + i)}</div>
                <div className="option-text">{option}</div>
                {selectedOption === i && <CheckCircle2 className="option-check" size={20} />}
              </button>
            ))}
          </div>

          <div className="mcq-footer">
            <div className="mcq-candidate-info">
              <AlertCircle size={16} color="var(--text-secondary)" />
              <span>Interviewing: <strong style={{color:'#0ECFB4'}}>{candidate.role}</strong></span>
            </div>
            <button 
              className="btn-primary highlight-glow mcq-next-btn" 
              onClick={handleNext} 
              disabled={selectedOption === null}
            >
              <span>{currentIdx === sessionQuestions.length - 1 ? 'Complete Analysis' : 'Next Question'}</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InterviewSession;
