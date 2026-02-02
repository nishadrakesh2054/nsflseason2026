import { useEffect, useState } from "react";
import { FaHome, FaTimes } from "react-icons/fa";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import { useGetLiveVideosQuery } from "../services/liveVideo";
import { LiveVideo } from "../types/liveVideo";
import { useNavigate } from "react-router-dom";

const LiveMatchList = () => {
  const { data: livematchesData, isLoading, isError } = useGetLiveVideosQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [visibleMatches, setVisibleMatches] = useState<LiveVideo[]>([]);

  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Update visible matches when data arrives
  useEffect(() => {
    if (livematchesData?.docs) {
      const active = livematchesData.docs.filter((match) => match.isActive);
      setVisibleMatches(active);
    }
  }, [livematchesData]);

  if (isLoading) return <Loader />;

  if (isError || !livematchesData || !livematchesData.docs) {
    return (
      <ErrorMessage message="Failed to load live matches. Please try again." />
    );
  }

  // Generate embed URL dynamically based on platform
  const getEmbedUrl = (match: LiveVideo) => {
    if (match.platform === "youtube" && match.videoUrl) {
      const matchId = match.videoUrl.match(
        /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
      );
      return matchId
        ? `https://www.youtube.com/embed/${matchId[1]}?autoplay=1`
        : null;
    }

    if (match.platform === "twitch" && match.twitchChannel) {
      const parent = window.location.hostname; // dynamically get current hostname
      return `https://player.twitch.tv/?channel=${match.twitchChannel}&parent=${parent}&autoplay=true`;
    }

    return null;
  };

  // If no visible matches, show message with direct navigation
  if (visibleMatches.length === 0) {
    return (
      <div className="relative w-full min-h-[70vh] flex flex-col items-center justify-center overflow-hidden sm:min-h-[80vh] lg:min-h-screen px-4 text-center">
        <img
          src="/ground.png"
          alt="No live matches"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-6 drop-shadow-xl">
            No Live Matches Available
          </h3>
          <p className="text-white text-sm sm:text-lg max-w-2xl mx-auto drop-shadow-lg leading-relaxed">
            We're currently not broadcasting any matches. Please check back
            later to watch exciting live matches.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-8 inline-flex items-center gap-2 px-4 py-1 bg-white/20 hover:bg-white/30 text-white font-semibold text-base sm:text-lg rounded-xl shadow-lg transition-all duration-300 backdrop-blur-sm"
          >
            <FaHome className="text-white text-lg" />
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section with Parallax */}
      <div
        className="parallax-bg py-16 bg-fixed bg-cover bg-center relative"
        style={{ backgroundImage: "url('/image/parallex.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/70"></div>

        {/* Live Section */}
        <section className="mx-auto px-4 relative z-10">
          <div
            className="max-w-7xl w-full mx-auto flex flex-col gap-16"
            data-aos="fade-up"
          >
            {visibleMatches.map((match) => {
              const embedUrl = getEmbedUrl(match);
              return (
                <div
                  key={match.id}
                  className="relative rounded-xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm"
                >
                  <button
                    className="absolute top-0 right-0 z-20 text-red-500 bg-white hover:bg-black/70 rounded-full p-1 transition"
                    onClick={() => navigate("/")}
                    aria-label="Close video"
                  >
                    <FaTimes className="w-3 h-3 md:h-5 md:w-5" />
                  </button>

                  <div className="aspect-video w-full mx-auto">
                    {embedUrl ? (
                      <iframe
                        className="w-full h-full border rounded-xl"
                        src={embedUrl}
                        title="Live Football Match"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        loading="lazy"
                        style={{ display: "block" }}
                      ></iframe>
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center rounded-xl">
                        <p className="text-white text-xl">
                          Invalid URL or Channel
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LiveMatchList;
