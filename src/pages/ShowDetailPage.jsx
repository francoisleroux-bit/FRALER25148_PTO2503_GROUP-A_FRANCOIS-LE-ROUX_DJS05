import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getShowById } from "../api/podcastApi.js";

import Loading from "../components/UI/Loading.jsx";
import ErrorMessage from "../components/UI/Error.jsx";
import ShowHeaderCard from "../components/Podcasts/ShowHeaderCard.jsx";
import SeasonPicker from "../components/Podcasts/SeasonPicker.jsx";
import EpisodeCard from "../components/Podcasts/EpisodeCard.jsx";

import logo from "../assets/logo.png";
import avatar from "../assets/avatar.png";

export default function ShowDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const backTo = `/?${searchParams.toString()}`;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [show, setShow] = useState(null);
  const [selectedSeasonIndex, setSelectedSeasonIndex] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");
    setShow(null);

    getShowById(id)
      .then((data) => {
        if (!alive) return;
        setShow(data ?? null);
        setSelectedSeasonIndex(0);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e?.message ?? "Failed to load show.");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) return <Loading />;

  if (error)
    return (
      <div className="container detailPage">
        <ErrorMessage message={error} />
      </div>
    );

  if (!show)
    return (
      <div className="container detailPage">
        <ErrorMessage message="Show not found." />
      </div>
    );

  const seasons = show.seasons ?? [];
  const selectedSeason = seasons[selectedSeasonIndex];

  return (
    <div className="container detailPage">
      {/* Header */}
      <header className="detailTopbar">
        <div className="detailBrand">
          <Link className="backBtn" to={backTo} aria-label="Back">
            <span className="backArrow">←</span>
          </Link>

          <img className="brandLogo" src={logo} alt="PodcastApp Logo" />
          <h2 className="brandTitle">PodcastApp</h2>
        </div>

        <div className="topIcons">
          <button className="iconBtn" aria-label="Search">
            🔍
          </button>
          <button className="iconBtn" aria-label="Profile">
            <img className="avatarImg" src={avatar} alt="Profile" />
          </button>
        </div>
      </header>

      {/* HERO (correct component) */}
      <ShowHeaderCard show={show} />

      {/* CURRENT SEASON */}
      <section className="detailSection">
        <div className="sectionTitleRow">
          <h2 className="h2">Current Season</h2>

          <SeasonPicker
            seasons={seasons}
            selectedIndex={selectedSeasonIndex}
            onChange={setSelectedSeasonIndex}
          />
        </div>

        {selectedSeason && (
          <div className="card seasonCard">
            <div className="thumb">
              {selectedSeason.image && (
                <img
                  src={selectedSeason.image}
                  alt={selectedSeason.title}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>
                {selectedSeason.title || `Season ${selectedSeasonIndex + 1}`}
              </div>

              <div style={{ color: "var(--muted)", marginTop: 4 }}>
                {selectedSeason.description || ""}
              </div>

              <div style={{ marginTop: 10, color: "var(--muted2)" }}>
                {selectedSeason.episodes?.length ?? 0} Episodes
              </div>
            </div>
          </div>
        )}

        <div className="episodes">
          {(selectedSeason?.episodes ?? []).map((ep, i) => (
            <EpisodeCard
              key={ep.id ?? i}
              episode={ep}
              index={i}
              seasonIndex={selectedSeasonIndex}
              seasonImage={selectedSeason?.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
