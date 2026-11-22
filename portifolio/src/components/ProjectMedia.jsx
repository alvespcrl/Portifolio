import { useState } from 'react';

function initials(name) {
  const caps = name.match(/\p{Lu}/gu);
  return (caps && caps.length > 1 ? caps.slice(0, 3).join('') : name.slice(0, 2)).toUpperCase();
}

export default function ProjectMedia({ project, name, alt }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  if (project.video && !videoFailed) {
    return (
      <video
        className="media"
        src={project.video}
        poster={project.image && !imageFailed ? project.image : undefined}
        controls
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
        onError={() => setVideoFailed(true)}
      />
    );
  }

  if (project.image && !imageFailed) {
    return (
      <img
        className="media"
        src={project.image}
        alt={alt}
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div className="media media-fallback" aria-hidden="true">
      <span>{initials(name)}</span>
    </div>
  );
}