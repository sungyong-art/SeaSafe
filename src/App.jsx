import React, { useState, useRef, useEffect } from 'react';
import { Camera, Scan, ShieldCheck, AlertCircle, Info, Fish, RefreshCw } from 'lucide-react';

const SeaSafeApp = () => {
  const videoRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [stream, setStream] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  // 실시간 카메라 시작
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
      setError(null);
    } catch (err) {
      console.error("Camera access error:", err);
      setError("카메라에 접근할 수 없습니다. 권한을 확인해 주세요.");
    }
  };

  // 스캔 시작 시뮬레이션
  const startScan = () => {
    if (!stream) return;
    setIsScanning(true);
    setAnalysis(null);

    // 3초 후 분석 결과 시뮬레이션
    setTimeout(() => {
      setIsScanning(false);
      setAnalysis({
        score: 94,
        status: '초신선 (Excellent)',
        details: {
          eyes: '맑고 투명함',
          gills: '선명한 선홍색',
          skin: '광택 풍부함'
        },
        recommendation: '지금 바로 회(Sashimi)로 드셔도 아주 좋습니다!'
      });
    }, 3000);
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-cyan-500 p-2 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-slate-950" />
          </div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            SeaSafe AI
          </h1>
        </div>
        <button onClick={() => window.location.reload()} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <RefreshCw className="w-5 h-5 text-slate-400" />
        </button>
      </header>

      <main className="pt-24 pb-12 px-4 max-w-md mx-auto">
        {/* Camera Viewport */}
        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-slate-900 shadow-2xl shadow-cyan-500/10 border border-white/5">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover grayscale-[0.2]"
          />

          {/* Overlay - Scanning Grid */}
          <div className="absolute inset-0 pointer-events-none border-[20px] border-slate-950/20">
            <div className="w-full h-full border border-cyan-500/30 rounded-xl relative overflow-hidden">
              {/* Animated Scan Line */}
              {isScanning && (
                <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-scan" />
              )}
              {/* Corner Brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400 rounded-br-lg" />
            </div>
          </div>

          {!stream && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-900">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
              <p className="text-slate-400">카메라를 준비 중입니다...</p>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-900/90 p-8 text-center">
              <AlertCircle className="w-12 h-12 text-red-500" />
              <p className="text-red-400">{error}</p>
              <button
                onClick={startCamera}
                className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-all"
              >
                다시 시도
              </button>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-4">
          <button
            onClick={startScan}
            disabled={isScanning || !stream}
            className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg transition-all shadow-xl
              ${isScanning
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-br from-cyan-500 to-blue-600 hover:scale-[1.02] active:scale-[0.98] shadow-cyan-500/20 active:shadow-none'}`}
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-6 h-6 animate-spin" />
                정밀 분석 중...
              </>
            ) : (
              <>
                <Scan className="w-6 h-6" />
                신선도 스캔 시작
              </>
            )}
          </button>

          {/* Analysis Result Card */}
          {analysis && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">분석 결과 요약</h3>
                  <p className="text-2xl font-bold text-cyan-400">{analysis.status}</p>
                </div>
                <div className="bg-cyan-500/20 rounded-2xl p-3 flex flex-col items-center border border-cyan-500/30">
                  <span className="text-cyan-400 text-xs font-bold">FRESHNESS</span>
                  <span className="text-2xl font-black text-white">{analysis.score}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {Object.entries(analysis.details).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-3 p-3 bg-white/3 rounded-xl border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span className="text-slate-400 capitalize w-16 text-sm">{key === 'eyes' ? '눈상태' : key === 'gills' ? '아가미' : '비늘'}</span>
                    <span className="text-slate-100 font-medium text-sm">{value}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-cyan-900/20 border border-cyan-500/20 rounded-2xl flex gap-3">
                <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                <p className="text-sm text-cyan-100 leading-relaxed font-medium">
                  {analysis.recommendation}
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Info */}
      {!analysis && !isScanning && (
        <footer className="mt-8 text-center px-8 pb-12">
          <p className="text-slate-500 text-xs leading-relaxed max-w-[280px] mx-auto">
            생선의 눈이나 아가미 부위가 잘 보이도록 정면에서 촬영해 주세요. AI가 이미지를 정밀 분석합니다.
          </p>
        </footer>
      )}
    </div>
  );
};

export default SeaSafeApp;
