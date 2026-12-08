import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaLinkedin } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiCopy, FiPhone } from 'react-icons/fi'
import { SiGithub, SiGmail } from 'react-icons/si'
import { profile } from '../data/profile'
import { emailLinkProps } from '../lib/email'
import { Reveal, RevealText } from './Reveal'
import styles from './Contact.module.css'

const newTab = (href) => ({ href, target: '_blank', rel: 'noreferrer' })

// 09482121177 -> 0948 212 1177
const formatPhone = (n) => n.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3')

// 09482121177 -> +639482121177
const intlPhone = (n) => n.replace(/^0/, '+63')

export default function Contact() {
  const [copied, setCopied] = useState(null)
  const { email, phone, github, linkedin } = profile.links
  const [user, domain] = email.split('@')

  const cards = [
    {
      label: 'Email',
      value: (
        <>
          {/* breaks after @ */}
          {user}@<wbr />
          {domain}
        </>
      ),
      link: emailLinkProps(email, profile.name),
      icon: SiGmail,
      brand: '#EA4335',
      copyText: email,
    },
    {
      label: 'Phone',
      value: formatPhone(phone),
      link: { href: `tel:${intlPhone(phone)}` },
      icon: FiPhone,
      brand: 'var(--accent)',
      copyText: phone,
    },
    {
      label: 'LinkedIn',
      value: profile.name,
      link: newTab(linkedin),
      icon: FaLinkedin,
      brand: '#0A66C2',
    },
    {
      label: 'GitHub',
      value: `@${github.split('/').filter(Boolean).pop()}`,
      link: newTab(github),
      icon: SiGithub,
      brand: 'var(--text)',
    },
  ]

  async function copy(label, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // clipboard blocked
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <RevealText text="Contact" className="section-title" />

        <Reveal as="p" className={styles.text}>
          Email is the best way to reach me, whether it's about an OJT slot or just a question.
        </Reveal>

        <div className={styles.grid}>
          {cards.map(({ label, value, link, icon: Icon, brand, copyText }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div
                className={styles.card}
                data-brand={label.toLowerCase()}
                style={{ '--brand': brand }}
              >
                <span className={styles.icon} aria-hidden="true">
                  <Icon />
                </span>

                <div className={styles.info}>
                  <span className={styles.label}>{label}</span>
                  {/* card link */}
                  <a {...link} className={styles.link}>
                    {value}
                  </a>
                </div>

                {copyText ? (
                  <button
                    type="button"
                    className={styles.copy}
                    onClick={() => copy(label, copyText)}
                    aria-label={copied === label ? `${label} copied` : `Copy ${label.toLowerCase()}`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied === label ? 'copied' : 'copy'}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        style={{ display: 'grid' }}
                      >
                        {copied === label ? <FiCheck /> : <FiCopy />}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                ) : (
                  <FiArrowUpRight className={styles.arrow} aria-hidden="true" />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `${copied} copied to clipboard` : ''}
        </span>
      </div>
    </section>
  )
}
