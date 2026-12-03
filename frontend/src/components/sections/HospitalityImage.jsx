import { useState } from 'react'

function HospitalityImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = 'lazy',
  ...imageProps
}) {
  const [usingFallback, setUsingFallback] = useState(false)
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        className={`hospitality-image-fallback${className ? ` ${className}` : ''}`}
        role="img"
        aria-label={`CHIVORA image temporarily unavailable${alt ? `: ${alt}` : ''}`}
      >
        <span>CHIVORA</span>
      </span>
    )
  }

  return (
    <img
      {...imageProps}
      className={className}
      src={usingFallback ? fallbackSrc : src}
      alt={alt}
      loading={loading}
      onError={() => {
        if (fallbackSrc && !usingFallback) {
          setUsingFallback(true)
          return
        }

        setFailed(true)
      }}
    />
  )
}

export default HospitalityImage
