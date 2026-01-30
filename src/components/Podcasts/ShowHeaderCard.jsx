import { GENRE_TITLES } from "../../data.js";

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Unknown";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ShowHeaderCard({ show }) {
  const genres = (show?.genres ?? []).map(
    (gid) => GENRE_TITLES[gid] ?? `Genre ${gid}`
  );

  const totalSeasons = (show?.seasons ?? []).length;
  const totalEpisodes = (show?.seasons ?? []).reduce(
    (acc, s) => acc + (s.episodes?.length ?? 0),
    0
  );

  return (
    <section className="card hero">
      <div className="heroCover">
        {show?.image ? (
          <img
            src={show.image}
            alt={show.title ?? "Podcast cover"}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="heroCoverPlaceholder">Podcast Cover Image</span>
        )}
      </div>

      <div className="heroContent">
        <h1 className="heroTitle">{show?.title ?? "Untitled Podcast"}</h1>

        <p className="heroDesc">
          {show?.description ?? "No description available."}
        </p>

        <div className="heroMetaGrid">
          <div>
            <div className="heroLabel">GENRES</div>
            <div className="heroTags">
              {genres.map((g) => (
                <span key={g} className="heroTag">
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="heroLabel">LAST UPDATED</div>
            <div className="heroValue">{formatDate(show?.updated)}</div>
          </div>

          <div>
            <div className="heroLabel">TOTAL SEASONS</div>
            <div className="heroValue">{totalSeasons} Seasons</div>
          </div>

          <div>
            <div className="heroLabel">TOTAL EPISODES</div>
            <div className="heroValue">{totalEpisodes} Episodes</div>
          </div>
        </div>
      </div>
    </section>
  );
}
