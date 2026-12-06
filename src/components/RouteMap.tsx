export function RouteMap({ from, to }: { from: string; to: string }) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${from}, Tunisia`)}&destination=${encodeURIComponent(`${to}, Tunisia`)}&travelmode=driving`;
  const embedUrl = `https://maps.google.com/maps?output=embed&saddr=${encodeURIComponent(`${from}, Tunisia`)}&daddr=${encodeURIComponent(`${to}, Tunisia`)}`;

  return (
    <div>
      <div className="h-56 w-full overflow-hidden rounded-2xl border bg-muted">
        <iframe
          title={`Google Maps directions from ${from} to ${to}`}
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex text-xs font-medium text-primary underline-offset-4 hover:underline"
        aria-label={`Open ${from} to ${to} directions in Google Maps`}
      >
        Open directions in Google Maps ↗
      </a>
    </div>
  );
}
