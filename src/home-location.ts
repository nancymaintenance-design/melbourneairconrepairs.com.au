import { address, email, img, phone, phoneLink } from './content.ts';
import type { Locale } from './content.ts';
import { escape, value } from './layout.ts';

// The Business Profile ID and marker coordinates come from the supplied Google Maps place link.
const cid = '5829696045991509477';
const mapUrl = 'https://www.google.com/maps?cid=' + cid;
// Google Maps Share → Embed a map for this exact listing. No project API key is needed.
const embedUrl = 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3151.8201508224597!2d144.9588146!3d-37.8176814!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4cfc500001%3A0x50e73daab1d2bde5!2sEllis%20Services!5e0!3m2!1sen!2ssg!4v1796789111288!5m2!1sen!2ssg';
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('-37.8179855,144.9589035');

export function homeLocation(locale: Locale) {
  const zh = locale === 'zh';
  const text = (en: string, chinese: string) => value([en, chinese], locale);
  const heading = zh
    ? '<span>联系我们的</span><span class="location-heading-accent">专业空调团队</span>'
    : 'Contact our <span class="location-heading-accent">air conditioning specialists</span>';
  const [street, ...city] = address.split(', ');
  const summary = text('We arrange site assessments and quotes by phone or email.', '我们通过电话或电子邮件安排现场评估与报价。');

  return `<section class="home-location" id="office-location" data-nav-tone="light" aria-labelledby="home-location-title">
    <img class="location-background" src="${img('home-location-streetscape')}" width="1672" height="941" alt="" loading="lazy" decoding="async">
    <div class="wrap location-layout">
      <div class="location-copy">
        <p class="location-kicker">${text('Our Melbourne office', '我们的墨尔本办公室')}</p>
        <h2 class="display" id="home-location-title">${heading}</h2>
        <p class="location-summary">${summary}</p>
        <div class="location-contact-panel">
          <dl class="location-direct-contact">
            <div><dt>${text('Phone', '电话')}</dt><dd><a class="location-phone" href="${phoneLink}">${escape(phone)}</a></dd></div>
            <div><dt>${text('Email', '邮箱')}</dt><dd><a class="location-email" href="mailto:${email}">${escape(email)}</a></dd></div>
          </dl>
          <address class="location-address">
            <span class="location-address-icon" aria-hidden="true"><span class="location-pin"></span></span>
            <div>
              <strong class="location-address-label">${text('Office address', '办公地址')}</strong>
              <span class="location-address-lines" lang="en-AU"><span class="location-street">${escape(street)}</span><span class="location-city">${escape(city.join(', '))}</span></span>
            </div>
          </address>
        </div>
        <a class="btn-primary location-map-link" href="${mapUrl}" target="_blank" rel="noopener">
          <span class="location-pin" aria-hidden="true"></span>
          ${text('Open in Google Maps', '在 Google 地图中打开')}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="location-map">
        <div class="location-map-toolbar">
          <span class="location-map-label">${text('Google Maps', 'Google 地图')}</span>
          <a class="location-directions" href="${escape(directionsUrl)}" target="_blank" rel="noopener">
            ${text('Get directions', '查看路线')} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <iframe class="location-map-frame"
          src="${escape(embedUrl)}"
          title="${text('Google Maps location for Ellis Services Group', 'Ellis Services Group 的 Google 地图位置')}"
          loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  </section>`;
}
