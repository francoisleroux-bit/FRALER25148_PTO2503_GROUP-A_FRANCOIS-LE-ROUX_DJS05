/**
 * Episode card
 * @param {{
 *  episode: any,
 *  index: number,
 *  seasonIndex: number,
 *  seasonImage?: string
 * }} props
 */
export default function EpisodeCard({
  episode,
  index,
  seasonIndex,
  seasonImage,
}) {
  const epNumber = index + 1;
  const title = episode?.title
    ? `Episode ${epNumber}: ${episode.title}`
    : `Episode ${epNumber}`;
  const descRaw = episode?.description ?? "";
  const desc =
    descRaw.length > 140 ? `${descRaw.slice(0, 140).trim()}…` : descRaw;

  // API may or may not include these; we handle gracefully
  const minutes = episode?.duration ?? episode?.runtime ?? null;
  const date = episode?.date ?? episode?.published ?? null;

  return (
    <article className="card epCard">
      <div className="epIcon">
        {episode?.image || seasonImage ? (
          <img
            src={episode?.image ?? seasonImage}
            alt={episode?.title ?? `Episode ${epNumber}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span>{`S${seasonIndex + 1}`}</span>
        )}
      </div>

      <div className="epBody">
        <div className="epTitle">{title}</div>

        {desc ? <div className="epDesc">{desc}</div> : null}

        <div className="epMeta">
          {minutes ? <span>{minutes} min</span> : null}
          {minutes && date ? <span className="dot">•</span> : null}
          {date ? <span>{new Date(date).toLocaleDateString()}</span> : null}
        </div>
      </div>
    </article>
  );
}
