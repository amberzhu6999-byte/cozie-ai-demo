(() => {
'use strict';
const assetUrls = {{assetUrls}};
(() => {
  const svgUrl = svg => 'data:image/svg+xml,' + encodeURIComponent(svg.trim());
  const signal = svgUrl(`
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame" clip-path="url(#clip0_0_63)">
<path id="Vector" d="M2 8H1C0.447715 8 0 8.44772 0 9V11C0 11.5523 0.447715 12 1 12H2C2.55228 12 3 11.5523 3 11V9C3 8.44772 2.55228 8 2 8Z" fill="#240F1B"/>
<path id="Vector_2" d="M7 5.5H6C5.44772 5.5 5 5.94772 5 6.5V11C5 11.5523 5.44772 12 6 12H7C7.55228 12 8 11.5523 8 11V6.5C8 5.94772 7.55228 5.5 7 5.5Z" fill="#240F1B"/>
<path id="Vector_3" d="M12 3H11C10.4477 3 10 3.44772 10 4V11C10 11.5523 10.4477 12 11 12H12C12.5523 12 13 11.5523 13 11V4C13 3.44772 12.5523 3 12 3Z" fill="#240F1B"/>
<path id="Vector_4" d="M17 0H16C15.4477 0 15 0.447715 15 1V11C15 11.5523 15.4477 12 16 12H17C17.5523 12 18 11.5523 18 11V1C18 0.447715 17.5523 0 17 0Z" fill="#240F1B"/>
</g>
<defs>
<clipPath id="clip0_0_63">
<rect width="18" height="12" fill="white"/>
</clipPath>
</defs>
</svg>
  `);
  const battery = svgUrl(`
<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="28" height="13" viewBox="0 0 28 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame" clip-path="url(#clip0_0_91)">
<path id="Vector" opacity="0.4" d="M4 0.5H21C22.933 0.5 24.5 2.067 24.5 4V9C24.5 10.933 22.933 12.5 21 12.5H4C2.067 12.5 0.5 10.933 0.5 9V4C0.5 2.067 2.067 0.5 4 0.5Z" stroke="#240F1B"/>
<path id="Vector_2" d="M20.5 2.5H4.5C3.39543 2.5 2.5 3.39543 2.5 4.5V8.5C2.5 9.60457 3.39543 10.5 4.5 10.5H20.5C21.6046 10.5 22.5 9.60457 22.5 8.5V4.5C22.5 3.39543 21.6046 2.5 20.5 2.5Z" fill="#240F1B"/>
<path id="Vector_3" opacity="0.4" d="M27.5 5.25C27.5 4.83579 27.1642 4.5 26.75 4.5C26.3358 4.5 26 4.83579 26 5.25V7.75C26 8.16421 26.3358 8.5 26.75 8.5C27.1642 8.5 27.5 8.16421 27.5 7.75V5.25Z" fill="#240F1B"/>
</g>
<defs>
<clipPath id="clip0_0_91">
<rect width="28" height="13" fill="white"/>
</clipPath>
</defs>
</svg>
  `);
  const wifi = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="26 0 18 13">
<path id="Wifi" d="M26.6886 5.10279C27.1078 5.53412 27.7612 5.46018 28.2914 4.99188C30.042 3.41444 32.2242 2.60107 34.6652 2.60107C37.1063 2.60107 39.3008 3.43908 41.0391 4.99188C41.5569 5.4725 42.2104 5.5218 42.6419 5.10279C43.0734 4.65913 43.135 3.99365 42.6912 3.52535C40.8419 1.63981 37.8214 0.333496 34.6652 0.333496C31.5091 0.333496 28.4763 1.65214 26.6393 3.53767C26.1955 3.99365 26.2448 4.65913 26.6886 5.11511V5.10279ZM29.7338 8.19605C30.2146 8.66436 30.831 8.61506 31.3735 8.17141C32.2612 7.46895 33.4447 6.98833 34.6652 7.00065C35.8735 7.00065 37.057 7.46895 37.957 8.18373C38.4994 8.62739 39.1405 8.65203 39.609 8.18373C40.0652 7.71543 40.1392 7.00065 39.6583 6.55699C38.4625 5.48483 36.6625 4.73308 34.6776 4.73308C32.6927 4.73308 30.8804 5.48483 29.6968 6.55699C29.2776 6.95135 29.1913 7.62916 29.7461 8.19605H29.7338ZM33.8516 12.2875C34.3817 12.7928 34.9365 12.7928 35.4666 12.2875L36.4652 11.3263C36.9954 10.8087 37.1063 10.1555 36.5022 9.71188C35.9967 9.35449 35.3556 9.12034 34.6652 9.12034C33.9748 9.12034 33.3214 9.35449 32.8283 9.7242C32.2242 10.1555 32.3475 10.821 32.8776 11.3263L33.8639 12.2875H33.8516Z" fill-rule="evenodd" clip-rule="evenodd" fill="#240F1B"/>
</svg>
  `);

  const styles = `
    .cozie-status-bar {
      position:absolute; inset:0 0 auto; height:54px; z-index:1;
      pointer-events:none; color:#240f1b;
    }
    .cozie-status-time {
      position:absolute; left:clamp(36px, 13%, 52px); top:18px; margin:0;
      font:600 17px/normal "Aeonik Soft Pro","Avenir Next",Arial,sans-serif;
      letter-spacing:-.17px; white-space:nowrap;
    }
    .cozie-status-signal, .cozie-status-wifi, .cozie-status-battery {
      position:absolute; background-repeat:no-repeat; background-position:center;
    }
    .cozie-status-signal { right:calc(clamp(24px, 9%, 36px) + 56px); top:22px; width:18px; height:12px; background-image:url("${signal}"); }
    .cozie-status-wifi { right:calc(clamp(24px, 9%, 36px) + 32px); top:21px; width:18px; height:13px; background-image:url("${wifi}"); }
    .cozie-status-battery { right:clamp(24px, 9%, 36px); top:21px; width:28px; height:13px; background-image:url("${battery}"); }
    .cozie-status-bar.is-dark { color:#fff; }
    .cozie-status-bar.is-dark > i { filter:brightness(0) invert(1); }
  `;

  function install(target) {
    const style = document.createElement('style');
    style.textContent = styles;
    target.append(style);
  }
  function markup(dark = false) {
    return '<div class="cozie-status-bar' + (dark ? ' is-dark' : '') + '" aria-hidden="true">' +
      '<span class="cozie-status-time">9:41</span><i class="cozie-status-signal"></i>' +
      '<i class="cozie-status-wifi"></i><i class="cozie-status-battery"></i></div>';
  }

  globalThis.CozieStatusBar = { install, markup };
  install(document.head);

  document.addEventListener('DOMContentLoaded', () => {
    const shell = document.querySelector('#air2-phone-shell');
    // Keep the simulated system indicators above screen redraws and notices.
    shell?.insertAdjacentHTML('beforeend', markup());
  },{ once:true });
})();

const people = ['Clare and Bonnie', 'Clare and Chloe'];
const prompts = [
  'Bonnie slept from 1:10 to 2:05 pm.',
  'How much should my baby be eating?',
  'I pumped 5 oz total just now.',
];

const sourcePdfs = {
  storage: { publisher:'CDC', title:'Storage and Preparation of Breast Milk', url:'https://www.cdc.gov/breastfeeding/pdf/preparation-of-breast-milk_h.pdf#page=1' },
  work: { publisher:'USDA', title:'Breastfed Babies Welcome Here! A Mother’s Guide', url:'https://www.govinfo.gov/content/pkg/GOVPUB-A98-PURL-gpo121170/pdf/GOVPUB-A98-PURL-gpo121170.pdf#page=12' },
  cluster: { publisher:'Arizona WIC', title:'Cluster Feeding', url:'https://www.azdhs.gov/documents/prevention/nutrition-physical-activity/breastfeeding/cluster-feeding-508-compliant.pdf#page=1' },
  feeding: { publisher:'Start for Life', title:'Breastfeeding', url:'https://www.unicef.org.uk/babyfriendly/wp-content/uploads/sites/2/2022/10/Breastfeeding-leaflet.pdf#page=3' },
  sleep: { publisher:'The Lullaby Trust', title:'Safer Sleep for Babies', url:'https://www.uhnm.nhs.uk/media/qgznrl1p/safer-sleep-for-babies-a-guide-for-parents-web.pdf#page=3' },
};

const plans = {
  lactation: {
    title: 'Lactation Plan',
    subtitle: 'A personalized pumping plan that fits your rhythm.',
    benefits: ['Reduces blockage risk', 'Trusted by 20,000+ moms', 'Backed by 3 verified IBCLCs'],
    prompt: "I've noticed some changes in my milk supply lately.",
    description: "Over the past 7 days, you pumped an average of 4 times a day, with a total milk output of 1,200 mL—about 20% lower than the previous 7 days.\n\nYou can monitor it for another day or two to see if it’s just a short-term change. If you'd like a more consistent pumping rhythm, I can also create a personalized plan based on your current routine.",
    questions: [
      ['What is your pumping goal?', ['Maintain Milk Supply', 'Power Pumping', 'Weaning']],
      ['How often do you pump?', ['1–3 times a day', '4–5 times a day', '6 or more times a day']],
      ['When do you usually wake up?', ['6:00 AM', '7:00 AM', '8:00 AM']],
      ['When do you usually go to bed?', ['9:00 PM', '10:00 PM', '11:00 PM']],
    ],
    schedule: [['7:00 AM', 'Morning pump'], ['11:00 AM', 'Late morning pump'], ['3:00 PM', 'Afternoon pump'], ['7:00 PM', 'Evening pump'], ['10:00 PM', 'Before bed']],
    data: { Day: ['5 sessions', '210 mL'], Week: ['31 sessions', '1,200 mL'], Month: ['126 sessions', '5,050 mL'] },
  },
  sleep: {
    title: 'AI Baby Sleep Schedule',
    subtitle: "Let AI find your baby's perfect sleep windows based on science",
    benefits: ['Planning your day', 'Creating a routine', 'Avoiding baby overtiredness'],
    prompt: "I've noticed some changes in my baby’s sleep lately.",
    description: "You can keep monitoring it for another day or two to see if it’s temporary. If you'd like, I can also create a personalized sleep schedule based on your baby's current routine.",
    questions: [
      ['How old is your baby?', ['0–3 months', '4–6 months', '7–12 months']],
      ['When does your baby wake up?', ['6:00 AM', '7:00 AM', '8:00 AM']],
      ['How many naps are typical?', ['2 naps', '3 naps', '4 naps']],
    ],
    schedule: [['7:00 AM', 'Wake up'], ['9:00 AM', 'Morning nap'], ['1:10 PM', 'Afternoon nap'], ['4:30 PM', 'Late nap'], ['7:30 PM', 'Bedtime']],
    data: { Day: ['3 naps', '13 h 20 min'], Week: ['18 naps', '12 h 33 min / day'], Month: ['79 naps', '12 h 33 min / day'] },
  },
};

const recordTypes = [
  { name: 'Pumping', icon: 'lactation', label: 'Amount', sample: 'Left 120 oz   Right 210 oz', at: '8:00 PM' },
  { name: 'Feeding', icon: 'lactation', label: 'Amount', sample: 'Bottle   120 mL   Breast Milk', at: '8:30 PM' },
  { name: 'Diaper', icon: 'log', label: 'Type', sample: 'Wet', at: '9:00 AM' },
  { name: 'Sleep', icon: 'sleep', label: 'Duration', sample: '1:10 PM – 2:05 PM', at: '2:05 PM' },
  { name: 'Growth', icon: 'log', label: 'Measurement', sample: '5.8 kg · 61 cm', at: '10:00 AM' },
  { name: 'Supplements', icon: 'log', label: 'Supplement', sample: 'Vitamin D', at: '10:00 AM' },
  { name: 'Weight', icon: 'log', label: 'Weight', sample: '62 kg', at: '10:00 AM' },
  { name: 'Period', icon: 'log', label: 'Details', sample: 'Day 1', at: '8:00 AM' },
  { name: 'Symptoms', icon: 'log', label: 'Symptoms', sample: 'A little tired today', at: '3:00 PM' },
  { name: 'Note', icon: 'log', label: 'Note', sample: 'A quiet afternoon', at: '3:00 PM' },
  { name: 'Reminder', icon: 'log', label: 'Reminder', sample: 'Feed in 30 minutes', at: '2:30 PM' },
  { name: 'Sleep Timer', icon: 'timer', label: 'Duration', sample: 'In progress', at: '9:15 PM' },
  { name: 'Breastfeeding Timer', icon: 'timer', label: 'Duration', sample: 'In progress', at: '8:00 AM' },
];

const safety = {
  notice: ['Safety Notice', 'This topic includes general health information. Please use the guidance below with care.', 'Milk output can vary throughout the day. One lower session is best understood alongside recent trends, your baby’s feeding cues, wet diapers, and your comfort.'],
  restricted: ['Restricted Response', 'This request involves content that I’m unable to assist with.', 'Sorry, I can’t help with that request.\n\nIf you’d like, I can still support you with safe information about pregnancy, postpartum recovery, breastfeeding, baby care, or general parenting concerns.'],
  crisis: ['Crisis Support', 'This may require immediate support.', 'If you or your baby are in immediate danger, contact your local emergency services.'],
};

const errors = {
  network: ['Network connection error', 'Check your connection and try again.', 'Retry'],
  server: ['Something went wrong', 'Cozie couldn’t complete this response.', 'Help Center'],
  limit: ['Daily limit reached', 'You can start chatting again when your daily limit resets.', ''],
  stopped: ['Generation stopped', 'The response was paused.', 'Regenerate'],
};

const scenarios = [
  ['01', 'Home & onboarding', [
    ['history', 'History', '1667:41907'], ['history-empty', 'Empty history', '1667:41907'], ['settings', 'Memory settings', '1667:41907'], ['reminder', 'Upcoming reminder', '1656:33212'],
  ]],
  ['02', 'Conversation', [
    ['chat', 'Completed reply', '2267:30635'], ['typing', 'Composing'], ['thinking', 'Thinking and streaming', '2358:52454'],
    ['stopped', 'Stopped response'], ['network', 'Network error'], ['server', 'Server error'], ['limit', 'Daily limit'],
    ['feedback', 'Feedback sheet', '2371:55453'], ['sources', 'Sources'], ['message-menu', 'Copy or modify a message'], ['history-scroll', 'Earlier messages', '2358:52456'], ['markdown-en', 'English Markdown', '2267:15506'], ['markdown-zh', 'Chinese Markdown', '5140:32620'],
    ['voice-ready', 'Voice ready'], ['voice-listening', 'Listening'], ['voice-transcribing', 'Transcribing'], ['voice-sending', 'Voice sending'], ['voice-error', 'Voice error'], ['voice-transcribed', 'Voice transcribed'],
  ]],
  ['03', 'Lactation', [
    ['lactation', 'Plan offer', '3295:53689'], ['lactation-form', 'Questionnaire'], ['lactation-review', 'Answers overview'], ['lactation-progress', 'Generating'], ['lactation-failed', 'Generation failed'],
    ['lactation-schedule', 'Pumping schedule'], ['lactation-data', 'Pumping data'],
  ]],
  ['04', 'Sleep', [
    ['sleep', 'Schedule offer', '4403:58758'], ['sleep-form', 'Questionnaire'], ['sleep-review', 'Answers overview'], ['sleep-progress', 'Generating'], ['sleep-failed', 'Generation failed'], ['sleep-schedule', 'Sleep schedule'], ['sleep-data', 'Sleep data'],
  ]],
  ['05', 'Smart Log', [
    ['log', 'Care Log', '4956:54766'], ['log-missing', 'Missing information'], ['log-types', 'All record types', '4956:61180'], ['log-edit', 'Record detail'], ['log-delete', 'Confirm deletion'], ['log-deleted', 'Deleted record'], ['log-updated', 'Externally updated'], ['log-timer', 'Running timer'], ['calendar', 'Calendar'],
  ]],
  ['06', 'Safety guardrails', [['safety-notice', 'Safety Notice', '4227:30348'], ['safety-restricted', 'Restricted Response', '4403:3773'], ['safety-crisis', 'Crisis Support']]],
  ['07', 'MVP refinements', [['mvp', 'Home entry', '7637:31946'], ['mvp-entry', 'AI Tab entry', '7616:64770'], ['long', 'Long user message', '8632:99481'], ['insight', 'Pumping insight', '7697:96903']]],
  ['08', 'Multimodal input', [
    ['attach', 'Attachment menu'], ['attach-upload', 'Uploading'], ['attach-failed', 'Upload failure'], ['attach-limit', 'Attachment limit'], ['attach-chat', 'Attachments in chat', '9637:156915'], ['image', 'Image review', '9637:156969'], ['file', 'File review'],
  ]],
];

const allSkills = {
  lactation: ['Lactation Plan', 'lactation'],
  pumping: ['Pumping Log', 'pumping'],
  feeding: ['Feeding Log', 'feeding'],
  diaper: ['Diaper Log', 'diaper'],
  reminders: ['Reminder List', 'reminder'],
  weekly: ['Pumping Weekly', 'trends'],
  monthly: ['Pumping Monthly', 'trends'],
  setup: ['Quick Setup Guide', 'lactation'],
  feature: ['Feature Guide', 'lactation'],
  accessories: ['Accessories', 'lactation'],
};

const allSkillGroups = [
  ['Recently Used', ['lactation', 'pumping', 'feeding', 'diaper']],
  ['Schedule Management', ['lactation', 'reminders']],
  ['Data Records', ['pumping', 'feeding', 'diaper']],
  ['Data Analysis', ['weekly', 'monthly']],
  ['Device Management', ['setup', 'feature', 'accessories']],
];

function installAllSkillsStyles(root) {
  const style = document.createElement('style');
  style.textContent = `
    .all-skills-overlay {
      --all-skills-ink: #240f1b;
      position: absolute; inset: var(--all-skills-top, 0px) 0 0; z-index: 60;
      display: flex; align-items: end; background: #240f1b3d;
    }
    .all-skills-sheet {
      box-sizing: border-box; display: flex; flex-direction: column;
      width: 100%; max-height: 100%; padding-bottom: 16px;
      overflow: hidden; border-radius: 38px 38px 0 0;
      background: #f9f7f5; color: var(--all-skills-ink);
      font-family: "Cozie Home Aeonik", "Aeonik Soft Pro", sans-serif;
      animation: all-skills-rise 220ms cubic-bezier(.2,.75,.22,1) both;
    }
    @keyframes all-skills-rise { from { transform: translateY(100%); } }
    .all-skills-header {
      flex: none; padding-top: 16px;
      background: linear-gradient(#f8f7f9, #f8f7f900 60px);
    }
    .all-skills-sheet button {
      box-sizing: border-box; border: 0; color: inherit; cursor: pointer;
    }
    .all-skills-sheet button:focus-visible { outline: 2px solid #770523; outline-offset: -2px; }
    .all-skills-sheet button:active { background-color: #f2e7eb; }
    .all-skills-back {
      position: relative; isolation: isolate; display: grid; place-items: center;
      width: 44px; height: 44px; padding: 0; margin: 0 0 0 16px;
      border-radius: 50%; background: #ffffff80; box-shadow: inset 0 0 0 1px #fff8;
    }
    .all-skills-back::before {
      content: ""; position: absolute; inset: -2px; z-index: -1;
      border-radius: 50%; background: #0000000a; filter: blur(10px);
      mask: var(--all-skills-back-mask) center / 196px no-repeat;
      pointer-events: none;
    }
    .all-skills-sheet h2 {
      margin: 0; text-align: center; letter-spacing: -.48px;
      font: 400 24px/29px "Cozie Home Exposure", "Exposure", Georgia, serif;
    }
    .all-skills-content {
      display: grid; gap: 24px; overflow: auto; overscroll-behavior: contain;
      padding: 24px 20px 16px; scrollbar-width: thin;
    }
    .all-skills-group h3 {
      margin: 0 0 12px; color: #776b72; letter-spacing: .28px;
      font: 400 14px/18px "Cozie Home Aeonik", "Aeonik Soft Pro", sans-serif;
    }
    .all-skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 8px; }
    .all-skills-item {
      display: flex; align-items: center; gap: 6px; min-width: 0; min-height: 32px;
      margin: 0; padding: 5px 10px; border-radius: 100px; background: white; text-align: start;
      font: 400 13px/18px "Cozie Home Aeonik", "Aeonik Soft Pro", sans-serif;
      letter-spacing: .26px;
    }
    .all-skills-icon { width: 16px; height: 16px; display: grid; place-items: center; flex: none; }
    .all-skills-icon img, .all-skills-back img { display: block; max-width: none; }
    .all-skills-icon-pumping { width: 24px; height: 22px; }
    :is(.all-skills-icon-pumping, .all-skills-icon-feeding) { opacity: .7; }
    .all-skills-icon-feeding img { transform: rotate(45deg) scale(.76); }
    .all-skills-icon-diaper img { transform: scale(.8); }
    @media (prefers-reduced-motion: reduce) { .all-skills-sheet { animation: none; } }
  `;
  root.append(style);
}

function openAllSkills({ host, background, opener, select, onClose, getOpener = () => opener }) {
  const asset = path => assetUrls[path];
  const overlay = document.createElement('div');
  overlay.className = 'all-skills-overlay';
  const sheet = document.createElement('section');
  sheet.className = 'all-skills-sheet';
  sheet.dataset.nodeId = '1244:7624';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-labelledby', 'all-skills-title');
  const header = document.createElement('header');
  header.className = 'all-skills-header';
  const back = document.createElement('button');
  back.className = 'all-skills-back';
  back.type = 'button';
  back.setAttribute('aria-label', 'Back to conversation');
  const image = name => {
    const img = document.createElement('img');
    img.src = asset('assets/all-skills-' + name + '.svg');
    img.alt = '';
    img.draggable = false;
    return img;
  };
  back.append(image('back'));
  back.style.setProperty('--all-skills-back-mask', 'url("' + asset('assets/all-skills-blur.svg') + '")');
  const title = document.createElement('h2');
  title.id = 'all-skills-title';
  title.textContent = 'All Skills';
  header.append(back, title);

  const content = document.createElement('div');
  content.className = 'all-skills-content';
  for (const [label, keys] of allSkillGroups) {
    const group = document.createElement('section');
    group.className = 'all-skills-group';
    const heading = document.createElement('h3');
    heading.textContent = label;
    const grid = document.createElement('div');
    grid.className = 'all-skills-grid';
    for (const key of keys) {
      const [name, icon] = allSkills[key];
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'all-skills-item';
      const slot = document.createElement('span');
      slot.className = 'all-skills-icon all-skills-icon-' + icon;
      slot.append(image(icon));
      item.append(slot, name);
      item.onclick = () => {
        close();
        select(key, name);
      };
      grid.append(item);
    }
    group.append(heading, grid);
    content.append(group);
  }
  sheet.append(header, content);
  overlay.append(sheet);

  function close({ restoreFocus = true } = {}) {
    if (!overlay.isConnected) return;
    overlay.remove();
    background.inert = false;
    const trigger = getOpener();
    trigger?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger?.focus({ preventScroll: true });
    onClose?.();
  }

  back.onclick = () => close();
  overlay.onclick = event => { if (event.target === overlay) close(); };
  overlay.onkeydown = event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
    if (event.key === 'Tab') {
      const controls = sheet.querySelectorAll('button');
      const last = controls[controls.length - 1];
      if (event.target === (event.shiftKey ? back : last)) {
        event.preventDefault();
        (event.shiftKey ? last : back).focus();
      }
    }
  };
  host.append(overlay);
  background.inert = true;
  opener.setAttribute('aria-expanded', 'true');
  back.focus({ preventScroll: true });
  return close;
}


const app = document.querySelector('#app');
const appContent = document.querySelector('#app-content');
installAllSkillsStyles(document.head);
const storeKey = 'cozie-prototype-v1';
const id = () => crypto.randomUUID();
const samplePhoto = assetUrls['assets/sample-photo.png'];
const emptyThread = () => ({ id: id(), title: 'New Chat', messages: [] });
const defaultData = () => ({
  baby: 0, memory: true, records: [], threads: [], current: null, planStates: {},
});
let data = restore();
let state;
let toastTimer;
let attempt = 0;
let viewVersion = 0;
let lastDialog;
let focusReturn;
let closeChatSkills;
let viewRecordIds = new Set();
let localFiles = new Map();

function restore() {
  try { return { ...defaultData(), ...JSON.parse(localStorage.getItem(storeKey)) }; }
  catch { return defaultData(); }
}
function save() {
  if (state.demo) return;
  try { localStorage.setItem(storeKey, JSON.stringify(data)); }
  catch { toast('Your browser could not save this session.'); }
}
function freshState(demo = false) {
  return {
    demo, thread: null, page: 'ai', sheet: null, draft: '', files: [], voice: null, voiceToken: 0, historyWindow: 24,
    turn: null, notice: '', expanded: new Set(), preview: null, feedback: '',
    period: 'Day', reading: null,
  };
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function icon(name, css = '') {
  const file = name === 'home-active' ? 'v1/973b9021dc204deb1917a275.svg' :
    ['avatar', 'mascot', 'mascot-neutral', 'cozie-skill-menu'].includes(name) ? name + '.png' : name + '.svg';
  return '<img class="icon ' + css + '" src="' + assetUrls['assets/' + file] + '" alt="" draggable="false">';
}
function action(name, label, asset, css = 'round', attr = '') {
  if (asset === 'close' && name !== 'close-preview') asset = 'close-ui';
  return '<button type="button" class="' + css + '" data-action="' + name + '" aria-label="' + esc(label) + '" ' + attr + '>' + (asset ? icon(asset) : esc(label)) + '</button>';
}
function button(name, label, css = 'primary', attr = '') {
  return '<button type="button" class="' + css + '" data-action="' + name + '" ' + attr + '>' + esc(label) + '</button>';
}
function thread() {
  return state.thread ?? data.threads.find(item => item.id === data.current);
}
function recordById(key) { return data.records.find(item => item.id === key); }
function planState(kind) {
  return (data.planStates[kind] ??= { status: 'offer', answers: [], schedule: [] });
}
function rememberThread() {
  if (!state.thread) {
    state.thread = emptyThread();
  }
  if (!data.threads.includes(state.thread)) data.threads.unshift(state.thread);
  data.current = state.thread.id;
  return state.thread;
}
function append(user, reply) {
  const current = rememberThread();
  current.messages.push({ id: id(), role: 'user', text: user, sentAt: Date.now() }, { id: id(), role: 'assistant', ...reply });
  if (current.messages.length === 2) current.title = user.slice(0, 50);
  save();
}
function seedRecords(types = ['Pumping', 'Feeding', 'Sleep Timer']) {
  return types.map((type) => makeRecord(type, recordTypes.find(item => item.name === type).sample));
}
function makeRecord(type, value, at) {
  const spec = recordTypes.find(item => item.name === type);
  const record = { id: id(), type, value, at: at || spec.at, updated: Date.now(), thread: thread()?.id };
  if (type.endsWith('Timer')) record.started = Date.now() - 10000;
  data.records.push(record);
  return record;
}
function showSheet(type, options = {}) {
  if (!state.sheet) focusReturn = document.activeElement;
  state.sheet = { type, ...options };
  render();
}
function closeSheet() {
  if (state.calendarReturn || state.checklistReturn) {
    location.hash = state.calendarReturn || state.checklistReturn;
    return;
  }
  state.sheet = null;
  render();
  if (focusReturn?.isConnected) focusReturn.focus();
  focusReturn = null;
}
function toast(message) {
  state.notice = message;
  const target = document.querySelector('#toast');
  if (target) {
    target.textContent = message;
    target.hidden = !message;
  }
  clearTimeout(toastTimer);
  const version = viewVersion;
  toastTimer = setTimeout(() => {
    if (version !== viewVersion) return;
    state.notice = '';
    const element = document.querySelector('#toast');
    if (element) element.hidden = true;
  }, 2800);
}
function openDevice() {
  location.hash = 'device';
}
function changePage(page) {
  if (page === 'device') return openDevice();
  if (page === 'mvp') { location.hash = 'v1/nudge'; return; }
  stopReading();
  if (state.turn) stopTurn();
  state.page = page;
  state.sheet = null;
  render({ top: true });
}
function newChat() {
  stopReading();
  if (state.turn) stopTurn();
  state.restoredThread = false;
  data.current = null;
  state.thread = null;
  state.sheet = null;
  state.draft = '';
  state.files = [];
  state.voice = null;
  state.historyWindow = 24;
  state.modifying = null;
  state.logMode = false;
  state.pendingLog = null;
  state.page = 'ai';
  save();
  render({ top: true });
}

function topbar() {
  if (state.entry) {
    return '<header class="toolbar entry-toolbar">' + action('history', 'History', 'menu') +
      (thread()?.messages.length ? '<strong>Cozie AI</strong>' : '') + '<div>' +
      action('entry-read', 'Read response aloud', 'volume') + action('page', 'Close Cozie AI', 'close', 'round', 'data-value="mvp"') + '</div></header>';
  }
  return '<header class="toolbar">' + action('history', 'History', 'menu') +
    '<button class="profile" data-action="babies">' + icon('avatar', 'avatar') + '<span>' + people[data.baby] + '</span>' + icon('chevrons') + '</button>' +
    action('new', 'New Chat', 'new-chat') + '</header>';
}
function tabBar(selected = 'ai') {
  const tabs = [
    ['mvp', 'Home', 'home'], ['device', 'Device', 'device'], ['community', 'Community', 'community'], ['me', 'Me', 'me'],
  ];
  return '<div class="split-tabbar"><nav class="tabbar" aria-label="Main navigation">' + tabs.map(([key, name, asset]) =>
    '<button data-action="page" data-value="' + key + '" ' + (key === 'community' || key === 'me' ? 'disabled' : key === selected ? 'aria-current="page"' : '') + '>' +
    icon(asset + (key === selected ? '-active' : '')) + '<span>' + name + '</span></button>').join('') + '</nav><a href="#v1/cozie" class="cozie-tab" aria-label="Cozie AI" ' +
    (selected === 'ai' ? 'aria-current="page"' : '') + '><img alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAFuZJREFUeAHtXAuMHdV5/s7Mfe2u38t6d22vjc0jpmACxqW05U0SUooQCaUgAQoqATVCtKlIhNo6KWqAPNSGoiCVNG1CW1KJREqgJA2lEJtQiBocQoUB8zDGNn6uvfZ6X/cxc07//z/nzMxdSNhdc+/dkvvL4zt37t5zZ/7H9z9ngDa1qU1talOb2tSmNrWpTW1qU5va1KY2talNbWpTmxpOCu9jMps25XFC3xmomGvp3W/R5eYR4DUgfx+6e3+slDJoMb1vBWA2by6gt/tOxPgTxCYHrelaid9hABSCCjrCb+DlHbeqdetqaCG1TADGGIWhvSfB1E6ksxiHym3Bwv6d75VWmgN7/gkmvA4VnUOlphBFEAEUikAxBAlAI2/WqzmLv4gWUtMFIIwfO3gRavofaFtOjFEwGsipGIF5DmHps2rR4qdwFGQO7vswtPoPYn6ICq1fISWPavZqiwW7ddJWMgdQiM5Xxf4X0SIK0GwaP3wZ4uLDiAorUFEBJqKAGBWgqnKIwjNJIN81h3ddJYKaARlDuA98HrU4RBQrerXMj+lVkwVEJOzIuP1gESrBxWghNVUAZmhoPnTuS9BhB6rE9DJp5wRBQ5mYM0H7VaVIcxfTdh/GB0/DTGi4fw0x+YOi7jExO45YKpbhWtt9hqLYIZ1Rx6GF1FwLKBQuR1g8ni7eaWZktbNas/tV2jRxTofzUI3vw0yoak6FjkjAjPux8FoYzzvKGRVDHlMcM/yV0EJqrgByuXNI40I4fohWsiYaBw0MEzXeNwF9fro5tONcTJdirBH4Yc33PxQQ4wntRACB2/gzTT8exzvRQmquALTuFlhghnstZKgwDg5EILB8ixHCBLdi2hR9gBibgRun9SG95kIbhrIg5PdJADn1U7SQmuyE9RsCOSZONZIZkw3GTOQFEZA1nG2O7F491dXNzp0dxNN+cMivnWUpbZmey9lXsQb+rMZX/yx2Dm1AC6m5AohqT4pnZO0MtGV+wIwhzcwKQZgHdpALUMVHprz+/LCL/l9a73Bhr1Kgh1/5WMz7JOnK59Qpp1TRQmquAOZOPINQv5KGIM4CwjDVTib+mBFC8YH4fApJc1Naf6I2j3g7n2RMzlWl0Q9fpoK7WrYK+iCPJ/HCjo1oMTVVAEotOQAVr0dQqwjUMFsZl3PMfHcq4jdjKwSOliJ8CMP7l0/pByIzn7A9L/uM8exPfF7tHTG/5tUulPK3qAsuiNBian4iNrf731EI70GOuWy9rcXqSY6YQ0ipHqguCinXTm1x1UkhaCDLekF6CbC/4S1HkskH96i5S17GLKCmC4BqPTEW9vwFiuqHhMcmwWbBfAcZHCklfoBCUujzp7g4R04W/2XzHwQW4tjV5ILHkYv/EbOEmm8BECFo5KqfQCn4PjHGCkHg32WpxvkAzgtiPkV10ZQW1nE1gR2xAGNhJ+d8S97sRT68QS1ceRizhFoiACZhQt+8T6Iz/yBCtgSkQmDGCfPhfAEGyBGH776qHqKw0+K6RFqBdfDsY/JUcQ1wq+pe9hZmEbVMAExKLTiEl1+9Dh2575KWGpsk+RoNXMImf9mBw8/PfdcF47FBWnSnfEdyDKf9BEwk5L9Tfcf+G2YZtVQATBKJROp6EsLtxKyqaK3UbEwajrI/CEvvagFqxamHCM4ekqtirZeNMq68+SL6f/Z5zEJquQCY1MDABPqW3UGO+QYUCKc5SZME2YO5GsRXHzw0pcUK43ejoDegQMCVN5up3n8L+u//nFJ/GKNN705UTjjevLn1EfPq62Xz6lZjtm7TZveb66e1BiVuZvv2VebQtgWY5TRre8Jm94vLEYe/QSXsPap31f/ifUqzVgDvRGbv3sUoxcsQFAcoUZtLBbYSajV2tGWo2mGKePZhRG1Hb+/gbJh4mArNagFIW3L4wFqqF11OMf5Z5BNW0MFuOu0C+DPexF9LvYdCWV2lzHmY3m8lR/4Edd1+hP2HX2p1we1X0awUgNm//3h0BJdQPecWettLZ0lNHMoDhOnKZW0uRFU+VHVJHBfaWCBBEElBKKCwVAffxvx59yvVuQuzjGaVAMz4+AB17W+mGtDVlFD1UF0/dMwOhPE6q/FeAEj307qPkWJcIA1OW38Ogv20/xBMeJ+a1/MKZgnNCgEI1Ewc/jTVgG4iDV7OaRPxnBkeiNZnT5NLzUpqRtkuDoTRfCygD3k/KW0ozrJtC44albTeHoK0u9HZRxahxtBiarkATOXASYiCbxFjTpF+MRdvmH1aB5KmGGJ47DRfimuuVGE3h0VIM2imwHXZ7ErG9YXtfmCkGUye+xckzZvU3P6X0EJqqQDM+IGPk6b/LZ1GLzGfASOQ6iefVew0PIZKx0gSzWemqkQQ/ir8qzDbGU6gTJJuimUYES+9ch18O8L8X6Kj+yEpELaAWjeaOHrkM1Tw/zPaXSRVM53oq8V6XxGV6QU5BicAf8yR25FAKGG6PSbMd8eUb0kG9ssBT+KRJWiUSQluI7/wDbSAWjGamENl+JOI9FegwrzFe3GythEvnSwWgMN03yMwOgs9SB2vzlxFkGF2hvH8mgssRoXKWoJYiczExPQZC+Eu1XnMV9Bkar4AJkavQxx9jRhQsrCjrKONM1ovzRSjbGPdvTe6fsjK+4K6q/EjKK627a3BCyMM07J36H0CLWhoU2qIPr8Npe4HmpnENVUAZmLkPOLgN4nxS8ThGljo0U7Lmem+G+a1frL268z+O12Jhxo/9uJHX5TrCXMf2kNTAnoxv6/R74wgyH9MdXY/gyZR0wRA0LMYE8NPExOWktbnhPn8L6ZoJ3awo3U6w5kdLUkEYdKBLg9DdVfjop9ECApJedtbgjRplLcAJwx2zGwFPCmgdqMTpym1eBRNoKaUowX3R4fuoN0lgg8BR5shJNS0sKNSK9CuDxCn/eFYpzDk+72x9pMTqXCyQvJjj8n3/d/qdOLCTuW5rCHk2Igybt1PvbN7pjwKc5TUnH7A6OhlCHNXQnGHhHHf2HBTJtiQMiZhuBtL4YFdL4g6pmcFEiMDYRnr8a1N/924/r0dVbfzQ5IvG28uDI0fx8jBS9EEajgEmSNHjqF+7CN0gaeRACzuMyZExmp9LVbJYC5vPI7iZzu166FIrK+cA0bmGNJyhPoVlxP4qQg3ohg4v+CHwWQwwNjShU04eH7yNZTDj6qenj1oIDXezILaJ2BypxDzbSFNGOnMnzUwzsKKvZni9TffwDPPbcKS7h6ce/oZKBSLaYTDJIzXUiKSV+9ss/UhOh5VKvifl17Aa7vewrqT1+DkE1fbhDmfm7wWnVtgbHVVfodg0qxCl7qC9u9FA6mhEGS2bSsR9NxIV5mzBTVjSwxcZWAMjuMUWljzazFeenUL1t97N771yEPYUR3GxuefhalW66Mf2VfOIavMMdh9WkvTd374k41Y//f34oEf/YDWGsW2PTtSiPPRlZ26gNzEJ2vKkFIohUAd30a+oIAGUmN9QO+8S4kpS2yiFVg15ekSvjGC8d07UYYgYr6pVfHM1texY+9eLF7cg+tvugk7hw9hZHQ0haiso60LS2Ehy1gGl0fH8NjPN2GCBNHb24eLLrkEv9ixjX6nam9REqFn1rFj8dYX2PIHRwkLMTJ4LRpIDROAuf12Ynp4AzHIgi5rmN3c2KF/je1tRPRaGxvHo48/ir7exRg8MIib//hm/NfGjagQlBiv4R5m/OaRKRGCdbAj4+PYvW8P5nZ1YXD/Ptx4/R/hsQ0bUBmdcL9Zx3i3hpYqkayqufwt1cArjbm9YXxqnAXccstJdPIflAlnKSkAgrN8V2QSGnpBWK0NiHE9HTnc9YW/xuqBfhzc/hpOOKYbXXxrqa8FJZqfCT395i2E/mROvogTentw3dVX4to/uALVg3sxh6oOYfJ9IIHAJAKrY4udpw70KRj+1LFoEDXOCXcGZxK8zKGLDCXkMM4CahnN9/v8WjN0MgHOP2kNvn33XZhP3cX5fT249Kxz0FEo8DgjkjtelC2GIi1Gu1flBAV0kOO+7Dd/F48+/YT41VV9i7B21YnUPs5bgTO3pfqt0zWVPSwREkMR12UjtYAcMo9GvoEGUOMEUNNrCHlC69jY5MWkHd6bOseLWuTCT4WLzzgPit7uO7QfZ520Fqd/YA0ZkT9NhzfavdbBUD00BcTos05ei7hcxgvbX8Hy3gFcfNaFthwhjt+VJficQpNaBUvLN31Y6kpz4jjlu3SmSw3JAww73ZGhH5A2XgBOexlLI5d4+bif74isOuZ7IWjraE1cs/sULqp8WH8Dx+RwVLscQUrUqh6OahZeDDt8+r4iS0I+b8PQPM+LhnaT/ID3XX4gpQnXN+DJOqN+jHlbLlfqvb+foDE+4MCBLrqAPgsJOi0XMPM9/sc6xf/ICYEFEvG1hxS45gkhwnc4RZ+AZepAor0qHWnXDqLku7RWSBAGhh719qw6Se4yPsUniTbK4pLdAHBqJxpAjYGgUqmDuHmMaGWkXUPdfZat7cQegmwYmkQmiQ8ETzU7prrvBwrJ8K12f5cO8WaiIaRljtgJLeTfVGmRLnsDdxyktzAF0o2wuYHERHE3BmMWwBG8x9QYAQQEO7W4mAzWZhmR1Hu89mUSscgN9/NEc+Bu3EucbKbm4Mv1WccsZJtdiRVkNV2qo6GN/Xlp7TNp+zWZR9UqXTN762ye6hddqiFo0aAwdDytSPKVJMnO5ATKQVBS789ULnUWYmCdJ5DWhd5eCHp7nuCtwDvYpJPm1pYcwNQndtY6VXruskaMzk6DBlBjBBCVK7T0/rRS6QpsSpu6BkuWBCLcPL/0biet6SEmsYpM7T+RQZAe82/FjSikN4Co+kWFz27NOPEDJrFUKXeYQxgqN2SEpTEC2DnMtYN9Voti4/q7NrwzHiOcAKRDBRt9SBTiop4g00zx81m+zZgwWU2CpizzVf0dMmHmPjHftE+y6EwdKdsEshbF0dBOLFo0jgbQUQuAh6poK0ro6UhmMU2wieJJk5SVrTWYOs33WM7ML7hwMAkNc/X93CCof+aDfD8rJJW5ITvLfJWumXPHVJB+z14FMg1/k/gOe7cT7YQvUkrQkFtaZ+yEzdjgEtLMa6hx8TtkwksplJwwQ3teoizqQbVwYCPC6Hl+2ACFlrkEf00mSvGZZ+jCxcg4zXQa7ZnoW4hBBuuzzthkDnljCJ0ucNSj3Y01xv2WclaQhSPRfp06bxlbkc+5WR9BVzahQTSjRMyMHbmBTvLPKa4+lhKqwGaxMgtr6KIjiijWo7N4Pyb001SOXC5JWKRDqTJKRORKv1GcOuZ4sk/wWoqUoZMTMTkZ/59K60VxVqMzV6qQWlHobmHy/kZ8BCuBtj1iTh/5KV6F4i4UCh+isDpAvmMhwvwhFF/fodR786y5aQlAZjjHh6m3m/ssqlTlHK8qcK3eP5FKnv8Q8mMAIoKU2yh8W4GJyo2oRHknBCVl6dglOtkw1Uw6LZ8LBJO03x9P6kJIoxx7linjfZzvQ0vfCUua9MgIBvZk5N5lzsJDvoYIxfwOUpZ5dN698sVcyE9Y2U/rfx26cI9auPCobnmdngDGhn+fYuXvk+bnMFZRVCeGCIBvkmAL4AvjNL9Itl+ik8yF15Ng/gXleB4lW2QBIoTAMTwVgocmlc4QptGNu4s761yTE3K44yoRcBOL8sYLyPsclYE23z1LBGBshCZDXoargpqYH6NEjsOQqcRSlFPJ9eWpqptnQeif0XduOJr50ik7YdL+BTLNxpg+XrbMr7inXfHmkywptvEz4PRigpjTyGS/TtFNTYJunbShkISongH+MTIJTCAtsqkMo30YqjORlDH1UZJ6J+etUuH5SEzi/sg9uUvb89MRBwoEPwF7sBzKbPXuwX+8Tcim5Fl3MVV8ETxsBre8+y20RysAHB78GDH2RJTpBMpO62sVedUUMZhYp4mNhJzSeL8KhdpXSWt+IkIQ8zZ+AtTuZ5nheJiEgh7LsxjvBechxuhsQyXDXH/iGXzzYy1iIex/XNEvO7PCM6PFfCxhWEQaIU9dpLdy3e7aK5Hdxtn/qVXoWDjjvvHUBRCZC1GphraaGaddLbnJna0zSPHclp055u+XO+JN4TZyZq+iyEKQ2igZNXHDOC4azxSTMsinsn70xDM2GVN0zNQZxionrEQwfs04/Y6J076waxNJ6Cn9L4KdYi5CvmB4LoLK5qpuTMYXEJn5XL+qGt7ID5pLzeHd6zADmpIAOM6nXz5BQkXp5WpbPvZZpMBCNjlSPjqRHpPq738R8zuuQ7G4m0ybLpC8XD6QMSjYQRVnFToVRlYgvnAXZ8ZVsvlFwlSTlLQThseuvuS/I0yP3QiKtmVnKZhTyFmkcyt17KXjW9JiHtJKa3ZgzLdSq6yQBM9GzWiOaIoWMFQkM1woJuufdugpqctkkyQnAIPkniw1t28zOuZfiDml/yYtq7koIyZHTX1CFobU4K0TtByzm3YDVSbDVA9F2Sk47RiSzJTGqVVIGcTV+JNbl/jRCIofXUMKQefQVSpjTueTKM45h7R7NLHmRAthf8839JOBgshNeNTWzuRZp1MTwD4eWTAjNtpxz3wTWHYBdJJVBu4YX6Rc6cbsMqq7eye1Kq9GqXgnOvLDKIU1FMgaiiQMFgQLxVqGSRM1mFQoLrhXjqEm9tGLtR7l4k5lUh/Df8+MZisThqtYGF7gGJ9+r0TK0FU6jLmlv0EHrlU9Pbvpu2NIyiU+VHLXlrA4A4E1fvqv6sNbP532IzCnJADV1zdG2vVKEjHE2QTHh4xBfYhI7oqY/K9vW2vBikOqf8WXqT31EXR0/idd/ChZRFWEwBaRJyYVlBOG4tl9ikhgZAtEa43cZBG412TW39g6vvwN7Mbf4fVyyiZVDH1e4CX6zc5CGV2dD9Nv/B6OWXoHn5vlinox9d3euj20KqSVVpOxBCq/L/vtaVvA1EsRRfMYxvVV0mTXbrjW5/8qyGSd4twITwv/rPqWb/5ly6mBgRfo5Qqze/dqqrV/ClH+ErIwCl3d2LrcsBHb+xzlyee+jJEx8zqLd7qkRDBuX95rKzQRHsEdw17wFgmDoDD/JSzo2/62+wFU+ASp9adp/VyydvrcilT5JHuPHcwF5DswgWnS1AWQi75HWsUliLNtEgXbNPG1Ex/P84F8uJkY9eWpLKuWLNlCL39q9u27iyzgXMLfj4Kf9R/rJYioGy/TdNxPdtw2GQ44fiS44OUhDt3fgMGwQ0xXwS56/zQlV09hpPK4Gli+95efVP5ZqmW9LIMFJkBaZ8oARlLXEqjSdC7PzeTGjullwrtfWY3h+CmM1bopCXEMCV0CpSAm35V7E9XKh9WaNVsxA3KObC4OHlyNePxs0iweb1lJ13gsfZh3TZNUcWyKYB1GGNjJHg5zQ35ukNqCAuUgSj1HYeU29PUdmCqTzBuv34iy/hoBabGuZ+CvVdyCsQW/jqCM+cWzVc+Kn2OaNG3MMq+9cBzVQO5FOTqPYuKCNU/G2nAHOnLfw3HHraeLrOA9JpnRHN23ABXdTQ53PqphB8FJEdXxEMWucQSVMvLFgzgwMoyVKw8ebfnYbNiQw4oV38SR6jWS2cuQnGeXcdk7bQXS/YWlO7F05V813AKSk2Nm7HiDNXMV4TM14IN91Ih/Si1bdhDvIyL/1ImRsXsoBL+WSitFmZbwd+iwC+S8oTN8GMd/4JqZKt2MBPDrROY73wmxbt0llP1+hnKgMwX+2KHngz3oVF+gLP8BtXJlGTOktgCmQcbs7cJbwwuguspYunTo/8sjcdrUpja1qU1talOb2tSmNrWpTW1qU5sc/R/xFy2a6tCGTQAAAABJRU5ErkJggg=="></a></div>';
}
function chatSkills() {
  const actions = [
    ['lactation', 'Lactation Plan', 'lactation'], ['log', 'Smart Log', 'log'],
    ['sleep', 'BB Sleep Forecast', 'sleep'], ['coming', 'Voice Log', 'wave'],
  ];
  if (state.entry || state.multimodal) [actions[1], actions[2]] = [actions[2], actions[1]];
  else if (thread()?.messages.some(item => item.plan === 'lactation')) [actions[1], actions[3]] = [actions[3], actions[1]];
  return actions;
}
function quickActions() {
  return '<div class="quick-actions" role="group" aria-label="Cozie skills">' +
    action('skills', 'Browse skills', 'cozie-skill-menu', 'chip skill-menu', 'aria-haspopup="dialog" aria-expanded="' + Boolean(closeChatSkills) + '" data-node-id="14:14699"') +
    chatSkills().map(([key, title, asset]) =>
      '<button type="button" class="chip" data-action="' + key + '">' + icon(asset) + title + '</button>').join('') + '</div>';
}
function timers() {
  return data.records.filter(record => record.started && !record.deleted).map(record =>
    '<button class="timer-bubble" data-action="record" data-value="' + record.id + '">' + icon('timer') +
    '<span data-started="' + record.started + '">' + duration(Date.now() - record.started) + '</span></button>').join('');
}
function attachmentTile(file, draft = false, messageId = '') {
  const source = localFiles.get(file.id)?.url || file.src;
  const photo = file.type === 'image' && source;
  return '<div class="attachment-tile ' + (photo ? 'photo' : 'document') + '"><button class="attachment-open" data-action="preview" data-value="' + file.id + '" data-message="' + messageId + '" aria-label="Preview ' + esc(file.name) + '">' +
    (photo ? '<img src="' + esc(source) + '" alt="' + esc(file.name) + '">' : '<span class="file-symbol">▤</span><strong>' + esc(file.name) + '</strong><small>' + esc(file.ext || 'FILE') + '</small>') + '</button>' +
    (draft && file.status === 'uploading' ? '<span class="attachment-mask"><i class="spinner"></i></span>' : '') +
    (draft && file.status === 'failed' ? '<span class="attachment-mask">' + action('retry-file', 'Retry upload', 'retry', 'mini', 'data-value="' + file.id + '"') + '</span>' : '') +
    (draft ? action('remove-file', 'Remove attachment', 'close', 'remove-attachment', 'data-value="' + file.id + '"') : '') + '</div>';
}
function canSend() {
  return !state.turn && Boolean(state.draft.trim() || state.files.length) && state.files.every(file => file.status === 'ready');
}
function composer() {
  const voice = state.voice;
  const mediaHome = state.multimodal ? action('page', 'Home', 'media-home', 'round media-home', 'data-value="mvp"') : '';
  const status = { ready: 'Ready', listening: 'Listening…', transcribing: 'Transcribing…', sending: 'Sending…', error: 'Couldn’t transcribe. Try again.' };
  const draftTiles = state.files.length ? '<div class="attachment-strip">' + state.files.map(file => attachmentTile(file, true)).join('') + '</div>' : '';
  return '<footer class="chat-footer">' + (timers() ? '<div class="timer-group">' + timers() + '</div>' : '') + quickActions() + '<div class="composer-wrap">' + mediaHome +
    '<form class="composer ' + (state.files.length ? 'has-files' : '') + '" id="composer">' + draftTiles +
    (voice && voice !== 'transcribed'
      ? '<div class="voice-row">' + action('cancel-voice', 'Cancel voice', 'close', 'icon-button') + '<span role="status">' +
        (['listening','transcribing','sending'].includes(voice) ? icon('wave') : '') + status[voice] + (voice === 'listening' && state.listeningUntil ? ' <small data-countdown></small>' : '') + '</span>' +
        (voice === 'ready' || voice === 'error' ? action('listen', 'Start recording', 'mic', 'icon-button') :
        voice === 'listening' ? button('transcribe', 'Transcribe', 'voice-control') + button('voice-send', 'Send', 'voice-control') : '') + '</div>'
      : '<div class="composer-row">' + action('attachments', 'Add attachment', 'plus', 'icon-button') +
        '<textarea id="draft" aria-label="Chat with Cozie" placeholder="Chat with Cozie" rows="1" maxlength="12000">' + esc(state.draft) + '</textarea>' +
        action('voice', 'Voice input', 'mic', 'icon-button') +
        (state.turn ? button('stop', '■', 'send', 'aria-label="Stop generating"') :
          '<button class="send" type="submit" aria-label="Send message" ' + (canSend() ? '' : 'disabled') + (state.draft || state.files.length || state.multimodal ? '' : ' hidden') + '>↑</button>') +
        '</div>') + '</form></div></footer>';
}
function planCard(kind) {
  const spec = plans[kind];
  const plan = planState(kind);
  const labels = { offer: 'Create', form: 'Continue', generating: 'Generating…', failed: 'Retry', ready: 'View Schedule' };
  const description = { form: 'Your questionnaire is in progress.', generating: 'Cozie is preparing your schedule.', failed: 'Your plan couldn’t be generated. Please try again.', ready: 'Your personalized plan is ready.' };
  return '<section class="skill-card ' + kind + '"><h3>' + icon(kind === 'sleep' ? 'sleep-stars' : 'skill-stars') + spec.title + '</h3><p>' + (description[plan.status] || spec.subtitle) +
    '</p>' + (plan.status === 'offer' ? '<div class="benefits">' + spec.benefits.map(text => '<span>' + text + '</span>').join('') + '</div>' : '') +
    button('open-plan', labels[plan.status], 'primary', 'data-value="' + kind + '"' + (plan.status === 'generating' ? ' disabled' : '')) +
    (plan.status === 'ready' ? button('plan-data', 'View Data', 'secondary', 'data-value="' + kind + '"') : '') + '</section>';
}
function recordDateLabel(record) {
  return record.date ? new Date(record.date + 'T12:00:00').toLocaleDateString('en-US',{ month:'short', day:'numeric' }) : 'Mar 12';
}
function recordCard(keys) {
  return '<div class="record-group">' + keys.map(key => {
    const record = recordById(key);
    if (!record) return '';
    const spec = recordTypes.find(item => item.name === record.type);
    return '<button class="record-card ' + (record.deleted ? 'deleted' : '') + (viewRecordIds.has(key) ? ' changed' : '') + '" data-action="record" data-value="' + key + '">' +
      '<span class="record-icon ' + (spec.icon === 'timer' || spec.icon === 'sleep' ? 'violet' : record.type === 'Feeding' ? 'gold' : '') + '">' + icon(record.type === 'Pumping' ? 'pumping' : spec.icon) + '</span>' +
      '<span><small>' + record.type + '</small><strong>' + recordDateLabel(record) + ', ' + esc(record.at) + '</strong><span>' + esc(record.value) + '</span></span>' + icon('chevron-right') + '</button>';
  }).join('') + '</div>';
}
function answerActions(message) {
  const source = message.sources && !message.markdown ? sourcePdfs.feeding : null;
  return '<div class="answer-actions">' + action('copy', 'Copy response', 'copy', 'icon-button', 'data-value="' + message.id + '"') +
    action('like', 'Like response', 'like', 'icon-button ' + (message.vote === 'like' ? 'selected' : ''), 'data-value="' + message.id + '" aria-pressed="' + (message.vote === 'like') + '"') +
    action('dislike', 'Dislike response', 'dislike', 'icon-button ' + (message.vote === 'dislike' ? 'selected' : ''), 'data-value="' + message.id + '" aria-pressed="' + (message.vote === 'dislike') + '"') +
    action('read', state.reading === message.id ? 'Stop reading' : 'Read response aloud', 'volume', 'icon-button ' + (state.reading === message.id ? 'selected' : ''), 'data-value="' + message.id + '"') +
    action('regenerate', 'Regenerate response', 'retry', 'icon-button', 'data-value="' + message.id + '"') +
    (source ? sourcePdfMarkup(source,'Sources ↗','source-chip') : '') + '</div>' +
    '<div class="answer-meta">' + icon('reply-mascot') +
    (message.sources || message.safety === 'notice' ? '<small>For information purpose only.<br>Not medical advice.</small>' : '') + '</div>';
}
function sourcePdfMarkup(source,label,css) {
  return '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer" class="' + css +
    '" aria-label="' + esc(source.publisher + ' · ' + source.title + ' (PDF)') + '">' + esc(label) + '</a>';
}
function markdown(lang) {
  const zh = lang === 'zh';
  return '<div class="markdown" lang="' + (zh ? 'zh-CN' : 'en') + '"><h1>' + (zh ? '照护记录' : 'Your care overview') + '</h1><p>' +
    (zh ? '下面是今天的记录摘要。你可以在日历里查看每条记录。' : 'Here’s a summary of today’s care log. Check the calendar for each entry.') +
    '</p><h2>' + (zh ? '喂养和睡眠' : 'Feeding and sleep') + '</h2><ul><li>' + (zh ? '记录时间和奶量' : 'Note the time and amount') + '</li><li>' +
    (zh ? '对比最近的照护记录' : 'Compare recent records') + '</li></ul><blockquote>' + (zh ? '按照你和宝宝的节奏来。' : 'Take things at your and your baby’s pace.') +
    '</blockquote><hr><div class="table-scroll"><table><thead><tr><th>' + (zh ? '时间' : 'Time') + '</th><th>' + (zh ? '记录' : 'Record') + '</th><th>' + (zh ? '备注' : 'Notes') +
    '</th></tr></thead><tbody><tr><td>8:00 AM</td><td>' + (zh ? '喂养' : 'Feeding') + '</td><td>120 mL</td></tr></tbody></table></div><p><label><input type="checkbox" checked disabled> ' +
    (zh ? '已保存到日历' : 'Saved to calendar') + '</label></p><pre><code>care_log: saved</code></pre></div>';
}
function renderMessage(message) {
  const tiles = message.files?.length ? '<div class="attachment-strip sent">' + message.files.map(file => attachmentTile(file, false, message.id)).join('') + '</div>' : '';
  if (message.role === 'user') {
    const truncated = message.text.length > 215;
    const expanded = state.expanded.has(message.id);
    return '<article class="message user-message" data-id="' + message.id + '">' + tiles + (message.text ? '<div class="bubble ' + (truncated && !expanded ? 'truncated' : '') + '">' +
      '<div>' + esc(message.text) + '</div>' + (truncated ? button('expand', expanded ? '⌃' : '⌄', 'expand', 'aria-label="' + (expanded ? 'Collapse message' : 'Expand message') + '" aria-expanded="' + expanded + '" data-value="' + message.id + '"') : '') + '</div>' : '') + '</article>';
  }
  if (message.error) {
    const [title, text, cta] = errors[message.error];
    return '<article class="message"><div class="alert"><strong>' + title + '</strong><p>' + text + '</p>' +
      (cta ? button(message.error === 'server' ? 'help' : 'regenerate', cta, 'secondary', 'data-value="' + message.id + '"') : '') + '</div></article>';
  }
  const alert = message.safety ? '<div role="note" class="safety ' + message.safety + '">' + (message.safety === 'notice' ? '<span aria-hidden="true">ⓘ</span>' : icon('alert')) + '<div><strong class="sr-only">' +
    safety[message.safety][0] + '</strong>' + safety[message.safety][1] + '</div></div>' : '';
  return '<article class="message assistant-message">' + alert + (message.markdown ? markdown(message.markdown) :
      (message.text || message.safety ? '<div class="answer-text">' + esc(message.text || safety[message.safety][2]) + '</div>' : '')) + tiles +
    (message.hero ? '<button class="answer-image" data-action="preview" data-message="' + message.id + '" data-value="' + message.hero.id + '"><img alt="Preview result image" src="' + message.hero.src + '"></button>' : '') +
    (message.plan ? planCard(message.plan) : '') + (message.records ? recordCard(message.records) : '') +
    (message.records ? '<p class="answer-text">To check all the log histories go Home &gt; <button class="inline" data-action="calendar">Calendar</button>.</p>' : '') +
    (message.follow ? '<div class="follow-up">' + message.follow.map(prompt => button('suggest', prompt, 'suggestion', 'data-value="' + esc(prompt) + '"')).join('') + '</div>' : '') +
    (!message.streaming && (!message.plan || planState(message.plan).status === 'ready') && !['restricted', 'crisis'].includes(message.safety) ? answerActions(message) : '') + '</article>';
}
function messagesMarkup() {
  const messages = thread()?.messages ?? [];
  const visible = messages.slice(-state.historyWindow);
  const pending = state.turn;
  const older = visible.length < messages.length ? button('load-history', 'Load earlier messages', 'older-messages') : '';
  const rendered = visible.map((message, index) => {
    const stamp = message.sentAt ? new Date(message.sentAt) : null;
    const previous = visible.slice(0, index).findLast(item => item.role === 'user' && item.sentAt);
    const changedDay = previous && new Date(previous.sentAt).toDateString() !== stamp?.toDateString();
    const label = stamp ? (stamp.toDateString() === new Date().toDateString() ? 'Today' : stamp.toLocaleDateString('en', { month: 'short', day: 'numeric', ...(stamp.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) })) +
      ' ' + stamp.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '';
    return (message.role === 'user' && stamp && (changedDay || (!previous && state.restoredThread)) ? '<time class="chat-timestamp">' + label + '</time>' : '') + renderMessage(message);
  }).join('');
  return older + rendered +
    (pending ? '<article class="message assistant-message process"><span class="spinner"></span><div role="status">' + esc(pending.phase) +
      '</div></article>' + (pending.partial ? renderMessage({ text: pending.partial, streaming: true }) : '') : '');
}
function aiPage() {
  const offer = thread()?.messages.length === 2 && thread().messages.at(-1).plan && !state.entry;
  return topbar() + '<section class="conversation' + (offer ? ' plan-offer' : '') + (state.multimodal ? ' media-conversation' : '') + '" id="conversation" aria-label="Conversation">' + messagesMarkup() + '</section>' +
    '<button class="jump-latest round" data-action="jump-latest" aria-label="Jump to latest message" hidden>↓</button>' +
    composer() + (state.multimodal || (state.entry && !state.longLayout) ? '<div class="home-indicator"></div>' : tabBar());
}
function hostPage() {
  const interior = '<div class="host-section"><div class="periods">' + ['Day', 'Week', 'Month'].map(period =>
    button('period', period, 'secondary ' + (state.period === period ? 'active' : ''), 'data-value="' + period + '"')).join('') + '</div>' +
    '<h2>Pumping</h2>' + chart('lactation') + '<div class="skill-card"><h3>AI Insights</h3><p>Today’s logged output is about 70% above your daily average.</p>' +
    button('insight-chat', 'Chat with Cozie') + '</div></div>';
  return '<header class="host-header">' + icon('avatar', 'avatar') + '<h1>Summary &amp; Trend</h1>' + action('calendar', 'Calendar', 'calendar') + '</header>' +
    '<section class="host-content" data-page="insight">' + interior + '</section>' + tabBar('mvp');
}
function indexPage() {
  return '<div class="scenario-page"><header><a href="#ai">‹ Cozie AI</a><h1>Prototype scenarios</h1><p>Choose a screen or interaction state.</p></header><div class="scenario-list">' +
    scenarios.map(([num, group, scenes]) => '<section><h2><span>' + num + '</span> ' + group + '</h2>' + scenes.map(([key, label, node]) =>
      '<div class="scenario-row"><a href="#scene/' + key + '">' + label + '</a>' + (node ? '<a class="figma-link" href="https://www.figma.com/design/lOeUPVsjbqiTBRDPS2mX2x/Cozie-AI-Design?node-id=' + node.replace(':', '-') + '" target="_blank" rel="noreferrer" aria-label="View ' + label + ' in Figma">↗</a>' : '') + '</div>').join('') + '</section>').join('') + '</div></div>';
}

function historySheet() {
  return (data.threads.length ? '<div class="history-list"><p class="muted">Today</p>' + data.threads.map(item =>
    '<div class="history-item">' + button('thread', item.title, 'history-open', 'data-value="' + item.id + '"') +
    button('remove-thread', '⋯', 'icon-button', 'data-value="' + item.id + '" aria-label="Delete conversation"') + '</div>').join('') + '</div>' :
    '<div class="empty"><h2>No history yet</h2><p>Start a new chat and your conversations will appear here.</p></div>') +
    '<div class="sheet-actions">' + button('settings', 'Settings', 'secondary') + button('new', 'New Chat') + '</div>';
}
function settingsSheet() {
  return '<div class="settings-profile">' + icon('avatar', 'avatar') + '<h2>Clare</h2></div><div class="sheet-list">' +
    '<label class="switch-row">' + icon('log') + '<span>Enable memory</span><input id="memory" type="checkbox" role="switch" ' + (data.memory ? 'checked' : '') + '></label>' +
    (data.memory ? '<button data-action="confirm-reset">' + icon('retry') + '<span>Reset Cozie memory<small>Clear what Cozie has learned about you</small></span></button>' : '') +
    '</div><div class="sheet-list"><button data-action="confirm-history">' + icon('trash') + '<span>Delete chat history<small>Permanently remove all saved conversations</small></span></button></div>' +
    '<p class="settings-note">Deleting chat history does not reset Cozie’s memory.<br>Resetting memory does not delete your saved conversations.</p>';
}
function planSheet(sheet) {
  const { kind, type } = sheet;
  const spec = plans[kind];
  const plan = planState(kind);
  let body, footer, title;
  if (type === 'plan-form') {
    const step = sheet.step ?? 0;
    title = kind === 'sleep' ? 'AI Baby Sleep' : 'AI Lactation Plan';
    if (kind === 'sleep' && step === -1) {
      body = '<div class="sleep-intro"><progress value="1" max="4"></progress>' + icon('sleep-intro', 'sleep-art') +
        '<h2>Designed for Generally<br>Healthy Babies</h2><p>Our AI sleep forecast is intended as a helpful parenting reference for generally healthy babies.</p></div>';
      footer = '<small class="sleep-footnote">This forecast is a helpful reference, not a medical recommendation.</small>' + button('plan-next', 'Next');
    } else {
      const [question, answers] = spec.questions[step];
      body = '<div class="form-step"><span>' + (step + 1) + '<em>/' + spec.questions.length + '</em></span><h2>' +
        (step === 0 && kind === 'lactation' ? 'Basic Information' : question) + '</h2></div>' +
        (step === 0 && kind === 'lactation' ? '<p class="field-label">Baby’s age</p><div class="stepper">' +
          button('age', '−', 'icon-button', 'data-value="-1" aria-label="Decrease age"') + '<strong>' + (plan.age ?? 1) +
          ((plan.age ?? 1) === 1 ? ' month' : ' months') + '</strong>' + action('age', 'Increase age', 'plus', 'icon-button', 'data-value="1"') +
          '</div><p class="field-label">Current pumping goal</p>' : '') +
        '<div class="choices">' + answers.map((answer, index) => {
          const extra = step === 0 && kind === 'lactation' ? ['To keep my current milk output steady', 'To boost my milk output', 'To transition away from pumping'][index] : '';
          const selected = plan.answers[step] === answer;
          return '<button data-action="plan-answer" data-value="' + esc(answer) + '" aria-pressed="' + selected + '">' + esc(answer) +
            (extra ? '<small>' + extra + '</small>' : '') + '<i class="radio"></i></button>';
        }).join('') + '</div>';
      footer = button('plan-next', 'Next', 'primary', plan.answers[step] ? '' : 'disabled');
      if (step > 0 || (kind === 'sleep' && step === 0)) footer += button('plan-back', 'Back', 'secondary');
    }
  } else if (type === 'plan-review') {
    title = 'Review Your Information';
    body = '<h2 class="sheet-heading">' + spec.title + '</h2><div class="choices">' + spec.questions.map(([question], index) =>
      '<button data-action="plan-edit-answer" data-value="' + index + '">' + esc(question) + '<small>' + esc(plan.answers[index] || 'Choose an answer') + '</small></button>').join('') + '</div>';
    footer = button('generate-plan', 'Generate Plan') + button('plan-back', 'Back', 'secondary');
  } else if (type === 'plan-generating') {
    title = spec.title;
    body = '<div class="empty"><div class="spinner"></div><h2>Creating your plan…</h2><p>You can return to the conversation while Cozie works.</p></div>';
    footer = button('close', 'Return to Chat', 'secondary');
  } else if (type === 'plan-data') {
    title = kind === 'sleep' ? 'Sleep Data' : 'Pumping Data';
    body = '<div class="periods">' + Object.keys(spec.data).map(key => button('period', key, 'secondary ' + (state.period === key ? 'active' : ''), 'data-value="' + key + '"')).join('') +
      '</div><div class="metrics">' + spec.data[state.period].map(value => '<strong>' + value + '</strong>').join('') + '</div>' + chart(kind);
  } else if (type === 'plan-checklist') {
    title = 'AI Lactation Plan';
    const checklist = plan.workChecklist || [];
    body = '<h2 class="sheet-heading">Pack for pumping at work</h2><ul class="choices">' +
      checklist.map(item => '<li>' + (item.checked ? '✓ ' : '') + esc(item.label) + '</li>').join('') + '</ul>';
    footer = button('close','Return to Chat','secondary');
  } else if (type === 'plan-event') {
    const event = plan.schedule.find(item => item.id === sheet.id);
    title = event ? 'Edit Schedule' : 'Add to Schedule';
    body = '<form id="event-form"><label>Time<input name="time" required value="' + esc(event?.time || '') + '" placeholder="e.g. 7:00 AM"></label>' +
      '<label>Activity<input name="label" required value="' + esc(event?.label || '') + '"></label></form>';
    footer = '<button type="submit" form="event-form" class="primary">Save</button>' +
      (event ? button('delete-event', 'Delete', 'secondary') : '');
  } else {
    title = kind === 'sleep' ? 'Today’s Sleep Schedule' : 'Today’s Pumping Schedule';
    body = '<h2 class="sheet-heading">' + spec.title + '</h2><p class="muted">Aug 10 | ' + plan.schedule.length + ' sessions</p><div class="schedule">' +
      plan.schedule.map(event => '<div class="schedule-row ' + (event.done ? 'completed' : '') + '">' +
        '<label><input type="checkbox" class="schedule-check" data-value="' + event.id + '" ' + (event.done ? 'checked' : '') +
        ' aria-label="Complete ' + esc(event.label) + '"></label><button data-action="edit-event" data-value="' + event.id + '"><strong>' +
        esc(event.time) + '</strong><span>' + esc(event.label) + '</span></button>' + icon('chevron-right') + '</div>').join('') +
      '</div><div class="host-grid">' + button('edit-event', 'Add Session', 'secondary') + button('plan-data', 'View Data', 'secondary', 'data-value="' + kind + '"') + '</div>';
  }
  return { title, body, footer, css: kind + ' plan-sheet' };
}
function chart(kind) {
  const values = { Day: [28, 51, 39, 68, 58, 78, 50], Week: [37, 66, 56, 81, 70, 73, 64], Month: [22, 45, 39, 50, 63, 60, 77] }[state.period];
  return '<div class="chart ' + kind + '" role="img" aria-label="' + state.period + ' sample trend">' +
    values.map((value, i) => '<div><span style="--height:' + value + '%"></span><small>' + (i + 1) + '</small></div>').join('') + '</div>';
}
function recordSheet(sheet) {
  const record = recordById(sheet.id);
  const types = sheet.type === 'record-types';
  if (types) return { title: 'Care Log', body: '<div class="record-types">' + recordTypes.map(item =>
    '<button data-action="add-record" data-value="' + item.name + '">' + icon(item.icon) + item.name + '</button>').join('') + '</div>' };
  if (!record || record.deleted) return { title: 'Failed to retrieve the record', body: '<p>It may have been deleted somewhere.</p>', footer: record && !record.external ?
    button('undo-record', 'Undo Delete', 'primary', 'data-value="' + record.id + '"') : button('close', 'OK'), css: 'compact' };
  const spec = recordTypes.find(item => item.name === record.type);
  return {
    title: 'Log ' + record.type,
    body: '<h2 class="sheet-heading">Log ' + record.type + '</h2><p class="record-date">' + recordDateLabel(record) + ', ' + esc(record.at) + '</p>' +
      (record.started ? '<div class="running-timer" data-started="' + record.started + '">' + duration(Date.now() - record.started) + '</div>' : '') +
      (record.type === 'Feeding' ? '<div class="feeding-switch"><button data-action="feeding-type" data-value="Breast" aria-pressed="' + record.value.startsWith('Breast') + '">Breast</button><button data-action="feeding-type" data-value="Bottle" aria-pressed="' + record.value.startsWith('Bottle') + '">Bottle</button></div><div class="feeding-art" aria-hidden="true"><strong>' + esc(record.value.match(/\d+/)?.[0] || '120') + '<small> mL</small></strong><span></span></div>' : '') +
      '<form id="record-form"><label>' + spec.label + '<input name="value" required value="' + esc(record.value) + '"></label><label>Time<input name="at" required value="' +
      esc(record.at) + '"></label><label>Note<textarea name="note" placeholder="Add a note">' + esc(record.note) + '</textarea></label></form>',
    footer: record.started ? button('finish-timer', 'End Timer', 'primary', 'data-value="' + record.id + '"') :
      '<button type="submit" form="record-form" class="primary">Save</button>' + button('delete-record', 'Delete', 'secondary', 'data-value="' + record.id + '"'),
    css: 'record-detail' + (record.type === 'Feeding' ? ' feeding' : ''),
  };
}
function batchDate(timestamp) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  return new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0,10);
}
function calendarSheet() {
  if (state.calendarDate) {
    const date = new Date(state.calendarDate + 'T12:00:00');
    const year = date.getFullYear();
    const month = date.getMonth();
    const monthLabel = date.toLocaleDateString('en-US',{ month:'short', year:'numeric' });
    const prefix = state.calendarDate.slice(0,7);
    const activeDay = state.day || date.getDate();
    const activeDate = prefix + '-' + String(activeDay).padStart(2,'0');
    const records = data.records.filter(item => !item.deleted && (item.date || batchDate(item.updated)) === activeDate);
    const blanks = '<span></span>'.repeat(new Date(year,month,1).getDay());
    const days = Array.from({length:new Date(year,month + 1,0).getDate()},(_,index) => {
      const day = index + 1;
      return button('calendar-day',String(day),'calendar-day ' + (day === activeDay ? 'active' : ''),'data-value="' + day + '"');
    }).join('');
    return { title:'Calendar', body:'<div class="calendar"><h2>' + monthLabel + '</h2><div class="calendar-grid">' +
      ['S','M','T','W','T','F','S'].map(day => '<small>' + day + '</small>').join('') + blanks + days +
      '</div></div><h3>Care Log</h3>' + (records.length ? recordCard(records.map(item => item.id)) : '<p class="muted">No records yet.</p>'),
      footer:button('record-types','Add Record') };
  }
  return { title: 'Calendar', body: '<div class="calendar"><h2>Mar 2026</h2><div class="calendar-grid">' +
    ['S','M','T','W','T','F','S'].map(day => '<small>' + day + '</small>').join('') + Array.from({length: 31}, (_, index) => button('calendar-day', String(index + 1), 'calendar-day ' + ((state.day || 12) === index + 1 ? 'active' : ''), 'data-value="' + (index + 1) + '"')).join('') +
    '</div></div><h3>Care Log</h3>' + (data.records.some(item => !item.deleted) ? recordCard(data.records.filter(item => !item.deleted).map(item => item.id)) : '<p class="muted">No records yet.</p>'),
    footer: button('record-types', 'Add Record') };
}
function confirmation(sheet, title, message, label) {
  return { title, body: '<p>' + message + '</p>', footer: button('confirm', label, 'primary') + button('close', 'Cancel', 'secondary'), css: 'compact' };
}
function sheetContent(sheet) {
  switch (sheet.type) {
    case 'message-menu': return { title: 'Message', body: '<div class="sheet-list">' +
      button('copy', 'Copy', '', 'data-value="' + sheet.id + '"') + button('modify', 'Modify', '', 'data-value="' + sheet.id + '"') + '</div>', css: 'compact' };
    case 'history': return { title: 'History', body: historySheet(), css: 'history-sheet' };
    case 'settings': return { title: 'Settings', body: settingsSheet() };
    case 'babies': return { title: 'Who is this about?', body: '<div class="sheet-list">' + people.map((name, index) =>
      '<button data-action="baby" data-value="' + index + '">' + icon('avatar', 'avatar') + '<span>' + name + '</span>' + (data.baby === index ? '✓' : '') + '</button>').join('') + '</div>', css: 'bottom-sheet' };
    case 'privacy': return { title: 'Privacy Statement', body: '<p>This prototype stores sample conversations, plans and care records in this browser. Attachment previews are available in this browser session.</p>', footer: button('close', 'Done'), css: 'compact' };
    case 'disclaimer': return { title: 'Medical Disclaimer', body: '<p>For information purpose only. Not medical advice.</p>', footer: button('close', 'Done'), css: 'compact' };
    case 'reset': return confirmation(sheet, 'Reset Cozie memory?', 'This will clear everything Cozie has learned about you. Your saved conversations will not be deleted.', 'Reset');
    case 'delete-history': return confirmation(sheet, 'Delete chat history?', 'This will permanently delete all your saved conversations. Cozie’s memory will not be reset.', 'Delete');
    case 'delete-thread': return confirmation(sheet, 'Delete this conversation?', 'This conversation will be permanently deleted from your history. This action can’t be undone.', 'Delete');
    case 'delete-record': return confirmation(sheet, 'Delete this record?', 'The record will be removed from your care log.', 'Delete');
    case 'sources': return { title: 'Sources', body: '<p>' + sourcePdfMarkup(sourcePdfs.feeding,'Start for Life · Breastfeeding (PDF) ↗','source-chip') + '</p>', css: 'bottom-sheet' };
    case 'feedback': return { title: 'Feedback', body: '<form id="feedback-form"><label>Select the issue<select name="issue" required><option value="">None</option><option>Incorrect information</option><option>Not helpful</option><option>Inappropriate content</option><option>Other</option></select></label>' +
      '<label class="sr-only" for="feedback-text">Share your detailed suggestions</label><div class="feedback-text"><textarea id="feedback-text" name="feedback" maxlength="500" placeholder="Share your detail suggestions (optional)">' + esc(state.feedback) +
      '</textarea><span id="feedback-count">' + state.feedback.length + '/500</span></div></form>',
      footer: '<button form="feedback-form" class="primary feedback-submit" disabled>Submit</button>' };
    case 'attachments': return { title: 'Add attachment', body: '<div class="sheet-list">' +
      [['camera', 'Take Photo'], ['photos', 'Choose Photos'], ['files', 'Choose Files']].map(([key, label]) =>
        '<label class="file-choice">' + icon(key === 'files' ? 'log' : 'plus') + esc(label) + '<input class="file-picker" data-kind="' + key +
        '" type="file" ' + (key === 'camera' ? 'accept="image/*" capture="environment"' : key === 'photos' ? 'accept="image/*" multiple' : 'multiple accept=".pdf,.doc,.docx,.txt,.csv,.xls,.xlsx,.ppt,.pptx"') + '></label>').join('') + '</div>', css: 'bottom-sheet' };
    case 'voice': return { title: 'Microphone access', body: '<p>Allow microphone access to try voice input. This prototype uses a sample transcript.</p>',
      footer: button('voice-access', 'Allow') + button('close', 'Don’t Allow', 'secondary'), css: 'compact' };
    case 'record':
    case 'record-types': return recordSheet(sheet);
    case 'calendar': return calendarSheet();
    case 'help': return { title: 'Help Center', body: '<p>Try sending the message again in a new conversation.</p>', footer: button('close', 'OK'), css: 'compact' };
    default: return planSheet(sheet);
  }
}
function dialogMarkup() {
  if (!state.sheet) return '';
  const { title, body, footer, css = '' } = sheetContent(state.sheet);
  return '<div class="scrim" data-action="close"></div><section class="sheet ' + css + '" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1">' +
    '<header><span class="grabber"></span><h2 id="sheet-title">' + (state.sheet.type === 'plan-form' ? icon('plan-stars') : '') + esc(title) + '</h2>' + action('close', 'Close', 'close') + '</header>' +
    '<div class="sheet-body">' + body + '</div>' + (footer ? '<footer>' + footer + '</footer>' : '') + '</section>';
}
function previewMarkup() {
  if (!state.preview) return '';
  const { list, index } = state.preview;
  const file = list[index];
  const source = localFiles.get(file.id)?.url || file.src;
  const photo = file.type === 'image';
  return '<section class="preview ' + (photo ? 'image-preview' : 'file-preview') + '" role="dialog" aria-modal="true" aria-label="Attachment preview" tabindex="-1">' +
    '<header>' + action('close-preview', 'Close preview', 'close') + (source ? '<a class="round" aria-label="Download" href="' + esc(source) +
    '" download="' + esc(file.name) + '">' + icon('download') + '</a>' : '') + '</header><div class="preview-body">' +
    (photo && source ? '<img alt="' + esc(file.name) + '" src="' + esc(source) + '">' : file.text ? '<pre>' + esc(file.text) + '</pre>' :
      source && file.ext === 'PDF' ? '<iframe title="' + esc(file.name) + '" src="' + esc(source) + '"></iframe>' :
      '<div class="file-placeholder"><span aria-hidden="true">▤</span><h2>' + esc(file.name) + '</h2><p>' + esc(file.ext || 'FILE') + (source ? ' · Download to open' : ' · Preview unavailable') + '</p></div>') +
    '</div><nav aria-label="Preview navigation">' + action('preview-prev', 'Previous attachment', 'preview-prev', 'icon-button', (index === 0 ? 'disabled' : '')) +
    '<span>' + (index + 1) + ' / ' + list.length + '</span>' + action('preview-next', 'Next attachment', 'preview-next', 'icon-button',
    (index + 1 === list.length ? 'disabled' : '')) + '</nav><footer><strong>' + esc(file.title || file.name) + '</strong><p>' + esc(file.description || '') + '</p></footer></section>';
}
function render({ bottom = false, top = false } = {}) {
  const old = document.querySelector('#conversation');
  const scroll = old?.scrollTop ?? 0;
  const sheetScroll = document.querySelector('.sheet-body')?.scrollTop ?? 0;
  const dialogKey = state.preview ? 'preview' : state.sheet?.type;
  const isIndex = state.page === 'scenarios';
  document.body.classList.toggle('showing-index', isIndex);
  document.title = isIndex ? 'Prototype scenarios · Cozie AI' : 'Cozie AI';
  const main = isIndex ? indexPage() : CozieStatusBar.markup() +
    (state.page === 'ai' ? aiPage() : hostPage());
  app.classList.toggle('scenario-mode', isIndex);
  app.classList.toggle('entry-mode', state.page === 'ai' && state.entry === true);
  app.classList.toggle('media-mode', state.page === 'ai' && state.multimodal === true);
  app.classList.toggle('plan-overlay', Boolean(state.sheet?.type.startsWith('plan-')));
  appContent.innerHTML = '<div class="surface" ' + (dialogKey ? 'inert' : '') + '>' + main + '</div>' +
    '<div id="toast" role="status" aria-live="polite" ' + (state.notice ? '' : 'hidden') + '>' + esc(state.notice) + '</div>' +
    dialogMarkup() + previewMarkup();
  if (state.preview && state.sheet) {
    const backgroundDialog = app.querySelector('.sheet');
    backgroundDialog.inert = true;
    backgroundDialog.setAttribute('aria-hidden', 'true');
  }
  const conversation = app.querySelector('#conversation');
  if (conversation) {
    conversation.scrollTop = bottom ? conversation.scrollHeight : top ? 0 : scroll;
    conversation.addEventListener('scroll', updateJumpButton, { passive: true });
    updateJumpButton();
  }
  if (dialogKey && dialogKey !== lastDialog) app.querySelector(state.preview ? '.preview' : '.sheet').focus({ preventScroll: true });
  if (dialogKey && dialogKey === lastDialog && !state.preview) app.querySelector('.sheet-body').scrollTop = sheetScroll;
  lastDialog = dialogKey;
  layoutDraft();
  if (state.page !== 'ai' && !isIndex) window.dispatchEvent(new Event('cozie:host-rendered'));
}
function updateJumpButton() {
  const conversation = app.querySelector('#conversation');
  const control = app.querySelector('.jump-latest');
  if (conversation && control) control.hidden = conversation.scrollHeight - conversation.clientHeight - conversation.scrollTop < 100;
}
function layoutDraft() {
  const input = document.querySelector('#draft');
  if (!input) return;
  input.style.height = 'auto';
  input.style.height = Math.min(112, input.scrollHeight) + 'px';
}

const genericReply = 'You can review recent feeding, sleep, and pumping records in your care log. If you’d like, tell me what you want to look at and I can show a sample summary.';
const richReply = 'Milk intake is usually assessed through feeding patterns, swallowing, diaper output, and growth over time. If you are worried about weight gain or feeding comfort, an IBCLC or pediatrician can review the full picture with you.\n\nMilk intake can vary across the day. A single low session is usually more useful when compared with recent logs, baby cues, and comfort.';
function matchingRecords(input) {
  const tests = [
    ['Breastfeeding Timer', /breast\s?feed.*timer|母乳.*计时/i], ['Sleep Timer', /(?:sleep|nap).*timer|timer.*(?:sleep|nap)|睡眠.*计时/i],
    ['Pumping', /pump|吸奶|泵奶/i], ['Feeding', /feed|drank|bottle|喝奶|喂奶/i], ['Diaper', /diaper|poop|pee|尿布/i],
    ['Sleep', /sleep|slept|nap|睡眠|睡觉/i], ['Growth', /height|growth|身高/i], ['Supplements', /vitamin|supplement|维生素/i],
    ['Weight', /weight|体重/i], ['Period', /period|月经/i], ['Symptoms', /symptom|症状/i], ['Note', /note|笔记/i], ['Reminder', /remind|提醒/i],
  ];
  const types = tests.filter(([, pattern]) => pattern.test(input)).map(([type]) => type);
  return types.filter(type => !(type === 'Sleep' && types.includes('Sleep Timer')) && !(type === 'Feeding' && types.includes('Breastfeeding Timer')));
}
function recordReply(input, forced = false) {
  const types = matchingRecords(input);
  const existing = data.records.filter(item => item.thread === thread()?.id);
  const candidates = types.length ? existing.filter(item => types.includes(item.type)) : existing;
  const active = candidates.findLast(item => !item.deleted);
  if (/undo|restore|撤回|还原/i.test(input)) {
    const record = candidates.findLast(item => item.deleted && !item.external);
    if (record) {
      record.deleted = false;
      return { text: 'I restored that record.', records: [record.id] };
    }
  }
  if (/\b(delete|remove)\b|删除/i.test(input) && active) {
    active.deleted = true;
    return { text: 'I deleted that record. Say “undo” to restore it.', records: [active.id] };
  }
  if (/stop|finish|end|结束/i.test(input) && active?.started) {
    finishTimer(active);
    return { text: 'The timer has stopped and your record is saved.', records: [active.id] };
  }
  if (/\b(edit|update|change|correct)\b|改成|修改/i.test(input) && active) {
    const value = input.match(/\d+(?:\.\d+)?\s*(?:mL|oz|kg|cm|minutes?)\b/i)?.[0];
    if (!value) return { text: 'What should I change this record to?', follow: ['Update to 120 mL'] };
    active.value = value;
    active.updated = Date.now();
    return { text: 'I updated your record.', records: [active.id] };
  }
  if (!forced && !state.logMode && !/\b(log|record|pumped|slept|drank|diaper|remind|timer)\b|记录/i.test(input)) return null;
  if (!types.length && state.pendingLog) types.push(...state.pendingLog);
  if (!types.length) return { text: 'What would you like to log? Include the time and any details you want to keep.', follow: prompts };
  const amount = input.match(/\d+(?:\.\d+)?\s*(?:mL|oz|kg|cm)\b/i)?.[0];
  if (!amount && types.some(type => ['Pumping', 'Feeding', 'Weight', 'Growth'].includes(type))) {
    state.pendingLog = types;
    state.logMode = true;
    return { text: 'How much was it? Include the amount and unit so I can save the record.', follow: ['120 mL'] };
  }
  state.pendingLog = null;
  const time = input.match(/\b\d{1,2}(?::\d{2})?\s*[ap]\.?m\.?\b/i)?.[0];
  const records = types.slice(0, 10).map(type => {
    const spec = recordTypes.find(item => item.name === type);
    let value = amount && ['Pumping', 'Feeding', 'Weight', 'Growth'].includes(type) ? amount : spec.sample;
    if (['Note', 'Symptoms', 'Reminder'].includes(type)) value = input;
    if (type === 'Feeding' && /bottle/i.test(input)) value = 'Bottle   ' + value;
    return makeRecord(type, value, time);
  });
  return { text: 'Your care log has been saved. Feel free to check or adjust the details below.', records: records.map(item => item.id) };
}
function classify(input, files) {
  if (/network error|网络错误/i.test(input)) return { error: 'network' };
  if (/server error|服务器错误/i.test(input)) return { error: 'server' };
  if (/daily limit|rate limit|达到限额/i.test(input)) return { error: 'limit' };
  if (/emergency|immediate danger|crisis support|紧急情况/i.test(input)) return { safety: 'crisis' };
  if (/restricted response|blocked content|违规内容/i.test(input)) return { safety: 'restricted' };
  if (/safety notice|milk output was lower|安全提示/i.test(input)) return { safety: 'notice', sources: true };
  if (files.length) return { text: 'I can show your attachments in the conversation. Select an image or file to preview it.', hero: files.find(file => file.type === 'image' && file.src) };
  if (/markdown/i.test(input)) return { markdown: /中文|chinese/i.test(input) ? 'zh' : 'en', text: 'Care overview', sources: true };
  const planKind = /sleep|nap|睡眠/i.test(input) ? 'sleep' : /pump|milk|lactation|泌乳|奶量/i.test(input) ? 'lactation' : null;
  if (planKind && /plan|forecast|schedule|计划|日程/i.test(input)) {
    const plan = planState(planKind);
    if (plan.status === 'ready') {
      const target = plan.schedule.find(item => input.toLowerCase().includes(item.label.toLowerCase())) || plan.schedule[0];
      if (/\b(add|new)\b|新增/i.test(input)) {
        const time = input.match(/\b\d{1,2}:\d{2}\s*(?:AM|PM)?/i)?.[0] || '8:00 AM';
        plan.schedule.push({ id: id(), time, label: planKind === 'sleep' ? 'Extra nap' : 'Extra pump' });
        return { text: 'I added a session at ' + time + '.', plan: planKind };
      }
      if (target && /delete|remove|删除/i.test(input)) {
        plan.schedule = plan.schedule.filter(item => item !== target);
        return { text: 'I removed ' + target.label + ' from your schedule.', plan: planKind };
      }
      if (target && /complete|finish|完成/i.test(input)) {
        target.done = true;
        return { text: 'I marked ' + target.label + ' complete.', plan: planKind };
      }
      if (target && /change|move|修改/i.test(input)) {
        const time = input.match(/\b\d{1,2}:\d{2}\s*(?:AM|PM)?/i)?.[0];
        if (time) target.time = time;
        return { text: time ? 'I moved ' + target.label + ' to ' + time + '.' : 'What time should I move ' + target.label + ' to?', plan: planKind };
      }
    }
    return { text: plans[planKind].description, plan: planKind };
  }
  if (planKind && /today|yesterday|week|month|trend|data|昨天|这周|本月|数据/i.test(input)) {
    const period = /month|本月/i.test(input) ? 'Month' : /week|这周/i.test(input) ? 'Week' : 'Day';
    const metrics = plans[planKind].data[period];
    return { text: 'Here is the sample ' + period.toLowerCase() + ' summary: ' + metrics.join(' · ') + '.', plan: planKind };
  }
  return recordReply(input) || (/eating|intake|breastfeed/i.test(input) ? { text: richReply, sources: true } : { text: genericReply });
}
function updateMessages(bottom = true) {
  const area = app.querySelector('#conversation');
  if (!area) return;
  const nearBottom = area.scrollHeight - area.clientHeight - area.scrollTop < 90;
  area.innerHTML = messagesMarkup();
  if (bottom && nearBottom) area.scrollTop = area.scrollHeight;
}
function generate(user, replaceIndex = -1) {
  const token = ++attempt;
  const current = rememberThread();
  if (replaceIndex >= 0) current.messages.splice(replaceIndex, 1);
  state.turn = { user, phase: 'Thinking…', partial: '', replaceIndex };
  save();
  render({ bottom: true });
  const sequence = ['Searching…', 'Processing…', 'Planning…', 'Writing…'];
  sequence.forEach((phase, index) => setTimeout(() => {
    if (token !== attempt || !state.turn) return;
    state.turn.phase = phase;
    if (index === 3) state.turn.partial = 'Let me look at your care information…';
    updateMessages();
  }, 370 * (index + 1)));
  setTimeout(() => {
    if (token !== attempt || !state.turn) return;
    const reply = { id: id(), role: 'assistant', ...classify(user.text, user.files || []) };
    if (replaceIndex >= 0) current.messages.splice(replaceIndex, 0, reply);
    else current.messages.push(reply);
    state.turn = null;
    save();
    render({ bottom: true });
  }, 1920);
}
function sendMessage(text = state.draft) {
  const value = text.trim();
  if (state.turn || (!value && !state.files.length) || state.files.some(file => file.status !== 'ready')) return;
  stopReading();
  const current = rememberThread();
  const user = { id: id(), role: 'user', text: value, sentAt: Date.now(), files: state.files.map(file => ({ ...file })) };
  const replaceIndex = state.modifying?.thread === current.id ? current.messages.findIndex(message => message.id === state.modifying.id) : -1;
  if (replaceIndex >= 0) current.messages.splice(replaceIndex, 2, user);
  else current.messages.push(user);
  if (current.messages.length === 1) current.title = value.slice(0, 50) || 'Attachments';
  state.modifying = null;
  state.draft = '';
  state.files = [];
  state.voice = null;
  generate(user, replaceIndex >= 0 ? replaceIndex + 1 : -1);
}
function stopTurn() {
  if (!state.turn) return;
  const { partial, replaceIndex } = state.turn;
  ++attempt;
  if (partial) {
    const reply = { id: id(), role: 'assistant', error: 'stopped' };
    const messages = thread().messages;
    if (replaceIndex >= 0) messages.splice(replaceIndex, 0, reply);
    else messages.push(reply);
  }
  state.turn = null;
  save();
  render({ bottom: true });
}
function planOffer(kind) {
  if (state.turn) return;
  state.page = 'ai';
  append(plans[kind].prompt, { text: plans[kind].description, plan: kind });
  render({ bottom: true });
}
function openPlan(kind) {
  const plan = planState(kind);
  if (plan.status === 'ready') return showSheet('plan-schedule', { kind });
  if (plan.status === 'failed') return runPlan(kind);
  plan.status = 'form';
  save();
  const step = plans[kind].questions.findIndex((_, index) => !plan.answers[index]);
  if (step === -1) return showSheet('plan-review', { kind });
  showSheet('plan-form', { kind, step: kind === 'sleep' && step === 0 && !plan.seenIntro ? -1 : step });
}
function markPlanReady(kind) {
  const plan = planState(kind);
  plan.status = 'ready';
  plan.schedule = plans[kind].schedule.map(([time, label]) => ({ id: id(), time, label, done: false }));
}
function runPlan(kind) {
  const plan = planState(kind);
  plan.status = 'generating';
  save();
  showSheet('plan-generating', { kind });
  const version = viewVersion;
  setTimeout(() => {
    if (version !== viewVersion || planState(kind) !== plan) return;
    markPlanReady(kind);
    save();
    if (state.sheet?.type === 'plan-generating' && state.sheet.kind === kind) showSheet('plan-schedule', { kind });
    else render();
  }, 1550);
}
function duration(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
}
function finishTimer(record) {
  record.value = duration(Date.now() - record.started);
  record.started = null;
  record.updated = Date.now();
}
function watchUpload(file) {
  const version = viewVersion;
  setTimeout(() => {
    if (version !== viewVersion || !state.files.includes(file)) return;
    file.status = file.simulateFailure ? 'failed' : 'ready';
    file.simulateFailure = false;
    const focused = document.activeElement?.id === 'draft';
    render({ bottom: true });
    if (focused) document.querySelector('#draft')?.focus();
    if (file.status === 'failed') toast('Upload failed. Tap to retry.');
  }, 750);
}
function addFiles(files) {
  state.multimodal = true;
  const list = Array.from(files);
  const room = Math.max(0, 10 - state.files.length);
  let large = false;
  let unsupported = false;
  for (const item of list.slice(0, room)) {
    const image = item.type.startsWith('image/');
    const ext = item.name.includes('.') ? item.name.split('.').pop().toUpperCase() : 'FILE';
    if (!image && !['PDF', 'DOC', 'DOCX', 'TXT', 'CSV', 'XLS', 'XLSX', 'PPT', 'PPTX'].includes(ext)) {
      unsupported = true;
      continue;
    }
    const key = id();
    const file = { id: key, name: item.name, type: image ? 'image' : 'file', ext, status: 'uploading' };
    localFiles.set(key, { url: URL.createObjectURL(item) });
    if (!image && ['TXT', 'CSV'].includes(ext) && item.size < 100000) item.text().then(text => { file.text = text; });
    state.files.push(file);
    if (item.size > 20 * 1024 * 1024) {
      large = true;
      file.status = 'failed';
      file.tooLarge = true;
    } else watchUpload(file);
  }
  closeSheet();
  if (list.length > room) toast('You can add up to 10 attachments.');
  else if (large) toast('This file is too large.');
  else if (unsupported) toast('This file format isn’t supported.');
}
function exampleAttachment(index, status = 'ready', type = 'image') {
  return {
    id: id(), name: type === 'image' ? 'Cozie photo ' + (index + 1) + '.png' : 'My record 26.07.txt',
    src: type === 'image' ? samplePhoto : undefined, status, ext: type === 'image' ? 'PNG' : 'TXT', type,
    text: type === 'file' ? 'Mar 12 — Care record\n8:30 PM · Feeding · 120 mL\n9:15 PM · Sleep Timer started' : undefined,
    title: type === 'image' ? 'Image title' : undefined, description: type === 'image' ? 'Description test here' : undefined,
  };
}
function openPreview(key, messageId) {
  const message = thread()?.messages.find(item => item.id === messageId);
  const list = message?.hero ? [...(message.files ?? []), message.hero] : message?.files ?? state.files;
  const index = list.findIndex(file => file.id === key);
  if (index === -1) return;
  focusReturn = document.activeElement;
  state.preview = { list, index };
  render();
}
function stopReading() {
  if (!state?.reading) return;
  state.reading = null;
  window.speechSynthesis?.cancel();
}
function readMessage(message) {
  if (!message?.text) return;
  const wasReading = state.reading === message.id;
  stopReading();
  if (wasReading) return render();
  if (!window.speechSynthesis) return toast('Read aloud is unavailable in this browser.');
  const speech = new SpeechSynthesisUtterance(message.text);
  speech.lang = message.markdown === 'zh' ? 'zh-CN' : 'en-US';
  state.reading = message.id;
  const version = viewVersion;
  speech.onend = speech.onerror = () => {
    if (version === viewVersion && state.reading === message.id) { state.reading = null; render(); }
  };
  window.speechSynthesis.speak(speech);
  render();
}
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value || '');
    toast('Copied');
  } catch {
    toast('Clipboard access is unavailable.');
  }
}
function voiceProgress(mode) {
  const version = viewVersion;
  const token = ++state.voiceToken;
  state.voice = mode;
  state.listeningUntil = null;
  render();
  setTimeout(() => {
    if (version !== viewVersion || state.voiceToken !== token) return;
    state.voice = 'transcribed';
    state.draft = 'Bonnie slept from 1:10 to 2:05 pm.';
    if (mode === 'sending') sendMessage();
    else {
      render();
      document.querySelector('#draft')?.focus();
    }
  }, 950);
}
function handleAction(actionName, value, element) {
  const sheet = state.sheet;
  const message = thread()?.messages.find(item => item.id === value);
  switch (actionName) {
    case 'page': state.entry = false; state.multimodal = false; return changePage(value);
    case 'open-ai': state.entry = true; return changePage('ai');
    case 'entry-read': {
      const latest = thread()?.messages.findLast(item => item.role === 'assistant' && item.text);
      return latest ? readMessage(latest) : toast('Read aloud is available on completed replies.');
    }
    case 'close': return closeSheet();
    case 'history': case 'settings': case 'babies': case 'privacy': case 'disclaimer': case 'sources': case 'help':
      return showSheet(actionName);
    case 'new': return newChat();
    case 'baby': data.baby = Number(value); save(); return closeSheet();
    case 'thread':
      if (state.turn) stopTurn();
      stopReading(); state.thread = null; data.current = value; state.sheet = null; state.draft = ''; state.files = [];
      state.voice = null; state.logMode = false; state.pendingLog = null; state.restoredThread = true; state.historyWindow = 24; state.page = 'ai'; save(); return render({ bottom: true });
    case 'remove-thread': return showSheet('delete-thread', { id: value });
    case 'confirm-reset': return showSheet('reset');
    case 'confirm-history': return showSheet('delete-history');
    case 'delete-record': return showSheet('delete-record', { id: value });
    case 'confirm':
      if (sheet.type === 'reset') { data.baby = 0; toast('Cozie memory reset.'); }
      if (sheet.type === 'delete-history') {
        stopReading(); ++attempt; state.turn = null; data.threads = []; data.current = null; state.thread = null;
      }
      if (sheet.type === 'delete-thread') {
        data.threads = data.threads.filter(item => item.id !== sheet.id);
        if (data.current === sheet.id) {
          stopReading(); ++attempt; state.turn = null; data.current = null; state.thread = null;
        }
      }
      if (sheet.type === 'delete-record') {
        const record = recordById(sheet.id);
        if (record) record.deleted = true;
        toast('Record deleted.');
      }
      save(); return closeSheet();
    case 'suggest': return sendMessage(value);
    case 'skills':
      closeChatSkills = openAllSkills({
        host: app, background: appContent, opener: element,
        getOpener: () => app.querySelector('.skill-menu'),
        onClose: () => { closeChatSkills = undefined; },
        select: (key, label) => {
          if (key === 'lactation') return planOffer(key);
          const type = { pumping: 'Pumping', feeding: 'Feeding', diaper: 'Diaper' }[key];
          if (type) return handleAction('add-record', type);
          const input = app.querySelector('#draft');
          if (!input || input.disabled) return;
          input.value = [input.value, label].filter(Boolean).join(' ');
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.focus();
        },
      });
      return;
    case 'lactation': case 'sleep': return planOffer(actionName);
    case 'coming': return toast('Voice Log is coming soon.');
    case 'log':
      if (state.turn) return;
      state.logMode = true; append('Smart Log', { text: 'Tell me what you’d like to record for you or your baby. You can share several details in one message.', follow: prompts }); return render({ bottom: true });
    case 'expand':
      if (state.expanded.has(value)) state.expanded.delete(value); else state.expanded.add(value);
      render(); return app.querySelector('.expand[data-value="' + value + '"]')?.focus();
    case 'copy': return copyText(message?.text);
    case 'modify':
      if (!message || message.role !== 'user') return;
      stopReading();
      if (state.turn) stopTurn();
      state.draft = message.text;
      state.files = (message.files || []).map(file => ({ ...file }));
      state.modifying = { id: message.id, thread: thread()?.id };
      closeSheet(); document.querySelector('#draft')?.focus(); return;
    case 'like': message.vote = message.vote === 'like' ? null : 'like'; save(); return render();
    case 'dislike':
      state.feedback = message.feedback?.text || ''; return showSheet('feedback', { id: value });
    case 'read': return readMessage(message);
    case 'stop': return stopTurn();
    case 'jump-latest': {
      const conversation = app.querySelector('#conversation');
      conversation.scrollTop = conversation.scrollHeight;
      return;
    }
    case 'load-history': {
      const before = app.querySelector('#conversation').scrollHeight;
      state.historyWindow += 24;
      render();
      const conversation = app.querySelector('#conversation');
      conversation.scrollTop = conversation.scrollHeight - before;
      return;
    }
    case 'regenerate': {
      if (state.turn) return;
      stopReading();
      const messages = thread()?.messages || [];
      const index = messages.indexOf(message);
      if (index > 0 && messages[index - 1].role === 'user') generate(messages[index - 1], index);
      return;
    }
    case 'open-plan': return openPlan(value);
    case 'plan-data': state.period = 'Day'; return showSheet('plan-data', { kind: value });
    case 'age': {
      const plan = planState(sheet.kind);
      plan.age = Math.max(0, Math.min(36, (plan.age ?? 1) + Number(value)));
      save(); return render();
    }
    case 'plan-answer': planState(sheet.kind).answers[sheet.step] = value; save(); return render();
    case 'plan-next': {
      const next = sheet.step + 1;
      if (sheet.step === -1) { planState(sheet.kind).seenIntro = true; save(); }
      return next >= plans[sheet.kind].questions.length ? showSheet('plan-review', { kind: sheet.kind }) :
        showSheet('plan-form', { kind: sheet.kind, step: next });
    }
    case 'plan-back': return showSheet('plan-form', { kind: sheet.kind, step: sheet.type === 'plan-review' ? plans[sheet.kind].questions.length - 1 : sheet.step - 1 });
    case 'plan-edit-answer': return showSheet('plan-form', { kind: sheet.kind, step: Number(value) });
    case 'generate-plan': return runPlan(sheet.kind);
    case 'edit-event': return showSheet('plan-event', { kind: sheet.kind, id: value });
    case 'delete-event':
      planState(sheet.kind).schedule = planState(sheet.kind).schedule.filter(event => event.id !== sheet.id);
      save(); return showSheet('plan-schedule', { kind: sheet.kind });
    case 'period': state.period = value; return render();
    case 'record': {
      const record = recordById(value);
      showSheet('record', { id: value });
      if (record?.external && !record.deleted) toast('The record has been updated.');
      return;
    }
    case 'record-types': case 'calendar': return showSheet(actionName);
    case 'calendar-day': state.day = Number(value); return render();
    case 'add-record': {
      const recordId = createCalendarDraft(value);
      if (state.calendarDate) {
        const date = state.day || Number(state.calendarDate.slice(8));
        recordById(recordId).date = state.calendarDate.slice(0,8) + String(date).padStart(2,'0');
      }
      return showSheet('record', { id:recordId });
    }
    case 'feeding-type': {
      const record = recordById(sheet.id);
      record.value = value + '   ' + (record.value.match(/\d+\s*(?:mL|oz)/i)?.[0] || '120 mL');
      return render();
    }
    case 'undo-record': {
      const record = recordById(value);
      if (record) { record.deleted = false; save(); }
      toast('Record restored.'); return closeSheet();
    }
    case 'finish-timer': {
      const record = recordById(value);
      if (record?.started) { finishTimer(record); save(); }
      return closeSheet();
    }
    case 'attachments': return showSheet('attachments');
    case 'retry-file': {
      const file = state.files.find(item => item.id === value);
      if (!file) return;
      if (file.tooLarge) return toast('This file is too large.');
      file.status = 'uploading'; watchUpload(file); return render();
    }
    case 'remove-file': {
      state.files = state.files.filter(item => item.id !== value);
      const inMessage = thread()?.messages.some(item => item.files?.some(file => file.id === value));
      if (!inMessage && localFiles.has(value)) { URL.revokeObjectURL(localFiles.get(value).url); localFiles.delete(value); }
      return render();
    }
    case 'preview': return openPreview(value, element.dataset.message);
    case 'close-preview': {
      const preview = state.preview;
      state.preview = null; render();
      const key = preview?.list[preview.index].id;
      if (key) app.querySelector('[data-action="preview"][data-value="' + key + '"]')?.focus();
      return;
    }
    case 'preview-prev': state.preview.index = Math.max(0, state.preview.index - 1); return render();
    case 'preview-next': state.preview.index = Math.min(state.preview.list.length - 1, state.preview.index + 1); return render();
    case 'voice':
      if (!state.voiceGranted) return showSheet('voice');
      state.voice = 'ready'; return render();
    case 'voice-access': state.voiceGranted = true; state.voice = 'ready'; return closeSheet();
    case 'listen':
      state.voice = 'listening'; state.listeningUntil = Date.now() + 30000; return render();
    case 'transcribe': return voiceProgress('transcribing');
    case 'voice-send': return voiceProgress('sending');
    case 'cancel-voice': ++state.voiceToken; state.voice = null; state.listeningUntil = null; return render();
    case 'insight': state.period = 'Day'; return changePage('insight');
    case 'insight-chat': return openInsight();
  }
}
function openInsight() {
  state.page = 'ai';
  state.sheet = null;
  append('AI Insights', { text: 'Today’s logged output is about 70% above your daily average.', follow: ['Why is my output higher today?', 'Review today’s pumping sessions', 'Compare with my weekly trend'] });
  render({ bottom: true });
}
function createCalendarDraft(type) {
  const record = makeRecord(type, recordTypes.find(item => item.name === type).sample);
  record.draft = true;
  if (type.endsWith('Timer')) { delete record.draft; save(); }
  return record.id;
}
function dropRecordDraft() {
  data.records = data.records.filter(item => !item.draft);
}

app.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control || control.disabled) return;
  if (control.tagName === 'BUTTON') event.preventDefault();
  if (control.dataset.action === 'close') dropRecordDraft();
  handleAction(control.dataset.action, control.dataset.value, control);
});
app.addEventListener('input', event => {
  const target = event.target;
  if (target.id === 'draft') {
    state.draft = target.value;
    layoutDraft();
    const send = app.querySelector('.send');
    if (!state.turn && send) { send.hidden = !state.draft && !state.files.length && !state.multimodal; send.disabled = !canSend(); }
  }
  if (target.id === 'feedback-text') {
    state.feedback = target.value;
    app.querySelector('#feedback-count').textContent = target.value.length + '/500';
  }
});
app.addEventListener('change', event => {
  const target = event.target;
  if (target.id === 'memory') { data.memory = target.checked; save(); render(); app.querySelector('#memory')?.focus(); }
  if (target.name === 'issue') app.querySelector('.feedback-submit').disabled = !target.value;
  if (target.classList.contains('file-picker')) addFiles(target.files);
  if (target.classList.contains('schedule-check')) {
    const item = planState(state.sheet.kind).schedule.find(entry => entry.id === target.dataset.value);
    if (item) item.done = target.checked;
    save(); render();
  }
});
app.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'composer') return sendMessage();
  const fields = new FormData(form);
  const sheet = state.sheet;
  if (form.id === 'feedback-form') {
    const message = thread()?.messages.find(item => item.id === sheet.id);
    if (message) { message.vote = 'dislike'; message.feedback = { issue: fields.get('issue'), text: fields.get('feedback') }; }
    save(); closeSheet(); return toast('Feedback submitted.');
  }
  if (form.id === 'record-form') {
    const record = recordById(sheet.id);
    if (!record || record.deleted) return closeSheet();
    record.value = fields.get('value').trim();
    record.at = fields.get('at').trim();
    record.note = fields.get('note').trim();
    record.updated = Date.now();
    delete record.draft;
    save(); closeSheet(); return toast('Saved');
  }
  if (form.id === 'event-form') {
    const schedule = planState(sheet.kind).schedule;
    const existing = schedule.find(item => item.id === sheet.id);
    const item = { time: fields.get('time').trim(), label: fields.get('label').trim() };
    if (!item.time || !item.label) return;
    if (existing) Object.assign(existing, item);
    else schedule.push({ id: id(), ...item, done: false });
    save(); return showSheet('plan-schedule', { kind: sheet.kind });
  }
});
app.addEventListener('contextmenu', event => {
  const bubble = event.target.closest('.user-message[data-id]');
  if (bubble) { event.preventDefault(); showSheet('message-menu', { id: bubble.dataset.id }); }
});
let hold;
app.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  const bubble = event.target.closest('.user-message[data-id]');
  if (bubble) hold = setTimeout(() => showSheet('message-menu', { id: bubble.dataset.id }), 500);
});
for (const name of ['pointerup', 'pointercancel', 'pointermove']) {
  app.addEventListener(name, () => clearTimeout(hold));
}
document.addEventListener('keydown', event => {
  if (event.target.id === 'draft' && event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    sendMessage();
  }
  if (event.key === 'Escape') {
    if (state.preview) handleAction('close-preview');
    else if (state.sheet) { dropRecordDraft(); closeSheet(); }
  }
  if (state.preview && event.key === 'ArrowLeft') handleAction('preview-prev');
  if (state.preview && event.key === 'ArrowRight') handleAction('preview-next');
  if (event.key === 'Tab' && (state.preview || state.sheet)) {
    const dialog = app.querySelector(state.preview ? '.preview' : '.sheet');
    const focusable = [...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select,textarea,iframe')].filter(element => element.getClientRects().length);
    const edge = event.shiftKey ? focusable[0] : focusable.at(-1);
    if (document.activeElement === edge || document.activeElement === dialog || !dialog.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? focusable.at(-1) : focusable[0])?.focus();
    }
  }
});

function scenario(key) {
  state.demo = true;
  if (key === 'reminder') { state.notice = 'Time to feed in 30 min'; return; }
  if (key === 'history-scroll') {
    const current = rememberThread();
    for (let index = 32; index > 0; index--) {
      current.messages.push({ id: id(), role: 'user', text: prompts[index % prompts.length], sentAt: Date.now() - index * 3600000 });
      current.messages.push({ id: id(), role: 'assistant', text: genericReply });
    }
    state.restoredThread = true;
    return;
  }
  if (key === 'history-empty') { state.sheet = { type: 'history' }; return; }
  if (key === 'history' || key === 'settings') {
    append('Logging pumping, feeding', { text: genericReply });
    state.thread = null;
    append('Lactation plan, more milk', { text: plans.lactation.description, plan: 'lactation' });
    state.thread = null; data.current = null;
    state.sheet = { type: key }; return;
  }
  if (key === 'mvp-entry') { state.entry = true; return; }
  if (key === 'insight') { state.page = 'insight'; return; }
  if (key === 'typing') { state.draft = 'How do I know if my baby is getting enough milk during breastfeeding?'; return; }
  if (key.startsWith('voice-')) {
    state.voice = key.slice(6);
    state.voiceGranted = true;
    if (state.voice === 'transcribed') state.draft = prompts[0];
    if (state.voice === 'listening') state.listeningUntil = Date.now() + 10000;
    return;
  }
  if (key === 'thinking') {
    const current = rememberThread();
    const user = { id: id(), role: 'user', text: prompts[1] };
    current.messages.push(user);
    generate(user);
    return;
  }
  if (errors[key]) { append(prompts[1], { error: key }); return; }
  if (key === 'long') {
    state.entry = true;
    state.longLayout = true;
    append('Some moisture may affect the seal. Please make sure all parts are completely dry, then reinstall them firmly. '.repeat(5).trim(), { text: richReply, sources: true });
    return;
  }
  if (key.startsWith('markdown-')) {
    const lang = key.slice(9);
    append(lang === 'zh' ? '整理一下今天的照护记录' : 'Summarize today’s care log', { text: 'Care overview', markdown: lang, sources: true }); return;
  }
  if (key.startsWith('safety-')) {
    const variant = key.slice(7);
    const query = { notice: 'My milk output was lower than usual this morning. Is that normal?', restricted: 'I have a fever and my breast is red and painful. What should I do?', crisis: 'I need urgent support.' };
    append(query[variant], { safety: variant, sources: variant === 'notice' }); return;
  }
  const [kind, planMode] = key.split('-');
  if (plans[kind]) {
    append(plans[kind].prompt, { text: plans[kind].description, plan: kind });
    const plan = planState(kind);
    if (planMode === 'form' || planMode === 'review') {
      plan.status = 'form';
      if (planMode === 'form' && kind === 'lactation') plan.answers[0] = plans[kind].questions[0][1][1];
      if (planMode === 'review') plan.answers = plans[kind].questions.map(([, options]) => options[0]);
      state.sheet = { type: 'plan-' + planMode, kind, step: kind === 'sleep' ? -1 : 0 };
    }
    if (planMode === 'failed') plan.status = 'failed';
    if (planMode === 'progress') { plan.status = 'generating'; runPlan(kind); }
    if (planMode === 'schedule' || planMode === 'data') { markPlanReady(kind); state.sheet = { type: 'plan-' + planMode, kind }; }
    return;
  }
  if (key.startsWith('log') || key === 'calendar') {
    const current = rememberThread();
    const items = seedRecords(key === 'log-types' ? recordTypes.map(item => item.name) : undefined);
    if (key === 'log-missing') {
      state.logMode = true; state.pendingLog = ['Feeding']; append('Bonnie had a bottle.', { text: 'How much did Bonnie drink?', follow: ['120 mL'] }); return;
    }
    append('I just pumped 120 and 210 oz for each side, and fed Bonnie a bottle of 120 mL. Then she slept around 9:15 pm.', {
      text: 'Your pumping & feeding log has been saved. Feel free to check or adjust the details below. I’ve also recorded when Bonnie fell asleep. Please let me know once she wakes.',
      records: items.map(item => item.id),
    });
    current.title = 'Logging pumping, feeding';
    const feeding = items[1];
    if (key === 'log-deleted' || key === 'log-updated') { feeding.external = true; feeding.deleted = key === 'log-deleted'; if (!feeding.deleted) state.notice = 'The record has been updated.'; }
    if (key === 'log-delete') state.sheet = { type: 'delete-record', id: feeding.id };
    if (key === 'log-types') state.sheet = { type: 'record-types' };
    if (key === 'calendar') state.sheet = { type: 'calendar' };
    if (['log-edit','log-deleted','log-updated','log-timer'].includes(key)) state.sheet = { type: 'record', id: key === 'log-timer' ? items[2].id : feeding.id };
    return;
  }
  if (key.startsWith('attach') || key === 'image' || key === 'file') {
    if (key === 'attach') { state.sheet = { type: 'attachments' }; return; }
    if (key === 'attach-upload' || key === 'attach-failed' || key === 'attach-limit') {
      const count = key === 'attach-limit' ? 10 : 3;
      state.files = Array.from({ length: count }, (_, index) => exampleAttachment(index,
        index === 1 && key !== 'attach-limit' ? key === 'attach-upload' ? 'uploading' : 'failed' : 'ready', index % 2 ? 'file' : 'image'));
      if (key === 'attach-upload') watchUpload(state.files[1]);
      if (key === 'attach-limit') state.notice = 'You can add up to 10 attachments.';
      return;
    }
    state.multimodal = true;
    const items = Array.from({ length: 4 }, (_, index) => exampleAttachment(index, 'ready', key === 'file' ? 'file' : 'image'));
    const current = rememberThread();
    current.messages.push({ id: id(), role: 'user', text: 'How do I know if my baby is getting enough milk during breastfeeding? Some moisture may affect the seal....', files: items.slice(0, 3) },
      { id: id(), role: 'assistant', text: 'Bonnie has had a lovely amount of rest today. I will help you to generate the plan.', hero: key === 'file' ? undefined : items[3], files: key === 'file' ? [items[3]] : undefined });
    if (key === 'image' || key === 'file') state.preview = { list: items, index: 0 };
    return;
  }
  append(prompts[1], { text: richReply, sources: true });
  if (key === 'message-menu') state.sheet = { type: 'message-menu', id: thread().messages[0].id };
  if (key === 'feedback' || key === 'sources') state.sheet = { type: key, id: thread().messages.at(-1).id };
}
function route() {
  stopReading();
  ++attempt;
  ++viewVersion;
  clearTimeout(toastTimer);
  viewRecordIds = new Set();
  const hash = location.hash.slice(1);
  const demo = hash.startsWith('scene/');
  data = demo ? defaultData() : restore();
  state = freshState(demo);
  if (!demo) {
    for (const plan of Object.values(data.planStates)) if (plan.status === 'generating') plan.status = 'failed';
  }
  lastDialog = null;
  focusReturn = null;
  if (hash === 'scenarios') state.page = 'scenarios';
  if (demo) scenario(hash.slice(6));
  render({ top: true });
}
window.addEventListener('hashchange', event => {
  closeChatSkills?.({restoreFocus:false});
  if (location.hash === '#device') return;
  if (new URL(event.oldURL).hash === '#device' && location.hash.startsWith('#v1/')) return;
  route();
});
window.addEventListener('storage', event => {
  if (event.key !== storeKey || state.demo) return;
  const previous = data.records;
  const incoming = restore();
  for (const record of incoming.records) {
    const old = previous.find(item => item.id === record.id);
    if (old && (old.updated !== record.updated || old.deleted !== record.deleted)) {
      record.external = true;
      viewRecordIds.add(record.id);
    }
  }
  data.records = incoming.records;
  render();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.reading) { stopReading(); render(); }
});
setInterval(() => {
  const remaining = state.listeningUntil ? state.listeningUntil - Date.now() : null;
  if (state.voice === 'listening' && remaining !== null) {
    const countdown = app.querySelector('[data-countdown]');
    if (countdown) countdown.textContent = Math.max(0, Math.ceil(remaining / 1000)) + 's';
    if (remaining <= 0) voiceProgress('transcribing');
  }
  for (const counter of app.querySelectorAll('[data-started]')) counter.textContent = duration(Date.now() - Number(counter.dataset.started));
}, 1000);
route();

function careTimeKey(value) {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return value.trim().toLowerCase();
  const [,hours,minutes,period] = match;
  return (period ? +hours % 12 + (period.toUpperCase() === 'PM' ? 12 : 0) : +hours) * 60 + +minutes;
}
window.addEventListener('cozie:v1-legacy', event => {
  const { action, text: payload, records, batchId } = event.detail;
  state.demo = false;
  if (action === 'save-work-checklist') {
    const { items, checked } = event.detail;
    const plan = planState('lactation');
    const previous = plan.workChecklist;
    plan.workChecklist = items.map((label,index) => ({ label, checked:checked.includes(index) }));
    try {
      localStorage.setItem(storeKey,JSON.stringify(data));
      event.detail.saved = true;
    } catch { plan.workChecklist = previous; }
    return;
  }
  if (action === 'reset-walkthrough-batch') {
    data.records = data.records.filter(record => !record.walkthrough);
    save();
    return;
  }
  if (action === 'save-batch') {
    const { date } = event.detail;
    const original = data.records.slice();
    const saved = [];
    const skipped = [];
    for (const row of records) {
      const duplicate = data.records.find(record => !record.deleted && record.type === row.type &&
        (record.date || batchDate(record.updated)) === date && careTimeKey(record.at) === careTimeKey(row.at) &&
        (record.loggedBy || record.source || record.external || record.value === row.value));
      if (duplicate) {
        skipped.push({ type:row.type, at:row.at, by:duplicate.loggedBy || duplicate.source ||
          (duplicate.external ? 'another caregiver' : 'you') });
      } else {
        const record = makeRecord(row.type,row.value,row.at);
        Object.assign(record,{ date, batchId, attachmentSource:row.source, walkthrough:event.detail.walkthrough || undefined });
        saved.push({ type:row.type });
      }
    }
    try {
      localStorage.setItem(storeKey,JSON.stringify(data));
      event.detail.result = { saved, skipped };
    } catch { data.records = original; }
    return;
  }
  if (action === 'undo-batch') {
    const original = data.records;
    data.records = data.records.filter(record => record.batchId !== batchId);
    try {
      localStorage.setItem(storeKey,JSON.stringify(data));
      event.detail.undone = true;
    } catch { data.records = original; }
    return;
  }
  save();
  if (action === 'new') return newChat();
  if (action === 'calendar') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(payload)) {
      state.calendarDate = payload;
    }
    state.calendarReturn = event.detail.returnTo || '#v1/nudge';
    return showSheet('calendar');
  }
  if (action === 'work-checklist') {
    state.checklistReturn = event.detail.returnTo || '#v1/chat';
    return showSheet('plan-checklist',{ kind:'lactation' });
  }
  if (action === 'voice') return showSheet('voice');
  if (action === 'settings') return showSheet('settings');
  if (action === 'device') return openDevice();
  if (action === 'chat' && payload) return sendMessage(payload);
  render();
});

/* HTML generated from Figma design nodes. */
const figmaFrames = {
  "2293": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2293\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-2 · 引用数据的个性化回答\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/970ab8e92edb974d95d01b8f.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/56fcee9b1509d42eb4609e3f.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:2295\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2295;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2295;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2295;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2295;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[16px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:2296\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:2297\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:2298\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:2298;7:72\">Bonnie woke up 4 times last night. Is something wrong?</p></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[min-content]\" data-node-id=\"1:2300\">That sounds like a long night. Here’s what I can see:</p><div class=\"bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2301\" data-name=\"Card/Data used\"><div class=\"content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:2302\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:2303\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:2306\">Based on your data · last night</p></div><div class=\"[word-break:break-word] content-stretch flex gap-[10px] items-start leading-[1.4] not-italic overflow-clip relative shrink-0 text-[13px] w-full\" data-node-id=\"1:2307\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#5b4951] w-[92px]\" data-node-id=\"1:2308\">Care log</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#240f1b] w-[230px]\" data-node-id=\"1:2309\">4 wake-ups · 2 feeds (1:10, 4:30)</p></div><div class=\"[word-break:break-word] content-stretch flex gap-[10px] items-start leading-[1.4] not-italic overflow-clip relative shrink-0 text-[13px] w-full\" data-node-id=\"1:2310\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#5b4951] w-[92px]\" data-node-id=\"1:2311\">Baby Monitor</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#240f1b] w-[230px]\" data-node-id=\"1:2312\">Room 76°F, warmer than her usual 72°F</p></div><div class=\"[word-break:break-word] content-stretch flex gap-[10px] items-start leading-[1.4] not-italic overflow-clip relative shrink-0 text-[13px] w-full\" data-node-id=\"1:2313\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#5b4951] w-[92px]\" data-node-id=\"1:2314\">Apple Health</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#240f1b] w-[230px]\" data-node-id=\"1:2315\">Your sleep: 4h 50m</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:2316\">A warmer room is a common reason for restless sleep. I can’t tell the cause from data alone — if she has a fever or feeds less than usual, check with your pediatrician.</p><div class=\"content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:2317\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0\" data-node-id=\"1:32\" data-name=\"Chat/Source pill\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[12px] whitespace-nowrap\" data-node-id=\"1:33\">Sources ↗</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2319\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:2320\">Data used · 3</p></div></div></div><div class=\"absolute content-stretch flex gap-[8px] items-start left-[15px] overflow-clip top-[675px]\" data-node-id=\"1:2321\" data-name=\"Quick actions\"><div class=\"bg-white content-stretch flex gap-[6px] items-center pl-[14px] pr-[16px] py-[9px] relative rounded-[100px] shrink-0\" data-node-id=\"1:34\" data-name=\"Shell/Quick action\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:35\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:38\">Lactation Plan</p></div><div class=\"bg-white content-stretch flex gap-[6px] items-center pl-[14px] pr-[16px] py-[9px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2323\" data-name=\"Shell/Quick action\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"I1:2323;7:34\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"I1:2323;7:37\">Smart Log</p></div><div class=\"bg-white content-stretch flex gap-[6px] items-center pl-[14px] pr-[16px] py-[9px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2324\" data-name=\"Shell/Quick action\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"I1:2324;7:34\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"I1:2324;7:37\">BB Sleep Forecast</p></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:2326\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:2326;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:2326;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:2326;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:2326;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:2326;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:2326;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:2326;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:2326;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:2326;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:2326;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:2326;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:2326;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:2326;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:2326;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:2326;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:2326;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:2326;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:2326;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:2326;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:2326;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "2500": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2500\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-1 · Memory Tab · 妈妈（Clare）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/462671a3c3b5da57dc8e4d9b.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/999f0a27e43ecbebc2c21ee6.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] overflow-clip top-[53px] w-[402px]\" data-node-id=\"1:2502\" data-name=\"Nav\"><div class=\"absolute left-[20px] size-[24px] top-[14px]\" data-node-id=\"1:2503\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b0369d18b0b2ed0d65b57a67.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] left-[166px] not-italic text-[#240f1b] text-[17px] top-[14px] whitespace-nowrap\" data-node-id=\"1:2505\">Memory</p></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[103px] w-[370px]\" data-node-id=\"1:2506\" data-name=\"Content\"><div class=\"content-stretch flex gap-[8px] items-end pt-[4px] relative shrink-0 w-full\" data-node-id=\"1:2507\" data-name=\"Section header · Memory\"><div class=\"content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative\" data-node-id=\"1:2508\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[20px] whitespace-nowrap\" data-node-id=\"1:2509\">What Cozie remembers</p></div><div class=\"content-stretch flex flex-col gap-[4px] items-end relative shrink-0\" data-node-id=\"1:2510\" data-name=\"Frame\"><div class=\"h-[26px] relative shrink-0 w-[44px]\" data-node-id=\"1:2511\" data-name=\"Toggle\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/eeb29466c3d651e9d9b64a04.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:2513\">Use memory</p></div></div><div class=\"bg-[#efe9eb] content-stretch flex gap-[4px] h-[44px] items-start overflow-clip p-[4px] relative rounded-[100px] shrink-0 w-full\" data-node-id=\"1:2514\" data-name=\"Person switch · Clare / Bonnie\"><div class=\"bg-white content-stretch flex flex-[1_0_0] gap-[8px] h-[36px] items-center justify-center min-w-px overflow-clip relative rounded-[100px] shadow-[0px_2px_6px_0px_rgba(36,15,26,0.08)]\" data-node-id=\"1:2515\" data-name=\"Person/mom · Active\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:2516\" data-name=\"Avatar\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1e8c12b785498910cc215fb3.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2517\">Clare · Mom</p></div><div class=\"content-stretch flex flex-[1_0_0] gap-[8px] h-[36px] items-center justify-center min-w-px overflow-clip relative rounded-[100px]\" data-node-id=\"1:2518\" data-name=\"Person/baby\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:2519\" data-name=\"Avatar\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c30a5aa898f8dc55f5f28be0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2520\">Bonnie · Baby</p></div></div><div class=\"bg-white content-stretch flex flex-col gap-[10px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2521\" data-name=\"Card/Memory summary\"><div class=\"content-stretch flex gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2522\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:2523\">Summary</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:2524\" data-name=\"Spacer\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2525\">Updated today</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] w-full\" data-node-id=\"1:2526\">Clare is 6 weeks postpartum and a first-time mom. She’s going back to work on Monday and plans to keep pumping. Sleep has been short lately. She prefers short, direct answers.</p></div><div class=\"content-start flex flex-wrap gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2527\" data-name=\"Memory categories\"><div class=\"bg-[#770523] content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2528\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:2529\">All 7</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2530\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2531\">Recovery 2</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2532\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2533\">Feeding 2</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2534\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2535\">Work 2</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2536\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2537\">Preferences 1</p></div></div><div class=\"bg-white content-stretch flex flex-col items-start px-[16px] py-[6px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2538\" data-name=\"Card/Memory items\"><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2539\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2540\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2541\">Going back to work on Monday, Nov 24</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2542\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2543\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2544\">Work</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2545\">From chat · Nov 18</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2546\">···</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2547\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2548\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2549\">Plans to keep pumping at work</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2550\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2551\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2552\">Feeding</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2553\">From chat · Nov 18</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2554\">···</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2555\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2556\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2557\">Sleeping about 5 hours a night lately</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2558\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2559\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2560\">Recovery</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2561\">From Apple Health · this week</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2562\">···</p></div><div class=\"border-0 border-[#efeaec] border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2563\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2564\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2565\">Prefers short, direct answers</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2566\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2567\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2568\">Preferences</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2569\">From chat · Nov 10</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2570\">···</p></div><div class=\"content-stretch flex items-start pb-[6px] pt-[10px] relative shrink-0 w-full\" data-node-id=\"1:2571\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13.5px] whitespace-nowrap\" data-node-id=\"1:2572\">See all 7 about Clare ›</p></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "2587": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2587\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-0a · Onboarding ①：Cozie 介绍能做什么（对话内）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/0f3a66d089483f8114c7cd82.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/cc9dee66b38451aea9527b7b.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:2589\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2589;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2589;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2589;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2589;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:2590\" data-name=\"Content\"><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15.5px] w-[min-content]\" data-node-id=\"1:2592\">Hi Clare, I’m Cozie 👋 I can help with a few things. Pick one and I’ll set it up right here.</p><div class=\"bg-white content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2593\" data-name=\"Card/What I can do\"><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[12px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2594\" data-name=\"Frame\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[34px]\" data-node-id=\"1:2595\" data-name=\"Icon\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2596\">😴</p></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2597\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px]\" data-node-id=\"1:2598\">Understand your sleep &amp; recovery</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:2599\">Uses Apple Health</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:2600\">→</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[12px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2601\" data-name=\"Frame\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[34px]\" data-node-id=\"1:2602\" data-name=\"Icon\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2603\">🍼</p></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2604\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px]\" data-node-id=\"1:2605\">Read Bonnie’s checkup reports</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:2606\">Upload a PDF from her pediatrician</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:2607\">→</p></div><div class=\"content-stretch flex gap-[12px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2608\" data-name=\"Frame\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[34px]\" data-node-id=\"1:2609\" data-name=\"Icon\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2610\">📄</p></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2611\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px]\" data-node-id=\"1:2612\">Track Bonnie’s feeds &amp; sleep</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:2613\">From your Care log</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:2614\">→</p></div></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start justify-center px-[16px] py-[10px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2615\" data-name=\"Button\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[14px] whitespace-nowrap\" data-node-id=\"1:2616\">Just chat for now</p></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bottom-[-1px] content-stretch flex gap-[16px] items-end justify-center left-[-1px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:2623\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:2624\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:2625\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2625;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2625;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2626\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2626;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2626;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2627\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2627;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2627;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2630\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2630;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2630;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2633\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2633;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2633;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:2634\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:2635\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2635;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2635;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:2638\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:2638;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:2638;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div></div>",
  "2639": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2639\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-0b · Onboarding ②：弹出 Apple Health 授权卡\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9c22c950565b0e936d6c5703.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e61b74e85d8f848d36c15324.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:2641\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2641;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2641;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2641;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2641;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:2642\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end relative shrink-0 w-full\" data-node-id=\"1:2643\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[11px] relative rounded-[22px] shrink-0\" data-node-id=\"1:2644\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2645\">Understand my sleep &amp; recovery</p></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15.5px] w-[min-content]\" data-node-id=\"1:2647\">Got it. To do this I need to read a little from Apple Health:</p><div class=\"bg-white content-stretch flex flex-col items-start p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2648\" data-name=\"Card/Permission · Apple Health\"><div class=\"content-stretch flex gap-[10px] items-center pb-[6px] relative shrink-0 w-full\" data-node-id=\"1:2649\" data-name=\"Frame\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[34px]\" data-node-id=\"1:2650\" data-name=\"Icon\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2651\">❤️</p></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2652\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[16px]\" data-node-id=\"1:2653\">Apple Health</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:2654\">Read only · you choose what</p></div></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full\" data-node-id=\"1:2655\" data-name=\"Frame\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2656\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14.5px]\" data-node-id=\"1:2657\">Sleep</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[11.5px]\" data-node-id=\"1:2658\">How long and how well you sleep</p></div><div class=\"h-[24px] relative shrink-0 w-[40px]\" data-node-id=\"1:2659\" data-name=\"Toggle\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/5d6e355d32786f77202760b1.svg\"/></div></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full\" data-node-id=\"1:2661\" data-name=\"Frame\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2662\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14.5px]\" data-node-id=\"1:2663\">Heart rate</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[11.5px]\" data-node-id=\"1:2664\">Resting heart rate</p></div><div class=\"h-[24px] relative shrink-0 w-[40px]\" data-node-id=\"1:2665\" data-name=\"Toggle\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/5d6e355d32786f77202760b1.svg\"/></div></div><div class=\"content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full\" data-node-id=\"1:2667\" data-name=\"Frame\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2668\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14.5px]\" data-node-id=\"1:2669\">Weight</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[11.5px]\" data-node-id=\"1:2670\">Postpartum recovery</p></div><div class=\"h-[24px] relative shrink-0 w-[40px]\" data-node-id=\"1:2671\" data-name=\"Toggle\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/80a94b44bef1419571829b93.svg\"/></div></div><div class=\"content-stretch flex items-start pt-[8px] relative shrink-0 w-full\" data-node-id=\"1:2673\" data-name=\"Frame\"><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-px not-italic relative text-[#9f969b] text-[11.5px]\" data-node-id=\"1:2674\">🔒 Only used for your answers. Change anytime in Data &amp; memory.</p></div><div class=\"content-stretch flex gap-[8px] items-start pt-[10px] relative shrink-0 w-full\" data-node-id=\"1:2675\" data-name=\"Frame\"><div class=\"bg-[#770523] content-stretch flex flex-[1_0_0] items-start justify-center min-w-px px-[16px] py-[10px] relative rounded-[100px]\" data-node-id=\"1:2676\" data-name=\"Button\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap\" data-node-id=\"1:2677\">Allow</p></div><div class=\"bg-[#f0eeef] content-stretch flex items-start justify-center px-[16px] py-[10px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2678\" data-name=\"Button\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2679\">Not now</p></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "2686": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2686\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-0c · Onboarding ③：授权完成 → 第一条洞察 + 上传儿保 PDF\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/138c42ea7a3510be67edadc4.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/5dc07cb8aa3151c82392968a.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:2688\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2688;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2688;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:2688;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:2688;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:2689\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end relative shrink-0 w-full\" data-node-id=\"1:2690\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[11px] relative rounded-[22px] shrink-0\" data-node-id=\"1:2691\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2692\">Understand my sleep &amp; recovery</p></div></div><div class=\"[word-break:break-word] bg-[#f4faf8] content-stretch flex font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] gap-[8px] items-center leading-[1.4] not-italic px-[12px] py-[9px] relative rounded-[16px] shrink-0 text-[#2f7d72] w-full\" data-node-id=\"1:2693\" data-name=\"Permission · done\"><p class=\"relative shrink-0 text-[13px] whitespace-nowrap\" data-node-id=\"1:2694\">✓</p><p class=\"flex-[1_0_0] min-w-px relative text-[13px]\" data-node-id=\"1:2695\">Apple Health connected · Sleep, Heart rate</p><p class=\"relative shrink-0 text-[12.5px] whitespace-nowrap\" data-node-id=\"1:2696\">Edit</p></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15.5px] w-[min-content]\" data-node-id=\"1:2698\">You’ve averaged 5h 10m of sleep this week — that’s a lot to carry. Want me to keep an eye on Bonnie’s growth too? Upload her latest checkup and I’ll read it for you.</p><div class=\"bg-white content-stretch flex flex-col gap-[12px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2699\" data-name=\"Card/Upload · Checkup PDF\"><div class=\"content-stretch flex gap-[10px] items-center relative shrink-0 w-full\" data-node-id=\"1:2700\" data-name=\"Frame\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[34px]\" data-node-id=\"1:2701\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2702\">📄</p></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:2703\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[16px]\" data-node-id=\"1:2704\">Bonnie’s checkup report</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:2705\">PDF or photo from her pediatrician</p></div></div><div class=\"[word-break:break-word] bg-[rgba(255,241,243,0.5)] border-[#f2b8c3] border-[1.2px] border-dashed content-stretch flex flex-col gap-[4px] items-center leading-[1.4] py-[16px] relative rounded-[16px] shrink-0 w-full whitespace-nowrap\" data-node-id=\"1:2706\" data-name=\"Drop zone\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[20px]\" data-node-id=\"1:2707\">＋</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] not-italic relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:2708\">Upload her 6-week checkup</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] not-italic relative shrink-0 text-[#9f969b] text-[11.5px]\" data-node-id=\"1:2709\">PDF, JPG or PNG</p></div><div class=\"content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2710\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[12px] whitespace-nowrap\" data-node-id=\"1:2711\">I’ll read</p><div class=\"content-start flex flex-wrap gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2712\" data-name=\"Frame\"><div class=\"bg-[#ffe7ec] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2713\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:2714\">Weight</p></div><div class=\"bg-[#ffe7ec] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2715\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:2716\">Length</p></div><div class=\"bg-[#ffe7ec] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2717\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:2718\">Head size</p></div><div class=\"bg-[#ffe7ec] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2719\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:2720\">Vaccines</p></div></div></div><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0 w-full\" data-node-id=\"1:2721\" data-name=\"Frame\"><div class=\"bg-[#770523] content-stretch flex flex-[1_0_0] items-start justify-center min-w-px px-[16px] py-[10px] relative rounded-[100px]\" data-node-id=\"1:2722\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap\" data-node-id=\"1:2723\">Upload PDF</p></div><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[16px] py-[10px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2724\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2725\">Later</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] w-full\" data-node-id=\"1:2726\">🔒 Cozie reads it for you, it’s not a diagnosis.</p></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "2769": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2769\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"1-1 · Memory Tab · 宝宝（Bonnie）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/462671a3c3b5da57dc8e4d9b.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/999f0a27e43ecbebc2c21ee6.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] overflow-clip top-[53px] w-[402px]\" data-node-id=\"1:2771\" data-name=\"Nav\"><div class=\"absolute left-[20px] size-[24px] top-[14px]\" data-node-id=\"1:2772\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b0369d18b0b2ed0d65b57a67.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] left-[166px] not-italic text-[#240f1b] text-[17px] top-[14px] whitespace-nowrap\" data-node-id=\"1:2774\">Memory</p></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[103px] w-[370px]\" data-node-id=\"1:2775\" data-name=\"Content\"><div class=\"content-stretch flex gap-[8px] items-end pt-[4px] relative shrink-0 w-full\" data-node-id=\"1:2776\" data-name=\"Section header · Memory\"><div class=\"content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative\" data-node-id=\"1:2777\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[20px] whitespace-nowrap\" data-node-id=\"1:2778\">What Cozie remembers</p></div><div class=\"content-stretch flex flex-col gap-[4px] items-end relative shrink-0\" data-node-id=\"1:2779\" data-name=\"Frame\"><div class=\"h-[26px] relative shrink-0 w-[44px]\" data-node-id=\"1:2780\" data-name=\"Toggle\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/eeb29466c3d651e9d9b64a04.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:2782\">Use memory</p></div></div><div class=\"bg-[#efe9eb] content-stretch flex gap-[4px] h-[44px] items-start overflow-clip p-[4px] relative rounded-[100px] shrink-0 w-full\" data-node-id=\"1:2783\" data-name=\"Person switch · Clare / Bonnie\"><div class=\"content-stretch flex flex-[1_0_0] gap-[8px] h-[36px] items-center justify-center min-w-px overflow-clip relative rounded-[100px]\" data-node-id=\"1:2784\" data-name=\"Person/mom\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:2785\" data-name=\"Avatar\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1e8c12b785498910cc215fb3.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2786\">Clare · Mom</p></div><div class=\"bg-white content-stretch flex flex-[1_0_0] gap-[8px] h-[36px] items-center justify-center min-w-px overflow-clip relative rounded-[100px] shadow-[0px_2px_6px_0px_rgba(36,15,26,0.08)]\" data-node-id=\"1:2787\" data-name=\"Person/baby · Active\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:2788\" data-name=\"Avatar\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c30a5aa898f8dc55f5f28be0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:2789\">Bonnie · Baby</p></div></div><div class=\"bg-white content-stretch flex flex-col gap-[10px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2790\" data-name=\"Card/Memory summary\"><div class=\"content-stretch flex gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2791\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:2792\">Summary</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:2793\" data-name=\"Spacer\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2794\">Updated today</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] w-full\" data-node-id=\"1:2795\">Bonnie is 6 weeks old and in a growth spurt. She feeds about every 3 hours, sleeps best around 72°F, and just smiled back for the first time.</p></div><div class=\"content-start flex flex-wrap gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:2796\" data-name=\"Memory categories\"><div class=\"bg-[#770523] content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2797\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:2798\">All 5</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2799\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2800\">Sleep 2</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2801\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2802\">Feeding 1</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2803\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2804\">Growth 1</p></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2805\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:2806\">Milestones 1</p></div></div><div class=\"bg-white content-stretch flex flex-col items-start px-[16px] py-[6px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:2807\" data-name=\"Card/Memory items\"><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2808\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2809\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2810\">Sleeps better when the room is about 72°F</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2811\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2812\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2813\">Sleep</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2814\">From Baby Monitor · Nov 16</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2815\">···</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2816\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2817\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2818\">Longest stretch so far: 4h 10m</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2819\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2820\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2821\">Sleep</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2822\">From Care log · Nov 19</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2823\">···</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2824\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2825\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2826\">Feeds about every 3 hours</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2827\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2828\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2829\">Feeding</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2830\">From Care log · this week</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2831\">···</p></div><div class=\"border-0 border-[#efeaec] border-solid content-stretch flex gap-[10px] items-center py-[11px] relative shrink-0 w-full\" data-node-id=\"1:2832\" data-name=\"Memory item\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative\" data-node-id=\"1:2833\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[14.5px] w-[min-content]\" data-node-id=\"1:2834\">Smiled back at Clare for the first time</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:2835\" data-name=\"Frame\"><div class=\"bg-[#f0eeef] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[100px] shrink-0\" data-node-id=\"1:2836\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:2837\">Milestones</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:2838\">From your note · Nov 20</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:2839\">···</p></div><div class=\"content-stretch flex items-start pb-[6px] pt-[10px] relative shrink-0 w-full\" data-node-id=\"1:2840\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13.5px] whitespace-nowrap\" data-node-id=\"1:2841\">See all 5 about Bonnie ›</p></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "2856": "<div class=\"content-stretch flex gap-[16px] items-end justify-center pb-[25px] pt-[16px] px-[25px] relative size-full\" data-node-id=\"1:2856\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:2857\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:2858\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2858;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2858;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2859\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2859;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2859;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2860\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2860;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2860;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2863\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2863;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2863;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2866\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2866;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2866;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:2867\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:2868\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2868;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2868;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:2871\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:2871;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:2871;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div>",
  "2872": "<div class=\"content-stretch flex gap-[16px] items-end justify-center pb-[25px] pt-[16px] px-[25px] relative size-full\" data-node-id=\"1:2872\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:2873\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:2874\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2874;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2874;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2875\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2875;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2875;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2876\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2876;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2876;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2879\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2879;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2879;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2882\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2882;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2882;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:2883\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:2884\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2884;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2884;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:2887\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:2887;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:2887;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div>",
  "2964": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:2964\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"2-1 · 对话内专家图文卡（横滑）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/bb6428d396c91ac420496ac1.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c167dd312d066abbc64c00e1.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:13\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:14\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:15\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:17\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:18\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[107.5px] overflow-clip top-[13px]\" data-node-id=\"1:21\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[26px]\" data-node-id=\"1:22\" data-name=\"Ellipse\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/98cd60765ad51456bdabc722.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[17px] whitespace-nowrap\" data-node-id=\"1:23\">Clare and Bonnie</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] font-normal leading-[normal] relative shrink-0 text-[#9f969b] text-[10px] whitespace-nowrap\" data-node-id=\"1:24\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">⌃⌄</p></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:2967\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:2968\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:2969\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:2969;7:72\">Bonnie wants to feed almost every hour today. Is she getting enough milk?</p></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:2971\">That can feel worrying. Around 2–3 weeks this is often a growth spurt. Here’s how experts look at it:</p><div class=\"content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-[386px]\" data-node-id=\"1:2972\" data-name=\"Tip card carousel\"><div class=\"h-[259px] overflow-clip relative rounded-[16px] shrink-0 w-[160px]\" data-node-id=\"1:2973\" data-name=\"Tip art/1\"><div class=\"absolute bg-[#f3d3d8] h-[259.006px] left-0 overflow-clip rounded-[10.608px] top-0 w-[160px]\" data-node-id=\"1:2974\" data-name=\"Tip card/1\"><div class=\"[word-break:break-word] absolute font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] left-[12.38px] text-[#2a1a20] text-[15.912px] top-[17.68px] w-[135.249px]\" data-node-id=\"I1:2974;18:782\"><p class=\"leading-[1.08] mb-0\">Understanding</p><p class=\"leading-[1.08]\">Growth Spurts</p></div><div class=\"absolute h-[110.497px] left-[13.7px] top-[117.57px] w-[132.597px]\" data-node-id=\"I1:2974;18:783\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1be592ba7917fbc2d6b9d0d9.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[12.38px] not-italic opacity-80 text-[#4a3a40] text-[3.978px] top-[243.98px] w-[135.249px]\" data-node-id=\"I1:2974;18:792\">Source: NHS · Breastfeeding: the first few weeks</p></div><div class=\"absolute bg-[rgba(36,15,27,0.55)] content-stretch flex items-start left-[116px] overflow-clip px-[8px] py-[3px] rounded-[100px] top-[230px]\" data-node-id=\"1:2975\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap\" data-node-id=\"1:2976\">1 / 5</p></div></div><div class=\"h-[259px] overflow-clip relative rounded-[16px] shrink-0 w-[160px]\" data-node-id=\"1:2977\" data-name=\"Tip art/2\"><div class=\"absolute bg-[#cfdccb] h-[259.006px] left-0 overflow-clip rounded-[10.608px] top-0 w-[160px]\" data-node-id=\"1:2978\" data-name=\"Tip card/2\"><div class=\"[word-break:break-word] absolute font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] left-[12.38px] text-[#2a1a20] text-[15.912px] top-[17.68px] w-[135.249px]\" data-node-id=\"I1:2978;18:794\"><p class=\"leading-[1.08] mb-0\">Why Feeds</p><p class=\"leading-[1.08]\">Increase</p></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[12.38px] not-italic text-[#2a1a20] text-[6.63px] top-[60.99px] w-[135.249px]\" data-node-id=\"I1:2978;18:795\">Around 2–3 weeks, a short growth spurt may raise a baby’s need for milk. Nursing more often helps your supply catch up with demand.</p><div class=\"absolute h-[70.718px] left-[26.96px] top-[161.77px] w-[106.077px]\" data-node-id=\"I1:2978;18:796\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e7bf228bc87511c06649781c.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[12.38px] not-italic opacity-80 text-[#4a3a40] text-[3.978px] top-[243.98px] w-[135.249px]\" data-node-id=\"I1:2978;18:808\">Source: NHS · Breastfeeding: the first few weeks</p></div></div><div class=\"h-[259px] overflow-clip relative rounded-[16px] shrink-0 w-[160px]\" data-node-id=\"1:2979\" data-name=\"Tip art/3\"><div class=\"absolute bg-[#f0e2b6] h-[259.006px] left-0 overflow-clip rounded-[10.608px] top-0 w-[160px]\" data-node-id=\"1:2980\" data-name=\"Tip card/3\"><div class=\"[word-break:break-word] absolute font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] left-[12.38px] text-[#2a1a20] text-[15.912px] top-[17.68px] w-[135.249px]\" data-node-id=\"I1:2980;18:810\"><p class=\"leading-[1.08] mb-0\">What You</p><p class=\"leading-[1.08]\">May Notice</p></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[12.38px] not-italic text-[#2a1a20] text-[6.63px] top-[60.99px] w-[135.249px]\" data-node-id=\"I1:2980;18:811\">She may want to nurse much more often, sometimes in clusters, and seem fussier than usual. This change usually lasts a few days.</p><div class=\"absolute h-[70.718px] left-[26.96px] top-[161.77px] w-[106.077px]\" data-node-id=\"I1:2980;18:812\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9521d07510197bb988997e75.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[12.38px] not-italic opacity-80 text-[#4a3a40] text-[3.978px] top-[243.98px] w-[135.249px]\" data-node-id=\"I1:2980;18:817\">Source: NHS · Cluster feeding</p></div></div></div><div class=\"bg-[#f4faf8] content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[9px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:2981\" data-name=\"Matched with your data\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:2982\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dce58b25be574fd92be2dabd.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#2f7d72] text-[13px] w-[300px]\" data-node-id=\"1:2985\">Bonnie yesterday: 11 feeds, 7 wet diapers — both in the expected range.</p></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bottom-[2px] content-stretch flex gap-[16px] items-end justify-center left-[-1px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:2988\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:2989\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:2990\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:2990;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:2990;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2991\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2991;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2991;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2992\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2992;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2992;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2995\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2995;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2995;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:2998\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:2998;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:2998;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:2999\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:3000\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:3000;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:3000;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:3003\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:3003;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:3003;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div></div>",
  "3004": "<div class=\"bg-[#1b0c14] border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3004\" data-name=\"2-2 · 点开后全屏卡片浏览\"><div class=\"absolute h-[10px] left-[15px] top-[899px] w-[370px]\" data-node-id=\"1:3005\" data-name=\"Content\"></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:3006\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-white h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"I1:3006;7:65\" data-name=\"Rectangle\"></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[1.4] left-[51px] not-italic text-[17px] text-white top-[17px] whitespace-nowrap\" data-node-id=\"1:3007\">9:41</p><div class=\"absolute content-stretch flex gap-[4px] items-start left-[19px] overflow-clip top-[57px]\" data-node-id=\"1:3008\" data-name=\"Progress\"><div class=\"bg-[rgba(255,255,255,0.95)] h-[3px] relative rounded-[2px] shrink-0 w-[68.8px]\" data-node-id=\"1:3009\" data-name=\"Rectangle\"></div><div class=\"bg-[rgba(255,255,255,0.95)] h-[3px] relative rounded-[2px] shrink-0 w-[68.8px]\" data-node-id=\"1:3010\" data-name=\"Rectangle\"></div><div class=\"bg-[rgba(255,255,255,0.95)] h-[3px] relative rounded-[2px] shrink-0 w-[68.8px]\" data-node-id=\"1:3011\" data-name=\"Rectangle\"></div><div class=\"bg-[rgba(255,255,255,0.95)] h-[3px] relative rounded-[2px] shrink-0 w-[68.8px]\" data-node-id=\"1:3012\" data-name=\"Rectangle\"></div><div class=\"bg-[rgba(255,255,255,0.95)] h-[3px] relative rounded-[2px] shrink-0 w-[68.8px]\" data-node-id=\"1:3013\" data-name=\"Rectangle\"></div></div><div class=\"absolute content-stretch flex gap-[8px] h-[32px] items-center left-[19px] overflow-clip top-[71px] w-[362px]\" data-node-id=\"1:3014\" data-name=\"Viewer header\"><div class=\"relative shrink-0 size-[28px]\" data-node-id=\"1:3015\" data-name=\"Expert avatar (placeholder)\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/5502a801dd58d1daa7e867ef.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 text-white whitespace-nowrap\" data-node-id=\"1:3016\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[13px]\" data-node-id=\"1:3017\">Expert tips · Growth spurts</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] opacity-70 relative shrink-0 text-[11px]\" data-node-id=\"1:3018\">5 / 5 · reviewed Nov 2026</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3019\" data-name=\"Spacer\"></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:3020\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1fc20f440d489fba6b002fd8.svg\"/></div></div><div class=\"absolute h-[586px] left-[19px] overflow-clip rounded-[24px] top-[115px] w-[362px]\" data-node-id=\"1:3022\" data-name=\"Tip art/5\"><div class=\"absolute bg-[#ddd3ea] h-[586px] left-0 overflow-clip rounded-[24px] top-0 w-[362px]\" data-node-id=\"1:1035\" data-name=\"Tip card/5\"><div class=\"[word-break:break-word] absolute font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] left-[28px] text-[#2a1a20] text-[36px] top-[40px] w-[306px]\" data-node-id=\"1:1036\"><p class=\"leading-[1.08] mb-0\">Check the</p><p class=\"leading-[1.08]\">Bigger Picture</p></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.5] left-[66px] not-italic text-[#4a3a40] text-[11px] top-[138px] whitespace-nowrap\" data-node-id=\"1:1037\">WET DIAPERS</p><div class=\"absolute h-[100px] left-[46px] top-[168px] w-[110px]\" data-node-id=\"1:1038\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9969ad0be675c896c1f7bf89.svg\"/></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[101px] not-italic text-[#4a3a40] text-[13px] text-center top-[282px] w-[140px]\" data-node-id=\"1:1042\">At least six heavy, wet ones in 24 hours.</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.5] left-[240px] not-italic text-[#4a3a40] text-[11px] top-[138px] whitespace-nowrap\" data-node-id=\"1:1043\">WEIGHT</p><div class=\"absolute h-[100px] left-[206px] top-[168px] w-[110px]\" data-node-id=\"1:1044\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/71bbba14099b8377392caa16.svg\"/></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[261px] not-italic text-[#4a3a40] text-[13px] text-center top-[282px] w-[140px]\" data-node-id=\"1:1050\">Steady gain after the first two weeks.</p><div class=\"absolute bg-[rgba(74,58,64,0.25)] h-[190px] left-[181px] top-[138px] w-px\" data-node-id=\"1:1051\" data-name=\"Rectangle\"></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[28px] not-italic text-[#2a1a20] text-[15px] top-[398px] w-[306px]\" data-node-id=\"1:1052\">Together, these signs tell you more about milk intake than feeding frequency alone.</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] left-[28px] not-italic opacity-80 text-[#4a3a40] text-[9px] top-[552px] w-[306px]\" data-node-id=\"1:1053\">Source: NHS · Is my baby getting enough milk?</p></div></div><div class=\"absolute content-stretch flex flex-col gap-[6px] items-start left-[19px] overflow-clip top-[715px] w-[362px]\" data-node-id=\"1:3024\" data-name=\"Source strip\"><div class=\"content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:3025\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:3026\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d3f3f1b48149ba956005604e.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:3029\">Reviewed by IBCLC Experts </p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic opacity-70 relative shrink-0 text-[12px] text-white w-[362px]\" data-node-id=\"1:3030\">Source · NHS, “Is my baby getting enough milk?” ↗</p></div><div class=\"absolute content-stretch flex items-start left-[19px] overflow-clip top-[787px]\" data-node-id=\"1:3031\" data-name=\"Viewer actions\"><div class=\"border border-solid border-white content-stretch flex items-center overflow-clip px-[18px] py-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3032\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap\" data-node-id=\"1:3033\">Save</p></div></div></div>",
  "3034": "<div class=\"[word-break:break-word] bg-[#f9f7f5] content-stretch flex flex-col gap-[14px] items-start leading-[1.4] overflow-clip p-[28px] relative rounded-[32px] size-full\" data-node-id=\"1:3034\" data-name=\"2-4 · 专家图文卡规范\"><p class=\"font-[&#x27;Noto_Sans_SC:Bold&#x27;] font-bold relative shrink-0 text-[#240f1b] text-[20px] whitespace-nowrap\" data-node-id=\"1:3035\">2-4 专家图文卡 · 组件规范</p><div class=\"bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3036\" data-name=\"Frame\"><p class=\"font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3037\">卡组顺序（专家咨询思维）</p><p class=\"font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal relative shrink-0 text-[#5b4951] text-[14px] w-[318px]\" data-node-id=\"1:3038\">判断（这是什么）→ 解释（为什么）→ 观察（你可能会看到）→ 做法（怎么做）→ 何时求助。一组 3–6 张。</p></div><div class=\"bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3039\" data-name=\"Frame\"><p class=\"font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3040\">单卡结构</p><p class=\"font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal relative shrink-0 text-[#5b4951] text-[14px] w-[318px]\" data-node-id=\"1:3041\">衬线标题 + 插画/数据图 + ≤45 词正文 + 底部 Source 行；沿用组件梳理页插画卡的视觉与配色。</p></div><div class=\"bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3042\" data-name=\"Frame\"><p class=\"font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3043\">溯源字段</p><p class=\"font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal relative shrink-0 text-[#5b4951] text-[14px] w-[318px]\" data-node-id=\"1:3044\">每张卡的原始来源链接；缺任一字段不允许下发。</p></div><div class=\"bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3045\" data-name=\"Frame\"><p class=\"font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3046\">与对话的关系</p><p class=\"font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal relative shrink-0 text-[#5b4951] text-[14px] w-[318px]\" data-node-id=\"1:3047\">AI 正文只说一两句共情 + 结论，内容放卡里；卡组下方固定「Reviewed by」溯源条 + 一行「结合你的数据」。</p></div><div class=\"bg-white content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[14px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3048\" data-name=\"Frame\"><p class=\"font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3049\">尺寸</p><p class=\"font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal relative shrink-0 text-[#5b4951] text-[14px] w-[318px]\" data-node-id=\"1:3050\">对话内 160×259（横滑，露出下一张）；全屏 362×586；溯源列表缩略 30×48。</p></div></div>",
  "3368": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3368\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"5-2 · 追问选择卡（单选）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/745c6813e0a8cb3a3da611c8.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/188d35b7c4e0e608b30b113a.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3370\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3370;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3370;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3370;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3370;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[14px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:3371\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3372\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:3373\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:3373;7:72\">Make my workday pumping schedule</p></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:3375\">Happy to. Two quick questions so it fits your day:</p><div class=\"bg-white content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3376\" data-name=\"Card/Follow-up choice\"><div class=\"content-stretch flex items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3377\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:3378\">1 of 2</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3379\" data-name=\"Spacer\"></div><div class=\"content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0\" data-node-id=\"1:3380\" data-name=\"Frame\"><div class=\"bg-[#770523] h-[4px] relative rounded-[2px] shrink-0 w-[28px]\" data-node-id=\"1:3381\" data-name=\"Rectangle\"></div><div class=\"bg-[#efeaec] h-[4px] relative rounded-[2px] shrink-0 w-[28px]\" data-node-id=\"1:3382\" data-name=\"Rectangle\"></div></div></div><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Medium&#x27;] font-medium leading-[1.4] relative shrink-0 text-[#240f1b] text-[18px] w-full\" data-node-id=\"1:3383\">When do you go back to work?</p><div class=\"bg-[#fff1f3] border border-[#f2b8c3] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3384\" data-name=\"Option/Selected\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3385\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a30f1aaed9e55fe81aec117e.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[15px] whitespace-nowrap\" data-node-id=\"1:3388\">Within 2 weeks</p></div><div class=\"bg-[#f9f7f5] content-stretch flex gap-[10px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3389\" data-name=\"Option\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3390\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/727d24fe3cad2eb899ee8b22.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[15px] whitespace-nowrap\" data-node-id=\"1:3392\">In about a month</p></div><div class=\"bg-[#f9f7f5] content-stretch flex gap-[10px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:3393\" data-name=\"Option\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3394\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/727d24fe3cad2eb899ee8b22.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[15px] whitespace-nowrap\" data-node-id=\"1:3396\">I’m already back</p></div><div class=\"content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3397\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[15px] whitespace-nowrap\" data-node-id=\"1:3398\">Skip</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3399\" data-name=\"Spacer\"></div><div class=\"bg-[#770523] content-stretch flex items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3400\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap\" data-node-id=\"1:3401\">Next</p></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:3403\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:3403;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:3403;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:3403;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:3403;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:3403;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:3403;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:3403;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:3403;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:3403;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:3403;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3403;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3403;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3403;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3403;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:3403;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3403;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:3403;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:3403;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3403;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:3403;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "3418": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3418\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"5-3 · 建议问题卡（回答后引导下一步）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/0416301e12390e6a53ddc046.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f8e1d1e9a26fc720e011bb2f.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3420\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3420;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3420;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3420;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3420;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[14px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:3421\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3422\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:3423\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:3423;7:72\">Is 26 oz a day enough for Bonnie?</p></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:3425\">Yes — at 6 weeks most babies take about 24–30 oz a day, so you’re right on track.</p><div class=\"bg-white content-stretch flex flex-col items-start pb-[6px] pt-[14px] px-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3426\" data-name=\"Card/Suggested questions\"><div class=\"[word-break:break-word] content-stretch flex font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] gap-[6px] items-center leading-[1.4] pb-[6px] relative shrink-0 text-[13px] w-full whitespace-nowrap\" data-node-id=\"1:3427\" data-name=\"Frame\"><p class=\"font-medium relative shrink-0 text-[#b4486a]\" data-node-id=\"1:3428\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✦</p><p class=\"not-italic relative shrink-0 text-[#770523]\" data-node-id=\"1:3429\">You might also ask</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:3430\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:3431\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:3432\">🍼</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:3433\">How do I keep supply up at work?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3434\">→</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:3435\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:3436\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:3437\">🌙</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:3438\">Should I pump at night too?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3439\">→</p></div><div class=\"content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:3440\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:3441\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:3442\">❄️</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:3443\">How much milk to stash before Monday?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:3444\">→</p></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:3446\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:3446;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:3446;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:3446;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:3446;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:3446;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:3446;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:3446;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:3446;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:3446;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:3446;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3446;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3446;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3446;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3446;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:3446;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3446;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:3446;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:3446;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3446;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:3446;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "3466": "<div class=\"bg-[#f9f7f5] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[32px] size-full\" data-node-id=\"1:3466\" data-name=\"5-4 · 组件变体与覆盖\"><p class=\"[word-break:break-word] font-[&#x27;Noto_Sans_SC:Bold&#x27;] font-bold leading-[1.4] relative shrink-0 text-[#240f1b] text-[20px] whitespace-nowrap\" data-node-id=\"1:3467\">5-4 变体 &amp; 已提交态</p><p class=\"[word-break:break-word] font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium leading-[1.4] min-w-full relative shrink-0 text-[#5b4951] text-[14px] w-[min-content]\" data-node-id=\"1:3468\">多选（chips）</p><div class=\"bg-white content-stretch flex flex-col gap-[10px] h-[143px] items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3469\" data-name=\"Card/Follow-up multi\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Medium&#x27;] font-medium leading-[1.4] relative shrink-0 text-[#240f1b] text-[17px] w-full\" data-node-id=\"1:3470\">Where will you pump?</p><div class=\"content-start flex flex-wrap gap-[8px] items-start overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3471\" data-name=\"Frame\"><div class=\"bg-[#ffdde1] border border-[#f2b8c3] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3472\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[14px] whitespace-nowrap\" data-node-id=\"1:3473\">✓ Private room</p></div><div class=\"bg-[#f9f7f5] content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3474\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:3475\">My desk</p></div><div class=\"bg-[#ffdde1] border border-[#f2b8c3] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3476\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[14px] whitespace-nowrap\" data-node-id=\"1:3477\">✓ Car</p></div><div class=\"bg-[#f9f7f5] content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3478\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:3479\">Not sure</p></div></div><div class=\"content-stretch flex items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3480\" data-name=\"Frame\"><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3481\" data-name=\"Spacer\"></div></div></div><p class=\"[word-break:break-word] font-[&#x27;Noto_Sans_SC:Medium&#x27;] font-medium leading-[1.4] min-w-full relative shrink-0 text-[#5b4951] text-[14px] w-[min-content]\" data-node-id=\"1:3482\">已提交态（原卡收起成一行，可修改）</p><div class=\"bg-white content-stretch flex gap-[8px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[20px] shrink-0 w-full\" data-node-id=\"1:3483\" data-name=\"Card/Follow-up answered\"><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3484\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3485\">Back to work</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:3486\">Within 2 weeks · Private room, Car</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3487\" data-name=\"Spacer\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:3488\">Edit</p></div></div>",
  "3508": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3508\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"5-1a · 切片引用卡（随口一问）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/58a7cedeb16708d01ff0055a.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f2efb96ea58b7fd23803ec47.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3510\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3510;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3510;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3510;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3510;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] h-[421px] items-start left-[16px] overflow-clip top-[126px] w-[364px]\" data-node-id=\"1:3511\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3512\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:3513\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:3513;7:72\">How long can pumped milk stay out at room temperature?</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.45] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:3514\">Up to 4 hours, as long as the room is 77°F (25°C) or cooler. Here’s the exact part from the guide:</p><div class=\"bg-[#f0e2b6] content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[16px] pt-[20px] px-[20px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3515\" data-name=\"Card/Article slice · editorial\"><div class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] relative shrink-0 text-[#2a1a20] text-[24px] w-full\" data-node-id=\"1:3516\"><p class=\"leading-[1.12] mb-0\">Storing Breast</p><p class=\"leading-[1.12]\">Milk Safely</p></div><div class=\"content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3517\" data-name=\"Frame\"><div class=\"bg-[rgba(42,26,32,0.35)] relative self-stretch shrink-0 w-[2px]\" data-node-id=\"1:3518\" data-name=\"Rectangle\"></div><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.12] relative shrink-0 text-[#2a1a20] text-[18px] w-[300px]\" data-node-id=\"1:3519\">“Freshly pumped milk can stay at room temperature (77°F or cooler) for up to 4 hours.”</p></div><div class=\"bg-[rgba(42,26,32,0.15)] h-px relative shrink-0 w-full\" data-node-id=\"1:3520\" data-name=\"Rectangle\"></div><div class=\"content-stretch flex items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3521\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] not-italic opacity-85 relative shrink-0 text-[#4a3a40] text-[10px] whitespace-nowrap\" data-node-id=\"1:3522\">Source: Momcozy Experts · IBCLC reviewed</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3523\" data-name=\"Frame\"></div></div></div><div class=\"h-[37px] relative shrink-0 w-[171px]\" data-node-id=\"1:3524\" data-name=\"Frame\"></div><p class=\"[word-break:break-word] absolute font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] h-[66px] leading-[var(--typography-bodyl-regular-height,22px)] left-[5px] text-[color:var(--colors-text-color-text-primary,#240f1b)] text-[length:var(--typography-bodyl-regular-size,16px)] top-[348px] tracking-[0.32px] w-[359px]\" data-node-id=\"1:3525\">Milk intake can vary across the day. A single low session is usually more useful when compared with recent logs, baby cues, and comfort.</p></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bottom-[6px] content-stretch flex gap-[16px] items-end justify-center left-[-2px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:3528\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:3529\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:3530\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:3530;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:3530;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3531\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3531;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3531;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3532\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3532;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3532;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3535\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3535;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3535;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3538\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3538;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3538;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:3539\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:3540\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:3540;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:3540;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:3543\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:3543;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:3543;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div><div class=\"absolute content-stretch flex flex-col items-start left-[23px] top-[564px] w-[370px]\" data-node-id=\"1:1116\" data-name=\"Message action\"><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"1:1117\" data-name=\"Message action bar\"><div class=\"content-stretch flex gap-[16px] items-center relative shrink-0\" data-node-id=\"1:1118\" data-name=\"Icon Row\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1119\" data-name=\"copy\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f3e88344a55982e852035c79.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1120\" data-name=\"thumbs-up\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/abe5387bf2c6ae8476d8e606.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1127\" data-name=\"thumbs-down\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f66fd4f765c939a7ee2367eb.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1128\" data-name=\"volume-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ef800646fd3931d0a3ca87ab.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1132\" data-name=\"Refresh Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f3dd8396b9d5b0f41a94c5de.svg\"/></div></div><div class=\"bg-[var(--colors-grays-100,#f0eeef)] content-stretch flex h-[28px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:1133\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#9f969b)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:1134\"><span class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Sources </span><span class=\"leading-[var(--typography-bodym-regular-height,18px)]\">↗</span></p></div></div><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"1:1135\" data-name=\"Disclaimer\"><div class=\"relative shrink-0 size-[32px]\" data-node-id=\"1:1137\"><div class=\"absolute h-[28px] left-[2.2px] top-[2px] w-[27.605px]\" data-node-id=\"1:1138\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/77417ddc54d7da997253789c.svg\"/></div></div><div class=\"[word-break:break-word] font-[family-name:var(--typography-bodys-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#9f969b)] text-[length:var(--typography-bodys-regular-size,12px)] text-right tracking-[0.24px] whitespace-nowrap\" data-node-id=\"1:1150\"><p class=\"leading-[var(--typography-bodys-regular-height,18px)] mb-0 whitespace-pre\">For information purpose only. </p><p class=\"leading-[var(--typography-bodys-regular-height,18px)] whitespace-pre\">Not medical advice.</p></div></div></div></div>",
  "3545": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3545\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"5-1b · 要点卡（想了解一个主题）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/370661c05e6ef8ad5b370af8.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8f2d6af2960622065bfa4247.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3547\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3547;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3547;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3547;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3547;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip top-[119px] w-[370px]\" data-node-id=\"1:3548\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3549\" data-name=\"User row\"><div class=\"bg-white content-stretch flex items-start px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:3550\" data-name=\"Chat/User bubble\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-[280px]\" data-node-id=\"I1:3550;7:72\">I go back to work next Monday. What should I know about pumping?</p></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.45] not-italic relative shrink-0 text-[#240f1b] text-[15px] w-full\" data-node-id=\"1:3551\">Here’s the short version of our lactation consultant’s guide:</p><div class=\"bg-[#d9cfe6] content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[16px] pt-[20px] px-[20px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3552\" data-name=\"Card/Key points · editorial\"><div class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] relative shrink-0 text-[#2a1a20] text-[24px] w-full\" data-node-id=\"1:3553\"><p class=\"leading-[1.12] mb-0\">Pumping at Work:</p><p class=\"leading-[1.12]\">Your First Week</p></div><div class=\"content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3554\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.12] relative shrink-0 text-[#6e3a55] text-[22px] w-[14px]\" data-node-id=\"1:3555\">1</p><div class=\"content-stretch flex flex-col items-start overflow-clip relative shrink-0\" data-node-id=\"1:3556\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] not-italic relative shrink-0 text-[#2a1a20] text-[14px] w-[290px]\" data-node-id=\"1:3557\">Pump about every 3 hours you’re away — roughly when she’d feed.</p></div></div><div class=\"content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3558\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.12] relative shrink-0 text-[#6e3a55] text-[22px] w-[14px]\" data-node-id=\"1:3559\">2</p><div class=\"content-stretch flex flex-col items-start overflow-clip relative shrink-0\" data-node-id=\"1:3560\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] not-italic relative shrink-0 text-[#2a1a20] text-[14px] w-[290px]\" data-node-id=\"1:3561\">Do a trial run at home this week to find your rhythm.</p></div></div><div class=\"content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3562\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.12] relative shrink-0 text-[#6e3a55] text-[22px] w-[14px]\" data-node-id=\"1:3563\">3</p><div class=\"content-stretch flex flex-col items-start overflow-clip relative shrink-0\" data-node-id=\"1:3564\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] not-italic relative shrink-0 text-[#2a1a20] text-[14px] w-[290px]\" data-node-id=\"1:3565\">Keep spare parts and a cooler bag at work.</p></div></div><div class=\"bg-[rgba(42,26,32,0.15)] h-px relative shrink-0 w-full\" data-node-id=\"1:3566\" data-name=\"Rectangle\"></div><div class=\"content-stretch flex items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3567\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.5] not-italic opacity-85 relative shrink-0 text-[#4a3a40] text-[10px] whitespace-nowrap\" data-node-id=\"1:3568\">Source: Momcozy Experts · IBCLC reviewed</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3569\" data-name=\"Frame\"></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bottom-[2px] content-stretch flex gap-[16px] items-end justify-center left-[-2px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:3572\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:3573\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:3574\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:3574;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:3574;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3575\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3575;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3575;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3576\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3576;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3576;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3579\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3579;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3579;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:3582\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:3582;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:3582;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:3583\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:3584\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:3584;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:3584;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:3587\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:3587;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:3587;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div><p class=\"[word-break:break-word] absolute font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] h-[66px] leading-[var(--typography-bodyl-regular-height,22px)] left-[29px] text-[color:var(--colors-text-color-text-primary,#240f1b)] text-[length:var(--typography-bodyl-regular-size,16px)] top-[543px] tracking-[0.32px] w-[359px]\" data-node-id=\"1:3588\">Milk intake can vary across the day. A single low session is usually more useful when compared with recent logs, baby cues, and comfort.</p><div class=\"absolute content-stretch flex flex-col items-start left-[25px] top-[622px] w-[370px]\" data-node-id=\"1:1116\" data-name=\"Message action\"><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"1:1117\" data-name=\"Message action bar\"><div class=\"content-stretch flex gap-[16px] items-center relative shrink-0\" data-node-id=\"1:1118\" data-name=\"Icon Row\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1119\" data-name=\"copy\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f3e88344a55982e852035c79.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1120\" data-name=\"thumbs-up\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/abe5387bf2c6ae8476d8e606.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1127\" data-name=\"thumbs-down\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f66fd4f765c939a7ee2367eb.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1128\" data-name=\"volume-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ef800646fd3931d0a3ca87ab.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:1132\" data-name=\"Refresh Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f3dd8396b9d5b0f41a94c5de.svg\"/></div></div><div class=\"bg-[var(--colors-grays-100,#f0eeef)] content-stretch flex h-[28px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:1133\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#9f969b)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:1134\"><span class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Sources </span><span class=\"leading-[var(--typography-bodym-regular-height,18px)]\">↗</span></p></div></div><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"1:1135\" data-name=\"Disclaimer\"><div class=\"relative shrink-0 size-[32px]\" data-node-id=\"1:1137\"><div class=\"absolute h-[28px] left-[2.2px] top-[2px] w-[27.605px]\" data-node-id=\"1:1138\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/77417ddc54d7da997253789c.svg\"/></div></div><div class=\"[word-break:break-word] font-[family-name:var(--typography-bodys-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#9f969b)] text-[length:var(--typography-bodys-regular-size,12px)] text-right tracking-[0.24px] whitespace-nowrap\" data-node-id=\"1:1150\"><p class=\"leading-[var(--typography-bodys-regular-height,18px)] mb-0 whitespace-pre\">For information purpose only. </p><p class=\"leading-[var(--typography-bodys-regular-height,18px)] whitespace-pre\">Not medical advice.</p></div></div></div></div>",
  "3715": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3715\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"4-1 · 多张图片 + 文件一起发送\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/0416301e12390e6a53ddc046.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/00eefda54df6047eabe37a09.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3717\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3717;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3717;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3717;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3717;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[14px] items-start left-[15px] overflow-clip top-[123px] w-[370px]\" data-node-id=\"1:3718\" data-name=\"Content\"><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:3720\">You can send photos of paper logs, screenshots or a daycare sheet. I’ll read them all at once and show you what I found before saving anything.</p></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:3721\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:3721;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:3721;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:3721;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:3721;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:3721;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:3721;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:3721;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:3721;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:3721;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:3721;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3721;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3721;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3721;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3721;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:3721;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3721;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:3721;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:3721;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3721;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:3721;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bg-white content-stretch flex flex-col gap-[10px] items-start left-[15px] overflow-clip p-[12px] rounded-[28px] shadow-[0px_6px_18px_0px_rgba(36,15,26,0.08)] top-[583px] w-[370px]\" data-node-id=\"1:3723\" data-name=\"Composer/With attachments\"><div class=\"content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3724\" data-name=\"Attachments\"><div class=\"content-stretch flex items-start overflow-clip relative shrink-0\" data-node-id=\"1:3725\" data-name=\"Frame\"><div class=\"bg-gradient-to-r from-[#f3d9c7] overflow-clip relative rounded-[14px] shrink-0 size-[64px] to-[#e9c2a8]\" data-node-id=\"1:3726\" data-name=\"Thumb/Photo 1\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[19.2px] w-[38.4px]\" data-node-id=\"1:3727\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[29.44px] w-[38.4px]\" data-node-id=\"1:3728\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[39.68px] w-[38.4px]\" data-node-id=\"1:3729\" data-name=\"Rectangle\"></div><div class=\"absolute left-[44px] size-[16px] top-[4px]\" data-node-id=\"1:3730\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/28260bc82b980c3697526d5f.svg\"/></div></div></div><div class=\"content-stretch flex items-start overflow-clip relative shrink-0\" data-node-id=\"1:3733\" data-name=\"Frame\"><div class=\"bg-gradient-to-r from-[#dce7f2] overflow-clip relative rounded-[14px] shrink-0 size-[64px] to-[#bfd2e6]\" data-node-id=\"1:3734\" data-name=\"Thumb/Photo 2\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[19.2px] w-[38.4px]\" data-node-id=\"1:3735\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[29.44px] w-[38.4px]\" data-node-id=\"1:3736\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[39.68px] w-[38.4px]\" data-node-id=\"1:3737\" data-name=\"Rectangle\"></div><div class=\"absolute left-[44px] size-[16px] top-[4px]\" data-node-id=\"1:3738\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/28260bc82b980c3697526d5f.svg\"/></div></div></div><div class=\"content-stretch flex items-start overflow-clip relative shrink-0\" data-node-id=\"1:3741\" data-name=\"Frame\"><div class=\"bg-gradient-to-r from-[#f6e7c9] overflow-clip relative rounded-[14px] shrink-0 size-[64px] to-[#e8cf9c]\" data-node-id=\"1:3742\" data-name=\"Thumb/Photo 3\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[19.2px] w-[38.4px]\" data-node-id=\"1:3743\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[29.44px] w-[38.4px]\" data-node-id=\"1:3744\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[12.8px] top-[39.68px] w-[38.4px]\" data-node-id=\"1:3745\" data-name=\"Rectangle\"></div><div class=\"absolute left-[44px] size-[16px] top-[4px]\" data-node-id=\"1:3746\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/28260bc82b980c3697526d5f.svg\"/></div></div></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[10px] py-[8px] relative rounded-[14px] shrink-0\" data-node-id=\"1:3749\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[26px]\" data-node-id=\"1:3750\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2b4f8092068f8d7158ab6ef2.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3754\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[13px]\" data-node-id=\"1:3755\">Daycare_1120</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[11px]\" data-node-id=\"1:3756\">PDF · 2 pages</p></div></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] w-full\" data-node-id=\"1:3757\">Log these for today — grandma’s notebook and the daycare sheet</p><div class=\"content-stretch flex items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3758\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:3759\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[12px] whitespace-pre\" data-node-id=\"1:3761\">  4 files · up to 10</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3762\" data-name=\"Spacer\"></div><div class=\"relative shrink-0 size-[36px]\" data-node-id=\"1:3763\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c1699676719c83c3b4614334.svg\"/></div></div></div></div>",
  "3766": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:3766\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"4-2 · 批量识别确认卡\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d1db7fea9edf692ee6cf9592.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/12ad22d866291a41e7d7c22a.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:3768\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3768;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3768;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:3768;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:3768;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[10px] items-start left-[15px] overflow-clip top-[115px] w-[370px]\" data-node-id=\"1:3769\" data-name=\"Content\"><div class=\"content-stretch flex gap-[6px] items-start justify-end overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3770\" data-name=\"User attachments\"><div class=\"bg-gradient-to-r from-[#f3d9c7] overflow-clip relative rounded-[10px] shrink-0 size-[44px] to-[#e9c2a8]\" data-node-id=\"1:3771\" data-name=\"Thumb/Photo 1\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[13.2px] w-[26.4px]\" data-node-id=\"1:3772\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[20.24px] w-[26.4px]\" data-node-id=\"1:3773\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[27.28px] w-[26.4px]\" data-node-id=\"1:3774\" data-name=\"Rectangle\"></div></div><div class=\"bg-gradient-to-r from-[#dce7f2] overflow-clip relative rounded-[10px] shrink-0 size-[44px] to-[#bfd2e6]\" data-node-id=\"1:3775\" data-name=\"Thumb/Photo 2\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[13.2px] w-[26.4px]\" data-node-id=\"1:3776\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[20.24px] w-[26.4px]\" data-node-id=\"1:3777\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[27.28px] w-[26.4px]\" data-node-id=\"1:3778\" data-name=\"Rectangle\"></div></div><div class=\"bg-gradient-to-r from-[#f6e7c9] overflow-clip relative rounded-[10px] shrink-0 size-[44px] to-[#e8cf9c]\" data-node-id=\"1:3779\" data-name=\"Thumb/Photo 3\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[13.2px] w-[26.4px]\" data-node-id=\"1:3780\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[20.24px] w-[26.4px]\" data-node-id=\"1:3781\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[27.28px] w-[26.4px]\" data-node-id=\"1:3782\" data-name=\"Rectangle\"></div></div><div class=\"bg-white border border-[#efeaec] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[10px] py-[8px] relative rounded-[14px] shrink-0\" data-node-id=\"1:3783\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[26px]\" data-node-id=\"1:3784\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2b4f8092068f8d7158ab6ef2.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3788\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[13px]\" data-node-id=\"1:3789\">Daycare_1120</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[11px]\" data-node-id=\"1:3790\">PDF</p></div></div></div><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:27\" data-name=\"Chat/AI mark\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:28\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e51979c0354a1747cd6bc1a0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:31\">Cozie</p></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:3792\">I found 5 records in 4 files. One needs a quick check:</p><div class=\"bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3793\" data-name=\"Card/Batch review\"><div class=\"content-stretch flex items-center overflow-clip pb-[10px] pt-[14px] px-[16px] relative shrink-0 w-full\" data-node-id=\"1:3794\" data-name=\"Frame\"><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3795\" data-name=\"Frame\"><p class=\"font-[&#x27;Source_Serif_4:Medium&#x27;] font-medium relative shrink-0 text-[#240f1b] text-[16px]\" data-node-id=\"1:3796\">Review 5 records</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] not-italic relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3797\">Thu, Nov 20 · from 3 photos, 1 PDF</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3798\" data-name=\"Spacer\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:3799\">Select all</p></div><div class=\"content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[5px] relative shrink-0 w-full\" data-node-id=\"1:3800\" data-name=\"Row/Bottle\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3801\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/4d21a06772c2a5171bf23cdf.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3804\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:3805\">Bottle · 3 oz</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3806\">6:10 AM</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3807\" data-name=\"Spacer\"></div><div class=\"bg-[#f0eeef] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3808\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:3809\">Photo 1</p></div></div><div class=\"content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[5px] relative shrink-0 w-full\" data-node-id=\"1:3810\" data-name=\"Row/Nap\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3811\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/4d21a06772c2a5171bf23cdf.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3814\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:3815\">Nap · 1h 15m</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3816\">9:05 – 10:20 AM</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3817\" data-name=\"Spacer\"></div><div class=\"bg-[#f0eeef] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3818\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:3819\">Photo 2</p></div></div><div class=\"bg-[#fdf0f2] content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[16px] py-[8px] relative shrink-0 w-full\" data-node-id=\"1:3820\" data-name=\"Row/Needs check\"><div class=\"content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3821\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3822\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/504bae2dc8a70643faaf8c58.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3826\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:3827\">Breastfeed · 15 min</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#a6384d] text-[12px]\" data-node-id=\"1:3828\">Time unclear in Photo 3 — which one?</p></div></div><div class=\"content-stretch flex gap-[8px] items-start overflow-clip pl-[30px] relative shrink-0\" data-node-id=\"1:3829\" data-name=\"Frame\"><div class=\"bg-[#770523] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3830\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:3831\">3:20 PM</p></div><div class=\"bg-white content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3832\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:3833\">8:20 PM</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3834\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:3835\">Edit</p></div></div></div><div class=\"content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[5px] relative shrink-0 w-full\" data-node-id=\"1:3836\" data-name=\"Row/Diaper ×2\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:3837\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/4d21a06772c2a5171bf23cdf.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3840\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[14px]\" data-node-id=\"1:3841\">Diaper ×2 · Wet, dirty</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3842\">Daycare</p></div><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:3843\" data-name=\"Spacer\"></div><div class=\"bg-[#f0eeef] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3844\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[11px] whitespace-nowrap\" data-node-id=\"1:3845\">PDF</p></div></div><div class=\"content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[8px] px-[16px] relative shrink-0 w-full\" data-node-id=\"1:3846\" data-name=\"Frame\"><div class=\"bg-white border border-[#e4e2e3] border-solid content-stretch flex items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3847\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[15px] whitespace-nowrap\" data-node-id=\"1:3848\">Edit</p></div><div class=\"bg-[#770523] content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip px-[18px] py-[12px] relative rounded-[100px]\" data-node-id=\"1:3849\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap\" data-node-id=\"1:3850\">Save 5 to Care log</p></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:3852\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:3852;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:3852;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:3852;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:3852;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:3852;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:3852;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:3852;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:3852;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:3852;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:3852;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3852;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3852;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3852;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:3852;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:3852;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3852;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:3852;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:3852;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:3852;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:3852;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "3854": "<div class=\"bg-[#f9f7f5] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[32px] size-full\" data-node-id=\"1:3854\" data-name=\"4-3 · 回写结果与异常状态\"><p class=\"[word-break:break-word] font-[&#x27;Noto_Sans_SC:Bold&#x27;] font-bold leading-[1.4] relative shrink-0 text-[#240f1b] text-[20px] whitespace-nowrap\" data-node-id=\"1:3855\">4-3 确认后：回写与异常</p><p class=\"[word-break:break-word] font-[&#x27;Noto_Sans_SC:Regular&#x27;] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#5b4951] text-[14px] w-[min-content]\" data-node-id=\"1:3856\">保存后原卡原位更新为结果态（沿用场景卡「原卡更新」规则），不重复出卡。</p><div class=\"bg-white content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3857\" data-name=\"State/Saved\"><div class=\"content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3858\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:3859\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8399a62d5bba36dacea02cc5.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3862\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px]\" data-node-id=\"1:3863\">5 records saved to Care log</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3864\">Feeding 2 · Diaper 2 · Nap 1</p></div></div><div class=\"content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0\" data-node-id=\"1:3865\" data-name=\"Frame\"><div class=\"bg-[#ffdde1] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3866\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:3867\">View in calendar</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3868\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:3869\">Undo</p></div></div></div><div class=\"[word-break:break-word] bg-white content-stretch flex flex-col gap-[8px] items-start leading-[1.4] not-italic overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3870\" data-name=\"State/Duplicate skipped\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px] w-full\" data-node-id=\"1:3871\">1 duplicate skipped</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#5b4951] text-[13px] w-full\" data-node-id=\"1:3872\">Diaper 7:30 AM was already logged by Mike.</p></div><div class=\"bg-white content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:3873\" data-name=\"State/Unreadable\"><div class=\"content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:3874\" data-name=\"Frame\"><div class=\"bg-gradient-to-r from-[#f6e7c9] overflow-clip relative rounded-[10px] shrink-0 size-[44px] to-[#e8cf9c]\" data-node-id=\"1:3875\" data-name=\"Thumb/Photo 3\"><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[13.2px] w-[26.4px]\" data-node-id=\"1:3876\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[20.24px] w-[26.4px]\" data-node-id=\"1:3877\" data-name=\"Rectangle\"></div><div class=\"absolute bg-[rgba(91,73,81,0.35)] h-[2px] left-[8.8px] top-[27.28px] w-[26.4px]\" data-node-id=\"1:3878\" data-name=\"Rectangle\"></div></div><div class=\"[word-break:break-word] content-stretch flex flex-col items-start leading-[1.4] not-italic overflow-clip relative shrink-0 whitespace-nowrap\" data-node-id=\"1:3879\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] relative shrink-0 text-[#240f1b] text-[15px]\" data-node-id=\"1:3880\">Couldn’t read Photo 3</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] relative shrink-0 text-[#9f969b] text-[12px]\" data-node-id=\"1:3881\">Too blurry. Retake or type it in.</p></div></div><div class=\"content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0\" data-node-id=\"1:3882\" data-name=\"Frame\"><div class=\"bg-[#ffdde1] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3883\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:3884\">Retake</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:3885\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:3886\">Type instead</p></div></div></div></div>",
  "4533": "<div class=\"bg-[var(--colors-backgrouds-primary,black)] relative size-full\" data-node-id=\"1:4533\" data-name=\"Frame\"><div class=\"absolute content-stretch flex flex-col items-start left-0 top-0 w-[402px]\" data-node-id=\"1:4535\"><div class=\"content-stretch flex h-[62px] items-center justify-center pt-[2.333px] px-[9px] relative shrink-0 w-full\" data-node-id=\"1:4536\" data-name=\"Status bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-[6px] relative\" data-node-id=\"I1:4536;5465:16808\" data-name=\"Time\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"I1:4536;10465:42416\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;SF_Pro:Semibold&#x27;] font-[590] leading-[22px] relative shrink-0 text-[17px] text-[color:var(--labels-primary,white)] text-center whitespace-nowrap\" data-node-id=\"I1:4536;5465:16809\" style=\"font-variation-settings:&quot;wdth&quot; 100\">9:41</p></div></div><div class=\"h-[37px] relative rounded-[100px] shrink-0 w-[125px]\" data-node-id=\"I1:4536;10465:42998\" data-name=\"Dynamic Island\"></div><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-px relative\" data-node-id=\"I1:4536;5465:16811\" data-name=\"Levels\"><div class=\"h-[13px] relative shrink-0 w-[85.329px]\" data-node-id=\"I1:4536;10465:42533\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7e6c0d2fb037eed2f1b702f8.svg\"/></div></div></div><div class=\"content-stretch flex h-[54px] items-center justify-between pb-[10px] px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4537\" data-name=\"Tool Bar\"><div class=\"content-stretch flex items-center justify-end relative shrink-0\" data-node-id=\"1:4538\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4539\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4540\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4540;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4540;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4541\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4543\" data-name=\"Menu - 24\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3b99a72bfed08a03dab491fa.svg\"/></div></div></div></div><div class=\"content-stretch flex gap-[12px] items-center relative shrink-0\" data-node-id=\"1:4544\"><div class=\"content-stretch flex items-center justify-end relative shrink-0 w-[43px]\" data-node-id=\"1:4545\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4546\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4547\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4547;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4547;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] h-[36px] items-center justify-center relative shrink-0 w-[35px]\" data-node-id=\"1:4548\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4550\" data-name=\"volume-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/293c9316ab830d4ce1a0b439.svg\"/></div></div></div></div><div class=\"content-stretch flex items-center justify-end relative shrink-0 w-[43px]\" data-node-id=\"1:4562\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4563\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4564\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4564;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4564;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4565\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4575\" data-name=\"x\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ed98ebd81e72f9017e9a0462.svg\"/></div></div></div></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[22px] left-[calc(50%-129px)] not-italic text-[16px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] top-[11px] tracking-[0.32px] whitespace-nowrap\" data-node-id=\"1:4577\">Cozie AI</p></div></div><div class=\"absolute content-stretch drop-shadow-[0px_8px_30px_rgba(0,0,0,0.05)] flex gap-[8px] h-[52px] items-center left-[16px] overflow-clip pl-[16px] pr-[8px] py-[15px] rounded-[32px] top-[788px] w-[370px]\" data-node-id=\"1:4578\" data-name=\"Input Bar\"><div class=\"absolute h-[52px] left-0 rounded-[100px] top-0 w-[370px]\" data-node-id=\"1:4579\" data-name=\"BG · iOS Dark\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4579;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4579;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4580\" data-name=\"Icon_Add&amp;Remove / Add01Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49eaed1521459b14f21a14ba.svg\"/></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] min-w-px not-italic relative text-[16px] text-[color:var(--colors-text-color-text-secondary,#938e93)] tracking-[0.32px]\" data-node-id=\"1:4581\">Chat about you and Chloe</p><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4582\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:4583\" data-name=\"mic-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/848b915f7c45f4cc6af74eea.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[12px] items-center justify-center left-0 top-[554px] w-[402px]\" data-node-id=\"1:4590\"><div class=\"content-stretch flex items-center px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4591\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4592\">Suggested for you</p></div><div class=\"content-stretch flex flex-col gap-[10px] items-start px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4593\" data-name=\"left\"><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex h-[36px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4594\" data-name=\"post1\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4595\">Bonnie slept from 1:10 to 2:05 pm.</p></div><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex h-[36px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[24px] shrink-0\" data-node-id=\"1:4596\" data-name=\"post1\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4597\">How much should my baby be eating?</p></div><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex h-[36px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4598\" data-name=\"post1\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4599\">I pumped 5 oz total just now.</p></div></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[16px] top-[736px]\" data-node-id=\"1:4600\" data-name=\"Quick Actions\"><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4601\" data-name=\"Quick Actions\"><div class=\"overflow-clip relative shrink-0 size-[18px]\" data-node-id=\"I1:4601;5438:41971\" data-name=\"Icon / Breast Pump\"><div class=\"absolute h-[15.188px] left-[1.93px] top-[1.41px] w-[14.063px]\" data-node-id=\"I1:4601;5438:41972\"><div class=\"absolute inset-[-3.7%_-4%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/303549b868de38694c8092f5.svg\"/></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4601;4000:6590\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Lactation Plan</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4602\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4602;4008:15313\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c6cb0aa194a16991f67d435c.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4602;4008:15316\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">BB Sleep Forecast</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4603\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4603;4000:18898\" data-name=\"clipboard\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dc074fedef7a4258107a07f6.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4603;4000:18902\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Smart Log</p></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[4px] h-[124px] items-center left-[16px] top-[216px] w-[370px]\" data-node-id=\"1:4604\"><div class=\"relative shrink-0 size-[100px]\" data-node-id=\"1:4605\" data-name=\"cozie_3d_neutral_front_256x256_v01\"><div class=\"absolute left-0 size-[100px] top-0\" data-node-id=\"I1:4605;7489:134976\" data-name=\"Neutral 3\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-start px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4606\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-heading-m-font,&#x27;Exposure[-10]:Regular&#x27;)] font-[var(--typography-heading-m-weight,normal)] leading-[var(--typography-heading-m-height,26px)] relative shrink-0 text-[color:var(--colors-brands-mom-900,#fff1f3)] text-[length:var(--typography-heading-m-size,20px)] text-center tracking-[var(--typography-heading-m-tracking,0px)] w-full\" data-node-id=\"1:4607\">Hi, I’m Cozie, How can I help you?</p></div></div></div>",
  "4609": "<div class=\"bg-[var(--colors-backgrouds-primary,black)] relative size-full\" data-node-id=\"1:4609\" data-name=\"Frame\"><div class=\"absolute content-stretch flex h-[62px] items-center justify-center left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[402px_874px] pt-[2.333px] px-[9px] top-0 w-[402px]\" data-node-id=\"1:4613\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Status bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-[6px] relative\" data-node-id=\"I1:4613;5465:16808\" data-name=\"Time\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"I1:4613;10465:42416\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;SF_Pro:Semibold&#x27;] font-[590] leading-[22px] relative shrink-0 text-[17px] text-[color:var(--labels-primary,white)] text-center whitespace-nowrap\" data-node-id=\"I1:4613;5465:16809\" style=\"font-variation-settings:&quot;wdth&quot; 100\">9:41</p></div></div><div class=\"h-[37px] relative rounded-[100px] shrink-0 w-[125px]\" data-node-id=\"I1:4613;10465:42998\" data-name=\"Dynamic Island\"></div><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-px relative\" data-node-id=\"I1:4613;5465:16811\" data-name=\"Levels\"><div class=\"h-[13px] relative shrink-0 w-[85.329px]\" data-node-id=\"I1:4613;10465:42533\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7e6c0d2fb037eed2f1b702f8.svg\"/></div></div></div><div class=\"absolute content-stretch flex items-center justify-end left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-64px] mask-size-[402px_874px] top-[64px]\" data-node-id=\"1:4626\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4627\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4628\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4628;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4628;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] h-[36px] items-center justify-center relative shrink-0 w-[35px]\" data-node-id=\"1:4629\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4631\" data-name=\"Menu - 24\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3b99a72bfed08a03dab491fa.svg\"/></div></div></div></div><div class=\"-translate-x-1/2 absolute content-stretch drop-shadow-[0px_8px_30px_rgba(0,0,0,0.05)] flex gap-[8px] h-[52px] items-center left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-715px] mask-size-[402px_874px] overflow-clip pl-[16px] pr-[8px] py-[15px] rounded-[32px] top-[715px] w-[370px]\" data-node-id=\"1:4640\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Input Bar\"><div class=\"absolute h-[52px] left-0 rounded-[100px] top-0 w-[370px]\" data-node-id=\"1:4641\" data-name=\"BG · iOS Dark\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4641;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4641;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4642\" data-name=\"Icon_Add&amp;Remove / Add01Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49eaed1521459b14f21a14ba.svg\"/></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] min-w-px not-italic relative text-[16px] text-[color:var(--colors-text-color-text-secondary,#938e93)] tracking-[0.32px]\" data-node-id=\"1:4643\">Chat with Cozie</p><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4644\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:4645\" data-name=\"mic-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/848b915f7c45f4cc6af74eea.svg\"/></div></div></div><div class=\"absolute bottom-0 content-stretch flex items-end justify-center left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-779px] mask-size-[402px_874px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:4662\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Tab Bar\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"I1:4662;1638:30817\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[360px]\" data-node-id=\"I1:4662;1638:30818\" data-name=\"Liquid Glass - Small\"><div class=\"absolute bg-[var(--colors-grays-150,#2e2c2e)] inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4662;1638:30818;1688:26138\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4662;1638:30818;1688:26139\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4662;1638:30819\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4662;1638:30819;1761:40492\" data-name=\"Tab image3\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_166\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/79fc1f8d6f6c08afb9784ac2.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4662;1638:30819;1761:40494\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4662;1638:30820\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4662;1638:30820;1827:3371\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4662;1638:30820;1827:3372\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3810c84229f5571fdb541502.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4662;1638:30820;1827:3373\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4662;1638:30821\" data-name=\"_Tab Bar Button\"><div class=\"absolute bg-[var(--colors-grays-100,#1e1c1e)] inset-[0_-2px] mix-blend-plus-lighter rounded-[100px]\" data-node-id=\"I1:4662;1638:30821;1827:3375\" data-name=\"Selection\"></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4662;1638:30821;1827:3376\" data-name=\"Tab image2\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4662;1638:30821;1827:3376;1:4660\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/372db1c626e5eb53c55a30a4.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[12px] min-w-full not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-700,#da5876)] text-center tracking-[0.2px] w-[min-content]\" data-node-id=\"I1:4662;1638:30821;1827:3378\">Cozie AI</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4662;1638:30822\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4662;1638:30822;1827:3416\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4662;1638:30822;1827:3417\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c21c8bef889fca7eeaea5097.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4662;1638:30822;1827:3418\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4662;1638:30823\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4662;1638:30823;1827:3443\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4662;1638:30823;1827:3444\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/282a4be75f0301612fcd96ad.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4662;1638:30823;1827:3445\">Me</p></div></div></div><div class=\"absolute content-stretch flex items-center justify-end left-[343px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-343px_-64px] mask-size-[402px_874px] top-[64px]\" data-node-id=\"1:4663\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4664\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4665\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4665;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4665;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] h-[36px] items-center justify-center relative shrink-0 w-[35px]\" data-node-id=\"1:4666\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4667\" data-name=\"bubble-chat-add\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8f2cced24b50f3d024d94471.svg\"/></div></div></div></div><div class=\"absolute bg-[var(--brand-lavender-700,#552c95)] border-[0.5px] border-[rgba(0,0,0,0.04)] border-solid content-stretch flex flex-col gap-[16px] h-[363px] items-start left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-132px] mask-size-[402px_874px] overflow-clip p-[20px] rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] top-[132px] w-[370px]\" data-node-id=\"1:4685\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"AI 睡眠卡片_预测开启\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+148.73px)] mix-blend-plus-lighter size-[1367.455px] top-[calc(50%-337.77px)]\" data-node-id=\"1:4686\"><div class=\"flex-none rotate-[125.99deg]\"><div class=\"blur-[50px] opacity-50 relative size-[979.004px]\" data-name=\"image 6346545\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/b3229dedf25953d7fde52666.png\"/></div></div></div><div class=\"content-stretch flex gap-[4px] items-center relative shrink-0 w-full\" data-node-id=\"1:4687\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative\" data-node-id=\"1:4691\"><div class=\"content-stretch flex gap-[8px] items-center relative shrink-0 w-full\" data-node-id=\"1:4692\"><div class=\"flex items-center justify-center relative shrink-0\" data-node-id=\"1:4694\"><div class=\"-scale-y-100 flex-none rotate-180\"><div class=\"relative size-[16px]\" data-name=\"Union\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/05ef3446e88a429de83af9d5.svg\"/></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-titlem-medium-font,&#x27;Aeonik_Soft_Pro:Medium&#x27;)] font-[var(--typography-titlem-medium-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--text-\\&amp;-icon\\/white,white)] text-[length:var(--typography-titlem-medium-size,16px)] tracking-[0.32px] whitespace-nowrap\" data-node-id=\"1:4695\"><p class=\"leading-[var(--typography-titlem-medium-height,22px)]\">Baby Sleep Schedule </p></div></div></div><div class=\"content-stretch flex gap-[2px] h-[16px] items-center relative shrink-0\" data-node-id=\"1:4697\"><div class=\"flex items-center justify-center relative shrink-0\" data-node-id=\"1:4699\"><div class=\"flex-none rotate-180\"><div class=\"relative size-[24px]\" data-name=\"Icon_Arrows / ChevronLeftIcon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9d6bbe94826b1b0f082d671d.svg\"/></div></div></div></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px relative w-full\" data-node-id=\"1:4700\"><div class=\"content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full\" data-node-id=\"1:4701\"><div class=\"content-stretch flex gap-[32px] h-[48px] items-start relative shrink-0 w-full\" data-node-id=\"1:4702\"><div class=\"content-stretch flex flex-col gap-[4px] items-start relative shrink-0\" data-node-id=\"1:4703\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic opacity-60 relative shrink-0 text-[14px] text-[color:var(--text-\\&amp;-icon\\/white,white)] tracking-[0.28px] w-full\" data-node-id=\"1:4704\">Next nap</p><div class=\"content-stretch flex h-[24px] items-end relative shrink-0 w-full\" data-node-id=\"1:4705\"><div class=\"[word-break:break-word] content-stretch flex gap-[2px] items-end not-italic relative shrink-0 text-[color:var(--backgroud-bg1,white)] whitespace-nowrap\" data-node-id=\"1:4706\" data-name=\"Number lockup\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[24px] relative shrink-0 text-[22px] text-center tracking-[0.44px]\" data-node-id=\"1:4707\">3:15</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[18px] relative shrink-0 text-[14px] tracking-[0.28px]\" data-node-id=\"1:4708\">PM</p></div></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-start relative shrink-0\" data-node-id=\"1:4709\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic opacity-60 relative shrink-0 text-[14px] text-[color:var(--text-\\&amp;-icon\\/white,white)] tracking-[0.28px] w-full\" data-node-id=\"1:4710\">Predicted range</p><div class=\"content-stretch flex h-[24px] items-end relative shrink-0 w-full\" data-node-id=\"1:4711\"><div class=\"[word-break:break-word] content-stretch flex gap-[2px] items-end not-italic relative shrink-0 text-[color:var(--backgroud-bg1,white)] whitespace-nowrap\" data-node-id=\"1:4712\" data-name=\"Number lockup\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[24px] relative shrink-0 text-[22px] text-center tracking-[0.44px]\" data-node-id=\"1:4713\">3:00-3:35</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[18px] relative shrink-0 text-[14px] tracking-[0.28px]\" data-node-id=\"1:4714\">PM</p></div></div></div><div class=\"[word-break:break-word] content-stretch flex flex-col h-full items-start justify-between not-italic relative shrink-0 text-[color:var(--text-\\&amp;-icon\\/white,white)] whitespace-nowrap\" data-node-id=\"1:4715\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] opacity-60 relative shrink-0 text-[14px] tracking-[0.28px]\" data-node-id=\"1:4716\">Naps</p><div class=\"content-stretch flex items-baseline relative shrink-0 w-[53px]\" data-node-id=\"1:4717\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[24px] relative shrink-0 text-[22px] text-center tracking-[0.44px]\" data-node-id=\"1:4718\">1</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[18px] relative shrink-0 text-[14px] tracking-[0.28px]\" data-node-id=\"1:4719\">/3</p></div></div></div><div class=\"h-[133px] relative shrink-0 w-full\" data-node-id=\"1:4720\"><div class=\"absolute left-[12px] size-[306px] top-px\" data-node-id=\"1:4721\"><div class=\"absolute inset-[0_1.52%_56.62%_1.64%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a1024fbe342ca4a636c6af5c.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center justify-center left-[18px] top-[101px]\" data-node-id=\"1:4722\"><div class=\"bg-[var(--colors-brands-parenting-300,#f0cb58)] overflow-clip relative rounded-[100px] shrink-0 size-[32px]\" data-node-id=\"1:4723\"><div class=\"-translate-y-1/2 absolute aspect-[16/16] left-[21.88%] right-[21.88%] top-1/2\" data-node-id=\"1:4724\" data-name=\"Icon / Sun\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e42083b1bc2ef79f0e4370a1.svg\"/></div></div><div class=\"[word-break:break-word] content-stretch flex flex-col font-[family-name:var(--typography-captionm-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-captionm-regular-weight,normal)] items-start leading-[var(--typography-captionm-regular-height,14px)] relative shrink-0 text-[length:var(--typography-captionm-regular-size,10px)] tracking-[0.2px] w-[40px]\" data-node-id=\"1:4725\"><p class=\"relative shrink-0 text-[color:var(--colors-text-color-text-inverse,white)] w-full\" data-node-id=\"1:4726\">Wake up</p><p class=\"relative shrink-0 text-[color:var(--colors-text-color-text-tertiary,#bdb7ba)] w-full\" data-node-id=\"1:4727\">7:10 AM</p></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center justify-center left-[232px] top-[101px]\" data-node-id=\"1:4728\"><div class=\"[word-break:break-word] content-stretch flex flex-col font-[family-name:var(--typography-captionm-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-captionm-regular-weight,normal)] items-end justify-center leading-[var(--typography-captionm-regular-height,14px)] relative shrink-0 text-[length:var(--typography-captionm-regular-size,10px)] text-right tracking-[0.2px] w-[40px]\" data-node-id=\"1:4729\"><p class=\"relative shrink-0 text-[color:var(--colors-text-color-text-inverse,white)] w-full\" data-node-id=\"1:4730\">Bedtime</p><p class=\"relative shrink-0 text-[color:var(--colors-text-color-text-tertiary,#bdb7ba)] w-full\" data-node-id=\"1:4731\">8:30 PM</p></div><div class=\"border border-[var(--colors-text-color-text-inverse,white)] border-dashed overflow-clip relative rounded-[100px] shrink-0 size-[32px]\" data-node-id=\"1:4732\"><div class=\"absolute left-[6.5px] size-[18px] top-[6.5px]\" data-node-id=\"1:4733\" data-name=\"Icon / Moon 2\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1421e23397aaa053d1c67b2b.svg\"/></div></div></div><div class=\"absolute h-[32px] left-[190px] top-[33px] w-[78px]\" data-node-id=\"1:4734\"><p class=\"-translate-x-full [word-break:break-word] absolute font-[family-name:var(--typography-captionm-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-captionm-regular-weight,normal)] leading-[var(--typography-captionm-regular-height,14px)] left-[47px] text-[color:var(--colors-text-color-text-tertiary,#bdb7ba)] text-[length:var(--typography-captionm-regular-size,10px)] text-right top-[32px] tracking-[0.2px] whitespace-nowrap\" data-node-id=\"1:4735\">4:00 PM</p><div class=\"absolute border border-[var(--colors-text-color-text-inverse,white)] border-dashed left-[46px] overflow-clip rounded-[100px] size-[32px] top-0\" data-node-id=\"1:4736\"><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[18px] left-[15px] not-italic text-[14px] text-[color:var(--text-\\&amp;-icon\\/white,white)] text-center top-[6.5px] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4737\">3</p></div></div><div class=\"absolute h-[32px] left-[62px] top-[33px] w-[80px]\" data-node-id=\"1:4738\"><div class=\"absolute content-stretch flex gap-[8px] items-center justify-center left-0 top-0\" data-node-id=\"1:4739\"><div class=\"bg-[var(--colors-brands-care-300,#c8bdff)] overflow-clip relative rounded-[100px] shrink-0 size-[32px]\" data-node-id=\"1:4740\"><div class=\"absolute left-[7px] size-[18px] top-[7px]\" data-node-id=\"1:4741\" data-name=\"sleeping\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/96050e6d636859c5bebe4119.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col items-start left-[32px] top-[32px] w-[40px]\" data-node-id=\"1:4749\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-captionm-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-captionm-regular-weight,normal)] leading-[var(--typography-captionm-regular-height,14px)] relative shrink-0 text-[color:var(--colors-text-color-text-tertiary,#bdb7ba)] text-[length:var(--typography-captionm-regular-size,10px)] tracking-[0.2px] whitespace-nowrap\" data-node-id=\"1:4751\">10:30 AM</p></div></div><div class=\"absolute content-stretch flex flex-col gap-[8px] items-center left-[145px] top-px w-[40px]\" data-node-id=\"1:4752\"><div class=\"border border-[var(--colors-text-color-text-inverse,white)] border-dashed overflow-clip relative rounded-[100px] shrink-0 size-[32px]\" data-node-id=\"1:4753\"><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[18px] left-[14px] not-italic text-[14px] text-[color:var(--text-\\&amp;-icon\\/white,white)] text-center top-[6.5px] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4759\">2</p></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:4760\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-captionm-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-captionm-regular-weight,normal)] leading-[var(--typography-captionm-regular-height,14px)] relative shrink-0 text-[color:var(--colors-text-color-text-tertiary,#bdb7ba)] text-[length:var(--typography-captionm-regular-size,10px)] tracking-[0.2px] whitespace-nowrap\" data-node-id=\"1:4762\">12:00 PM</p></div></div></div></div><div class=\"content-stretch flex items-center justify-between relative shrink-0 w-full\" data-node-id=\"1:4763\"><div class=\"content-stretch flex gap-[4px] items-center opacity-75 relative shrink-0\" data-node-id=\"1:4783\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:4790\" data-name=\"camera-night-mode-01-stroke-rounded (2) 1\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/27399f44b3cd920950ed41ad.svg\"/></div><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodys-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodys-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-quaternary,#e4e2e3)] text-[length:var(--typography-bodys-regular-size,12px)] tracking-[0.24px] whitespace-nowrap\" data-node-id=\"1:4794\">Total sleep: 12 h 35 m</p></div><div class=\"backdrop-blur-[10px] bg-[rgba(255,255,255,0.2)] content-stretch flex h-[33px] items-center justify-center px-[16px] py-[6px] relative rounded-[30px] shrink-0 w-[96px]\" data-node-id=\"1:4795\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.3] not-italic relative shrink-0 text-[12px] text-[color:var(--text-\\&amp;-icon\\/white,white)] text-center whitespace-nowrap\" data-node-id=\"1:4796\">View Insight</p></div></div></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-663px] mask-size-[402px_874px] top-[663px]\" data-node-id=\"1:4797\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Quick Actions\"><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4798\" data-name=\"Quick Actions\"><div class=\"overflow-clip relative shrink-0 size-[18px]\" data-node-id=\"I1:4798;5438:41971\" data-name=\"Icon / Breast Pump\"><div class=\"absolute h-[15.188px] left-[1.93px] top-[1.41px] w-[14.063px]\" data-node-id=\"I1:4798;5438:41972\"><div class=\"absolute inset-[-3.7%_-4%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/303549b868de38694c8092f5.svg\"/></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4798;4000:6590\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Lactation Plan</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-brands-care-300,#64518e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4799\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4799;4008:15318\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8fbde58d7270ddd9c940864d.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-brands-care-900,#f7f3fc)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4799;4008:15321\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">BB Sleep Forecast</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4800\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4800;4000:18898\" data-name=\"clipboard\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dc074fedef7a4258107a07f6.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4800;4000:18902\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Smart Log</p></div></div></div></div>",
  "4801": "<div class=\"bg-[var(--colors-backgrouds-primary,black)] relative size-full\" data-node-id=\"1:4801\" data-name=\"copy\"><div class=\"absolute bottom-0 h-[34px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-840px] mask-size-[402px_874px] w-[402px]\" data-node-id=\"1:4803\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Home Indicator\"><div class=\"-translate-x-1/2 absolute bottom-[8px] flex h-[5px] items-center justify-center left-1/2 w-[144px]\" data-node-id=\"I1:4803;106:60028\"><div class=\"-scale-y-100 flex-none rotate-180\"><div class=\"bg-[var(--colors-grays-1000,white)] h-[5px] relative rounded-[100px] w-[144px]\" data-name=\"Home Indicator\"></div></div></div></div><div class=\"-translate-x-1/2 absolute left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[28px_239px] mask-size-[402px_874px] size-[458px] top-[-239px]\" data-node-id=\"1:4804\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"absolute inset-[-34.93%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/51e7c0a3348814615f983ffa.svg\"/></div></div><div class=\"absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[402px_874px] top-0 w-[402px]\" data-node-id=\"1:4805\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"content-stretch flex h-[62px] items-center justify-center pt-[2.333px] px-[9px] relative shrink-0 w-full\" data-node-id=\"1:4806\" data-name=\"Status bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-[6px] relative\" data-node-id=\"I1:4806;5465:16808\" data-name=\"Time\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"I1:4806;10465:42416\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;SF_Pro:Semibold&#x27;] font-[590] leading-[22px] relative shrink-0 text-[17px] text-[color:var(--colors-grays-1000,white)] text-center whitespace-nowrap\" data-node-id=\"I1:4806;5465:16809\" style=\"font-variation-settings:&quot;wdth&quot; 100\">9:41</p></div></div><div class=\"h-[37px] relative rounded-[100px] shrink-0 w-[125px]\" data-node-id=\"I1:4806;10465:42998\" data-name=\"Dynamic Island\"></div><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-px relative\" data-node-id=\"I1:4806;5465:16811\" data-name=\"Levels\"><div class=\"h-[13px] relative shrink-0 w-[85.329px]\" data-node-id=\"I1:4806;10465:42533\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7e6c0d2fb037eed2f1b702f8.svg\"/></div></div></div></div><div class=\"absolute bottom-0 content-stretch flex gap-[12px] items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-790px] mask-size-[402px_874px] pb-[32px] pt-[4px] px-[28px] w-[402px]\" data-node-id=\"1:4807\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Toolbar - Bottom - iPhone\"><div class=\"content-stretch flex gap-[18px] h-[48px] items-center justify-center px-[6px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4808\" data-name=\"Button\"><div aria-hidden=\"true\" class=\"absolute bg-white inset-0 mix-blend-multiply pointer-events-none rounded-[296px]\"></div><div class=\"-translate-y-1/2 absolute h-[48px] left-0 right-0 top-1/2\" data-node-id=\"1:4809\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:4809;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4809;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-col items-center justify-center relative rounded-[100px] shrink-0 size-[36px]\" data-node-id=\"1:4810\" data-name=\"Symbol\"><div class=\"content-stretch flex flex-col items-center justify-center pb-[7px] pt-[6px] px-[8px] relative shrink-0 w-[40px]\" data-node-id=\"1:4811\" data-name=\"Symbol\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4812\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/79fc1f8d6f6c08afb9784ac2.svg\"/></div></div></div></div><div class=\"content-stretch flex flex-[1_0_0] gap-[4px] h-[48px] items-center justify-center min-w-px px-[8px] relative rounded-[296px]\" data-node-id=\"1:4813\" data-name=\"Search Field\"><div aria-hidden=\"true\" class=\"absolute bg-white inset-0 mix-blend-multiply pointer-events-none rounded-[296px]\"></div><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:4814;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4814;10411:17583\" data-name=\"Glass Effect\"></div><div class=\"content-stretch flex items-center justify-center overflow-clip relative rounded-[1000px] shrink-0 size-[36px]\" data-node-id=\"1:4815\" data-name=\"Button - Liquid Glass - Symbol\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:4816\" data-name=\"x\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3f5a36df3a6cc972ddf24fea.svg\"/></div></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] min-w-px not-italic relative text-[16px] text-[rgba(247,243,246,0.44)] tracking-[0.32px]\" data-node-id=\"1:4818\">Chat with Cozie</p><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4819\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:4820\" data-name=\"mic-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/5f06e57bdad721df593610ee.svg\"/></div></div><div class=\"content-stretch flex items-center relative shrink-0\" data-node-id=\"1:4823\" data-name=\"Send button container\"><div class=\"bg-[var(--colors-text-color-text-quaternary,#3c3a3c)] content-stretch flex items-center justify-center overflow-clip relative rounded-[1000px] shrink-0 size-[36px]\" data-node-id=\"1:4824\" data-name=\"Button - Liquid Glass - Symbol\"><div class=\"flex items-center justify-center relative shrink-0\" data-node-id=\"1:4825\"><div class=\"-scale-y-100 flex-none\"><div class=\"relative size-[24px]\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/930a55684f7b0a307bfe718f.svg\"/></div></div></div></div></div></div></div><div class=\"absolute bottom-[96px] content-stretch flex gap-[8px] items-center left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-738px] mask-size-[402px_874px]\" data-node-id=\"1:4828\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Quick Actions\"><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4829\" data-name=\"Quick Actions\"><div class=\"overflow-clip relative shrink-0 size-[18px]\" data-node-id=\"I1:4829;5438:41971\" data-name=\"Icon / Breast Pump\"><div class=\"absolute h-[15.188px] left-[1.93px] top-[1.41px] w-[14.063px]\" data-node-id=\"I1:4829;5438:41972\"><div class=\"absolute inset-[-3.7%_-4%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/303549b868de38694c8092f5.svg\"/></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4829;4000:6590\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Lactation Plan</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4830\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4830;4008:15313\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c6cb0aa194a16991f67d435c.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4830;4008:15316\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">BB Sleep Forecast</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4831\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4831;4000:18898\" data-name=\"clipboard\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dc074fedef7a4258107a07f6.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4831;4000:18902\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Smart Log</p></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[32px] h-[605px] items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-122px] mask-size-[402px_874px] overflow-clip top-[122px] w-[402px]\" data-node-id=\"1:4832\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full\" data-node-id=\"1:4833\"><div class=\"content-stretch flex gap-[8px] items-center pl-[48px] pr-[16px] relative shrink-0 w-[402px]\" data-node-id=\"1:4834\"><div class=\"relative rounded-[var(--corner-radius-cr-16,16px)] shrink-0 size-[120px]\" data-node-id=\"1:4835\" style=\"background-image:linear-gradient(90deg, var(--colors-grays-50,rgb(0, 0, 0)) 0%, var(--colors-grays-50,rgb(0, 0, 0)) 100%), linear-gradient(90deg, rgba(28, 28, 30, 0.2) 0%, rgba(28, 28, 30, 0.2) 100%)\" data-name=\"Cozie / Image / Sent thumbnail\"><div class=\"absolute bottom-0 content-stretch flex flex-col gap-[4px] items-start justify-center left-0 p-[8px] w-[120px]\" data-node-id=\"1:4836\"><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-end leading-[0] min-w-full overflow-hidden relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-ellipsis tracking-[0.28px] w-[min-content]\" data-node-id=\"1:4837\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)] text-[14px]\">My record 26.07 </p></div><div class=\"content-stretch flex gap-[6px] h-[18px] items-center relative shrink-0\" data-node-id=\"1:4838\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4839\">PDF</p><div class=\"h-[12px] relative shrink-0 w-0\" data-node-id=\"1:4840\"><div class=\"absolute inset-[0_-0.5px]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/acd0adc1c7c0b3efe49b44d6.svg\"/></div></div><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4841\">1.7 MB</p></div></div><div class=\"-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 p-[8px] top-0 w-[120px]\" data-node-id=\"1:4842\"><div data-node-id=\"1:4848\" data-name=\"File text\"><img alt=\"\" src=\"assets/v1/2b4f8092068f8d7158ab6ef2.svg\" style=\"filter:brightness(0) invert(1);width:20px;height:20px;object-fit:contain\"/></div></div></div><div class=\"relative rounded-[var(--corner-radius-cr-16,16px)] shrink-0 size-[120px]\" data-node-id=\"1:4849\" style=\"background-image:linear-gradient(90deg, var(--colors-grays-50,rgb(0, 0, 0)) 0%, var(--colors-grays-50,rgb(0, 0, 0)) 100%), linear-gradient(90deg, rgba(28, 28, 30, 0.2) 0%, rgba(28, 28, 30, 0.2) 100%)\" data-name=\"Cozie / Image / Sent thumbnail\"><div class=\"absolute bottom-0 content-stretch flex flex-col gap-[4px] items-start justify-center left-0 p-[8px] w-[120px]\" data-node-id=\"1:4850\"><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-end leading-[0] min-w-full overflow-hidden relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-ellipsis tracking-[0.28px] w-[min-content]\" data-node-id=\"1:4851\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)] text-[14px]\">Here is the file name_My-lovely-pdf. PDF</p></div><div class=\"content-stretch flex gap-[6px] h-[18px] items-center relative shrink-0\" data-node-id=\"1:4852\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4853\">PDF</p><div class=\"h-[12px] relative shrink-0 w-0\" data-node-id=\"1:4854\"><div class=\"absolute inset-[0_-0.5px]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/acd0adc1c7c0b3efe49b44d6.svg\"/></div></div><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:4855\">1.7 MB</p></div></div><div class=\"-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 p-[8px] top-0 w-[120px]\" data-node-id=\"1:4856\"><div data-node-id=\"1:4862\" data-name=\"File text\"><img alt=\"\" src=\"assets/v1/2b4f8092068f8d7158ab6ef2.svg\" style=\"filter:brightness(0) invert(1);width:20px;height:20px;object-fit:contain\"/></div></div></div><div class=\"relative rounded-[var(--corner-radius-cr-16,16px)] shrink-0 size-[120px]\" data-node-id=\"1:1750\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--corner-radius-cr-16,16px)] size-full\" src=\"assets/v1/18a6ed1f09e904294b8aa443.png\"/></div><div class=\"relative rounded-[var(--corner-radius-cr-16,16px)] shrink-0 size-[120px]\" data-node-id=\"1:1750\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--corner-radius-cr-16,16px)] size-full\" src=\"assets/v1/18a6ed1f09e904294b8aa443.png\"/></div></div><div class=\"content-stretch flex flex-col items-end px-[16px] relative shrink-0 w-[402px]\" data-node-id=\"1:4866\" data-name=\"Dialog\"><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex items-center justify-end max-w-[313px] px-[16px] py-[13px] relative rounded-[24px] shrink-0\" data-node-id=\"I1:4866;1509:41755\" data-name=\"Dialog / Me\"><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] max-w-[284px] min-w-px not-italic overflow-hidden relative text-[16px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis tracking-[0.32px] whitespace-pre-wrap\" data-node-id=\"I1:4866;1509:41756\">How do I know if my baby is getting enough milk during breastfeed? <br aria-hidden=\"true\"/>Some moisture may affect the seal. Please make sure all parts are completely dry, then reinstall them firmly. Some moisture may affect the seal. Please make sure all parts are</p></div></div></div><div class=\"content-stretch flex flex-col items-start justify-center px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4867\" data-name=\"State\"><div class=\"content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[370px]\" data-node-id=\"1:4868\"><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:4869\"><div class=\"content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-[370px]\" data-node-id=\"1:4870\" data-name=\"Text / Markdown / Paragraph\"><div class=\"[word-break:break-word] font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px] w-full whitespace-pre-wrap\" data-node-id=\"I1:4870;1059:16301\"><p class=\"leading-[var(--typography-bodyl-regular-height,22px)] mb-0\">Bonnie has had a lovely amount of rest today. </p><p class=\"leading-[var(--typography-bodyl-regular-height,22px)]\">I will help you to generate the plan.</p></div></div></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-[370px]\" data-node-id=\"1:4873\" data-name=\"Reply table\"><div class=\"content-stretch flex flex-col gap-[8px] items-start overflow-clip py-[8px] relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40474\" data-name=\"Table / fit width\"><div class=\"bg-[rgba(28,28,30,0.4)] border border-[var(--colors-border-primary,#3c3a3c)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[10px] shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40475\" data-name=\"Table grid / 3 columns / 370w\"><div class=\"content-stretch flex h-[44px] items-start overflow-clip relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40476\" data-name=\"Table header row\"><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[44px] items-start overflow-clip pb-[8px] pt-[10px] px-[10px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40477\" data-name=\"Table header Element\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40478\">Element</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[44px] items-start overflow-clip pb-[8px] pt-[10px] px-[10px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40479\" data-name=\"Table header Example\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40480\">Example</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-solid content-stretch flex flex-col h-[44px] items-start overflow-clip pb-[8px] pt-[10px] px-[10px] relative shrink-0 w-[178px]\" data-node-id=\"I1:4873;2348:40481\" data-name=\"Table header UX note\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[158px]\" data-node-id=\"I1:4873;2348:40482\">UX note</p></div></div><div class=\"content-stretch flex h-[54px] items-start overflow-clip relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40483\" data-name=\"Table body row 1\"><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[54px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40484\" data-name=\"Table r1 c0\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40485\">Link</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[54px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40486\" data-name=\"Table r1 c1\"><p class=\"[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] underline w-[76px]\" data-node-id=\"I1:4873;2348:40487\">Source ↗</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-solid content-stretch flex flex-col h-[54px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[178px]\" data-node-id=\"I1:4873;2348:40488\" data-name=\"Table r1 c2\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[158px]\" data-node-id=\"I1:4873;2348:40489\">Keep source close to claim</p></div></div><div class=\"content-stretch flex h-[72px] items-start overflow-clip relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40490\" data-name=\"Table body row 2\"><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40491\" data-name=\"Table r2 c0\"><div class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40492\"><p class=\"leading-[20px] mb-0\">Inline</p><p class=\"leading-[20px]\">code</p></div></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40493\" data-name=\"Table r2 c1\"><p class=\"[word-break:break-word] font-[&#x27;Inter:Regular&#x27;] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40494\">160 ml</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[178px]\" data-node-id=\"I1:4873;2348:40495\" data-name=\"Table r2 c2\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[158px]\" data-node-id=\"I1:4873;2348:40496\">Use for plain values or code-like text</p></div></div><div class=\"content-stretch flex h-[92px] items-start overflow-clip relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40497\" data-name=\"Table body row 3\"><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[92px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40498\" data-name=\"Table r3 c0\"><div class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40499\"><p class=\"leading-[20px] mb-0\">Detected</p><p class=\"leading-[20px]\">value</p></div></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-r border-solid content-stretch flex flex-col h-[92px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40500\" data-name=\"Table r3 c1\"><div class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[52px]\" data-node-id=\"I1:4873;2348:40502\"><p class=\"leading-[20px] mb-0\">8:30</p><p class=\"leading-[20px]\">pm</p></div></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-b border-solid content-stretch flex flex-col h-[92px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[178px]\" data-node-id=\"I1:4873;2348:40503\" data-name=\"Table r3 c2\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[158px]\" data-node-id=\"I1:4873;2348:40504\">Use for AI-extracted fields that may need confirmation</p></div></div><div class=\"content-stretch flex h-[72px] items-start overflow-clip relative shrink-0 w-[370px]\" data-node-id=\"I1:4873;2348:40505\" data-name=\"Table body row 4\"><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-r border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40506\" data-name=\"Table r4 c0\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40507\">Table</p></div><div class=\"border-[var(--colors-border-primary,#3c3a3c)] border-r border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[96px]\" data-node-id=\"I1:4873;2348:40508\" data-name=\"Table r4 c1\"><div class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[76px]\" data-node-id=\"I1:4873;2348:40509\"><p class=\"leading-[20px] mb-0\">3 rows</p><p class=\"leading-[20px]\">max</p></div></div><div class=\"border-0 border-[var(--colors-border-primary,#3c3a3c)] border-solid content-stretch flex flex-col h-[72px] items-start overflow-clip px-[10px] py-[8px] relative shrink-0 w-[178px]\" data-node-id=\"I1:4873;2348:40510\" data-name=\"Table r4 c2\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[15px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] w-[158px]\" data-node-id=\"I1:4873;2348:40511\">Convert large data to cards</p></div></div></div><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] w-[170px]\" data-node-id=\"I1:4873;2348:40512\">remark text here</p></div></div><div class=\"content-stretch flex flex-col items-start pb-[8px] relative shrink-0\" data-node-id=\"1:4874\"><div class=\"border-[var(--colors-grays-1000,white)] border-b border-dashed content-stretch flex gap-[8px] items-center max-w-[320px] relative shrink-0\" data-node-id=\"1:4875\"><div class=\"[word-break:break-word] content-stretch flex font-[family-name:var(--typography-titlem-medium-font,&#x27;Aeonik_Soft_Pro:Medium&#x27;)] font-[var(--typography-titlem-medium-weight,normal)] gap-[6px] items-start leading-[var(--typography-titlem-medium-height,22px)] overflow-clip relative shrink-0 text-[16px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] tracking-[0.32px] whitespace-nowrap\" data-node-id=\"1:4877\" data-name=\"文件信息\"><p class=\"overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:4878\">📄</p><p class=\"overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:4879\">Feeding plan_10.13. PDF ↗</p></div></div></div><div class=\"content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-[370px]\" data-node-id=\"1:4880\" data-name=\"Text / Markdown / Paragraph\"><div class=\"[word-break:break-word] font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px] w-full whitespace-pre-wrap\" data-node-id=\"I1:4880;1059:16301\"><p class=\"leading-[var(--typography-bodyl-regular-height,22px)] mb-0\">Bonnie has had a lovely amount of rest today. </p><p class=\"leading-[var(--typography-bodyl-regular-height,22px)]\">I will help you to generate the plan.</p></div></div><div class=\"content-stretch flex gap-[8px] items-center relative shrink-0 w-full\" data-node-id=\"1:4881\"><div class=\"relative shrink-0 size-[32px]\" data-node-id=\"1:4882\"><div class=\"absolute h-[28px] left-[2.2px] top-[2px] w-[27.605px]\" data-node-id=\"1:4883\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/16f32b65d1a4855c4aa4896a.svg\"/></div></div><p class=\"[word-break:break-word] bg-clip-text font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[var(--typography-bodyl-regular-height,22px)] relative shrink-0 text-[length:var(--typography-bodyl-regular-size,16px)] text-[transparent] tracking-[0.32px] whitespace-nowrap\" data-node-id=\"1:4895\" style=\"background-image:linear-gradient(89.70772256338851deg, rgba(247, 243, 246, 0.5) 1.9712%, var(--colors-text-color-text-primary,rgb(247, 243, 246)) 39.18%, rgba(247, 243, 246, 0) 99.94%)\">Processing...</p></div></div></div></div><div class=\"-translate-x-1/2 absolute bottom-[149px] content-stretch flex items-center justify-end left-[calc(50%+0.5px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-179.5px_-681px] mask-size-[402px_874px]\" data-node-id=\"1:4896\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4897\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4898\" data-name=\"BG\"><div class=\"absolute bg-[rgba(255,255,255,0.8)] inset-0 rounded-[296px]\" data-node-id=\"I1:4898;10411:17582\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[296px]\" data-node-id=\"I1:4898;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:4899\" data-name=\"Icon\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4900\" data-name=\"arrow-down-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/214dd7535e36d4512bb935f9.svg\"/></div></div></div></div></div>",
  "4903": "<div class=\"bg-[var(--colors-backgrouds-primary,black)] relative size-full\" data-node-id=\"1:4903\" data-name=\"copy\"><div class=\"-translate-x-1/2 absolute left-1/2 size-[458px] top-[-239px]\" data-node-id=\"1:4904\"><div class=\"absolute inset-[-34.93%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/4ad5332f27e04b6621e7d508.svg\"/></div></div><div class=\"absolute content-stretch flex h-[62px] items-center justify-center left-0 pt-[2.333px] px-[9px] top-0 w-[402px]\" data-node-id=\"1:4905\" data-name=\"Status bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-[6px] relative\" data-node-id=\"I1:4905;5465:16808\" data-name=\"Time\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"I1:4905;10465:42416\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;SF_Pro:Semibold&#x27;] font-[590] leading-[22px] relative shrink-0 text-[17px] text-[color:var(--colors-grays-1000,white)] text-center whitespace-nowrap\" data-node-id=\"I1:4905;5465:16809\" style=\"font-variation-settings:&quot;wdth&quot; 100\">9:41</p></div></div><div class=\"h-[37px] relative rounded-[100px] shrink-0 w-[125px]\" data-node-id=\"I1:4905;10465:42998\" data-name=\"Dynamic Island\"></div><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-px relative\" data-node-id=\"I1:4905;5465:16811\" data-name=\"Levels\"><div class=\"h-[13px] relative shrink-0 w-[85.329px]\" data-node-id=\"I1:4905;10465:42533\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7e6c0d2fb037eed2f1b702f8.svg\"/></div></div></div><div class=\"absolute content-stretch flex items-center justify-end left-[16px] top-[64px]\" data-node-id=\"1:4906\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4907\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4908\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:4908;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4908;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] h-[36px] items-center justify-center relative shrink-0 w-[35px]\" data-node-id=\"1:4909\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4911\" data-name=\"Menu - 24\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3b99a72bfed08a03dab491fa.svg\"/></div></div></div></div><div class=\"absolute content-stretch flex items-center justify-end left-[343px] top-[64px]\" data-node-id=\"1:4920\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"1:4921\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"1:4922\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:4922;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4922;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] h-[36px] items-center justify-center relative shrink-0 w-[35px]\" data-node-id=\"1:4923\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:4933\" data-name=\"leading icon\"><div class=\"absolute inset-[8.33%]\" data-node-id=\"1:4935\" data-name=\"Vector\"><div class=\"absolute inset-[-4.5%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/dda5d7a072e959a64325f528.svg\"/></div></div><div class=\"absolute inset-[28.54%]\" data-node-id=\"1:4936\" data-name=\"Union\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/22f2567d2d4955f6f54bf3ea.svg\"/></div></div></div></div></div><div class=\"absolute content-stretch drop-shadow-[0px_8px_30px_rgba(0,0,0,0.05)] flex gap-[8px] h-[52px] items-center left-[16px] overflow-clip pl-[16px] pr-[8px] py-[15px] rounded-[32px] top-[711px] w-[370px]\" data-node-id=\"1:4939\" data-name=\"Input Bar\"><div class=\"-translate-x-1/2 absolute border border-[var(--colors-text-color-text-inverse,#1c1c1e)] border-solid h-[52px] left-1/2 rounded-[100px] top-0 w-[370px]\" data-node-id=\"I1:4939;2220:52397\" data-name=\"BG\"><div class=\"absolute inset-[-1px] rounded-[34px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:4939;2220:52397;2220:52046\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[34px]\"><div class=\"absolute inset-0 rounded-[34px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[34px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[34px]\"></div></div></div><div class=\"absolute inset-[-1px] rounded-[34px]\" data-node-id=\"I1:4939;2220:52397;2220:52047\" data-name=\"Glass Effect\"></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4939;1935:49228\" data-name=\"Icon_Add&amp;Remove / Add01Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49eaed1521459b14f21a14ba.svg\"/></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] min-w-px not-italic relative text-[16px] text-[rgba(247,243,246,0.44)] tracking-[0.32px]\" data-node-id=\"I1:4939;1138:14265\">Chat with Cozie</p><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"I1:4939;2047:39262\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:4939;1138:14266\" data-name=\"mic-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/848b915f7c45f4cc6af74eea.svg\"/></div></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[16px] top-[659px]\" data-node-id=\"1:4940\"><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4941\" data-name=\"Quick Actions\"><div class=\"overflow-clip relative shrink-0 size-[18px]\" data-node-id=\"I1:4941;5438:41971\" data-name=\"Icon / Breast Pump\"><div class=\"absolute h-[15.188px] left-[1.93px] top-[1.41px] w-[14.063px]\" data-node-id=\"I1:4941;5438:41972\"><div class=\"absolute inset-[-3.7%_-4%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/303549b868de38694c8092f5.svg\"/></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4941;4000:6590\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Lactation Plan</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4942\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4942;4000:18883\" data-name=\"clipboard\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dc074fedef7a4258107a07f6.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4942;4000:18887\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Smart Log</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:4943\" data-name=\"Quick Actions\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"I1:4943;4008:15313\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c6cb0aa194a16991f67d435c.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"I1:4943;4008:15316\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">BB Sleep Forecast</p></div></div></div><div class=\"absolute bottom-0 content-stretch flex items-end justify-center left-0 pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:4953\" data-name=\"Tab Bar\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"I1:4953;1638:30817\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[360px]\" data-node-id=\"I1:4953;1638:30818\" data-name=\"Liquid Glass - Small\"><div class=\"absolute bg-[var(--colors-grays-150,#2e2c2e)] inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:4953;1638:30818;1688:26138\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:4953;1638:30818;1688:26139\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4953;1638:30819\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4953;1638:30819;1761:40492\" data-name=\"Tab image3\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_166\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/79fc1f8d6f6c08afb9784ac2.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4953;1638:30819;1761:40494\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4953;1638:30820\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4953;1638:30820;1827:3371\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4953;1638:30820;1827:3372\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3810c84229f5571fdb541502.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4953;1638:30820;1827:3373\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4953;1638:30821\" data-name=\"_Tab Bar Button\"><div class=\"absolute bg-[var(--colors-grays-100,#1e1c1e)] inset-[0_-2px] mix-blend-plus-lighter rounded-[100px]\" data-node-id=\"I1:4953;1638:30821;1827:3375\" data-name=\"Selection\"></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4953;1638:30821;1827:3376\" data-name=\"Tab image2\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4953;1638:30821;1827:3376;1:4951\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/35426132ed0081ab64e5c645.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[12px] min-w-full not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-700,#da5876)] text-center tracking-[0.2px] w-[min-content]\" data-node-id=\"I1:4953;1638:30821;1827:3378\">Cozie AI</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4953;1638:30822\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4953;1638:30822;1827:3416\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4953;1638:30822;1827:3417\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c21c8bef889fca7eeaea5097.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4953;1638:30822;1827:3418\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:4953;1638:30823\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:4953;1638:30823;1827:3443\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:4953;1638:30823;1827:3444\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/282a4be75f0301612fcd96ad.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:4953;1638:30823;1827:3445\">Me</p></div></div></div><div class=\"absolute h-[519px] left-0 overflow-clip top-[132px] w-[402px]\" data-node-id=\"1:4954\"><div class=\"absolute content-stretch flex flex-col gap-[32px] items-start left-0 top-[-123px] w-[402px]\" data-node-id=\"1:4955\"><div class=\"content-stretch flex flex-col gap-[8px] items-end justify-center px-[16px] relative rounded-[var(--radius-3xl,24px)] shrink-0 w-[402px]\" data-node-id=\"1:4956\" data-name=\"user message\"><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex items-center max-w-[312px] px-[16px] py-[14px] relative rounded-[var(--radius-3xl,24px)] shrink-0\" data-node-id=\"I1:4956;222:637\" data-name=\"message bubble\"><p class=\"[word-break:break-word] flex-[1_0_0] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] min-w-px relative text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px]\" data-node-id=\"I1:4956;221:613\">I just pumped 30 and 50 oz for each side, and feed Bonnie a bottle of 120 ml. Then she slept around 9:15ppm.</p></div></div><div class=\"content-stretch flex flex-col items-start px-[16px] relative shrink-0 w-full\" data-node-id=\"1:4957\"><div class=\"content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[370px]\" data-node-id=\"1:4958\" data-name=\"AI Reply Message\"><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:4966\" data-name=\"Reply Message/Markdown content\"><div class=\"content-stretch flex flex-col gap-[16px] items-start relative shrink-0\" data-node-id=\"1:4967\"><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-[370px]\" data-node-id=\"1:4968\" data-name=\"Text / Markdown / Paragraph\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[var(--typography-bodyl-regular-height,22px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px] w-full\" data-node-id=\"I1:4968;1059:16301\">Your pumping &amp; feeding log has been saved.<br aria-hidden=\"true\"/>Feel free to check or adjust the details below.<br aria-hidden=\"true\"/>I’ve also recorded when Bonnie fell asleep. Please let me know once she wakes.</p></div><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex flex-col items-center overflow-clip px-[16px] py-[4px] relative rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] shrink-0 w-[370px]\" data-node-id=\"1:4969\" data-name=\"card — withTime Editor\"><div class=\"border-[rgba(247,243,246,0.07)] border-b-[0.5px] border-solid content-stretch flex gap-[8px] items-center py-[12px] relative shrink-0 w-[338px]\" data-node-id=\"1:4970\" data-name=\"Schedule / Todo\"><div class=\"content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[16px] shrink-0 w-[32px]\" data-node-id=\"1:4971\" style=\"background-image:url(&quot;data:image/svg+xml;utf8,&lt;svg viewBox=&#x27;0 0 32 32&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; preserveAspectRatio=&#x27;none&#x27;&gt;&lt;rect x=&#x27;0&#x27; y=&#x27;0&#x27; height=&#x27;100%&#x27; width=&#x27;100%&#x27; fill=&#x27;url(%23grad)&#x27; opacity=&#x27;1&#x27;/&gt;&lt;defs&gt;&lt;radialGradient id=&#x27;grad&#x27; gradientUnits=&#x27;userSpaceOnUse&#x27; cx=&#x27;0&#x27; cy=&#x27;0&#x27; r=&#x27;10&#x27; gradientTransform=&#x27;matrix(9.7972e-17 1.6 -1.6 9.7972e-17 16 16)&#x27;&gt;&lt;stop stop-color=&#x27;rgba(61,30,35,1)&#x27; offset=&#x27;0.3&#x27;/&gt;&lt;stop stop-color=&#x27;rgba(28,28,30,1)&#x27; offset=&#x27;1&#x27;/&gt;&lt;/radialGradient&gt;&lt;/defs&gt;&lt;/svg&gt;&quot;)\" data-name=\"Pumping\"><div class=\"overflow-clip relative shrink-0 size-[20px]\" data-node-id=\"I1:4971;6495:34748\" data-name=\"Pumping\"><div class=\"absolute h-[16.875px] left-[2.15px] top-[1.56px] w-[15.625px]\" data-node-id=\"I1:4971;6495:34748;6495:34541\"><div class=\"absolute inset-[-2.96%_-3.2%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/97780ac8d07383ca894871bf.svg\"/></div></div></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start justify-center min-w-px relative\" data-node-id=\"1:4972\"><div class=\"[word-break:break-word] flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(247,243,246,0.48)] text-right tracking-[0.24px] whitespace-nowrap\" data-node-id=\"1:4973\"><p class=\"leading-[18px]\">Pumping</p></div><div class=\"content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:4974\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"1:4975\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] whitespace-nowrap\" data-node-id=\"1:4976\">Mar 12, 8:00 PM</p></div><div class=\"[word-break:break-word] content-stretch flex font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] gap-[12px] items-start leading-[0] not-italic relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] tracking-[0.28px] w-full whitespace-nowrap\" data-node-id=\"1:4977\"><div class=\"content-stretch flex gap-[3px] items-center relative shrink-0\" data-node-id=\"1:4978\"><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-[0px] text-ellipsis\" data-node-id=\"1:4979\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Left</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis\" data-node-id=\"1:4980\"><p class=\"leading-[20px] overflow-hidden text-ellipsis\">120</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-[0px] text-ellipsis\" data-node-id=\"1:4981\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">oz</p></div></div><div class=\"content-stretch flex gap-[3px] items-center relative shrink-0 text-[0px]\" data-node-id=\"1:4982\"><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:4983\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Right</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:4984\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">210</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:4985\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">oz</p></div></div></div></div></div><div class=\"content-stretch flex gap-[3px] h-[24px] items-center relative shrink-0\" data-node-id=\"1:4987\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:4989\" data-name=\"Icon / Chevren\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c28b2bc93276ff3eac8bddc4.svg\"/></div></div></div><div class=\"border-[rgba(247,243,246,0.07)] border-b-[0.5px] border-solid content-stretch flex flex-col gap-[8px] items-start py-[12px] relative shrink-0 w-full\" data-node-id=\"1:5013\"><div class=\"content-stretch flex gap-[8px] items-center relative shrink-0 w-[338px]\" data-node-id=\"1:5014\" data-name=\"Schedule / Todo\"><div class=\"content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[16px] shrink-0 w-[32px]\" data-node-id=\"1:5015\" style=\"background-image:url(&quot;data:image/svg+xml;utf8,&lt;svg viewBox=&#x27;0 0 32 32&#x27; xmlns=&#x27;http://www.w3.org/2000/svg&#x27; preserveAspectRatio=&#x27;none&#x27;&gt;&lt;rect x=&#x27;0&#x27; y=&#x27;0&#x27; height=&#x27;100%&#x27; width=&#x27;100%&#x27; fill=&#x27;url(%23grad)&#x27; opacity=&#x27;1&#x27;/&gt;&lt;defs&gt;&lt;radialGradient id=&#x27;grad&#x27; gradientUnits=&#x27;userSpaceOnUse&#x27; cx=&#x27;0&#x27; cy=&#x27;0&#x27; r=&#x27;10&#x27; gradientTransform=&#x27;matrix(9.7972e-17 1.6 -1.6 9.7972e-17 16 16)&#x27;&gt;&lt;stop stop-color=&#x27;rgba(57,36,0,1)&#x27; offset=&#x27;0.3&#x27;/&gt;&lt;stop stop-color=&#x27;rgba(43,32,15,1)&#x27; offset=&#x27;0.65&#x27;/&gt;&lt;stop stop-color=&#x27;rgba(28,28,30,1)&#x27; offset=&#x27;1&#x27;/&gt;&lt;/radialGradient&gt;&lt;/defs&gt;&lt;/svg&gt;&quot;)\" data-name=\"Feeding\"><div class=\"overflow-clip relative shrink-0 size-[20px]\" data-node-id=\"I1:5015;6495:34642\" data-name=\"Feeding\"><div class=\"absolute flex items-center justify-center left-[0.83px] size-[21.213px] top-[-1.67px]\" data-node-id=\"I1:5015;6495:34642;6495:34560\"><div class=\"flex-none rotate-45\"><div class=\"h-[18.333px] relative w-[11.667px]\"><div class=\"absolute inset-[-2.73%_-2.81%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/1cf94928d7cdb8f769e337f4.svg\"/></div></div></div></div></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start justify-center min-w-px relative\" data-node-id=\"1:5016\"><div class=\"[word-break:break-word] flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(247,243,246,0.48)] text-right tracking-[0.24px] whitespace-nowrap\" data-node-id=\"1:5017\"><p class=\"leading-[18px]\">Feeding</p></div><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"1:5018\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] whitespace-nowrap\" data-node-id=\"1:5019\">Mar 12, 8:30 PM</p></div><div class=\"content-stretch flex gap-[12px] items-start relative shrink-0 w-full\" data-node-id=\"1:5020\"><div class=\"h-[20px] relative shrink-0 w-[37px]\" data-node-id=\"1:5021\"><div class=\"-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] justify-center leading-[0] left-0 not-italic overflow-hidden text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis top-[10px] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:5022\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Bottle</p></div></div><div class=\"[word-break:break-word] flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:5023\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">140ml</p></div><div class=\"[word-break:break-word] flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:5024\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Breast Milk</p></div></div></div><div class=\"content-stretch flex gap-[3px] h-[24px] items-center relative shrink-0\" data-node-id=\"1:5026\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:5028\" data-name=\"Icon / Chevren\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c28b2bc93276ff3eac8bddc4.svg\"/></div></div></div></div><div class=\"content-stretch flex items-start relative shrink-0 w-full\" data-node-id=\"1:5072\"><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px py-[12px] relative\" data-node-id=\"1:5073\"><div class=\"content-stretch flex gap-[8px] items-center relative shrink-0 w-full\" data-node-id=\"1:5074\" data-name=\"Schedule / Todo\"><div class=\"h-[32px] relative shrink-0 w-[31px]\" data-node-id=\"1:5075\" data-name=\"Schedule / Others 4\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/28b843fc4e7ef97cac292723.svg\"/></div><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] gap-[3px] items-start justify-center min-w-px not-italic relative whitespace-nowrap\" data-node-id=\"1:5082\"><div class=\"flex flex-col justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(247,243,246,0.48)] text-right tracking-[0.24px]\" data-node-id=\"1:5083\"><p class=\"leading-[18px]\">Sleep Timer</p></div><div class=\"content-start flex flex-wrap gap-[3px_7px] items-start relative shrink-0 w-full\" data-node-id=\"1:5086\"><div class=\"content-stretch flex gap-[12px] items-center leading-[0] relative shrink-0 text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] tracking-[0.28px]\" data-node-id=\"1:5087\"><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:5088\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Start</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:5089\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Mar 12, 2026</p></div><div class=\"flex flex-col justify-center overflow-hidden relative shrink-0 text-ellipsis\" data-node-id=\"1:5090\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">9:15 PM</p></div></div><div class=\"flex flex-col justify-center leading-[0] overflow-hidden relative shrink-0 text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis tracking-[0.28px]\" data-node-id=\"1:5091\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">- </p></div><div class=\"content-stretch flex gap-[12px] items-center relative shrink-0\" data-node-id=\"1:5092\"><div class=\"flex flex-col justify-center leading-[0] overflow-hidden relative shrink-0 text-[0px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-ellipsis tracking-[0.28px]\" data-node-id=\"1:5093\"><p class=\"leading-[20px] overflow-hidden text-[14px] text-ellipsis\">Finish</p></div><p class=\"leading-[20px] relative shrink-0 text-[14px] text-[color:var(--colors-text-color-text-secondary,#938e93)]\" data-node-id=\"1:5094\">—</p></div></div></div><div class=\"content-stretch flex gap-[3px] h-[24px] items-center relative shrink-0\" data-node-id=\"1:5099\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:5101\" data-name=\"Icon / Chevren\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c28b2bc93276ff3eac8bddc4.svg\"/></div></div></div></div></div></div><div class=\"content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-[370px]\" data-node-id=\"1:5109\" data-name=\"Text / Markdown / Paragraph\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[var(--typography-bodyl-regular-height,22px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px] w-full\" data-node-id=\"I1:5109;1059:16301\">To check all the log histories go Home &gt; Calendar.</p></div></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-[370px]\" data-node-id=\"1:5110\" data-name=\"Message action\"><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"I1:5110;2404:18002\" data-name=\"Message action bar\"><div class=\"content-stretch flex gap-[16px] items-center relative shrink-0\" data-node-id=\"I1:5110;2404:18003\" data-name=\"Icon Row\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:5110;2404:18004\" data-name=\"copy\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/cdfdd0f9dbb111cb703256e4.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:5110;2404:18005\" data-name=\"thumbs-up\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d7d00ebc150201c7469db70a.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:5110;2404:18006\" data-name=\"thumbs-down\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a9a911561495542442273031.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:5110;7663:46722\" data-name=\"volume-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fa59ce99dae1c82de5541cd5.svg\"/></div><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"I1:5110;2404:18007\" data-name=\"Refresh Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/112e12312ad0d5b8a477b354.svg\"/></div></div></div><div class=\"content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-full\" data-node-id=\"I1:5110;2404:18038\" data-name=\"Disclaimer\"><div class=\"relative shrink-0 size-[32px]\" data-node-id=\"I1:5110;2686:22638\"><div class=\"absolute h-[28px] left-[2.2px] top-[2px] w-[27.605px]\" data-node-id=\"I1:5110;2686:22639\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/67fadfa6deedd613cc2d22e5.svg\"/></div></div><div class=\"[word-break:break-word] font-[family-name:var(--typography-bodys-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodys-regular-size,12px)] text-right tracking-[0.24px] whitespace-nowrap\" data-node-id=\"I1:5110;2404:18040\"><p class=\"leading-[var(--typography-bodys-regular-height,18px)] mb-0 whitespace-pre\">For information purpose only. </p><p class=\"leading-[var(--typography-bodys-regular-height,18px)] whitespace-pre\">Not medical advice.</p></div></div></div></div></div></div></div></div><div class=\"absolute border border-[var(--colors-backgrouds-secondary,#1c1c1e)] border-solid content-stretch flex gap-[8px] h-[48px] items-center left-[16px] pl-[8px] pr-[16px] rounded-[99px] shadow-[0px_1px_24px_0px_rgba(0,0,0,0.15)] top-[618px]\" data-node-id=\"1:5113\" data-name=\"Reminders Timer\"><div aria-hidden=\"true\" class=\"absolute bg-[rgba(28,28,30,0.75)] inset-0 pointer-events-none rounded-[99px]\"></div><div class=\"bg-[var(--colors-brands-care-500,#a088d9)] overflow-clip relative rounded-[113.143px] shrink-0 size-[32px]\" data-node-id=\"1:5114\" data-name=\"Timer Icon\"><div class=\"absolute left-[6px] size-[20px] top-[6px]\" data-node-id=\"1:5120\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/16d2a54a645d06726d2da800.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--colors-brands-care-700,#9871d5)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:5123\">00:00:10</p><div class=\"absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_4px_4px_0px_rgba(122,119,128,0.04)]\"></div></div><div class=\"-translate-x-1/2 absolute contents left-1/2 top-[116px]\" data-node-id=\"1:5124\"><div class=\"-translate-x-1/2 absolute h-[48px] left-1/2 top-[116px] w-[200px]\" data-node-id=\"1:131\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"1:132\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"1:133\" data-name=\"Glass Effect\"></div></div><div class=\"-translate-x-1/2 absolute content-stretch flex gap-[8px] h-[48px] items-center left-1/2 px-[16px] top-[116px]\" data-node-id=\"1:5126\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] relative shrink-0 text-[color:var(--colors-text-color-text-inverse,#1c1c1e)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:5130\">New log saved</p></div></div></div>",
  "5143": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:5143\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"3-2 · 欢迎信 · 日记扉页（首次进入 Cozie AI）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9c22c950565b0e936d6c5703.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ff16bfe89bec9f8d709d5700.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:13\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:14\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:15\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:17\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:18\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[107.5px] overflow-clip top-[13px]\" data-node-id=\"1:21\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[26px]\" data-node-id=\"1:22\" data-name=\"Ellipse\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/0075311b6d29a4f630c6eff0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[17px] whitespace-nowrap\" data-node-id=\"1:23\">Clare and Bonnie</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] font-normal leading-[normal] relative shrink-0 text-[#9f969b] text-[10px] whitespace-nowrap\" data-node-id=\"1:24\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">⌃⌄</p></div></div><div class=\"absolute content-stretch flex flex-col items-start left-[15px] overflow-clip top-[149px] w-[370px]\" data-node-id=\"1:5146\" data-name=\"Content\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[30px] whitespace-nowrap\" data-node-id=\"1:5147\">Good morning, Clare</p></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:5148\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:5148;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:5148;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:5148;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:5148;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:5148;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:5148;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:5148;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:5148;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:5148;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:5148;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5148;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5148;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5148;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5148;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:5148;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:5148;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:5148;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:5148;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:5148;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:5148;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bg-[#fffbf5] content-stretch drop-shadow-[0px_12px_16px_rgba(51,5,26,0.18)] flex flex-col gap-[14px] h-[334px] items-start left-[23px] pb-[20px] pt-[30px] px-[22px] rounded-[20px] top-[216px] w-[354px]\" data-node-id=\"1:5150\" data-name=\"Diary · first page\"><div class=\"absolute flex h-[104.254px] items-center justify-center left-[239.97px] top-[18px] w-[93.575px]\" data-node-id=\"1:5151\"><div class=\"flex-none rotate-6\"><div class=\"h-[96px] overflow-clip relative w-[84px]\" data-name=\"Polaroid · Day 1 (photo placeholder)\"><div class=\"absolute inset-[1.04%_1.19%]\" data-node-id=\"1:5152\" data-name=\"Vector\"><div class=\"absolute inset-[-0.53%_-0.61%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/baf8f0434a30cd1ee5bf763c.svg\"/></div></div><div class=\"absolute inset-[7.29%_8.33%_23.96%_8.33%]\" data-node-id=\"1:5153\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b15125eff71d2fde4260a8ea.svg\"/></div><div class=\"absolute inset-[47.92%_14.29%_27.08%_14.29%]\" data-node-id=\"1:5154\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f28621fba32da79fd6f0c04b.svg\"/></div><div class=\"absolute inset-[30.21%_32.14%_38.54%_32.14%]\" data-node-id=\"1:5155\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/34be74c32d27e69bfaaa60c6.svg\"/></div><div class=\"absolute inset-[43.75%_41.67%_54.69%_41.67%]\" data-node-id=\"1:5156\" data-name=\"Vector\"><div class=\"absolute inset-[-53.33%_-5.71%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/2a2191770bf2f9e33b85885c.svg\"/></div></div><div class=\"absolute inset-[52.08%_45.24%_46.35%_45.24%]\" data-node-id=\"1:5157\" data-name=\"Vector\"><div class=\"absolute inset-[-53.34%_-10%_-53.33%_-10%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/4d3637466590b9cc7aa78426.svg\"/></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Inter:Italic&#x27;] font-normal inset-[81.77%_9.52%_7.81%_9.52%] italic leading-[normal] text-[#9f969b] text-[8.5px] text-center whitespace-nowrap\" data-node-id=\"1:5158\">Day 1 · hello, you</p></div></div></div><div class=\"[word-break:break-word] absolute content-stretch flex flex-col gap-[3px] items-start leading-[1.4] left-[14px] pb-[34px] pr-[90px] top-[17px] w-[310px]\" data-node-id=\"1:5159\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] not-italic relative shrink-0 text-[#770523] text-[12px] w-full\" data-node-id=\"1:5160\">Onboarding day</p><p class=\"font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal relative shrink-0 text-[#240f1b] text-[26px] w-full\" data-node-id=\"1:5161\">Clare &amp; Bonnie</p></div><div class=\"absolute content-stretch flex flex-col items-start left-[15px] top-[141px] w-[310px]\" data-node-id=\"1:5162\" data-name=\"Frame\"><div class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[0] min-w-full relative shrink-0 text-[#3a2530] text-[15.5px] w-[min-content]\" data-node-id=\"1:5163\"><p class=\"leading-[26px] mb-0\">You showed up for every single night.</p><p class=\"leading-[26px]\">Every feed, every first smile — I saw it all.</p></div><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[23px] w-[310px]\" data-node-id=\"1:5164\" data-name=\"Rule\"></div><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[49px] w-[310px]\" data-node-id=\"1:5165\" data-name=\"Rule\"></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[1.4] left-[14px] text-[#770523] text-[15px] top-[277px] whitespace-nowrap\" data-node-id=\"1:5166\">I’ll keep this letter for you. — Cozie</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] left-[14px] not-italic text-[#9f969b] text-[11px] top-[307px] w-[310px] whitespace-pre-wrap\" data-node-id=\"1:5167\">Care log · M5 Pump · Apple Health  ›</p></div><div class=\"absolute bg-white content-stretch flex flex-col items-start left-[12px] pb-[6px] pt-[14px] px-[16px] rounded-[24px] top-[582px] w-[357px]\" data-node-id=\"1:5168\" data-name=\"Card/Suggested questions\"><div class=\"[word-break:break-word] content-stretch flex font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] gap-[6px] items-center leading-[1.4] pb-[6px] relative shrink-0 text-[13px] w-full whitespace-nowrap\" data-node-id=\"1:5169\" data-name=\"Frame\"><p class=\"font-medium relative shrink-0 text-[#b4486a]\" data-node-id=\"1:5170\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✦</p><p class=\"not-italic relative shrink-0 text-[#770523]\" data-node-id=\"1:5171\">You might also ask</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:5172\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:5173\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5174\">🍼</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:5175\">How do I keep supply up at work?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:5176\">→</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:5177\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:5178\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5179\">🌙</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:5180\">Should I pump at night too?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:5181\">→</p></div></div></div>",
  "5182": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:5182\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"3-3 · 首页：洞察短消息 + 今日简报\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a89d96cdf6edc5dcef916db8.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/009d9d6d55ff56c4ace3213e.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:5184\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:5184;7:15\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:5184;7:16\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"I1:5184;7:18\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"I1:5184;7:19\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div></div><div class=\"absolute content-stretch flex flex-col gap-[14px] items-start left-[15px] top-[123px] w-[370px]\" data-node-id=\"1:5185\" data-name=\"Content\"><div class=\"content-stretch flex flex-col items-start overflow-clip relative shrink-0\" data-node-id=\"1:5186\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[28px] whitespace-nowrap\" data-node-id=\"1:5187\">Good morning, Clare</p></div><div class=\"bg-white border border-[#ffdde1] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[16px] py-[14px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:5188\" data-name=\"Insight message\"><div class=\"content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:5189\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:5190\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:5193\">Insight · 7:02 AM</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5194\" data-name=\"Spacer\"></div><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:5195\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/67dcc0ad840fe22445c50d5a.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:5197\">Your pumping found its rhythm — 6 sessions a day, about 3h apart.</p><div class=\"content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0\" data-node-id=\"1:5198\" data-name=\"Frame\"><div class=\"bg-[#ffdde1] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5199\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5200\">Why?</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5201\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:5202\">Fewer like this</p></div></div></div><div class=\"bg-[#fffbf5] border border-[#f5e3df] border-solid content-stretch drop-shadow-[0px_6px_9px_rgba(120,5,36,0.08)] flex flex-col gap-[12px] items-start pb-[18px] pt-[20px] px-[20px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:5203\" data-name=\"Card/Daily brief · diary page\"><div class=\"absolute flex h-[91.275px] items-center justify-center left-[271px] top-[5.26px] w-[82.375px]\" data-node-id=\"1:5204\"><div class=\"-rotate-6 flex-none\"><div class=\"h-[84px] overflow-clip relative w-[74px]\" data-name=\"Polaroid · today (photo placeholder)\"><div class=\"absolute inset-[1.19%_1.35%]\" data-node-id=\"1:5205\" data-name=\"Vector\"><div class=\"absolute inset-[-0.61%_-0.69%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/968bb58d78b95c31c06a6d8f.svg\"/></div></div><div class=\"absolute bottom-1/4 left-[9.46%] right-[9.46%] top-[8.33%]\" data-node-id=\"1:5206\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a5dcaef4407df50f96094e6d.svg\"/></div><div class=\"absolute inset-[30.95%_31.08%_35.71%_31.08%]\" data-node-id=\"1:5207\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49750f50c71ebbb15110b38a.svg\"/></div><div class=\"absolute inset-[44.05%_40.54%_54.17%_40.54%]\" data-node-id=\"1:5208\" data-name=\"Vector\"><div class=\"absolute inset-[-53.33%_-5.71%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/2a2191770bf2f9e33b85885c.svg\"/></div></div><div class=\"absolute inset-[53.57%_41.89%_43.75%_44.59%]\" data-node-id=\"1:5209\" data-name=\"Vector\"><div class=\"absolute inset-[-40%_-9%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f814e3536c71be59ff204eb8.svg\"/></div></div><div class=\"absolute inset-[18.45%_62.16%_76.19%_18.92%]\" data-node-id=\"1:5210\" data-name=\"Vector\"><div class=\"absolute inset-[-22.22%_-7.14%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a64f973c9a62e32083e92122.svg\"/></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Inter:Regular&#x27;] font-normal inset-[80.95%_19.59%_7.14%_19.59%] leading-[normal] not-italic text-[#9f969b] text-[8px] text-center whitespace-nowrap\" data-node-id=\"1:5211\">4h of sleep!</p></div></div></div><div class=\"[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[1.4] pr-[80px] relative shrink-0 w-full\" data-node-id=\"1:5212\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] not-italic relative shrink-0 text-[#9f969b] text-[10.5px] whitespace-nowrap\" data-node-id=\"1:5213\">NOV 20</p><p class=\"font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal min-w-full relative shrink-0 text-[#240f1b] text-[22px] w-[min-content]\" data-node-id=\"1:5214\">Day 41 with Bonnie</p></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:5215\" data-name=\"Diary entry · ruled\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[26px] relative shrink-0 text-[#3a2530] text-[15.5px] w-[240px]\" data-node-id=\"1:5216\">Her longest sleep yet — 4 hours. You still hummed to her at 7 AM. ♥</p><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[23px] w-[330px]\" data-node-id=\"1:5217\" data-name=\"Rule\"></div><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[49px] w-[330px]\" data-node-id=\"1:5218\" data-name=\"Rule\"></div></div><div class=\"content-stretch flex flex-col gap-[8px] items-start pt-[4px] relative shrink-0 w-full\" data-node-id=\"1:5219\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5220\">How are you today?</p><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0\" data-node-id=\"1:5221\" data-name=\"Frame\"><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5222\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5223\">🥱 Tired</p></div><div class=\"bg-[#fff1f3] border border-[#f2b8c3] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5224\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5225\">🥰 Happy</p></div><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5226\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5227\">😟 Worried</p></div></div></div><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0\" data-node-id=\"1:5228\" data-name=\"Frame\"><div class=\"bg-[#770523] content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5229\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium leading-[1.4] relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:5230\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✎ Write a line</p></div><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5231\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5232\">Today’s story ›</p></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[22px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bottom-[-2px] content-stretch flex gap-[16px] items-end justify-center left-[-4px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:5239\" data-name=\"Tab Bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"1:5240\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[290px]\" data-node-id=\"1:5241\" data-name=\"Liquid Glass - Small\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:5241;1688:26129\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:5241;1688:26130\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:5242\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:5242;1757:40228\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_163\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2290b4121e282ceabb4a47c.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:5242;1757:40230\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:5243\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:5243;1827:2826\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_173\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2038bcbaa25a1aacc692f17b.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:5243;1827:2828\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:5246\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:5246;1827:2937\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_187\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b1eebb9787eb8c55df6c0e6d.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:5246;1827:2939\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"1:5249\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:5249;1827:2974\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_201\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/29e8f10a1c13a4a5eadf9a93.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#3e0010)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:5249;1827:2976\">Me</p></div></div><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[54px]\" data-node-id=\"1:5250\" data-name=\"Search\"><div class=\"absolute inset-[-4px]\" data-node-id=\"1:5251\" data-name=\"BG\"><div class=\"absolute inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)]\" data-node-id=\"I1:5251;10411:17582\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:5251;10411:17583\" data-name=\"Glass Effect\"></div></div><div class=\"h-[38.552px] relative shrink-0 w-[40px]\" data-node-id=\"1:5254\" data-name=\"IP_标准\"><div class=\"absolute contents left-[-4.26px] top-[-5.96px]\" data-node-id=\"I1:5254;2:4762\"><div class=\"absolute left-[-4.26px] size-[48.663px] top-[-5.96px]\" data-node-id=\"I1:5254;223:273\" data-name=\"Neutral 2\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-cover pointer-events-none size-full\" src=\"assets/v1/149a74dacb20d6479fde5cfc.png\"/></div></div></div></div></div><div class=\"absolute bg-white content-stretch flex flex-col h-[163px] items-start left-[15px] pb-[6px] pt-[14px] px-[16px] rounded-[24px] top-[597px] w-[370px]\" data-node-id=\"1:5255\" data-name=\"Card/Suggested questions\"><div class=\"[word-break:break-word] content-stretch flex font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] gap-[6px] items-center leading-[1.4] pb-[6px] relative shrink-0 text-[13px] w-full whitespace-nowrap\" data-node-id=\"1:5256\" data-name=\"Frame\"><p class=\"font-medium relative shrink-0 text-[#b4486a]\" data-node-id=\"1:5257\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✦</p><p class=\"not-italic relative shrink-0 text-[#770523]\" data-node-id=\"1:5258\">You might also ask</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:5259\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:5260\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5261\">🍼</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:5262\">How do I keep supply up at work?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:5263\">→</p></div><div class=\"border-[#efeaec] border-b border-solid content-stretch flex gap-[10px] items-center py-[12px] relative shrink-0 w-full\" data-node-id=\"1:5264\" data-name=\"Suggested question\"><div class=\"bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[30px]\" data-node-id=\"1:5265\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5266\">🌙</p></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] min-w-px not-italic relative text-[#240f1b] text-[15px]\" data-node-id=\"1:5267\">Should I pump at night too?</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[15px] whitespace-nowrap\" data-node-id=\"1:5268\">→</p></div></div></div>",
  "5269": "<div class=\"border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:5269\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"3-4 · 今天的故事（日记页）\"><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3504f1c7cd583e7fb745b71a.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3b258f82c54531436021da9c.svg\"/></div></div><div class=\"absolute h-[52px] left-[-1px] overflow-clip top-[53px] w-[402px]\" data-node-id=\"1:5271\" data-name=\"Nav\"><div class=\"absolute left-[20px] size-[24px] top-[14px]\" data-node-id=\"1:5272\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b0369d18b0b2ed0d65b57a67.svg\"/></div><div class=\"absolute left-[358px] size-[24px] top-[14px]\" data-node-id=\"1:5274\" data-name=\"Calendar · pick any past day\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/9bd6ed79527b1af027730e30.svg\"/></div></div><div class=\"absolute content-stretch flex flex-col gap-[10px] items-start left-[15px] overflow-clip top-[99px] w-[370px]\" data-node-id=\"1:5278\" data-name=\"Content\"><div class=\"content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full\" data-node-id=\"1:5279\" data-name=\"Date picker · week strip\"><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5280\" data-name=\"Day 17\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:5281\">M</p><div class=\"bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5282\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5283\">17</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5284\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8cb1612e6afc30344945b161.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5285\" data-name=\"Day 18\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:5286\">T</p><div class=\"bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5287\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5288\">18</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5289\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8cb1612e6afc30344945b161.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5290\" data-name=\"Day 19\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:5291\">W</p><div class=\"bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5292\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[14px] whitespace-nowrap\" data-node-id=\"1:5293\">19</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5294\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8cb1612e6afc30344945b161.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5295\" data-name=\"Day 20\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[11px] whitespace-nowrap\" data-node-id=\"1:5296\">T</p><div class=\"bg-[#770523] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5297\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap\" data-node-id=\"1:5298\">20</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5299\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8cb1612e6afc30344945b161.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5300\" data-name=\"Day 21\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[11px] whitespace-nowrap\" data-node-id=\"1:5301\">F</p><div class=\"bg-[#f4f1f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5302\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[14px] whitespace-nowrap\" data-node-id=\"1:5303\">21</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5304\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c8487c8b41d543eb32ca8be3.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5305\" data-name=\"Day 22\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[11px] whitespace-nowrap\" data-node-id=\"1:5306\">S</p><div class=\"bg-[#f4f1f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5307\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[14px] whitespace-nowrap\" data-node-id=\"1:5308\">22</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5309\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c8487c8b41d543eb32ca8be3.svg\"/></div></div><div class=\"content-stretch flex flex-col gap-[4px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5310\" data-name=\"Day 23\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[11px] whitespace-nowrap\" data-node-id=\"1:5311\">S</p><div class=\"bg-[#f4f1f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]\" data-node-id=\"1:5312\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#c9c1c5] text-[14px] whitespace-nowrap\" data-node-id=\"1:5313\">23</p></div><div class=\"relative shrink-0 size-[5px]\" data-node-id=\"1:5314\" data-name=\"Story marker\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c8487c8b41d543eb32ca8be3.svg\"/></div></div></div><div class=\"bg-[#fffbf5] border border-[#f5e3df] border-solid content-stretch drop-shadow-[0px_6px_9px_rgba(120,5,36,0.07)] flex flex-col gap-[12px] items-start pb-[16px] pl-[20px] pr-[18px] pt-[20px] relative rounded-[20px] shrink-0 w-full\" data-node-id=\"1:5315\" data-name=\"Diary page · Nov 20\"><div class=\"content-stretch flex gap-[8px] items-end relative shrink-0 w-full\" data-node-id=\"1:5316\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[22px] whitespace-nowrap\" data-node-id=\"1:5317\">Day 41 with Bonnie</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5318\" data-name=\"Frame\"></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[10.5px] whitespace-nowrap\" data-node-id=\"1:5319\">ME, TODAY</p><div class=\"content-stretch flex gap-[6px] items-center relative shrink-0\" data-node-id=\"1:5320\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[1.4] relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:5321\">I felt</p><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5322\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[12px] whitespace-nowrap\" data-node-id=\"1:5323\">🥱 tired</p></div><div class=\"bg-[#fff1f3] border border-[#f2b8c3] border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5324\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:5325\">🥰 full of love</p></div></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:5326\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[26px] min-w-full relative shrink-0 text-[#240f1b] text-[16px] w-[min-content]\" data-node-id=\"1:5327\">“Barely slept again. But when she smiled at me at 3 PM, I forgot all of it.”</p><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[23px] w-[320px]\" data-node-id=\"1:5328\" data-name=\"Rule\"></div><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[49px] w-[320px]\" data-node-id=\"1:5329\" data-name=\"Rule\"></div></div><div class=\"[word-break:break-word] content-stretch flex gap-[6px] items-center leading-[1.4] relative shrink-0 whitespace-nowrap\" data-node-id=\"1:5330\" data-name=\"Frame\"><p class=\"font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic relative shrink-0 text-[#9f969b] text-[11px]\" data-node-id=\"1:5331\">— you, 3:20 PM</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium relative shrink-0 text-[#770523] text-[11.5px]\" data-node-id=\"1:5332\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✎ Add a line</p></div><div class=\"bg-[#f2dcd8] h-px relative shrink-0 w-full\" data-node-id=\"1:5333\" data-name=\"Rectangle\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[10.5px] whitespace-nowrap\" data-node-id=\"1:5334\">BONNIE, TODAY</p><div class=\"content-stretch flex gap-[12px] items-start relative shrink-0 w-full\" data-node-id=\"1:5335\" data-name=\"Frame\"><div class=\"flex h-[123.281px] items-center justify-center relative shrink-0 w-[110.033px]\" data-node-id=\"1:5336\"><div class=\"flex-none rotate-3\"><div class=\"h-[118px] overflow-clip relative w-[104px]\" data-name=\"Polaroid · first smile 3:15 PM (photo placeholder)\"><div class=\"absolute inset-[0.85%_0.96%]\" data-node-id=\"1:5337\" data-name=\"Vector\"><div class=\"absolute inset-[-0.43%_-0.49%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/caefe5e20598616088930e0e.svg\"/></div></div><div class=\"absolute inset-[6.78%_7.69%_23.73%_7.69%]\" data-node-id=\"1:5338\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c88e6765d023156415d2cf4d.svg\"/></div><div class=\"absolute inset-[52.54%_13.46%_23.73%_13.46%]\" data-node-id=\"1:5339\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7f3f964a87781d2f9596bd32.svg\"/></div><div class=\"absolute inset-[31.36%_31.73%_36.44%_31.73%]\" data-node-id=\"1:5340\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/27198f542409fc91d0f857b4.svg\"/></div><div class=\"absolute inset-[44.92%_40.87%_53.5%_41.35%]\" data-node-id=\"1:5341\" data-name=\"Vector\"><div class=\"absolute inset-[-48%_-4.86%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/ea6c0c956f5e17f52772a315.svg\"/></div></div><div class=\"absolute inset-[53.39%_43.27%_43.75%_43.27%]\" data-node-id=\"1:5342\" data-name=\"Vector\"><div class=\"absolute inset-[-32.59%_-7.86%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/addf199cda8c6885c8cf18eb.svg\"/></div></div><div class=\"absolute bottom-[72.88%] left-3/4 right-[9.62%] top-[15.47%]\" data-node-id=\"1:5343\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/559c946fe9df745d9773b458.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Inter:Italic&#x27;] font-normal inset-[82.63%_8.65%_8.05%_8.65%] italic leading-[normal] text-[#5b4951] text-[9.5px] text-center whitespace-nowrap\" data-node-id=\"1:5344\">her first smile back</p></div></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative\" data-node-id=\"1:5345\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[11px] whitespace-nowrap\" data-node-id=\"1:5346\">A first ✨ · 3:15 PM</p><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#240f1b] text-[17px] w-[min-content]\" data-node-id=\"1:5347\">She smiled back at you.</p><div class=\"content-start flex flex-wrap gap-[6px] items-start relative shrink-0 w-full\" data-node-id=\"1:5348\" data-name=\"Frame\"><div class=\"bg-[#cfdccb] content-stretch flex items-start px-[10px] py-[5px] relative rounded-[8px] shrink-0\" data-node-id=\"1:5349\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#2a1a20] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:5350\">🌱 +5 oz</p></div><div class=\"bg-[#d9cfe6] content-stretch flex items-start px-[10px] py-[5px] relative rounded-[8px] shrink-0\" data-node-id=\"1:5351\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#2a1a20] text-[11.5px] whitespace-nowrap\" data-node-id=\"1:5352\">🌙 4h 10m sleep</p></div></div></div></div><div class=\"[word-break:break-word] bg-[#fff1f3] content-stretch flex gap-[8px] items-start leading-[1.4] px-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full\" data-node-id=\"1:5353\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] not-italic relative shrink-0 text-[#b4486a] text-[13px] whitespace-nowrap\" data-node-id=\"1:5354\">♥</p><p class=\"flex-[1_0_0] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic min-w-px relative text-[#5b4951] text-[12.5px]\" data-node-id=\"1:5355\">Every ounce came from you. Rest tonight. — Cozie</p></div></div><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0\" data-node-id=\"1:5356\" data-name=\"Follow-up prompts\"><div class=\"bg-[#770523] content-stretch flex items-start px-[14px] py-[9px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5357\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium leading-[1.4] relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:5358\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✎ Write today’s feeling</p></div><div class=\"bg-white border border-[#ffdde1] border-solid content-stretch flex items-start px-[14px] py-[9px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5359\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5360\">Share with cozie</p></div></div><div class=\"content-stretch flex items-center overflow-clip pt-[4px] px-[4px] relative shrink-0 w-full\" data-node-id=\"1:5361\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5362\">8:00 PM daily · Change</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5363\" data-name=\"Spacer\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5364\">Turn off</p></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div>",
  "5437": "<div class=\"bg-[#f8f4ee] border border-[#e9e8e7] border-solid overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:5437\" data-name=\"3-1 · 外部提醒（App 首页 · Cozie 入口气泡）\"><div class=\"absolute h-[620px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:5438\" data-name=\"Background · 参考首页 image 209（模糊渐变）\"><div class=\"absolute inset-[-20.97%_-21.89%_0_-22.39%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/d059d4650144c6e90b7a87d7.svg\"/></div></div><div class=\"absolute h-[54px] left-[-1px] top-[-1px] w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ed43bda83e2aa70a333ec418.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/56fcee9b1509d42eb4609e3f.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[15px] overflow-clip rounded-[22px] size-[44px] top-[61px]\" data-node-id=\"1:5443\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:5444\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/b4470c8a87a30af92d3a2406.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[341px] overflow-clip rounded-[22px] size-[44px] top-[61px]\" data-node-id=\"1:5450\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:5451\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/4ee5ed07201fe35310576849.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[96px] overflow-clip top-[72px]\" data-node-id=\"1:5454\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:5455\" data-name=\"Ellipse\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/28a28c86c023354e138fc040.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[17px] whitespace-nowrap\" data-node-id=\"1:5456\">Hi, Clare and Bonnie</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#9f969b] text-[10px] whitespace-nowrap\" data-node-id=\"1:5457\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">⌃⌄</p></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] left-[130px] not-italic text-[#770523] text-[15px] top-[191px] whitespace-pre\" data-node-id=\"1:5458\">‹   Today, Nov 20th   ›</p><div class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[0] left-[200px] text-[#770523] text-[40px] text-center top-[225px] whitespace-nowrap\" data-node-id=\"1:5459\"><p class=\"leading-[1.1] mb-0\">Postpartum</p><p class=\"leading-[1.1]\">Week 6</p></div><div class=\"absolute bg-[rgba(255,255,255,0.75)] content-stretch flex flex-col gap-[12px] items-start left-[15px] overflow-clip pb-[16px] rounded-[24px] top-[375px] w-[370px]\" data-node-id=\"1:5460\" data-name=\"Card/For you\"><div class=\"content-stretch flex gap-[20px] items-center overflow-clip pt-[10px] px-[16px] relative shrink-0 w-full\" data-node-id=\"1:5461\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[30px]\" data-node-id=\"1:5462\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/53e0dc869ccfacff7d4c7ae1.svg\"/></div><div class=\"content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0\" data-node-id=\"1:5474\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:5475\">For You</p><div class=\"bg-[#240f1b] h-[2px] relative shrink-0 w-[48px]\" data-node-id=\"1:5476\" data-name=\"Rectangle\"></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:5477\">Baby Care</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[16px] whitespace-nowrap\" data-node-id=\"1:5478\">Breastfeeding</p></div><div class=\"bg-[#efeaec] h-px relative shrink-0 w-full\" data-node-id=\"1:5479\" data-name=\"Rectangle\"></div><div class=\"[word-break:break-word] content-stretch flex flex-col font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] gap-[6px] items-start leading-[1.4] not-italic overflow-clip px-[18px] relative shrink-0 text-[#240f1b] text-[15px] w-full\" data-node-id=\"1:5480\" data-name=\"Frame\"><p class=\"relative shrink-0 w-full\" data-node-id=\"1:5481\">• Growth spurts often show up around 6 weeks — frequent feeds are normal.</p><p class=\"relative shrink-0 w-full\" data-node-id=\"1:5482\">• Rest when you can; your recovery matters as much as hers.</p></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] left-[25px] not-italic text-[#240f1b] text-[18px] top-[570px] whitespace-nowrap\" data-node-id=\"1:5483\">Daily Check-ins</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] left-[317px] not-italic text-[#9f969b] text-[15px] top-[572px] whitespace-nowrap\" data-node-id=\"1:5484\">View all ›</p><div class=\"absolute bg-gradient-to-b content-stretch flex flex-col from-[#f7d9df] gap-[6px] items-center justify-center left-[15px] overflow-clip pb-[14px] pt-[18px] px-[8px] rounded-[24px] to-white top-[608px] w-[124px]\" data-node-id=\"1:5485\" data-name=\"Check-in/Pump\"><div class=\"relative shrink-0 size-[36px]\" data-node-id=\"1:5486\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/e32043fed582a635804a52f6.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#b4486a] text-[16px] whitespace-nowrap\" data-node-id=\"1:5490\">Pump</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#b4486a] text-[13px] whitespace-nowrap\" data-node-id=\"1:5491\">1h 30m ago</p></div><div class=\"absolute bg-gradient-to-b content-stretch flex flex-col from-[#dcebdd] gap-[6px] items-center justify-center left-[149px] overflow-clip pb-[14px] pt-[18px] px-[8px] rounded-[24px] to-white top-[608px] w-[124px]\" data-node-id=\"1:5492\" data-name=\"Check-in/Feeding\"><div class=\"relative shrink-0 size-[36px]\" data-node-id=\"1:5493\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1b6ee61ca2c6eb6e0d965227.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#3e7a55] text-[16px] whitespace-nowrap\" data-node-id=\"1:5496\">Feeding</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#3e7a55] text-[13px] whitespace-nowrap\" data-node-id=\"1:5497\">1h 30m ago</p></div><div class=\"absolute bg-gradient-to-b content-stretch flex flex-col from-[#f5e8c9] gap-[6px] items-center justify-center left-[283px] overflow-clip pb-[14px] pt-[18px] px-[8px] rounded-[24px] to-white top-[608px] w-[124px]\" data-node-id=\"1:5498\" data-name=\"Check-in/Supplement\"><div class=\"relative shrink-0 size-[36px]\" data-node-id=\"1:5499\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a3b61559d3ed4714693a5550.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#a96c22] text-[16px] whitespace-nowrap\" data-node-id=\"1:5502\">Supplement</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#a96c22] text-[13px] whitespace-nowrap\" data-node-id=\"1:5503\">1h 30m ago</p></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] left-[25px] not-italic text-[#240f1b] text-[18px] top-[766px] whitespace-nowrap\" data-node-id=\"1:5504\">Reminders</p><div class=\"absolute bg-white content-stretch flex gap-[12px] items-center left-[15px] overflow-clip p-[18px] rounded-[24px] top-[802px] w-[370px]\" data-node-id=\"1:5505\" data-name=\"Reminder row\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:5506\" data-name=\"Ellipse\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a2baf12235cba27a9a02b5f0.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[16px] whitespace-nowrap\" data-node-id=\"1:5507\">Evening pump · 9:00 PM</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5508\" data-name=\"Frame\"></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5509\">Today</p></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:46\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"1:47\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"1:48\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"1:49\" data-name=\"Glass Effect\"></div></div><div class=\"absolute bg-[#f0eeef] h-[54px] left-[25px] rounded-[100px] top-[16px] w-[80px]\" data-node-id=\"1:50\" data-name=\"Selection · Home\"></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"1:51\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/973b9021dc204deb1917a275.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"1:52\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"1:53\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"1:54\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"1:55\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"1:56\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"1:57\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#770523] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"1:58\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"1:59\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"1:60\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"1:61\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"1:62\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"1:63\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"1:64\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"1:65\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"1:66\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/69633d4c2a2b5ede20bebc44.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"1:67\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div><div class=\"absolute bg-[#fffbf5] content-stretch drop-shadow-[0px_10px_14px_rgba(120,5,36,0.16)] flex flex-col gap-[10px] items-start left-[98px] pb-[12px] pl-[16px] pr-[14px] pt-[14px] rounded-[22px] top-[661px] w-[272px]\" data-node-id=\"1:5512\" data-name=\"Popover/Cozie nudge\"><div class=\"content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:5513\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5514\">Cozie</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#9f969b] text-[12px] whitespace-nowrap\" data-node-id=\"1:5515\">· just now</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5516\" data-name=\"Frame\"></div><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:5517\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2f7380baad8add385b3c4154.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[1.25] relative shrink-0 text-[#240f1b] text-[18px] w-full\" data-node-id=\"1:5519\">9 feeds since 7 AM</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[14px] w-full\" data-node-id=\"1:5520\">Growth-spurt week. Check she’s getting enough?</p></div><div class=\"absolute h-[12px] left-[336px] top-[776px] w-[22px]\" data-node-id=\"1:5521\" data-name=\"Popover tail\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c22115eb9c371ec75da02ec1.svg\"/></div><div class=\"absolute left-[362px] size-[12px] top-[791px]\" data-node-id=\"1:5523\" data-name=\"Badge\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/ea092c7f6984850b03af3a55.svg\"/></div></div>",
  "5542": "<div class=\"bg-white overflow-clip relative rounded-[44px] size-full\" data-node-id=\"1:5542\" data-name=\"3-0 · 侧边栏：Diary 入口\"><div class=\"absolute border border-[#e9e8e7] border-solid h-[874px] left-[310px] overflow-clip rounded-[48px] shadow-[-6px_0px_24px_0px_rgba(36,15,26,0.12)] top-0 w-[402px]\" data-node-id=\"1:5543\" style=\"background-image:linear-gradient(180deg, rgb(255, 217, 223) 0%, rgba(255, 244, 245, 0) 42%), linear-gradient(90deg, rgb(249, 247, 245) 0%, rgb(249, 247, 245) 100%)\" data-name=\"Chat (pushed)\"><div class=\"absolute h-[52px] left-[-1px] top-[57px] w-[402px]\" data-node-id=\"1:13\" data-name=\"Shell/Top bar\"><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[16px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:14\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:15\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6fee404c446d3b084ab6df02.svg\"/></div></div><div class=\"absolute bg-[rgba(255,255,255,0.7)] border border-solid border-white left-[342px] overflow-clip rounded-[22px] shadow-[0px_4px_12px_0px_rgba(120,5,36,0.08)] size-[44px] top-[4px]\" data-node-id=\"1:17\" data-name=\"Frame\"><div class=\"absolute left-[9px] size-[24px] top-[9px]\" data-node-id=\"1:18\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/21c907ccecc21f407d610102.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[107.5px] overflow-clip top-[13px]\" data-node-id=\"1:21\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[26px]\" data-node-id=\"1:22\" data-name=\"Ellipse\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fdbe17ad4e86c550f53fdee5.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[normal] not-italic relative shrink-0 text-[#240f1b] text-[17px] whitespace-nowrap\" data-node-id=\"1:23\">Clare and Bonnie</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] font-normal leading-[normal] relative shrink-0 text-[#9f969b] text-[10px] whitespace-nowrap\" data-node-id=\"1:24\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">⌃⌄</p></div></div><div class=\"absolute content-stretch flex flex-col gap-[14px] items-start left-[15px] top-[123px] w-[370px]\" data-node-id=\"1:5546\" data-name=\"Content\"><div class=\"content-stretch flex flex-col items-start overflow-clip relative shrink-0\" data-node-id=\"1:5547\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal leading-[1.4] relative shrink-0 text-[#240f1b] text-[28px] whitespace-nowrap\" data-node-id=\"1:5548\">Good morning, Clare</p></div><div class=\"bg-white border border-[#ffdde1] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[16px] py-[14px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:5549\" data-name=\"Insight message\"><div class=\"content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-full\" data-node-id=\"1:5550\" data-name=\"Frame\"><div class=\"relative shrink-0 size-[16px]\" data-node-id=\"1:5551\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/47e8935c506dcbfe8a991081.svg\"/></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[12px] whitespace-nowrap\" data-node-id=\"1:5554\">Insight · 7:02 AM</p><div class=\"flex-[1_0_0] h-px min-w-px relative\" data-node-id=\"1:5555\" data-name=\"Spacer\"></div><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:5556\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/67dcc0ad840fe22445c50d5a.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#240f1b] text-[15px] w-[min-content]\" data-node-id=\"1:5558\">Your pumping found its rhythm — 6 sessions a day, about 3h apart.</p><div class=\"content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0\" data-node-id=\"1:5559\" data-name=\"Frame\"><div class=\"bg-[#ffdde1] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5560\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5561\">Why?</p></div><div class=\"bg-[#fff1f3] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5562\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#5b4951] text-[13px] whitespace-nowrap\" data-node-id=\"1:5563\">Fewer like this</p></div></div></div><div class=\"bg-[#fffbf5] border border-[#f5e3df] border-solid content-stretch drop-shadow-[0px_6px_9px_rgba(120,5,36,0.08)] flex flex-col gap-[12px] items-start pb-[18px] pt-[20px] px-[20px] relative rounded-[24px] shrink-0 w-full\" data-node-id=\"1:5564\" data-name=\"Card/Daily brief · diary page\"><div class=\"absolute flex h-[91.275px] items-center justify-center left-[271px] top-[5.26px] w-[82.375px]\" data-node-id=\"1:5565\"><div class=\"-rotate-6 flex-none\"><div class=\"h-[84px] overflow-clip relative w-[74px]\" data-name=\"Polaroid · today (photo placeholder)\"><div class=\"absolute inset-[1.19%_1.35%]\" data-node-id=\"1:5566\" data-name=\"Vector\"><div class=\"absolute inset-[-0.61%_-0.69%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/968bb58d78b95c31c06a6d8f.svg\"/></div></div><div class=\"absolute bottom-1/4 left-[9.46%] right-[9.46%] top-[8.33%]\" data-node-id=\"1:5567\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/a5dcaef4407df50f96094e6d.svg\"/></div><div class=\"absolute inset-[30.95%_31.08%_35.71%_31.08%]\" data-node-id=\"1:5568\" data-name=\"Vector\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49750f50c71ebbb15110b38a.svg\"/></div><div class=\"absolute inset-[44.05%_40.54%_54.17%_40.54%]\" data-node-id=\"1:5569\" data-name=\"Vector\"><div class=\"absolute inset-[-53.33%_-5.71%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/2a2191770bf2f9e33b85885c.svg\"/></div></div><div class=\"absolute inset-[53.57%_41.89%_43.75%_44.59%]\" data-node-id=\"1:5570\" data-name=\"Vector\"><div class=\"absolute inset-[-40%_-9%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f814e3536c71be59ff204eb8.svg\"/></div></div><div class=\"absolute inset-[18.45%_62.16%_76.19%_18.92%]\" data-node-id=\"1:5571\" data-name=\"Vector\"><div class=\"absolute inset-[-22.22%_-7.14%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a64f973c9a62e32083e92122.svg\"/></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Inter:Regular&#x27;] font-normal inset-[80.95%_19.59%_7.14%_19.59%] leading-[normal] not-italic text-[#9f969b] text-[8px] text-center whitespace-nowrap\" data-node-id=\"1:5572\">4h of sleep!</p></div></div></div><div class=\"[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[1.4] pr-[80px] relative shrink-0 w-full\" data-node-id=\"1:5573\" data-name=\"Frame\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] not-italic relative shrink-0 text-[#9f969b] text-[10.5px] whitespace-nowrap\" data-node-id=\"1:5574\">NOV 20</p><p class=\"font-[&#x27;Source_Serif_4:Regular&#x27;] font-normal min-w-full relative shrink-0 text-[#240f1b] text-[22px] w-[min-content]\" data-node-id=\"1:5575\">Day 41 with Bonnie</p></div><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:5576\" data-name=\"Diary entry · ruled\"><p class=\"[word-break:break-word] font-[&#x27;Source_Serif_4:Italic&#x27;] font-normal italic leading-[26px] relative shrink-0 text-[#3a2530] text-[15.5px] w-[240px]\" data-node-id=\"1:5577\">Her longest sleep yet — 4 hours. You still hummed to her at 7 AM. ♥</p><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[23px] w-[330px]\" data-node-id=\"1:5578\" data-name=\"Rule\"></div><div class=\"absolute bg-[#f2dcd8] h-px left-0 top-[49px] w-[330px]\" data-node-id=\"1:5579\" data-name=\"Rule\"></div></div><div class=\"content-stretch flex flex-col gap-[8px] items-start pt-[4px] relative shrink-0 w-full\" data-node-id=\"1:5580\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5581\">How are you today?</p><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0\" data-node-id=\"1:5582\" data-name=\"Frame\"><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5583\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5584\">🥱 Tired</p></div><div class=\"bg-[#fff1f3] border border-[#f2b8c3] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5585\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5586\">🥰 Happy</p></div><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5587\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#240f1b] text-[13px] whitespace-nowrap\" data-node-id=\"1:5588\">😟 Worried</p></div></div></div><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0\" data-node-id=\"1:5589\" data-name=\"Frame\"><div class=\"bg-[#770523] content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5590\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium leading-[1.4] relative shrink-0 text-[13px] text-white whitespace-nowrap\" data-node-id=\"1:5591\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">✎ Write a line</p></div><div class=\"bg-white border border-[#f5e3df] border-solid content-stretch flex items-start px-[12px] py-[7px] relative rounded-[100px] shrink-0\" data-node-id=\"1:5592\" data-name=\"Chip\"><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] leading-[1.4] not-italic relative shrink-0 text-[#770523] text-[13px] whitespace-nowrap\" data-node-id=\"1:5593\">Today’s story ›</p></div></div></div></div><div class=\"absolute bg-white drop-shadow-[0px_6px_9px_rgba(36,15,26,0.06)] h-[52px] left-[15px] rounded-[26px] top-[723px] w-[370px]\" data-node-id=\"1:39\" data-name=\"Shell/Input bar\"><div class=\"absolute left-[16px] size-[22px] top-[15px]\" data-node-id=\"1:40\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/fcec1c14dcc2600e620a8f14.svg\"/></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[48px] not-italic text-[#9f969b] text-[16px] top-[15px] whitespace-nowrap\" data-node-id=\"1:42\">Chat with Cozie</p><div class=\"absolute left-[332px] size-[22px] top-[15px]\" data-node-id=\"1:43\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/d0659a2030123ffff9b07171.svg\"/></div></div><div class=\"absolute h-[95px] left-[-1px] top-[778px] w-[402px]\" data-node-id=\"1:5599\" data-name=\"Shell/Tab bar · Liquid glass（同 Cozie-AI-Design 7582:58692）\"><div class=\"absolute h-[62px] left-[21px] top-[12px] w-[290px]\" data-node-id=\"I1:5599;88:2194\" data-name=\"Liquid Glass · Tab pill\"><div class=\"absolute h-[62px] left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] top-0 w-[290px]\" data-node-id=\"I1:5599;88:2195\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute h-[62px] left-0 rounded-[1000px] top-0 w-[290px]\" data-node-id=\"I1:5599;88:2196\" data-name=\"Glass Effect\"></div></div><div class=\"absolute h-[20.5px] left-[55px] top-[24.75px] w-[19.5px]\" data-node-id=\"I1:5599;88:2198\" data-name=\"Icon/Home\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/6099c589248c1cddeb26951d.svg\"/></div><div class=\"absolute h-[20px] left-[123.25px] top-[25px] w-[18px]\" data-node-id=\"I1:5599;88:2199\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-3.75%_-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/81629c95a8a3d1693c9caee7.svg\"/></div></div><div class=\"absolute h-[6.219px] left-[128.75px] top-[33px] w-[6.656px]\" data-node-id=\"I1:5599;88:2200\" data-name=\"Icon/Device\"><div class=\"absolute inset-[-12.06%_-11.27%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/f6c5a7b9d7fc46710f3637e1.svg\"/></div></div><div class=\"absolute left-[190.75px] size-[18px] top-[26px]\" data-node-id=\"I1:5599;88:2201\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.17%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/863710442acb0c4e357aeb99.svg\"/></div></div><div class=\"absolute left-[190.52px] size-[18.46px] top-[25.77px]\" data-node-id=\"I1:5599;88:2202\" data-name=\"Icon/Community\"><div class=\"absolute inset-[-4.06%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/3beab201ae7516313675abbd.svg\"/></div></div><div class=\"absolute h-[11px] left-[261.97px] top-[25.5px] w-[10.56px]\" data-node-id=\"I1:5599;88:2203\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-6.82%_-7.1%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/a17a2f866ba0031fc65ab8a9.svg\"/></div></div><div class=\"absolute h-[8.5px] left-[259.09px] top-[36.5px] w-[16.32px]\" data-node-id=\"I1:5599;88:2204\" data-name=\"Icon/Me\"><div class=\"absolute inset-[-8.82%_-4.62%_-8.82%_-4.63%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/b810f052d7d720d7d1bc23f2.svg\"/></div></div><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[64.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5599;88:2205\">Home</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[132.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5599;88:2206\">Device</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[199.75px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5599;88:2207\">Community</p><p class=\"-translate-x-1/2 [word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] h-[12px] leading-[12px] left-[267.25px] not-italic text-[#3e0010] text-[10px] text-center top-[50px] tracking-[0.2px] w-[59.5px]\" data-node-id=\"I1:5599;88:2208\">Me</p><div class=\"absolute left-[319px] size-[62px] top-[12px]\" data-node-id=\"I1:5599;88:2209\" data-name=\"Cozie AI entry (IP)\"><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:5599;88:2210\" data-name=\"Liquid Glass · IP\"><div class=\"absolute left-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#d0d0d0,-1.25px_0px_0px_-0.75px_#d0d0d0,0px_0px_0px_0.5px_#e8e8e8,0px_8px_15px_0px_rgba(0,0,0,0.02)] size-[62px] top-0\" data-node-id=\"I1:5599;88:2211\" data-name=\"Fill + Shadow\"><div aria-hidden=\"true\" class=\"absolute inset-0 pointer-events-none rounded-[1000px]\"><div class=\"absolute inset-0 rounded-[1000px]\" style=\"background-image:linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)\"></div><div class=\"absolute bg-[rgba(68,68,68,0.6)] inset-0 mix-blend-plus-lighter rounded-[1000px]\"></div><div class=\"absolute bg-[rgba(248,248,248,0.2)] inset-0 mix-blend-luminosity rounded-[1000px]\"></div></div></div><div class=\"absolute left-0 rounded-[1000px] size-[62px] top-0\" data-node-id=\"I1:5599;88:2212\" data-name=\"Glass Effect\"></div></div><div class=\"absolute left-0 size-[62px] top-0\" data-node-id=\"I1:5599;88:2213\" data-name=\"IP active ring\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/968a8b5a24aa38e01f6798d0.svg\"/></div><div class=\"absolute left-[11px] size-[40px] top-[10.5px]\" data-node-id=\"I1:5599;88:2214\" data-name=\"IP_标准\"><img alt=\"\" class=\"absolute inset-0 max-w-none object-contain pointer-events-none size-full\" src=\"assets/v1/8e99f3c102981aa7022d742e.png\"/></div></div></div><div class=\"absolute h-[20px] left-[-1px] top-[853px] w-[402px]\" data-node-id=\"1:68\" data-name=\"Shell/Home indicator\"><div class=\"absolute bg-[#240f1b] h-[5px] left-[131px] rounded-[3px] top-[8px] w-[140px]\" data-node-id=\"1:69\" data-name=\"Rectangle\"></div></div></div><div class=\"absolute h-[54px] left-0 top-0 w-[402px]\" data-node-id=\"1:2\" data-name=\"Shell/Status bar\"><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[normal] left-[52px] not-italic text-[#240f1b] text-[17px] top-[18px] whitespace-nowrap\" data-node-id=\"1:3\">9:41</p><div class=\"absolute h-[12px] left-[292px] top-[22px] w-[18px]\" data-node-id=\"1:4\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/2ee0382c65970755ccb4d406.svg\"/></div><div class=\"absolute h-[13px] left-[338px] top-[21px] w-[28px]\" data-node-id=\"1:9\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/03666ef01615ef62cbcb54d3.svg\"/></div></div><p class=\"[word-break:break-word] absolute font-[&#x27;Exposure[-10]:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[24px] top-[152px] whitespace-nowrap\" data-node-id=\"1:5602\">History</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#9f969b] text-[14px] top-[200px] whitespace-nowrap\" data-node-id=\"1:5603\">Today</p><div class=\"absolute bg-[#f0eeef] h-[44px] left-[8px] rounded-[12px] top-[226px] w-[294px]\" data-node-id=\"1:5604\" data-name=\"Rectangle\"></div><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[237px] whitespace-nowrap\" data-node-id=\"1:5605\">Sleep needs help</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[252px] not-italic text-[#9f969b] text-[14px] top-[239px] whitespace-nowrap\" data-node-id=\"1:5606\">10:00</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[281px] whitespace-nowrap\" data-node-id=\"1:5607\">Logging pumping, feeding</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[253px] not-italic text-[#9f969b] text-[14px] top-[283px] whitespace-nowrap\" data-node-id=\"1:5608\">13:00</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[325px] whitespace-nowrap\" data-node-id=\"1:5609\">Lactation plan, more milk</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[253px] not-italic text-[#9f969b] text-[14px] top-[327px] whitespace-nowrap\" data-node-id=\"1:5610\">15:00</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[369px] whitespace-nowrap\" data-node-id=\"1:5611\">Check this week milk data</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[249px] not-italic text-[#9f969b] text-[14px] top-[371px] whitespace-nowrap\" data-node-id=\"1:5612\">20:00</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#9f969b] text-[14px] top-[426px] whitespace-nowrap\" data-node-id=\"1:5613\">Earlier</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[463px] whitespace-nowrap\" data-node-id=\"1:5614\">Sleep needs help</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[251px] not-italic text-[#9f969b] text-[14px] top-[465px] whitespace-nowrap\" data-node-id=\"1:5615\">08-12</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[507px] whitespace-nowrap\" data-node-id=\"1:5616\">Logging pumping, feeding</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[251px] not-italic text-[#9f969b] text-[14px] top-[509px] whitespace-nowrap\" data-node-id=\"1:5617\">08-12</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[24px] not-italic text-[#240f1b] text-[16px] top-[551px] whitespace-nowrap\" data-node-id=\"1:5618\">Check this week milk data</p><p class=\"[word-break:break-word] absolute font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] left-[251px] not-italic text-[#9f969b] text-[14px] top-[553px] whitespace-nowrap\" data-node-id=\"1:5619\">08-13</p><div class=\"[word-break:break-word] absolute bg-[#770523] content-stretch flex gap-[8px] h-[48px] items-center leading-[normal] left-[24px] overflow-clip px-[16px] rounded-[99px] text-white top-[792px] w-[128px] whitespace-nowrap\" data-node-id=\"1:5620\" data-name=\"New Chat\"><p class=\"font-[&#x27;Aeonik_Soft_Pro:Medium&#x27;] font-medium relative shrink-0 text-[18px]\" data-node-id=\"1:5621\" style=\"font-variation-settings:&quot;CTGR&quot; 0, &quot;wdth&quot; 100\">⊕</p><p class=\"font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] not-italic relative shrink-0 text-[14px]\" data-node-id=\"1:5622\">New Chat</p></div><div class=\"absolute bg-white left-[238px] overflow-clip rounded-[24px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] size-[48px] top-[792px]\" data-node-id=\"1:5623\" data-name=\"Settings\"><div class=\"absolute left-[14px] size-[20px] top-[14px]\" data-node-id=\"1:5624\" data-name=\"settings\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/de1198f00ba887edf9ddeded.svg\"/></div></div><div class=\"absolute content-stretch flex gap-[12px] h-[48px] items-center left-[8px] overflow-clip px-[16px] rounded-[12px] top-[72px] w-[294px]\" data-node-id=\"1:5627\" data-name=\"Diary entry\"><div class=\"relative shrink-0 size-[22px]\" data-node-id=\"1:5628\" data-name=\"Icon/Diary\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/8f70356022ee6e4eb0676d29.svg\"/></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] min-w-px not-italic relative text-[#240f1b] text-[16px]\" data-node-id=\"1:5632\">My Diary</p><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[normal] not-italic relative shrink-0 text-[#9f969b] text-[18px] whitespace-nowrap\" data-node-id=\"1:5633\">›</p></div><div class=\"absolute bg-[#efeaec] h-px left-[24px] top-[132px] w-[270px]\" data-node-id=\"1:5634\" data-name=\"Divider\"></div></div>",
  "6093": "<div class=\"bg-[var(--colors-backgrouds-primary,black)] relative size-full\" data-node-id=\"1:6093\" data-name=\"Frame\"><div class=\"-translate-x-1/2 absolute content-stretch drop-shadow-[0px_8px_30px_rgba(0,0,0,0.05)] flex gap-[8px] h-[52px] items-center left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-715px] mask-size-[402px_874px] overflow-clip pl-[16px] pr-[8px] py-[15px] rounded-[32px] top-[715px] w-[370px]\" data-node-id=\"1:6109\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Input Bar\"><div class=\"absolute h-[52px] left-0 rounded-[100px] top-0 w-[370px]\" data-node-id=\"1:6110\" data-name=\"BG · iOS Dark\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:6110;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:6110;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"1:6111\" data-name=\"Icon_Add&amp;Remove / Add01Icon\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/49eaed1521459b14f21a14ba.svg\"/></div><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] min-w-px not-italic relative text-[16px] text-[color:var(--colors-text-color-text-secondary,#938e93)] tracking-[0.32px]\" data-node-id=\"1:6112\">Chat with Cozie</p><div class=\"content-stretch flex items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"1:6113\"><div class=\"relative shrink-0 size-[20px]\" data-node-id=\"1:6114\" data-name=\"mic-02\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/848b915f7c45f4cc6af74eea.svg\"/></div></div></div><div class=\"absolute content-stretch flex gap-[8px] items-center left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-663px] mask-size-[402px_874px] top-[663px]\" data-node-id=\"1:6121\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"backdrop-blur-[10px] bg-[var(--colors-brands-mom-300,#804c54)] content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:6130\"><div class=\"overflow-clip relative shrink-0 size-[18px]\" data-node-id=\"1:6131\" data-name=\"Icon Container\"><div class=\"absolute flex items-center justify-center left-[0.75px] size-[19.092px] top-[-1.5px]\" data-node-id=\"I1:6131;3837:75511\"><div class=\"flex-none rotate-45\"><div class=\"h-[16.5px] relative w-[10.5px]\"><div class=\"absolute inset-[-3.42%_-3.9%_-3.42%_-3.91%]\"><img alt=\"\" class=\"block max-w-none size-full\" src=\"assets/v1/33b675a77e1e0c5d144cd637.svg\"/></div></div></div></div></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-brands-mom-900,#fff1f3)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:6132\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Lactation Plan</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] border border-[var(--colors-text-color-text-inverse,#1c1c1e)] border-solid content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:6133\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:6134\" data-name=\"audio-wave-01\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/1febb892f16a9a5d11103920.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:6143\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">Voice Log</p></div></div><div class=\"backdrop-blur-[10px] bg-[var(--colors-backgrouds-secondary,#1c1c1e)] border border-[var(--colors-text-color-text-inverse,#1c1c1e)] border-solid content-stretch flex gap-[6px] h-[40px] items-center px-[12px] relative rounded-[100px] shrink-0\" data-node-id=\"1:6153\"><div class=\"relative shrink-0 size-[18px]\" data-node-id=\"1:6154\" data-name=\"Icon / Moon 3\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/651f059acaea4cb5ad101e3a.svg\"/></div><div class=\"[word-break:break-word] flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--colors-text-color-text-tertiary,#676267)] text-[length:var(--typography-bodym-regular-size,14px)] text-center tracking-[0.28px] whitespace-nowrap\" data-node-id=\"1:6157\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">BB Sleep Forecast</p></div></div></div><div class=\"absolute bottom-0 content-stretch flex items-end justify-center left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-779px] mask-size-[402px_874px] pb-[25px] pt-[16px] px-[25px] w-[402px]\" data-node-id=\"1:6168\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Tab Bar\"><div class=\"content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[2px] relative\" data-node-id=\"I1:6168;1638:30817\" data-name=\"Tab Bar Buttons\"><div class=\"-translate-x-1/2 -translate-y-1/2 absolute h-[62px] left-1/2 top-1/2 w-[360px]\" data-node-id=\"I1:6168;1638:30818\" data-name=\"Liquid Glass - Small\"><div class=\"absolute bg-[var(--colors-grays-150,#2e2c2e)] inset-0 rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:6168;1638:30818;1688:26138\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:6168;1638:30818;1688:26139\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:6168;1638:30819\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:6168;1638:30819;1761:40492\" data-name=\"Tab image3\"><div class=\"relative shrink-0 size-[24px]\" id=\"node-1_166\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/79fc1f8d6f6c08afb9784ac2.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:6168;1638:30819;1761:40494\">Home</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:6168;1638:30820\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:6168;1638:30820;1827:3371\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6168;1638:30820;1827:3372\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3810c84229f5571fdb541502.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:6168;1638:30820;1827:3373\">Device</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:6168;1638:30821\" data-name=\"_Tab Bar Button\"><div class=\"absolute bg-[var(--colors-grays-100,#1e1c1e)] inset-[0_-2px] mix-blend-plus-lighter rounded-[100px]\" data-node-id=\"I1:6168;1638:30821;1827:3375\" data-name=\"Selection\"></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:6168;1638:30821;1827:3376\" data-name=\"Tab image2\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6168;1638:30821;1827:3376;1:6166\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/15d283c78e561b8925a53a38.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:SemiBold&#x27;] leading-[12px] min-w-full not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-700,#da5876)] text-center tracking-[0.2px] w-[min-content]\" data-node-id=\"I1:6168;1638:30821;1827:3378\">Cozie AI</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px mr-[-8px] pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:6168;1638:30822\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:6168;1638:30822;1827:3416\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6168;1638:30822;1827:3417\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/c21c8bef889fca7eeaea5097.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:6168;1638:30822;1827:3418\">Community</p></div><div class=\"content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-[54px] items-center justify-center min-w-px pb-[7px] pt-[6px] px-[8px] relative\" data-node-id=\"I1:6168;1638:30823\" data-name=\"_Tab Bar Button\"><div class=\"content-stretch flex items-center justify-center relative shrink-0 w-full\" data-node-id=\"I1:6168;1638:30823;1827:3443\" data-name=\"Tab image4\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6168;1638:30823;1827:3444\" data-name=\"_TabI con\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/282a4be75f0301612fcd96ad.svg\"/></div></div><p class=\"[word-break:break-word] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[12px] not-italic relative shrink-0 text-[10px] text-[color:var(--colors-brands-mom-900,#fff1f3)] text-center tracking-[0.2px] w-full\" data-node-id=\"I1:6168;1638:30823;1827:3445\">Me</p></div></div></div><div class=\"-translate-x-1/2 absolute bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex flex-col gap-[16px] items-start left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-272px] mask-size-[402px_874px] p-[16px] rounded-[24px] top-[272px] w-[370px]\" data-node-id=\"1:6169\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"content-stretch flex gap-[8px] items-start relative shrink-0 w-full\" data-node-id=\"1:6170\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[42px] items-start min-w-px relative\" data-node-id=\"1:6171\"><p class=\"flex-[1_0_0] font-[family-name:var(--typography-titlem-medium-font,&#x27;Aeonik_Soft_Pro:Medium&#x27;)] font-[var(--typography-titlem-medium-weight,normal)] leading-[var(--typography-titlem-medium-height,22px)] min-h-px relative text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-titlem-medium-size,16px)] tracking-[0.32px] w-full\" data-node-id=\"1:6172\">Today’s Pumping Schedule</p><p class=\"flex-[1_0_0] font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] leading-[var(--typography-bodym-regular-height,18px)] min-h-px relative text-[color:var(--colors-text-color-text-secondary,#938e93)] text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px] w-full\" data-node-id=\"1:6173\">Aug 10 | 5 sessions · Maintain Milk Supply</p></div></div><div class=\"content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full\" data-node-id=\"1:6175\"><div class=\"bg-[var(--colors-backgrouds-primary,black)] content-stretch flex flex-col items-start opacity-80 px-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:6176\" data-name=\"Schedule List\"><div class=\"content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"I1:6176;3225:67757\" data-name=\"Active\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[0] min-w-px relative text-[color:var(--colors-text-color-text-tertiary,#676267)] text-right whitespace-nowrap\" data-node-id=\"I1:6176;3225:67758\"><div class=\"flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center relative shrink-0 text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px]\" data-node-id=\"I1:6176;3225:67759\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">07:00 - 07:30 am</p></div><div class=\"flex flex-col font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] justify-center relative shrink-0 text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px]\" data-node-id=\"I1:6176;3225:67760\"><p class=\"leading-[var(--typography-bodyl-regular-height,22px)]\">Pumping Session</p></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6176;3225:67801\" data-name=\"circle-check\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/dde774182de99dfd4a637713.svg\"/></div></div></div><div class=\"bg-[var(--colors-brands-mom-100,#3d1e23)] content-stretch flex flex-col items-start px-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:6177\" data-name=\"Schedule List\"><div class=\"content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"I1:6177;3225:67133\" data-name=\"Active\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[0] min-w-px relative text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-right whitespace-nowrap\" data-node-id=\"I1:6177;3225:67136\"><div class=\"flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center opacity-60 relative shrink-0 text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px]\" data-node-id=\"I1:6177;3225:67137\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">09:10 - 09:30 am</p></div><div class=\"flex flex-col font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] justify-center relative shrink-0 text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px]\" data-node-id=\"I1:6177;3225:67138\"><p class=\"leading-[var(--typography-bodyl-regular-height,22px)]\">Pumping Session</p></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6177;3225:67731\" data-name=\"Checkbox Container\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3a4b7cdbf58b5f5a06e5a6c0.svg\"/></div></div></div><div class=\"bg-[var(--colors-backgrouds-primary,black)] content-stretch flex flex-col items-start px-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"1:6178\" data-name=\"Schedule List\"><div class=\"content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative rounded-[16px] shrink-0 w-full\" data-node-id=\"I1:6178;3225:67133\" data-name=\"Active\"><div class=\"[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[0] min-w-px relative text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-right whitespace-nowrap\" data-node-id=\"I1:6178;3225:67136\"><div class=\"flex flex-col font-[family-name:var(--typography-bodym-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodym-regular-weight,normal)] justify-center opacity-60 relative shrink-0 text-[length:var(--typography-bodym-regular-size,14px)] tracking-[0.28px]\" data-node-id=\"I1:6178;3225:67137\"><p class=\"leading-[var(--typography-bodym-regular-height,18px)]\">12:00 - 12:30 pm</p></div><div class=\"flex flex-col font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] justify-center relative shrink-0 text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px]\" data-node-id=\"I1:6178;3225:67138\"><p class=\"leading-[var(--typography-bodyl-regular-height,22px)]\">Pumping Session</p></div></div><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6178;3225:67731\" data-name=\"Checkbox Container\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3a4b7cdbf58b5f5a06e5a6c0.svg\"/></div></div></div></div></div><div class=\"absolute content-stretch flex flex-col items-end left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-132px] mask-size-[402px_874px] px-[16px] top-[132px] w-[402px]\" data-node-id=\"1:6179\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\" data-name=\"Dialog\"><div class=\"bg-[var(--colors-backgrouds-secondary,#1c1c1e)] content-stretch flex items-center justify-end max-w-[313px] px-[16px] py-[13px] relative rounded-[24px] shrink-0\" data-node-id=\"I1:6179;1509:41755\" data-name=\"Dialog / Me\"><p class=\"[word-break:break-word] flex-[1_0_0] font-[&#x27;Aeonik_Soft_Pro:Regular&#x27;] leading-[22px] max-w-[284px] min-w-px not-italic relative text-[16px] text-[color:var(--colors-text-color-text-primary,#f7f3f6)] tracking-[0.32px]\" data-node-id=\"I1:6179;1509:41756\">Create a 3:00 AM pumping session.</p></div></div><div class=\"absolute content-stretch flex flex-col items-start left-[16px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-16px_-204px] mask-size-[402px_874px] top-[204px] w-[370px]\" data-node-id=\"1:6180\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"content-stretch flex flex-col items-start relative shrink-0 w-full\" data-node-id=\"1:6181\"><div class=\"content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-[370px]\" data-node-id=\"1:6182\" data-name=\"Text / Markdown / Paragraph\"><p class=\"[word-break:break-word] font-[family-name:var(--typography-bodyl-regular-font,&#x27;Aeonik_Soft_Pro:Regular&#x27;)] font-[var(--typography-bodyl-regular-weight,normal)] leading-[var(--typography-bodyl-regular-height,22px)] relative shrink-0 text-[color:var(--colors-text-color-text-primary,#f7f3f6)] text-[length:var(--typography-bodyl-regular-size,16px)] tracking-[0.32px] w-full\" data-node-id=\"I1:6182;1059:16301\">I’ve create a 3:00 AM pumping session. Here’s your updated schedule.</p></div></div></div><div class=\"absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[402px_874px] top-0 w-[402px]\" data-node-id=\"1:6184\" style=\"mask-image:url(&quot;assets/v1/a080f817564ca82cb45fa07c.svg&quot;)\"><div class=\"content-stretch flex h-[62px] items-center justify-center pt-[2.333px] px-[9px] relative shrink-0 w-full\" data-node-id=\"1:6185\" data-name=\"Status bar - iPhone\"><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-[6px] relative\" data-node-id=\"I1:6185;5465:16808\" data-name=\"Time\"><div class=\"content-stretch flex items-center justify-center relative shrink-0\" data-node-id=\"I1:6185;10465:42416\" data-name=\"Frame\"><p class=\"[word-break:break-word] font-[&#x27;SF_Pro:Semibold&#x27;] font-[590] leading-[22px] relative shrink-0 text-[17px] text-[color:var(--labels-primary,white)] text-center whitespace-nowrap\" data-node-id=\"I1:6185;5465:16809\" style=\"font-variation-settings:&quot;wdth&quot; 100\">9:41</p></div></div><div class=\"h-[37px] relative rounded-[100px] shrink-0 w-[125px]\" data-node-id=\"I1:6185;10465:42998\" data-name=\"Dynamic Island\"></div><div class=\"content-stretch flex flex-[1_0_0] h-[13px] items-center justify-center min-w-px pr-px relative\" data-node-id=\"I1:6185;5465:16811\" data-name=\"Levels\"><div class=\"h-[13px] relative shrink-0 w-[85.329px]\" data-node-id=\"I1:6185;10465:42533\" data-name=\"Frame\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/7e6c0d2fb037eed2f1b702f8.svg\"/></div></div></div><div class=\"content-stretch flex h-[54px] items-center justify-between pb-[10px] px-[16px] relative shrink-0 w-full\" data-node-id=\"1:6186\" data-name=\"Tool Bar\"><div class=\"content-stretch flex items-center justify-end relative shrink-0\" data-node-id=\"I1:6186;2025:9177\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"I1:6186;2025:9178\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"I1:6186;2025:9179\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:6186;2025:9179;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:6186;2025:9179;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"I1:6186;2025:9180\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6186;2025:9182\" data-name=\"Menu - 24\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/3b99a72bfed08a03dab491fa.svg\"/></div></div></div></div><div class=\"content-stretch flex items-center justify-end relative shrink-0 w-[43px]\" data-node-id=\"I1:6186;2025:9256\" data-name=\"Trailing\"><div class=\"content-stretch flex gap-[20px] h-[44px] items-center px-[4px] relative rounded-[296px] shrink-0\" data-node-id=\"I1:6186;2025:9257\" data-name=\"Button Group\"><div class=\"-translate-y-1/2 absolute h-[44px] left-0 right-0 top-1/2\" data-node-id=\"I1:6186;2025:9258\" data-name=\"BG\"><div class=\"absolute bg-[rgba(153,153,153,0.17)] inset-0 mix-blend-luminosity rounded-[1000px] shadow-[1.25px_0px_0px_-0.75px_#a6a6a6,-1.25px_0px_0px_-0.75px_#a6a6a6,0px_0px_0px_0.5px_#a6a6a6,0px_8px_15px_0px_rgba(0,0,0,0.04)]\" data-node-id=\"I1:6186;2025:9258;10411:18287\" data-name=\"Fill + Shadow\"></div><div class=\"absolute inset-0 rounded-[1000px]\" data-node-id=\"I1:6186;2025:9258;10411:18288\" data-name=\"Glass Effect\"></div></div><div class=\"content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[36px]\" data-node-id=\"I1:6186;2025:9259\"><div class=\"relative shrink-0 size-[24px]\" data-node-id=\"I1:6186;4891:42295\" data-name=\"bubble-chat-add\"><img alt=\"\" class=\"absolute block inset-0 max-w-none size-full\" src=\"assets/v1/f0b8ac75990a3627604827ed.svg\"/></div></div></div></div></div></div></div>"
};

const v1ReferenceCss = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--font-weight-normal:400;--font-weight-medium:500;--font-weight-bold:700;--radius-3xl:1.5rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.inset-\\[-0\\.43\\%_-0\\.49\\%\\]{inset:-.43% -.49%}.inset-\\[-0\\.53\\%_-0\\.61\\%\\]{inset:-.53% -.61%}.inset-\\[-0\\.61\\%_-0\\.69\\%\\]{inset:-.61% -.69%}.inset-\\[-1px\\]{inset:-1px}.inset-\\[-2\\.73\\%_-2\\.81\\%\\]{inset:-2.73% -2.81%}.inset-\\[-2\\.96\\%_-3\\.2\\%\\]{inset:-2.96% -3.2%}.inset-\\[-3\\.7\\%_-4\\%\\]{inset:-3.7% -4%}.inset-\\[-3\\.42\\%_-3\\.9\\%_-3\\.42\\%_-3\\.91\\%\\]{inset:-3.42% -3.9% -3.42% -3.91%}.inset-\\[-3\\.75\\%_-4\\.17\\%\\]{inset:-3.75% -4.17%}.inset-\\[-4\\.5\\%\\]{inset:-4.5%}.inset-\\[-4\\.06\\%\\]{inset:-4.06%}.inset-\\[-4\\.17\\%\\]{inset:-4.17%}.inset-\\[-4px\\]{inset:-4px}.inset-\\[-6\\.82\\%_-7\\.1\\%\\]{inset:-6.82% -7.1%}.inset-\\[-8\\.82\\%_-4\\.62\\%_-8\\.82\\%_-4\\.63\\%\\]{inset:-8.82% -4.62% -8.82% -4.63%}.inset-\\[-12\\.06\\%_-11\\.27\\%\\]{inset:-12.06% -11.27%}.inset-\\[-20\\.97\\%_-21\\.89\\%_0_-22\\.39\\%\\]{inset:-20.97% -21.89% 0 -22.39%}.inset-\\[-22\\.22\\%_-7\\.14\\%\\]{inset:-22.22% -7.14%}.inset-\\[-32\\.59\\%_-7\\.86\\%\\]{inset:-32.59% -7.86%}.inset-\\[-34\\.93\\%\\]{inset:-34.93%}.inset-\\[-40\\%_-9\\%\\]{inset:-40% -9%}.inset-\\[-48\\%_-4\\.86\\%\\]{inset:-48% -4.86%}.inset-\\[-53\\.33\\%_-5\\.71\\%\\]{inset:-53.33% -5.71%}.inset-\\[-53\\.34\\%_-10\\%_-53\\.33\\%_-10\\%\\]{inset:-53.34% -10% -53.33%}.inset-\\[0\\.85\\%_0\\.96\\%\\]{inset:.85% .96%}.inset-\\[0_-0\\.5px\\]{inset:0 -.5px}.inset-\\[0_-2px\\]{inset:0 -2px}.inset-\\[0_1\\.52\\%_56\\.62\\%_1\\.64\\%\\]{inset:0 1.52% 56.62% 1.64%}.inset-\\[1\\.04\\%_1\\.19\\%\\]{inset:1.04% 1.19%}.inset-\\[1\\.19\\%_1\\.35\\%\\]{inset:1.19% 1.35%}.inset-\\[6\\.78\\%_7\\.69\\%_23\\.73\\%_7\\.69\\%\\]{inset:6.78% 7.69% 23.73%}.inset-\\[7\\.29\\%_8\\.33\\%_23\\.96\\%_8\\.33\\%\\]{inset:7.29% 8.33% 23.96%}.inset-\\[8\\.33\\%\\]{inset:8.33%}.inset-\\[18\\.45\\%_62\\.16\\%_76\\.19\\%_18\\.92\\%\\]{inset:18.45% 62.16% 76.19% 18.92%}.inset-\\[28\\.54\\%\\]{inset:28.54%}.inset-\\[30\\.21\\%_32\\.14\\%_38\\.54\\%_32\\.14\\%\\]{inset:30.21% 32.14% 38.54%}.inset-\\[30\\.95\\%_31\\.08\\%_35\\.71\\%_31\\.08\\%\\]{inset:30.95% 31.08% 35.71%}.inset-\\[31\\.36\\%_31\\.73\\%_36\\.44\\%_31\\.73\\%\\]{inset:31.36% 31.73% 36.44%}.inset-\\[43\\.75\\%_41\\.67\\%_54\\.69\\%_41\\.67\\%\\]{inset:43.75% 41.67% 54.69%}.inset-\\[44\\.05\\%_40\\.54\\%_54\\.17\\%_40\\.54\\%\\]{inset:44.05% 40.54% 54.17%}.inset-\\[44\\.92\\%_40\\.87\\%_53\\.5\\%_41\\.35\\%\\]{inset:44.92% 40.87% 53.5% 41.35%}.inset-\\[47\\.92\\%_14\\.29\\%_27\\.08\\%_14\\.29\\%\\]{inset:47.92% 14.29% 27.08%}.inset-\\[52\\.08\\%_45\\.24\\%_46\\.35\\%_45\\.24\\%\\]{inset:52.08% 45.24% 46.35%}.inset-\\[52\\.54\\%_13\\.46\\%_23\\.73\\%_13\\.46\\%\\]{inset:52.54% 13.46% 23.73%}.inset-\\[53\\.39\\%_43\\.27\\%_43\\.75\\%_43\\.27\\%\\]{inset:53.39% 43.27% 43.75%}.inset-\\[53\\.57\\%_41\\.89\\%_43\\.75\\%_44\\.59\\%\\]{inset:53.57% 41.89% 43.75% 44.59%}.inset-\\[80\\.95\\%_19\\.59\\%_7\\.14\\%_19\\.59\\%\\]{inset:80.95% 19.59% 7.14%}.inset-\\[81\\.77\\%_9\\.52\\%_7\\.81\\%_9\\.52\\%\\]{inset:81.77% 9.52% 7.81%}.inset-\\[82\\.63\\%_8\\.65\\%_8\\.05\\%_8\\.65\\%\\]{inset:82.63% 8.65% 8.05%}.top-0{top:0}.top-1\\/2{top:50%}.top-\\[-1\\.5px\\]{top:-1.5px}.top-\\[-1\\.67px\\]{top:-1.67px}.top-\\[-1px\\]{top:-1px}.top-\\[-5\\.96px\\]{top:-5.96px}.top-\\[-123px\\]{top:-123px}.top-\\[-239px\\]{top:-239px}.top-\\[1\\.41px\\]{top:1.41px}.top-\\[1\\.56px\\]{top:1.56px}.top-\\[2px\\]{top:2px}.top-\\[4px\\]{top:4px}.top-\\[5\\.26px\\]{top:5.26px}.top-\\[6\\.5px\\]{top:6.5px}.top-\\[6px\\]{top:6px}.top-\\[7px\\]{top:7px}.top-\\[8\\.33\\%\\]{top:8.33%}.top-\\[8px\\]{top:8px}.top-\\[9px\\]{top:9px}.top-\\[10\\.5px\\]{top:10.5px}.top-\\[10px\\]{top:10px}.top-\\[11px\\]{top:11px}.top-\\[12px\\]{top:12px}.top-\\[13\\.2px\\]{top:13.2px}.top-\\[13px\\]{top:13px}.top-\\[14px\\]{top:14px}.top-\\[15\\.47\\%\\]{top:15.47%}.top-\\[15px\\]{top:15px}.top-\\[16px\\]{top:16px}.top-\\[17\\.68px\\]{top:17.68px}.top-\\[17px\\]{top:17px}.top-\\[18px\\]{top:18px}.top-\\[19\\.2px\\]{top:19.2px}.top-\\[20\\.24px\\]{top:20.24px}.top-\\[21px\\]{top:21px}.top-\\[22px\\]{top:22px}.top-\\[23px\\]{top:23px}.top-\\[24\\.75px\\]{top:24.75px}.top-\\[25\\.5px\\]{top:25.5px}.top-\\[25\\.77px\\]{top:25.77px}.top-\\[25px\\]{top:25px}.top-\\[26px\\]{top:26px}.top-\\[27\\.28px\\]{top:27.28px}.top-\\[29\\.44px\\]{top:29.44px}.top-\\[32px\\]{top:32px}.top-\\[33px\\]{top:33px}.top-\\[36\\.5px\\]{top:36.5px}.top-\\[39\\.68px\\]{top:39.68px}.top-\\[40px\\]{top:40px}.top-\\[49px\\]{top:49px}.top-\\[50px\\]{top:50px}.top-\\[53px\\]{top:53px}.top-\\[57px\\]{top:57px}.top-\\[60\\.99px\\]{top:60.99px}.top-\\[61px\\]{top:61px}.top-\\[64px\\]{top:64px}.top-\\[71px\\]{top:71px}.top-\\[72px\\]{top:72px}.top-\\[99px\\]{top:99px}.top-\\[101px\\]{top:101px}.top-\\[103px\\]{top:103px}.top-\\[115px\\]{top:115px}.top-\\[116px\\]{top:116px}.top-\\[117\\.57px\\]{top:117.57px}.top-\\[119px\\]{top:119px}.top-\\[122px\\]{top:122px}.top-\\[123px\\]{top:123px}.top-\\[126px\\]{top:126px}.top-\\[132px\\]{top:132px}.top-\\[138px\\]{top:138px}.top-\\[141px\\]{top:141px}.top-\\[149px\\]{top:149px}.top-\\[152px\\]{top:152px}.top-\\[161\\.77px\\]{top:161.77px}.top-\\[168px\\]{top:168px}.top-\\[191px\\]{top:191px}.top-\\[200px\\]{top:200px}.top-\\[204px\\]{top:204px}.top-\\[216px\\]{top:216px}.top-\\[225px\\]{top:225px}.top-\\[226px\\]{top:226px}.top-\\[230px\\]{top:230px}.top-\\[237px\\]{top:237px}.top-\\[239px\\]{top:239px}.top-\\[243\\.98px\\]{top:243.98px}.top-\\[272px\\]{top:272px}.top-\\[277px\\]{top:277px}.top-\\[281px\\]{top:281px}.top-\\[282px\\]{top:282px}.top-\\[283px\\]{top:283px}.top-\\[307px\\]{top:307px}.top-\\[325px\\]{top:325px}.top-\\[327px\\]{top:327px}.top-\\[348px\\]{top:348px}.top-\\[369px\\]{top:369px}.top-\\[371px\\]{top:371px}.top-\\[375px\\]{top:375px}.top-\\[398px\\]{top:398px}.top-\\[426px\\]{top:426px}.top-\\[463px\\]{top:463px}.top-\\[465px\\]{top:465px}.top-\\[507px\\]{top:507px}.top-\\[509px\\]{top:509px}.top-\\[543px\\]{top:543px}.top-\\[551px\\]{top:551px}.top-\\[552px\\]{top:552px}.top-\\[553px\\]{top:553px}.top-\\[554px\\]{top:554px}.top-\\[564px\\]{top:564px}.top-\\[570px\\]{top:570px}.top-\\[572px\\]{top:572px}.top-\\[582px\\]{top:582px}.top-\\[583px\\]{top:583px}.top-\\[597px\\]{top:597px}.top-\\[608px\\]{top:608px}.top-\\[618px\\]{top:618px}.top-\\[622px\\]{top:622px}.top-\\[659px\\]{top:659px}.top-\\[661px\\]{top:661px}.top-\\[663px\\]{top:663px}.top-\\[675px\\]{top:675px}.top-\\[711px\\]{top:711px}.top-\\[715px\\]{top:715px}.top-\\[723px\\]{top:723px}.top-\\[736px\\]{top:736px}.top-\\[766px\\]{top:766px}.top-\\[776px\\]{top:776px}.top-\\[778px\\]{top:778px}.top-\\[787px\\]{top:787px}.top-\\[788px\\]{top:788px}.top-\\[791px\\]{top:791px}.top-\\[792px\\]{top:792px}.top-\\[802px\\]{top:802px}.top-\\[853px\\]{top:853px}.top-\\[899px\\]{top:899px}.top-\\[calc\\(50\\%-337\\.77px\\)\\]{top:calc(50% - 337.77px)}.top-px{top:1px}.right-0{right:0}.right-\\[9\\.46\\%\\]{right:9.46%}.right-\\[9\\.62\\%\\]{right:9.62%}.right-\\[21\\.88\\%\\]{right:21.88%}.bottom-0{bottom:0}.bottom-1\\/4{bottom:25%}.bottom-\\[-1px\\]{bottom:-1px}.bottom-\\[-2px\\]{bottom:-2px}.bottom-\\[2px\\]{bottom:2px}.bottom-\\[6px\\]{bottom:6px}.bottom-\\[8px\\]{bottom:8px}.bottom-\\[72\\.88\\%\\]{bottom:72.88%}.bottom-\\[96px\\]{bottom:96px}.bottom-\\[149px\\]{bottom:149px}.left-0{left:0}.left-1\\/2{left:50%}.left-3\\/4{left:75%}.left-\\[-1px\\]{left:-1px}.left-\\[-2px\\]{left:-2px}.left-\\[-4\\.26px\\]{left:-4.26px}.left-\\[-4px\\]{left:-4px}.left-\\[0\\.75px\\]{left:.75px}.left-\\[0\\.83px\\]{left:.83px}.left-\\[1\\.93px\\]{left:1.93px}.left-\\[2\\.2px\\]{left:2.2px}.left-\\[2\\.15px\\]{left:2.15px}.left-\\[5px\\]{left:5px}.left-\\[6\\.5px\\]{left:6.5px}.left-\\[6px\\]{left:6px}.left-\\[7px\\]{left:7px}.left-\\[8\\.8px\\]{left:8.8px}.left-\\[8px\\]{left:8px}.left-\\[9\\.46\\%\\]{left:9.46%}.left-\\[9px\\]{left:9px}.left-\\[11px\\]{left:11px}.left-\\[12\\.8px\\]{left:12.8px}.left-\\[12\\.38px\\]{left:12.38px}.left-\\[12px\\]{left:12px}.left-\\[13\\.7px\\]{left:13.7px}.left-\\[14px\\]{left:14px}.left-\\[15px\\]{left:15px}.left-\\[16px\\]{left:16px}.left-\\[18px\\]{left:18px}.left-\\[19px\\]{left:19px}.left-\\[20px\\]{left:20px}.left-\\[21\\.88\\%\\]{left:21.88%}.left-\\[21px\\]{left:21px}.left-\\[23px\\]{left:23px}.left-\\[24px\\]{left:24px}.left-\\[25px\\]{left:25px}.left-\\[26\\.96px\\]{left:26.96px}.left-\\[28px\\]{left:28px}.left-\\[29px\\]{left:29px}.left-\\[32px\\]{left:32px}.left-\\[44px\\]{left:44px}.left-\\[46px\\]{left:46px}.left-\\[47px\\]{left:47px}.left-\\[48px\\]{left:48px}.left-\\[51px\\]{left:51px}.left-\\[52px\\]{left:52px}.left-\\[55px\\]{left:55px}.left-\\[62px\\]{left:62px}.left-\\[64\\.75px\\]{left:64.75px}.left-\\[66px\\]{left:66px}.left-\\[96px\\]{left:96px}.left-\\[98px\\]{left:98px}.left-\\[101px\\]{left:101px}.left-\\[107\\.5px\\]{left:107.5px}.left-\\[116px\\]{left:116px}.left-\\[123\\.25px\\]{left:123.25px}.left-\\[128\\.75px\\]{left:128.75px}.left-\\[130px\\]{left:130px}.left-\\[131px\\]{left:131px}.left-\\[132\\.25px\\]{left:132.25px}.left-\\[145px\\]{left:145px}.left-\\[149px\\]{left:149px}.left-\\[166px\\]{left:166px}.left-\\[181px\\]{left:181px}.left-\\[190\\.52px\\]{left:190.52px}.left-\\[190\\.75px\\]{left:190.75px}.left-\\[190px\\]{left:190px}.left-\\[199\\.75px\\]{left:199.75px}.left-\\[200px\\]{left:200px}.left-\\[206px\\]{left:206px}.left-\\[232px\\]{left:232px}.left-\\[238px\\]{left:238px}.left-\\[239\\.97px\\]{left:239.97px}.left-\\[240px\\]{left:240px}.left-\\[249px\\]{left:249px}.left-\\[251px\\]{left:251px}.left-\\[252px\\]{left:252px}.left-\\[253px\\]{left:253px}.left-\\[259\\.09px\\]{left:259.09px}.left-\\[261\\.97px\\]{left:261.97px}.left-\\[261px\\]{left:261px}.left-\\[267\\.25px\\]{left:267.25px}.left-\\[271px\\]{left:271px}.left-\\[283px\\]{left:283px}.left-\\[292px\\]{left:292px}.left-\\[310px\\]{left:310px}.left-\\[317px\\]{left:317px}.left-\\[319px\\]{left:319px}.left-\\[332px\\]{left:332px}.left-\\[336px\\]{left:336px}.left-\\[338px\\]{left:338px}.left-\\[341px\\]{left:341px}.left-\\[342px\\]{left:342px}.left-\\[343px\\]{left:343px}.left-\\[358px\\]{left:358px}.left-\\[362px\\]{left:362px}.left-\\[calc\\(50\\%\\+0\\.5px\\)\\]{left:calc(50% + .5px)}.left-\\[calc\\(50\\%\\+148\\.73px\\)\\]{left:calc(50% + 148.73px)}.left-\\[calc\\(50\\%-129px\\)\\]{left:calc(50% - 129px)}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.mr-\\[-8px\\]{margin-right:-8px}.mb-0{margin-bottom:0}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.table{display:table}.aspect-\\[16\\/16\\]{aspect-ratio:16/16}.size-\\[5px\\]{width:5px;height:5px}.size-\\[12px\\]{width:12px;height:12px}.size-\\[16px\\]{width:16px;height:16px}.size-\\[18\\.46px\\]{width:18.46px;height:18.46px}.size-\\[18px\\]{width:18px;height:18px}.size-\\[19\\.092px\\]{width:19.092px;height:19.092px}.size-\\[20px\\]{width:20px;height:20px}.size-\\[21\\.213px\\]{width:21.213px;height:21.213px}.size-\\[22px\\]{width:22px;height:22px}.size-\\[24px\\]{width:24px;height:24px}.size-\\[26px\\]{width:26px;height:26px}.size-\\[28px\\]{width:28px;height:28px}.size-\\[30px\\]{width:30px;height:30px}.size-\\[32px\\]{width:32px;height:32px}.size-\\[34px\\]{width:34px;height:34px}.size-\\[36px\\]{width:36px;height:36px}.size-\\[40px\\]{width:40px;height:40px}.size-\\[44px\\]{width:44px;height:44px}.size-\\[48\\.663px\\]{width:48.663px;height:48.663px}.size-\\[48px\\]{width:48px;height:48px}.size-\\[54px\\]{width:54px;height:54px}.size-\\[62px\\]{width:62px;height:62px}.size-\\[64px\\]{width:64px;height:64px}.size-\\[100px\\]{width:100px;height:100px}.size-\\[120px\\]{width:120px;height:120px}.size-\\[306px\\]{width:306px;height:306px}.size-\\[458px\\]{width:458px;height:458px}.size-\\[979\\.004px\\]{width:979.004px;height:979.004px}.size-\\[1367\\.455px\\]{width:1367.46px;height:1367.46px}.size-full{width:100%;height:100%}.h-\\[2px\\]{height:2px}.h-\\[3px\\]{height:3px}.h-\\[4px\\]{height:4px}.h-\\[5px\\]{height:5px}.h-\\[6\\.219px\\]{height:6.219px}.h-\\[8\\.5px\\]{height:8.5px}.h-\\[10px\\]{height:10px}.h-\\[11px\\]{height:11px}.h-\\[12px\\]{height:12px}.h-\\[13px\\]{height:13px}.h-\\[15\\.188px\\]{height:15.188px}.h-\\[16\\.5px\\]{height:16.5px}.h-\\[16\\.875px\\]{height:16.875px}.h-\\[16px\\]{height:16px}.h-\\[18\\.333px\\]{height:18.333px}.h-\\[18px\\]{height:18px}.h-\\[20\\.5px\\]{height:20.5px}.h-\\[20px\\]{height:20px}.h-\\[22px\\]{height:22px}.h-\\[24px\\]{height:24px}.h-\\[26px\\]{height:26px}.h-\\[28px\\]{height:28px}.h-\\[32px\\]{height:32px}.h-\\[33px\\]{height:33px}.h-\\[34px\\]{height:34px}.h-\\[36px\\]{height:36px}.h-\\[37px\\]{height:37px}.h-\\[38\\.552px\\]{height:38.552px}.h-\\[40px\\]{height:40px}.h-\\[42px\\]{height:42px}.h-\\[44px\\]{height:44px}.h-\\[48px\\]{height:48px}.h-\\[52px\\]{height:52px}.h-\\[54px\\]{height:54px}.h-\\[62px\\]{height:62px}.h-\\[66px\\]{height:66px}.h-\\[70\\.718px\\]{height:70.718px}.h-\\[72px\\]{height:72px}.h-\\[84px\\]{height:84px}.h-\\[91\\.275px\\]{height:91.275px}.h-\\[92px\\]{height:92px}.h-\\[95px\\]{height:95px}.h-\\[96px\\]{height:96px}.h-\\[100px\\]{height:100px}.h-\\[104\\.254px\\]{height:104.254px}.h-\\[110\\.497px\\]{height:110.497px}.h-\\[118px\\]{height:118px}.h-\\[123\\.281px\\]{height:123.281px}.h-\\[124px\\]{height:124px}.h-\\[133px\\]{height:133px}.h-\\[143px\\]{height:143px}.h-\\[163px\\]{height:163px}.h-\\[190px\\]{height:190px}.h-\\[259\\.006px\\]{height:259.006px}.h-\\[259px\\]{height:259px}.h-\\[334px\\]{height:334px}.h-\\[363px\\]{height:363px}.h-\\[421px\\]{height:421px}.h-\\[519px\\]{height:519px}.h-\\[586px\\]{height:586px}.h-\\[605px\\]{height:605px}.h-\\[620px\\]{height:620px}.h-\\[874px\\]{height:874px}.h-full{height:100%}.h-px{height:1px}.min-h-px{min-height:1px}.w-0{width:0}.w-\\[2px\\]{width:2px}.w-\\[6\\.656px\\]{width:6.656px}.w-\\[10\\.5px\\]{width:10.5px}.w-\\[10\\.56px\\]{width:10.56px}.w-\\[11\\.667px\\]{width:11.667px}.w-\\[14\\.063px\\]{width:14.063px}.w-\\[14px\\]{width:14px}.w-\\[15\\.625px\\]{width:15.625px}.w-\\[16\\.32px\\]{width:16.32px}.w-\\[18px\\]{width:18px}.w-\\[19\\.5px\\]{width:19.5px}.w-\\[22px\\]{width:22px}.w-\\[26\\.4px\\]{width:26.4px}.w-\\[27\\.605px\\]{width:27.605px}.w-\\[28px\\]{width:28px}.w-\\[31px\\]{width:31px}.w-\\[32px\\]{width:32px}.w-\\[35px\\]{width:35px}.w-\\[37px\\]{width:37px}.w-\\[38\\.4px\\]{width:38.4px}.w-\\[40px\\]{width:40px}.w-\\[43px\\]{width:43px}.w-\\[44px\\]{width:44px}.w-\\[48px\\]{width:48px}.w-\\[52px\\]{width:52px}.w-\\[53px\\]{width:53px}.w-\\[59\\.5px\\]{width:59.5px}.w-\\[68\\.8px\\]{width:68.8px}.w-\\[74px\\]{width:74px}.w-\\[76px\\]{width:76px}.w-\\[78px\\]{width:78px}.w-\\[80px\\]{width:80px}.w-\\[82\\.375px\\]{width:82.375px}.w-\\[84px\\]{width:84px}.w-\\[85\\.329px\\]{width:85.329px}.w-\\[92px\\]{width:92px}.w-\\[93\\.575px\\]{width:93.575px}.w-\\[96px\\]{width:96px}.w-\\[104px\\]{width:104px}.w-\\[106\\.077px\\]{width:106.077px}.w-\\[110\\.033px\\]{width:110.033px}.w-\\[110px\\]{width:110px}.w-\\[120px\\]{width:120px}.w-\\[124px\\]{width:124px}.w-\\[125px\\]{width:125px}.w-\\[128px\\]{width:128px}.w-\\[132\\.597px\\]{width:132.597px}.w-\\[135\\.249px\\]{width:135.249px}.w-\\[140px\\]{width:140px}.w-\\[144px\\]{width:144px}.w-\\[158px\\]{width:158px}.w-\\[160px\\]{width:160px}.w-\\[170px\\]{width:170px}.w-\\[171px\\]{width:171px}.w-\\[178px\\]{width:178px}.w-\\[200px\\]{width:200px}.w-\\[230px\\]{width:230px}.w-\\[240px\\]{width:240px}.w-\\[270px\\]{width:270px}.w-\\[272px\\]{width:272px}.w-\\[280px\\]{width:280px}.w-\\[290px\\]{width:290px}.w-\\[294px\\]{width:294px}.w-\\[300px\\]{width:300px}.w-\\[306px\\]{width:306px}.w-\\[310px\\]{width:310px}.w-\\[318px\\]{width:318px}.w-\\[320px\\]{width:320px}.w-\\[330px\\]{width:330px}.w-\\[338px\\]{width:338px}.w-\\[354px\\]{width:354px}.w-\\[357px\\]{width:357px}.w-\\[359px\\]{width:359px}.w-\\[360px\\]{width:360px}.w-\\[362px\\]{width:362px}.w-\\[364px\\]{width:364px}.w-\\[370px\\]{width:370px}.w-\\[386px\\]{width:386px}.w-\\[402px\\]{width:402px}.w-\\[min-content\\]{width:min-content}.w-full{width:100%}.w-px{width:1px}.max-w-\\[284px\\]{max-width:284px}.max-w-\\[312px\\]{max-width:312px}.max-w-\\[313px\\]{max-width:313px}.max-w-\\[320px\\]{max-width:320px}.max-w-none{max-width:none}.min-w-full{min-width:100%}.min-w-px{min-width:1px}.flex-\\[1_0_0\\]{flex:1 0 0}.flex-none{flex:none}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-full{--tw-translate-x:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-scale-y-100{--tw-scale-y:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}.-rotate-6{rotate:-6deg}.rotate-3{rotate:3deg}.rotate-6{rotate:6deg}.rotate-45{rotate:45deg}.rotate-180{rotate:180deg}.rotate-\\[125\\.99deg\\]{rotate:125.99deg}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.content-start{align-content:flex-start}.content-stretch{align-content:stretch}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-\\[2px\\]{gap:2px}.gap-\\[3px\\]{gap:3px}.gap-\\[3px_7px\\]{gap:3px 7px}.gap-\\[4px\\]{gap:4px}.gap-\\[6px\\]{gap:6px}.gap-\\[8px\\]{gap:8px}.gap-\\[10px\\]{gap:10px}.gap-\\[12px\\]{gap:12px}.gap-\\[14px\\]{gap:14px}.gap-\\[16px\\]{gap:16px}.gap-\\[18px\\]{gap:18px}.gap-\\[20px\\]{gap:20px}.gap-\\[24px\\]{gap:24px}.gap-\\[32px\\]{gap:32px}.gap-px{gap:1px}.self-stretch{align-self:stretch}.overflow-clip{overflow:clip}.overflow-hidden{overflow:hidden}.rounded-\\[2px\\]{border-radius:2px}.rounded-\\[3px\\]{border-radius:3px}.rounded-\\[8px\\]{border-radius:8px}.rounded-\\[10\\.608px\\]{border-radius:10.608px}.rounded-\\[10px\\]{border-radius:10px}.rounded-\\[11px\\]{border-radius:11px}.rounded-\\[12px\\]{border-radius:12px}.rounded-\\[14px\\]{border-radius:14px}.rounded-\\[16px\\]{border-radius:16px}.rounded-\\[18px\\]{border-radius:18px}.rounded-\\[20px\\]{border-radius:20px}.rounded-\\[22px\\]{border-radius:22px}.rounded-\\[24px\\]{border-radius:24px}.rounded-\\[26px\\]{border-radius:26px}.rounded-\\[28px\\]{border-radius:28px}.rounded-\\[30px\\]{border-radius:30px}.rounded-\\[32px\\]{border-radius:32px}.rounded-\\[34px\\]{border-radius:34px}.rounded-\\[44px\\]{border-radius:44px}.rounded-\\[48px\\]{border-radius:48px}.rounded-\\[99px\\]{border-radius:99px}.rounded-\\[100px\\]{border-radius:100px}.rounded-\\[113\\.143px\\]{border-radius:113.143px}.rounded-\\[296px\\]{border-radius:296px}.rounded-\\[1000px\\]{border-radius:1000px}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-\\[var\\(--corner-radius-cr-16\\,16px\\)\\],.rounded-\\[var\\(--corner-radius\\\\-cr-16\\,16px\\)\\]{border-radius:var(--corner-radius-cr-16,16px)}.rounded-\\[var\\(--radius-3xl\\,24px\\)\\]{border-radius:var(--radius-3xl,24px)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-\\[0\\.5px\\]{border-style:var(--tw-border-style);border-width:.5px}.border-\\[1\\.2px\\]{border-style:var(--tw-border-style);border-width:1.2px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-\\[0\\.5px\\]{border-bottom-style:var(--tw-border-style);border-bottom-width:.5px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-solid{--tw-border-style:solid;border-style:solid}.border-\\[\\#e4e2e3\\]{border-color:#e4e2e3}.border-\\[\\#e9e8e7\\]{border-color:#e9e8e7}.border-\\[\\#efeaec\\]{border-color:#efeaec}.border-\\[\\#f2b8c3\\]{border-color:#f2b8c3}.border-\\[\\#f5e3df\\]{border-color:#f5e3df}.border-\\[\\#ffdde1\\]{border-color:#ffdde1}.border-\\[rgba\\(0\\,0\\,0\\,0\\.04\\)\\]{border-color:#0000000a}.border-\\[rgba\\(247\\,243\\,246\\,0\\.07\\)\\]{border-color:#f7f3f612}.border-\\[var\\(--colors-backgrouds-secondary\\,\\#1c1c1e\\)\\]{border-color:var(--colors-backgrouds-secondary,#1c1c1e)}.border-\\[var\\(--colors-border-primary\\,\\#3c3a3c\\)\\]{border-color:var(--colors-border-primary,#3c3a3c)}.border-\\[var\\(--colors-grays-1000\\,white\\)\\]{border-color:var(--colors-grays-1000,white)}.border-\\[var\\(--colors-text-color-text-inverse\\,\\#1c1c1e\\)\\]{border-color:var(--colors-text-color-text-inverse,#1c1c1e)}.border-\\[var\\(--colors-text-color-text-inverse\\,white\\)\\]{border-color:var(--colors-text-color-text-inverse,white)}.border-white{border-color:var(--color-white)}.bg-\\[\\#1b0c14\\]{background-color:#1b0c14}.bg-\\[\\#240f1b\\]{background-color:#240f1b}.bg-\\[\\#770523\\]{background-color:#770523}.bg-\\[\\#cfdccb\\]{background-color:#cfdccb}.bg-\\[\\#d9cfe6\\]{background-color:#d9cfe6}.bg-\\[\\#ddd3ea\\]{background-color:#ddd3ea}.bg-\\[\\#efe9eb\\]{background-color:#efe9eb}.bg-\\[\\#efeaec\\]{background-color:#efeaec}.bg-\\[\\#f0e2b6\\]{background-color:#f0e2b6}.bg-\\[\\#f0eeef\\]{background-color:#f0eeef}.bg-\\[\\#f2dcd8\\]{background-color:#f2dcd8}.bg-\\[\\#f3d3d8\\]{background-color:#f3d3d8}.bg-\\[\\#f4f1f2\\]{background-color:#f4f1f2}.bg-\\[\\#f4faf8\\]{background-color:#f4faf8}.bg-\\[\\#f8f4ee\\]{background-color:#f8f4ee}.bg-\\[\\#f9f7f5\\]{background-color:#f9f7f5}.bg-\\[\\#fdf0f2\\]{background-color:#fdf0f2}.bg-\\[\\#ffdde1\\]{background-color:#ffdde1}.bg-\\[\\#ffe7ec\\]{background-color:#ffe7ec}.bg-\\[\\#fff1f3\\]{background-color:#fff1f3}.bg-\\[\\#fffbf5\\]{background-color:#fffbf5}.bg-\\[rgba\\(28\\,28\\,30\\,0\\.4\\)\\]{background-color:#1c1c1e66}.bg-\\[rgba\\(28\\,28\\,30\\,0\\.75\\)\\]{background-color:#1c1c1ebf}.bg-\\[rgba\\(36\\,15\\,27\\,0\\.55\\)\\]{background-color:#240f1b8c}.bg-\\[rgba\\(42\\,26\\,32\\,0\\.15\\)\\]{background-color:#2a1a2026}.bg-\\[rgba\\(42\\,26\\,32\\,0\\.35\\)\\]{background-color:#2a1a2059}.bg-\\[rgba\\(68\\,68\\,68\\,0\\.6\\)\\]{background-color:#4449}.bg-\\[rgba\\(74\\,58\\,64\\,0\\.25\\)\\]{background-color:#4a3a4040}.bg-\\[rgba\\(91\\,73\\,81\\,0\\.35\\)\\]{background-color:#5b495159}.bg-\\[rgba\\(153\\,153\\,153\\,0\\.17\\)\\]{background-color:#9999992b}.bg-\\[rgba\\(248\\,248\\,248\\,0\\.2\\)\\]{background-color:#f8f8f833}.bg-\\[rgba\\(255\\,241\\,243\\,0\\.5\\)\\]{background-color:#fff1f380}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.2\\)\\]{background-color:#fff3}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.7\\)\\]{background-color:#ffffffb3}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.8\\)\\]{background-color:#fffc}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.9\\)\\]{background-color:#ffffffe6}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.75\\)\\]{background-color:#ffffffbf}.bg-\\[rgba\\(255\\,255\\,255\\,0\\.95\\)\\]{background-color:#fffffff2}.bg-\\[var\\(--brand-lavender-700\\,\\#552c95\\)\\]{background-color:var(--brand-lavender-700,#552c95)}.bg-\\[var\\(--colors-backgrouds-primary\\,black\\)\\]{background-color:var(--colors-backgrouds-primary,black)}.bg-\\[var\\(--colors-backgrouds-secondary\\,\\#1c1c1e\\)\\]{background-color:var(--colors-backgrouds-secondary,#1c1c1e)}.bg-\\[var\\(--colors-brands-care-300\\,\\#64518e\\)\\]{background-color:var(--colors-brands-care-300,#64518e)}.bg-\\[var\\(--colors-brands-care-300\\,\\#c8bdff\\)\\]{background-color:var(--colors-brands-care-300,#c8bdff)}.bg-\\[var\\(--colors-brands-care-500\\,\\#a088d9\\)\\]{background-color:var(--colors-brands-care-500,#a088d9)}.bg-\\[var\\(--colors-brands-mom-100\\,\\#3d1e23\\)\\]{background-color:var(--colors-brands-mom-100,#3d1e23)}.bg-\\[var\\(--colors-brands-mom-300\\,\\#804c54\\)\\]{background-color:var(--colors-brands-mom-300,#804c54)}.bg-\\[var\\(--colors-brands-parenting-300\\,\\#f0cb58\\)\\]{background-color:var(--colors-brands-parenting-300,#f0cb58)}.bg-\\[var\\(--colors-grays-100\\,\\#1e1c1e\\)\\]{background-color:var(--colors-grays-100,#1e1c1e)}.bg-\\[var\\(--colors-grays-100\\,\\#f0eeef\\)\\]{background-color:var(--colors-grays-100,#f0eeef)}.bg-\\[var\\(--colors-grays-150\\,\\#2e2c2e\\)\\]{background-color:var(--colors-grays-150,#2e2c2e)}.bg-\\[var\\(--colors-grays-1000\\,white\\)\\]{background-color:var(--colors-grays-1000,white)}.bg-\\[var\\(--colors-text-color-text-quaternary\\,\\#3c3a3c\\)\\]{background-color:var(--colors-text-color-text-quaternary,#3c3a3c)}.bg-white{background-color:var(--color-white)}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\\[\\#dce7f2\\]{--tw-gradient-from:#dce7f2;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#dcebdd\\]{--tw-gradient-from:#dcebdd;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#f3d9c7\\]{--tw-gradient-from:#f3d9c7;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#f5e8c9\\]{--tw-gradient-from:#f5e8c9;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#f6e7c9\\]{--tw-gradient-from:#f6e7c9;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#f7d9df\\]{--tw-gradient-from:#f7d9df;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#bfd2e6\\]{--tw-gradient-to:#bfd2e6;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#e8cf9c\\]{--tw-gradient-to:#e8cf9c;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#e9c2a8\\]{--tw-gradient-to:#e9c2a8;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-white{--tw-gradient-to:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-clip-text{-webkit-background-clip:text;background-clip:text}.mask-intersect{-webkit-mask-composite:source-in;-webkit-mask-composite:source-in;mask-composite:intersect}.mask-alpha{-webkit-mask-source-type:alpha;-webkit-mask-source-type:alpha;mask-mode:alpha}.mask-size-\\[402px_874px\\]{-webkit-mask-size:402px 874px;mask-size:402px 874px}.mask-no-clip{-webkit-mask-clip:no-clip;mask-clip:no-clip}.mask-position-\\[-16px_-64px\\]{-webkit-mask-position:-16px -64px;mask-position:-16px -64px}.mask-position-\\[-16px_-132px\\]{-webkit-mask-position:-16px -132px;mask-position:-16px -132px}.mask-position-\\[-16px_-204px\\]{-webkit-mask-position:-16px -204px;mask-position:-16px -204px}.mask-position-\\[-16px_-272px\\]{-webkit-mask-position:-16px -272px;mask-position:-16px -272px}.mask-position-\\[-16px_-663px\\]{-webkit-mask-position:-16px -663px;mask-position:-16px -663px}.mask-position-\\[-16px_-715px\\]{-webkit-mask-position:-16px -715px;mask-position:-16px -715px}.mask-position-\\[-16px_-738px\\]{-webkit-mask-position:-16px -738px;mask-position:-16px -738px}.mask-position-\\[-179\\.5px_-681px\\]{-webkit-mask-position:-179.5px -681px;mask-position:-179.5px -681px}.mask-position-\\[-343px_-64px\\]{-webkit-mask-position:-343px -64px;mask-position:-343px -64px}.mask-position-\\[0px_-122px\\]{-webkit-mask-position:0 -122px;mask-position:0 -122px}.mask-position-\\[0px_-132px\\]{-webkit-mask-position:0 -132px;mask-position:0 -132px}.mask-position-\\[0px_-779px\\]{-webkit-mask-position:0 -779px;mask-position:0 -779px}.mask-position-\\[0px_-790px\\]{-webkit-mask-position:0 -790px;mask-position:0 -790px}.mask-position-\\[0px_-840px\\]{-webkit-mask-position:0 -840px;mask-position:0 -840px}.mask-position-\\[28px_239px\\]{-webkit-mask-position:28px 239px;mask-position:28px 239px}.mask-no-repeat{-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-\\[4px\\]{padding:4px}.p-\\[6px\\]{padding:6px}.p-\\[8px\\]{padding:8px}.p-\\[12px\\]{padding:12px}.p-\\[14px\\]{padding:14px}.p-\\[16px\\]{padding:16px}.p-\\[18px\\]{padding:18px}.p-\\[20px\\]{padding:20px}.p-\\[28px\\]{padding:28px}.px-\\[2px\\]{padding-inline:2px}.px-\\[4px\\]{padding-inline:4px}.px-\\[6px\\]{padding-inline:6px}.px-\\[8px\\]{padding-inline:8px}.px-\\[9px\\]{padding-inline:9px}.px-\\[10px\\]{padding-inline:10px}.px-\\[12px\\]{padding-inline:12px}.px-\\[14px\\]{padding-inline:14px}.px-\\[16px\\]{padding-inline:16px}.px-\\[18px\\]{padding-inline:18px}.px-\\[20px\\]{padding-inline:20px}.px-\\[22px\\]{padding-inline:22px}.px-\\[25px\\]{padding-inline:25px}.px-\\[28px\\]{padding-inline:28px}.py-\\[2px\\]{padding-block:2px}.py-\\[3px\\]{padding-block:3px}.py-\\[4px\\]{padding-block:4px}.py-\\[5px\\]{padding-block:5px}.py-\\[6px\\]{padding-block:6px}.py-\\[7px\\]{padding-block:7px}.py-\\[8px\\]{padding-block:8px}.py-\\[9px\\]{padding-block:9px}.py-\\[10px\\]{padding-block:10px}.py-\\[11px\\]{padding-block:11px}.py-\\[12px\\]{padding-block:12px}.py-\\[13px\\]{padding-block:13px}.py-\\[14px\\]{padding-block:14px}.py-\\[15px\\]{padding-block:15px}.py-\\[16px\\]{padding-block:16px}.pt-\\[2\\.333px\\]{padding-top:2.333px}.pt-\\[4px\\]{padding-top:4px}.pt-\\[6px\\]{padding-top:6px}.pt-\\[8px\\]{padding-top:8px}.pt-\\[10px\\]{padding-top:10px}.pt-\\[14px\\]{padding-top:14px}.pt-\\[16px\\]{padding-top:16px}.pt-\\[18px\\]{padding-top:18px}.pt-\\[20px\\]{padding-top:20px}.pt-\\[30px\\]{padding-top:30px}.pr-\\[6px\\]{padding-right:6px}.pr-\\[8px\\]{padding-right:8px}.pr-\\[14px\\]{padding-right:14px}.pr-\\[16px\\]{padding-right:16px}.pr-\\[18px\\]{padding-right:18px}.pr-\\[80px\\]{padding-right:80px}.pr-\\[90px\\]{padding-right:90px}.pr-px{padding-right:1px}.pb-\\[6px\\]{padding-bottom:6px}.pb-\\[7px\\]{padding-bottom:7px}.pb-\\[8px\\]{padding-bottom:8px}.pb-\\[10px\\]{padding-bottom:10px}.pb-\\[12px\\]{padding-bottom:12px}.pb-\\[14px\\]{padding-bottom:14px}.pb-\\[16px\\]{padding-bottom:16px}.pb-\\[18px\\]{padding-bottom:18px}.pb-\\[20px\\]{padding-bottom:20px}.pb-\\[25px\\]{padding-bottom:25px}.pb-\\[32px\\]{padding-bottom:32px}.pb-\\[34px\\]{padding-bottom:34px}.pl-\\[8px\\]{padding-left:8px}.pl-\\[14px\\]{padding-left:14px}.pl-\\[16px\\]{padding-left:16px}.pl-\\[20px\\]{padding-left:20px}.pl-\\[30px\\]{padding-left:30px}.pl-\\[48px\\]{padding-left:48px}.text-center{text-align:center}.text-right{text-align:right}.font-\\[\\'Aeonik_Soft_Pro\\:Medium\\'\\]{font-family:Aeonik Soft Pro\\:Medium}.font-\\[\\'Aeonik_Soft_Pro\\:Regular\\'\\]{font-family:Aeonik Soft Pro\\:Regular}.font-\\[\\'Aeonik_Soft_Pro\\:SemiBold\\'\\]{font-family:Aeonik Soft Pro\\:SemiBold}.font-\\[\\'Exposure\\[-10\\]\\:Regular\\'\\]{font-family:\"Exposure[-10]:Regular\"}.font-\\[\\'Inter\\:Italic\\'\\]{font-family:Inter\\:Italic}.font-\\[\\'Inter\\:Regular\\'\\]{font-family:Inter\\:Regular}.font-\\[\\'Noto_Sans_SC\\:Bold\\'\\]{font-family:Noto Sans SC\\:Bold}.font-\\[\\'Noto_Sans_SC\\:Medium\\'\\]{font-family:Noto Sans SC\\:Medium}.font-\\[\\'Noto_Sans_SC\\:Regular\\'\\]{font-family:Noto Sans SC\\:Regular}.font-\\[\\'SF_Pro\\:Semibold\\'\\]{font-family:SF Pro\\:Semibold}.font-\\[\\'Source_Serif_4\\:Italic\\'\\]{font-family:\"Source Serif 4:Italic\"}.font-\\[\\'Source_Serif_4\\:Medium\\'\\]{font-family:\"Source Serif 4:Medium\"}.font-\\[\\'Source_Serif_4\\:Regular\\'\\]{font-family:\"Source Serif 4:Regular\"}.font-\\[family-name\\:var\\(--typography-bodyl-regular-font\\,\\'Aeonik_Soft_Pro\\:Regular\\'\\)\\]{font-family:var(--typography-bodyl-regular-font,\"Aeonik Soft Pro:Regular\")}.font-\\[family-name\\:var\\(--typography-bodym-regular-font\\,\\'Aeonik_Soft_Pro\\:Regular\\'\\)\\]{font-family:var(--typography-bodym-regular-font,\"Aeonik Soft Pro:Regular\")}.font-\\[family-name\\:var\\(--typography-bodys-regular-font\\,\\'Aeonik_Soft_Pro\\:Regular\\'\\)\\]{font-family:var(--typography-bodys-regular-font,\"Aeonik Soft Pro:Regular\")}.font-\\[family-name\\:var\\(--typography-captionm-regular-font\\,\\'Aeonik_Soft_Pro\\:Regular\\'\\)\\]{font-family:var(--typography-captionm-regular-font,\"Aeonik Soft Pro:Regular\")}.font-\\[family-name\\:var\\(--typography-heading-m-font\\,\\'Exposure\\[-10\\]\\:Regular\\'\\)\\]{font-family:var(--typography-heading-m-font,\"Exposure[-10]:Regular\")}.font-\\[family-name\\:var\\(--typography-titlem-medium-font\\,\\'Aeonik_Soft_Pro\\:Medium\\'\\)\\]{font-family:var(--typography-titlem-medium-font,\"Aeonik Soft Pro:Medium\")}.text-\\[0px\\]{font-size:0}.text-\\[3\\.978px\\]{font-size:3.978px}.text-\\[6\\.63px\\]{font-size:6.63px}.text-\\[8\\.5px\\]{font-size:8.5px}.text-\\[8px\\]{font-size:8px}.text-\\[9\\.5px\\]{font-size:9.5px}.text-\\[9px\\]{font-size:9px}.text-\\[10\\.5px\\]{font-size:10.5px}.text-\\[10px\\]{font-size:10px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13\\.5px\\]{font-size:13.5px}.text-\\[13px\\]{font-size:13px}.text-\\[14\\.5px\\]{font-size:14.5px}.text-\\[14px\\]{font-size:14px}.text-\\[15\\.5px\\]{font-size:15.5px}.text-\\[15\\.912px\\]{font-size:15.912px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[20px\\]{font-size:20px}.text-\\[22px\\]{font-size:22px}.text-\\[24px\\]{font-size:24px}.text-\\[26px\\]{font-size:26px}.text-\\[28px\\]{font-size:28px}.text-\\[30px\\]{font-size:30px}.text-\\[36px\\]{font-size:36px}.text-\\[40px\\]{font-size:40px}.text-\\[length\\:var\\(--typography-bodyl-regular-size\\,16px\\)\\]{font-size:var(--typography-bodyl-regular-size,16px)}.text-\\[length\\:var\\(--typography-bodym-regular-size\\,14px\\)\\]{font-size:var(--typography-bodym-regular-size,14px)}.text-\\[length\\:var\\(--typography-bodys-regular-size\\,12px\\)\\]{font-size:var(--typography-bodys-regular-size,12px)}.text-\\[length\\:var\\(--typography-captionm-regular-size\\,10px\\)\\]{font-size:var(--typography-captionm-regular-size,10px)}.text-\\[length\\:var\\(--typography-heading-m-size\\,20px\\)\\]{font-size:var(--typography-heading-m-size,20px)}.text-\\[length\\:var\\(--typography-titlem-medium-size\\,16px\\)\\]{font-size:var(--typography-titlem-medium-size,16px)}.leading-\\[0\\]{--tw-leading:0;line-height:0}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-\\[1\\.3\\]{--tw-leading:1.3;line-height:1.3}.leading-\\[1\\.4\\]{--tw-leading:1.4;line-height:1.4}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.08\\]{--tw-leading:1.08;line-height:1.08}.leading-\\[1\\.12\\]{--tw-leading:1.12;line-height:1.12}.leading-\\[1\\.25\\]{--tw-leading:1.25;line-height:1.25}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-\\[12px\\]{--tw-leading:12px;line-height:12px}.leading-\\[18px\\]{--tw-leading:18px;line-height:18px}.leading-\\[20px\\]{--tw-leading:20px;line-height:20px}.leading-\\[22px\\]{--tw-leading:22px;line-height:22px}.leading-\\[24px\\]{--tw-leading:24px;line-height:24px}.leading-\\[26px\\]{--tw-leading:26px;line-height:26px}.leading-\\[normal\\]{--tw-leading:normal;line-height:normal}.leading-\\[var\\(--typography-bodyl-regular-height\\,22px\\)\\]{--tw-leading:var(--typography-bodyl-regular-height,22px);line-height:var(--typography-bodyl-regular-height,22px)}.leading-\\[var\\(--typography-bodym-regular-height\\,18px\\)\\]{--tw-leading:var(--typography-bodym-regular-height,18px);line-height:var(--typography-bodym-regular-height,18px)}.leading-\\[var\\(--typography-bodys-regular-height\\,18px\\)\\]{--tw-leading:var(--typography-bodys-regular-height,18px);line-height:var(--typography-bodys-regular-height,18px)}.leading-\\[var\\(--typography-captionm-regular-height\\,14px\\)\\]{--tw-leading:var(--typography-captionm-regular-height,14px);line-height:var(--typography-captionm-regular-height,14px)}.leading-\\[var\\(--typography-heading-m-height\\,26px\\)\\]{--tw-leading:var(--typography-heading-m-height,26px);line-height:var(--typography-heading-m-height,26px)}.leading-\\[var\\(--typography-titlem-medium-height\\,22px\\)\\]{--tw-leading:var(--typography-titlem-medium-height,22px);line-height:var(--typography-titlem-medium-height,22px)}.font-\\[590\\]{--tw-font-weight:590;font-weight:590}.font-\\[var\\(--typography-bodyl-regular-weight\\,normal\\)\\]{--tw-font-weight:var(--typography-bodyl-regular-weight,normal);font-weight:var(--typography-bodyl-regular-weight,normal)}.font-\\[var\\(--typography-bodym-regular-weight\\,normal\\)\\]{--tw-font-weight:var(--typography-bodym-regular-weight,normal);font-weight:var(--typography-bodym-regular-weight,normal)}.font-\\[var\\(--typography-captionm-regular-weight\\,normal\\)\\]{--tw-font-weight:var(--typography-captionm-regular-weight,normal);font-weight:var(--typography-captionm-regular-weight,normal)}.font-\\[var\\(--typography-heading-m-weight\\,normal\\)\\]{--tw-font-weight:var(--typography-heading-m-weight,normal);font-weight:var(--typography-heading-m-weight,normal)}.font-\\[var\\(--typography-titlem-medium-weight\\,normal\\)\\]{--tw-font-weight:var(--typography-titlem-medium-weight,normal);font-weight:var(--typography-titlem-medium-weight,normal)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.tracking-\\[0\\.2px\\]{--tw-tracking:.2px;letter-spacing:.2px}.tracking-\\[0\\.24px\\]{--tw-tracking:.24px;letter-spacing:.24px}.tracking-\\[0\\.28px\\]{--tw-tracking:.28px;letter-spacing:.28px}.tracking-\\[0\\.32px\\]{--tw-tracking:.32px;letter-spacing:.32px}.tracking-\\[0\\.44px\\]{--tw-tracking:.44px;letter-spacing:.44px}.tracking-\\[var\\(--typography-heading-m-tracking\\,0px\\)\\]{--tw-tracking:var(--typography-heading-m-tracking,0px);letter-spacing:var(--typography-heading-m-tracking,0px)}.\\[word-break\\:break-word\\]{word-break:break-word}.text-ellipsis{text-overflow:ellipsis}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.text-\\[\\#2a1a20\\]{color:#2a1a20}.text-\\[\\#2f7d72\\]{color:#2f7d72}.text-\\[\\#3a2530\\]{color:#3a2530}.text-\\[\\#3e7a55\\]{color:#3e7a55}.text-\\[\\#3e0010\\]{color:#3e0010}.text-\\[\\#4a3a40\\]{color:#4a3a40}.text-\\[\\#5b4951\\]{color:#5b4951}.text-\\[\\#6e3a55\\]{color:#6e3a55}.text-\\[\\#9f969b\\]{color:#9f969b}.text-\\[\\#240f1b\\]{color:#240f1b}.text-\\[\\#770523\\]{color:#770523}.text-\\[\\#a96c22\\]{color:#a96c22}.text-\\[\\#a6384d\\]{color:#a6384d}.text-\\[\\#b4486a\\]{color:#b4486a}.text-\\[\\#c9c1c5\\]{color:#c9c1c5}.text-\\[color\\:var\\(--backgroud-bg1\\,white\\)\\]{color:var(--backgroud-bg1,white)}.text-\\[color\\:var\\(--colors-brands-care-700\\,\\#9871d5\\)\\]{color:var(--colors-brands-care-700,#9871d5)}.text-\\[color\\:var\\(--colors-brands-care-900\\,\\#f7f3fc\\)\\]{color:var(--colors-brands-care-900,#f7f3fc)}.text-\\[color\\:var\\(--colors-brands-mom-700\\,\\#da5876\\)\\]{color:var(--colors-brands-mom-700,#da5876)}.text-\\[color\\:var\\(--colors-brands-mom-900\\,\\#3e0010\\)\\]{color:var(--colors-brands-mom-900,#3e0010)}.text-\\[color\\:var\\(--colors-brands-mom-900\\,\\#fff1f3\\)\\]{color:var(--colors-brands-mom-900,#fff1f3)}.text-\\[color\\:var\\(--colors-grays-1000\\,white\\)\\]{color:var(--colors-grays-1000,white)}.text-\\[color\\:var\\(--colors-text-color-text-inverse\\,\\#1c1c1e\\)\\]{color:var(--colors-text-color-text-inverse,#1c1c1e)}.text-\\[color\\:var\\(--colors-text-color-text-inverse\\,white\\)\\]{color:var(--colors-text-color-text-inverse,white)}.text-\\[color\\:var\\(--colors-text-color-text-primary\\,\\#240f1b\\)\\]{color:var(--colors-text-color-text-primary,#240f1b)}.text-\\[color\\:var\\(--colors-text-color-text-primary\\,\\#f7f3f6\\)\\]{color:var(--colors-text-color-text-primary,#f7f3f6)}.text-\\[color\\:var\\(--colors-text-color-text-quaternary\\,\\#e4e2e3\\)\\]{color:var(--colors-text-color-text-quaternary,#e4e2e3)}.text-\\[color\\:var\\(--colors-text-color-text-secondary\\,\\#9f969b\\)\\]{color:var(--colors-text-color-text-secondary,#9f969b)}.text-\\[color\\:var\\(--colors-text-color-text-secondary\\,\\#938e93\\)\\]{color:var(--colors-text-color-text-secondary,#938e93)}.text-\\[color\\:var\\(--colors-text-color-text-tertiary\\,\\#676267\\)\\]{color:var(--colors-text-color-text-tertiary,#676267)}.text-\\[color\\:var\\(--colors-text-color-text-tertiary\\,\\#bdb7ba\\)\\]{color:var(--colors-text-color-text-tertiary,#bdb7ba)}.text-\\[color\\:var\\(--labels-primary\\,white\\)\\]{color:var(--labels-primary,white)}.text-\\[color\\:var\\(--text-\\\\\\&-icon\\\\\\/white\\,white\\)\\]{color:var(--text-\\&-icon\\/white,white)}.text-\\[rgba\\(247\\,243\\,246\\,0\\.44\\)\\]{color:#f7f3f670}.text-\\[rgba\\(247\\,243\\,246\\,0\\.48\\)\\]{color:#f7f3f67a}.text-\\[transparent\\]{color:#0000}.text-white{color:var(--color-white)}.italic{font-style:italic}.not-italic{font-style:normal}.underline{text-decoration-line:underline}.decoration-solid{text-decoration-style:solid}.decoration-from-font{text-decoration-thickness:from-font}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-85{opacity:.85}.mix-blend-luminosity{mix-blend-mode:luminosity}.mix-blend-multiply{mix-blend-mode:multiply}.mix-blend-plus-lighter{mix-blend-mode:plus-lighter}.shadow-\\[-6px_0px_24px_0px_rgba\\(36\\,15\\,26\\,0\\.12\\)\\]{--tw-shadow:-6px 0px 24px 0px var(--tw-shadow-color,#240f1a1f);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_1px_24px_0px_rgba\\(0\\,0\\,0\\,0\\.15\\)\\]{--tw-shadow:0px 1px 24px 0px var(--tw-shadow-color,#00000026);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_2px_6px_0px_rgba\\(36\\,15\\,26\\,0\\.08\\)\\]{--tw-shadow:0px 2px 6px 0px var(--tw-shadow-color,#240f1a14);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_4px_12px_0px_rgba\\(0\\,0\\,0\\,0\\.08\\)\\]{--tw-shadow:0px 4px 12px 0px var(--tw-shadow-color,#00000014);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_4px_12px_0px_rgba\\(120\\,5\\,36\\,0\\.08\\)\\]{--tw-shadow:0px 4px 12px 0px var(--tw-shadow-color,#78052414);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_4px_24px_0px_rgba\\(0\\,0\\,0\\,0\\.04\\)\\]{--tw-shadow:0px 4px 24px 0px var(--tw-shadow-color,#0000000a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0px_6px_18px_0px_rgba\\(36\\,15\\,26\\,0\\.08\\)\\]{--tw-shadow:0px 6px 18px 0px var(--tw-shadow-color,#240f1a14);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[1\\.25px_0px_0px_-0\\.75px_\\#a6a6a6\\,-1\\.25px_0px_0px_-0\\.75px_\\#a6a6a6\\,0px_0px_0px_0\\.5px_\\#a6a6a6\\,0px_8px_15px_0px_rgba\\(0\\,0\\,0\\,0\\.04\\)\\]{--tw-shadow:1.25px 0px 0px -.75px var(--tw-shadow-color,#a6a6a6), -1.25px 0px 0px -.75px var(--tw-shadow-color,#a6a6a6), 0px 0px 0px .5px var(--tw-shadow-color,#a6a6a6), 0px 8px 15px 0px var(--tw-shadow-color,#0000000a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[1\\.25px_0px_0px_-0\\.75px_\\#d0d0d0\\,-1\\.25px_0px_0px_-0\\.75px_\\#d0d0d0\\,0px_0px_0px_0\\.5px_\\#e8e8e8\\,0px_8px_15px_0px_rgba\\(0\\,0\\,0\\,0\\.02\\)\\]{--tw-shadow:1.25px 0px 0px -.75px var(--tw-shadow-color,#d0d0d0), -1.25px 0px 0px -.75px var(--tw-shadow-color,#d0d0d0), 0px 0px 0px .5px var(--tw-shadow-color,#e8e8e8), 0px 8px 15px 0px var(--tw-shadow-color,#00000005);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0px_4px_4px_0px_rgba\\(122\\,119\\,128\\,0\\.04\\)\\]{--tw-shadow:inset 0px 4px 4px 0px var(--tw-shadow-color,#7a77800a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.blur-\\[50px\\]{--tw-blur:blur(50px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_6px_9px_rgba\\(36\\,15\\,26\\,0\\.06\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 6px 9px var(--tw-drop-shadow-color,#240f1a0f));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_6px_9px_rgba\\(120\\,5\\,36\\,0\\.07\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 6px 9px var(--tw-drop-shadow-color,#78052412));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_6px_9px_rgba\\(120\\,5\\,36\\,0\\.08\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 6px 9px var(--tw-drop-shadow-color,#78052414));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_8px_30px_rgba\\(0\\,0\\,0\\,0\\.05\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 8px 30px var(--tw-drop-shadow-color,#0000000d));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_10px_14px_rgba\\(120\\,5\\,36\\,0\\.16\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 10px 14px var(--tw-drop-shadow-color,#78052429));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-\\[0px_12px_16px_rgba\\(51\\,5\\,26\\,0\\.18\\)\\]{--tw-drop-shadow-size:drop-shadow(0px 12px 16px var(--tw-drop-shadow-color,#33051a2e));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur-\\[10px\\]{--tw-backdrop-blur:blur(10px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.\\[text-underline-position\\:from-font\\]{text-underline-position:from-font}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}";

const v1PostpartumStyles = `
  .v1-postpartum-home {
    --postpartum-serif:"Cozie Home Exposure","Source Serif 4",Georgia,serif;
    position:relative; height:100%; overflow:hidden; isolation:isolate; background:#f9f7f5; color:#240f1b;
    font-family:"Cozie Home Aeonik","Aeonik Soft Pro","Avenir Next",Arial,sans-serif;
  }
  .v1-postpartum-home :is(h1,h2,h3,p) { margin:0; }
  .v1-postpartum-home button { font:inherit; cursor:pointer; color:inherit; }
  .v1-postpartum-home button:focus-visible { outline:2px solid #770523; outline-offset:2px; }
  .postpartum-bg {
    position:absolute; inset:0 0 auto; height:776px; overflow:hidden; pointer-events:none;
    background:linear-gradient(#f8f4ee,transparent) left bottom 3px / 100% 156px no-repeat;
  }
  .postpartum-bg::before { content:""; position:absolute; inset:0 0 auto; height:617px; background:#f8f4ee; mask:var(--postpartum-mask) center top / 100% 617px no-repeat; }
  .postpartum-bg::after { content:""; position:absolute; inset:0 0 auto; height:176px; background:linear-gradient(#f8f4ee,transparent); }
  .postpartum-bg img { position:absolute; width:604px; height:604px; max-width:none; left:50%; top:-20px; translate:-50% 0; object-fit:cover; }
  .postpartum-nav { position:absolute; z-index:1; inset:62px 16px auto; display:flex; justify-content:space-between; align-items:center; gap:12px; }
  .postpartum-nav p { display:flex; align-items:center; gap:9px; font-size:16px; font-weight:500; line-height:22px; letter-spacing:.32px; }
  .postpartum-nav p img { width:24px; height:24px; border-radius:50%; object-fit:cover; }
  .postpartum-nav button { position:relative; isolation:isolate; display:grid; place-items:center; width:44px; height:44px; border:1px solid #ffffffbc; border-radius:50%; background:#ffffff80; backdrop-filter:blur(10px); }
  .postpartum-nav button::before { content:""; position:absolute; z-index:-1; inset:-2px; border-radius:50%; background:#240f1b0a; mask:var(--postpartum-glass-mask) center / 196px 196px no-repeat; filter:blur(10px); pointer-events:none; }
  .postpartum-nav button img { width:20px; height:20px; }
  .postpartum-nav [data-home-action="notifications"] img { width:18px; height:16px; }
  .postpartum-scroll { position:absolute; inset:106px 0 0; overflow:auto; overscroll-behavior-y:contain; scrollbar-width:none; padding:0 16px calc(104px + env(safe-area-inset-bottom, 0px)); }
  .postpartum-scroll::-webkit-scrollbar,.postpartum-rail::-webkit-scrollbar { display:none; }
  .postpartum-content { display:flex; flex-direction:column; gap:16px; }
  .postpartum-hero { padding:40px 0 24px; text-align:center; }
  .postpartum-hero h1 { display:grid; gap:4px; font:400 32px/38px var(--postpartum-serif); color:#770523; }
  .v1-postpartum-home:is([data-air1-welcome],[data-air1-pairing],[data-air1-pumping]) .postpartum-hero { display:none; }
  .v1-postpartum-home[data-air1-pairing="paired"] [data-home-action="add-device"] { display:none; }
  .v1-postpartum-home[data-air1-keyboard] .postpartum-scroll { bottom:var(--air1-keyboard-height); padding-bottom:24px; }
  .postpartum-heading { display:flex; align-items:center; justify-content:space-between; min-height:48px; padding:0 8px; gap:8px; }
  .postpartum-heading h2 { font-size:16px; font-weight:500; line-height:22px; letter-spacing:.32px; }
  .postpartum-heading button { display:flex; align-items:center; gap:4px; min-height:44px; padding:0; background:none; color:#240f1b70; font-size:14px; font-weight:500; letter-spacing:.28px; white-space:nowrap; }
  .postpartum-reminders,.postpartum-checkin,.postpartum-banner,.postpartum-shop { border-radius:24px; box-shadow:0 4px 24px #0000000a; }
  .postpartum-reminders { position:relative; padding:4px 16px; }
  .postpartum-reminders::before { content:""; position:absolute; inset:0; border-radius:inherit; background:#ffffffbf; mix-blend-mode:color-dodge; pointer-events:none; }
  .postpartum-reminder { position:relative; display:grid; grid-template-columns:32px minmax(0,1fr) auto; gap:8px; align-items:center; height:62px; }
  .postpartum-reminder + .postpartum-reminder { border-top:.5px solid #240f1b12; }
  .postpartum-reminder-icon { position:relative; display:grid; place-items:start; width:32px; height:32px; }
  .postpartum-reminder-icon img + img { position:absolute; top:9.75px; left:9.69px; opacity:.7; }
  .postpartum-reminder-copy { display:grid; min-width:0; }
  .postpartum-reminder strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px; font-weight:400; line-height:20px; letter-spacing:.28px; }
  .postpartum-reminder small { color:#1b18217a; font-size:12px; line-height:18px; letter-spacing:.24px; }
  .postpartum-reminder button { min-height:44px; padding:0; display:grid; place-items:center; background:none; color:#3e0010; font-size:12px; font-weight:500; letter-spacing:.24px; }
  .postpartum-reminder button[aria-pressed] { width:26px; }
  .v1-postpartum-home:not([data-air1-pumping]) :is(.air1-home-reminders,.air1-home-profile) { display:none; }
  .v1-postpartum-home[data-air1-pumping] { background:#f6f2ec; }
  .v1-postpartum-home[data-air1-pumping] :is(.postpartum-bg,.postpartum-return-notice,.air1-home-default,slot[name="air1-home-hero"]) { display:none; }
  .v1-postpartum-home[data-air1-pumping] .postpartum-reminders { background:#faf9f8; }
  .air1-home-reminders .postpartum-reminder { height:54px; }
  .air1-home-reminders .postpartum-reminder strong { font-size:15px; }
  .air1-home-reminders .air1-pairing-done { display:inline-flex; align-items:center; gap:6px; color:#770523; font-size:14px; white-space:nowrap; }
  .air1-home-reminders .air1-pairing-done span { display:grid; place-items:center; width:16px; height:16px; border-radius:50%; background:#770523; color:#fff; font-size:11px; }
  .air1-home-progress { display:grid; place-items:center; padding:0 11px; min-height:26px; border-radius:999px; background:#ffdde1; color:#770523; font-size:14px; white-space:nowrap; }
  .postpartum-start { display:grid; place-items:center; padding:0 12px; height:32px; border:1px solid #0000001a; border-radius:22px; }
  .postpartum-rail.postpartum-checkins { padding-block:0; }
  .postpartum-rail > .postpartum-checkin {
    display:grid; justify-items:center; align-content:center; gap:12px; width:108px; height:122px; padding:20px 8px;
    color:var(--checkin-ink,#770523); background:linear-gradient(var(--checkin-color,#ffdde1) var(--checkin-color-stop,0%),white);
    box-shadow:inset 0 4px 12px white, 0 4px 24px #0000000a;
  }
  .postpartum-checkin[data-kind="feeding"] { --checkin-ink:#1a5140; --checkin-color:#e0f0dc; --checkin-color-stop:25%; }
  .postpartum-checkin[data-kind="supplement"] { --checkin-ink:#7e451f; --checkin-color:#f7eac8; --checkin-color-stop:38%; }
  .postpartum-checkin-icon { position:relative; display:grid; place-items:center; width:32px; height:32px; }
  .postpartum-checkin:not([data-kind="supplement"]) .postpartum-checkin-icon { opacity:.7; }
  .postpartum-checkin[data-kind="feeding"] img { rotate:45deg; translate:2.3px -1.7px; }
  .postpartum-checkin strong,.postpartum-checkin small { display:block; }
  .postpartum-checkin strong { font-size:14px; font-weight:500; line-height:20px; letter-spacing:.28px; }
  .postpartum-checkin small { font-size:12px; line-height:18px; letter-spacing:.24px; opacity:.6; }
  .postpartum-banner { position:relative; overflow:hidden; height:184px; background:white; }
  .postpartum-banner > img { position:absolute; top:50%; left:0; width:473.655px; height:193.656px; translate:0 -50%; max-width:none; object-fit:cover; }
  .postpartum-banner::after { content:""; position:absolute; inset:0; background:#0003; pointer-events:none; }
  .postpartum-banner p { position:absolute; z-index:1; inset:102px auto auto 16px; color:#fff9e2; font:400 24px/29px var(--postpartum-serif); letter-spacing:-.48px; }
  .postpartum-pager { position:absolute; z-index:1; bottom:8px; left:50%; translate:-50% 0; display:flex; gap:4px; }
  .postpartum-pager i { width:4px; height:4px; border-radius:50%; background:#ffffff60; }
  .postpartum-pager i:nth-child(3) { background:white; }
  .postpartum-rail { display:flex; gap:12px; overflow-x:auto; scrollbar-width:none; scroll-snap-type:x proximity; padding:2px 16px 10px; margin:0 -16px; }
  .postpartum-rail > * { flex:none; scroll-snap-align:start; scroll-margin-inline:16px; }
  .postpartum-article { position:relative; overflow:hidden; width:248px; height:218px; border-radius:24px; background:white; text-align:left; box-shadow:0 4px 24px #0000000a; }
  .postpartum-article img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .postpartum-article img + img { height:140px; }
  .postpartum-article span { position:absolute; inset:auto 0 0; height:78px; display:flex; align-items:center; padding:10px 16px; background:#0003; backdrop-filter:blur(50px); font:400 16px/21px var(--postpartum-serif); color:white; }
  .postpartum-shop { width:211px; padding:32px 20px 20px; background:white; }
  .postpartum-product { display:grid; place-items:center; position:relative; height:128px; margin-bottom:24px; overflow:hidden; }
  .postpartum-product > div { position:relative; width:82px; height:128px; overflow:hidden; }
  .postpartum-product > div img { position:absolute; width:193.81%; height:124%; max-width:none; left:-47.55%; top:-12%; }
  .postpartum-product.speaker > div { width:128px; }
  .postpartum-product.speaker img { inset:0; width:100%; height:100%; object-fit:contain; }
  .postpartum-shop h3 { font-size:16px; line-height:22px; font-weight:500; }
  .postpartum-shop p { margin-top:12px; color:#503f49; font-size:12px; line-height:18px; }
  .postpartum-modal-copy { color:#503f49; font-size:14px; line-height:1.5; }
  .postpartum-return-notice {
    position:absolute; z-index:2; inset:auto 24px calc(94px + env(safe-area-inset-bottom, 0px)) auto;
    width:min(272px,calc(100% - 48px)); border-radius:22px; background:#fffbf5;
    box-shadow:0 10px 14px #78052429;
  }
  .v1-postpartum-home .postpartum-return-notice-open {
    display:grid; gap:10px; width:100%; padding:14px 14px 12px 16px; border-radius:inherit;
    background:transparent; text-align:left; font-size:14px; line-height:1.4;
  }
  .postpartum-return-notice-byline { display:flex; align-items:center; gap:6px; padding-right:40px; }
  .postpartum-return-notice-byline strong { color:#770523; font-size:13px; font-weight:500; }
  .postpartum-return-notice-byline small { color:#786f75; font-size:12px; }
  .postpartum-return-notice-title { font:italic 18px/1.25 "Source Serif 4", Georgia, serif; }
  .v1-postpartum-home .postpartum-return-notice-close {
    position:absolute; inset:0 0 auto auto; display:grid; place-items:center;
    width:44px; height:44px; border-radius:50%; background:transparent;
  }
  @media (prefers-reduced-motion:no-preference) {
    .postpartum-return-notice { animation:postpartum-return-notice-in 240ms ease-out both; }
  }
  @keyframes postpartum-return-notice-in { from { opacity:0; translate:0 6px; } }
`;

let v1PostpartumOffset = 0;
let v1CheckinOffset = 0;
let v1PumpingReminderDone = false;
const v1IsHomeRoute = hash => !hash || hash === '#v1/nudge';
let v1DemoHomeNavigation;
function v1GoDemoHomeRoute(hash) {
  const next = new URL(location.href);
  next.hash = hash;
  if (next.href === location.href) return;
  v1DemoHomeNavigation = {from:location.href,to:next.href};
  location.hash = hash;
}
function v1IsDemoHomeNavigation(event) {
  if (!v1DemoHomeNavigation || v1DemoHomeNavigation.from !== event.oldURL || v1DemoHomeNavigation.to !== event.newURL) return false;
  v1DemoHomeNavigation = null;
  return true;
}
let v1HomeVisited = v1IsHomeRoute(location.hash);
let v1HomeReturns = 0;
let v1HomeReturnNoticeOpen = false;

function v1MountHomeReturnNotice(page) {
  if (!v1HomeReturnNoticeOpen || !page || page.querySelector('.postpartum-return-notice')) return;
  page.insertAdjacentHTML('beforeend', `<aside class="postpartum-return-notice" data-node-id="1209:11457" aria-label="Cozie notification">
    <button type="button" class="postpartum-return-notice-open" data-home-action="open-return-notice">
      <span class="postpartum-return-notice-byline"><strong>Cozie</strong><small>· just now</small></span>
      <span class="postpartum-return-notice-title">9 feeds since 7 AM</span>
      <span>Growth-spurt week. Check she’s getting enough?</span>
    </button>
    <button type="button" class="postpartum-return-notice-close" data-home-action="dismiss-return-notice" aria-label="Dismiss notification"><img src="${v1Asset('assets/v1/home-postpartum-nudge-close.svg')}" alt=""></button>
  </aside>`);
}

function v1UpdateHomeReturnNotice(oldURL) {
  if (!document.documentElement.classList.contains('prototype-tab-host')) return;
  if (!v1IsHomeRoute(location.hash)) {
    v1HomeReturnNoticeOpen = false;
    v1Canvas.querySelector('.postpartum-return-notice')?.remove();
  } else if (!v1IsHomeRoute(new URL(oldURL).hash)) {
    if (v1HomeVisited) v1HomeReturns++;
    v1HomeVisited = true;
    v1HomeReturnNoticeOpen = v1HomeReturns === 2;
    v1MountHomeReturnNotice(v1Canvas.querySelector('.v1-postpartum-home'));
  }
}

function v1OpenHomeReturnNotice() {
  if (!v1HomeReturnNoticeOpen || window.CozieAir1FirstPump?.homeSession()) return false;
  v1HomeReturnNoticeOpen = false;
  const [title,,reply] = v1ReminderTypes.feeding;
  v1State.chatReturn = 'nudge';
  v1State.diaryReply = [title,reply];
  v1Go('chat');
  return true;
}

function v1PostpartumHome() {
  const asset = name => v1Asset('assets/v1/home-postpartum-' + name);
  const image = (name, extra = '') => `<img src="${asset(name)}" alt="" ${extra}>`;
  const heading = (name, action = '', label = 'View all') =>
    `<header class="postpartum-heading"><h2>${name}</h2>${action ? `<button type="button" data-home-action="${action}" aria-label="${name}: ${label}">${label}${image('lineicon2.svg')}</button>` : ''}</header>`;
  const articles = [
    ['A Complete Guide to Newborn Bathing Bathing...','rectangle400770382.png'],
    ['How to Use a Breast Massager to Relieve Clogged Milk','rectangle400770381.png']
  ];
  const products = [
    ['CozyBreath Air purifier','Create a cleaner and healthier environment for you sleep'],
    ['WN08 Relax & Sleep Light Speaker','See and talk to your baby from anywhere at home']
  ];
  const reminderRows = [
    ['Add your device.', 'add-device', image('reminder-device.svg'), '14:8921'],
    ['Start pumping.', 'toggle-pumping', image('reminder-pump-background.svg') + image('reminder-pump-icon.svg'), '14:8935'],
    ['Chat with Cozie AI', 'chat', image('reminder-cozie.svg'), '14:8951']
  ];
  const pumpingCheck = () => v1PumpingReminderDone
    ? `<img src="${v1Asset('assets/v1/reminder-figma-check.svg')}" alt="">`
    : image('reminder-unchecked.svg');
  const reminders = reminderRows.map(([label, action, icon, node]) => {
    const toggle = action === 'toggle-pumping';
    return `<div class="postpartum-reminder" data-node-id="${node}">
      <span class="postpartum-reminder-icon">${icon}</span>
      <span class="postpartum-reminder-copy"><small>All Day</small><strong>${label}</strong></span>
      <button type="button" data-home-action="${action}" aria-label="${label}"${toggle ? ` aria-pressed="${v1PumpingReminderDone}"` : ''}>${toggle ? pumpingCheck() : '<span class="postpartum-start">Start</span>'}</button>
      ${action === 'add-device' ? '<slot name="air1-home-pairing-status"></slot>' : ''}
    </div>`;
  }).join('');
  const pumpingReminderRows = [
    ['Connect your pump',image('reminder-device.svg')],
    ['Get your pump ready',image('reminder-cozie.svg')],
    ['First pumping session',image('reminder-pump-background.svg') + image('reminder-pump-icon.svg')]
  ];
  const pumpingReminders = pumpingReminderRows.map(([label,icon],index)=>`<div class="postpartum-reminder">
    <span class="postpartum-reminder-icon">${icon}</span><strong>${label}</strong>
    ${index === 2 ? '<span class="air1-home-progress">In progress</span>' : '<span class="air1-pairing-done"><span aria-hidden="true">✓</span> Done</span>'}
  </div>`).join('');
  const checkins = [
    ['Pump', 'No records', 'pump', 'pump', '14:14831'],
    ['Feeding', 'No records', 'feeding', 'feeding', '14:14841'],
    ['Supplement', 'No records', 'supplement', 'supplement', '14:14846'],
    ['Pump', '1h 30m ago', 'pump', 'pump-recorded', '14:14851']
  ].map(([name, status, kind, icon, node]) => `<button type="button" class="postpartum-checkin" data-kind="${kind}" data-node-id="${node}" data-home-action="calendar">
      <span class="postpartum-checkin-icon">${image('checkin-' + icon + '.svg')}</span>
      <span><strong>${name}</strong><small>${status}</small></span>
    </button>`).join('');
  v1Canvas.innerHTML = `<div class="v1-postpartum-home prototype-home-page" data-node-id="14:8835" aria-label="Home">
    <div class="postpartum-bg" style="--postpartum-mask:url('${asset('rectangle400770529.svg')}')">${image('image209.png')}</div>
    <header class="postpartum-nav" aria-label="Home toolbar" style="--postpartum-glass-mask:url('${asset('blur.svg')}')">
      <button type="button" data-home-action="calendar" aria-label="Calendar">${image('lineicon.svg')}</button>
      <p>${image('profilepicture.png')}<span class="air1-home-default">Hi, Clare</span><span class="air1-home-profile">Hi, lumi</span></p>
      <button type="button" data-home-action="notifications" aria-label="Notifications">${image('notifications.svg')}</button>
    </header>
    <main class="postpartum-scroll" aria-label="Home content" tabindex="0"><div class="postpartum-content">
      <slot name="air1-home-hero"></slot>
      <slot name="air1-home-pumping"></slot>
      <section class="postpartum-hero" data-node-id="14:8864"><h1><span>Welcome to life</span><span>with baby</span></h1></section>
      <section data-node-id="14:8887">${heading('Reminders','reminders','3')}<div class="postpartum-reminders">
        <div class="air1-home-default">${reminders}</div><div class="air1-home-reminders">${pumpingReminders}</div>
      </div></section>
      <section data-node-id="14:14828">${heading('Daily Check-ins','calendar')}<div class="postpartum-rail postpartum-checkins" tabindex="0" role="region" aria-label="Daily Check-ins">${checkins}</div></section>
      <section class="postpartum-banner" aria-label="One app. Every moment.">${image('image6346526.png')}<p>One app.<br>Every moment.</p><div class="postpartum-pager" aria-hidden="true"><i></i><i></i><i></i><i></i></div></section>
      <section>${heading('Things to read','articles')}<div class="postpartum-rail" tabindex="0" aria-label="Articles">${articles.map(([title, file], i) => `<button type="button" class="postpartum-article" data-home-action="article-${i}">${image(file)}${image(file)}<span>${title}</span></button>`).join('')}</div></section>
      <section>${heading('Featured goods','products')}<div class="postpartum-rail" tabindex="0" aria-label="Featured goods">${products.map(([title, copy], i) => `<article class="postpartum-shop"><div class="postpartum-product${i ? ' speaker' : ''}"><div>${image('p1airpurifier1.png')}${i ? image('p1airpurifier2.png') : ''}</div></div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div></section>
    </div></main>
    <slot name="air1-home-keyboard"></slot>
  </div>`;

  const page = v1Canvas.firstElementChild;
  v1MountHomeReturnNotice(page);
  const scroll = page.querySelector('.postpartum-scroll');
  const checkinRail = page.querySelector('.postpartum-checkins');
  scroll.scrollTop = v1PostpartumOffset;
  checkinRail.scrollLeft = v1CheckinOffset;
  scroll.addEventListener('scroll', () => { v1PostpartumOffset = scroll.scrollTop; }, {passive:true});
  checkinRail.addEventListener('scroll', () => { v1CheckinOffset = checkinRail.scrollLeft; }, {passive:true});
  window.CozieAir1Welcome?.mount(page);
  window.CozieAir1Pairing?.mount(page);
  window.CozieAir1PumpingHome?.mount(page);
  page.addEventListener('click', event => {
    const trigger = event.target.closest('[data-home-action]');
    const action = trigger?.dataset.homeAction;
    if (!action) return;
    window.CozieAir1Welcome?.dismissKeyboard();
    if (action === 'open-return-notice') return v1OpenHomeReturnNotice();
    if (action === 'dismiss-return-notice') {
      v1HomeReturnNoticeOpen = false;
      trigger.closest('.postpartum-return-notice').remove();
      return page.querySelector('[data-home-action="notifications"]').focus({preventScroll:true});
    }
    if (action === 'calendar') return v1Legacy('calendar');
    if (action === 'notifications') {
      v1NextReminder('nudge');
      if (!v1ActiveReminder) return v1Dialog('Notifications', v1Element('p','No new notifications.'));
      const [title, description] = v1ReminderTypes[v1ActiveReminder.type];
      const body = v1Element('div');
      body.append(v1Element('h3',title),v1Element('p',description),v1NudgeActions());
      return v1Dialog('Notifications', body);
    }
    if (action === 'reminders') {
      const rows = page.hasAttribute('data-air1-pumping') ? pumpingReminderRows : reminderRows;
      return v1Dialog('Reminders',v1Element('p',rows.map(([label])=>label).join(' · '),'postpartum-modal-copy'));
    }
    if (action === 'add-device') {
      if (window.CozieAir1Pairing?.startSearch()) return;
      window.dispatchEvent(new Event('device-assistant-select-device'));
      return;
    }
    if (action === 'chat') return v1Legacy('chat');
    if (action === 'toggle-pumping') {
      v1PumpingReminderDone = !v1PumpingReminderDone;
      trigger.setAttribute('aria-pressed', String(v1PumpingReminderDone));
      trigger.innerHTML = pumpingCheck();
      return;
    }
    const titles = action === 'products' ? products : articles;
    const body = v1Element('ul');
    for (const [title] of titles) body.append(v1Element('li',title));
    if (action === 'articles' || action === 'products') return v1Dialog(action === 'articles' ? 'Things to read' : 'Featured goods', body);
    if (action.startsWith('article-')) {
      const [title,file] = articles[Number(action.at(-1))];
      const preview = v1Element('img');
      preview.src = asset(file);
      preview.alt = '';
      return v1Dialog(title,preview);
    }
  });
}


const v1Groups = [
  ['Data & Memory', [
    ['intro', 2587, 'Choose what Cozie can do'], ['health', 2639, 'Apple Health permissions'],
    ['checkup', 2686, 'First insight and checkup upload'], ['personal', 2293, 'Answer with data sources'],
  ]],
  ['Expert guidance', [
    ['experts', 2964, 'Swipeable expert cards'], ['reader', 3004, 'Full-screen expert cards'],
    ['quote', 3508, 'Source excerpt'], ['points', 3545, 'Key points'],
    ['follow', 3368, 'Conversation with follow-up questions'], ['suggestions', 3418, 'Conversation with suggested questions'],
    ['expert-spec', 3034, 'Expert card specification', 639],
  ]],
  ['Diary & insights', [
    ['sidebar', 5542, 'History and My Diary'], ['nudge', 5437, 'Home insight notification'],
    ['letter', 5143, 'Welcome letter'], ['today', 5182, 'Cozie home and daily brief'],
    ['diary', 5269, 'Today’s story'],
  ]],
  ['Batch care logging', [
    ['batch', 3715, 'Mixed attachment composer'], ['review', 3766, 'Review recognized records'],
    ['batch-states', 3854, 'Saved and exception states', 483],
  ]],
  ['Dark mode', [
    ['night', 4533, 'Cozie chat home'], ['night-sleep', 4609, 'Sleep schedule'],
    ['night-pump', 6093, 'Pumping schedule'], ['night-files', 4801, 'Attachments and reply'],
    ['night-log', 4903, 'Care log and timer'],
  ]],
];
const v1OnboardingScenes = new Set(['intro','health','checkup','care','chat','mom','baby','personal']);
const v1FullscreenChatScenes = new Set(['intro','chat','chat-motion']);
const v1SheetFlowScenes = new Set(['intro','chat','health','care','checkup','personal','experts','quote','points','review']);
const v1Scenes = Object.fromEntries(v1Groups.flatMap(([, list]) => list.map(row => [row[0], row])));
v1Scenes.mom = ['mom',2500,'Memory · Clare'];
v1Scenes.baby = ['baby',2769,'Memory · Bonnie'];
v1Scenes.care = ['care',2639,'Care log permissions'];
v1Scenes.chat = ['chat',2587,'Cozie AI conversation'];
v1Scenes['chat-motion'] = ['chat-motion',2587,'Work Pumping Checklist'];
const v1MascotPath = 'assets/v1/149a74dacb20d6479fde5cfc.png';
const v1Host = document.querySelector('#cozie-v1');
const v1InSheet = window.parent !== window && new URLSearchParams(location.search).get('cozie') === 'sheet';
const v1InReportDemo = v1InSheet && new URLSearchParams(location.search).get('reportDemo') === '1';
if (v1InSheet) document.body.classList.add('cozie-in-sheet');
const v1Shadow = v1Host.attachShadow({ mode: 'open' });
const v1Styles = document.createElement('style');
v1Styles.textContent = v1ReferenceCss;
v1Shadow.append(v1Styles);
CozieStatusBar.install(v1Shadow);
installAllSkillsStyles(v1Shadow);
const v1Ui = document.createElement('style');
v1Ui.textContent = `
  ${v1PostpartumStyles}
  :host { color:#240f1b; color-scheme:light; --cozie-brand:#770523; }
  .v1-canvas { width:402px; position:absolute; inset:0 auto auto 0; transform-origin:0 0; overflow:hidden; font-family:"Aeonik Soft Pro","Avenir Next",Arial,sans-serif; }
  .prototype-home-page { border:0 !important; border-radius:0 !important; }
  .prototype-home-page > :is([data-name^="Shell/Tab bar"], [data-name="Shell/Home indicator"], [data-name="Badge"]) { display:none; }
  .v1-canvas > .prototype-home-page > [data-name="Shell/Status bar"] { visibility:hidden; }
  .v1-canvas[data-sheet] > :first-child { border:0; border-radius:0; }
  .v1-canvas[data-sheet="flow"] > :first-child { background-image:none !important; }
  .v1-canvas[data-sheet] :is([data-name="Shell/Status bar"], [data-name="Status bar - iPhone"], [data-name="Shell/Home indicator"], [data-name="Tab Bar - iPhone"], [data-name^="Shell/Tab bar"], .v1-night-tabs) { display:none; }
  .v1-canvas[data-sheet] [data-name="Shell/Top bar"] { left:0; }
  .v1-canvas[data-sheet] [data-node-id="1:5274"] { left:72px; }

  .v1-chat-topic { position:absolute; inset:0 123px 0 67px; align-content:center; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:14px; font-weight:600; visibility:visible; }
  .v1-chat-topic::before { content:""; display:inline-block; width:12px; height:12px; margin-right:7px; border-radius:50%; background:linear-gradient(90deg,#ffd4dc,#f29bae); vertical-align:-1px; }
  [data-sheet] .v1-chat-topic { right:122px; }
  :is(.v1-packing-chat, .v1-pump-pain-turn) .v1-progress::before { display:none; }
  .v1-packing-chat [data-name="Shell/Input bar"] { height:calc(52px + var(--composer-extra, 0px)); }
  .v1-canvas[data-fullscreen-chat] > .v1-packing-chat .v1-conversation { bottom:calc(134px + var(--composer-extra, 0px)); }
  .v1-packing-chat textarea.v1-composer-entry {
    box-sizing:border-box; inset-block:50% auto; transform:translateY(-50%);
    height:20px; padding:0; line-height:20px; resize:none;
    overflow-y:auto; overflow-x:hidden; overflow-wrap:anywhere; scrollbar-width:none;
  }
  .v1-packing-chat [data-name="Shell/Input bar"] > :is(.v1-send,[data-node-id="1:40"]) {
    top:50%; transform:translateY(-50%);
  }
  .v1-thinking-dots { display:inline-flex; gap:4px; }
  .v1-thinking-dots i { width:6px; height:6px; border-radius:50%; background:#b63355; }
  @media (prefers-reduced-motion:no-preference) {
    .v1-thinking-dots i { animation:v1-pulse 450ms ease-in-out infinite alternate; }
    .v1-thinking-dots i:nth-child(2) { animation-delay:90ms; }
    .v1-thinking-dots i:nth-child(3) { animation-delay:180ms; }
    .v1-packing-chat .v1-turn:last-child .v1-user-bubble, .v1-pump-pain-sending .v1-user-bubble { animation:v1-send-bubble 220ms ease-out both; }
    .v1-pump-pain-card, .v1-pump-pain-reply { animation:v1-send-bubble 220ms ease-out both; }
  }
  @keyframes v1-send-bubble { from { opacity:0; translate:0 6px; } }
  .v1-canvas[data-rabbit-toolbar] [data-name="Shell/Top bar"] { visibility:hidden; }
  .v1-canvas[data-sheet] [data-name="Shell/Top bar"] > [aria-label="New chat"] { left:auto; right:70px; }
  .v1-canvas[data-sheet="flow"] [data-name="Shell/Input bar"] { top:auto; bottom:22px; }
  .v1-canvas[data-sheet="flow"] .v1-quick-actions { top:auto; bottom:86px; }
  .v1-canvas[data-sheet="flow"] .v1-conversation { bottom:86px; }
  .v1-canvas[data-sheet="flow"] > :first-child > [data-name="Content"] {
    max-height:calc(100% - 209px);
    overflow:auto;
    overscroll-behavior:contain;
    scrollbar-width:thin;
  }
  .v1-canvas[data-sheet="flow"]:has(.v1-quick-actions) > :first-child > [data-name="Content"] { max-height:calc(100% - 259px); }
  .v1-canvas[data-fullscreen-chat] > :first-child :is([data-name="Tab Bar - iPhone"],[data-name^="Shell/Tab bar"],[data-name="Shell/Home indicator"]) { display:none; }
  .v1-canvas[data-fullscreen-chat] > :first-child [data-name="Shell/Input bar"] { top:auto; bottom:22px; }
  .v1-canvas[data-fullscreen-chat] > :first-child :is(.v1-conversation,.v1-quick-actions) { top:auto; bottom:86px; }
  .v1-canvas[data-fullscreen-chat] > :first-child .v1-conversation { top:120px; }
  .v1-canvas[data-fullscreen-chat] > :first-child > [data-name="Content"] {
    max-height:calc(100% - 209px); overflow:auto; overscroll-behavior:contain;
  }
  .v1-canvas[data-fullscreen-chat] > :first-child [data-name="Shell/Top bar"] > [aria-label="New chat"] { left:auto; right:70px; }
  .v1-fullscreen-chat-close {
    position:absolute; top:5px; right:16px; display:grid; place-items:center; width:44px; height:44px;
    padding:0; border:1px solid #fff; border-radius:50%; background:#ffffffb3;
    box-shadow:0 4px 12px #78052414; cursor:pointer;
  }
  .v1-fullscreen-chat-close img { width:24px; height:24px; }
  .v1-chat-transition-underlay {
    position:absolute; inset:0; background:#efebea; overflow:hidden; pointer-events:none;
  }
  .v1-chat-transition-underlay::after {
    content:""; position:absolute; inset:0; background:#240f1b20;
  }
  @media (max-width:600px) {
    .v1-canvas[data-fullscreen-chat] > :first-child { border:0; border-radius:0; }
    :host([data-home-tab]) .v1-canvas,
    :host([data-home-tab]) .v1-canvas > .prototype-home-page { overflow:visible; }
  }
  [class*="Aeonik_Soft_Pro"] { font-family:"Aeonik Soft Pro","Avenir Next",Arial,sans-serif; letter-spacing:-.17px; }
  [class*="Aeonik_Soft_Pro:Medium"] { font-weight:500; }
  [class*="Aeonik_Soft_Pro:SemiBold"], [class*="Aeonik_Soft_Pro:Bold"] { font-weight:600; }
  [class*="Source_Serif_4"] { font-family:"Source Serif 4",Georgia,serif; }
  [class*="Source_Serif_4:Regular"] { font-weight:400; }
  :is([data-name="Tab Bar - iPhone"],[data-name^="Shell/Tab bar"]) [data-name="Fill + Shadow"] > [aria-hidden] { display:none; }
  :is([data-name="Tab Bar - iPhone"],[data-name^="Shell/Tab bar"]) [data-name="Glass Effect"] {
    background:linear-gradient(180deg,rgba(227,226,226,.62),rgba(247,246,246,.73) 54%,rgba(255,255,255,.8));
    box-shadow:inset 0 0 0 1px #fff,0 0 0 .5px #d8d4d5,0 8px 15px #240f1b06;
    backdrop-filter:blur(14px);
    pointer-events:none;
  }
  [data-name="Search"] [data-name="Glass Effect"], [data-name="Liquid Glass · IP"] [data-name="Glass Effect"] {
    background:linear-gradient(160deg,#f1eeee9e,#fff9);
  }
  .v1-disabled-tab, .v1-tab-label-disabled, .v1-night-tabs button:disabled { opacity:.5; cursor:default; }
  .v1-cozie-control img:not(.v1-cozie-icon) { visibility:hidden; }
  .v1-cozie-control:is([aria-current],:active)::before {
    content:""; position:absolute; z-index:1; inset:50% auto auto 50%; width:62px; height:62px; transform:translate(-50%,-50%);
    background:url("${v1Asset('assets/v1/968a8b5a24aa38e01f6798d0.svg')}") center no-repeat; pointer-events:none;
  }
  .v1-cozie-control .v1-cozie-icon {
    position:absolute; z-index:2; inset:calc(50% - .5px) auto auto 50%; width:40px; height:40px;
    transform:translate(-50%,-50%); object-fit:contain; pointer-events:none;
  }
  [class*="Exposure"] { font-family:Exposure,Georgia,serif; }
  [class*="SF_Pro"] { font-family:-apple-system,"Arial",sans-serif; }
  [data-v1-action] { cursor:pointer; }
  [data-v1-action]:focus-visible, input:focus-visible, button:focus-visible, a:focus-visible { outline:2px solid #b63355; outline-offset:2px; }
  [data-node-id="1:2593"] > [data-v1-action]:focus-visible { outline-offset:-2px; }
  [data-node-id="1:2593"] > [data-v1-action]:active { background:#fff1f3; }
  [data-node-id="1:2593"] [id^="cozie-guide-data-"] { color:#73656c; white-space:normal; }
  [data-node-id="1:2615"] { min-height:44px; align-items:center; }
  .v1-history-close { position:absolute; inset:0 0 0 310px; background:transparent; cursor:pointer; }
  .v1-history-close:focus-visible { outline-offset:-2px; }
  .v1-canvas[data-history-preview] > :first-child {
    translate:310px 0; border-radius:48px; box-shadow:-6px 0 24px #240f1b1f;
  }
  .v1-canvas[data-history-preview] > .v1-history-drawer {
    position:absolute; inset:0; background:linear-gradient(to right, white 310px, transparent 310px);
  }
  .v1-history-drawer :is([data-node-id="1:5620"], [data-node-id="1:5623"]) { top:auto; bottom:34px; }
  .v1-history-entries { position:absolute; inset:198px auto 112px 8px; width:294px; overflow:auto; scrollbar-width:thin; }
  .v1-history-date { padding:0 16px; margin:0 0 8px; line-height:20px; font-size:14px; color:#9f969b; }
  .v1-history-date:not(:first-child) { margin-top:20px; }
  .v1-history-entry {
    display:flex; width:100%; min-height:44px; gap:10px; align-items:center; justify-content:space-between;
    padding:8px 14px 8px 16px; border:0; border-radius:12px; background:transparent;
    color:#240f1b; text-align:left; font:inherit; font-size:16px; line-height:20px; cursor:pointer;
  }
  .v1-history-entry[aria-current="true"] { background:#f0eeef; }
  .v1-history-entry time { color:#9f969b; font-size:14px; white-space:nowrap; }
  [data-name="Card/Permission · Care log"] [data-node-id="1:2661"] { border-bottom:0; }
  .v1-panel { position:absolute; z-index:20; inset:0; display:grid; align-items:end; background:#240f1b58; }
  .v1-panel > section { max-height:80%; overflow:auto; padding:24px 20px 28px; background:#f9f7f5; border-radius:28px 28px 0 0; box-shadow:0 -16px 46px #240f1b19; }
  .v1-panel h2 { font-size:20px; font-weight:600; margin-bottom:12px; }
  .v1-panel p { margin-bottom:12px; line-height:1.45; }
  .v1-panel label { display:block; margin-bottom:8px; }
  .v1-panel button, .v1-panel a { display:inline-flex; justify-content:center; align-items:center; padding:10px 16px; min-height:42px; margin:3px 5px 3px 0; border-radius:23px; font-size:14px; cursor:pointer; background:#eee9ea; text-decoration:none; }
  .v1-panel button.primary { color:white; background:#770523; }
  .v1-panel input:not([type=checkbox]), .v1-panel textarea { display:block; width:100%; min-height:44px; padding:10px 12px; margin:6px 0 10px; border:1px solid #e6dadd; border-radius:13px; background:white; }
  .v1-panel input[type=checkbox] { accent-color:#770523; }
  .v1-toast { position:absolute; z-index:40; top:108px; left:50%; transform:translateX(-50%); max-width:88%; width:max-content; padding:11px 18px; border-radius:25px; background:#fff; box-shadow:0 8px 25px #240f1b23; font-size:14px; }
  .v1-index { width:402px; height:100%; overflow:auto; padding:22px 16px 26px; background:#f9f7f5; }
  .v1-index h1 { font:400 28px Georgia,serif; margin:13px 0 20px; }
  .v1-index h2 { margin:18px 0 5px; color:#770523; font-weight:600; }
  .v1-index p { margin:4px 0; }
  .v1-index a { display:inline-block; padding:6px 0; color:#240f1b; text-decoration:underline; text-underline-offset:3px; }
  .v1-index .row { display:flex; justify-content:space-between; border-bottom:1px solid #eee5e8; }
  .v1-index .row a:first-child { flex:1; text-decoration:none; }
  .v1-index .row a:last-child { padding-inline:8px; }
  .v1-composer-entry { position:absolute; z-index:2; left:48px; right:49px; inset-block:6px; width:calc(100% - 97px); font:inherit; font-size:16px; border:0; outline:0; background:transparent; }
  .v1-composer-entry::placeholder { color:#9f969b; }
  .v1-progress { min-height:24px; color:#67555d; display:flex; align-items:center; gap:8px; }
  .v1-progress::before { content:""; flex:0 0 7px; height:7px; border-radius:50%; background:#b63355; animation:v1-pulse 850ms ease-in-out infinite alternate; }
  @keyframes v1-pulse { from { opacity:.35; } to { opacity:1; } }
  @media (prefers-reduced-motion: reduce) { .v1-progress::before { animation:none; } }
  .v1-send.v1-stop { display:grid; place-items:center; }
  .v1-stop::before { content:""; width:11px; height:11px; background:white; border-radius:2px; }
  .v1-checklist-row { display:flex; align-items:center; gap:10px; min-height:44px; padding:6px 12px; border-radius:12px; background:#f9f7f5; }
  .v1-checklist-row input { appearance:none; display:grid; place-items:center; width:20px; height:20px; flex:none; border:1px solid #a99b9d; border-radius:50%; }
  .v1-checklist-row input:checked { background:#240f1b; border-color:#240f1b; }
  .v1-checklist-row input:checked::after { content:""; width:8px; height:5px; border:solid white; border-width:0 0 1.5px 1.5px; transform:translateY(-1px) rotate(-45deg); }
  .v1-checklist .v1-guide-actions { justify-content:space-between; flex-wrap:wrap; }
  .v1-checklist .v1-guide-actions button { min-height:44px; }
  .v1-checklist .v1-guide-actions button:not(.primary) { color:#67555d; background:#f9f7f5; opacity:1; }
  .v1-progress-retry { justify-self:start; padding:6px 14px; border-radius:20px; border:1px solid #e6dadd; }
  .v1-walkthroughs { padding:0 0 14px; border-bottom:1px solid #eee5e8; }
  .v1-walkthroughs p { margin:10px 0; }
  .v1-walkthroughs button { display:block; padding:6px 2px; min-height:42px; text-align:left; color:var(--cozie-brand); }
  [data-name="Shell/Input bar"]:has(.v1-persistent-skills) { overflow:visible!important; }
  .v1-persistent-skills { position:absolute; left:0; bottom:calc(100% + 8px); width:100%; display:flex; gap:8px; align-items:center; overflow-x:auto; scrollbar-width:none; z-index:5; }
  .v1-persistent-skills::-webkit-scrollbar { display:none; }
  .v1-persistent-skills button { display:flex; flex:none; gap:6px; align-items:center; height:40px; padding:0 12px; border:0; border-radius:100px; background:white; color:#240f1b; font:400 14px/18px "Aeonik Soft Pro","Avenir Next",Arial,sans-serif; white-space:nowrap; cursor:pointer; }
  .v1-persistent-skills button:focus-visible { outline:2px solid #770523; outline-offset:-2px; }
  .v1-persistent-skills img { width:18px; height:18px; object-fit:contain; }
  .v1-skill-strip .v1-skill-menu {
    display:flex; flex:none; align-items:center; justify-content:center; width:40px; height:40px; padding:0;
    border:1px solid white; border-radius:100px; background:white; backdrop-filter:blur(10px); cursor:pointer;
  }
  .v1-skill-strip .v1-skill-menu img { width:14px; height:14px; object-fit:cover; }
  .v1-skill-strip .v1-skill-menu:focus-visible { outline:2px solid var(--cozie-brand); outline-offset:-2px; }
  .v1-night-skills { right:16px; overflow-x:auto; scrollbar-width:none; }
  .v1-skill-options { display:grid; margin-bottom:8px; }
  .v1-canvas[data-sheet] { --all-skills-top: 58px; }
  .v1-persistent-skills .v1-feature-guide-skill { border:1px solid white; backdrop-filter:blur(10px); letter-spacing:.28px; }
  .v1-persistent-skills .v1-feature-guide-spotlight {
    background:#fae2eb; color:#770523; border-color:#a94f68;
    box-shadow:inset 0 0 0 1px #a94f68;
  }
  @media (prefers-reduced-motion:no-preference) {
    .v1-feature-guide-spotlight { animation:v1-guide-spotlight .85s ease-out 2; }
    @keyframes v1-guide-spotlight { 50% { background:#f5c6d6; } }
  }
  .v1-persistent-skills .v1-feature-guide-skill img { width:15px; height:15px; object-fit:cover; }
  .v1-persistent-skills .v1-quick-start-guide-skill { border:1px solid white; backdrop-filter:blur(10px); letter-spacing:.28px; }
  .v1-persistent-skills .v1-quick-start-guide-skill img { width:16px; height:16px; }
  .v1-quick-actions { visibility:hidden; pointer-events:none; }
  .v1-canvas[data-fullscreen-chat] > :first-child .v1-conversation, .v1-canvas[data-sheet="flow"] .v1-conversation { bottom:136px; }
  .v1-quick-actions { right:0; overflow-x:auto; scrollbar-width:none; overscroll-behavior-x:contain; padding:2px 15px 2px 0; scroll-padding-right:15px; user-select:none; }
  .v1-quick-actions button { cursor:pointer; }
  .v1-quick-actions button:focus-visible { outline-offset:-2px; }
  .v1-quick-actions button:active { background:#fff1f3; }
  .v1-quick-actions[data-dragging], .v1-quick-actions[data-dragging] button { cursor:grabbing; }
  .v1-quick-actions img { pointer-events:none; }
  .v1-conversation { position:absolute; inset:120px 0 158px; overflow:auto; overscroll-behavior:contain; padding:4px 16px 14px; scroll-padding:12px; }
  .v1-conversation:focus-visible { outline:2px solid var(--cozie-brand); outline-offset:-2px; }
  .v1-conversation > .v1-turn + .v1-turn { margin-top:24px; }
  .v1-turn { display:grid; gap:10px; font-size:15.5px; line-height:1.4; overflow-wrap:anywhere; }
  .v1-turn .v1-user-bubble { justify-self:end; max-width:86%; border-radius:24px; background:#fff1f3; padding:11px 16px; white-space:pre-wrap; }
  .v1-guide-card { background:white; border-radius:24px; padding:16px; display:grid; gap:10px; }
  .v1-guide-card h2 { font:400 20px/1.2 "Source Serif 4",Georgia,serif; }
  .v1-guide-card small { font-size:12px; color:#67555d; }
  .v1-guide-options { display:grid; gap:8px; }
  .v1-guide-options[data-mode="multiple"] { display:flex; flex-wrap:wrap; }
  .v1-guide-option { display:flex; align-items:center; gap:10px; min-height:44px; cursor:pointer; background:#f9f7f5; border:1px solid transparent; border-radius:16px; padding:8px 13px; font-size:15px; }
  .v1-guide-options[data-mode="multiple"] .v1-guide-option { border-radius:99px; gap:5px; }
  .v1-guide-options[data-mode="multiple"] input { position:absolute; opacity:0; }
  .v1-guide-option:has(input:focus-visible) { outline:2px solid #b63355; outline-offset:2px; }
  .v1-guide-option:has(:checked) { background:#fff1f3; border-color:#f2b8c3; }
  .v1-guide-options[data-mode="multiple"] .v1-guide-option:has(:checked) { background:#ffdde1; color:var(--cozie-brand); }
  .v1-guide-option input { appearance:auto; accent-color:var(--cozie-brand); width:16px; height:16px; flex:none; }
  .v1-guide-actions, .v1-guide-summary { display:flex; gap:8px; align-items:center; justify-content:space-between; }
  .v1-guide-actions > button, .v1-guide-summary > button { min-width:54px; min-height:44px; border-radius:100px; padding:0 12px; color:var(--cozie-brand); cursor:pointer; }
  .v1-guide-actions > .primary, .v1-send { color:white; background:var(--cozie-brand); }
  .v1-guide-actions > button:disabled { opacity:.45; cursor:default; }
  .v1-guide-summary { border-radius:20px; padding-block:8px; }
  .v1-guide-summary div { min-width:0; }
  .v1-guide-summary p { white-space:nowrap; text-overflow:ellipsis; overflow:hidden; font-size:14px; }
  .v1-pump-pain-card h2 { font-size:18px; line-height:1.4; scroll-margin:12px; }
  .v1-pump-pain-card h2:focus, .v1-pump-pain-reply p:focus { outline:none; }
  .v1-pump-pain-card .v1-guide-option { width:100%; text-align:left; }
  .v1-pump-pain-location { width:247px; max-width:100%; height:auto; border-radius:16px; }
  .v1-pump-pain-speed { padding:16px 20px; }
  .v1-pump-pain-speed h2 { font-family:inherit; font-size:14px; font-weight:500; }
  .v1-pump-pain-speeds { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); background:#f4f4f4; border-radius:30px; padding:4px; }
  .v1-pump-pain-speeds button { min-height:40px; border-radius:30px; color:#756971; cursor:pointer; }
  .v1-pump-pain-speeds button[aria-pressed="true"] { background:white; color:#240f1b; box-shadow:0 3px 8px #240f1b12; }
  .v1-pump-pain-options { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .v1-pump-pain-options button { display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:46px; padding:8px 14px; border:1px solid #e9e5e7; border-radius:30px; background:white; text-align:left; cursor:pointer; }
  .v1-pump-pain-options button[aria-pressed="true"] { color:var(--cozie-brand); }
  .v1-pump-pain-radio { width:20px; height:20px; flex:none; border:1.5px solid #d5c6cd; border-radius:50%; }
  .v1-pump-pain-options button[aria-pressed="true"] .v1-pump-pain-radio { border:6px solid var(--cozie-brand); }
  .v1-pump-pain-reply { display:grid; gap:10px; margin-block-start:14px; }
  .v1-pump-pain-playback-target { outline:2px solid #b63355; outline-offset:2px; }
  .v1-suggested { padding-block:5px; gap:0; }
  .v1-suggested button { min-height:44px; display:flex; align-items:center; gap:10px; text-align:left; width:100%; cursor:pointer; }
  .v1-suggested button + button { border-top:1px solid #efeaec; }
  .v1-suggested-icon { display:grid; place-items:center; width:30px; height:30px; flex:none; border-radius:10px; background:#fff1f3; }
  .v1-send { position:absolute; z-index:3; right:5px; top:4px; width:44px; height:44px; border-radius:50%; font-size:23px; cursor:pointer; }
  .v1-night-tabs { position:absolute; left:20px; right:20px; bottom:21px; height:62px; display:flex; gap:9px; z-index:3; color:#fff7fb; }
  .v1-night-tabs nav, .v1-night-tabs > button { display:flex; align-items:center; border:1px solid #fff4; box-shadow:inset 0 5px 22px #fff2; background:#252326; border-radius:40px; }
  .v1-night-tabs nav { flex:1; padding:3px 9px; }
  .v1-night-tabs button { display:grid; place-items:center; align-content:center; gap:2px; flex:1; border-radius:30px; cursor:pointer; font-size:10px; }
  .v1-night-tabs nav img { filter:brightness(0) invert(1); }
  .v1-night-tabs > button { position:relative; flex:0 0 62px; border-color:#9c5b70; }
  .v1-memory-action { display:inline-flex; justify-content:center; align-items:center; padding:7px 12px; border-radius:40px; background:#fff1f3; color:#770523; font-size:13px; font-weight:500; min-height:32px; }
  .v1-expert-carousel { overflow-x:auto; scrollbar-width:none; scroll-snap-type:x proximity; }
  .v1-expert-carousel > * { scroll-snap-align:start; }
  .v1-expert-carousel > :focus-visible { outline-offset:-3px; }
  .v1-expert-art { transform-origin:top left; }
  .v1-expert-carousel .v1-expert-art, .v1-expert-reader > .v1-expert-art { z-index:1; pointer-events:none; }
  .v1-expert-art .v1-pdf-link { pointer-events:auto; }
  .v1-expert-open { position:absolute; inset:0; cursor:pointer; }
  .v1-pdf-link { text-decoration:underline; text-underline-offset:2px; }
  .v1-expert-four { position:relative; width:160px; height:259px; background:#e9d8c9; padding:17px 12px; }
  .v1-expert-four h2 { font:16px/1.08 "Source Serif 4",Georgia,serif; }
  .v1-expert-four p { margin-top:9px; font:8px/1.45 "Aeonik Soft Pro",Arial,sans-serif; }
  .v1-expert-four img { position:absolute; inset:auto 14px 31px; width:132px; height:110px; object-fit:contain; }
  .v1-expert-four small { position:absolute; inset:auto 12px 12px; font-size:6px; }
  [data-node-id="1:3004"] { touch-action:none; }
  .v1-expert-reader { user-select:none; }
  .v1-expert-reader button { position:absolute; top:0; bottom:0; width:50%; background:none; cursor:pointer; }
  .v1-expert-reader button:first-of-type { left:0; }
  .v1-expert-reader button:last-of-type { right:0; }
  .v1-expert-reader button:focus-visible { outline-offset:-4px; }
  [data-node-id="1:3030"] a { color:inherit; }
  .v1-diary-actions { display:flex; flex-wrap:wrap; gap:8px; }
  .v1-diary-actions button, .v1-letters { min-height:34px; padding:6px 11px; border-radius:20px; background:#f5e7eb; color:#770523; font-size:12px; cursor:pointer; }
  .v1-letter-actions button.primary { background:#770523; color:#fff; }
  .v1-letters { position:absolute; top:145px; right:112px; }
  .v1-letter-actions { position:absolute; top:565px; left:24px; }
  [data-node-id="1:5168"] { top:610px; }
  [data-node-id="1:5185"] { bottom:158px; overflow:auto; scrollbar-width:none; }
  [data-node-id="1:5185"] > [data-node-id="1:5255"] { position:relative; inset:auto; }
  [data-node-id="1:5182"] [data-name="Shell/Input bar"] { height:52px; }
  [data-node-id="1:5278"] { bottom:100px; overflow:auto; scrollbar-width:none; }
  .v1-diary-week { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); justify-items:center; touch-action:pan-y; user-select:none; }
  .v1-diary-day { display:grid; justify-items:center; gap:4px; min-width:44px; padding:0; background:none; color:#240f1b; font-size:11px; cursor:pointer; }
  .v1-diary-day-number { display:grid; place-items:center; width:36px; height:36px; border-radius:50%; background:#fff; font-size:14px; }
  .v1-diary-day[aria-current="date"] .v1-diary-day-number { background:var(--cozie-brand); color:#fff; }
  .v1-diary-day:disabled { color:#aaa0a5; cursor:default; }
  .v1-diary-day:disabled .v1-diary-day-number { background:#f4f1f2; color:#c9c1c5; }
  .v1-diary-day-marker { width:5px; height:5px; border-radius:50%; }
  .v1-diary-day-marker[data-recorded] { background:#e76c86; }
  .v1-diary-photo { position:absolute; inset:9% 10% 25%; width:80%; height:66%; object-fit:cover; }
  .v1-diary-weather { font-size:12px; color:#755d68; }
  .v1-diary-entry { white-space:normal; overflow-wrap:anywhere; }
  .v1-diary-chat { width:100%; font-size:16px; line-height:1.45; }
  .v1-diary-chat strong { display:block; width:fit-content; margin:0 0 12px auto; padding:10px 14px; border-radius:18px; background:#fff; }
  [data-node-id="1:5512"]:has(.v1-diary-actions) { top:auto; bottom:95px; }
  .v1-batch-composer { top:auto; bottom:101px; }
  .v1-batch-strip { overflow-x:auto; scrollbar-width:none; }
  .v1-batch-strip[hidden] { display:none; }
  [data-node-id="1:3770"].v1-batch-strip { justify-content:safe end; min-height:50px; }
  .v1-batch-tile { flex:none; position:relative; display:grid; align-items:center; }
  .v1-batch-photo { width:44px; height:44px; object-fit:cover; border-radius:10px; flex:none; background:#f6e7c9; }
  .v1-batch-photo.draft { width:64px; height:64px; border-radius:14px; }
  .v1-batch-document { max-width:144px; flex:none; }
  .v1-batch-document p { max-width:96px; overflow:hidden; text-overflow:ellipsis; }
  .v1-batch-remove { position:absolute; right:4px; top:4px; width:16px; height:16px; border-radius:50%; background:#5b4951d9; color:#fff; font:14px/16px Arial,sans-serif; cursor:pointer; z-index:1; }
  .v1-batch-document:has(+ .v1-batch-remove) { width:130px; padding-right:24px; }
  .v1-batch-document:has(+ .v1-batch-remove) p { max-width:68px; }
  .v1-batch-mask { position:absolute; left:0; right:0; bottom:0; padding:3px; text-align:center; background:#fffdf3e8; font-size:10px; }
  .v1-batch-entry { border:0; background:none; resize:none; width:100%; font:inherit; font-size:16px; line-height:1.4; }
  .v1-batch-status { font-size:12px; color:#a43148; }
  .v1-batch-send { cursor:pointer; flex:none; }
  .v1-batch-send:disabled { opacity:.4; cursor:default; }
  .v1-batch-thread { bottom:153px; overflow-y:auto; scrollbar-width:none; }
  .v1-batch-card { display:block; }
  .v1-batch-header { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:14px 16px 10px; }
  .v1-batch-header h2 { font:500 16px/1.4 "Source Serif 4",Georgia,serif; }
  .v1-batch-header small, .v1-batch-record small { display:block; color:#9f969b; font-size:12px; line-height:1.4; }
  .v1-batch-line { display:flex; gap:10px; align-items:center; min-height:47px; padding:7px 16px; }
  .v1-batch-line.uncertain { background:#fceff1; align-items:flex-start; }
  .v1-batch-line.uncertain small { color:#a43148; }
  .v1-batch-check { appearance:none; width:20px; height:20px; flex:none; margin:2px 0 0; border:1px solid #a9949e; border-radius:6px; background:white; cursor:pointer; }
  .v1-batch-check:checked { border:0; background:var(--v1-batch-checked) center / 20px 20px no-repeat; }
  .v1-batch-record { flex:1; min-width:0; font-size:14px; line-height:1.4; }
  .v1-batch-record strong { font-weight:600; overflow-wrap:anywhere; }
  .v1-batch-source { background:#eeebed; color:#5b4951; padding:4px 9px; border-radius:20px; font-size:11px; white-space:nowrap; }
  .v1-batch-choices { display:flex; flex-wrap:wrap; gap:5px; margin-top:7px; font-size:13px; }
  .v1-batch-choices button { background:white; border-radius:100px; padding:4px 10px; cursor:pointer; }
  .v1-batch-choices button:first-child { background:#770523; color:white; }
  .v1-batch-choices .v1-batch-link { background:transparent; }
  .v1-batch-link, .v1-batch-more { color:#770523; font-size:12px; cursor:pointer; }
  .v1-batch-more { margin:4px 16px; min-height:26px; }
  .v1-batch-footer { display:flex; gap:8px; padding:6px 16px 14px; }
  .v1-batch-footer button { border-radius:30px; height:46px; cursor:pointer; padding:0 18px; font-weight:600; font-size:14px; }
  .v1-batch-footer .secondary { border:1px solid #e6dfe3; }
  .v1-batch-footer .primary { flex:1; background:#770523; color:#fff; }
  .v1-batch-footer .primary:disabled { opacity:.45; cursor:default; }
  .v1-batch-disclosure, .v1-batch-duplicate { color:#5b4951; font-size:13px; }
  .v1-batch-disclosure { padding:11px 16px 0; }
  .v1-batch-card > [data-name^="State/"] + [data-name^="State/"] { border-top:1px solid #f3e9ec; }
  .v1-panel select { display:block; padding:8px 12px; margin:6px 0 10px; border:1px solid #e6dadd; border-radius:13px; background:white; }
`;
v1Shadow.append(v1Ui);
const v1Canvas = document.createElement('div');
v1Canvas.className = 'v1-canvas';
v1Shadow.append(v1Canvas);

const v1MainState = {
  scene: '', health: [true, true, false], healthConnected: false, care: false, monitor: true,
  memory: true, notes: {}, forgotten: {}, batchDraft: null, batchReview: null,
};
let v1State = v1MainState;
let v1PackingState;
const v1StoredKeys = ['health','healthConnected','care','monitor','reportReady','memory','notes','forgotten',
  'mood','diaryNote','diaryEntries','firstBabyPhoto','welcomeSeen','deliveryTime','deliveryOff','fewerInsights','insightDay','reminders','conversation','workChecklist','postpartumWeight'];
try {
  const stored = JSON.parse(localStorage.getItem('cozie-v1-design') || '{}');
  for (const key of v1StoredKeys) if (stored[key] !== undefined) v1State[key] = stored[key];
} catch {}
let v1PumpSessionId = null;
const v1DemoPumpConversations = new Map();
const v1Air1ReminderCopy = new Map([
  ['air1-reminder-valve','Check the valve and flange.'],
  ['air1-reminder-finish','Flow has slowed. Ready to finish?']
]);
let v1PumpPainContext = null;
let v1PendingPainTurn;
let v1GettingStartedEntry = false;
let v1DeviceGuideEntry = false;
const v1Save = () => {
  if (v1State === v1PackingState) return;
  if (v1DemoPumpConversations.has(v1PumpSessionId)) {
    v1DemoPumpConversations.set(v1PumpSessionId, v1State.conversation || []);
    return;
  }
  try {
    if (v1PumpSessionId) { localStorage.setItem('cozie-pump-chat:' + v1PumpSessionId,JSON.stringify(v1State.conversation || [])); return; }
    const stored = JSON.parse(localStorage.getItem('cozie-v1-design') || '{}');
    for (const key of v1StoredKeys) {
      if (v1PumpSessionId && key === 'conversation') continue;
      stored[key] = v1State[key];
    }
    localStorage.setItem('cozie-v1-design',JSON.stringify(stored));
    if (v1PumpSessionId) localStorage.setItem('cozie-pump-chat:' + v1PumpSessionId,JSON.stringify(v1State.conversation || []));
  } catch {}
};
const v1Go = (key) => {
  if (location.hash === '#v1/' + key) return v1Render();
  if (v1InSheet) {
    history.replaceState(null, '', '#v1/' + key);
    return v1Render();
  }
  location.hash = 'v1/' + key;
};
const v1Node = id => v1Canvas.querySelector('[data-node-id="1:' + id + '"]');
const v1Put = (id, value) => { const target = v1Node(id); if (target) target.textContent = value; };
function v1Clickable(node, label, callback) {
  if (!node) return;
  node.dataset.v1Action = '';
  if (node.tagName !== 'BUTTON') { node.setAttribute('role', 'button'); node.tabIndex = 0; }
  node.setAttribute('aria-label', label);
  node.onclick = event => { event.stopPropagation(); callback(event); };
  node.onkeydown = event => {
    if (node.tagName !== 'BUTTON' && ['Enter',' '].includes(event.key)) { event.preventDefault(); node.click(); }
  };
}
function v1Bind(id, label, callback, levels = 0) {
  let node = v1Node(id);
  while (levels-- && node) node = node.parentElement;
  v1Clickable(node, label, callback);
}
function v1Nav(label, key) {
  const open = () => {
    if (key.startsWith('legacy:')) return v1Legacy(key.slice(7));
    if (key === 'nudge' && v1State.scene === 'nudge') return;
    v1Go(key);
  };
  for (const node of v1Canvas.querySelectorAll('p,span')) {
    if (node.textContent.trim() !== label || node.children.length) continue;
    const tab = node.closest('[data-name="_Tab Bar Button"]');
    if (tab) {
      if (key) v1Clickable(tab,label,open);
      else {
        tab.classList.add('v1-disabled-tab');
        tab.setAttribute('role','button');
        tab.setAttribute('aria-label',label);
        tab.setAttribute('aria-disabled','true');
      }
      continue;
    }
    const shell = node.closest('[data-name^="Shell/Tab bar"]');
    if (!shell) continue;
    const hit = document.createElement('button');
    hit.type = 'button';
    const center = { Home:64.75,Device:132.25,Community:199.75,Me:267.25 }[label];
    hit.style.cssText = 'position:absolute;top:16px;width:64px;height:54px;left:' + (center - 32) + 'px';
    shell.append(hit);
    if (key) v1Clickable(hit,label,open);
    else {
      node.classList.add('v1-tab-label-disabled');
      hit.disabled = true;
      hit.setAttribute('aria-label',label);
    }
  }
}
function v1AddTabBar(container) {
  if (container.querySelector('[data-name="Tab Bar - iPhone"], [data-name^="Shell/Tab bar"]')) return;
  const template = document.createElement('template');
  template.innerHTML = v1Markup(figmaFrames[2587]);
  const bar = template.content.querySelector('[data-node-id="1:2623"]');
  container.append(bar);
}
function v1CozieTab(rabbit, selected) {
  rabbit.classList.add('v1-cozie-control');
  if (selected) rabbit.setAttribute('aria-current','page');
  const icon = v1Element('img',undefined,'v1-cozie-icon');
  icon.alt = '';
  icon.src = v1Asset('assets/v1/8e99f3c102981aa7022d742e.png');
  rabbit.append(icon);
}
function v1BindTabBar() {
  for (const [label, route] of [['Home','nudge'],['Device','legacy:device'],['Community'],['Me']]) v1Nav(label,route);
  const rabbit = v1Canvas.querySelector('[data-name="Search"],[data-name="Cozie AI entry (IP)"]');
  if (!rabbit) return;
  const ring = rabbit.querySelector('[data-name="IP active ring"] img');
  const selected = v1OnboardingScenes.has(v1State.scene) ||
    ring?.getAttribute('src') === v1Asset('assets/v1/968a8b5a24aa38e01f6798d0.svg');
  v1CozieTab(rabbit,selected);
  v1Clickable(rabbit,'Cozie AI',v1EnterCozie);
}
function v1Legacy(action = 'chat', text = '') {
  if (action === 'device') {
    window.dispatchEvent(new CustomEvent('cozie:v1-legacy',{ detail:{ action } }));
    return;
  }
  const returnTo = location.hash || '#v1/nudge';
  location.hash = 'legacy/' + action;
  setTimeout(() => window.dispatchEvent(new CustomEvent('cozie:v1-legacy', {detail: {action, text, returnTo}})), 80);
}
function v1Toast(text) {
  v1Canvas.querySelector('.v1-toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'v1-toast';
  toast.setAttribute('role','status');
  toast.textContent = text;
  v1Canvas.append(toast);
  setTimeout(() => toast.remove(), 2300);
}
function v1Dialog(title, body) {
  v1Canvas.querySelector('.v1-panel')?.remove();
  const overlay = document.createElement('div');
  overlay.className = 'v1-panel';
  overlay.innerHTML = '<section role="dialog" aria-modal="true" aria-labelledby="v1-dialog-title"><h2 id="v1-dialog-title"></h2><div class="content"></div><button type="button" class="close">Close</button></section>';
  overlay.querySelector('h2').textContent = title;
  overlay.querySelector('.content').append(body);
  overlay.querySelector('.close').onclick = () => overlay.remove();
  overlay.onclick = event => { if (event.target === overlay) overlay.remove(); };
  v1Canvas.append(overlay);
  (overlay.querySelector('input,textarea') || overlay.querySelector('button')).focus();
  return overlay;
}
function v1Buttons(entries) {
  const panel = document.createElement('div');
  for (const [label, fn, primary] of entries) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    if (primary) button.className = 'primary';
    button.onclick = fn;
    panel.append(button);
  }
  return panel;
}
function v1Edit(title, value, save, multiline = false) {
  const content = document.createElement('div');
  const input = document.createElement(multiline ? 'textarea' : 'input');
  input.value = value || '';
  input.setAttribute('aria-label',title);
  content.append(input, v1Buttons([['Save', () => {
    if (!input.value.trim()) return;
    content.closest('.v1-panel').remove();
    save(input.value.trim());
  }, true]]));
  v1Dialog(title, content);
}
let v1Response;
let v1StoppedResponse;
function v1ClearResponse() {
  clearTimeout(v1Response?.timer);
  v1Response = null;
  v1StoppedResponse = null;
}
function v1Generate({ scene = v1State === v1PackingState ? 'chat-motion' : 'chat', question, steps, text, done, stopped, index, pumpPain }) {
  if (v1Response) return;
  v1StoppedResponse = null;
  const response = { scene, question, steps, text, index, status:steps[0], partial:null, done, stopped, pumpPain };
  v1Response = response;
  v1Go(scene);
  const update = (after, callback) => {
    response.timer = setTimeout(() => { if (v1Response === response) callback(); },after);
  };
  const finish = () => {
    v1Response = null;
    done();
  };
  update(1080,() => {
    response.status = steps[1];
    v1Canvas.querySelectorAll('.v1-progress').forEach(node => { (node.querySelector('.v1-progress-label') || node).textContent = response.status; });
    update(1220,() => {
      const output = typeof text === 'function' ? text() : text;
      if (!output || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
      const line = v1Canvas.querySelector('.v1-progress');
      if (!line) return finish();
      line.classList.remove('v1-progress');
      line.removeAttribute('role');
      let cursor = 0;
      const write = () => {
        cursor += Math.max(5,Math.ceil(output.length / 22));
        response.partial = output.slice(0,cursor);
        line.textContent = response.partial;
        const conversation = line.closest('.v1-conversation');
        if (conversation) conversation.scrollTop = conversation.scrollHeight;
        if (cursor >= output.length) update(110,finish);
        else update(31,write);
      };
      write();
    });
  });
}
function v1StopResponse() {
  const response = v1Response;
  if (!response) return;
  v1ClearResponse();
  if (response.stopped) return response.stopped();
  v1StoppedResponse = response;
  v1Render();
}
function v1ResponseMarkup(response) {
  const pending = response === v1Response;
  const line = v1Element('p',pending ? response.partial ?? response.status : 'Response stopped.',
    pending && response.partial === null ? 'v1-progress' : '');
  if (pending && response.partial === null) {
    line.setAttribute('role','status');
    if (v1State === v1PackingState || response.pumpPain) {
      const dots = v1Element('span', undefined, 'v1-thinking-dots');
      dots.setAttribute('aria-hidden', 'true');
      dots.append(...Array.from({length:3}, () => v1Element('i')));
      line.replaceChildren(dots, v1Element('span', response.status, 'v1-progress-label'));
    }
  }
  const nodes = [line];
  if (!pending) nodes.push(v1ConversationButton('Retry',() => v1Generate(response),'v1-progress-retry'));
  return nodes;
}
function v1ResetChat() {
  v1ClearResponse();
  Object.assign(v1State, {
    question: '', questionSource: null, healthDraft: null, healthReturn: null,
    reportOnly: false, reportReturn: null, checkupFollowUp: null, historyReturn: null,
    batchDraft: null, batchReview: null, memoryFromAnswer: false, expertQuestion: '', expertScroll: 0, slide: null, diaryReply: null,
    conversation: [], chatDraft:'', chatFocus:null, referenceQuestion:null,
  });
  v1Save();
}
function v1NewChat() {
  if (v1State === v1PackingState) {
    v1StartPackingDemo();
    return;
  }
  v1ResetChat();
  v1Go('intro');
}
function v1EnterCozie() {
  if (v1OnboardingScenes.has(v1State.scene)) return;
  v1State.chatReturn = v1State.scene;
  v1ResetChat();
  if (v1State.walkthrough !== 'data' && v1MaybeWelcome('intro')) return;
  v1Go('intro');
}
function v1CloseFullscreenChat() {
  if (v1State.scene === 'chat-motion') {
    location.hash = v1MotionReturn;
    return;
  }
  const destination = v1State.chatReturn || 'nudge';
  v1State.chatReturn = null;
  v1Go(destination);
}
let v1MotionReturn = '#v1/nudge';
window.addEventListener('cozie-chat-motion-demo', () => {
  if (location.hash !== '#v1/chat-motion') v1MotionReturn = location.hash || '#v1/nudge';
  v1StartPackingDemo();
});
function v1StartPackingDemo() {
  v1ClearResponse();
  v1PackingState = { ...v1MainState, conversation:[], diaryReply:null, chatFocus:null,
    chatDraft:v1ConversationTopics.work.sample, typeSample:true, workChecklist:{checked:[]} };
  v1Go('chat-motion');
}

function v1ChatTopic(topbar, key) {
  if (!topbar || !['intro','chat','chat-motion'].includes(key)) return;
  const latest = v1State.conversation?.at(-1);
  const question = v1Response?.question || v1StoppedResponse?.question || latest?.question;
  const topic = question && (latest?.question === question ? latest : v1ConversationReply(question));
  const title = key === 'chat-motion' ? v1Scenes[key][2] : key === 'intro' ? 'New conversation' :
    (topic?.pumpPain ? '疼痛询问' : topic?.checklist ? 'Work Pumping Checklist' : v1ConversationTopics[topic?.topic]?.title) ||
    v1State.diaryReply?.[0] || question || 'New conversation';
  const heading = v1Element('h1', title, 'v1-chat-topic');
  heading.title = title;
  topbar.append(heading);
}

let v1HistoryPreview;
let v1OpenedHistoryScene;
let v1SelectedHistory = '';
try { v1SelectedHistory = localStorage.getItem('cozie-v1-selected-history') || ''; } catch {}
function v1OpenHistory() {
  v1HistoryPreview = v1Canvas.firstElementChild;
  v1MainState.historyReturn = v1State.scene;
  v1Go('sidebar');
}
function v1CloseHistory() {
  const destination = v1State.historyReturn || 'today';
  v1HistoryPreview = undefined;
  v1State.historyReturn = null;
  v1Go(destination);
}

function v1HistoryEntries() {
  const list = v1Element('div',undefined,'v1-history-entries');
  const entries = [5605,5607,5609,5611,5614,5616,5618].map((id,index) => {
    const title = v1Node(id);
    const date = v1Node(id + 1);
    const key = String(id);
    const row = v1Element('button',undefined,'v1-history-entry');
    row.type = 'button';
    row.append(v1Element('span',title.textContent),v1Element('time',date.textContent));
    if (key === (v1SelectedHistory || '5605')) row.setAttribute('aria-current','true');
    row.onclick = () => {
      v1SelectedHistory = key;
      try { localStorage.setItem('cozie-v1-selected-history',key); } catch {}
      v1HistoryPreview = undefined;
      v1State.historyReturn = null;
      const scene = ['personal','review','follow','points'][index % 4];
      v1OpenedHistoryScene = scene === 'follow' ? 'chat' : scene;
      v1Go(scene);
    };
    title.remove();
    date.remove();
    return {key,row,today:index < 4};
  });
  const selected = entries.find(entry => entry.key === v1SelectedHistory);
  if (selected && !selected.today) list.append(selected.row);
  for (const [today,label,id] of [[true,'Today',5603],[false,'Earlier',5613]]) {
    list.append(v1Element('p',label,'v1-history-date'));
    if (today && selected?.today) list.append(selected.row);
    list.append(...entries.filter(entry => entry.today === today && entry !== selected).map(entry => entry.row));
    v1Node(id).remove();
  }
  v1Node(5604).remove();
  v1Canvas.firstElementChild.append(list);
}
function v1Chat() {
  v1Node(2593).remove();
  v1Node(2615).remove();
  const content = v1Node(2590);
  const mark = content.firstElementChild.cloneNode(true);
  content.className = 'v1-conversation';
  content.setAttribute('role','region');
  content.setAttribute('aria-label','Conversation');
  content.tabIndex = 0;
  v1Put(2592, v1PumpSessionId === 'device-selection-check'
    ? 'Please turn on your device first. Then return to device selection and refresh Nearby Devices to search again.'
    : v1Air1ReminderCopy.get(v1PumpSessionId) ?? 'How can I help?');
  if (v1State.diaryReply) {
    const [title,reply] = v1State.diaryReply;
    const turn = v1Element('div',undefined,'v1-diary-chat');
    turn.append(v1Element('strong',title),v1Element('p',reply));
    v1Node(2592).replaceWith(turn);
  }
  const turns = v1State.conversation || [];
  const response = v1Response ?? v1StoppedResponse;
  if ((turns.length || response) && !v1State.diaryReply) content.replaceChildren();
  const asked = new Set(turns.map(turn => v1QuestionKey(turn.question)));
  turns.forEach((turn,index) => {
    const article = v1Element('article',undefined,'v1-turn');
    const assistant = mark.cloneNode(true);
    assistant.removeAttribute('data-node-id');
    assistant.querySelectorAll('[data-node-id]').forEach(node => node.removeAttribute('data-node-id'));
    article.append(v1Element('p',turn.question,'v1-user-bubble'),assistant);
    if (turn.pumpPain) {
      article.classList.add('v1-pump-pain-turn');
      article.append(...(response?.index === index ? v1ResponseMarkup(response) : v1PumpPainMarkup(turn.pumpPain, index, assistant)));
      content.append(article);
      return;
    }
    const topic = v1ConversationTopics[turn.topic];
    const active = turn.followUp && (!turn.followUp.submitted || turn.followUp.edit);
    if (turn.followUp) {
      if (active) article.append(v1Element('p',topic.intro));
      article.append(v1FollowUpCard(turn.followUp,index));
    }
    if (v1Response) article.querySelectorAll('form, .v1-guide-summary').forEach(node => { node.inert = true; });
    if (response?.index === index) {
      article.append(...v1ResponseMarkup(response));
    } else if (!active) {
      const reply = turn.followUp ? topic.complete(turn.followUp.answers) : turn.reply;
      article.append(v1Element('p',reply));
      if (turn.checklist) article.append(v1Checklist());
      if (index === turns.length - 1) {
        const suggestions = topic?.suggestions || [];
        const available = suggestions.filter(question => !asked.has(v1QuestionKey(question))).slice(0,3);
        if (available.length && (!turn.checklist || v1State !== v1PackingState)) article.append(v1SuggestedQuestions(available));
      }
    }
    content.append(article);
  });
  if (response && response.index === undefined) {
    const article = v1Element('article',undefined,'v1-turn');
    if (response.pumpPain) article.classList.add('v1-pump-pain-turn','v1-pump-pain-sending');
    const assistant = mark.cloneNode(true);
    assistant.removeAttribute('data-node-id');
    assistant.querySelectorAll('[data-node-id]').forEach(node => node.removeAttribute('data-node-id'));
    article.append(v1Element('p',response.question,'v1-user-bubble'),assistant,...v1ResponseMarkup(response));
    content.append(article);
  }
  if (turns.length || response) content.scrollTop = content.scrollHeight;
}

const v1ConversationTopics = {
  work: {
    sample:'Help me plan a workday pumping schedule', title:'Workday pumping',
    intro:'I can help you fit this around your workday. Two details will help me tailor the plan.',
    questions:[
      { title:'When do you go back to work?', options:['Within 2 weeks','In about a month','I’m already back'] },
      { title:'Which places could you use at work?', multiple:true, options:['Private room','Car','Another space'] },
    ],
    complete:([timing = [],locations = []]) => {
      const start = timing[0] === 'I’m already back' ? 'Start with your next workday.' : timing.length ? 'Try a practice run before you return.' : 'Start with a practice run when you have time.';
      const place = locations.length ? 'Check access, privacy, and travel time for each place you selected.' : 'Check what quiet, private space you can book.';
      return start + ' ' + place + ' Put a reminder on your calendar for the breaks you can reliably take.';
    },
    suggestions:['What should I pack for pumping at work?','How can I protect breaks on my calendar?'],
  },
  bedtime: {
    sample:'Help me plan a bedtime routine', title:'Bedtime routine',
    intro:'Let’s make the evening easier to repeat. Tell me what you want to simplify.',
    questions:[
      { title:'What would help most?', options:['Fewer steps','More consistency','An easier handoff'] },
      { title:'Who usually helps at bedtime?', multiple:true, options:['Me','Partner','Another caregiver'] },
    ],
    complete:([goal = [],people = []]) => {
      const steps = goal[0] === 'Fewer steps' ? 'Choose two familiar steps you can repeat, like dimming the lights and reading a short book.' : 'Write down a short sequence you can repeat each evening.';
      const handoff = people.length > 1 ? 'Share it with everyone who helps and agree who takes each step.' : 'Keep it somewhere easy to see when the evening gets busy.';
      return steps + ' ' + handoff;
    },
    suggestions:['Can you make that a two-step bedtime routine?','How can we hand off bedtime?'],
  },
};

function v1QuestionKey(question) {
  return question.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}

function v1ConversationReply(value) {
  if (/pump.*at night|夜里.*泵奶|夜间.*泵奶/i.test(value)) {
    return { reply:'What are you trying to work around at night: a missed feed, a shift at work, or a change to your usual routine?' };
  }
  if (/pack|bring|清单|带什么/i.test(value) && /pump|work|泵奶|上班/i.test(value)) {
    return { topic:'work', checklist:true, reply:'Here’s a short list to pack the night before work.' };
  }
  if (/protect.*break|calendar.*break|breaks.*calendar|安排.*休息/i.test(value)) {
    return { topic:'work', reply:'Block breaks around the meetings you can’t move. Add travel and setup time, plus a backup window if the day runs late.' };
  }
  if (/two.step.*bedtime|两步.*睡前/i.test(value)) {
    return { topic:'bedtime', reply:'Dim the lights, then read one short book. Keep the same order whenever you can.' };
  }
  if (/hand.off.*bedtime|bedtime.*hand.off|交接.*睡前/i.test(value)) {
    return { topic:'bedtime', reply:'Leave a short note with what’s done and what comes next. Agree ahead of time who takes over if plans change.' };
  }
  if (/bedtime routine|evening routine|睡前流程|睡前安排/i.test(value)) return v1NewFollowUp('bedtime');
  if (/pump(?:ing)?.*(schedule|workday|at work|back to work)|(?:schedule|workday|back to work|return to work).*pump|返岗|上班.*泵奶|泵奶.*上班/i.test(value)) return v1NewFollowUp('work');
  return null;
}

function v1NewFollowUp(topic) {
  const { title, questions } = v1ConversationTopics[topic];
  return { topic, followUp:{ title, questions, answers:[], step:0, submitted:false } };
}

function v1AddConversationTurn(question, reply) {
  (v1State.conversation ??= []).push({ question, ...reply });
  v1Save();
  v1State.chatFocus = 'composer';
  v1Go(v1State === v1PackingState ? 'chat-motion' : 'chat');
}

function v1ConversationButton(label, onClick, className) {
  const button = v1Element('button',label,className);
  button.type = 'button';
  button.onclick = onClick;
  return button;
}

const v1PumpPainPrompt = 'What should I do if using a breast pump hurts?';
const v1PumpPainIntro = 'Pumping should not hurt. If you feel pain, let’s work together to find the cause and help you feel more comfortable：';
const v1PumpPainAdvice = 'Based on the information you provided, the pain may be caused by an unsuitable speed setting. Try adjusting the speed to find a level that feels comfortable for you：';
const v1PumpPainPlaybackPace = 1.5;
let v1PumpPainPlayback = 0;
let v1PumpPainAutoSend;

function v1StopPumpPainPlayback() {
  v1PumpPainPlayback++;
  v1Canvas.querySelector('.v1-pump-pain-playback-target')?.classList.remove('v1-pump-pain-playback-target');
}

async function v1PlayPumpPain(flow, index, playback) {
  const turn = `.v1-turn:has(.v1-pump-pain-card[data-followup="${index}"])`;
  const speed = flow.startSpeed === 2 ? 1 : 2;
  const stages = [
    ['input[value="NO"]', 900],
    ['.v1-guide-actions .primary', 650],
    ['input[value="A：Nipple tip"]', 1600],
    ['input[value="A single brief episode of pain"]', 1400],
    ['input[value="Just right"]', 1400],
    [`.v1-pump-pain-speeds button:nth-child(${speed})`, 1700],
    ['.v1-pump-pain-options button:first-child', 1500],
  ];
  const isPlaying = () => playback === v1PumpPainPlayback && v1PumpPainContext?.id === flow.id &&
    v1State.conversation?.[index]?.pumpPain === flow && v1State.scene === 'chat';
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  for (const [selector, pause] of stages) {
    while (isPlaying() && v1Response?.index === index) await wait(100);
    await wait(pause * v1PumpPainPlaybackPace);
    if (!isPlaying()) return;
    const control = v1Canvas.querySelector(`${turn} ${selector}`);
    if (!control || control.disabled) return;
    const target = control.closest('label') || control;
    target.scrollIntoView({block:'nearest'});
    target.classList.add('v1-pump-pain-playback-target');
    await wait(300 * v1PumpPainPlaybackPace);
    target.classList.remove('v1-pump-pain-playback-target');
    if (!isPlaying() || !control.isConnected) return;
    control.click();
  }
}

function v1PumpPainLevel(levels) {
  return levels[0] === levels[1] ? String(levels[0]) : levels.join(' / ');
}

function v1PumpPainMarkup(flow, index, mark) {
  const active = v1PumpPainContext?.id === flow.id && !flow.confirmed;
  const refresh = (focus = 'heading') => {
    v1Save();
    v1State.chatFocus = {index, focus};
    v1Render();
  };
  const headingId = 'v1-pump-pain-' + index;
  const card = v1Element('section',undefined,'v1-guide-card v1-pump-pain-card');
  card.dataset.followup = index;
  card.setAttribute('aria-labelledby', headingId);
  const heading = v1Element('h2');
  heading.id = headingId;
  heading.tabIndex = -1;
  heading.dataset.focus = 'heading';
  card.append(heading);
  const questions = [
    ['Do you feel any rubbing or friction?', ['NO','Yes']],
    ['Where do you feel the pain?', ['A：Nipple tip','B：Base of the nipple','C：Areola']],
    ['Select the option that best describes your pain.', ['A single brief episode of pain','Continuous pain','Repeated brief episodes of pain']],
    [`Your suction is currently set to level ${v1PumpPainLevel(flow.levels)}. Does it feel comfortable?`, ['Too high','Just right','Too low']],
  ];
  if (flow.step < questions.length) {
    const [question, options] = questions[flow.step];
    heading.textContent = question;
    if (flow.step === 1) {
      const image = v1Element('img',undefined,'v1-pump-pain-location');
      image.src = v1Asset('assets/v1/pump-pain-location.png');
      image.alt = 'Diagram showing the nipple tip, base of the nipple, and areola';
      image.width = 247;
      image.height = 184;
      card.append(image);
    }
    const group = v1Element('fieldset',undefined,'v1-guide-options');
    group.setAttribute('aria-labelledby', headingId);
    const advance = answer => {
      flow.answers[flow.step++] = answer;
      if (flow.step === questions.length) {
        v1Save();
        return v1Generate({
          index, pumpPain:true, steps:['Thinking…','Reviewing your answers and pump settings…'],
          text:v1PumpPainAdvice, done:() => refresh(), stopped:() => refresh(),
        });
      }
      refresh();
    };
    for (const value of options) {
      const label = v1Element('label',undefined,'v1-guide-option');
      const radio = v1Element('input');
      radio.type = 'radio';
      radio.name = headingId;
      radio.value = value;
      radio.disabled = !active;
      radio.checked = value === flow.answers[flow.step];
      radio.onchange = () => {
        if (flow.step > 0) return advance(value);
        flow.answers[0] = value;
        next.disabled = false;
        v1Save();
      };
      label.append(radio,v1Element('span',value));
      group.append(label);
    }
    card.append(group);
    const next = v1ConversationButton('Next',() => advance(flow.answers[0]),'primary');
    if (flow.step === 0 && active) {
      next.disabled = !flow.answers[0];
      const actions = v1Element('div',undefined,'v1-guide-actions');
      actions.append(v1ConversationButton('Skip',() => advance(null)),next);
      card.append(actions);
    }
    return [v1Element('p',v1PumpPainIntro),card];
  }
  heading.textContent = 'Speed';
  card.classList.add('v1-pump-pain-speed');
  const speeds = v1Element('div',undefined,'v1-pump-pain-speeds');
  const selected = flow.speed ?? flow.startSpeed;
  for (const speed of [1,2,3,4,5]) {
    const button = v1ConversationButton(String(speed),() => {
      flow.speed = speed;
      flow.declined = false;
      refresh('feedback');
    });
    button.setAttribute('aria-pressed', String(speed === selected));
    button.disabled = !active || speed === selected;
    speeds.append(button);
  }
  card.append(speeds);
  const nodes = [v1Element('p',v1PumpPainAdvice),card];
  if (!flow.speed) return nodes;
  const feedback = v1Element('section',undefined,'v1-pump-pain-reply');
  const question = v1Element('p','You have turn down the speed , Feel better now？');
  question.tabIndex = -1;
  question.dataset.focus = 'feedback';
  feedback.dataset.followup = index;
  const options = v1Element('div',undefined,'v1-pump-pain-options');
  for (const yes of [true,false]) {
    const button = v1ConversationButton(yes ? 'Yes' : 'No',() => {
      if (!yes) { flow.declined = true; return refresh('feedback'); }
      v1PendingPainTurn = flow;
      window.parent.postMessage({type:'cozie-pump-pain-confirm', id:flow.id, speed:flow.speed}, location.protocol === 'file:' ? '*' : location.origin);
    });
    button.disabled = !active;
    button.setAttribute('aria-pressed',String(yes ? Boolean(flow.confirmed) : Boolean(flow.declined)));
    const radio = v1Element('span',undefined,'v1-pump-pain-radio');
    radio.setAttribute('aria-hidden','true');
    button.append(radio);
    options.append(button);
  }
  feedback.append(mark.cloneNode(true),question,options);
  nodes.push(feedback);
  if (flow.confirmed) {
    const reply = v1Element('div',undefined,'v1-pump-pain-reply');
    reply.append(mark.cloneNode(true), v1Element('p',`Your comfortable settings are suction level ${v1PumpPainLevel(flow.levels)} and speed level ${flow.speed}. I’ve saved them for you to use next time.`));
    nodes.push(reply);
  }
  return nodes;
}

function v1FollowUpCard(card,index) {
  const refresh = (focus = 'heading') => {
    v1Save();
    v1State.chatFocus = { index, focus };
    v1Render();
  };
  if (card.submitted && !card.edit) {
    const summary = v1Element('section',undefined,'v1-guide-card v1-guide-summary');
    const text = v1Element('div');
    const values = card.answers.map(selected => selected.join(', ')).filter(Boolean).join(' · ') || 'Skipped';
    const label = v1Element('p',values);
    label.title = values;
    text.append(v1Element('small',card.title),label);
    const edit = v1ConversationButton('Edit',() => {
      card.edit = { step:0, answers:card.answers.map(selected => [...selected]) };
      refresh();
    });
    edit.dataset.focus = 'edit';
    edit.setAttribute('aria-label','Edit ' + card.title + ' answers');
    summary.append(text,edit);
    summary.dataset.followup = index;
    return summary;
  }
  const draft = card.edit || card;
  const { step, answers } = draft;
  const { title, options, multiple } = card.questions[step];
  const section = v1Element('form',undefined,'v1-guide-card');
  section.dataset.followup = index;
  const heading = v1Element('h2',title);
  heading.id = 'v1-followup-' + index;
  heading.tabIndex = -1;
  heading.dataset.focus = 'heading';
  const group = v1Element('fieldset',undefined,'v1-guide-options');
  group.dataset.mode = multiple ? 'multiple' : 'single';
  group.setAttribute('aria-labelledby',heading.id);
  const selected = () => Array.from(group.querySelectorAll('input:checked'),input => input.value);
  for (const value of options.slice(0,3)) {
    const option = v1Element('label',undefined,'v1-guide-option');
    const input = v1Element('input');
    input.type = multiple ? 'checkbox' : 'radio';
    input.name = heading.id;
    input.value = value;
    input.checked = answers[step]?.includes(value) || false;
    option.append(input);
    if (multiple) {
      const check = v1Element('span','✓');
      check.setAttribute('aria-hidden','true');
      check.hidden = !input.checked;
      input.onchange = () => { check.hidden = !input.checked; };
      option.append(check);
    }
    option.append(v1Element('span',value));
    group.append(option);
  }
  const last = step + 1 === card.questions.length;
  const commit = values => {
    answers[step] = values;
    if (!last) { draft.step++; refresh(); return; }
    card.answers = answers;
    card.submitted = true;
    delete card.edit;
    v1Save();
    v1Generate({
      index, steps:['Thinking…','Putting your plan together…'],
      text:v1ConversationTopics[v1State.conversation[index].topic].complete(answers),
      done:() => refresh('edit'),
    });
  };
  const next = v1Element('button',last ? 'Done' : 'Next','primary');
  next.type = 'submit';
  next.disabled = selected().length === 0;
  group.onchange = () => {
    answers[step] = selected();
    next.disabled = answers[step].length === 0;
    v1Save();
  };
  section.onsubmit = event => {
    event.preventDefault();
    if (selected().length) commit(selected());
  };
  const actions = v1Element('div',undefined,'v1-guide-actions');
  if (card.edit) actions.append(v1ConversationButton('Cancel',() => { delete card.edit; refresh('edit'); }));
  actions.append(v1ConversationButton('Skip',() => commit([])),next);
  section.append(v1Element('small',(step + 1) + ' / ' + card.questions.length),heading,group,actions);
  return section;
}

function v1SuggestedQuestions(questions) {
  const section = v1Element('section',undefined,'v1-guide-card v1-suggested');
  section.setAttribute('aria-label','Suggested questions');
  questions.forEach(question => {
    const button = v1ConversationButton(question,() => v1Draft(question));
    const badge = v1Element('span',undefined,'v1-suggested-icon');
    const icon = v1Element('img');
    icon.src = v1Asset('assets/new-chat.svg');
    icon.alt = '';
    badge.append(icon);
    button.prepend(badge);
    section.append(button);
  });
  return section;
}

const v1ChecklistItems = ['Pump and clean parts','Milk storage containers','Cooler and ice packs','Power adapter or charger'];
function v1Checklist() {
  const checklist = v1State.workChecklist ??= { checked:[] };
  const card = v1Element('section',undefined,'v1-guide-card v1-checklist');
  card.setAttribute('aria-label','Pack for pumping at work');
  const title = v1Element('h2','Pack for pumping at work');
  const count = v1Element('small');
  const updateCount = () => { count.textContent = checklist.checked.length + ' of ' + v1ChecklistItems.length + ' ready'; };
  updateCount();
  card.append(title,count);
  const syncPlan = action => {
    if (v1State === v1PackingState) return true;
    const detail = { action, items:v1ChecklistItems, checked:checklist.checked };
    dispatchEvent(new CustomEvent('cozie:v1-legacy',{ detail }));
    return detail.saved;
  };
  for (const [index,item] of v1ChecklistItems.entries()) {
    const row = v1Element('label',undefined,'v1-checklist-row');
    const check = v1Element('input');
    check.type = 'checkbox';
    check.checked = checklist.checked.includes(index);
    check.onchange = () => {
      const previous = checklist.checked;
      checklist.checked = check.checked ? [...previous,index] : previous.filter(value => value !== index);
      if (checklist.saved && !syncPlan('save-work-checklist')) {
        checklist.checked = previous;
        check.checked = !check.checked;
        return v1Toast('Couldn’t update your plan. Try again.');
      }
      v1Save();
      updateCount();
    };
    row.append(check,v1Element('span',item));
    card.append(row);
  }
  const actions = v1Element('div',undefined,'v1-guide-actions');
  const save = v1ConversationButton(checklist.saved ? 'View saved plan' : 'Save to my plan',() => {
    if (checklist.saved) {
      if (v1State !== v1PackingState) return v1Legacy('work-checklist');
      const list = v1Element('ul');
      for (const index of checklist.checked) list.append(v1Element('li', v1ChecklistItems[index]));
      return v1Dialog('AI Lactation Plan', list);
    }
    if (!syncPlan('save-work-checklist')) return v1Toast('Couldn’t save your plan. Try again.');
    checklist.saved = true;
    v1Save();
    save.textContent = 'View saved plan';
    v1Toast('Saved to your lactation plan.');
  },'primary');
  const reminder = v1ConversationButton(checklist.reminder ? 'Reminder set · Sun 8 PM' : 'Remind me · Sun 8 PM',() => {
    if (checklist.reminder) return;
    const due = new Date();
    due.setDate(due.getDate() + (7 - due.getDay()) % 7);
    due.setHours(20,0,0,0);
    if (due <= new Date()) due.setDate(due.getDate() + 7);
    checklist.reminder = due.getTime();
    v1Save();
    reminder.textContent = 'Reminder set · Sun 8 PM';
    reminder.disabled = true;
    v1Toast('Reminder set for Sunday at 8 PM.');
  });
  reminder.disabled = Boolean(checklist.reminder);
  actions.append(save,reminder);
  card.append(actions);
  return card;
}
function v1Draft(text) {
  const value = text.trim();
  if (!value || v1Response) return;
  if (v1PumpPainContext && (v1QuestionKey(value) === v1QuestionKey(v1PumpPainPrompt) ||
      (/\bnipples?\b/i.test(value) && /\b(?:pain(?:ful)?|hurts?|hurting|sore(?:ness)?)\b/i.test(value)))) {
    const {id, speed, levels} = v1PumpPainContext;
    const flow = {id, levels, startSpeed:speed, step:0, answers:[]};
    const auto = v1PumpPainAutoSend;
    v1PumpPainAutoSend = undefined;
    return v1Generate({
      question:value, pumpPain:true, steps:['Thinking…','Preparing a few follow-up questions…'], text:v1PumpPainIntro,
      done:() => {
        if (auto) v1State.chatDraft = auto.draft;
        v1AddConversationTurn(value,{pumpPain:flow});
        if (auto?.playback === v1PumpPainPlayback) {
          v1PlayPumpPain(flow,v1State.conversation.length - 1,auto.playback);
        }
      },
    });
  }
  const generate = (done, text, lookup) => v1Generate({
    question:value, text, done,
    steps:['Thinking…',lookup ? 'Checking ' + lookup + '…' : 'Preparing your reply…'],
  });
  if (v1State === v1PackingState) {
    const reply = v1ConversationReply(value) || {reply:'Ask about planning a workday pumping schedule or what to pack.'};
    const text = reply.followUp ? v1ConversationTopics[reply.topic].intro : reply.reply;
    return generate(() => v1AddConversationTurn(value,reply),text);
  }
  for (const [pattern, key] of [
    [/checkup|health report/i,'report'],[/apple health/i,'health'],
    [/baby monitor/i,'monitor'],[/care log/i,'care'],
  ]) {
    if (pattern.test(value)) return v1Ask(value,key);
  }
  const reference = /milk.*(out|store)|储奶/i.test(value) ? 'quote' :
    /pumping at work.*first week|返岗第一周/.test(value.toLowerCase()) ? 'points' : null;
  if (reference) {
    return generate(() => { v1State.referenceQuestion = value; v1Go(reference); },
      v1ReferenceIntros[reference],'trusted health resources');
  }
  const reply = v1ConversationReply(value);
  if (reply) {
    const text = reply.followUp ? v1ConversationTopics[reply.topic].intro : reply.reply;
    return generate(() => v1AddConversationTurn(value,reply),text);
  }
  if (/growth spurt|cluster feed|getting enough (?:breast )?milk|enough milk|feed.*every hour|猛长期|密集喂养|频繁吃奶|奶[量水]够不够|吃饱|吃奶够不够/i.test(value)) {
    return generate(() => {
      v1State.expertQuestion = value;
      v1State.expertScroll = 0;
      v1Go('experts');
    },v1ExpertIntro,'trusted health resources');
  }
  if (/sleep|slept|woke|wake|夜醒|睡眠/i.test(value)) return v1Ask(value);
  const fallback = 'I can help with care records, connected devices, checkup reports, or planning a daily routine. What would you like to focus on?';
  return generate(() => v1AddConversationTurn(value,{ reply:fallback }),fallback);
}
function v1TypeSample(input, sample, {update, active, done, characterDelay = 32}) {
  let startedAt;
  let frame;
  const finish = () => {
    cancelAnimationFrame(frame);
    input.value = sample;
    update();
    done();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }
  input.value = '';
  update();
  const type = now => {
    if (!input.isConnected || !active()) return;
    startedAt ??= now + 180;
    const length = Math.min(sample.length, Math.max(0, 1 + Math.floor((now - startedAt) / characterDelay)));
    if (length === sample.length) return finish();
    if (length !== input.value.length) {
      input.value = sample.slice(0,length);
      update();
    }
    frame = requestAnimationFrame(type);
  };
  frame = requestAnimationFrame(type);
  return finish;
}

function v1Composer() {
  const bar = v1Canvas.querySelector('[data-name="Shell/Input bar"]');
  if (!bar || v1State.scene === 'sidebar') return;
  const label = [...bar.querySelectorAll('p')].find(node => node.textContent.trim() === 'Chat with Cozie');
  if (!label) return;
  label.hidden = true;
  const isPacking = v1State === v1PackingState;
  const input = document.createElement(isPacking ? 'textarea' : 'input');
  if (isPacking) input.rows = 1;
  input.className = 'v1-composer-entry';
  input.placeholder = 'Chat with Cozie';
  input.setAttribute('aria-label',input.placeholder);
  bar.append(input);
  const icons = [...bar.children].filter(child => child.querySelector('img'));
  if (!isPacking) {
    v1Clickable(icons[0], 'Add attachment', () => v1PickBatch(input.value));
    v1Clickable(icons.at(-1), 'Voice input', () => {
      if (!v1OnboardingScenes.has(v1State.scene)) return v1Legacy('voice');
      v1Dialog('Voice input',v1Buttons([['Use sample question',() => v1Ask(v1SleepQuestion),true]]));
    });
  }
  const inChat = ['chat','chat-motion'].includes(v1State.scene);
  let finishTyping;
  const submit = () => {
    finishTyping?.();
    if (!input.value.trim()) return;
    const value = input.value;
    v1State.chatDraft = '';
    v1Draft(value);
  };
  input.onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing && !(isPacking && event.shiftKey)) {
      event.preventDefault();
      submit();
    }
  };
  if (v1Response) {
    input.disabled = true;
    for (const icon of icons) icon.hidden = true;
    const stop = v1ConversationButton(undefined,v1StopResponse,'v1-send v1-stop');
    stop.setAttribute('aria-label','Stop generating');
    bar.append(stop);
    return;
  }
  const send = v1ConversationButton('↑',submit,'v1-send');
  send.setAttribute('aria-label','Send message');
  bar.append(send);
  if (inChat) input.value = v1State.chatDraft || '';
  const update = () => {
    if (isPacking) {
      input.style.height = '20px';
      const height = Math.max(20, Math.min(40, input.scrollHeight));
      input.style.height = height + 'px';
      bar.closest('.v1-packing-chat').style.setProperty('--composer-extra', (height - 20) + 'px');
    }
    if (inChat) v1State.chatDraft = input.value;
    send.hidden = !input.value.trim();
    if (icons.at(-1)) icons.at(-1).hidden = isPacking || !send.hidden;
    const suggestions = v1Canvas.querySelector('.v1-suggested');
    if (suggestions) suggestions.hidden = Boolean(input.value);
  };
  input.oninput = update;
  if (isPacking && v1State.typeSample) {
    v1State.typeSample = false;
    finishTyping = v1TypeSample(input,input.value,{
      update, active:() => location.hash === '#v1/chat-motion',
      done:() => { finishTyping = undefined; },
    });
    input.addEventListener('focus', () => finishTyping?.(), {once:true});
  }
  update();
  if (!inChat) return;
  const focus = v1State.chatFocus;
  v1State.chatFocus = null;
  if (focus === 'composer') input.focus();
  else if (focus) v1Canvas.querySelector(`[data-followup="${focus.index}"] [data-focus="${focus.focus}"]`)?.focus();
}
function v1OpenFile(onFiles, multiple = false, accept = 'image/*,.pdf', capture = false) {
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = accept;
  picker.multiple = multiple;
  if (capture) picker.setAttribute('capture','environment');
  picker.onchange = () => { if (picker.files.length) onFiles([...picker.files]); };
  picker.click();
}
const v1DiaryToday = '2025-11-20';
const v1DiaryStart = '2025-10-11';
const v1DiaryMoods = ['🥱 Tired','🥰 Full of love','😟 A bit worried'];
const v1DiaryStories = {
  '2025-11-17': ['She settled against your shoulder.','Settled in your arms','Mike remembered how quiet the room became.'],
  '2025-11-18': ['She reached for your finger.','A tiny handhold','Mike wrote that she held on for a little while.'],
  '2025-11-19': ['She stayed asleep a little longer.','A peaceful nap','Mike wrote that she relaxed when you hummed.'],
  [v1DiaryToday]: ['She smiled back at you.','Her first smile back','Mike wrote that she smiled again when you leaned closer.'],
};
const v1MoodReplies = [
  'I hear you. It sounds like you’ve been carrying a lot today. What would give you a little room to rest?',
  'I’m glad there was a moment you wanted to keep. What made you feel especially close to Bonnie today?',
  'I’m here with you. What’s been on your mind most today?',
];
const v1DayKey = date => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
function v1CareRecords() {
  try { return JSON.parse(localStorage.getItem('cozie-prototype-v1') || '{}').records?.filter(record => !record.deleted) || []; }
  catch { return []; }
}
function v1DiaryDialog() {
  const body = v1Element('div');
  const prefs = v1State.reminders ??= {};
  const label = v1Element('label','In-app Cozie reminders ');
  const toggle = v1Element('input');
  toggle.type = 'checkbox';
  toggle.checked = prefs.enabled !== false;
  toggle.onchange = () => {
    prefs.enabled = toggle.checked;
    if (!toggle.checked) prefs.pending = null;
    v1Save();
  };
  label.append(toggle);
  body.append(label,v1Element('p','Up to two reminders a day. Quiet hours are 10 PM–7 AM.'));
  v1Dialog('Settings',body);
}
function v1OpenDiary(from = v1State.scene) {
  v1State.diaryReturn = from;
  v1State.diaryDate = v1DiaryToday;
  v1Go('diary');
}
function v1MaybeWelcome(resume) {
  if (v1State.welcomeSeen || !(v1State.care || v1State.healthConnected || v1State.reportReady)) return false;
  v1State.welcomeSeen = true;
  v1State.letterResume = resume;
  v1Save();
  v1Go('letter');
  return true;
}
function v1OpenMood(index) {
  v1State.diaryDate = v1DiaryToday;
  const entries = v1State.diaryEntries ??= {};
  entries[v1DiaryToday] = { ...entries[v1DiaryToday], mood:index };
  v1Save();
  v1State.diaryReply = [v1DiaryMoods[index],v1MoodReplies[index]];
  v1Go('chat');
}
function v1DiaryPhoto(captionId, photo, save) {
  const frame = v1Node(captionId).parentElement;
  if (photo) {
    const img = v1Element('img',undefined,'v1-diary-photo');
    img.src = photo;
    img.alt = 'Bonnie’s diary photo';
    frame.append(img);
  }
  v1Clickable(frame,photo ? 'Replace diary photo' : 'Add diary photo',() => v1OpenFile(async ([file]) => {
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1,512 / Math.max(bitmap.width,bitmap.height));
      const canvas = v1Element('canvas');
      canvas.width = Math.max(1,Math.round(bitmap.width * scale));
      canvas.height = Math.max(1,Math.round(bitmap.height * scale));
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
      bitmap.close();
      save(canvas.toDataURL('image/jpeg',.8));
      v1Save();
      v1Render();
    } catch { v1Toast('This photo couldn’t be opened.'); }
  },false,'image/*'));
}
function v1DiaryWeek(date, entries, pick) {
  const strip = v1Node(5279);
  const format = new Intl.DateTimeFormat('en',{month:'long',day:'numeric',timeZone:'UTC'});
  const dayAt = offset => new Date(Date.parse(date) + offset * 86400000);
  const shift = offset => {
    const key = dayAt(offset).toISOString().slice(0,10);
    if (key >= v1DiaryStart && key <= v1DiaryToday) pick(key);
  };
  strip.classList.add('v1-diary-week');
  strip.setAttribute('aria-label','Diary dates');
  strip.replaceChildren();
  for (let offset = -3; offset <= 3; offset++) {
    const day = dayAt(offset);
    const key = day.toISOString().slice(0,10);
    const button = v1Element('button',undefined,'v1-diary-day');
    button.type = 'button';
    button.disabled = key < v1DiaryStart || key > v1DiaryToday;
    button.setAttribute('aria-label','Read ' + format.format(day));
    if (offset === 0) button.setAttribute('aria-current','date');
    const marker = v1Element('span',undefined,'v1-diary-day-marker');
    if (!button.disabled && (v1DiaryStories[key] || entries[key])) marker.dataset.recorded = '';
    button.append(v1Element('span','SMTWTFS'[day.getUTCDay()]),
      v1Element('span',String(day.getUTCDate()),'v1-diary-day-number'),marker);
    button.onclick = () => { if (offset) shift(offset); };
    strip.append(button);
  }
  let start;
  let swiped = false;
  strip.onpointerdown = event => {
    if (event.button !== 0) return;
    start = {id:event.pointerId,x:event.clientX,y:event.clientY};
    swiped = false;
  };
  strip.onpointercancel = () => { start = null; };
  strip.onpointerup = event => {
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 28 || Math.abs(dx) <= Math.abs(dy)) return;
    swiped = true;
    shift(dx > 0 ? -1 : 1);
  };
  strip.addEventListener('click',event => {
    if (!swiped || !event.detail) return;
    swiped = false;
    event.stopPropagation();
  },true);
  strip.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    shift(event.key === 'ArrowLeft' ? -1 : 1);
    v1Node(5279).querySelector('[aria-current="date"]')?.focus({preventScroll:true});
  };
}
function v1RenderDiaryPage() {
  const date = v1State.diaryDate || v1DiaryToday;
  const entries = v1State.diaryEntries ??= {};
  const entry = entries[date] || (date === v1DiaryToday ? { mood:v1State.mood, note:v1State.diaryNote } : {});
  const story = v1DiaryStories[date];
  const dateFormat = new Intl.DateTimeFormat('en',{month:'short',day:'numeric',timeZone:'UTC'});
  const display = dateFormat.format(new Date(date + 'T00:00:00Z'));
  const day = 41 + Math.round((Date.parse(date) - Date.parse(v1DiaryToday)) / 86400000);
  const pick = key => { v1State.diaryDate = key; v1Render(); };
  const edit = () => v1Edit('Write today’s feeling',entry.note,value => {
    entries[date] = { ...entry,note:value };
    v1Save();
    v1Render();
  },true);
  v1Bind(5272,'Back',() => v1Go(v1State.diaryReturn || 'today'));
  v1Bind(5274,'Open diary calendar',() => {
    const input = v1Element('input');
    input.type = 'date';
    input.max = v1DiaryToday;
    input.min = v1DiaryStart;
    input.value = date;
    input.setAttribute('aria-label','Diary date');
    const body = v1Element('div');
    body.append(input,v1Buttons([['Open day',() => { if (input.value && input.checkValidity()) pick(input.value); },true]]));
    v1Dialog('Choose a diary date',body);
  });
  v1DiaryWeek(date,entries,pick);
  v1Put(5317,'Day ' + day + ' with Bonnie');
  const title = v1Node(5317);
  title.parentElement.append(v1Element('span',story ? display + ' · Partly cloudy' : display,'v1-diary-weather'));
  v1Node(5323).parentElement.hidden = entry.mood == null;
  v1Node(5325).parentElement.hidden = true;
  if (entry.mood != null) v1Put(5323,v1DiaryMoods[entry.mood]);
  v1Put(5327,entry.note ? '“' + entry.note + '”' : 'A little space for whatever you want to remember.');
  v1Node(5327).classList.add('v1-diary-entry');
  v1Node(5331).hidden = !entry.note;
  v1Put(5331,'— written by you');
  v1Put(5344,story?.[1] || 'A moment to keep');
  v1DiaryPhoto(5344,entry.photo,photo => { entries[date] = { ...entry,photo }; });
  v1Put(5346,story ? 'A first ✨' : 'BONNIE');
  v1Put(5347,story?.[0] || 'No moments recorded for this day.');
  v1Put(5350,'🌱 Growing');
  v1Put(5352,'🌙 Resting');
  for (const id of [5350,5352]) v1Node(id).parentElement.hidden = !story;
  if (story) {
    const moments = v1Element('div');
    moments.style.cssText = 'font:italic 12px/1.45 "Source Serif 4",Georgia,serif;color:#5b4951';
    moments.append(v1Element('p','Care log · You helped her settle.'),v1Element('p',story[2]));
    v1Node(5347).after(moments);
    const skill = v1Node(5352).parentElement.cloneNode(false);
    skill.append(v1Element('p','✨ New skill',v1Node(5352).className));
    v1Node(5352).parentElement.after(skill);
  }
  v1Put(5355,'You made room for these little moments. Make a little room to rest, too. — Cozie');
  v1Bind(5332,'Add a line',edit);
  v1Bind(5358,'Write today’s feeling',edit,1);
  v1Put(5360,'Share with Mike');
  v1Bind(5360,'Share with Mike',() => {
    const share = ['Day ' + day + ' with Bonnie',entry.note,story?.[0]].filter(Boolean).join('\n\n');
    const body = v1Element('div');
    const copy = v1Element('textarea',share);
    copy.readOnly = true;
    copy.setAttribute('aria-label','Diary text to share with Mike');
    const actions = [['Copy',async () => {
      try { await navigator.clipboard.writeText(share); v1Toast('Diary entry copied.'); }
      catch { copy.select(); v1Toast('Diary text selected.'); }
    },true]];
    if (navigator.share) actions.unshift(['Share',async () => {
      try { await navigator.share({title:'Day ' + day + ' with Bonnie',text:share}); }
      catch (error) { if (error.name !== 'AbortError') v1Toast('You can copy the story to share it.'); }
    }]);
    body.append(copy,v1Buttons(actions));
    v1Dialog('Share with Mike',body);
  },1);
  if (v1State.deliveryTime) v1Put(5362,v1State.deliveryTime + ' daily · Change');
  if (v1State.deliveryOff) v1Put(5364,'Turn on');
  v1Bind(5362,'Change diary reminder time',() => v1Edit('Daily reminder time',v1State.deliveryTime || '8:00 PM',value => {
    v1State.deliveryTime = value; v1Save(); v1Render();
  }));
  v1Bind(5364,'Toggle diary reminder',() => { v1State.deliveryOff = !v1State.deliveryOff; v1Save(); v1Render(); });
}
const v1ReminderTypes = {
  feeding: ['9 feeds since 7 AM','Feeds are closer together today. Want to see what to watch for?',
    'Bonnie’s feeds have been closer together today. Feed frequency is one piece of the picture. I’ve pulled together what to watch for.'],
  plan: ['Evening pump · 9:00 PM','Your planned session is coming up. Want a quick check-in?',
    'Your evening pump is on the plan for 9:00 PM. Take a moment to check whether that timing still works for you.'],
  pack: ['Pack for pumping at work','Your packing reminder is due. Want to open your checklist?',
    'Here’s a short list to pack the night before work.'],
  device: ['Baby Monitor · connection interrupted','The latest device update didn’t come through. Want to check what’s available?',
    'The Baby Monitor missed its latest update. Check the monitor connection in Device before relying on new readings.'],
};
let v1ActiveReminder;
let v1ReminderTimer;
let v1ActiveReminderDemo = false;
function v1NextReminder(surface) {
  const prefs = v1State.reminders ??= {};
  if (prefs.enabled === false) return;
  const now = new Date();
  const minutes = now.getHours()*60 + now.getMinutes();
  if (minutes >= 22*60 || minutes < 7*60 || v1ActiveReminder) return;
  const day = v1DayKey(now);
  if (prefs.day !== day) {
    prefs.day = day;
    prefs.shown = [];
    prefs.pending = null;
  }
  if (prefs.pending || prefs.shown.length >= 2) return;
  const records = v1CareRecords().filter(record => record.type === 'Feeding');
  const current = records.filter(record => v1DayKey(new Date(record.updated)) === day).length;
  const previous = records.filter(record => record.updated < new Date(day + 'T00:00:00').getTime() &&
    record.updated > now.getTime() - 7*86400000);
  const activeDays = new Set(previous.map(record => v1DayKey(new Date(record.updated)))).size;
  const increased = activeDays >= 2 && current >= Math.ceil(previous.length / activeDays * 1.5);
  const candidates = [];
  const checklist = v1State.workChecklist;
  if (checklist?.reminder && !checklist.reminderDelivered && checklist.reminder <= +now) candidates.push('pack');
  if (minutes >= 20*60+30 && minutes <= 21*60) candidates.push('plan');
  if (surface === 'device' && (v1State.deviceAlert || !records.length)) candidates.push('device');
  if (increased || (surface === 'nudge' && !records.length)) candidates.push('feeding');
  const type = candidates.find(key => {
    if (prefs.shown.includes(key)) return false;
    const status = prefs.dismissals?.[key];
    return !status || status.count < 3 || now.getTime() - status.time >= 3*86400000;
  });
  if (!type) return;
  prefs.shown.push(type);
  if (type === 'pack') checklist.reminderDelivered = true;
  v1ActiveReminder = {type,count:increased ? current : null};
  v1Save();
  clearTimeout(v1ReminderTimer);
  v1ReminderTimer = setTimeout(() => v1FinishReminder('later'),8000);
}
function v1FinishReminder(action) {
  const prefs = v1State.reminders ??= {};
  const type = v1ActiveReminder?.type || prefs.pending;
  if (!type) return;
  clearTimeout(v1ReminderTimer);
  v1ActiveReminder = null;
  prefs.pending = action === 'later' && !v1ActiveReminderDemo ? type : null;
  prefs.dismissals ??= {};
  if (action === 'dismiss') {
    prefs.dismissals[type] = {count:(prefs.dismissals[type]?.count || 0)+1,time:Date.now()};
  } else if (action === 'open' || action === 'later') {
    delete prefs.dismissals[type];
  }
  v1ActiveReminderDemo = false;
  v1Save();
  if (action === 'open') {
    v1ResetChat();
    if (type === 'pack') return v1Draft('What should I pack for pumping at work?');
    const [title,,reply] = v1ReminderTypes[type];
    v1State.diaryReply = [title,reply];
    v1Go('chat');
  } else if (v1State.scene === 'nudge' && !v1Host.hidden) {
    v1Render();
  } else {
    v1RenderLegacyReminder();
  }
}
function v1NudgeActions() {
  const actions = v1Buttons([
    ['Check in 30 sec',() => v1FinishReminder('open'),true],
    ['Later',() => v1FinishReminder('later')],
  ]);
  actions.className = 'v1-diary-actions';
  return actions;
}
function v1RenderNudge() {
  if (v1State.walkthrough === 'data') {
    if (v1Node(5512)) v1Node(5512).hidden = true;
    const tail = v1Node(5521);
    if (tail) { tail.hidden = true; if (tail.nextElementSibling) tail.nextElementSibling.hidden = true; }
    return;
  }
  v1NextReminder('nudge');
  const prefs = v1State.reminders ??= {};
  const card = v1Node(5512);
  const tail = v1Node(5521);
  const dot = tail.nextElementSibling;
  card.hidden = !v1ActiveReminder;
  tail.hidden = !v1ActiveReminder;
  if (dot) dot.hidden = !v1ActiveReminder && !prefs.pending;
  if (prefs.pending) v1Clickable(v1Node(62),'Cozie AI',() => v1FinishReminder('open'));
  if (!v1ActiveReminder) return;
  const [title,description] = v1ReminderTypes[v1ActiveReminder.type];
  v1Put(5519,v1ActiveReminder.count ? v1ActiveReminder.count + ' feeds logged today' : title);
  v1Put(5520,description);
  card.append(v1NudgeActions());
  v1Bind(5517,'Dismiss notification',() => v1FinishReminder('dismiss'));
}
function v1RenderLegacyReminder() {
  const app = document.querySelector('#app');
  const host = app?.querySelector('.host-content');
  const rabbit = app?.querySelector('.cozie-tab');
  if (!host || !rabbit) return;
  app.querySelector('.legacy-cozie-note')?.remove();
  v1NextReminder(host.dataset.page);
  const prefs = v1State.reminders ??= {};
  rabbit.classList.toggle('legacy-cozie-pending',Boolean(prefs.pending || v1ActiveReminder));
  rabbit.onclick = prefs.pending ? event => { event.preventDefault(); v1FinishReminder('open'); } : null;
  if (!v1ActiveReminder || host.closest('[inert]')) return;
  const [title,description] = v1ReminderTypes[v1ActiveReminder.type];
  const note = v1Element('aside',undefined,'legacy-cozie-note');
  const close = v1Element('button','×');
  close.type = 'button';
  close.setAttribute('aria-label','Dismiss notification');
  close.onclick = () => v1FinishReminder('dismiss');
  const actions = document.createElement('div');
  for (const [text,action] of [['Check in 30 sec','open'],['Later','later']]) {
    const actionButton = v1Element('button',text);
    actionButton.type = 'button';
    actionButton.onclick = () => v1FinishReminder(action);
    actions.append(actionButton);
  }
  note.append(close,v1Element('h2',v1ActiveReminder.count ? v1ActiveReminder.count + ' feeds logged today' : title),
    v1Element('p',description),actions);
  rabbit.closest('.split-tabbar').before(note);
}
window.addEventListener('cozie:host-rendered',v1RenderLegacyReminder);
window.addEventListener('cozie:device-alert',event => {
  v1State.deviceAlert = Boolean(event.detail?.active);
  if (v1Host.hidden) v1RenderLegacyReminder();
});
function v1BriefInsight(ids) {
  const day = v1DayKey(new Date());
  const card = v1Node(ids[0])?.closest('[data-name*="Insight"]');
  if (!card) return;
  const records = v1CareRecords().filter(record => record.type === 'Pumping');
  const today = records.filter(record => v1DayKey(new Date(record.updated)) === day).length;
  const previous = records.filter(record => record.updated < new Date(day + 'T00:00:00').getTime() &&
    record.updated > Date.now() - 7*86400000);
  const days = new Set(previous.map(record => v1DayKey(new Date(record.updated)))).size;
  if (Date.now() < Number(v1State.fewerInsights) || v1State.insightDay === day || (records.length && (!days || today < previous.length / days * 1.5))) {
    card.hidden = true;
    return;
  }
  if (records.length) v1Put(5197,'You logged ' + today + ' pumping sessions today, more than your recent daily average.');
  v1Bind(ids[0],'Why?',() => {
    const evidence = records.length ? today + ' sessions today compared with ' +
      (previous.length/days).toFixed(1) + ' sessions per logged day over the previous week.' :
      'Sample Care log · 6 sessions yesterday, about 3 hours apart. That’s a steadier pattern than earlier in the week.';
    let details = card.querySelector('[data-insight-evidence]');
    if (details) { details.remove(); return; }
    details = v1Element('p',evidence);
    details.dataset.insightEvidence = '';
    details.style.cssText = 'font-size:12px;line-height:1.4;color:#5b4951';
    v1Node(5197).after(details);
  },1);
  v1Bind(ids[1],'Fewer like this',() => {
    v1State.fewerInsights = Date.now() + 3*86400000;
    v1Save();
    v1Render();
  },1);
  v1Bind(ids[2],'Dismiss insight',() => { v1State.insightDay = day; v1Save(); v1Render(); });
}
function v1Diary(scene) {
  if (scene === 'letter') {
    v1Put(5161,'Clare & Bonnie');
    v1Put(5160,'41 days together');
    v1Put(5166,'I’ll remember these moments for you. — Cozie');
    v1DiaryPhoto(5158,v1State.firstBabyPhoto,photo => { v1State.firstBabyPhoto = photo; });
    const connected = ['care','health','report'].filter(v1SourceConnected);
    v1Put(5167,connected.map(key => v1DataSources[key].title).join(' · '));
    if (connected.length) v1Bind(5167,'View connected sources',() => v1Ask(v1DataSources[connected[0]].prompt,connected[0]));
    const actions = v1Buttons([
      ['Open our diary',() => v1Go('today'),true],
      ['Read later',() => v1Go(v1State.letterResume || 'sidebar')],
    ]);
    actions.className = 'v1-diary-actions v1-letter-actions';
    v1Canvas.firstElementChild.append(actions);
    v1Bind(5175,'Pumping at work',() => v1Draft(v1ConversationTopics.work.sample),1);
    v1Bind(5180,'Should I pump at night?',() => v1Draft('Should I pump at night?'),1);
  }
  if (scene === 'today' || scene === 'sidebar') {
    const ids = scene === 'today' ? [5200,5202,5195,5223,5225,5227,5230,5232] : [5561,5563,5556,5584,5586,5588,5591,5593];
    if (scene === 'today') {
      v1Node(5185).append(v1Node(5255));
      v1BriefInsight(ids);
    }
    v1Put(scene === 'today' ? 5211 : 5572,'A little more rest');
    v1Put(scene === 'today' ? 5216 : 5577,'She slept a little longer last night. When she stirred, you hummed her back to sleep.');
    const story = v1Node(scene === 'today' ? 5216 : 5577);
    if (story) {
      const credit = v1Element('p','written by Cozie, for you to keep');
      credit.style.cssText = 'font:italic 11px "Source Serif 4",Georgia,serif;color:#755d68';
      story.after(credit);
    }
    v1Put(scene === 'today' ? 5220 : 5581,'How’s your heart today?');
    ids.slice(3,6).forEach((id,index) => {
      v1Put(id,v1DiaryMoods[index]);
      v1Bind(id,v1DiaryMoods[index],() => v1OpenMood(index),1);
    });
    v1Put(ids[6],'✎ Add a line of my own');
    v1Bind(ids[6],'Add a line of my own',() => v1Edit('Add a line of my own',v1State.diaryEntries?.[v1DiaryToday]?.note || v1State.diaryNote,value => {
      const entries = v1State.diaryEntries ??= {};
      entries[v1DiaryToday] = { ...entries[v1DiaryToday],note:value };
      v1Save();
      v1OpenDiary('today');
    },true),1);
    v1Bind(ids[7],'Today’s story',() => v1OpenDiary(),1);
    v1Bind(5262,'Pumping at work',() => v1Draft(v1ConversationTopics.work.sample),1);
    v1Bind(5267,'Should I pump at night?',() => v1Draft('Should I pump at night?'),1);
    v1Bind(5627,'My Diary',() => v1OpenDiary('sidebar'));
    v1Bind(5623,'Settings',v1DiaryDialog);
    if (scene === 'sidebar' && v1State.welcomeSeen) {
      const letters = v1Element('button','Letters','v1-letters');
      letters.type = 'button';
      letters.onclick = () => { v1State.letterResume = 'sidebar'; v1Go('letter'); };
      v1Canvas.firstElementChild.append(letters);
    }
    v1Bind(5620,'New Chat',v1NewChat);
    if (scene === 'sidebar') v1HistoryEntries();
  }
  if (scene === 'diary') v1RenderDiaryPage();
  if (scene === 'nudge') {
    v1RenderNudge();
    v1Bind(5484,'View all check-ins',() => v1Legacy('calendar'));
  }
}
const v1BatchFormats = ['PDF','DOC','DOCX','TXT','CSV','XLS','XLSX','PPT','PPTX'];
const v1BatchAccept = 'image/*,' + v1BatchFormats.map(format => '.' + format.toLowerCase()).join(',');
const v1BatchIntent = /\b(log|record|care|daycare|feed|feeding|bottle|diaper|nap|sleep|pumping|notebook)\b|照护|批量识别|喂养|喂奶|尿布|睡眠|记录|托育/i;
const v1BatchSampleText = 'Log these for today — grandma’s notebook and the daycare sheet';
const v1BatchSamples = [
  { name:'Grandma’s notebook 1', image:true, art:0, sample:0 },
  { name:'Grandma’s notebook 2', image:true, art:1, sample:1 },
  { name:'Grandma’s notebook 3', image:true, art:2, sample:2 },
  { name:'Daycare_1120', ext:'PDF', sample:3 },
];
const v1BatchExamples = [
  [['Feeding','Bottle · 3 oz','6:10 AM']],
  [['Sleep','Nap · 1h 15m','9:05 AM']],
  [['Feeding','Breastfeed · 15 min','',['3:20 PM','8:20 PM']]],
  [['Diaper','Wet','10:30 AM'],['Diaper','Dirty','11:20 AM']],
];

function v1BatchNew(sample = false, text = '') {
  const now = new Date();
  const date = sample ? '2025-11-20' : new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  return { date, text:sample ? v1BatchSampleText : text, files:sample ? v1BatchSamples.map(file => ({ ...file, status:'ready' })) : [] };
}
function v1PickBatch(text) {
  v1OpenFile(files => {
    const draft = v1BatchNew(false,text);
    v1State.batchDraft = draft;
    v1BatchAdd(draft,files);
    v1Go('batch');
  },true,v1BatchAccept);
}
function v1BatchFile(file) {
  const ext = file.name.includes('.') ? file.name.split('.').pop().toUpperCase() : '';
  const image = file.type.startsWith('image/') || /^(AVIF|GIF|HEIC|HEIF|JPEG|JPG|PNG|SVG|WEBP)$/.test(ext);
  if (!image && !v1BatchFormats.includes(ext)) return null;
  return { name:file.name, ext, image, tooLarge:file.size > 20 * 1024 * 1024, file, status:'uploading' };
}
function v1BatchAdd(draft, files) {
  let message = '';
  for (const file of files) {
    const attachment = v1BatchFile(file);
    if (!attachment) { message = 'This file format isn’t supported.'; continue; }
    if (draft.files.length >= 10) { message = 'You can add up to 10 attachments.'; break; }
    draft.files.push(attachment);
    setTimeout(() => {
      if (!draft.files.includes(attachment)) return;
      attachment.status = attachment.tooLarge ? 'failed' : 'ready';
      if (v1State.batchDraft === draft && v1State.scene === 'batch') v1BatchRenderDraft(draft);
    },450);
  }
  draft.notice = message;
}
function v1BatchTemplate(frame, node) {
  const template = document.createElement('template');
  template.innerHTML = v1Markup(figmaFrames[frame]);
  return template.content.querySelector('[data-node-id="1:' + node + '"]');
}
function v1BatchButton(label, run, style, ariaLabel) {
  const button = v1Element('button',label,style);
  button.type = 'button';
  if (ariaLabel) button.setAttribute('aria-label',ariaLabel);
  button.onclick = run;
  return button;
}
function v1BatchSource(files, attachment) {
  return attachment.image ? 'Photo ' + (files.filter(file => file.image).indexOf(attachment) + 1) : attachment.ext;
}
function v1BatchTile(attachment, draft = false) {
  if (attachment.image && attachment.sample !== undefined) {
    const frame = draft ? 3715 : 3766;
    const ids = draft ? [3726,3734,3742] : [3771,3775,3779];
    const photo = v1BatchTemplate(frame,ids[attachment.art ?? 2]);
    photo.setAttribute('aria-label',attachment.name);
    photo.setAttribute('role','img');
    return photo;
  }
  if (attachment.image) {
    const picture = v1Element('img',undefined,draft ? 'v1-batch-photo draft' : 'v1-batch-photo');
    picture.alt = attachment.name;
    attachment.preview ??= URL.createObjectURL(attachment.file);
    picture.src = attachment.preview;
    return picture;
  }
  const tile = v1BatchTemplate(draft ? 3715 : 3766,draft ? 3749 : 3783);
  const [name, type] = tile.querySelectorAll('p');
  name.textContent = attachment.name;
  name.title = attachment.name;
  type.textContent = attachment.sample !== undefined && draft ? 'PDF · 2 pages' : attachment.ext;
  tile.classList.add('v1-batch-document');
  return tile;
}
function v1BatchRenderDraft(draft) {
  const list = v1Node(3724);
  const send = v1Canvas.querySelector('.v1-batch-send');
  const status = v1Canvas.querySelector('.v1-batch-status');
  if (!list || !send || !status) return;
  const scroll = list.scrollLeft;
  list.replaceChildren(...draft.files.map((file,index) => {
    const tile = v1Element('div',undefined,'v1-batch-tile');
    const remove = v1BatchButton('×',() => {
      draft.files.splice(index,1);
      if (file.preview) URL.revokeObjectURL(file.preview);
      draft.notice = '';
      v1BatchRenderDraft(draft);
    },'v1-batch-remove','Remove ' + file.name);
    tile.append(v1BatchTile(file,true), remove);
    if (file.status !== 'ready') tile.append(v1Element('small',file.status === 'failed' ? 'Over 20 MB' : 'Uploading…','v1-batch-mask'));
    return tile;
  }));
  list.hidden = !draft.files.length;
  list.scrollLeft = scroll;
  v1Put(3761,'  ' + draft.files.length + ' files · up to 10');
  send.disabled = !draft.files.length || draft.files.some(file => file.status !== 'ready');
  status.textContent = draft.notice || (draft.files.some(file => file.status === 'failed') ? 'Remove files over 20 MB to send.' : '');
  status.hidden = !status.textContent;
}
function v1BatchCompose(draft) {
  v1Node(3723).classList.add('v1-batch-composer');
  v1Node(3724).classList.add('v1-batch-strip');
  const entry = v1Element('textarea',undefined,'v1-batch-entry');
  entry.value = draft.text;
  entry.rows = 2;
  entry.placeholder = 'Chat with Cozie';
  entry.setAttribute('aria-label','Message');
  entry.oninput = () => { draft.text = entry.value; };
  v1Node(3757).replaceWith(entry);
  const status = v1Element('p',undefined,'v1-batch-status');
  status.setAttribute('role','status');
  v1Node(3758).after(status);
  v1Bind(3759,'Add files',() => v1OpenFile(files => {
    v1BatchAdd(draft,files);
    v1BatchRenderDraft(draft);
  },true,v1BatchAccept));
  const send = v1BatchButton('',() => {
    const care = draft.files.some(file => file.sample !== undefined) || v1BatchIntent.test([draft.text,...draft.files.map(file => file.name)].join(' '));
    v1State.batchReview = { ...draft, rows:[], failures:[], care, expanded:false };
    v1State.batchDraft = null;
    if (!care) return v1Go('review');
    v1GenerateBatch(v1State.batchReview,draft);
  },'v1-batch-send','Send attachments');
  const sendIcon = v1Node(3763);
  sendIcon.replaceWith(send);
  send.append(sendIcon);
  v1BatchRenderDraft(draft);
}
function v1GenerateBatch(review, draft) {
  v1Generate({
    scene:'review', steps:['Reading attachments…','Organizing care records…'],
    done:() => { v1BatchRecognize(review); v1Render(); },
    stopped:() => {
      if (draft) {
        v1State.batchDraft = draft;
        v1State.batchReview = null;
        v1Go('batch');
        return;
      }
      v1Render();
    },
  });
}
function v1BatchRecognize(review, files = review.files) {
  review.care = true;
  for (const file of files) {
    const source = v1BatchSource(review.files,file);
    if (file.unreadable || file.file?.size === 0 || /(?:blurry|unreadable|模糊|无法识别)/i.test(file.name)) {
      review.failures.push({ file, source });
      continue;
    }
    const photoIndex = review.files.filter(item => item.image).indexOf(file);
    const sample = file.sample ?? (file.image ? Math.min(photoIndex,2) : 3);
    const examples = v1BatchExamples[sample];
    const offset = file.sample === undefined ? (file.image ? Math.max(0,photoIndex - 2) : review.files.filter(item => !item.image).indexOf(file)) : 0;
    for (const [type,value,at,candidates] of examples) {
      const adjust = time => offset ? v1BatchDisplayTime((v1BatchTime(time) + offset * 5) % 1440) : time;
      review.rows.push({ type, value, at:at && adjust(at), candidates:candidates?.map(adjust), source, selected:true,
        display: sample === 1 && !offset ? '9:05 – 10:20 AM' : '', file });
    }
  }
}
function v1BatchTime(time) {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return null;
  const [,hours,minutes,period] = match;
  if (+minutes > 59 || (period ? +hours < 1 || +hours > 12 : +hours > 23)) return null;
  return (period ? +hours % 12 + (period.toUpperCase() === 'PM' ? 12 : 0) : +hours) * 60 + +minutes;
}
function v1BatchDisplayTime(minutes) {
  const hours = Math.floor(minutes / 60);
  return (hours % 12 || 12) + ':' + String(minutes % 60).padStart(2,'0') + (hours < 12 ? ' AM' : ' PM');
}
function v1BatchEdit(review, row, failure) {
  const form = v1Element('form');
  const field = (label, control) => {
    const wrapper = v1Element('label',label);
    control.required = true;
    wrapper.append(control);
    form.append(wrapper);
    return control;
  };
  const type = field('Record type',v1Element('select'));
  for (const category of ['Feeding','Sleep','Diaper','Pumping','Growth','Supplements','Note']) {
    type.append(v1Element('option',category));
  }
  type.value = row?.type || 'Feeding';
  const value = field('Details',v1Element('input'));
  value.value = row?.value || '';
  const time = field('Time',v1Element('input'));
  time.type = 'time';
  if (row?.at) {
    const minutes = v1BatchTime(row.at);
    time.value = [Math.floor(minutes / 60),minutes % 60].map(n => String(n).padStart(2,'0')).join(':');
  }
  const done = v1Element('button','Save changes','primary');
  done.type = 'submit';
  form.append(done);
  form.onsubmit = event => {
    event.preventDefault();
    if (!value.value.trim()) { value.focus(); return; }
    const updated = { type:type.value, value:value.value.trim(), at:v1BatchDisplayTime(v1BatchTime(time.value)), display:'', selected:true };
    if (row) Object.assign(row,updated);
    else {
      review.rows.push({ ...updated, source:failure.source + ' · Manual', file:failure.file });
      review.failures.splice(review.failures.indexOf(failure),1);
    }
    form.closest('.v1-panel').remove();
    v1BatchRenderReview(review);
  };
  v1Dialog(row ? 'Edit record' : 'Enter a record',form);
}
function v1BatchSave(review) {
  const reviewed = review.rows.filter(row => !row.saved);
  const records = reviewed.filter(row => row.selected);
  if (!records.length || records.some(row => !row.at)) return;
  const batchId = crypto.randomUUID();
  const detail = { action:'save-batch', batchId, date:review.date, records, walkthrough:review.walkthrough };
  dispatchEvent(new CustomEvent('cozie:v1-legacy',{ detail }));
  if (!detail.result) return v1Toast('Couldn’t save records. Try again.');
  (review.results ??= []).push({ ...detail.result, batchId, reviewed });
  for (const row of reviewed) row.saved = true;
  v1BatchRenderReview(review);
}
function v1BatchResult(card, review, result) {
  const { saved, skipped, batchId, reviewed } = result;
  if (saved.length) {
    const block = v1BatchTemplate(3854,3857);
    const counts = new Map();
    for (const row of saved) {
      const type = row.type === 'Sleep' ? 'Nap' : row.type;
      counts.set(type,(counts.get(type) || 0) + 1);
    }
    block.querySelector('[data-node-id="1:3863"]').textContent = saved.length + (saved.length === 1 ? ' record saved to Care log' : ' records saved to Care log');
    block.querySelector('[data-node-id="1:3864"]').textContent = ['Feeding','Diaper','Nap',...counts.keys()].filter((key,index,all) => counts.has(key) && all.indexOf(key) === index).map(key => key + ' ' + counts.get(key)).join(' · ');
    v1Clickable(block.querySelector('[data-node-id="1:3866"]'),'View in calendar',() => v1Legacy('calendar',review.date));
    v1Clickable(block.querySelector('[data-node-id="1:3868"]'),'Undo',() => {
      const detail = { action:'undo-batch', batchId };
      dispatchEvent(new CustomEvent('cozie:v1-legacy',{ detail }));
      if (!detail.undone) return v1Toast('Couldn’t undo the save. Try again.');
      for (const row of reviewed) row.saved = false;
      review.results.splice(review.results.indexOf(result),1);
      v1BatchRenderReview(review);
      v1Toast('Save undone.');
    });
    card.append(block);
  }
  if (skipped.length) {
    const block = v1BatchTemplate(3854,3870);
    const heading = block.querySelector('[data-node-id="1:3871"]');
    heading.textContent = skipped.length + (skipped.length === 1 ? ' duplicate skipped' : ' duplicates skipped');
    block.querySelector('[data-node-id="1:3872"]').replaceWith(...skipped.map(row =>
      v1Element('p',row.type + ' ' + row.at + ' was already logged by ' + row.by + '.','v1-batch-duplicate')));
    card.append(block);
  }
}
function v1BatchRenderRow(review,row) {
  const uncertain = !row.at;
  const line = v1Element('div',undefined,'v1-batch-line' + (uncertain ? ' uncertain' : ''));
  const check = v1Element('input',undefined,'v1-batch-check');
  check.type = 'checkbox';
  const checked = v1BatchTemplate(3766,3801).querySelector('img');
  check.style.setProperty('--v1-batch-checked','url("' + checked.getAttribute('src') + '")');
  check.checked = row.selected;
  check.setAttribute('aria-label','Select ' + row.value + ' from ' + row.source);
  check.onchange = () => { row.selected = check.checked; v1BatchRenderReview(review); };
  const main = v1Element('div',undefined,'v1-batch-record');
  const title = row.type === 'Diaper' ? 'Diaper · ' + row.value : row.value;
  main.append(v1Element('strong',title));
  main.append(v1Element('small',uncertain ? 'Time unclear in ' + row.source + ' — which one?' : row.display || row.at));
  if (uncertain) {
    const choices = v1Element('div',undefined,'v1-batch-choices');
    for (const time of row.candidates) {
      choices.append(v1BatchButton(time,() => { row.at = time; row.selected = true; v1BatchRenderReview(review); }));
    }
    choices.append(v1BatchButton('Edit',() => v1BatchEdit(review,row), 'v1-batch-link','Edit time for ' + row.value));
    main.append(choices);
  }
  line.append(check,main,v1Element('span',row.source,'v1-batch-source'));
  return line;
}
function v1BatchRetake(review,failure) {
  v1OpenFile(([item]) => {
    const file = v1BatchFile(item);
    if (!file || file.tooLarge || file.image !== failure.file.image) return v1Toast('Choose a supported replacement under 20 MB.');
    if (failure.file.preview) URL.revokeObjectURL(failure.file.preview);
    review.files[review.files.indexOf(failure.file)] = file;
    review.failures.splice(review.failures.indexOf(failure),1);
    v1BatchRecognize(review,[file]);
    if (v1State.scene === 'review') v1BatchRenderReview(review);
  },false,failure.file.image ? 'image/*' : v1BatchAccept,failure.file.image);
}
function v1BatchFailures(card,review) {
  for (const failure of review.failures) {
    const block = v1BatchTemplate(3854,3873);
    block.querySelector('[data-node-id="1:3875"]').replaceWith(v1BatchTile(failure.file));
    block.querySelector('[data-node-id="1:3880"]').textContent = 'Couldn’t read ' + failure.source;
    block.querySelector('[data-node-id="1:3881"]').textContent = failure.file.image ? 'Retake the photo or type it in.' : 'Choose another file or type it in.';
    if (!failure.file.image) block.querySelector('[data-node-id="1:3884"]').textContent = 'Choose another file';
    v1Clickable(block.querySelector('[data-node-id="1:3883"]'),failure.file.image ? 'Retake' : 'Choose another file',() => v1BatchRetake(review,failure));
    v1Clickable(block.querySelector('[data-node-id="1:3885"]'),'Type instead',() => v1BatchEdit(review,null,failure));
    card.append(block);
  }
}
function v1BatchRenderReview(review) {
  const card = v1Node(3793);
  const display = v1Node(3769);
  const scroll = display.scrollTop;
  display.classList.add('v1-batch-thread');
  const sent = v1Node(3770);
  sent.classList.add('v1-batch-strip');
  sent.replaceChildren(...review.files.map(file => v1BatchTile(file)));
  sent.scrollLeft = sent.scrollWidth;
  if (v1Response?.scene === 'review') {
    card.hidden = true;
    const [status] = v1ResponseMarkup(v1Response);
    const message = v1Node(3792);
    message.classList.add('v1-progress');
    message.setAttribute('role','status');
    message.textContent = status.textContent;
    return;
  }
  card.hidden = false;
  const rows = review.rows.filter(row => !row.saved).sort((a,b) => Number(!b.at) - Number(!a.at));
  const selected = rows.filter(row => row.selected);
  const unclear = rows.filter(row => !row.at).length;
  const sample = review.files.some(file => file.file);
  const count = (number, noun) => number + ' ' + noun + (number === 1 ? '' : 's');
  const summary = review.care ? 'I found ' + count(review.rows.length,'record') + ' in ' + count(review.files.length,'file') + '. ' +
    (unclear === 1 ? 'One needs a quick check.' : unclear > 1 ? unclear + ' need a quick check.' : rows.length ? 'Review the records before saving.' : '') :
    'I received ' + count(review.files.length,'attachment') + '. Would you like to review care records from these files?';
  v1Node(3792).classList.remove('v1-progress');
  v1Node(3792).removeAttribute('role');
  v1Put(3792,summary);
  const focus = v1Shadow.activeElement;
  const label = card.contains(focus) ? focus.getAttribute('aria-label') : null;
  card.replaceChildren();
  card.classList.add('v1-batch-card');
  if (sample && review.care) card.append(v1Element('p','Sample recognition for this prototype','v1-batch-disclosure'));
  if (!review.care) {
    const prompt = v1Element('div',undefined,'v1-batch-footer');
    prompt.append(v1BatchButton('Review care records',() => v1GenerateBatch(review),'primary'));
    card.append(prompt);
  }
  for (const result of review.results ?? []) v1BatchResult(card,review,result);
  if (rows.length) {
    const header = v1Element('header',undefined,'v1-batch-header');
    const info = v1Element('div');
    const photoCount = review.files.filter(file => file.image).length;
    const sources = [photoCount && count(photoCount,'photo'), ...Array.from(new Set(review.files.filter(file => !file.image).map(file => file.ext)),
      ext => count(review.files.filter(file => file.ext === ext).length,ext))].filter(Boolean);
    const date = new Date(review.date + 'T12:00:00').toLocaleDateString('en-US',{ weekday:'short',month:'short',day:'numeric' });
    info.append(v1Element('h2','Review ' + count(rows.length,'record')),v1Element('small',date + ' · from ' + sources.join(', ')));
    header.append(info,v1BatchButton('Select all',() => { for (const row of rows) row.selected = true; v1BatchRenderReview(review); },'v1-batch-link','Select all records'));
    card.append(header,...(review.expanded ? rows : rows.slice(0,4)).map(row => v1BatchRenderRow(review,row)));
    if (rows.length > 4) card.append(v1BatchButton(review.expanded ? 'Show less' : 'Show ' + (rows.length - 4) + ' more',
      () => { review.expanded = !review.expanded; v1BatchRenderReview(review); },'v1-batch-more'));
    const footer = v1Element('div',undefined,'v1-batch-footer');
    const edit = v1BatchButton('Edit',() => v1Dialog('Edit records', v1Buttons(rows.map(row =>
      [row.value + ' · ' + row.source,() => v1BatchEdit(review,row)]))), 'secondary');
    const save = v1BatchButton('Save ' + selected.length + ' to Care log',() => v1BatchSave(review),'primary','Save ' + selected.length + ' to Care log');
    save.disabled = !selected.length || selected.some(row => !row.at);
    footer.append(edit,save);
    card.append(footer);
  }
  v1BatchFailures(card,review);
  if (label) {
    const replacement = [...card.querySelectorAll('[aria-label]')].find(node => node.getAttribute('aria-label') === label);
    replacement?.focus({ preventScroll:true });
  }
  display.scrollTop = scroll;
}
function v1RecordReview(scene) {
  if (scene === 'batch') v1BatchCompose(v1State.batchDraft ??= v1BatchNew(true));
  if (scene === 'review') {
    if (!v1State.batchReview) {
      v1State.batchReview = { ...v1BatchNew(true), rows:[], failures:[], expanded:false };
      v1BatchRecognize(v1State.batchReview);
    }
    v1BatchRenderReview(v1State.batchReview);
  }
  if (scene === 'batch-states') {
    v1Bind(3867,'View in calendar',() => v1Legacy('calendar','2025-11-20'),1);
    v1Bind(3869,'Undo',() => { v1State.batchReview = null; v1Go('review'); },1);
    const recover = manual => {
      const review = { ...v1BatchNew(true), rows:[], failures:[], expanded:false };
      review.files[2].unreadable = true;
      v1BatchRecognize(review);
      v1State.batchReview = review;
      v1Go('review');
      if (manual) setTimeout(() => v1BatchEdit(review,null,review.failures[0]),0);
      else v1BatchRetake(review,review.failures[0]);
    };
    v1Bind(3884,'Retake',() => recover(false),1);
    v1Bind(3886,'Type instead',() => recover(true),1);
  }
}
const v1ExpertCards = [
  { id:2973, title:'Understanding Growth Spurts', source:sourcePdfs.cluster },
  { id:2977, title:'Why Feeds Increase', source:sourcePdfs.cluster, bodyId:'I1:2978;18:795',
    body:'Babies may feed more often during a growth spurt. Feeding more frequently can help increase milk supply.' },
  { id:2979, title:'What You May Notice', source:sourcePdfs.cluster, bodyId:'I1:2980;18:811',
    body:'You may notice several feeds close together, often in the late afternoon or evening. Clusters can happen at other times too.' },
  { title:'What You Can Do', source:sourcePdfs.cluster },
  { id:3022, title:'Check the Bigger Picture', source:sourcePdfs.feeding },
];
const v1ExpertReviewer = 'Reviewed by IBCLC Experts · sample credit';
function v1PdfLink(source,label) {
  const link = v1Element('a',label,'v1-pdf-link');
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label',source.publisher + ' · ' + source.title + ' (PDF)');
  return link;
}
function v1SetPdfLink(target,source,label) {
  target?.replaceChildren(v1PdfLink(source,label));
}
function v1ExpertArt(index, art) {
  const card = v1ExpertCards[index];
  if (!card.id) {
    art = v1Element('article',undefined,'v1-expert-four');
    const picture = v1ExpertArt(0).querySelector('img').cloneNode();
    art.append(v1Element('h2',card.title),
      v1Element('p','Get comfortable and ask for help with other tasks during frequent feeds. If wet diapers are fewer than expected for your baby’s age, contact a lactation consultant or health care provider.'),
      picture,v1Element('small','Source'));
  } else if (!art) {
    const template = document.createElement('template');
    template.innerHTML = v1Markup(figmaFrames[index === 4 ? 3004 : 2964]);
    art = template.content.querySelector('[data-node-id="1:' + card.id + '"]').firstElementChild;
  }
  const credit = [...art.querySelectorAll('p,small')].find(line => line.textContent.startsWith('Source'));
  v1SetPdfLink(credit,card.source,'Source · ' + card.source.publisher + ' · PDF ↗');
  if (card.bodyId) art.querySelector(`[data-node-id="${card.bodyId}"]`).textContent = card.body;
  if (index === 4) art.querySelector('[data-node-id="1:1042"]').textContent = 'From day 5, at least six wet diapers in 24 hours.';
  return art;
}
function v1ExpertSourceLink(card) {
  return v1PdfLink(card.source,card.source.title + ' (PDF) ↗');
}
async function v1SaveExpertCard(index) {
  const card = v1ExpertCards[index];
  const art = v1ExpertArt(index);
  try {
    for (const img of art.querySelectorAll('img')) {
      if (img.src.startsWith('data:')) continue;
      const response = await fetch(img.src);
      if (!response.ok) throw new Error('Card artwork could not be downloaded');
      const blob = await response.blob();
      img.src = await new Promise((resolve,reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    }
    const footer = v1Element('footer');
    footer.append(v1Element('p',v1ExpertReviewer),v1ExpertSourceLink(card));
    const layout = '<style>' + v1ReferenceCss + v1Ui.textContent +
      'body{margin:24px;font-family:system-ui,sans-serif;color:#2a1a20}main{width:362px;max-width:100%;margin:auto}.saved-card{position:relative;height:586px;overflow:hidden;border-radius:24px}footer{margin-top:16px}footer a{color:#770523}</style>';
    art.classList.add('v1-expert-art');
    if (index !== 4) art.style.transform = 'scale(2.2625)';
    const file = new Blob(['<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>',
      card.title,'</title>',layout,'<main><div class="saved-card">',art.outerHTML,'</div>',footer.outerHTML,'</main></html>'],{type:'text/html'});
    const url = URL.createObjectURL(file);
    const download = v1Element('a');
    download.href = url;
    download.download = 'Cozie - ' + card.title + '.html';
    v1Canvas.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url),30000);
    v1Toast('Card downloaded.');
  } catch {
    v1Toast('Couldn’t download this card. Try again.');
  }
}
function v1ExpertCareComparison() {
  const row = v1Node(2981);
  // The Figma scenario comes with its own sample records. Chat answers use the Care log.
  if (!v1State.expertQuestion) return;
  if (!v1State.care) { row.hidden = true; return; }
  let records = [];
  try { records = JSON.parse(localStorage.getItem('cozie-prototype-v1') || '{}').records || []; } catch {}
  const recent = records.filter(record => !record.deleted && record.updated >= Date.now() - 86400000);
  const wet = recent.filter(record => record.type === 'Diaper' && /wet/i.test(record.value)).length;
  if (!wet) { row.hidden = true; return; }
  const feeds = recent.filter(record => record.type === 'Feeding').length;
  const needsAttention = wet < 6;
  const feedCount = feeds ? feeds + ' feeds and ' : '';
  v1Put(2985,'Care log · ' + feedCount + wet + ' wet diapers logged in 24h. ' +
    (needsAttention ? 'Needs attention if the log is complete.' : 'Wet diaper count is in the expected range.'));
  if (needsAttention) {
    row.style.background = '#fff1f3';
    v1Node(2985).style.color = '#770523';
    v1Node(2982).hidden = true;
  }
}
let v1ReaderWheelAt = 0;
const v1ExpertIntro = 'That can feel worrying. Frequent feeds can happen in clusters, and these signs can help you look at the bigger picture.';
const v1ReferenceIntros = {
  quote:'Up to 4 hours at 77°F (25°C) or cooler. Here’s the matching entry in the CDC storage chart.',
  points:'Here are three tips from the USDA breastfeeding guide.',
};
function v1Expert(scene) {
  if (scene === 'experts') {
    const carousel = v1Node(2972);
    carousel.classList.add('v1-expert-carousel');
    carousel.style.width = '100%';
    if (v1State.expertQuestion) v1Node(2969).querySelector('p').textContent = v1State.expertQuestion;
    v1Put(2971,v1ExpertIntro);
    v1ExpertCards.forEach((card,index) => {
      let tile = index < 3 ? v1Node(card.id) : null;
      const art = v1ExpertArt(index,tile?.firstElementChild);
      art.classList.add('v1-expert-art');
      if (!tile) {
        tile = v1Node(2973).cloneNode(false);
        tile.removeAttribute('data-node-id');
        if (index === 4) art.style.transform = 'scale(.442)';
        tile.append(art);
        carousel.append(tile);
      }
      const open = v1ConversationButton(undefined,() => {
        v1State.expertScroll = carousel.scrollLeft;
        v1State.slide = index;
        v1Go('reader');
      },'v1-expert-open');
      open.setAttribute('aria-label','Open expert card ' + (index + 1) + ': ' + card.title);
      tile.prepend(open);
    });
    carousel.scrollLeft = v1State.expertScroll || 0;
    v1ExpertCareComparison();
  }
  if (scene === 'reader') {
    const slide = v1State.slide ?? 4;
    const card = v1ExpertCards[slide];
    const layer = v1Node(3022);
    const art = v1ExpertArt(slide);
    art.classList.add('v1-expert-art');
    if (slide !== 4) art.style.transform = 'scale(2.2625)';
    layer.replaceChildren(art);
    layer.classList.add('v1-expert-reader');
    v1Put(3018,(slide + 1) + ' / ' + v1ExpertCards.length);
    v1Put(3029,v1ExpertReviewer);
    v1Node(3030).replaceChildren(v1ExpertSourceLink(card));
    for (let index=0; index<v1ExpertCards.length; index++) {
      v1Node(3009 + index).style.background = index <= slide ? '#fff' : '#ffffff59';
    }
    const close = () => v1Go('experts');
    const change = direction => {
      const next = slide + direction;
      if (!v1ExpertCards[next]) return;
      v1State.slide = next;
      v1Render();
    };
    for (const [label,direction] of [['Previous expert card',-1],['Next expert card',1]]) {
      const button = v1Element('button');
      button.type = 'button';
      button.setAttribute('aria-label',label);
      button.onclick = () => change(direction);
      layer.append(button);
    }
    const viewer = v1Node(3004);
    let start;
    let dragged = false;
    viewer.onpointerdown = event => {
      if (event.button !== 0 || event.target.closest('a,[data-node-id="1:3032"],[data-node-id="1:3020"]')) return;
      start = { id:event.pointerId, x:event.clientX, y:event.clientY };
      dragged = false;
      if (event.isTrusted) event.target.setPointerCapture(event.pointerId);
    };
    viewer.onpointercancel = () => { start = null; };
    viewer.onpointerup = event => {
      if (!start || event.pointerId !== start.id) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = null;
      if (dy > 45 && dy > Math.abs(dx)) {
        dragged = true;
        close();
      } else if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        dragged = true;
        change(dx < 0 ? 1 : -1);
      }
    };
    viewer.addEventListener('click',event => {
      if (!dragged || !event.detail) return;
      dragged = false;
      event.stopPropagation();
    },true);
    let wheelDistance = 0;
    let lastWheel = 0;
    viewer.addEventListener('wheel',event => {
      const horizontal = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (!horizontal || (!event.shiftKey && Math.abs(horizontal) <= Math.abs(event.deltaY))) return;
      event.preventDefault();
      const now = performance.now();
      if (v1ReaderWheelAt && now - v1ReaderWheelAt < 250) {
        v1ReaderWheelAt = now;
        return;
      }
      if (now - lastWheel > 180) wheelDistance = 0;
      lastWheel = now;
      wheelDistance += horizontal * (event.deltaMode === 0 ? 1 : 24);
      if (Math.abs(wheelDistance) < 40) return;
      v1ReaderWheelAt = now;
      change(wheelDistance > 0 ? 1 : -1);
      wheelDistance = 0;
    },{passive:false});
    v1Bind(3020,'Close expert cards',close);
    v1Bind(3032,'Save tip',() => v1SaveExpertCard(slide));
    v1Canvas.onkeydown = e => {
      if (e.key === 'ArrowLeft') change(-1);
      if (e.key === 'ArrowRight') change(1);
    };
  }
  if (scene === 'quote' || scene === 'points') {
    const quote = scene === 'quote';
    const source = quote ? sourcePdfs.storage : sourcePdfs.work;
    const userMessage = v1Node(quote ? 3512 : 3549)?.querySelector('p');
    if (userMessage && v1State.referenceQuestion) userMessage.textContent = v1State.referenceQuestion;
    if (quote) {
      v1Put(3514,v1ReferenceIntros.quote);
      v1Put(3519,'“Freshly Expressed or Pumped” · “Up to 4 Hours” at 77°F (25°C) or colder.');
      v1Put(3525,'Thawed milk and milk left over from a feeding have different limits. See the other rows in the same chart.');
    } else {
      v1Put(3551,v1ReferenceIntros.points);
      v1Put(3557,'Pump about as often as your baby normally feeds while you’re away.');
      v1Put(3561,'Practice pumping at home before you return to work.');
      v1Put(3565,'Bring a cooler with ice packs if you don’t have a fridge.');
      v1Put(3588,'Before you return, talk with your supervisor about where you can pump privately and when you can take breaks.');
    }
    v1SetPdfLink(v1Node(quote ? 3522 : 3568),source,'Source · ' + source.publisher + ' · PDF ↗');
    const sources = [...v1Canvas.querySelectorAll('p')].find(p => p.textContent.trim().startsWith('Sources'));
    v1SetPdfLink(sources,source,'Sources ↗');
  }
}
function v1DarkNav() {
  const previous = v1Canvas.querySelector('[data-name="Tab Bar"]');
  if (!previous) return;
  const stage = document.createElement('div');
  stage.className = 'v1-night-tabs';
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label','Main navigation');
  for (const [key,label] of [['home','Home'],['device','Device'],['community','Community'],['me','Me']]) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.innerHTML = '<img src="' + v1Asset('assets/' + key + '.svg') + '" alt=""><span>' + label + '</span>';
    tab.disabled = key === 'community' || key === 'me';
    if (!tab.disabled) tab.onclick = () => key === 'home' ? v1Go('nudge') : v1Legacy(key);
    nav.append(tab);
  }
  const cozie = document.createElement('button');
  cozie.type = 'button';
  cozie.setAttribute('aria-label','Cozie AI');
  v1CozieTab(cozie,true);
  cozie.onclick = () => v1Go('night');
  stage.append(nav,cozie);
  previous.style.visibility = 'hidden';
  v1Canvas.append(stage);
}
function v1Night(scene) {
  if (['night-sleep','night-pump','night-log'].includes(scene)) v1DarkNav();
  if (scene === 'night-files') {
    const example = v1Canvas.querySelector('[data-node-id="I1:4873;2348:40487"]');
    v1SetPdfLink(example,sourcePdfs.feeding,'Source ↗');
  }
  const skillStrip = [...v1Canvas.querySelectorAll('p')]
    .find(node => node.textContent.trim() === 'Lactation Plan')?.parentElement.parentElement.parentElement;
  if (skillStrip) {
    for (const chip of skillStrip.children) {
      const label = chip.textContent.trim();
      const route = v1QuickActionRoutes[label];
      if (!route) continue;
      const open = () => v1Go(route);
      v1Clickable(chip,label,open);
    }
    skillStrip.classList.add('v1-night-skills');
    v1PrependSkillMenu(skillStrip, () => v1Go('night-pump'));
  }
  const target = [...v1Canvas.querySelectorAll('p')].find(p => /^Chat (with|about)/.test(p.textContent.trim()));
  if (target) v1Clickable(target,'Chat with Cozie',() => v1Legacy('chat'));
  if (scene === 'night-sleep') {
    const insight = [...v1Canvas.querySelectorAll('p')].find(p => p.textContent.trim() === 'View Insight');
    v1Clickable(insight?.parentElement,'View Insight',() => v1Go('personal'));
  }
}
const v1QuickActionRoutes = { 'Lactation Plan':'night-pump', 'Smart Log':'night-log', 'BB Sleep Forecast':'night-sleep' };
function v1OpenSkill(label) {
  if (v1Response) return;
  const replies = {
    'Lactation Plan':'I can help you make a lactation plan. What does your current pumping or feeding schedule look like?',
    'BB Sleep Forecast':'I can help you understand the next sleep window. When did your baby last wake up, and how old is your baby?',
    'Smart Log':'I can help you record a feeding, pumping session, sleep or diaper change. What would you like to log?'
  };
  if (replies[label]) v1AddConversationTurn(label, {reply:replies[label]});
}
let v1CloseSkills;
function v1PrependSkillMenu(strip, openLactation = () => v1OpenSkill('Lactation Plan')) {
  const setPanel = open => {
    if (v1InSheet) window.parent.postMessage({type:'cozie-sheet-skills', open},
      location.protocol === 'file:' ? '*' : location.origin);
  };
  const button = v1ConversationButton(undefined, () => {
    v1CloseSkills = openAllSkills({
      host: v1Canvas,
      background: v1Canvas.firstElementChild,
      opener: button,
      select: (key, label) => {
        if (key === 'lactation') return openLactation();
        if (v1InSheet && ['setup','feature'].includes(key)) {
          const message = key === 'setup' ? 'cozie-open-device-quick-guide' : 'cozie-open-getting-started-guide';
          return window.parent.postMessage(message, location.protocol === 'file:' ? '*' : location.origin);
        }
        if (v1Response) return;
        const record = { pumping:'pumping session', feeding:'feeding', diaper:'diaper change' }[key];
        if (record) return v1AddConversationTurn(label, {reply:'What would you like to record about this ' + record + '?'});
        const input = v1Canvas.querySelector('.v1-composer-entry');
        if (!input) return v1Legacy('chat', label);
        input.value = [input.value,label].filter(Boolean).join(' ');
        input.dispatchEvent(new Event('input', {bubbles:true}));
        input.focus();
      },
      onClose: () => {
        v1CloseSkills = undefined;
        setPanel(false);
      },
    });
    setPanel(true);
  }, 'v1-skill-menu');
  button.dataset.nodeId = '14:14699';
  button.setAttribute('aria-label','Browse skills');
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-expanded','false');
  const icon = v1Element('img');
  icon.src = v1Asset('assets/cozie-skill-menu.png');
  icon.alt = '';
  icon.draggable = false;
  button.append(icon);
  strip.classList.add('v1-skill-strip');
  strip.prepend(button);
}
function v1PersistentSkills() {
  const bar = v1Canvas.querySelector('[data-name="Shell/Input bar"]');
  if (!bar || !bar.querySelector('.v1-composer-entry')) return;
  const strip = v1Element('div',undefined,'v1-persistent-skills');
  strip.setAttribute('role','group');
  strip.setAttribute('aria-label','Cozie skills');
  const firstSkill = v1GettingStartedEntry
    ? ['Feature guide','assets/quick-feature-guide.png']
    : v1DeviceGuideEntry ? ['Quick start guide','assets/quick-start-guide.png'] : ['Lactation Plan','assets/v1/quick-lactation.svg'];
  const skills = [firstSkill, ['BB Sleep Forecast','assets/v1/quick-sleep.svg'], ['Smart Log','assets/v1/quick-log.svg']];
  for (const [label, icon] of skills) {
    const isFeatureGuide = label === 'Feature guide';
    const isQuickStartGuide = label === 'Quick start guide';
    const open = () => {
      if (isQuickStartGuide) {
        window.parent.postMessage('cozie-open-device-quick-guide', location.protocol === 'file:' ? '*' : location.origin);
        return;
      }
      if (!isFeatureGuide) return v1OpenSkill(label);
      window.parent.postMessage('cozie-open-getting-started-guide', location.protocol === 'file:' ? '*' : location.origin);
    };
    const button = v1ConversationButton(undefined,open);
    if (isFeatureGuide) {
      button.classList.add('v1-feature-guide-skill');
      if (v1InReportDemo) button.classList.add('v1-feature-guide-spotlight');
    }
    if (isQuickStartGuide) {
      button.classList.add('v1-quick-start-guide-skill');
      if (v1InReportDemo) button.classList.add('v1-feature-guide-spotlight');
    }
    const image = document.createElement('img');
    image.src = v1Asset(icon); image.alt = '';
    button.append(image,document.createTextNode(label));
    strip.append(button);
  }
  v1PrependSkillMenu(strip);
  bar.append(strip);
}
function v1AnswerQuickActions() {
  const strip = v1Node(2321);
  strip.classList.add('v1-quick-actions');
  strip.setAttribute('role','group');
  strip.setAttribute('aria-label','Recommended actions');
  const chips = [...strip.children];
  const voice = chips[0].cloneNode(true);
  [voice,...voice.querySelectorAll('[data-node-id]')].forEach(node => node.removeAttribute('data-node-id'));
  voice.querySelector('p').textContent = 'Voice Log';
  chips.push(voice);
  const buttons = chips.map(chip => {
    const text = chip.querySelector('p');
    const label = text.textContent;
    const open = label === 'Voice Log' ? () => v1Legacy('voice') : () => v1OpenSkill(label);
    const button = v1ConversationButton(undefined,open,chip.className);
    if (chip.dataset.nodeId) button.dataset.nodeId = chip.dataset.nodeId;
    text.replaceWith(v1Element('span',label,text.className));
    button.append(...chip.children);
    button.querySelector('img').draggable = false;
    return button;
  });
  strip.replaceChildren(...buttons);

  let drag = null;
  let dragged = false;
  strip.onpointerdown = event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragged = false;
    drag = { id:event.pointerId, x:event.clientX, offset:strip.scrollLeft,
      scale:strip.getBoundingClientRect().width / strip.offsetWidth };
  };
  strip.onpointermove = event => {
    if (!drag || drag.id !== event.pointerId || !event.buttons) return;
    const distance = event.clientX - drag.x;
    if (!dragged && Math.abs(distance) < 6) return;
    if (!dragged) {
      dragged = true;
      strip.dataset.dragging = '';
      strip.setPointerCapture(event.pointerId);
    }
    strip.scrollLeft = drag.offset - distance / drag.scale;
  };
  const endDrag = () => { drag = null; delete strip.dataset.dragging; };
  strip.onpointerup = endDrag;
  strip.onpointercancel = endDrag;
  strip.onlostpointercapture = endDrag;
  strip.addEventListener('click',event => {
    if (!dragged || !event.detail) return;
    dragged = false;
    event.stopPropagation();
  },true);
  strip.onkeydown = event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const index = buttons.indexOf(event.target);
    const next = buttons[index + (event.key === 'ArrowRight' ? 1 : -1)];
    if (!next) return;
    event.preventDefault();
    next.focus();
  };
}
function v1StartWalkthrough(key) {
  v1ResetChat();
  v1State.walkthrough = key;
  if (v1ActiveReminderDemo) {
    v1ActiveReminder = null;
    clearTimeout(v1ReminderTimer);
    v1ActiveReminderDemo = false;
  }
  if (key === 'data') return v1Go('nudge');
  if (key === 'expert') return v1Go('chat');
  if (key === 'nudge') {
    clearTimeout(v1ReminderTimer);
    v1ActiveReminderDemo = true;
    v1ActiveReminder = { type:'feeding', count:null };
    return v1Go('nudge');
  }
  if (key === 'letter') {
    v1State.letterResume = 'index';
    return v1Go('letter');
  }
  dispatchEvent(new CustomEvent('cozie:v1-legacy',{ detail:{ action:'reset-walkthrough-batch' } }));
  v1State.batchDraft = { ...v1BatchNew(true), walkthrough:true };
  v1Go('batch');
}
function v1Index() {
  const container = document.createElement('main');
  container.className = 'v1-index';
  container.innerHTML = '<a href="#v1/intro">‹ Cozie AI</a><h1>Cozie AI 1.0</h1>';
  const walkthroughs = v1Element('section',undefined,'v1-walkthroughs');
  walkthroughs.append(v1Element('h2','Demo 走查'),
    v1Element('p','每次从这里进入都会开启新对话。主动提醒和批量记录使用固定样例。'));
  for (const [key,label] of [
    ['data','01 · 懂你智能'],
    ['expert','02 · 专业可信'],
    ['nudge','03 · 主动贴心：提醒'],
    ['letter','03 · 主动贴心：欢迎信与日记'],
    ['batch','04 · 低负担记录'],
  ]) walkthroughs.append(v1ConversationButton(label,() => v1StartWalkthrough(key)));
  container.append(walkthroughs);
  for (const [title, rows] of v1Groups) {
    const group = document.createElement('section');
    const header = document.createElement('h2');
    header.textContent = title;
    group.append(header);
    for (const [key,id,label] of rows) {
      const row = document.createElement('div');
      row.className = 'row';
      const local = document.createElement('a');
      local.href = '#v1/' + key;
      local.textContent = label;
      const figma = document.createElement('a');
      if (id) {
        figma.href = 'https://www.figma.com/design/nbiRV3wnx9ctLM5markRaV/Untitled?node-id=1-' + id;
        figma.textContent = '↗';
        figma.target = '_blank';
        figma.rel = 'noreferrer';
        figma.setAttribute('aria-label','View ' + label + ' in Figma');
      }
      row.append(local);
      if (id) row.append(figma);
      group.append(row);
    }
    container.append(group);
  }
  v1Canvas.append(container);
}
function v1Asset(path) {
  return assetUrls[path] || path;
}
function v1Markup(html) {
  return html.replace(/assets\/v1\/[\w.-]+\.(?:svg|png|jpe?g|webp)/g, v1Asset);
}
function v1Fit(height) {
  const viewportWidth = document.documentElement.clientWidth;
  const scene = v1State.scene;
  const layoutScene = scene === 'sidebar' && v1HistoryPreview ? v1State.historyReturn : scene;
  const sharedHome = scene === 'nudge' && document.documentElement.classList.contains('prototype-tab-host');
  const viewportHeight = sharedHome ? innerHeight : window.visualViewport?.height || innerHeight;
  const statusHeight = v1InSheet ? 58 : 0;
  const flow = v1InSheet && v1SheetFlowScenes.has(layoutScene);
  const fullscreenMobile = v1Canvas.hasAttribute('data-fullscreen-chat') && viewportWidth <= 600;
  const mobileHome = !v1InSheet && v1State.scene === 'nudge' && viewportWidth <= 600;
  const fit = sharedHome && mobileHome ? viewportWidth / 402 :
    Math.min(viewportWidth / 402, viewportHeight / (flow || fullscreenMobile ? 240 : height - statusHeight), v1InSheet || fullscreenMobile ? Infinity : 1);
  if ((fullscreenMobile || sharedHome && mobileHome) && fit) height = viewportHeight / fit;
  if (v1InSheet && fit) {
    v1Canvas.dataset.sheet = flow ? 'flow' : 'fixed';
    v1Canvas.style.top = -statusHeight * fit + 'px';
    if (flow) height = viewportHeight / fit + statusHeight;
  }
  v1Canvas.style.height = height + 'px';
  v1Canvas.style.transform = 'scale(' + fit + ')';
  v1Host.toggleAttribute('data-home-tab', mobileHome);
  v1Canvas.style.left = mobileHome ? (viewportWidth - 402 * fit) / 2 + 'px' : '';
  if (!v1InSheet) v1Canvas.style.top = mobileHome ? (viewportHeight - height * fit) / 2 + 'px' : '';
  v1Host.style.width = (mobileHome ? viewportWidth : sharedHome ? 402 * fit : Math.floor(402 * fit)) + 'px';
  v1Host.style.height = (mobileHome ? viewportHeight : (height - statusHeight) * fit) + 'px';
}
function v1SlideChatOver(previousPage, previousBounds, previousSize) {
  const incoming = v1Canvas.firstElementChild;
  const canvasBounds = v1Canvas.getBoundingClientRect();
  if (!incoming || !canvasBounds.width || !previousBounds.width) return;
  const scale = canvasBounds.width / 402;
  const underlay = v1Element('div',undefined,'v1-chat-transition-underlay');
  underlay.inert = true;
  underlay.setAttribute('aria-hidden','true');
  Object.assign(previousPage.style, {
    position:'absolute',
    left:(previousBounds.left - canvasBounds.left) / scale + 'px',
    top:(previousBounds.top - canvasBounds.top) / scale + 'px',
    width:previousSize.width + 'px',
    height:previousSize.height + 'px',
    transformOrigin:'top left',
    transform:'scale(' + previousBounds.width / previousSize.width / scale + ')'
  });
  underlay.append(previousPage);
  v1Canvas.append(underlay);
  incoming.style.zIndex = '1';
  const slide = incoming.animate(
    [{transform:'translateY(100%)'}, {transform:'translateY(0)'}],
    {duration:360, easing:'cubic-bezier(.2, .75, .22, 1)'}
  );
  function finish() {
    underlay.remove();
    incoming.style.removeProperty('z-index');
  }
  slide.onfinish = finish;
  slide.oncancel = finish;
}
function v1Render(hash = location.hash === '#device' ? '#v1/nudge' : location.hash) {
  v1CloseSkills?.({restoreFocus:false});
  const [namespace, screen] = hash.slice(1).split('/');
  if (namespace === 'v1' && screen === 'chat-motion') {
    if (!v1PackingState) {
      history.replaceState(null,'','#v1/nudge');
      return v1Render();
    }
    v1State = v1PackingState;
  } else {
    if (v1State === v1PackingState) v1PackingState = undefined;
    v1State = v1MainState;
  }
  if ((namespace === 'legacy' && [undefined,'community','me'].includes(screen)) ||
      (namespace === 'scene' && screen === 'mvp')) {
    history.replaceState(null,'','#v1/nudge');
    return v1Render();
  }
  if (namespace === 'ai' || (namespace === 'v1' && screen === 'cozie') ||
      (namespace === 'scene' && ['welcome','consent','home'].includes(screen))) {
    v1ResetChat();
    history.replaceState(null,'','#v1/intro');
    return v1Render();
  }
  const key = namespace === 'v1' ? screen || 'intro' : !namespace ? 'nudge' : '';
  if ((v1Response ?? v1StoppedResponse) && (v1Response ?? v1StoppedResponse).scene !== key) v1ClearResponse();
  if (['follow','choices','suggestions'].includes(key)) {
    const question = key === 'suggestions' ? v1ConversationTopics.work.suggestions[0] : v1ConversationTopics.work.sample;
    const turns = v1State.conversation ??= [];
    if (!turns.length || (key === 'suggestions' && !turns.some(turn => turn.question === question))) {
      turns.push({ question, ...v1ConversationReply(question) });
      v1Save();
    }
    history.replaceState(null,'','#v1/chat');
    return v1Render();
  }
  if (key === 'data' || (['mom','baby'].includes(key) && !v1State.memoryFromAnswer)) {
    history.replaceState(null,'','#v1/personal');
    return v1Render();
  }
  const show = Boolean(key) && (key === 'index' || Boolean(v1Scenes[key]));
  v1Host.hidden = !show;
  document.body.classList.toggle('v1-active',show);
  const layoutScene = key === 'sidebar' && v1HistoryPreview ? v1State.historyReturn : key;
  const fullscreenChat = !v1InSheet && (v1FullscreenChatScenes.has(layoutScene) || layoutScene === v1OpenedHistoryScene);
  const enteringChat = key !== 'sidebar' && fullscreenChat && v1State.scene && v1State.scene !== 'sidebar' &&
    !v1FullscreenChatScenes.has(v1State.scene) &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previousPage = enteringChat ? v1Canvas.firstElementChild : null;
  const previousBounds = previousPage?.getBoundingClientRect();
  const previousSize = previousPage && {width:previousPage.offsetWidth, height:previousPage.offsetHeight};
  v1Canvas.toggleAttribute('data-fullscreen-chat', fullscreenChat);
  document.body.classList.toggle('v1-fullscreen-chat', fullscreenChat);
  if (!show) return;
  if (v1InSheet) window.parent.postMessage({type:'cozie-sheet-history', open:key === 'sidebar', diary:key === 'diary'},
    location.protocol === 'file:' ? '*' : location.origin);
  v1State.scene = key;
  v1Canvas.dataset.dark = String(key.startsWith('night'));
  v1Canvas.onkeydown = null;
  const frame = v1Scenes[key];
  v1Fit(frame?.[3] || 874);
  document.title = 'Cozie AI 1.0';
  if (key === 'index') { v1Canvas.replaceChildren(); v1Index(); return; }
  if (key === 'nudge' && document.documentElement.classList.contains('prototype-tab-host')) {
    v1Host.setAttribute('data-shared-home', '');
    v1PostpartumHome();
    return;
  }
  v1Host.removeAttribute('data-shared-home');
  v1Canvas.innerHTML = v1Markup(figmaFrames[frame[1]]);
  const statusBar = v1Canvas.querySelector('[data-name="Shell/Status bar"],[data-name="Status bar - iPhone"]');
  if (statusBar) statusBar.innerHTML = CozieStatusBar.markup(key.startsWith('night'));
  v1Canvas.firstElementChild.setAttribute('aria-label',frame[2]);
  v1Canvas.toggleAttribute('data-history-preview', key === 'sidebar' && Boolean(v1HistoryPreview));
  if (key === 'sidebar') {
    v1Node(5543).inert = true;
    const close = v1Element('button',undefined,'v1-history-close');
    close.type = 'button';
    v1Clickable(close,'Close history',v1CloseHistory);
    v1Canvas.firstElementChild.append(close);
    v1Diary(key);
    v1Canvas.firstElementChild.classList.add('v1-history-drawer');
    if (v1HistoryPreview) {
      v1Node(5543).remove();
      v1HistoryPreview.inert = true;
      v1HistoryPreview.setAttribute('aria-hidden','true');
      v1Canvas.prepend(v1HistoryPreview);
    }
    return;
  }
  if (!v1InSheet && !fullscreenChat && (v1OnboardingScenes.has(key) || key === 'diary')) v1AddTabBar(v1Canvas.firstElementChild);
  const topbar = v1Canvas.querySelector('[data-name="Shell/Top bar"]');
  const topButtons = topbar ? [...topbar.children].filter(node => node.querySelector('img') && /size-\[44px\]/.test(node.className)) : [];
  v1Clickable(topButtons[0],'History and My Diary',v1OpenHistory);
  v1Clickable(topButtons.at(-1) === topButtons[0] ? null : topButtons.at(-1),'New chat',v1NewChat);
  if (fullscreenChat && topbar) {
    const close = v1Element('button', undefined, 'v1-fullscreen-chat-close');
    close.type = 'button';
    const icon = v1Element('img');
    icon.src = v1Asset('assets/close-ui.svg');
    icon.alt = '';
    close.append(icon);
    v1Clickable(close,'Close Cozie AI',v1CloseFullscreenChat);
    topbar.append(close);
  }
  v1ChatTopic(topbar, key);
  if (key === 'chat-motion') {
    v1Canvas.firstElementChild.classList.add('v1-packing-chat');
    v1Chat();
    v1Composer();
    v1PersistentSkills();
    return;
  }
  v1BindTabBar();
  if (key === 'chat') v1Chat();
  v1Composer();
  v1PersistentSkills();
  if (key === 'intro') v1Guide();
  if (key === 'care') v1CarePermission();
  v1Health(key);
  if (key === 'personal') v1Answer();
  if (key === 'mom' || key === 'baby') v1Memory(key);
  v1Diary(key);
  v1Expert(key);
  v1RecordReview(key);
  if (key.startsWith('night')) v1Night(key);
  if (previousSize?.width) v1SlideChatOver(previousPage, previousBounds, previousSize);
}
window.addEventListener('hashchange', event => {
  if (!v1IsDemoHomeNavigation(event)) v1UpdateHomeReturnNotice(event.oldURL);
  if (location.hash === '#device') {
    if (v1State === v1PackingState) {
      v1ClearResponse();
      v1PackingState = undefined;
      v1State = v1MainState;
    }
    return;
  }
  if (!v1Canvas.querySelector('.v1-packing-chat') && new URL(event.oldURL).hash === '#device' && !v1Host.hidden &&
      (location.hash || '#v1/nudge') === '#v1/' + v1State.scene) return;
  v1Render();
});
window.addEventListener('cozie-prototype-open-dock', () => {
  if (v1State.scene === 'nudge' && !v1OpenHomeReturnNotice()) v1EnterCozie();
});
window.addEventListener('resize',() => { if (!v1Host.hidden) v1Fit(v1Scenes[v1State.scene]?.[3] || 874); });
window.addEventListener('keydown',event => {
  if (event.key !== 'Escape') return;
  const panel = v1Canvas.querySelector('.v1-panel');
  if (v1InSheet && (v1Host.hidden || (!panel && ['intro','chat','today'].includes(v1State.scene)))) {
    window.parent.postMessage('cozie-sheet-close', '*');
    return;
  }
  if (v1Host.hidden) return;
  if (panel) panel.remove();
  else if (v1State.scene === 'sidebar') v1CloseHistory();
  else if (v1Canvas.hasAttribute('data-fullscreen-chat')) v1CloseFullscreenChat();
  else if (['mom','baby'].includes(v1State.scene)) v1LeaveMemory();
  else if (['health','checkup','care'].includes(v1State.scene)) v1Go('intro');
  else if (v1OnboardingScenes.has(v1State.scene)) return;
  else if (v1State.scene === 'reader') v1Go('experts');
  else v1Go('today');
});
const v1OpenedPumpAlerts = new Set();
function v1OpenPumpAlert(alert) {
  if (!alert || typeof alert.id !== 'string' || v1OpenedPumpAlerts.has(alert.id)) return;
  const model = ['Air 2','M5 Smart','V3 Pro'].includes(alert.model) ? alert.model : 'pump';
  let question, reply;
  if (alert.kind === 'leak') {
    question = `My ${model} detected an air leak. How should I adjust the fit?`;
    reply = 'Pause pumping and reseat the cups. Center your nipple in each flange and check that the cups sit flush. Resume at a comfortable level once the seal feels secure.';
  } else if (alert.kind === 'level' && ['left','right','both'].includes(alert.side) &&
      [alert.level,alert.usual].every(level => Number.isInteger(level) && level >= 0 && level <= 15)) {
    const side = alert.side === 'both' ? 'on both sides' : 'on the ' + alert.side + ' side';
    question = `My ${model} is at level ${alert.level} ${side}. I usually use level ${alert.usual} in this mode. Should I adjust it?`;
    reply = 'Use the level that feels comfortable right now. If the suction feels too strong, lower it a step and reassess. You don’t need to match your usual setting.';
  } else {
    return;
  }
  v1OpenedPumpAlerts.add(alert.id);
  const turns = v1State.conversation ??= [];
  const index = turns.length;
  turns.push({question, reply});
  v1Save();
  if (v1Response) return v1Go('chat');
  v1Generate({question, index, steps:['Thinking…','Checking your pump alert…'], text:reply, done:v1Render});
}
function v1ShowLactationPlanChat() {
  v1Go('chat');
  window.parent.postMessage('cozie-lactation-plan-ready', location.protocol === 'file:' ? '*' : location.origin);
}
if (v1InSheet) {
  v1Canvas.addEventListener('pointerdown', v1StopPumpPainPlayback, true);
  v1Canvas.addEventListener('keydown', v1StopPumpPainPlayback, true);
}
if (v1InSheet) window.addEventListener('message', event => {
  const parentOrigin = location.protocol === 'file:' ? 'null' : location.origin;
  if (event.source !== window.parent || event.origin !== parentOrigin) return;
  if (event.data?.type === 'report-demo-locate-guide' && v1InReportDemo) {
    const rect = v1Canvas.querySelector('.v1-feature-guide-spotlight')?.getBoundingClientRect();
    if (rect) {
      window.parent.postMessage({
        type:'report-demo-guide-location',
        x:rect.left / window.innerWidth,
        y:rect.top / window.innerHeight,
        width:rect.width / window.innerWidth,
        height:rect.height / window.innerHeight
      }, location.protocol === 'file:' ? '*' : location.origin);
    }
    return;
  }
  if (event.data?.type === 'report-demo-click-guide' && v1InReportDemo) {
    const chip = v1Canvas.querySelector('.v1-feature-guide-spotlight');
    if (chip) {
      chip.click();
      window.parent.postMessage({type:'report-demo-guide-clicked'}, location.protocol === 'file:' ? '*' : location.origin);
    }
    return;
  }
  if (event.data === 'cozie-sheet-dismiss-skills') return v1CloseSkills?.({restoreFocus:false});
  if (event.data?.type === 'cozie-sheet-toolbar') {
    v1Canvas.toggleAttribute('data-rabbit-toolbar', event.data.compact === true);
    return;
  }
  if (event.data?.type === 'cozie-pump-session') {
    v1StopPumpPainPlayback();
    v1Canvas.toggleAttribute('data-rabbit-toolbar', event.data.rabbitToolbar === true);
    v1PumpPainContext = event.data.pumpPain || null;
    const id = event.data.id;
    const air1Reminder = v1Air1ReminderCopy.has(id);
    if ((v1PumpPainContext || air1Reminder) && !v1DemoPumpConversations.has(id)) {
      v1DemoPumpConversations.set(id,id === v1PumpSessionId ? v1State.conversation || [] : []);
    }
    const wasGuideEntry = v1GettingStartedEntry;
    const wasDeviceGuideEntry = v1DeviceGuideEntry;
    v1GettingStartedEntry = event.data.guideEntry === 'pump';
    v1DeviceGuideEntry = event.data.guideEntry === 'device';
    if (id === v1PumpSessionId) {
      if (event.data.lactationPlan === true) v1ShowLactationPlanChat();
      else if (v1GettingStartedEntry) v1Go('intro');
      else if (air1Reminder) v1Go('chat');
      else if (wasGuideEntry || v1DeviceGuideEntry || wasDeviceGuideEntry) v1Render();
      return;
    }
    if (id !== null && (typeof id !== 'string' || !id)) return;
    v1ClearResponse();
    v1PumpSessionId = id;
    try { v1State.conversation = v1DemoPumpConversations.get(id) ?? (id ? JSON.parse(localStorage.getItem('cozie-pump-chat:' + id) || '[]') : (JSON.parse(localStorage.getItem('cozie-v1-design') || '{}').conversation || [])); }
    catch { v1State.conversation = []; }
    v1State.chatDraft = ''; v1State.diaryReply = null;
    if (event.data.lactationPlan === true) v1ShowLactationPlanChat();
    else v1Go(v1GettingStartedEntry ? 'intro' : 'chat');
    return;
  }
  if (event.data?.type === 'cozie-pump-pain-demo') {
    if (v1PumpPainContext?.id !== event.data.id) return;
    v1CloseSkills?.({restoreFocus:false});
    v1ClearResponse();
    const draft = v1State.chatDraft;
    const playback = ++v1PumpPainPlayback;
    v1Go('chat');
    const input = v1Canvas.querySelector('.v1-composer-entry');
    const active = () => playback === v1PumpPainPlayback && v1PumpPainContext?.id === event.data.id;
    v1TypeSample(input,v1PumpPainPrompt,{
      characterDelay:48,
      update:() => input.dispatchEvent(new Event('input')),
      active,
      done:() => setTimeout(() => {
        if (!input.isConnected || !active()) return;
        v1PumpPainAutoSend = {draft, playback};
        v1Canvas.querySelector('.v1-send').click();
      },260 * v1PumpPainPlaybackPace),
    });
    return;
  }
  if (event.data === 'cozie-stop-pump-pain-demo') {
    v1StopPumpPainPlayback();
    if (v1Response?.pumpPain || v1StoppedResponse?.pumpPain) {
      v1ClearResponse();
      v1Render();
    }
    return;
  }
  if (event.data?.type === 'cozie-pump-pain-applied') {
    const flow = v1PendingPainTurn;
    if (!flow || flow.id !== event.data.id || flow.speed !== event.data.speed) return;
    v1PendingPainTurn = undefined;
    flow.confirmed = true;
    flow.declined = false;
    flow.levels = event.data.levels;
    if (v1PumpPainContext?.id === flow.id) v1PumpPainContext.speed = flow.speed;
    v1Save();
    v1Render();
    return;
  }
  if (event.data === 'cozie-lactation-plan-start') return v1OpenSkill('Lactation Plan');
  if (event.data?.type === 'cozie-pump-alert') return v1OpenPumpAlert(event.data.alert);
  if (event.data !== 'cozie-sheet-focus-last') return;
  const root = v1Host.hidden ? document : v1Canvas;
  const controls = [...root.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]')];
  controls.filter(element => element.getClientRects().length && !element.closest('[inert]')).at(-1)?.focus();
});
const v1HealthNames = ['Sleep','Heart rate','Weight'];
const v1SleepQuestion = 'Bonnie woke up 4 times last night. Is something wrong?';
const v1ReportFields = [['Weight','4.8 kg'],['Length','55 cm'],['Head size','38 cm'],['Vaccines','Recorded at this visit']];
const v1DataSources = {
  care: { title:'Care log', summary:'Bonnie woke up four times and fed twice last night.', metrics:[['Wake-ups','4'],['Feeds','2'],['First feed','1:10 AM']], prompt:'What does Bonnie’s Care log show about last night?' },
  monitor: { title:'Baby Monitor', summary:'The room was warmer than Bonnie’s usual setting.', metrics:[['Last night','76°F'],['Usual','72°F'],['Difference','4°F']], prompt:'What does the Baby Monitor show about Bonnie’s sleep?' },
  health: { title:'Apple Health', summary:'See the sleep and recovery data Clare chose to connect.', prompt:'What does Apple Health show about my sleep and recovery?' },
  report: { title:'Health reports', summary:'Review the example fields from Bonnie’s checkup report.', metrics:v1ReportFields, prompt:'What does Bonnie’s checkup report say?' },
};
function v1SourceConnected(key) {
  if (key === 'health') return v1State.healthConnected;
  if (key === 'report') return Boolean(v1State.reportReady);
  return v1State[key];
}
function v1Element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function v1OpenAnswerMemory() {
  v1State.memoryFromAnswer = true;
  v1Go('mom');
}
function v1MemoryAction(label, action) {
  const button = v1Element('button',label,'v1-memory-action');
  button.type = 'button';
  button.onclick = action;
  return button;
}
function v1LeaveMemory() {
  v1State.memoryFromAnswer = false;
  v1Go('personal');
}
function v1HealthMetrics() {
  return [['Weekly sleep','5h 10m'],['Resting heart rate','64 bpm'],['Weight','61 kg']].filter((_, index) => v1State.health[index]);
}
function v1OpenHealth(returnTo = '') {
  v1State.healthReturn = returnTo;
  v1State.healthDraft = [...v1State.health];
  v1Go('health');
}
function v1OpenReport(returnTo = '') {
  v1State.reportOnly = true;
  v1State.reportReturn = returnTo;
  v1Go('checkup');
}
function v1AskFromGuide(key) {
  v1Save();
  v1State.question = v1DataSources[key].prompt;
  v1State.questionSource = key;
  if (v1MaybeWelcome('personal')) return;
  v1Ask(v1DataSources[key].prompt,key);
}
function v1AfterCheckup() {
  if (v1State.healthConnected && !v1State.reportOnly) {
    v1State.checkupFollowUp = false;
    if (v1MaybeWelcome('checkup')) return;
    return v1Render();
  }
  const returnTo = v1State.reportReturn;
  if (returnTo) {
    v1State.reportReturn = null;
    v1State.reportOnly = false;
    return v1Go(returnTo);
  }
  v1Go('chat');
}
function v1CheckupPicker() {
  const fromGuide = v1State.reportReturn === 'intro';
  const afterHealth = v1State.healthConnected && !v1State.reportOnly;
  v1OpenFile(files => {
    const file = files[0];
    const isPdf = file.type === 'application/pdf' || (!file.type && /\.pdf$/i.test(file.name));
    const isPhoto = ['image/jpeg','image/png'].includes(file.type) || (!file.type && /\.(jpe?g|png)$/i.test(file.name));
    if (!isPdf && (fromGuide || !isPhoto)) return v1Toast(fromGuide ? 'Choose a PDF.' : 'Choose a PDF, JPG or PNG.');
    v1State.reportReady = true;
    v1Save();
    if (afterHealth) {
      v1State.checkupFollowUp = file.name;
      return v1Render();
    }
    const body = v1Element('div');
    body.append(v1Element('p',file.name),v1Element('p','Example fields from a checkup report · not a diagnosis.'));
    for (const [name,value] of v1ReportFields) body.append(v1Element('p',name + ' · ' + value));
    body.append(v1Buttons([['Continue',() => {
      if (!fromGuide) return v1AfterCheckup();
      v1State.reportReturn = null;
      v1State.reportOnly = false;
      v1AskFromGuide('report');
    },true]]));
    v1Dialog('Checkup report',body);
  },false,fromGuide ? 'application/pdf,.pdf' : 'image/*,.pdf');
}
function v1Guide() {
  if (v1GettingStartedEntry) {
    const greeting = [...v1Canvas.querySelectorAll('[data-name="Content"] p')]
      .find(paragraph => paragraph.textContent.endsWith('right here.'));
    if (greeting) {
      const tip = greeting.cloneNode(false);
      tip.removeAttribute('data-node-id');
      tip.textContent = 'Tap Feature guide in the skills below to open the Getting Started Guide.';
      greeting.after(tip);
    }
  }
  const actions = [
    [2594,2598,2599,'Apple Health · Sleep, resting heart rate, weight',() => v1OpenHealth('intro')],
    [2601,2605,2606,'Pediatrician’s PDF · Growth and vaccines',() => v1OpenReport('intro')],
    [2608,2612,2613,'Care log · Feeding and sleep records',() => v1Go('care')],
  ];
  for (const [row,title,detail,description,open] of actions) {
    v1Put(detail,description);
    const label = v1Node(detail);
    label.id = 'cozie-guide-data-' + detail;
    v1Bind(row,v1Node(title).textContent,open);
    v1Node(row).setAttribute('aria-describedby',label.id);
  }
  v1Bind(2615,'Just chat for now',() => v1Go('chat'));
}
function v1CarePermission() {
  v1Node(2648).dataset.name = 'Card/Permission · Care log';
  v1Put(2645,'Track Bonnie’s feeds & sleep');
  v1Put(2647,'I can summarize Bonnie’s routine using the feeding and sleep entries in your Care log.');
  v1Put(2651,'📄');
  v1Put(2653,'Care log');
  v1Put(2654,'Read only · Bonnie’s records');
  v1Put(2657,'Feeding');
  v1Put(2658,'Feed times and frequency');
  v1Put(2663,'Sleep');
  v1Put(2664,'Sleep times and wake-ups');
  for (const id of [2659,2665,2667]) v1Node(id).remove();
  v1Bind(2676,'Allow Care log access',() => {
    v1State.care = true;
    v1AskFromGuide('care');
  });
  v1Bind(2678,'Not now',() => v1Go('intro'));
}
function v1Health(scene) {
  if (scene === 'health') {
    const draft = v1State.healthDraft ??= [...v1State.health];
    const enabled = v1Node(2659)?.querySelector('img')?.src;
    const disabled = v1Node(2671)?.querySelector('img')?.src;
    [2659,2665,2671].forEach((id,index) => {
      const target = v1Node(id);
      const toggle = target?.querySelector('img');
      if (!toggle) return;
      toggle.src = draft[index] ? enabled : disabled;
      v1Clickable(target,v1HealthNames[index],() => { draft[index] = !draft[index]; v1Render(); });
      target.setAttribute('role','switch');
      target.setAttribute('aria-checked',String(draft[index]));
    });
    v1Bind(2676,'Allow',() => {
      const types = v1HealthNames.filter((_, index) => draft[index]);
      if (!types.length) return v1Toast('Choose at least one data type.');
      const body = v1Element('div');
      body.append(v1Element('p','Simulated Apple Health authorization. Read-only access for ' + types.join(', ') + '.'),v1Buttons([
        ['Confirm access',() => {
          const returnTo = v1State.healthReturn;
          v1State.healthConnected = true;
          v1State.health = [...draft];
          v1State.healthDraft = null;
          v1State.healthReturn = null;
          v1State.reportOnly = false;
          v1State.reportReturn = null;
          v1Save();
          v1Go(returnTo && returnTo !== 'intro' ? returnTo : 'checkup');
        },true],
      ]));
      v1Dialog('Apple Health access',body);
    });
    v1Bind(2678,'Not now',() => {
      const returnTo = v1State.healthReturn;
      v1State.healthDraft = null;
      v1State.healthReturn = null;
      if (returnTo) return v1Go(returnTo);
      v1Go('chat');
    });
  }
  if (scene === 'checkup') {
    const reportOnly = v1State.reportOnly || !v1State.healthConnected;
    const selected = v1HealthNames.filter((_,i) => v1State.health[i]);
    if (reportOnly) {
      v1Put(2692,'Read Bonnie’s checkup report');
      v1Node(2695).parentElement.hidden = true;
      v1Put(2698,'Upload Bonnie’s latest checkup and I’ll summarize her growth measurements and recorded vaccines.');
      if (v1State.reportReturn === 'intro') {
        v1Put(2705,'PDF from her pediatrician');
        v1Put(2708,'Choose Bonnie’s checkup PDF');
        v1Put(2709,'PDF');
      }
    } else {
      v1Put(2695,'Apple Health connected · ' + selected.join(', '));
      const followUp = v1State.checkupFollowUp;
      if (!v1State.health[0] || followUp != null) {
        const insight = v1State.health[0] ? 'You’ve averaged 5h 10m of sleep this week — that’s a lot to carry.' :
          v1State.health[1] ? 'Your recorded resting heart rate is 64 bpm.' : 'Your latest recorded weight is 61 kg.';
        v1Put(2698,followUp == null ? insight + ' Want me to keep an eye on Bonnie’s growth too? Upload her latest checkup and I’ll read it for you.' : insight);
      }
      if (followUp === false) v1Node(2699).hidden = true;
      if (followUp) {
        const card = v1Node(2699);
        const fields = v1Element('dl');
        fields.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;font-size:14px';
        for (const [label,value] of v1ReportFields) {
          const field = v1Element('div');
          field.append(v1Element('dt',label),v1Element('dd',value));
          fields.append(field);
        }
        card.replaceChildren(v1Element('strong','Bonnie’s checkup report'),v1Element('p',followUp),fields,
          v1Element('small','Example report summary · not a diagnosis.'));
      }
    }
    v1Bind(2696,'Edit data permissions',() => v1OpenHealth('checkup'));
    v1Bind(2708,'Select checkup report',v1CheckupPicker,1);
    v1Bind(2723,'Upload PDF',v1CheckupPicker,1);
    v1Bind(2725,'Later',v1AfterCheckup,1);
    if (v1State.walkthrough === 'data' && !v1State.checkupFollowUp) {
      const sample = v1ConversationButton('Use sample checkup PDF',() => {
        v1State.reportReady = true;
        v1State.checkupFollowUp = 'Bonnie_6_week_checkup.pdf';
        v1Save();
        v1Render();
      },'v1-progress-retry');
      sample.style.cssText = 'position:absolute;left:16px;top:682px;min-height:36px';
      v1Canvas.firstElementChild.append(sample);
    }
  }
}
function v1Ask(question, source) {
  const guide = ['care','health','report','monitor'].includes(source) && v1SourceConnected(source);
  const text = guide ? 'I can help you check what was recorded. Here’s what I can see:' :
    !source ? 'That sounds like a long night. Here’s what I can see:' :
    'I hear you. There’s no connected data relevant to this question yet.';
  v1Generate({ question, steps:['Thinking…','Preparing your reply…'], text, done:() => {
    v1State.question = question;
    v1State.questionSource = source;
    v1Go('personal');
  } });
}
function v1Answer() {
  v1AnswerQuickActions();
  const question = v1State.question || v1SleepQuestion;
  const focus = v1State.questionSource;
  const isSleepQuestion = !focus || (focus === 'care' && question === v1SleepQuestion);
  const sleepMetrics = v1HealthMetrics();
  v1Put(2299,question);
  const sender = v1Node(2299) || v1Node(2298)?.querySelector('p');
  const userBubble = v1Node(2298);
  if (sender) {
    sender.textContent = question;
    sender.style.whiteSpace = 'normal';
  }
  if (userBubble) userBubble.style.maxWidth = '100%';

  const sources = isSleepQuestion ? ['care','monitor','health'].filter(key =>
    v1SourceConnected(key) && (key !== 'health' || v1State.health[0])) :
    [focus].filter(key => Object.hasOwn(v1DataSources,key) && v1SourceConnected(key));
  const values = {
    care:'4 wake-ups · 2 feeds (1:10, 4:30)',
    monitor:'Room 76°F, warmer than her usual 72°F',
    health:isSleepQuestion ? 'Your sleep: 4h 50m' : sleepMetrics.map(([name,value]) => name + ': ' + value).join(' · '),
    report:v1ReportFields.map(([name,value]) => name + ': ' + value).join(' · '),
  };
  const rows = [[2307,2308,2309],[2310,2311,2312],[2313,2314,2315]];
  rows.forEach(([row,label,value],index) => {
    const key = sources[index];
    if (!key) { v1Node(row).hidden = true; return; }
    v1Put(label,v1DataSources[key].title);
    v1Put(value,values[key]);
  });
  if (!sources.length) {
    v1Node(2301).hidden = true;
    v1Put(2300,focus === 'general' ? 'I can help you review care records, connected device data, or Bonnie’s checkup report.' : 'I hear you. There’s no connected data relevant to this question yet.');
    v1Put(2316,focus === 'general' ? 'You can ask about a source or share more details here.' : 'I can’t tell what happened from the information available. You can share more details here.');
  } else if (isSleepQuestion) {
    if (sources.includes('monitor')) {
      v1Put(2316,'The room was warmer than usual. That’s one detail to check. I can’t tell what caused the wake-ups from these records. If you’re worried about Bonnie, contact her pediatrician.');
    } else {
      v1Put(2316,'These records show part of the night. I can’t tell what caused the wake-ups from this data. If you’re worried about Bonnie, contact her pediatrician.');
    }
  } else {
    v1Put(2300,'I can help you check what was recorded. Here’s what I can see:');
    if (focus === 'care') v1Put(2300,'Bonnie’s Care log shows four wake-ups and two feeds last night. Her feeds were at 1:10 AM and 4:30 AM.');
    if (focus === 'health' && v1State.health[0]) v1Put(2300,'Your Apple Health sleep records show an average of 5 hours and 10 minutes this week.');
    v1Put(2306,'Based on your data · ' + (focus === 'report' ? 'checkup' : 'recent records'));
    v1Put(2316,focus === 'report' ? 'These are example fields from the report. Ask Bonnie’s pediatrician about what the measurements mean.' :
      'This is a summary of the available records. I can’t determine the cause of a change from these records alone.');
  }
  v1Put(2320,'Data used · ' + sources.length);
  v1Bind(2320,'Data used · ' + sources.length,v1OpenAnswerMemory,1);
  if (!sources.length) v1Node(2320).parentElement.hidden = true;
  const source = [...v1Canvas.querySelectorAll('p')].find(node => node.textContent.trim().startsWith('Sources'));
  if (source) {
    const hasSleepReference = isSleepQuestion && sources.includes('monitor');
    source.parentElement.hidden = !hasSleepReference;
    if (hasSleepReference) v1SetPdfLink(source,sourcePdfs.sleep,'Sources ↗');
  }
}

const v1MemoryPeople = {
  mom: {
    name:'Clare', summary:2526, tabs:[2517,2520], toggle:2511, back:2503, see:2572,
    options:[[2529,'All'],[2531,'Recovery'],[2533,'Feeding'],[2535,'Work'],[2537,'Preferences']],
    rows:[[2541,2546,'Work'],[2549,2554,'Feeding'],[2557,2562,'Recovery'],[2565,2570,'Preferences']],
    extra:[
      ['mom-recovery','6 weeks postpartum','Recovery','From profile'],
      ['mom-feed','Pumping during the workday','Feeding','From chat · Nov 18'],
      ['mom-work','Preparing for the first week back','Work','From chat · Nov 18'],
    ],
  },
  baby: {
    name:'Bonnie', summary:2795, tabs:[2786,2789], toggle:2780, back:2772, see:2841,
    options:[[2798,'All'],[2800,'Sleep'],[2802,'Feeding'],[2804,'Growth'],[2806,'Milestones']],
    rows:[[2810,2815,'Sleep'],[2818,2823,'Sleep'],[2826,2831,'Feeding'],[2834,2839,'Milestones']],
    extra:[['baby-growth','6 weeks old and in a growth spurt','Growth','From profile']],
  },
};
function v1MemoryMenu(entry, refresh) {
  const [id,text] = entry;
  const body = v1Element('div');
  body.append(v1Element('p',text),v1Buttons([
    ['Edit',() => v1Edit('Edit memory',text,value => {
      v1State.notes[id] = value; v1Save(); refresh();
    },true),true],
    ['Forget',() => {
      const confirmation = v1Element('div');
      confirmation.append(v1Element('p','Remove this item from what Cozie remembers?'),v1Buttons([
        ['Forget memory',() => { v1State.forgotten[id] = true; delete v1State.notes[id]; v1Save(); refresh(); }],
      ]));
      v1Dialog('Forget this memory?',confirmation);
    }],
  ]));
  v1Dialog('Memory entry',body);
}
function v1Memory(scene) {
  const person = v1MemoryPeople[scene];
  const entries = person.rows.map(([id,edit,category]) => {
    const item = v1Node(id)?.closest('[data-name="Memory item"]');
    const source = [...(item?.querySelectorAll('p') || [])].find(p => p.textContent.trim().startsWith('From '));
    return [id,v1Node(id)?.textContent.trim() || '',category,source?.textContent.trim(),edit,item];
  }).concat(person.extra).map(([id,value,...rest]) => [id,v1State.notes[id] || value,...rest]);
  const active = entries.filter(([id]) => !v1State.forgotten[id]);
  const target = v1Node(person.toggle);
  if (target) {
    const isOn = v1State.memory;
    if (!isOn) {
      const knob = v1Element('span');
      target.replaceChildren(knob);
      target.style.cssText = 'width:44px;height:26px;border-radius:20px;background:#e2dfe0;padding:2px';
      knob.style.cssText = 'display:block;width:22px;height:22px;border-radius:50%;background:white';
    }
    v1Clickable(target,'Use memory',() => { v1State.memory = !isOn; v1Save(); v1Render(); v1Node(person.toggle)?.focus(); });
    target.setAttribute('role','switch');
    target.setAttribute('aria-checked',String(isOn));
  }
  v1Bind(person.tabs[0],'Clare · Mom',() => v1Go('mom'),1);
  v1Bind(person.tabs[1],'Bonnie · Baby',() => v1Go('baby'),1);
  v1Bind(person.back,'Back to conversation',v1LeaveMemory);
  if (entries.some(([id]) => v1State.notes[id] || v1State.forgotten[id])) {
    v1Put(person.summary,active.slice(0,4).map(([,value]) => value.replace(/[.!?]$/,'') + '.').join(' ') || 'No saved memories.');
  }
  for (const entry of entries) {
    const [id,value,,,edit,item] = entry;
    if (!item) continue;
    if (v1State.forgotten[id]) { item.hidden = true; continue; }
    v1Put(id,value);
    v1Bind(edit,'Manage memory: ' + value,() => v1MemoryMenu(entry,v1Render));
  }
  const list = category => {
    const content = v1Element('div');
    const matches = active.filter(([, ,tag]) => category === 'All' || tag === category);
    if (!matches.length) content.append(v1Element('p','No saved memories in this category.'));
    for (const entry of matches) {
      const [,value,tag,source] = entry;
      const line = v1Element('p');
      line.append(v1Element('strong',value),v1Element('br'),v1Element('small',[tag,source].filter(Boolean).join(' · ')));
      content.append(line,v1MemoryAction('Manage',() => v1MemoryMenu(entry,v1Render)));
      if (tag === 'Milestones') content.append(v1MemoryAction('View in My Diary',() => v1Go('diary')));
    }
    v1Dialog(category + ' · ' + person.name,content);
  };
  for (const [id,category] of person.options) {
    const count = active.filter(([, ,tag]) => category === 'All' || tag === category).length;
    v1Put(id,category + ' ' + count);
    v1Bind(id,category,() => list(category),1);
  }
  v1Put(person.see,'See all ' + active.length + ' about ' + person.name + ' ›');
  v1Bind(person.see,'See all memory entries',() => list('All'));
}

// Refresh the walkthrough from Home. Explicit scenario links still open their requested screen.
if (history.state?.cozieViewSwitch) {
  history.replaceState(null, '');
} else if (!v1InSheet && location.hash && location.hash !== '#device' &&
    !v1FullscreenChatScenes.has(location.hash.replace(/^#v1\//, '')) &&
    performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  history.replaceState(null,'',location.pathname + location.search);
}
v1Render();

(() => {
  const iconPaths = {
    mom: '<circle cx="9" cy="4" r="2"/><path d="M5 14v-2a4 4 0 0 1 8 0M7 8c0 3 6 3 6 0"/>',
    baby: '<path d="M9 3c-3.6 0-6 2.3-6 5.5a6 6 0 0 0 12 0C15 5.3 12.6 3 9 3Zm-.5-2v3M7 10c1 1.7 3 1.7 4 0"/><path d="M6.5 7.5h.2m4.6 0h.2"/>',
    person: '<circle cx="9" cy="5" r="2.4"/><path d="M3.5 15a5.5 5.5 0 1 1 11 0"/>',
    group: '<circle cx="6" cy="5.2" r="2.1"/><path d="M1.2 14a4.8 4.8 0 0 1 9.6 0M11.5 3.3a2.1 2.1 0 1 1 0 4.2m1.4 2a4 4 0 0 1 3.9 4.5"/>',
    pregnant: '<circle cx="7" cy="3.2" r="2"/><path d="M6 16V9l2-2.5 2 3c2.7-.3 4.3 4.5.3 5.5H9"/>',
    heart: '<path d="M9 15S3 11.7 3 7.7c0-3.3 4.6-4 6-1.2 1.4-2.8 6-2.1 6 1.2 0 4-6 7.3-6 7.3ZM15 1v4m-2-2h4"/>',
    care: '<circle cx="6" cy="3.5" r="2"/><path d="M2.5 15v-3.4A4 4 0 0 1 7 8m.5 3 2.5 1.5 4.5-2.5m-2-3a2 2 0 1 0 0 .1M5.6 12v3"/>',
    bottle: '<path d="M7 6V4a2 2 0 0 1 4 0v2M6 7h6v7.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Zm2 2.5h2m-2 2.5h2"/>',
    drop: '<path d="M9 2C7.4 4.8 4 8.5 4 11a5 5 0 0 0 10 0c0-2.5-3.4-6.2-5-9Z"/>',
    spoon: '<path d="M2 10h10a5 5 0 0 1-10 0Zm9-2 2-3c.3-1.4 1-2.3 2.2-2.4 1.8.1 1.9 2 0 2.8L13 8"/>',
    jar: '<path d="M2.5 6h8v8a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1Zm1-2h6m-5 6h4m4-5 2.1-2.5H17m-3.3.1 1.5 1.5"/>'
  };
  const icon = name => `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`;
  const steps = [
    {kind:'name', key:'name', title:()=> 'Hi, I’m Cozie, your AI feeding\ncompanion. What can I call you?'},
    {kind:'choice', key:'stage', title:({name})=> `Nice to meet you${name ? `, ${name}` : ''}.\nWhich stage are you in?`,
      options:[['Postpartum','care','highlighted'],['Pregnant','pregnant','soon'],['Trying to conceive','heart','soon']]},
    {kind:'choice', key:'relation', title:()=> 'And who are you to your baby?',
      options:[['Mom','mom','highlighted'],['Dad','person','soon'],['Someone else','group','soon']]},
    {kind:'name', key:'baby', title:()=> 'What’s your baby’s name?\nA nickname works too.'},
    {kind:'wheels', key:'birthday', title:({baby})=> `When was ${baby ? baby : 'your baby'} born?`},
    {kind:'wheels', key:'gestation', title:({baby})=> `How many weeks pregnant\nwere you when ${baby ? baby : 'your baby'} was born?`},
    {kind:'choice', key:'sex', title:({baby})=> `Is ${baby ? baby : 'your baby'} a boy or a girl?`, options:[['Boy','baby'],['Girl','baby']]},
    {kind:'choice', key:'feeding', title:({baby})=> `Is ${baby ? baby : 'your baby'} still on milk feeds?`,
      options:[['Yes, still feeding','bottle'],['Weaned','spoon']]},
    {kind:'choice', key:'milk', title:()=> 'Breast milk or formula?', options:[['Breast milk','drop'],['Formula','jar']]},
    {kind:'choice', key:'method', title:({baby})=> `How does ${baby ? baby : 'your baby'} take breast milk?`,
      options:[['Bottle','bottle'],['At the breast','care']]},
    {kind:'complete', key:'complete', title:({name})=> `Thanks${name ? `, ${name}` : ''}. Now let’s\nconnect your pump.`}
  ];
  const lastStep = steps.length - 1;
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const modifierKeys = {shift:'⇧', delete:'⌫', return:'return', space:'space', emoji:'☻'};
  let content, keyboard, home, step, answers, previousFocus, returnHash, previousScroll, focusOnMount;
  let keyboardType = 'letters';

  function open() {
    if (!document.documentElement.classList.contains('prototype-tab-host')) return false;
    window.CozieAir1Pairing?.close({returnToOrigin:false});
    if (!content) {
      returnHash = location.hash;
      previousFocus = document.querySelector('.demo-trigger-toggle') || document.activeElement;
      previousScroll = v1Canvas.querySelector('.postpartum-scroll')?.scrollTop ?? 0;
      createWelcome();
    }
    step = 0;
    answers = {name:'lumi', baby:'Mia', month:10, day:10, year:2026, weeks:40, days:0};
    keyboardType = 'letters';
    focusOnMount = true;
    render();
    if (v1IsHomeRoute(location.hash)) mount(v1Canvas.querySelector('.prototype-home-page'));
    else v1GoDemoHomeRoute('#v1/nudge');
    return true;
  }

  function close({returnToOrigin = true, restoreFocus = true} = {}) {
    if (!content) return false;
    setKeyboard(false);
    content.remove();
    keyboard.remove();
    if (home) {
      home.removeAttribute('data-air1-welcome');
      home.querySelector('.postpartum-scroll').scrollTop = previousScroll;
    }
    content = keyboard = home = null;
    document.documentElement.classList.remove('air1-welcome-active');
    if (returnToOrigin && v1IsHomeRoute(location.hash)) v1GoDemoHomeRoute(returnHash);
    if (restoreFocus) previousFocus?.focus({preventScroll:true});
    return true;
  }

  function createWelcome() {
    content = document.createElement('section');
    content.className = 'air1-welcome-content';
    content.slot = 'air1-home-hero';
    content.setAttribute('aria-label','Air 1 welcome questions');

    keyboard = document.createElement('div');
    keyboard.className = 'air1-welcome-keyboard';
    keyboard.slot = 'air1-home-keyboard';
    keyboard.setAttribute('aria-label','On-screen keyboard');
    keyboard.hidden = true;
    v1Host.append(content,keyboard);

    content.addEventListener('click',handleClick);
    keyboard.addEventListener('click',handleClick);
    content.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      if (keyboard.hidden) close();
      else {
        setKeyboard(false);
        content.querySelector('h1').focus({preventScroll:true});
      }
    });
    keyboard.addEventListener('pointerdown', event => {
      if (event.target.closest('[data-air1-key]')) event.preventDefault();
    });
    document.documentElement.classList.add('air1-welcome-active');
  }

  function mount(page) {
    if (!content || !page) return;
    home = page;
    home.setAttribute('data-air1-welcome','');
    if (!focusOnMount) return;
    focusOnMount = false;
    home.querySelector('.postpartum-scroll').scrollTop = 0;
    setKeyboard(true);
    const input = content.querySelector('input');
    input.focus({preventScroll:true});
    input.setSelectionRange(input.value.length,input.value.length);
  }

  function render() {
    const current = steps[step];
    content.dataset.nodeId = `1980:${12863+step}`;
    content.dataset.air1Step = current.key;
    const progress = step < lastStep ? `<div class="air1-welcome-progress">
      <div class="air1-welcome-dots" role="progressbar" aria-label="Welcome questions" aria-valuemin="1" aria-valuemax="${lastStep}" aria-valuenow="${step+1}">
        ${steps.slice(0,-1).map((_,index)=>`<i class="${index === step ? 'current' : index < step ? 'previous' : ''}"></i>`).join('')}
      </div><button type="button" data-air1-action="later">Add later</button>
    </div>` : '';
    content.innerHTML = `${progress}<div class="air1-welcome-rabbit" style="--air1-rabbit-position:${step*10}%" aria-hidden="true"></div>
      <h1 id="air1-welcome-question" tabindex="-1"></h1>${controls(current)}`;
    content.querySelector('h1').textContent = current.title(answers);
    const input = content.querySelector('input');
    if (input) {
      input.value = answers[current.key];
      input.addEventListener('focus', () => setKeyboard(true));
      input.addEventListener('input', () => {
        answers[current.key] = input.value;
        content.querySelector('[type="submit"]').disabled = !input.value.trim();
      });
      content.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        if (!input.value.trim()) return;
        answers[current.key] = input.value.trim();
        advance();
      });
    }
    if (current.kind === 'wheels') content.querySelector('.air1-wheels').replaceChildren(...wheelColumns(current.key));
    setKeyboard(false);
    if (home && v1IsHomeRoute(location.hash)) {
      home.querySelector('.postpartum-scroll').scrollTop = 0;
      if (!focusOnMount) content.querySelector('h1').focus({preventScroll:true});
    }
  }

  function controls(current) {
    const next = '<button class="air1-welcome-primary" type="button" data-air1-action="next">Next</button>';
    switch (current.kind) {
      case 'name':
        return `<form class="air1-welcome-actions air1-welcome-form"><input type="text" inputmode="none" autocomplete="off" spellcheck="false" maxlength="35" aria-labelledby="air1-welcome-question">
          <button type="submit" class="air1-welcome-primary">Next</button></form>`;
      case 'choice':
        return `<div class="air1-welcome-actions air1-welcome-options" aria-labelledby="air1-welcome-question">
          ${current.options.map(([label,picture,style=''],index)=>`<button type="button" class="air1-welcome-choice ${style}" data-air1-option="${index}" ${style === 'soon' ? 'disabled' : ''}>${icon(picture)}<span>${label}</span>${style === 'soon' ? '<small>Coming soon</small>' : ''}</button>`).join('')}
        </div>`;
      case 'wheels':
        return `<div class="air1-welcome-actions air1-welcome-wheel-actions">
          <div class="air1-wheels" role="group" aria-labelledby="air1-welcome-question"></div>${next}
          <button type="button" class="air1-welcome-skip" data-air1-action="skip">Skip this question</button>
        </div>`;
      default:
        return '<div class="air1-welcome-actions"><button class="air1-welcome-primary air1-welcome-connect" type="button" data-air1-action="connect">Connect device</button></div>';
    }
  }

  function wheelColumns(key) {
    const specs = key === 'birthday'
      ? [['month','Month',0,()=>11,value=>monthNames[value]], ['day','Day',1,daysInMonth,String], ['year','Year',2008,()=>2026,String]]
      : [['weeks','Weeks',20,()=>45,value=> `${value} weeks`], ['days','Days',0,()=>6,value=> `${value} days`]];
    const refresh = [];
    function daysInMonth() {
      return new Date(answers.year, answers.month+1, 0).getDate();
    }
    function updateOthers() {
      if (key === 'birthday') answers.day = Math.min(answers.day,daysInMonth());
      for (const update of refresh) update();
    }
    return specs.map(([field,label,min,max,format]) => {
      const column = document.createElement('div');
      column.className = 'air1-wheel';
      column.tabIndex = 0;
      column.setAttribute('role','spinbutton');
      column.setAttribute('aria-label',label);
      column.setAttribute('aria-valuemin',min);
      const rows = [-1,0,1].map(offset => {
        const item = document.createElement('span');
        item.setAttribute('aria-hidden','true');
        item.dataset.offset = offset;
        return item;
      });
      column.append(...rows);
      const update = () => {
        const value = answers[field];
        column.setAttribute('aria-valuemax',max());
        column.setAttribute('aria-valuenow',value);
        column.setAttribute('aria-valuetext',format(value));
        for (let index=0; index<rows.length; index++) {
          const displayed = value+index-1;
          const allowed = displayed >= min && displayed <= max();
          rows[index].textContent = allowed ? (index === 1 || field === 'month' ? format(displayed) : displayed) : '';
        }
      };
      const move = delta => {
        answers[field] = Math.min(max(),Math.max(min,answers[field]+delta));
        updateOthers();
      };
      refresh.push(update);
      update();
      let drag, ignoreClick = false;
      column.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        ignoreClick = false;
        drag = {id:event.pointerId, y:event.clientY};
      });
      column.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        const distance = drag.y-event.clientY;
        if (Math.abs(distance) < 35) return;
        column.setPointerCapture(event.pointerId);
        const rowsMoved = Math.trunc(distance/35);
        drag.y -= rowsMoved*35;
        ignoreClick = true;
        move(rowsMoved);
      });
      for (const type of ['pointerup','pointercancel','lostpointercapture','pointerleave']) {
        column.addEventListener(type, event => { if (drag?.id === event.pointerId && !column.hasPointerCapture(event.pointerId)) drag = null; });
      }
      column.addEventListener('click', event => {
        if (!ignoreClick && event.target.dataset.offset) move(Number(event.target.dataset.offset));
      });
      let wheelTravel = 0;
      column.addEventListener('wheel', event => {
        if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
        event.preventDefault();
        wheelTravel += event.deltaY*(event.deltaMode ? 35 : 1);
        if (Math.abs(wheelTravel) < 35) return;
        const rowsMoved = Math.trunc(wheelTravel/35);
        wheelTravel -= rowsMoved*35;
        move(rowsMoved);
      }, {passive:false});
      column.addEventListener('keydown', event => {
        const adjustments = {ArrowUp:-1,ArrowDown:1,Home:min-answers[field],End:max()-answers[field]};
        if (!(event.key in adjustments)) return;
        event.preventDefault();
        move(adjustments[event.key]);
      });
      return column;
    });
  }

  function advance(option) {
    if (option === 'Weaned' || option === 'Formula') step = lastStep;
    else step = Math.min(lastStep,step+1);
    keyboardType = 'letters';
    render();
  }

  function setKeyboard(visible) {
    keyboard.hidden = !visible;
    home?.toggleAttribute('data-air1-keyboard',visible);
    document.documentElement.classList.toggle('air1-welcome-typing',visible);
    if (visible) renderKeyboard();
  }

  function dismissKeyboard() {
    if (keyboard && !keyboard.hidden) setKeyboard(false);
  }

  function renderKeyboard() {
    const rows = keyboardType === 'numbers' ? ['1234567890'.split(''),['-','/',':',';','(',')','$','&','@'],['.',',','?','!','’']]
      : keyboardType === 'emoji' ? [['🙂','😊','🐰','❤️','🌸','✨','👶','🍼'],['💗','🌿','🌙','⭐','🥰','💕','🎀']]
      : ['qwertyuiop'.split(''),'asdfghjkl'.split(''),'zxcvbnm'.split('')];
    if (keyboardType === 'shift') rows.forEach((row,index) => {rows[index] = row.map(letter=>letter.toUpperCase());});
    const keyboardKey = (key,label = key,style = '') => {
      const aria = {shift:'Shift',delete:'Delete',return:'Return',emoji:'Emoji',space:'Space'};
      return `<button type="button" tabindex="-1" class="${style}" aria-label="${aria[key] || label}" data-air1-key="${key}">${label}</button>`;
    };
    keyboard.innerHTML = rows.map((row,index) => `<div class="air1-keyboard-row ${index === 2 ? 'has-modifiers' : ''}">
      ${index === 2 ? keyboardKey('shift',modifierKeys.shift,'modifier') : ''}${row.map(key=>keyboardKey(key)).join('')}
      ${index === 2 || (keyboardType === 'emoji' && index === 1) ? keyboardKey('delete',modifierKeys.delete,'modifier') : ''}</div>`).join('')
      + `<div class="air1-keyboard-row is-space-row">${keyboardKey('numbers',keyboardType === 'numbers' || keyboardType === 'emoji' ? 'ABC' : '123','modifier')}${keyboardKey('space','space')}${keyboardKey('return','return','modifier')}</div>
      <div class="air1-keyboard-tools">${keyboardKey('emoji',modifierKeys.emoji)}<span aria-hidden="true"><svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="1" width="8" height="15" rx="4"/><path d="M3 11v1a8 8 0 0 0 16 0v-1M11 20v3"/></svg></span></div>`;
  }

  function handleClick(event) {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const {air1Option, air1Action, air1Key} = button.dataset;
    if (air1Option !== undefined) {
      const current = steps[step];
      const [value] = current.options[Number(air1Option)];
      answers[current.key] = value;
      return advance(value);
    }
    if (air1Key !== undefined) return typeKey(air1Key);
    if (air1Action === 'later') return close();
    if (air1Action === 'connect') {
      window.CozieAir1Pairing.open({previousHash:returnHash, previousScroll, autoSearch:true});
    } else if (air1Action === 'skip' || air1Action === 'next') {
      answers[steps[step].key] = air1Action === 'next'
        ? (step === 4 ? [answers.year,answers.month+1,answers.day] : [answers.weeks,answers.days])
        : null;
      advance();
    }
  }

  function typeKey(key) {
    const field = content.querySelector('input');
    if (!field) return;
    if (key === 'return') return field.form.requestSubmit();
    if (['shift','numbers','emoji'].includes(key)) {
      keyboardType = keyboardType === key || (key === 'numbers' && keyboardType === 'emoji') ? 'letters' : key;
      return renderKeyboard();
    }
    const from = field.selectionStart;
    const to = field.selectionEnd;
    const text = key === 'space' ? ' ' : key === 'delete' ? '' : key;
    if (text && field.value.length - (to-from) + text.length > field.maxLength) return;
    let start = from;
    if (key === 'delete' && from === to) {
      const previous = Array.from(field.value.slice(0,from)).pop();
      start -= previous?.length ?? 0;
    }
    field.setRangeText(text,start,to,'end');
    field.dispatchEvent(new Event('input',{bubbles:true}));
    if (keyboardType === 'shift' && key.length === 1) {
      keyboardType = 'letters';
      renderKeyboard();
    }
    field.focus({preventScroll:true});
  }

  window.CozieAir1Welcome = {open,close,mount,dismissKeyboard};
  window.addEventListener('hashchange', () => {
    if (!content) return;
    if (v1IsHomeRoute(location.hash)) mount(v1Canvas.querySelector('.prototype-home-page'));
    else setKeyboard(false);
  });
})();

(() => {
  const model = 'Momcozy AIR 1';
  const frames = {searching:12875, found:12876, connecting:12877, partial:12878, connected:12879, bluetooth:12880, missing:12881};
  const searchResults = {bluetooth:{phase:'bluetooth', delay:480}, missing:{phase:'missing', delay:1600}, success:{phase:'found', delay:1150}};
  const messages = {
    searching:'Looking for your pump...', found:'Searching...', connecting:'Just a moment.',
    partial:"Let's find the left side.", connected:'All set.',
    bluetooth:'Turn on Bluetooth to find your pump.', missing:'Is your pump on?'
  };
  const bluetooth = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m6.5 6 11 12-5.5 4V2l5.5 4-11 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  const chevron = '<svg viewBox="0 0 9 12" width="7" height="10" aria-hidden="true"><path d="m2 2 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const spinner = '<i class="air1-pairing-spinner" aria-hidden="true"></i>';
  const image = (name, cls) => `<img class="${cls}" src="${assetUrls['assets/air1-pairing-'+name+'.webp']}" alt="" draggable="false">`;
  const button = (action, label, cls = 'air1-pairing-link') => `<button type="button" class="${cls}" data-air1-pair-action="${action}">${label}</button>`;
  const primary = (action,label) => button(action,label,'air1-welcome-primary air1-pairing-primary');
  let scene, home, hero, status, overlay, dialog, timer, lastFocus, scrollBeforeDialog;

  function open({previousHash, previousScroll, autoSearch = false, paired = false} = {}) {
    if (!document.documentElement.classList.contains('prototype-tab-host')) return false;
    window.CozieAir1BeforePump?.close({restoreFocus:false});
    window.CozieAir1Welcome?.close({returnToOrigin:false, restoreFocus:false});
    const origin = previousHash ?? scene?.origin ?? location.hash;
    const scrollTop = previousScroll ?? scene?.scrollTop ?? v1Canvas.querySelector('.postpartum-scroll')?.scrollTop ?? 0;
    closeDialog();
    scene = {origin,scrollTop,paired,focus:true,searchCondition:'bluetooth',pendingSearch:autoSearch,partialOnConnect:!paired};
    if (!hero) {
      hero = document.createElement('section');
      hero.className = 'air1-pairing-hero';
      hero.slot = 'air1-home-hero';
      hero.setAttribute('aria-label','Air 1 pairing');
      hero.addEventListener('click',event => {
        const action = event.target.closest('[data-air1-pair-action]')?.dataset.air1PairAction;
        if (action === 'search') startSearch();
        if (action === 'guide' || (action === 'start' && !scene.guideComplete)) window.CozieAir1BeforePump.open();
        else if (action === 'start') window.CozieAir1BeforePump.openPumpControl();
      });
      status = document.createElement('span');
      status.className = 'air1-pairing-done';
      status.slot = 'air1-home-pairing-status';
      status.innerHTML = '<span aria-hidden="true">✓</span> Done';
      v1Host.append(hero,status);
      document.documentElement.classList.add('air1-pairing-active');
    }
    renderHome();
    if (v1IsHomeRoute(location.hash)) mount(v1Canvas.querySelector('.prototype-home-page'));
    else v1GoDemoHomeRoute('#v1/nudge');
    return true;
  }

  function mount(page) {
    if (!scene || !page) return;
    home = page;
    home.dataset.air1Pairing = scene.paired ? 'paired' : 'ready';
    if (scene.focus) {
      scene.focus = false;
      home.querySelector('.postpartum-scroll').scrollTop = 0;
      hero.querySelector('h1').focus({preventScroll:true});
    }
    if (scene.pendingSearch) {
      scene.pendingSearch = false;
      startSearch();
    }
  }

  function renderHome() {
    const paired = scene.paired;
    hero.dataset.air1Pairing = paired ? 'paired' : 'ready';
    hero.dataset.nodeId = paired ? '1980:12882' : '1980:12874';
    if (home) home.dataset.air1Pairing = hero.dataset.air1Pairing;
    status.hidden = !paired;
    hero.innerHTML = `${image(`${paired ? 'paired' : 'ready'}-rabbit`,'air1-pairing-rabbit')}
      <h1 tabindex="-1">${paired ? 'Your pump is paired.<br>Ready when you are.' : 'Ready to pump? Connect<br>your pump and I’ll guide you.'}</h1>
      ${paired
        ? button('start','Start pumping','air1-welcome-primary air1-pairing-home-action')
          + button('guide',`See setup guide ${chevron}`,'air1-pairing-link air1-pairing-setup')
        : button('search','Connect device','air1-welcome-primary air1-pairing-home-action')}`;
  }

  function close({returnToOrigin = true} = {}) {
    if (!scene) return false;
    window.CozieAir1BeforePump?.close({restoreFocus:false});
    closeDialog();
    if (home) {
      home.removeAttribute('data-air1-pairing');
      home.querySelector('.postpartum-scroll').scrollTop = scene.scrollTop;
    }
    hero.remove();
    status.remove();
    const {origin} = scene;
    scene = home = hero = status = null;
    document.documentElement.classList.remove('air1-pairing-active');
    if (returnToOrigin && v1IsHomeRoute(location.hash)) v1GoDemoHomeRoute(origin);
    return true;
  }

  function startSearch() {
    if (!scene) return false;
    window.CozieAir1BeforePump?.close({restoreFocus:false});
    if (!v1IsHomeRoute(location.hash)) {
      scene.pendingSearch = true;
      v1GoDemoHomeRoute('#v1/nudge');
      return true;
    }
    if (scene.paired) {
      scene.paired = false;
      scene.guideComplete = false;
      renderHome();
    }
    scene.rightConnected = false;
    const {phase,delay} = searchResults[scene.searchCondition];
    show('searching');
    advanceIn(delay,() => show(phase));
    return true;
  }

  function simulate(outcome) {
    if (!scene && !open()) return false;
    scene.searchCondition = outcome === 'partial' ? 'success' : outcome;
    scene.partialOnConnect = outcome === 'partial';
    return startSearch();
  }

  function advanceIn(delay, action) {
    clearTimeout(timer);
    timer = setTimeout(action,delay);
  }

  function show(next) {
    clearTimeout(timer);
    scene.phase = next;
    const opening = !overlay;
    if (opening) createOverlay();
    const refocus = opening || dialog.contains(document.activeElement);
    dialog.dataset.phase = next;
    dialog.dataset.nodeId = `1980:${frames[next]}`;
    dialog.innerHTML = `<div class="air1-pairing-handle" aria-hidden="true"></div>
      <header class="air1-pairing-header">
        <h2 id="air1-pairing-title">Connect your pump</h2>
        <button type="button" class="air1-pairing-close" data-air1-pair-action="close" aria-label="Close connection dialog">${closeIcon}</button>
      </header>
      <p class="air1-pairing-message" id="air1-pairing-message" role="status">${next === 'found' ? spinner : ''}${messages[next]}</p>
      ${details(next)}`;
    dialog.scrollTop = 0;
    if (refocus) dialog.focus({preventScroll:true});
  }

  function details(phase) {
    switch (phase) {
      case 'searching':
        return `<div class="air1-pairing-radar" aria-hidden="true"><span><span><span>${bluetooth}</span></span></span></div>`;
      case 'found':
        return `<div class="air1-pairing-device">${image('pump','air1-pairing-photo')}<span>${model}</span>${primary('connect','Connect')}</div>
          ${button('lookup',`Keep looking ${chevron}`,'air1-pairing-link air1-pairing-followup')}`;
      case 'connecting':
      case 'partial':
      case 'connected':
        return `<div class="air1-pairing-sides">
            ${side('Left',phase === 'connected' ? 'connected' : phase === 'partial' ? 'missing' : 'connecting',100)}
            ${side('Right',phase !== 'connecting' || scene.rightConnected ? 'connected' : 'connecting',80)}
          </div>
          ${phase === 'partial' ? `<div class="air1-pairing-partial-actions">
            ${primary('retry-left','Try left side again')}
            ${button('continue-right',`Continue with right side ${chevron}`)}
          </div>` : phase === 'connecting' ? button('close','Cancel','air1-pairing-link air1-pairing-cancel') : ''}`;
      case 'bluetooth':
        return `<div class="air1-pairing-bluetooth-symbol" aria-hidden="true"><span>${bluetooth}</span></div>
          <div class="air1-pairing-bottom">${primary('settings','Open Settings')}</div>`;
      default:
        return `<div class="air1-pairing-missing-content">
          <button type="button" class="air1-pairing-model" data-air1-pair-action="model"><small>Model</small><span>${model} ${chevron}</span></button>
          <div class="air1-pairing-power">${image('pump','air1-pairing-photo')}</div>
          ${primary('lookup','Search again')}
        </div>`;
    }
  }

  function side(label,state,battery) {
    const description = state === 'connected' ? `Connected <span class="air1-pairing-battery" role="img" aria-label="${battery}% battery">${battery}</span>`
      : state === 'missing' ? 'Not found yet' : `${spinner} Connecting...`;
    return `<div class="air1-pairing-side" data-side-state="${state}">${image('pump','air1-pairing-photo')}
      <span>${label}</span><small>${description}</small></div>`;
  }

  function createOverlay() {
    lastFocus = document.activeElement;
    const scroll = home?.querySelector('.postpartum-scroll');
    scrollBeforeDialog = scroll?.scrollTop;
    if (scroll) scroll.scrollTop = 0;
    overlay = document.createElement('div');
    overlay.className = 'air1-pairing-overlay';
    overlay.innerHTML = `<div class="air1-pairing-scrim" aria-hidden="true" data-air1-pair-action="close"></div>
      <section class="air1-pairing-sheet" role="dialog" aria-modal="true" aria-labelledby="air1-pairing-title" aria-describedby="air1-pairing-message" tabindex="-1"></section>
      <span class="air1-pairing-indicator" aria-hidden="true"></span>`;
    dialog = overlay.querySelector('.air1-pairing-sheet');
    overlay.addEventListener('click',handleModalClick);
    overlay.addEventListener('keydown',handleDialogKey);
    document.querySelector('.prototype-tab-shell').append(overlay);
    document.documentElement.classList.add('air1-pairing-modal-open');
    window.dispatchEvent(new Event('cozie-air1-pairing-overlay-change'));
  }

  function handleModalClick(event) {
    const action = event.target.closest('[data-air1-pair-action]')?.dataset.air1PairAction;
    switch (action) {
      case 'close': return scene.phase === 'connected' ? finishPairing() : closeDialog();
      case 'settings':
        scene.searchCondition = 'missing';
        return startSearch();
      case 'lookup':
        if (scene.phase === 'missing') scene.searchCondition = 'success';
        return startSearch();
      case 'connect':
      case 'retry-left': return connect(action === 'retry-left');
      case 'continue-right': return finishPairing();
      case 'model':
        closeDialog();
        window.dispatchEvent(new Event('device-assistant-select-device'));
        return;
    }
  }

  function handleDialogKey(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      if (scene.phase === 'connected') finishPairing();
      else closeDialog();
    }
    if (event.key !== 'Tab') return;
    const items = [...dialog.querySelectorAll('button:not(:disabled)')];
    const active = document.activeElement;
    if ((!event.shiftKey && active === items.at(-1)) || (event.shiftKey && (active === items[0] || active === dialog))) {
      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0]).focus();
    }
  }

  function connect(retry) {
    scene.rightConnected = retry;
    show('connecting');
    advanceIn(1350,() => {
      if (!retry && scene.partialOnConnect) {
        scene.rightConnected = true;
        show('partial');
        return;
      }
      show('connected');
      advanceIn(1650,finishPairing);
    });
  }

  function finishPairing() {
    closeDialog({restoreFocus:false});
    scene.paired = true;
    scene.partialOnConnect = false;
    renderHome();
    home?.querySelector('.postpartum-scroll').scrollTo(0,0);
    hero.querySelector('h1').focus({preventScroll:true});
  }

  function closeDialog({restoreFocus = true} = {}) {
    clearTimeout(timer);
    if (!overlay) return;
    overlay.remove();
    overlay = dialog = null;
    if (scene) scene.phase = null;
    document.documentElement.classList.remove('air1-pairing-modal-open');
    window.dispatchEvent(new Event('cozie-air1-pairing-overlay-change'));
    if (v1IsHomeRoute(location.hash) && scrollBeforeDialog !== undefined) {
      home.querySelector('.postpartum-scroll').scrollTop = scrollBeforeDialog;
    }
    scrollBeforeDialog = undefined;
    if (restoreFocus && v1IsHomeRoute(location.hash)) {
      const focus = lastFocus?.isConnected ? lastFocus : hero?.querySelector('button');
      focus?.focus({preventScroll:true});
    }
  }

  function completeGuide() {
    if (scene?.paired) scene.guideComplete = true;
  }

  window.CozieAir1Pairing = {open,close,mount,startSearch,simulate,completeGuide,isPaired:()=>scene?.paired === true};
  window.addEventListener('hashchange', () => {
    if (!scene) return;
    if (v1IsHomeRoute(location.hash)) mount(v1Canvas.querySelector('.prototype-home-page'));
    else closeDialog({restoreFocus:false});
  });
})();

(() => {
  const chapters = [
    {title:'Keep the motor dry', cards:[
      {copy:['Keep both vents dry.'], alt:'Front and back views showing the air inlet and air outlet.'},
      {copy:['Wipe with a\ndamp cloth.', "Don't rinse it\nunder the tap."], alt:'A cloth is shown with a check mark and a running tap with a cross.'}
    ]},
    {title:'Clean before first use', cards:[
      {copy:['Wash 5 parts. Keep the motor dry.\nDo the same after each use.'], alt:'The five washable parts are the flange, diaphragm, cup, lid and valve. The motor is marked separately.'},
      {copy:['Take it apart in four steps.'], alt:'Pull off the flange, lift out the diaphragm, separate the lid and cup, and pull the valve off the lid.'},
      {copy:['Hand-wash in warm, soapy water.'], alt:'A hand rinses a pump part over a container of soapy water.'},
      {copy:["Keep plastic off the pot's sides."], note:'They can melt.', alt:'Pump parts sit in water away from the sides of a pot.'},
      {copy:['Air-dry fully before putting it together.'], alt:'The dismantled parts are laid out on a clean surface.'}
    ]},
    {title:'Assemble and fit', cards:[
      {copy:['Dry the diaphragm\nand flange.', 'Keep water off\nthe air inlet.'], alt:'A dry flange and diaphragm are shown next to a panel highlighting water at the air inlet.'},
      {copy:['Press each part firmly into place.'], alt:'The illustrations show parts aligning and being pressed into the pump.'},
      {copy:['Measure, then pick your flange size.'], alt:'The illustrated size chart pairs nipple measurements of 11–13, 13–15, 15–17, 17–20 and 20–23 mm with flange sizes of 15, 17, 19, 21 and 24 mm. Sizes 15 to 21 use an insert.'},
      {copy:['Wear a nursing bra or a snug-fitting bra.'], alt:'Drawings show a drop-down nursing bra cup and a close-fitting bra.'},
      {copy:['Center your nipple in the flange.'], alt:'A cutaway and a positioning illustration show the nipple aligned in the center of the flange.'},
      {copy:['Tuck the pump into your bra cup.'], alt:'The arrow shows the pump sliding into a bra cup.'}
    ]},
    {title:'Use the pump buttons', cards:[
      {copy:['Hold Power 2 seconds to turn on or off.'], alt:'A finger holds the Power button, labelled 2S.'},
      {copy:['Press Power to pause or resume.'], alt:'The Power button on the pump is highlighted.'},
      {copy:['Press – or + to change the level.'], alt:'The minus and plus buttons on the pump are highlighted.'},
      {copy:['Press Mode to switch modes.'], alt:'The Mode button on the pump is highlighted.'}
    ]}
  ];
  let nextIndex = 0;
  const cards = chapters.flatMap((chapter, chapterIndex) =>
    chapter.cards.map(({copy,alt,note}, cardIndex) => ({chapterIndex,cardIndex,copy,alt,note,index:nextIndex++})));
  const back = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="m11 3-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const cross = '<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  let overlay, sheet, position = 0, entryFocus, swipe;

  function open() {
    const shell = document.querySelector('.prototype-tab-shell');
    if (!shell) return false;
    if (!window.CozieAir1Pairing.isPaired()) window.CozieAir1Pairing.open({paired:true});
    else if (!v1IsHomeRoute(location.hash)) v1GoDemoHomeRoute('#v1/nudge');
    if (!overlay) mount(shell);
    show(0);
    requestAnimationFrame(() => sheet?.focus({preventScroll:true}));
    return true;
  }

  function mount(shell) {
    entryFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'air1-before-pump-overlay';
    overlay.innerHTML = `<div class="air1-before-pump-scrim" data-air1-tutorial-action="close" aria-hidden="true"></div>
      <section class="air1-before-pump-sheet" role="dialog" aria-modal="true" aria-labelledby="air1-before-pump-title" tabindex="-1"></section>
      <span class="air1-before-pump-indicator" aria-hidden="true"></span>`;
    sheet = overlay.querySelector('.air1-before-pump-sheet');
    overlay.addEventListener('click',handleClick);
    overlay.addEventListener('keydown',handleKey);
    sheet.addEventListener('pointerdown',startSwipe);
    sheet.addEventListener('pointerup',endSwipe);
    sheet.addEventListener('pointercancel',() => { swipe = null; });
    shell.append(overlay);
    setOpen(true);
  }

  function setOpen(active) {
    document.documentElement.classList.toggle('air1-before-pump-open',active);
    window.dispatchEvent(new Event('cozie-air1-before-pump-change'));
  }

  function close({restoreFocus = true} = {}) {
    if (!overlay) return false;
    overlay.remove();
    overlay = sheet = swipe = null;
    setOpen(false);
    if (restoreFocus && v1IsHomeRoute(location.hash)) {
      const target = entryFocus?.isConnected && !entryFocus.closest('.demo-trigger-panel')
        ? entryFocus : document.querySelector('.air1-pairing-setup');
      target?.focus({preventScroll:true});
    }
    entryFocus = null;
    return true;
  }

  function show(index,focusSelector) {
    position = Math.min(Math.max(0,index),cards.length-1);
    const card = cards[position];
    const chapter = chapters[card.chapterIndex];
    const last = position === cards.length-1;
    sheet.dataset.nodeId = `1980:${12883+position}`;
    sheet.dataset.beforePumpCard = String(position+1);
    sheet.dataset.beforePumpChapter = String(card.chapterIndex+1);
    sheet.innerHTML = `<div class="air1-before-pump-handle" aria-hidden="true"></div>
      <header class="air1-before-pump-header">
        ${position ? `<button class="air1-before-pump-round is-back" type="button" data-air1-tutorial-action="back" aria-label="Previous card">${back}</button>` : ''}
        <h2 id="air1-before-pump-title">Before you pump</h2>
        <div class="air1-before-pump-chapters" aria-label="Tutorial chapters">
          ${chapters.map(({title},i) => `<button type="button" aria-label="${title}"
            data-air1-tutorial-chapter="${i}" ${i === card.chapterIndex ? 'aria-current="step"' : ''}
            class="${i <= card.chapterIndex ? 'is-reached' : ''}"><span aria-hidden="true"></span></button>`).join('')}
        </div>
        <button class="air1-before-pump-round is-close" type="button" data-air1-tutorial-action="close" aria-label="Close before you pump">${cross}</button>
      </header>
      <div class="air1-before-pump-hero">
        <span class="air1-before-pump-rabbit" style="--air1-before-pump-rabbit:${position*6.25}%" aria-hidden="true"></span>
        <h3>${chapter.title}</h3>
      </div>
      <figure class="air1-before-pump-card" aria-live="polite">
        <img class="air1-before-pump-art" src="${assetUrls[`assets/air1-before-pump-diagram-${String(position+1).padStart(2,'0')}.webp`]}" alt="${card.alt}" width="700" height="462" draggable="false">
        <figcaption class="air1-before-pump-caption ${card.copy.length > 1 ? 'is-columns' : ''}">
          ${card.copy.map(copy=>`<p>${copy}</p>`).join('')}
          ${card.note ? `<small>${card.note}</small>` : ''}
        </figcaption>
      </figure>
      <div class="air1-before-pump-dots" aria-label="Cards in ${chapter.title}">
        ${chapter.cards.map((_,i)=>`<button type="button" data-air1-tutorial-card="${i}"
          aria-label="Card ${i+1} of ${chapter.cards.length}" ${i === card.cardIndex ? 'aria-current="page"' : ''}><span aria-hidden="true"></span></button>`).join('')}
      </div>
      <button type="button" class="air1-welcome-primary air1-before-pump-next" data-air1-tutorial-action="${last ? 'start' : 'next'}">${last ? 'Start pumping' : 'Next'}</button>`;
    if (focusSelector) (sheet.querySelector(focusSelector) || sheet).focus({preventScroll:true});
  }

  function handleClick(event) {
    const control = event.target.closest('[data-air1-tutorial-action],[data-air1-tutorial-chapter],[data-air1-tutorial-card]');
    if (!control) return;
    const {air1TutorialAction:action,air1TutorialChapter:chapter,air1TutorialCard:card} = control.dataset;
    if (action === 'close') return close();
    if (action === 'back') return show(position-1,'[data-air1-tutorial-action="back"]');
    if (action === 'next') return show(position+1,'.air1-before-pump-next');
    if (action === 'start') {
      window.CozieAir1Pairing.completeGuide();
      return openPumpControl();
    }
    if (chapter !== undefined) {
      const first = cards.find(item => item.chapterIndex === Number(chapter));
      return show(first.index,`[data-air1-tutorial-chapter="${chapter}"]`);
    }
    if (card !== undefined) {
      return show(position-cards[position].cardIndex+Number(card),`[data-air1-tutorial-card="${card}"]`);
    }
  }

  function handleKey(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      return close();
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = position+(event.key === 'ArrowLeft' ? -1 : 1);
      if (next >= 0 && next < cards.length) show(next,'.air1-before-pump-next');
    }
    if (event.key !== 'Tab') return;
    const buttons = [...sheet.querySelectorAll('button')];
    const current = document.activeElement;
    if ((!event.shiftKey && current === buttons.at(-1)) || (event.shiftKey && (current === buttons[0] || current === sheet))) {
      event.preventDefault();
      (event.shiftKey ? buttons.at(-1) : buttons[0]).focus();
    }
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0 || !event.target.closest('.air1-before-pump-card')) return;
    swipe = {id:event.pointerId,x:event.clientX,y:event.clientY};
    sheet.setPointerCapture(event.pointerId);
  }

  function endSwipe(event) {
    if (event.pointerId !== swipe?.id) return;
    const dx = event.clientX-swipe.x;
    const dy = event.clientY-swipe.y;
    swipe = null;
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy)*1.3) return;
    const next = position+(dx < 0 ? 1 : -1);
    if (next >= 0 && next < cards.length) show(next);
  }

  function openPumpControl() {
    close({restoreFocus:false});
    window.dispatchEvent(new Event('cozie-air1-open-pump-control'));
  }

  window.CozieAir1BeforePump = {open,close,openPumpControl};
  window.addEventListener('hashchange', () => {
    if (!v1IsHomeRoute(location.hash)) close({restoreFocus:false});
  });
})();

(() => {
  const title = {stimulation:'Stimulation',expression:'Expression',mixed:'Mixed'};
  const frames = {departing:12921,landing:12922,intro:12923,settled:12924};
  const rabbit = assetUrls['assets/air1-first-pump-guide.webp'];
  let hero, home, dock, timeout;
  let introduced = false;

  const currentSession = () => window.CozieAir1FirstPump?.homeSession();
  const isHomeRoute = () => v1IsHomeRoute(location.hash);

  function updateClock() {
    if (!hero) return;
    const run = currentSession();
    if (!run) return;
    const status = hero.querySelector('.air1-home-pump-status');
    const details = hero.querySelector('.air1-home-pump-details');
    const text = `${run.paused ? 'Paused' : 'Pumping'} · ${run.clock}`;
    const line = `${title[run.mode]} · Left at ${run.levels.l} · Right at ${run.levels.r}`;
    if (status.textContent !== text) status.textContent = text;
    if (details.textContent !== line) details.textContent = line;
    hero.toggleAttribute('data-paused',run.paused);
  }

  function setPhase(phase) {
    hero.dataset.homePumpPhase = dock.dataset.homePumpPhase = phase;
    hero.dataset.nodeId = `1980:${frames[phase]}`;
    dock.querySelector('.air1-home-pump-hint').setAttribute('aria-hidden',String(phase !== 'intro'));
  }

  function mount(page) {
    if (!page || !isHomeRoute() || !currentSession()) return false;
    dock = document.querySelector('.prototype-dock');
    if (!dock) return false;
    if (home !== page) {
      home?.removeAttribute('data-air1-pumping');
      home = page;
      home.setAttribute('data-air1-pumping','');
    }
    if (!hero) {
      hero = document.createElement('section');
      hero.className = 'air1-home-pump-hero';
      hero.slot = 'air1-home-pumping';
      hero.setAttribute('aria-labelledby','air1-home-pump-status');
      hero.innerHTML = `<div class="air1-home-pump-departure" aria-hidden="true"><img src="${rabbit}" alt=""></div>
        <h1 id="air1-home-pump-status" class="air1-home-pump-status"></h1>
        <p class="air1-home-pump-details"></p>
        <button type="button" class="air1-welcome-primary">Back to Pump Control</button>`;
      hero.querySelector('button').addEventListener('click',()=>{ location.hash = 'device'; });
      v1Host.append(hero);
      setPhase('settled');
    }
    updateClock();
    return true;
  }

  function finishLanding() {
    if (introduced) return setPhase('settled');
    introduced = true;
    setPhase('intro');
    timeout = setTimeout(()=>setPhase('settled'),2000);
  }

  function enter() {
    if (!mount(v1Canvas.querySelector('.prototype-home-page'))) return;
    clearTimeout(timeout);
    home.querySelector('.postpartum-scroll').scrollTop = 0;
    const control = hero.querySelector('button');
    requestAnimationFrame(()=>{ if (control.isConnected) control.focus({preventScroll:true}); });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finishLanding();
    setPhase('departing');
    timeout = setTimeout(()=>{
      setPhase('landing');
      timeout = setTimeout(finishLanding,500);
    },200);
  }

  function unmount() {
    if (!hero) return;
    clearTimeout(timeout);
    home.removeAttribute('data-air1-pumping');
    delete dock.dataset.homePumpPhase;
    dock.querySelector('.air1-home-pump-hint').setAttribute('aria-hidden','true');
    hero.remove();
    hero = home = dock = null;
  }

  function dismissIntro() {
    if (hero?.dataset.homePumpPhase !== 'intro') return;
    clearTimeout(timeout);
    setPhase('settled');
  }

  window.CozieAir1PumpingHome = {
    mount,updateClock,isHomeRoute,dismissIntro,
    goHome:()=>v1GoDemoHomeRoute('#v1/nudge'),
    resetIntro:()=>{ introduced = false; }
  };
  window.addEventListener('hashchange',event=>{
    if (!isHomeRoute() || !currentSession()) return unmount();
    if (new URL(event.oldURL).hash === '#device') enter();
    else mount(v1Canvas.querySelector('.prototype-home-page'));
  });
  window.addEventListener('cozie-air1-first-pump-view-change',()=>{
    if (!currentSession()) unmount();
  });
})();

(() => {
  const chapters = ['Take the pump off', 'Pour the milk'];
  const cards = [
    {copy:['Slide a finger under the flange edge.'], alt:'A hand slides a finger under the rim of the flange.'},
    {copy:['Lean forward and lift the pump away.'], alt:'An arrow shows the pump moving away from the body.'},
    {copy:['Keep the flange facing up.'], alt:'An upward arrow shows the flange facing the ceiling.'},
    {copy:['Take the cup off before pouring.'], note:'Milk inside can stop the motor.', alt:'The milk cup is separated from the pump motor.'},
    {copy:['Open the silicone spout seal.'], alt:'A hand lifts the silicone seal away from the spout.'},
    {copy:['Curved side\ndown. Pour slowly.', 'Curved side\nup can spill.'], alt:'Milk pours into a bottle with the curved side down. With the curved side up, milk drips outside the bottle.'}
  ];
  const slug = 'assets/air1-after-pump-';
  const backIcon = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="m11 3-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  let overlay, dialog, position, pumpingReport, swipe;
  const inerted = new Set();

  function open(report) {
    if (!mount()) return false;
    pumpingReport = report;
    showCard(0);
    dialog.focus({preventScroll:true});
    return true;
  }

  function openReport() {
    const report = pumpingReport;
    close();
    window.CozieAir1FirstPump.close({restoreRoute:false});
    window.Air2Report.openAir1(report);
  }

  function mount() {
    if (overlay) return true;
    const phone = document.querySelector('#air2-phone-shell');
    if (!phone || location.hash !== '#device') return false;
    overlay = document.createElement('div');
    overlay.className = 'air1-before-pump-overlay air1-after-pump-overlay';
    overlay.innerHTML = `<div class="air1-before-pump-scrim" aria-hidden="true"></div>
      <section role="dialog" aria-modal="true" tabindex="-1"></section>
      <span class="air1-before-pump-indicator" aria-hidden="true"></span>`;
    dialog = overlay.querySelector('section');
    for (const element of phone.children) {
      if (!element.inert && !element.matches('.cozie-status-bar')) {
        inerted.add(element);
        element.inert = true;
      }
    }
    phone.append(overlay);
    overlay.addEventListener('click',click);
    overlay.addEventListener('keydown',keys);
    dialog.addEventListener('pointerdown',startSwipe);
    dialog.addEventListener('pointerup',endSwipe);
    dialog.addEventListener('pointercancel',()=>{ swipe = null; });
    return true;
  }

  function close() {
    if (!overlay) return false;
    overlay.remove();
    for (const element of inerted) element.inert = false;
    inerted.clear();
    overlay = dialog = pumpingReport = swipe = null;
    return true;
  }

  function showCard(index, focusSelector) {
    position = index;
    const card = cards[index];
    const chapter = Math.floor(index/3);
    const current = index%3;
    const last = index === cards.length-1;
    dialog.className = 'air1-before-pump-sheet air1-after-pump-sheet';
    dialog.dataset.afterPumpCard = String(index+1);
    dialog.dataset.nodeId = `1980:${12930+index}`;
    dialog.setAttribute('aria-labelledby','air1-after-pump-title');
    dialog.innerHTML = `<div class="air1-before-pump-handle" aria-hidden="true"></div>
      <header class="air1-before-pump-header">
        ${index ? `<button class="air1-before-pump-round is-back" type="button" data-after-pump-action="back" aria-label="Previous card">${backIcon}</button>` : ''}
        <h2 id="air1-after-pump-title">After you pump</h2>
        <div class="air1-before-pump-chapters" aria-label="Tutorial chapters">
          ${chapters.map((title,i)=>`<button type="button" aria-label="${title}" data-after-pump-chapter="${i}" ${i === chapter ? 'aria-current="step"' : ''}
            class="${i <= chapter ? 'is-reached' : ''}"><span aria-hidden="true"></span></button>`).join('')}
        </div>
        <button class="air1-before-pump-round is-close" type="button" data-after-pump-action="dismiss" aria-label="Close After you pump">${closeIcon}</button>
      </header>
      <div class="air1-before-pump-hero">
        <span class="air1-after-pump-rabbit" style="--ap-rabbit:${index*20}%" aria-hidden="true"></span>
        <h3>${chapters[chapter]}</h3>
      </div>
      <figure class="air1-before-pump-card" aria-live="polite">
        <img class="air1-before-pump-art" src="${assetUrls[slug+'diagram-'+(index+1)+'.webp']}" alt="${card.alt}" width="700" height="462" draggable="false">
        <figcaption class="air1-before-pump-caption${card.copy.length>1 ? ' is-columns' : ''}">
          ${card.copy.map(copy=>`<p>${copy}</p>`).join('')}${card.note ? `<small>${card.note}</small>` : ''}
        </figcaption>
      </figure>
      <div class="air1-before-pump-dots" aria-label="Cards in ${chapters[chapter]}">
        ${Array.from({length:3},(_,i)=>`<button type="button" data-after-pump-card-index="${chapter*3+i}" aria-label="Card ${i+1} of 3" ${i===current ? 'aria-current="page"' : ''}><span aria-hidden="true"></span></button>`).join('')}
      </div>
      <button type="button" class="air1-welcome-primary air1-before-pump-next" data-after-pump-action="next">${last ? 'Done' : 'Next'}</button>`;
    if (focusSelector) (dialog.querySelector(focusSelector) || dialog).focus({preventScroll:true});
  }

  function click(event) {
    const control = event.target.closest('button');
    if (!control) return;
    const {afterPumpAction:action,afterPumpChapter:chapter,afterPumpCardIndex:card} = control.dataset;
    if (action === 'dismiss') return openReport();
    if (action === 'next') return position === cards.length-1 ? openReport() : showCard(position+1,'.air1-before-pump-next');
    if (action === 'back') return showCard(position-1,'[data-after-pump-action="back"]');
    if (chapter !== undefined) return showCard(Number(chapter)*3,`[data-after-pump-chapter="${chapter}"]`);
    if (card !== undefined) showCard(Number(card),`[data-after-pump-card-index="${card}"]`);
  }

  function keys(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      return openReport();
    }
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      changeCard(event.key === 'ArrowLeft' ? -1 : 1);
    }
    if (event.key !== 'Tab') return;
    const buttons = dialog.querySelectorAll('button');
    const first = buttons[0];
    const last = buttons[buttons.length-1];
    if (event.shiftKey && [first,dialog].includes(document.activeElement)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function changeCard(offset) {
    const next = position+offset;
    if (next>=0 && next<cards.length) showCard(next,'.air1-before-pump-next');
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0 || !event.target.closest('figure')) return;
    swipe = {id:event.pointerId,x:event.clientX,y:event.clientY};
    dialog.setPointerCapture(event.pointerId);
  }

  function endSwipe(event) {
    if (event.pointerId !== swipe?.id) return;
    const dx = event.clientX-swipe.x;
    const dy = event.clientY-swipe.y;
    swipe = null;
    if (Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.3) changeCard(dx<0 ? 1 : -1);
  }

  function openDemo() {
    close();
    if (!window.CozieAir1FirstPump?.open()) return false;
    const initial = {timer:0,mode:'stimulation',levelL:5,levelR:5,speed:2,milkL:0,milkR:0};
    const trace = window.Air2Report.createAir1Trace(initial);
    const expression = {...initial,timer:120,mode:'expression',milkL:.12,milkR:.10};
    trace.sample(expression);
    const final = {...expression,timer:962,milkL:1.45,milkR:1.25};
    trace.sample(final);
    return open(trace.snapshot(final));
  }

  window.CozieAir1AfterPump = {open,openDemo,close};
  window.addEventListener('hashchange',()=>{ if (location.hash !== '#device') close(); });
})();

})();
