// gmail compose link

export function gmailComposeUrl(email, name) {
  const to = name ? `${name} <${email}>` : email
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`
}

// touch devices
function isTouchDevice() {
  return window.matchMedia('(pointer: coarse)').matches
}

// email link
export function emailLinkProps(email, name) {
  return {
    href: gmailComposeUrl(email, name),
    target: '_blank',
    rel: 'noreferrer',
    onClick(e) {
      if (isTouchDevice()) {
        e.preventDefault()
        window.location.href = `mailto:${email}`
      }
    },
  }
}
