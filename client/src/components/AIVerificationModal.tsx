import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, CheckCircle, AlertCircle, Loader } from "lucide-react";
import {
  uploadAndVerifyImage,
  VerificationResult,
} from "../services/aiVerification";

interface AIVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskType: "recycling" | "energy" | "water" | "transport";
  taskTitle: string;
  onSuccess?: (result: VerificationResult) => void;
}

export default function AIVerificationModal({
  isOpen,
  onClose,
  taskType,
  taskTitle,
  onSuccess,
}: AIVerificationModalProps) {
  const [step, setStep] = useState<"upload" | "verifying" | "result">("upload");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleVerify = async () => {
    if (!selectedFile) {
      setError("Lütfen bir fotoğraf seçin");
      return;
    }

    setStep("verifying");
    try {
      const verificationResult = await uploadAndVerifyImage(
        selectedFile,
        taskType,
        "user-123" // Mock user ID
      );
      setResult(verificationResult);
      setStep("result");

      if (verificationResult.isValid && onSuccess) {
        onSuccess(verificationResult);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Doğrulama başarısız oldu"
      );
      setStep("upload");
    }
  };

  const handleReset = () => {
    setStep("upload");
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            {/* Header */}
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              🤖 AI Doğrulama
            </h2>
            <p className="text-gray-600 mb-6">{taskTitle}</p>

            {/* Upload Step */}
            {step === "upload" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* File Input */}
                <label className="block mb-6">
                  <div className="border-2 border-dashed border-green-300 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition">
                    <Upload className="w-12 h-12 text-green-500 mx-auto mb-2" />
                    <p className="text-gray-700 font-semibold">
                      Fotoğraf yükle
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      veya sürükle bırak
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                </label>

                {/* Preview */}
                {preview && (
                  <div className="mb-6">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {/* Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    💡 <strong>İpucu:</strong> Fotoğraf net ve iyi aydınlatılmış
                    olmalıdır
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleClose}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                  >
                    İptal
                  </button>
                  <button
                    onClick={handleVerify}
                    disabled={!selectedFile}
                    className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                      selectedFile
                        ? "bg-gradient-to-r from-green-500 to-teal-600 text-white hover:shadow-lg"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Doğrula
                  </button>
                </div>
              </motion.div>
            )}

            {/* Verifying Step */}
            {step === "verifying" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-4"
                >
                  <Loader className="w-12 h-12 text-green-500 mx-auto" />
                </motion.div>
                <p className="text-gray-700 font-semibold mb-2">
                  Fotoğraf analiz ediliyor...
                </p>
                <p className="text-sm text-gray-500">
                  Lütfen bekleyin, bu biraz zaman alabilir
                </p>
              </motion.div>
            )}

            {/* Result Step */}
            {step === "result" && result && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Status */}
                <div
                  className={`mb-6 p-6 rounded-lg text-center ${
                    result.isValid
                      ? "bg-green-50 border border-green-200"
                      : "bg-red-50 border border-red-200"
                  }`}
                >
                  {result.isValid ? (
                    <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  ) : (
                    <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-2" />
                  )}
                  <p
                    className={`font-bold text-lg ${
                      result.isValid
                        ? "text-green-800"
                        : "text-red-800"
                    }`}
                  >
                    {result.isValid ? "✓ Doğrulandı!" : "✗ Doğrulanamadı"}
                  </p>
                  <p
                    className={`text-sm mt-2 ${
                      result.isValid
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {result.message}
                  </p>
                </div>

                {/* Confidence */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-2">
                    Güven Oranı: {result.confidence}%
                  </p>
                  <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 0.5 }}
                      className={`h-full ${
                        result.isValid
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    />
                  </div>
                </div>

                {/* Savings */}
                {result.isValid && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-6 space-y-2">
                    {result.estimatedCO2Saved && (
                      <p className="text-sm text-blue-800">
                        <strong>CO₂ Tasarrufu:</strong> {result.estimatedCO2Saved.toFixed(1)} kg
                      </p>
                    )}
                    {result.estimatedWaterSaved && (
                      <p className="text-sm text-blue-800">
                        <strong>Su Tasarrufu:</strong> {result.estimatedWaterSaved.toFixed(0)} L
                      </p>
                    )}
                    {result.estimatedEnergySaved && (
                      <p className="text-sm text-blue-800">
                        <strong>Enerji Tasarrufu:</strong> {result.estimatedEnergySaved.toFixed(0)} kWh
                      </p>
                    )}
                  </div>
                )}

                {/* Tips */}
                {result.tips && result.tips.length > 0 && (
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-gray-700 mb-2">
                      💡 İpuçları:
                    </p>
                    <ul className="space-y-1">
                      {result.tips.map((tip, idx) => (
                        <li key={idx} className="text-sm text-gray-600">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
                  >
                    Tekrar Dene
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition font-semibold"
                  >
                    Kapat
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
