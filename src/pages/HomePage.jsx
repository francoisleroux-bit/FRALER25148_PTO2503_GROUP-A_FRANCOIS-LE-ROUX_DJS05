import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getPreviews, preloadShowById } from "../api/podcastApi.js";
import { GENRE_TITLES } from "../data.js";

import logo from "../assets/logo.png";
import avatar from "../assets/avatar.png";

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const genre = searchParams.get("genre") ?? "all";
  const sort = searchParams.get("sort") ?? "recent";

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    getPreviews()
      .then((data) => {
        if (!alive) return;
        setShows(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err?.message ?? "Failed to load podcasts.");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    setSearchParams(next);
  }

  const filtered = useMemo(() => {
    const byGenre = shows.filter((s) => {
      if (genre === "all") return true;
      return Array.isArray(s.genres) && s.genres.includes(Number(genre));
    });

    const sorted = [...byGenre].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      const ad = new Date(a.updated).getTime();
      const bd = new Date(b.updated).getTime();
      return bd - ad;
    });

    return sorted;
  }, [shows, genre, sort]);

  return (
    <div className="container">
      <div className="pageWrap">
        <header className="topbar">
          <div className="brand">
            <img className="brandLogo" src={logo} alt="PodcastApp Logo" />
            <h2 className="brandTitle">PodcastApp</h2>
          </div>

          <div className="topIcons">
            <button className="iconBtn" aria-label="Search" title="Search">
              🔍
            </button>

            <button className="iconBtn" aria-label="Profile" title="Profile">
              <img className="avatarImg" src={avatar} alt="Profile" />
            </button>
          </div>
        </header>

        <div className="filtersRow">
          <div className="filtersLabel">Filter by:</div>

          <select
            className="select"
            value={genre}
            onChange={(e) => updateParam("genre", e.target.value)}
          >
            <option value="all">All Genres</option>
            {Object.entries(GENRE_TITLES).map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
          >
            <option value="recent">Recently Updated</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>

        {loading && <p>Loading podcasts…</p>}
        {error && <p className="errorText">{error}</p>}

        <div className="grid">
          {!loading &&
            !error &&
            filtered.map((show) => (
              <Link
                key={show.id}
                to={`/show/${show.id}?${searchParams.toString()}`}
                className="showCard"
                onMouseEnter={() => preloadShowById(String(show.id))}
                onFocus={() => preloadShowById(String(show.id))}
              >
                <img
                  src={show.image}
                  alt={show.title}
                  loading="lazy"
                  decoding="async"
                />

                <div className="showCardBody">
                  <h3 className="showTitle">{show.title}</h3>

                  <div className="showMetaRow">
                    <span>{show.seasons} seasons</span>
                  </div>

                  {Array.isArray(show.genres) && show.genres.length > 0 && (
                    <div className="showTagRow">
                      {show.genres.slice(0, 2).map((gid) => (
                        <span key={gid} className="showTag">
                          {GENRE_TITLES[gid] ?? `Genre ${gid}`}
                        </span>
                      ))}
                    </div>
                  )}

                  {show.updated && (
                    <div className="showUpdated">
                      Updated {new Date(show.updated).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
