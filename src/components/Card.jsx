import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Card({
  title,
  description,
  image,
  actionLabel,
  onActionHref,
}) {
  const isImageUrl = typeof image === "string" && image.trim().length > 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/90 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sage-200 hover:shadow-md">
      {isImageUrl ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-cream-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={title || "Haven feature illustration"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        {!isImageUrl && image ? (
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-600 ring-1 ring-sage-200/70 transition-colors group-hover:bg-sage-500 group-hover:text-primary-foreground">
            {image}
          </div>
        ) : null}

        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
          {title}
        </h3>

        {description ? (
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
            {description}
          </p>
        ) : null}

        {actionLabel ? (
          <div className="mt-5 pt-2">
            {onActionHref ? (
              <Link
                href={onActionHref}
                className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-sage-600 transition-colors hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{actionLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-600">
                <span>{actionLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </div>
        ) : null}
      </div>
    </article>
  );
}
