const { createRoot } = ReactDOM;

function ProfileCard() {
  return (
    <div className="pc-wrap">
      <article className="pc-card" aria-label="Profile card">
        <div className="pc-top" />

        <div className="pc-avatar-ring">
          <img
            className="pc-avatar"
            src="assets/profile.jpg"
            alt="Ndie Samuel"
            onError={(event) => {
              event.currentTarget.src =
                "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&q=80&auto=format&fit=crop";
            }}
          />
        </div>

        <div className="pc-body">
          <h1 className="pc-name">Ndie Samuel</h1>
          <p className="pc-role">Product Design</p>
          <div className="pc-line" />

          <p className="pc-bio">
            I choose the product design track because I love solving visual
            problems using UI/UX designs.
          </p>

          <div className="pc-social" aria-label="Social links">
            <a href="#" aria-label="Instagram">
              IG
            </a>
            <a href="#" aria-label="Twitter">
              TW
            </a>
            <a href="#" aria-label="Facebook">
              FB
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<ProfileCard />);
}
