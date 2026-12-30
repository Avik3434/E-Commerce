import { useCallback, useEffect, useState } from "react";
import { getCaptcha } from "../../../api/auth.api";

interface UseCaptchaReturn {
  captchaId: string;
  image: string;
  answer: string;
  isLoading: boolean;
  error: string;
  setAnswer: (value: string) => void;
  refreshCaptcha: () => Promise<void>;
  clearCaptcha: () => void;
}

export function useCaptcha(): UseCaptchaReturn {
  const [captchaId, setCaptchaId] = useState("");
  const [image, setImage] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshCaptcha = useCallback(async () => {
    setIsLoading(true);
    setError("");
    setAnswer("");

    try {
      const captcha = await getCaptcha();

      setCaptchaId(captcha.captchaId);
      setImage(captcha.image);
    } catch {
      setCaptchaId("");
      setImage("");
      setError("Unable to load CAPTCHA. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearCaptcha = useCallback(() => {
    setCaptchaId("");
    setImage("");
    setAnswer("");
    setError("");
  }, []);

  useEffect(() => {
    void refreshCaptcha();
  }, [refreshCaptcha]);

  return {
    captchaId,
    image,
    answer,
    isLoading,
    error,
    setAnswer,
    refreshCaptcha,
    clearCaptcha,
  };
}
