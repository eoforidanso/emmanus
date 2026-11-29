// A stock photo beside a section heading (inside .media-head). Every photo
// is from Unsplash and credited in the footer; the people are models, so
// the photos are decorative and carry an empty alt.
export default function StockPhoto({ src800, src1600, height = 533 }) {
  return (
    <img
      className="media-head__photo"
      src={src800}
      srcSet={`${src800} 800w, ${src1600} 1600w`}
      sizes="(max-width: 860px) 100vw, 460px"
      width="800"
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}
