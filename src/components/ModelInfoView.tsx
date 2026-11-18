import { Code2, Cpu, Database, Server } from 'lucide-react';

interface ModelInfoViewProps {
  onGoToDetect: () => void;
}

export function ModelInfoView({ onGoToDetect }: ModelInfoViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
            Machine Learning Model &amp; FastAPI Architecture
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Technical overview of the dataset, Random Forest Classifier, and
            REST API integration used in this project.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToDetect}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-navy-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Check Transaction
        </button>
      </div>

      {/* Architecture Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
            <Database className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-base font-semibold text-navy-900">
            01. Public Fraud Dataset
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Built for the standard European Credit Card Fraud Detection dataset (
            <code className="font-mono text-xs text-navy-900">creditcard.csv</code>
            ), containing 30 numeric input features:{' '}
            <code className="font-mono text-xs text-navy-900">Time</code>,{' '}
            <code className="font-mono text-xs text-navy-900">V1</code>–
            <code className="font-mono text-xs text-navy-900">V28</code> (PCA
            components), and{' '}
            <code className="font-mono text-xs text-navy-900">Amount</code>.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
            <Cpu className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-base font-semibold text-navy-900">
            02. Random Forest Classifier
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Trained with{' '}
            <code className="font-mono text-xs text-navy-900">
              scikit-learn
            </code>{' '}
            using class balancing and{' '}
            <code className="font-mono text-xs text-navy-900">
              StandardScaler
            </code>{' '}
            preprocessing on Time and Amount. Outputs binary class{' '}
            <code className="font-mono text-xs text-[#16A34A]">0</code>{' '}
            (Genuine) or{' '}
            <code className="font-mono text-xs text-[#DC2626]">1</code>{' '}
            (Potential Fraud).
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
            <Server className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-base font-semibold text-navy-900">
            03. Python FastAPI REST API
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Exposes <code className="font-mono text-xs text-navy-900">POST /predict</code>{' '}
            and <code className="font-mono text-xs text-navy-900">GET /health</code>{' '}
            with Pydantic validation and CORS enabled so the React frontend
            communicates directly with the ML model.
          </p>
        </div>
      </div>

      {/* API Contract & Setup Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-navy-900">
              REST API Contract
            </h2>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-1.5">
                Request — <code className="font-mono">POST /predict</code>
              </p>
              <pre className="text-xs font-mono bg-navy-900 text-slate-100 p-4 rounded-lg overflow-x-auto leading-relaxed">
{`{
  "Time": 406,
  "Amount": 149.62,
  "V1": -1.3598,
  "V2": -0.0728,
  ...
  "V28": -0.0211
}`}
              </pre>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-600 mb-1.5">
                Response — JSON
              </p>
              <pre className="text-xs font-mono bg-navy-900 text-sky-200 p-4 rounded-lg overflow-x-auto leading-relaxed">
{`{
  "prediction": 0,
  "label": "Genuine Transaction",
  "fraud_probability": 0.0184,
  "amount": 149.62,
  "time": 406,
  "model": "RandomForestClassifier (scikit-learn)"
}`}
              </pre>
            </div>
          </div>
        </section>

        <section className="rounded-xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-navy-900">
            Running the Python Backend Locally
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            The complete Python backend source files are provided in the{' '}
            <code className="font-mono text-xs text-navy-900">backend/</code>{' '}
            directory. Follow these steps to train the model and start FastAPI:
          </p>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside">
            <li>
              Place <code className="font-mono text-xs">creditcard.csv</code>{' '}
              inside the <code className="font-mono text-xs">backend/</code>{' '}
              folder.
            </li>
            <li>
              Install Python dependencies and train the Random Forest model:
              <pre className="mt-2 text-xs font-mono bg-navy-900 text-slate-100 p-3.5 rounded-lg overflow-x-auto">
{`cd backend
pip install -r requirements.txt
python train_model.py`}
              </pre>
            </li>
            <li>
              Launch the FastAPI server on port 8000:
              <pre className="mt-2 text-xs font-mono bg-navy-900 text-sky-200 p-3.5 rounded-lg overflow-x-auto">
{`uvicorn main:app --reload --host 127.0.0.1 --port 8000`}
              </pre>
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
