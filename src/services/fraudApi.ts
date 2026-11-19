import type {
  BackendHealthResponse,
  PredictionResponse,
  TransactionInput,
} from '../types/fraud';

export const DEFAULT_FASTAPI_URL =
  import.meta.env.VITE_API_URL || 'https://credit-card-fraud-api-s8ik.onrender.com';

export class BackendUnavailableError extends Error {
  public readonly endpoint: string;
  public readonly statusCode?: number;

  constructor(message: string, endpoint: string, statusCode?: number) {
    super(message);
    this.name = 'BackendUnavailableError';
    this.endpoint = endpoint;
    this.statusCode = statusCode;
  }
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/+$/, '');
}

export async function checkBackendHealth(
  baseUrl: string
): Promise<BackendHealthResponse> {
  const endpoint = `${normalizeBaseUrl(baseUrl)}/health`;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 90000);

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new BackendUnavailableError(
        `Backend health check returned HTTP ${response.status}.`,
        endpoint,
        response.status
      );
    }

    const data = (await response.json()) as BackendHealthResponse;
    return data;
  } catch (err) {
    if (err instanceof BackendUnavailableError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new BackendUnavailableError(
        'Connection timed out after 5 seconds. Ensure the Python FastAPI server is running.',
        endpoint
      );
    }
    throw new BackendUnavailableError(
      'Unable to reach the Python FastAPI backend. Please verify the server is running and CORS is enabled.',
      endpoint
    );
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function predictTransaction(
  baseUrl: string,
  transaction: TransactionInput
): Promise<PredictionResponse> {
  const endpoint = `${normalizeBaseUrl(baseUrl)}/predict`;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 90000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transaction),
      signal: controller.signal,
    });

    if (!response.ok) {
      let detail = `FastAPI backend returned HTTP ${response.status}.`;
      try {
        const errorJson = (await response.json()) as { detail?: string };
        if (errorJson?.detail) {
          detail = errorJson.detail;
        }
      } catch {
        // Ignore JSON parse errors on non-JSON error responses
      }
      throw new BackendUnavailableError(detail, endpoint, response.status);
    }

    const data = (await response.json()) as Partial<PredictionResponse>;

    if (data.prediction !== 0 && data.prediction !== 1) {
      throw new BackendUnavailableError(
        'Backend response did not contain a valid binary prediction (0 or 1).',
        endpoint,
        response.status
      );
    }

    return {
      prediction: data.prediction,
      label: data.label,
      fraud_probability:
        typeof data.fraud_probability === 'number'
          ? data.fraud_probability
          : undefined,
      amount:
        typeof data.amount === 'number' ? data.amount : transaction.Amount,
      time: typeof data.time === 'number' ? data.time : transaction.Time,
      model: data.model,
    };
  } catch (err) {
    if (err instanceof BackendUnavailableError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new BackendUnavailableError(
        'Prediction request timed out. The Python FastAPI backend did not respond in time.',
        endpoint
      );
    }
    throw new BackendUnavailableError(
      'Backend service unavailable. Could not connect to the Python FastAPI Machine Learning API.',
      endpoint
    );
  } finally {
    window.clearTimeout(timeout);
  }
}
