import type { Photo } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = {
  photo: Photo;
  /** Largura ocupada no ecrã, para o navegador escolher o ficheiro mais leve. */
  sizes: string;
  className?: string;
  /** Só para a fotografia vista em primeiro lugar. */
  priority?: boolean;
};

/** Fotografia real da galeria, com carregamento optimizado e sem saltos de layout. */
export function Picture({ photo, sizes, className, priority = false }: Props) {
  return (
    <img
      src={photo.src}
      srcSet={`${photo.srcSmall} 640w, ${photo.src} 1080w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("bg-champagne object-cover", className)}
    />
  );
}
