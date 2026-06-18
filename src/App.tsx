import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { hasLicenseKey } from './license';
import { sampleById, samples } from './samples/registry';

const REPO_URL = 'https://github.com/unvell/web-spreadsheet-reogrid-samples';
const SITE_URL = 'https://web.reogrid.net';

function LicenseBanner() {
  if (hasLicenseKey) return null;
  return (
    <div className="banner">
      No <code>VITE_REOGRID_LICENSE_KEY</code> set — the grid runs in evaluation mode with a
      watermark. Copy <code>.env.example</code> to <code>.env.local</code> and paste your key.{' '}
      <a href={`${SITE_URL}/#pricing`} target="_blank" rel="noopener">
        Get a key →
      </a>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <strong>ReoGrid Web</strong> <span>React Samples</span>
      </Link>
      <nav>
        <a href={SITE_URL} target="_blank" rel="noopener">
          Docs
        </a>
        <a href={REPO_URL} target="_blank" rel="noopener">
          GitHub
        </a>
      </nav>
    </header>
  );
}

function Gallery() {
  return (
    <div className="gallery">
      <div className="hero">
        <h1>ReoGrid Web — runnable React samples</h1>
        <p>
          Small, focused examples for{' '}
          <a href={SITE_URL} target="_blank" rel="noopener">
            ReoGrid Web
          </a>
          , the fast, Excel-like JavaScript spreadsheet component. Each card is a single self-contained
          component — click to run it, then read the source.
        </p>
      </div>
      <div className="grid">
        {samples.map((s) => (
          <Link key={s.id} to={`/${s.id}`} className="card">
            <h2>{s.title}</h2>
            <p>{s.summary}</p>
            <div className="tags">
              {s.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function SamplePage() {
  const { id } = useParams();
  const sample = sampleById(id);
  if (!sample) return <Navigate to="/" replace />;
  const { Component } = sample;

  return (
    <div className="sample-page">
      <div className="sample-head">
        <div>
          <Link to="/" className="back">
            ← All samples
          </Link>
          <h1>{sample.title}</h1>
          <p>{sample.summary}</p>
        </div>
        <div className="sample-links">
          <a href={`${REPO_URL}/blob/main/${sample.source}`} target="_blank" rel="noopener">
            View source
          </a>
          {sample.articleUrl && (
            <a href={sample.articleUrl} target="_blank" rel="noopener">
              Read the tutorial →
            </a>
          )}
        </div>
      </div>
      <div className="sample-stage">
        <Component />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <LicenseBanner />
      <main className="container">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/:id" element={<SamplePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>
          Built with{' '}
          <a href={SITE_URL} target="_blank" rel="noopener">
            ReoGrid Web
          </a>{' '}
          · © unvell inc.
        </span>
      </footer>
    </>
  );
}
