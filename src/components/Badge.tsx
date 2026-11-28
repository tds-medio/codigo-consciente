import { useState } from "react";
import { LOGO_SIZE, LOGO_SRC, type Topic } from "../links";

/**
 * Emblema circular de cada tópico.
 * 1) Tenta usar o arquivo próprio (topic.image em public/images/).
 * 2) Se o arquivo não existir, recorta o emblema do logo "Código Consciente".
 */
export default function Badge({ topic, size }: { topic: Topic; size: number }) {
  const [failed, setFailed] = useState(false);
  const { cx, cy, r } = topic.crop;
  const scale = size / (2 * r);

  if (topic.image && !failed) {
    return (
      <img
        src={topic.image}
        alt={topic.title}
        width={size}
        height={size}
        draggable={false}
        onError={() => setFailed(true)}
        className="inline-block shrink-0 rounded-full bg-white object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={topic.title}
      className="inline-block shrink-0 rounded-full bg-[#071329]"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${LOGO_SRC})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${LOGO_SIZE.width * scale}px ${LOGO_SIZE.height * scale}px`,
        backgroundPosition: `${size / 2 - cx * scale}px ${size / 2 - cy * scale}px`,
      }}
    />
  );
}
