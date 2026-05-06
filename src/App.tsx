export function App(): JSX.Element {
  return (
    <main id="main" className="min-h-dvh grid place-items-center bg-canvas text-ink p-section">
      <div className="text-center space-y-md">
        <h1 className="text-display-xl text-ink">Portfolio scaffold</h1>
        <p className="text-body-md text-body">Tokens loaded from DESIGN.md.</p>
        <button className="bg-primary text-on-primary text-button rounded-md px-lg py-sm">
          Yellow CTA
        </button>
      </div>
    </main>
  );
}
