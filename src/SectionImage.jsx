export default function SectionImage({
  name,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 860px) 94vw, (max-width: 1280px) 50vw, 620px",
}) {
  return (
    <img
      className={`section-image ${className}`.trim()}
      src={`/images/${name}-1280.jpg`}
      srcSet={`/images/${name}-640.jpg 640w, /images/${name}-1280.jpg 1280w`}
      sizes={sizes}
      width="1280"
      height="853"
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
