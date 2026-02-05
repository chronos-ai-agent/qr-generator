"use client";

import { useEffect, useRef, useState } from "react";
import QRCodeStyling, { FileExtension } from "qr-code-styling";

export default function QRGenerator() {
  const [url, setUrl] = useState("https://example.com");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [logo, setLogo] = useState<string | null>(null);
  const [isPremium] = useState(false); // Placeholder for premium feature
  const ref = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 300,
      height: 300,
      data: url,
      dotsOptions: {
        color: fgColor,
        type: "rounded",
      },
      backgroundOptions: {
        color: bgColor,
      },
      imageOptions: {
        crossOrigin: "anonymous",
        margin: 10,
      },
    });

    if (ref.current) {
      ref.current.innerHTML = "";
      qrCode.current.append(ref.current);
    }
  }, []);

  useEffect(() => {
    if (qrCode.current) {
      qrCode.current.update({
        data: url,
        dotsOptions: {
          color: fgColor,
        },
        backgroundOptions: {
          color: bgColor,
        },
        image: isPremium && logo ? logo : undefined,
      });
    }
  }, [url, fgColor, bgColor, logo, isPremium]);

  const handleDownload = (extension: FileExtension) => {
    if (qrCode.current) {
      qrCode.current.download({
        extension,
        name: "qr-code",
      });
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        {/* URL Input */}
        <div>
          <label
            htmlFor="url"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            URL or Text
          </label>
          <input
            id="url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL or text..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900"
          />
        </div>

        {/* Color Pickers */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="fgColor"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Foreground Color
            </label>
            <div className="flex items-center gap-3">
              <input
                id="fgColor"
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-200"
              />
              <span className="text-sm text-gray-500 font-mono">{fgColor}</span>
            </div>
          </div>
          <div>
            <label
              htmlFor="bgColor"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Background Color
            </label>
            <div className="flex items-center gap-3">
              <input
                id="bgColor"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-200"
              />
              <span className="text-sm text-gray-500 font-mono">{bgColor}</span>
            </div>
          </div>
        </div>

        {/* Logo Upload (Premium Feature) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add Logo{" "}
            {!isPremium && (
              <span className="text-purple-600 text-xs ml-2 bg-purple-100 px-2 py-1 rounded-full">
                Premium
              </span>
            )}
          </label>
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              disabled={!isPremium}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 ${
                !isPremium ? "opacity-50 cursor-not-allowed" : ""
              }`}
            />
            {!isPremium && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-lg">
                <span className="text-sm text-gray-500">
                  🔒 Upgrade to Premium to add logos
                </span>
              </div>
            )}
          </div>
        </div>

        {/* QR Code Preview */}
        <div className="flex justify-center py-6">
          <div
            ref={ref}
            className="rounded-xl overflow-hidden shadow-lg"
            style={{ backgroundColor: bgColor }}
          />
        </div>

        {/* Download Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => handleDownload("png")}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Download PNG
          </button>
          <button
            onClick={() => handleDownload("svg")}
            className="px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Download SVG
          </button>
        </div>
      </div>
    </div>
  );
}
