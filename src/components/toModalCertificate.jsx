// Maps a `data.certifications` entry to the props CertificateModal expects.
export default function toModalCertificate(cert) {
  const base = import.meta.env.BASE_URL;

  return {
    badge: cert.certificateBadge,
    title: cert.certificateTitle ?? cert.title,
    subtitle: cert.certificateAwardee ? (
      <>
        Awarded to <strong className="text-white">{cert.certificateAwardee}</strong> • {cert.certificateDetails}
      </>
    ) : (
      cert.issuer
    ),
    image: `${base}${cert.certificateImage}`,
    alt: cert.certificateAlt,
    fileUrl: `${base}${cert.certificateUrl}`,
    downloadName: cert.certificateDownloadName,
  };
}
