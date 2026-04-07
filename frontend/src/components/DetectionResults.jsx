import React from 'react';

export default function DetectionResults({ data }) {
  if (!data?.detections || data.detections.length === 0) {
    return (
      <div className="glass-light rounded-2xl p-12 text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
          </svg>
        </div>
        <p className="text-slate-400 text-lg">No objects detected</p>
        <p className="text-slate-500 text-sm mt-2">Try adjusting the confidence threshold or upload a different image</p>
      </div>
    );
  }

  const personDetections = data.detections.filter(d => d.class_name.toLowerCase() === 'person');
  const avgConfidence = (data.detections.reduce((sum, d) => sum + d.confidence, 0) / data.detections.length * 100).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Annotated Image with Detection Frames */}
      {data.annotated_image && (
        <div className="glass-light rounded-2xl overflow-hidden hover-lift">
          <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-800/30">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
              </svg>
              Detection Results with Frames
            </h3>
          </div>
          <div className="p-6">
            <img 
              src={data.annotated_image} 
              alt="Detection Results" 
              className="w-full rounded-lg border border-green-500/30 shadow-lg shadow-green-500/20"
            />
            {data.person_count > 0 && (
              <div className="mt-4 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg">
                <p className="text-green-300 font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  <span>{data.person_count} person{data.person_count !== 1 ? 's' : ''} detected with bounding boxes</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Objects Detected */}
        <div className="glass-light rounded-xl p-6 hover-lift group">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400 group-hover:text-blue-300 transition">Objects Detected</h3>
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold gradient-text">{data.detection_count}</p>
        </div>

        {/* Persons Detected */}
        <div className="glass-light rounded-xl p-6 hover-lift group">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400 group-hover:text-emerald-300 transition">Persons</h3>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold text-emerald-400">{data.person_count || 0}</p>
        </div>

        {/* Processing Time */}
        <div className="glass-light rounded-xl p-6 hover-lift group">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400 group-hover:text-green-300 transition">Processing Time</h3>
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold text-green-400">{(data.processing_time || 0).toFixed(2)}</p>
          <p className="text-xs text-slate-500 mt-1">seconds</p>
        </div>

        {/* Avg Confidence */}
        <div className="glass-light rounded-xl p-6 hover-lift group">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400 group-hover:text-purple-300 transition">Avg Confidence</h3>
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold text-purple-400">{avgConfidence}</p>
          <p className="text-xs text-slate-500 mt-1">%</p>
        </div>
      </div>

      {/* Detections Table */}
      <div className="glass-light rounded-2xl overflow-hidden hover-lift">
        <div className="p-6 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
            Detected Objects
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-700/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                    Class
                  </span>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400"></span>
                    Confidence
                  </span>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                    Bounding Box
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {data.detections.map((detection, idx) => {
                const isPerson = detection.class_name.toLowerCase() === 'person';
                return (
                <tr 
                  key={idx} 
                  className={`${isPerson ? 'bg-emerald-500/10 hover:bg-emerald-500/20' : 'hover:bg-slate-800/30'} transition-colors duration-200 animate-slide-in`}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <span className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm border flex items-center gap-2 ${
                      isPerson 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-500/10 text-emerald-300 border-emerald-500/50' 
                        : 'bg-gradient-to-r from-blue-500/20 to-blue-500/10 text-blue-300 border-blue-500/30'
                    }`}>
                      {isPerson && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                      )}
                      {detection.class_name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-green-400">
                        {(detection.confidence * 100).toFixed(1)}%
                      </span>
                      <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                          style={{ width: `${detection.confidence * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs text-slate-300 font-mono bg-slate-800/50 px-3 py-2 rounded">
                      ({detection.bbox_x1.toFixed(0)}, {detection.bbox_y1.toFixed(0)}) → ({detection.bbox_x2.toFixed(0)}, {detection.bbox_y2.toFixed(0)})
                    </code>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
