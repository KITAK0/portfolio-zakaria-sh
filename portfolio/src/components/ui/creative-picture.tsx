import campaignsManifest from "~/content/generated/campaigns.json";
import creativesManifest from "~/content/generated/creatives.json";
import sitesManifest from "~/content/generated/sites.json";
import { cn } from "~/lib/cn";

export type Rendition = {
  width: number;
  avif: string;
  webp: string;
};

export type GeneratedAsset = {
  slug: string;
  width: number;
  height: number;
  aspectRatio: number;
  blurDataURL: string;
  blurFile: string;
  renditions: Rendition[];
};

const creativeAssets = creativesManifest as Record<string, GeneratedAsset>;
const campaignAssets = campaignsManifest as Record<string, GeneratedAsset>;
const siteAssets = sitesManifest as Record<string, GeneratedAsset>;

type GeneratedPictureProps = {
  asset: GeneratedAsset | undefined;
  alt: string;
  sizes: string;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  fill?: boolean;
  fit?: "cover" | "contain";
};

export function GeneratedPicture({
  asset,
  alt,
  sizes,
  className,
  pictureClassName,
  priority = false,
  fill = false,
  fit = "cover",
}: GeneratedPictureProps) {
  if (!asset) {
    return (
      <div
        className={cn(
          "bg-surface text-muted flex items-center justify-center text-xs",
          fill ? "h-full w-full" : "aspect-square",
          className,
        )}
      >
        Image unavailable
      </div>
    );
  }

  const avifSet = asset.renditions
    .map((rendition) => `${rendition.avif} ${rendition.width}w`)
    .join(", ");
  const webpSet = asset.renditions
    .map((rendition) => `${rendition.webp} ${rendition.width}w`)
    .join(", ");
  const fallback =
    asset.renditions.find((rendition) => rendition.width >= 800) ?? asset.renditions.at(-1);

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={avifSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSet} sizes={sizes} />
      <img
        src={fallback?.webp}
        alt={alt}
        width={fill ? undefined : asset.width}
        height={fill ? undefined : asset.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn(
          "text-transparent select-none",
          fit === "contain" ? "bg-[#11120e] object-contain" : "bg-surface object-cover",
          fill ? "h-full w-full" : "h-auto w-full",
          className,
        )}
        style={{ backgroundImage: `url(${asset.blurDataURL})`, backgroundSize: "cover" }}
      />
    </picture>
  );
}

type PictureBySlugProps = Omit<GeneratedPictureProps, "asset"> & { slug: string };

export function CreativePicture({ slug, ...props }: PictureBySlugProps) {
  return <GeneratedPicture asset={creativeAssets[slug]} {...props} />;
}

export function CampaignPicture({ slug, ...props }: PictureBySlugProps) {
  return <GeneratedPicture asset={campaignAssets[slug]} {...props} />;
}

export function SitePicture({ slug, ...props }: PictureBySlugProps) {
  return <GeneratedPicture asset={siteAssets[slug]} {...props} />;
}

export function creativeAsset(slug: string): GeneratedAsset | undefined {
  return creativeAssets[slug];
}

export function campaignAsset(slug: string): GeneratedAsset | undefined {
  return campaignAssets[slug];
}
