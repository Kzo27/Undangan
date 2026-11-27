export default function SpriteIcon({ id, className = "" }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`/nika-template/image/gunungan-grace/gunungan-grace-sprite.svg#${id}`} />
    </svg>
  );
}
