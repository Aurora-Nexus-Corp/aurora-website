/*
 * Credential & Reader Compatibility - reference data (PROTOTYPE, DRAFT CONTENT)
 *
 * Technology-level data only. Deliberately contains no SKUs, part numbers, or pricing
 * so that nothing from the DSP Catalog is exposed on the public static site.
 *
 * Reader support statuses:
 *   yes     - Supported by this reader class as normally shipped.
 *   config  - Supported only when enabled, keyed, licensed, or on specific model variants.
 *   verify  - Varies by model/firmware and is not confirmed here; check the datasheet.
 *   no      - Not supported by this reader class.
 *
 * Every entry carries reviewStatus. Nothing should be marked "reviewed" until a
 * subject matter expert has checked it against manufacturer documentation.
 */
(function (root) {
  'use strict';

  // Card technologies a reader must speak to read a credential.
  var technologies = {
    prox_hid: { name: 'HID Prox (125 kHz)', band: '125 kHz', secure: false, risk: 'critical' },
    prox_em: { name: 'EM4100 family (125 kHz)', band: '125 kHz', secure: false, risk: 'critical' },
    prox_indala: { name: 'Indala (125 kHz)', band: '125 kHz', secure: false, risk: 'critical' },
    prox_awid: { name: 'AWID (125 kHz)', band: '125 kHz', secure: false, risk: 'critical' },
    iclass_legacy: { name: 'iCLASS legacy, standard keys', band: '13.56 MHz', secure: false, risk: 'high' },
    iclass_elite: { name: 'iCLASS legacy, Elite keys', band: '13.56 MHz', secure: false, risk: 'high', keyed: true },
    iclass_se: { name: 'iCLASS SE / SR (SIO)', band: '13.56 MHz', secure: true, risk: 'moderate', keyed: true },
    seos: { name: 'Seos', band: '13.56 MHz', secure: true, risk: 'low', keyed: true },
    mifare_classic: { name: 'MIFARE Classic', band: '13.56 MHz', secure: false, risk: 'high', keyed: true },
    desfire: { name: 'MIFARE DESFire EV1 / EV2 / EV3', band: '13.56 MHz', secure: true, risk: 'low', keyed: true },
    mobile_hid: { name: 'HID Mobile Access (BLE / NFC)', band: 'Mobile', secure: true, risk: 'low', keyed: true }
  };

  var riskLevels = {
    critical: { label: 'Critical', rank: 4, summary: 'Can be copied in seconds with inexpensive, widely sold tools. No cryptography protects the card data.' },
    high: { label: 'High', rank: 3, summary: 'Cryptography is publicly broken. Cloning requires more skill than prox, but tools and instructions are public.' },
    moderate: { label: 'Moderate', rank: 2, summary: 'Stronger protection, but the result depends heavily on how readers and cards are configured.' },
    low: { label: 'Low', rank: 1, summary: 'Modern cryptography with no practical public clone attack when correctly configured.' }
  };

  var credentials = [
    {
      id: 'hid-prox', name: 'HID Prox card or fob (125 kHz)', group: '125 kHz proximity',
      examples: 'ProxCard II, ISOProx II, ProxKey', techs: ['prox_hid'],
      notes: 'The card transmits a fixed ID in the clear every time it is energized. Anyone who gets within reading range can capture and replay it.',
      sources: ['prox'], reviewStatus: 'draft'
    },
    {
      id: 'em4100', name: 'EM4100 / EM4102 card or fob (125 kHz)', group: '125 kHz proximity',
      examples: 'Common in multifamily, gyms, and low-cost systems', techs: ['prox_em'],
      notes: 'Read-only fixed ID with no authentication. Writable clone tags are sold openly.',
      sources: ['prox'], reviewStatus: 'draft'
    },
    {
      id: 'indala', name: 'Indala card or fob (125 kHz)', group: '125 kHz proximity',
      examples: 'Legacy Motorola / HID Indala', techs: ['prox_indala'],
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.',
      sources: ['prox'], reviewStatus: 'draft'
    },
    {
      id: 'awid', name: 'AWID card or fob (125 kHz)', group: '125 kHz proximity',
      examples: 'Legacy AWID proximity', techs: ['prox_awid'],
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.',
      sources: ['prox'], reviewStatus: 'draft'
    },
    {
      id: 'iclass-legacy', name: 'iCLASS legacy (standard keys)', group: '13.56 MHz smart card',
      examples: 'Original iCLASS cards and fobs, pre-SE', techs: ['iclass_legacy'],
      notes: 'The standard iCLASS master authentication key was publicly extracted in 2010, so standard-key cards can be read and copied with public tools.',
      sources: ['iclass2010', 'iclass2012'], reviewStatus: 'draft'
    },
    {
      id: 'iclass-elite', name: 'iCLASS legacy (Elite / custom keys)', group: '13.56 MHz smart card',
      examples: 'iCLASS cards programmed with site-specific Elite keys', techs: ['iclass_elite'],
      notes: 'Elite keys raise the bar over standard keys, but published research showed practical attacks against iCLASS Elite as well.',
      sources: ['iclass2012'], reviewStatus: 'draft'
    },
    {
      id: 'iclass-se', name: 'iCLASS SE or SR (Secure Identity Object)', group: '13.56 MHz smart card',
      examples: 'iCLASS SE, iCLASS SR', techs: ['iclass_se'],
      notes: 'SIO adds a signed, encrypted data layer on top of the iCLASS chip. The overall risk depends on reader configuration, especially whether readers still accept legacy iCLASS data. Needs expert review before publishing a firmer rating.',
      sources: ['iclass2012'], reviewStatus: 'needs-sme'
    },
    {
      id: 'mifare-classic', name: 'MIFARE Classic 1K / 4K', group: '13.56 MHz smart card',
      examples: 'Common in campus, transit, and multi-vendor systems', techs: ['mifare_classic'],
      notes: 'The Crypto-1 cipher was publicly broken in 2008. Card keys can be recovered with public tools, especially when default keys are in use.',
      sources: ['mifare2008'], reviewStatus: 'draft'
    },
    {
      id: 'desfire', name: 'MIFARE DESFire EV1 / EV2 / EV3', group: '13.56 MHz smart card',
      examples: 'DESFire with a secure application and site keys', techs: ['desfire'],
      notes: 'AES-based and strong when the system reads a secured application with site keys. If the system reads only the card serial number (CSN / UID), it can be imitated much like prox. The original pre-EV1 DESFire (MF3ICD40) was broken in 2011 and should be treated as high risk.',
      sources: ['desfire2011'], reviewStatus: 'draft'
    },
    {
      id: 'seos', name: 'Seos card or fob', group: '13.56 MHz smart card',
      examples: 'HID Seos', techs: ['seos'],
      notes: 'Current-generation HID credential with modern cryptography. Strongest when readers are not also accepting legacy technologies.',
      sources: [], reviewStatus: 'draft'
    },
    {
      id: 'hid-mobile', name: 'HID Mobile Access (phone)', group: 'Mobile',
      examples: 'Mobile ID on iOS / Android via BLE or NFC', techs: ['mobile_hid'],
      notes: 'Requires mobile-capable readers and a mobile credential license. Other mobile ecosystems are not interchangeable with HID Mobile Access.',
      sources: [], reviewStatus: 'needs-sme'
    },
    {
      id: 'combo-prox-iclass', name: 'Dual-technology: HID Prox + iCLASS legacy', group: 'Dual-technology (migration) cards',
      examples: 'One card carrying both a 125 kHz and an iCLASS chip', techs: ['prox_hid', 'iclass_legacy'],
      notes: 'Useful for migrations. The card is only as secure as the weakest technology any reader at the site still accepts.',
      sources: ['prox', 'iclass2010'], reviewStatus: 'draft'
    },
    {
      id: 'combo-prox-seos', name: 'Dual-technology: HID Prox + Seos', group: 'Dual-technology (migration) cards',
      examples: 'One card carrying both a 125 kHz and a Seos chip', techs: ['prox_hid', 'seos'],
      notes: 'Common bridge card for prox-to-Seos migrations. Once all readers read Seos, prox reading should be disabled or the clone risk remains.',
      sources: ['prox'], reviewStatus: 'draft'
    },
    {
      id: 'combo-prox-desfire', name: 'Dual-technology: HID Prox + DESFire', group: 'Dual-technology (migration) cards',
      examples: 'One card carrying both a 125 kHz and a DESFire chip', techs: ['prox_hid', 'desfire'],
      notes: 'Bridge card for prox-to-DESFire migrations. Disable prox reading once the migration is complete.',
      sources: ['prox', 'desfire2011'], reviewStatus: 'draft'
    }
  ];

  // Reader classes. Statuses are per technology; anything omitted is treated as "no".
  var readers = [
    {
      id: 'hid-prox-reader', name: 'HID 125 kHz proximity reader', group: 'Proximity readers',
      examples: 'ProxPoint Plus, ProxPro, MaxiProx', osdp: 'verify',
      support: {
        prox_hid: { s: 'yes' },
        prox_awid: { s: 'verify', n: 'Some HID proximity models read other 125 kHz formats. Check the datasheet.' },
        prox_em: { s: 'verify', n: 'Most HID proximity readers are built for HID Prox formats only. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'Indala usually needs an Indala-specific reader. Check the datasheet.' }
      },
      reviewStatus: 'draft'
    },
    {
      id: 'other-prox-reader', name: 'Other-brand 125 kHz proximity reader', group: 'Proximity readers',
      examples: 'EM, Indala, or AWID readers from other manufacturers', osdp: 'verify',
      support: {
        prox_hid: { s: 'verify', n: '125 kHz readers usually read one format family. Check which formats this model reads.' },
        prox_em: { s: 'verify', n: '125 kHz readers usually read one format family. Check which formats this model reads.' },
        prox_indala: { s: 'verify', n: '125 kHz readers usually read one format family. Check which formats this model reads.' },
        prox_awid: { s: 'verify', n: '125 kHz readers usually read one format family. Check which formats this model reads.' }
      },
      reviewStatus: 'draft'
    },
    {
      id: 'iclass-legacy-reader', name: 'iCLASS legacy reader (pre-SE)', group: 'HID smart card readers',
      examples: 'Original iCLASS R-series', osdp: 'verify',
      support: {
        iclass_legacy: { s: 'yes' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR cards may still work if their legacy application is programmed.' },
        mifare_classic: { s: 'verify', n: 'Some legacy iCLASS readers read only the MIFARE serial number (CSN), which is not secure.' },
        desfire: { s: 'verify', n: 'Some legacy iCLASS readers read only the DESFire serial number (CSN), which is not secure.' }
      },
      reviewStatus: 'draft'
    },
    {
      id: 'multiclass-legacy-reader', name: 'multiCLASS legacy reader (iCLASS + 125 kHz, pre-SE)', group: 'HID smart card readers',
      examples: 'Original multiCLASS RP-series', osdp: 'verify',
      support: {
        prox_hid: { s: 'yes' },
        prox_awid: { s: 'verify', n: 'Some models read other 125 kHz formats. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'Some models read other 125 kHz formats. Check the datasheet.' },
        prox_em: { s: 'verify', n: 'Some models read other 125 kHz formats. Check the datasheet.' },
        iclass_legacy: { s: 'yes' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR cards may still work if their legacy application is programmed.' },
        mifare_classic: { s: 'verify', n: 'Some legacy readers read only the MIFARE serial number (CSN), which is not secure.' },
        desfire: { s: 'verify', n: 'Some legacy readers read only the DESFire serial number (CSN), which is not secure.' }
      },
      reviewStatus: 'draft'
    },
    {
      id: 'iclass-se-reader', name: 'iCLASS SE / multiCLASS SE reader', group: 'HID smart card readers',
      examples: 'iCLASS SE R-series and multiCLASS SE RP-series', osdp: 'config',
      support: {
        prox_hid: { s: 'config', n: 'Only multiCLASS SE (RP) variants read 125 kHz.' },
        prox_awid: { s: 'verify', n: 'multiCLASS SE variants only, and format support varies. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'multiCLASS SE variants only, and format support varies. Check the datasheet.' },
        prox_em: { s: 'verify', n: 'multiCLASS SE variants only, and format support varies. Check the datasheet.' },
        iclass_legacy: { s: 'yes', n: 'Can be disabled. Leaving it enabled keeps an easily cloned path open.' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'yes' },
        seos: { s: 'config', n: 'Supported on many SE models and firmware levels. Confirm for the specific model and firmware.' },
        mifare_classic: { s: 'config', n: 'Confirm whether the reader reads SIO data or only the serial number (CSN).' },
        desfire: { s: 'config', n: 'Confirm whether the reader reads SIO / a secured application or only the serial number (CSN).' },
        mobile_hid: { s: 'config', n: 'Requires a mobile-enabled model or upgrade, plus mobile licensing.' }
      },
      reviewStatus: 'needs-sme'
    },
    {
      id: 'signo-reader', name: 'HID Signo reader', group: 'HID smart card readers',
      examples: 'Signo 20 / 40 series', osdp: 'yes',
      support: {
        prox_hid: { s: 'config', n: 'Only on 125 kHz-capable variants, and the technology must be enabled.' },
        prox_awid: { s: 'verify', n: '125 kHz-capable variants only. Check format support on the datasheet.' },
        prox_indala: { s: 'verify', n: '125 kHz-capable variants only. Check format support on the datasheet.' },
        prox_em: { s: 'verify', n: '125 kHz-capable variants only. Check format support on the datasheet.' },
        iclass_legacy: { s: 'config', n: 'Can be enabled for migrations. Recommended disabled once legacy cards are retired.' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'yes' },
        seos: { s: 'yes' },
        mifare_classic: { s: 'config', n: 'Must be enabled. Confirm whether it reads SIO data or only the serial number (CSN).' },
        desfire: { s: 'config', n: 'Must be enabled and configured for the site application and keys.' },
        mobile_hid: { s: 'yes', n: 'Requires mobile credential licensing.' }
      },
      reviewStatus: 'needs-sme'
    },
    {
      id: 'open-smart-reader', name: 'Other-brand 13.56 MHz smart reader (MIFARE / DESFire)', group: 'Other smart card readers',
      examples: 'Non-HID readers built on open MIFARE and DESFire standards', osdp: 'verify',
      support: {
        prox_hid: { s: 'verify', n: 'Some multi-technology models include 125 kHz. Check the datasheet.' },
        prox_em: { s: 'verify', n: 'Some multi-technology models include 125 kHz. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'Some multi-technology models include 125 kHz. Check the datasheet.' },
        prox_awid: { s: 'verify', n: 'Some multi-technology models include 125 kHz. Check the datasheet.' },
        mifare_classic: { s: 'yes' },
        desfire: { s: 'config', n: 'Must be configured with the site application and keys. Out of the box many read only the serial number (CSN).' },
        iclass_legacy: { s: 'verify', n: 'iCLASS is HID proprietary. Most third-party readers cannot read it unless licensed.' },
        iclass_elite: { s: 'verify', n: 'iCLASS is HID proprietary. Most third-party readers cannot read it unless licensed.' },
        iclass_se: { s: 'verify', n: 'SIO is HID proprietary. Most third-party readers cannot read it unless licensed.' },
        seos: { s: 'verify', n: 'Seos is HID proprietary. Most third-party readers cannot read it unless licensed.' }
      },
      reviewStatus: 'draft'
    }
  ];

  // Dual-technology bridge cards that exist for credentials-first migrations.
  // key: the legacy technology; value: target technologies it can be paired with on one card.
  var bridgeCards = {
    prox_hid: ['iclass_legacy', 'iclass_se', 'seos', 'desfire']
  };

  var sources = {
    prox: {
      label: '125 kHz proximity cloning',
      detail: 'Widely demonstrated since at least 2007 with the open-source Proxmark platform and later low-cost handheld cloners. The card has no cryptographic protection.'
    },
    mifare2008: {
      label: 'Garcia, de Koning Gans, Muijrers, van Rossum, Verdult, Wichers Schreur, Jacobs. "Dismantling MIFARE Classic." ESORICS 2008.',
      detail: 'Reverse engineering and practical attacks on the Crypto-1 cipher.'
    },
    iclass2010: {
      label: 'Meriac, Plötz. "Heart of Darkness: exploring the uncharted backwaters of HID iCLASS security." 27th Chaos Communication Congress, 2010.',
      detail: 'Extraction of the iCLASS standard master authentication key.'
    },
    iclass2012: {
      label: 'Garcia, de Koning Gans, Verdult, Meriac. "Dismantling iClass and iClass Elite." ESORICS 2012.',
      detail: 'Practical attacks on iCLASS standard and Elite security.'
    },
    desfire2011: {
      label: 'Oswald, Paar. "Breaking Mifare DESFire MF3ICD40: Power Analysis and Templates in the Real World." CHES 2011.',
      detail: 'Side-channel key recovery on the original (pre-EV1) DESFire.'
    }
  };

  var data = {
    version: '0.1.0-prototype',
    technologies: technologies,
    riskLevels: riskLevels,
    credentials: credentials,
    readers: readers,
    bridgeCards: bridgeCards,
    sources: sources
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  } else {
    root.CredentialData = data;
  }
})(typeof window !== 'undefined' ? window : this);
