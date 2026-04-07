import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { detectAPI } from '../api';

export default function ImageUpload({ onDetectionComplete }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confidence, setConfidence] = useState(0.5);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error('Please select an image');
      return;
    }

    setLoading(true);
    try {
      const response = await detectAPI.detect(selectedFile, confidence);
      toast.success('✨ Detection completed!');
      onDetectionComplete(response.data);
      setSelectedFile(null);
      setPreview(null);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Detection failed');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-light rounded-2xl p-8 mb-8 animate-fade-in hover-lift">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <h2 className="text-3xl font-bold gradient-text">Upload & Detect</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div className="flex flex-col justify-center">
            <label className="group block border-2 border-dashed border-blue-400/40 hover:border-blue-400/70 rounded-xl p-8 hover:bg-blue-500/5 cursor-pointer transition-all duration-300">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg mb-1">Drop your image here</p>
                <p className="text-slate-400 text-sm">or click to browse (PNG, JPG, GIF)</p>
                <p className="text-slate-500 text-xs mt-2">Max file size: 10MB</p>
              </div>
              <input
                type="file"
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                disabled={loading}
              />
            </label>
            
            {/* File Info */}
            {selectedFile && (
              <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg animate-slide-in">
                <p className="text-green-400 font-medium text-sm">
                  ✓ {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)}MB)
                </p>
              </div>
            )}
          </div>

          {/* Preview */}
          {preview && (
            <div className="flex flex-col justify-center">
              <div className="relative rounded-xl overflow-hidden border border-blue-400/30 bg-black/30">
                <img src={preview} alt="Preview" className="w-full h-64 object-contain" />
                <div className="absolute top-3 right-3 px-3 py-1 bg-blue-500 rounded-full text-white text-xs font-semibold">
                  Preview
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Confidence Slider */}
        <div className="space-y-3 p-6 bg-slate-800/30 rounded-xl">
          <div className="flex justify-between items-center">
            <label className="text-white font-semibold flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12c1.1 0 2-1 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0-8c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6m0 16c3.3 0 6-2.7 6-6-2.7 0-6 2.7-6 6z"/>
              </svg>
              Confidence Threshold
            </label>
            <span className="text-2xl font-bold gradient-text">{(confidence * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={confidence}
            onChange={(e) => setConfidence(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            disabled={loading}
          />
          <p className="text-slate-400 text-sm">Higher threshold = stronger detections only</p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !selectedFile}
          className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-1 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:from-blue-500 hover:to-purple-500"
        >
          <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-[10px] group-hover:bg-opacity-90 transition-all text-white font-bold text-lg flex items-center justify-center gap-2">
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Processing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                Detect Objects
              </>
            )}
          </div>
        </button>
      </form>
    </div>
  );
}
