const FootprintSVG = () => {
  return (
    <div className="flex justify-center my-8 animate-footprint-glow">
      <svg width="120" height="150" viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Left footprint / lake shape */}
        <path d="M 40 20 C 50 10, 60 20, 50 40 C 40 60, 20 80, 25 100 C 30 120, 50 130, 40 140 C 20 150, 0 130, 5 100 C 10 70, 20 40, 40 20 Z" fill="#00e676" />
        {/* Right footprint / lake shape */}
        <path d="M 80 10 C 90 0, 100 10, 95 30 C 90 50, 70 70, 75 90 C 80 110, 100 120, 90 130 C 70 140, 50 120, 55 90 C 60 60, 70 30, 80 10 Z" fill="#00e676" />
        
        {/* Toes (smaller lakes) */}
        <circle cx="25" cy="15" r="5" fill="#00e676" />
        <circle cx="15" cy="30" r="4" fill="#00e676" />
        <circle cx="8" cy="45" r="3" fill="#00e676" />
        <circle cx="4" cy="60" r="2.5" fill="#00e676" />
        <circle cx="2" cy="75" r="2" fill="#00e676" />

        <circle cx="65" cy="5" r="6" fill="#00e676" />
        <circle cx="55" cy="20" r="5" fill="#00e676" />
        <circle cx="48" cy="35" r="4" fill="#00e676" />
      </svg>
    </div>
  );
};

export default FootprintSVG;
