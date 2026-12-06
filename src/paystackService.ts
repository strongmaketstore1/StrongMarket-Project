export interface PaystackPaymentData {
  email: string;
  amount: number;
  currency?: "NGN" | "USD";
  reference?: string;
  callback_url?: string;
  metadata?: Record<string, unknown>;
}

export interface PaystackSuccessResponse {
  reference: string;
  message: string;
}

declare global {
  interface Window {
    PaystackPop?: any;
  }
}

function loadPaystackScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.PaystackPop) return resolve();
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load Paystack. Check your internet."));
    document.body.appendChild(script);
  });
}

export async function startPaystackPayment(
  data: PaystackPaymentData,
  publicKey: string,
  onSuccess: (response: PaystackSuccessResponse) => void,
  onCancel: (() => void) | undefined,
  onError?: (error: Error) => void,
) {
  try {
    if (!data.email) throw new Error("Email address is required.");
    if (!data.amount || data.amount <= 0) throw new Error("A valid payment amount is required.");
    if (!publicKey) throw new Error("Paystack public key is missing. Check VITE_PAYSTACK_PUBLIC_KEY.");

    await loadPaystackScript();

    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: data.email,
      amount: data.amount,
      currency: data.currency || "USD",
      ref: data.reference,
      metadata: data.metadata,
      callback: function (response: any) {
        onSuccess({ reference: response.reference, message: "Payment successful" });
      },
      onClose: function () {
        onCancel?.();
      },
    });

    handler.openIframe();
  } catch (error) {
    onError?.(error instanceof Error ? error : new Error("Unable to start payment."));
  }
}
