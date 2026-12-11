/*
 * Credential & Reader Compatibility - reference data
 *
 * Technology-level data only. Contains no Aurora Nexus Catalog SKUs or pricing.
 *
 * Reader support statuses:
 *   yes     - Supported by this reader family as normally shipped.
 *   config  - Supported only when enabled, keyed, licensed, or on specific model variants.
 *   csn     - Reads only the card serial number (CSN / UID), not the secured card data.
 *   verify  - Not confirmed by a source we have reviewed; check the datasheet.
 *   no      - Not supported (stated by the manufacturer, or the reader lacks the radio).
 *
 * Unlisted technologies resolve by rule (see credential-compat.js):
 *   - The reader has no radio for the technology's band -> no.
 *   - The technology belongs to one vendor's ecosystem and the reader is from a
 *     different named vendor -> no.
 *   - Otherwise -> verify.
 *
 * Data provenance (internal, never rendered): entries were compiled from search
 * summaries of the cited manufacturer documents. Each must be checked against the
 * primary PDF before being treated as reviewed.
 */
(function (root) {
  'use strict';

  // band: '125' (125 kHz), 'hf' (13.56 MHz / NFC), 'ble' (Bluetooth).
  // ecosystem: set when only that vendor's readers (or licensed partners) can read it.
  var technologies = {
    prox_hid: { name: 'HID Prox (125 kHz)', band: '125', risk: 'critical' },
    prox_em: { name: 'EM4100 family (125 kHz)', band: '125', risk: 'critical' },
    prox_indala: { name: 'Indala (125 kHz)', band: '125', risk: 'critical' },
    prox_awid: { name: 'AWID (125 kHz)', band: '125', risk: 'critical' },
    prox_casi: { name: 'GE / CASI ProxLite (125 kHz)', band: '125', risk: 'critical' },
    prox_pyramid: { name: 'Farpointe Pyramid (125 kHz)', band: '125', risk: 'critical' },
    paxton_token: { name: 'Paxton token', band: '125', risk: 'high', ecosystem: 'paxton' },

    iclass_legacy: { name: 'iCLASS legacy, standard keys', band: 'hf', risk: 'high' },
    iclass_elite: { name: 'iCLASS legacy, Elite keys', band: 'hf', risk: 'high', keyed: true },
    iclass_se: { name: 'iCLASS SE / SR (SIO)', band: 'hf', risk: 'moderate', keyed: true },
    seos: { name: 'Seos', band: 'hf', risk: 'low', keyed: true },
    mifare_classic: { name: 'MIFARE Classic', band: 'hf', risk: 'high', keyed: true, sectorRead: true },
    mifare_plus: { name: 'MIFARE Plus (Security Level 3)', band: 'hf', risk: 'low', keyed: true, sectorRead: true },
    desfire: { name: 'MIFARE DESFire EV1 / EV2 / EV3', band: 'hf', risk: 'low', keyed: true, sectorRead: true },
    leaf_universal: { name: 'LEAF Universal', band: 'hf', risk: 'low' },
    leaf_enterprise: { name: 'LEAF Enterprise (custom keys)', band: 'hf', risk: 'low', keyed: true },
    leaf_verified: { name: 'LEAF Verified (public key)', band: 'hf', risk: 'low' },
    pkoc_nfc: { name: 'PKOC over NFC', band: 'hf', risk: 'low' },
    pkoc_ble: { name: 'PKOC over Bluetooth', band: 'ble', risk: 'low' },
    aliro: { name: 'Aliro', band: 'hf', risk: 'low' },

    verkada_card: { name: 'Verkada DESFire EV3 card', band: 'hf', risk: 'low', ecosystem: 'verkada' },
    alta_card: { name: 'Avigilon Alta / Openpath DESFire card', band: 'hf', risk: 'low', ecosystem: 'alta' },
    brivo_card: { name: 'Brivo Unified Credential', band: 'hf', risk: 'low', ecosystem: 'brivo' },
    schlage_card: { name: 'Schlage-programmed MIFARE / DESFire', band: 'hf', risk: 'low', ecosystem: 'schlage' },

    mobile_hid: { name: 'HID Mobile Access', band: 'ble', risk: 'low', ecosystem: 'hid' },
    mobile_wavelynx: { name: 'Wavelynx mobile credential', band: 'ble', risk: 'low', ecosystem: 'wavelynx' },
    mobile_stid: { name: 'STid Mobile ID', band: 'ble', risk: 'low', ecosystem: 'stid' },
    mobile_conekt: { name: 'Farpointe Conekt mobile', band: 'ble', risk: 'low', ecosystem: 'farpointe' },
    mobile_schlage: { name: 'Schlage Mobile Access', band: 'ble', risk: 'low', ecosystem: 'schlage' },
    mobile_verkada: { name: 'Verkada Pass', band: 'ble', risk: 'low', ecosystem: 'verkada' },
    mobile_alta: { name: 'Avigilon Alta Open app', band: 'ble', risk: 'low', ecosystem: 'alta' },
    mobile_brivo: { name: 'Brivo Mobile Pass / Mobile Key', band: 'ble', risk: 'low', ecosystem: 'brivo' },
    mobile_bluediamond: { name: 'LenelS2 BlueDiamond mobile', band: 'ble', risk: 'low', ecosystem: 'lenels2' },
    mobile_paxton: { name: 'Paxton Key', band: 'ble', risk: 'low', ecosystem: 'paxton' },

    wallet_hid: { name: 'Wallet badge on HID Seos', band: 'hf', risk: 'low', ecosystem: 'hid' },
    wallet_wavelynx: { name: 'Wallet badge on Wavelynx', band: 'hf', risk: 'low', ecosystem: 'wavelynx' },
    wallet_schlage: { name: 'Wallet badge on Schlage', band: 'hf', risk: 'low', ecosystem: 'schlage' },
    wallet_brivo: { name: 'Wallet badge on Brivo', band: 'hf', risk: 'low', ecosystem: 'brivo' },
    wallet_verkada: { name: 'Wallet badge on Verkada', band: 'hf', risk: 'low', ecosystem: 'verkada' },
    wallet_alta: { name: 'Wallet badge on Avigilon Alta', band: 'hf', risk: 'low', ecosystem: 'alta' },
    wallet_lenels2: { name: 'Wallet badge on LenelS2 OnGuard', band: 'hf', risk: 'low', ecosystem: 'lenels2' }
  };

  var riskLevels = {
    critical: { label: 'Critical', rank: 4, summary: 'Can be copied in seconds with inexpensive, widely sold tools. No cryptography protects the card data.' },
    high: { label: 'High', rank: 3, summary: 'The data the reader relies on can be copied with public tools and moderate skill.' },
    moderate: { label: 'Moderate', rank: 2, summary: 'Stronger protection, but the result depends heavily on how readers and cards are configured.' },
    low: { label: 'Low', rank: 1, summary: 'Modern cryptography with no practical public clone attack when correctly configured.' }
  };

  var credentials = [
    // 125 kHz
    { id: 'hid-prox', name: 'HID Prox card or fob', group: '125 kHz proximity', techs: ['prox_hid'],
      notes: 'The card transmits a fixed ID in the clear every time it is energized. Anyone who gets within reading range can capture and replay it.' },
    { id: 'em4100', name: 'EM4100 / EM4102 card or fob', group: '125 kHz proximity', techs: ['prox_em'],
      notes: 'Read-only fixed ID with no authentication. Writable clone tags are sold openly.' },
    { id: 'indala', name: 'Indala card or fob', group: '125 kHz proximity', techs: ['prox_indala'],
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.' },
    { id: 'awid', name: 'AWID card or fob', group: '125 kHz proximity', techs: ['prox_awid'],
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.' },
    { id: 'casi', name: 'GE / CASI ProxLite card', group: '125 kHz proximity', techs: ['prox_casi'],
      notes: 'Legacy GE / CASI-Rusco proximity. Fixed ID with no authentication.' },
    { id: 'pyramid', name: 'Farpointe Pyramid card (PSC-1)', group: '125 kHz proximity', techs: ['prox_pyramid'],
      notes: 'Pyramid-format proximity card. A standard PSC-1 reads on Pyramid readers; HID-compatible versions (PSC-1-H) are sold separately.' },
    { id: 'pyramid-h', name: 'Farpointe Pyramid HID-compatible card (PSC-1-H)', group: '125 kHz proximity', techs: ['prox_hid'],
      notes: 'Pyramid card encoded in HID Proximity protocols and listed as compatible with HID proximity readers. Facility code and format must still match.' },
    { id: 'paxton-token', name: 'Paxton token or card', group: '125 kHz proximity', techs: ['paxton_token'],
      notes: 'Paxton proprietary token for Net2 and Paxton10 systems.' },

    // HID smart cards
    { id: 'iclass-legacy', name: 'iCLASS legacy (standard keys)', group: 'HID smart cards', techs: ['iclass_legacy'],
      notes: 'The standard iCLASS master authentication key was publicly extracted in 2010, so standard-key cards can be read and copied with public tools.' },
    { id: 'iclass-elite', name: 'iCLASS legacy (Elite / custom keys)', group: 'HID smart cards', techs: ['iclass_elite'],
      notes: 'Elite keys raise the bar over standard keys, but published research showed practical attacks against iCLASS Elite as well.' },
    { id: 'iclass-se', name: 'iCLASS SE or SR (Secure Identity Object)', group: 'HID smart cards', techs: ['iclass_se'],
      notes: 'SIO adds a signed, encrypted data layer on top of the iCLASS chip. The overall risk depends on reader configuration, especially whether readers still accept legacy iCLASS data.' },
    { id: 'seos', name: 'Seos card or fob', group: 'HID smart cards', techs: ['seos'],
      notes: 'Current-generation HID credential with modern cryptography. Strongest when readers are not also accepting legacy technologies.' },

    // MIFARE / DESFire
    { id: 'mifare-classic', name: 'MIFARE Classic 1K / 4K', group: 'MIFARE and DESFire', techs: ['mifare_classic'],
      notes: 'The Crypto-1 cipher was publicly broken in 2008. Card keys can be recovered with public tools, especially when default keys are in use.' },
    { id: 'mifare-plus', name: 'MIFARE Plus (Security Level 3)', group: 'MIFARE and DESFire', techs: ['mifare_plus'],
      notes: 'AES-based when run in Security Level 3. MIFARE Plus cards left in Security Level 1 behave like MIFARE Classic and carry the same risk.' },
    { id: 'desfire', name: 'MIFARE DESFire EV1 / EV2 / EV3 (site keys)', group: 'MIFARE and DESFire', techs: ['desfire'],
      notes: 'AES-based and strong when the system reads a secured application with site keys. If the system reads only the card serial number, it can be imitated. The original pre-EV1 DESFire (MF3ICD40) was broken in 2011 and should be treated as high risk.' },

    // LEAF
    { id: 'leaf-universal', name: 'LEAF Universal card', group: 'LEAF', techs: ['leaf_universal'],
      notes: 'Open LEAF credential on MIFARE DESFire EV3 with AES. Uses a shared key set so participating LEAF readers can read it without site keys.' },
    { id: 'leaf-enterprise', name: 'LEAF Enterprise card (custom keys)', group: 'LEAF', techs: ['leaf_enterprise'],
      notes: 'LEAF on MIFARE DESFire EV3 with keys exclusive to one organization. The organization chooses which reader makers receive its keys.' },
    { id: 'leaf-verified', name: 'LEAF Verified card (public key)', group: 'LEAF', techs: ['leaf_verified'],
      notes: 'LEAF credential on MIFARE DUOX using P-256 public key cryptography. Newer than Universal and Enterprise, with narrower reader support today.' },

    // Open standards
    { id: 'pkoc-card', name: 'PKOC card', group: 'Open standards', techs: ['pkoc_nfc'],
      notes: 'PSIA open standard. The card holds a P-256 private key in a secure element and proves possession by signing a reader challenge, so there is no shared secret to steal. Royalty-free.' },
    { id: 'pkoc-mobile', name: 'PKOC mobile credential', group: 'Open standards', techs: ['pkoc_ble', 'pkoc_nfc'],
      notes: 'PKOC on a phone, usually over Bluetooth. Same public key model as PKOC cards.' },
    { id: 'aliro', name: 'Aliro (phone or wallet)', group: 'Open standards', techs: ['aliro'],
      notes: 'Connectivity Standards Alliance standard released February 26, 2026, backed by Apple, Google, and Samsung. Uses public key cryptography over NFC, Bluetooth, or Bluetooth plus UWB. Certified products were still emerging in late 2026.' },

    // Wallet badges
    { id: 'wallet-hid', name: 'Apple / Google Wallet badge (HID Seos)', group: 'Wallet employee badges', techs: ['wallet_hid'],
      notes: 'Employee badge in Apple Wallet or Google Wallet, issued through an access control platform that uses HID Seos.' },
    { id: 'wallet-wavelynx', name: 'Apple / Google Wallet badge (Wavelynx)', group: 'Wallet employee badges', techs: ['wallet_wavelynx'],
      notes: 'Employee badge in Apple, Google, or Samsung Wallet, issued through a platform using Wavelynx.' },
    { id: 'wallet-schlage', name: 'Apple / Google Wallet badge (Schlage)', group: 'Wallet employee badges', techs: ['wallet_schlage'],
      notes: 'Allegion describes this as an NFC credential emulating MIFARE DESFire with AES-128.' },
    { id: 'wallet-brivo', name: 'Apple / Google Wallet badge (Brivo)', group: 'Wallet employee badges', techs: ['wallet_brivo'],
      notes: 'Brivo Wallet Key. Google Wallet requires Android 8 or later.' },
    { id: 'wallet-verkada', name: 'Apple Wallet badge (Verkada)', group: 'Wallet employee badges', techs: ['wallet_verkada'],
      notes: 'Verkada Apple Wallet badge, supported on specific Verkada reader models.' },
    { id: 'wallet-alta', name: 'Apple Wallet badge (Avigilon Alta)', group: 'Wallet employee badges', techs: ['wallet_alta'],
      notes: 'Avigilon Alta Apple Wallet badge, supported on specific Alta reader models.' },
    { id: 'wallet-lenels2', name: 'Apple Wallet badge (LenelS2 OnGuard)', group: 'Wallet employee badges', techs: ['wallet_lenels2'],
      notes: 'Requires OnGuard 8.2 or later with the cloud connector and BlueDiamond readers on supported firmware.' },

    // Vendor mobile apps
    { id: 'mobile-hid', name: 'HID Mobile Access', group: 'Vendor mobile apps', techs: ['mobile_hid'],
      notes: 'HID phone credential over Bluetooth and NFC. Requires mobile-capable HID readers and licensing.' },
    { id: 'mobile-wavelynx', name: 'Wavelynx mobile credential', group: 'Vendor mobile apps', techs: ['mobile_wavelynx'], notes: 'Wavelynx phone credential. Works on Wavelynx readers configured for it.' },
    { id: 'mobile-stid', name: 'STid Mobile ID', group: 'Vendor mobile apps', techs: ['mobile_stid'], notes: 'STid phone credential over Bluetooth and NFC, with hands-free range options.' },
    { id: 'mobile-conekt', name: 'Farpointe Conekt mobile', group: 'Vendor mobile apps', techs: ['mobile_conekt'], notes: 'Farpointe phone credential over Bluetooth for Conekt readers.' },
    { id: 'mobile-schlage', name: 'Schlage Mobile Access', group: 'Vendor mobile apps', techs: ['mobile_schlage'], notes: 'Schlage phone credential for mobile-enabled Schlage readers and locks.' },
    { id: 'mobile-verkada', name: 'Verkada Pass', group: 'Vendor mobile apps', techs: ['mobile_verkada'], notes: 'Verkada phone credential over Bluetooth for Verkada readers.' },
    { id: 'mobile-alta', name: 'Avigilon Alta Open app', group: 'Vendor mobile apps', techs: ['mobile_alta'], notes: 'Avigilon Alta (formerly Openpath) phone credential.' },
    { id: 'mobile-brivo', name: 'Brivo Mobile Pass / Mobile Key', group: 'Vendor mobile apps', techs: ['mobile_brivo'], notes: 'Brivo phone credential for Brivo readers.' },
    { id: 'mobile-bluediamond', name: 'LenelS2 BlueDiamond mobile', group: 'Vendor mobile apps', techs: ['mobile_bluediamond'], notes: 'LenelS2 phone credential over Bluetooth for BlueDiamond readers.' },
    { id: 'mobile-paxton', name: 'Paxton Key', group: 'Vendor mobile apps', techs: ['mobile_paxton'], notes: 'Paxton phone credential for Paxton10 and Net2 systems.' },

    // Vendor platform cards
    { id: 'verkada-card', name: 'Verkada DESFire EV3 card', group: 'Vendor platform cards', techs: ['verkada_card'], notes: 'Verkada-issued DESFire EV3 card. Read securely only by supported Verkada readers.' },
    { id: 'alta-card', name: 'Avigilon Alta / Openpath DESFire card', group: 'Vendor platform cards', techs: ['alta_card'], notes: 'Alta-issued DESFire card. Third-party DESFire cards are read by serial number only on Alta readers.' },
    { id: 'brivo-card', name: 'Brivo Unified Credential', group: 'Vendor platform cards', techs: ['brivo_card'], notes: 'Brivo DESFire EV3 card using the LEAF file structure.' },
    { id: 'schlage-card', name: 'Schlage MIFARE / DESFire credential', group: 'Vendor platform cards', techs: ['schlage_card'], notes: 'Schlage-programmed MIFARE Classic, MIFARE Plus, or DESFire. Read securely by Schlage readers and locks; other brands typically read these by serial number only.' },

    // Dual-technology
    { id: 'combo-prox-iclass', name: 'Dual-technology: HID Prox + iCLASS legacy', group: 'Dual-technology (migration) cards', techs: ['prox_hid', 'iclass_legacy'],
      notes: 'Useful for migrations. The card is only as secure as the weakest technology any reader at the site still accepts.' },
    { id: 'combo-prox-seos', name: 'Dual-technology: HID Prox + Seos', group: 'Dual-technology (migration) cards', techs: ['prox_hid', 'seos'],
      notes: 'Common bridge card for prox-to-Seos migrations. Once all readers read Seos, prox reading should be disabled or the clone risk remains.' },
    { id: 'combo-prox-desfire', name: 'Dual-technology: HID Prox + DESFire', group: 'Dual-technology (migration) cards', techs: ['prox_hid', 'desfire'],
      notes: 'Bridge card for prox-to-DESFire migrations. Disable prox reading once the migration is complete.' }
  ];

  // bands: radios present. ecosystem: vendor key. platform: set when the reader
  // only works with that vendor's own controllers.
  var readers = [
    // HID
    { id: 'hid-prox-reader', name: 'HID 125 kHz proximity reader', group: 'HID', examples: 'ProxPoint Plus, ProxPro, MaxiProx',
      bands: ['125'], ecosystem: 'hid', osdp: 'verify', sources: [],
      support: {
        prox_hid: { s: 'yes' },
        prox_awid: { s: 'verify', n: 'Some HID proximity models read other 125 kHz formats. Check the datasheet.' },
        prox_em: { s: 'verify', n: 'Most HID proximity readers are built for HID Prox formats only. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'Indala usually needs an Indala-specific reader. Check the datasheet.' }
      } },
    { id: 'iclass-legacy-reader', name: 'HID iCLASS legacy reader (pre-SE)', group: 'HID', examples: 'Original iCLASS R-series',
      bands: ['hf'], ecosystem: 'hid', osdp: 'verify', sources: [],
      support: {
        iclass_legacy: { s: 'yes' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR cards may still work if their legacy application is programmed.' },
        seos: { s: 'no' },
        mifare_classic: { s: 'verify', n: 'Some legacy iCLASS readers read only the MIFARE serial number.' },
        desfire: { s: 'verify', n: 'Some legacy iCLASS readers read only the DESFire serial number.' }
      } },
    { id: 'multiclass-legacy-reader', name: 'HID multiCLASS legacy reader (iCLASS + 125 kHz)', group: 'HID', examples: 'Original multiCLASS RP-series',
      bands: ['125', 'hf'], ecosystem: 'hid', osdp: 'verify', sources: [],
      support: {
        prox_hid: { s: 'yes' },
        iclass_legacy: { s: 'yes' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR cards may still work if their legacy application is programmed.' },
        seos: { s: 'no' },
        mifare_classic: { s: 'verify', n: 'Some legacy readers read only the MIFARE serial number.' },
        desfire: { s: 'verify', n: 'Some legacy readers read only the DESFire serial number.' }
      } },
    { id: 'iclass-se-reader', name: 'HID iCLASS SE / multiCLASS SE reader', group: 'HID', examples: 'iCLASS SE R10 / R40, multiCLASS SE RP10 / RP40',
      bands: ['125', 'hf', 'ble'], ecosystem: 'hid', osdp: 'config', sources: ['hid', 'hid2024'],
      support: {
        prox_hid: { s: 'config', n: 'Only multiCLASS SE (RP) variants read 125 kHz.' },
        prox_em: { s: 'config', n: 'multiCLASS SE (RP) variants only.' },
        prox_indala: { s: 'config', n: 'multiCLASS SE (RP) variants only.' },
        iclass_legacy: { s: 'yes', n: 'HID recommends disabling technologies the site does not use. Leaving legacy iCLASS enabled keeps an easily cloned path open.' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'yes' },
        seos: { s: 'yes', n: 'Confirm firmware level for the specific model.' },
        mifare_classic: { s: 'config', n: 'Confirm whether the reader reads SIO data or only the serial number.' },
        desfire: { s: 'config', n: 'EV1 listed. Confirm whether it reads SIO / a secured application or only the serial number.' },
        mobile_hid: { s: 'config', n: 'Mobile-ready models only, plus mobile licensing.' },
        wallet_hid: { s: 'config', n: 'Mobile-ready ("Wallet ready") models only, using existing Seos keys.' }
      } },
    { id: 'signo-reader', name: 'HID Signo reader', group: 'HID', examples: 'Signo 20 / 40 series',
      bands: ['125', 'hf', 'ble'], ecosystem: 'hid', osdp: 'yes', sources: ['hid', 'hid2024'],
      support: {
        prox_hid: { s: 'config', n: 'Only on 125 kHz-capable variants (not Signo 30 Decor or 25B biometric).' },
        prox_em: { s: 'config', n: 'Only on 125 kHz-capable variants.' },
        prox_indala: { s: 'config', n: 'Only on 125 kHz-capable variants.' },
        iclass_legacy: { s: 'config', n: 'Can be enabled for migrations. HID recommends disabling technologies the site does not use.' },
        iclass_elite: { s: 'config', n: 'Reader must be keyed with the same Elite keys as the cards.' },
        iclass_se: { s: 'yes' },
        seos: { s: 'yes' },
        mifare_classic: { s: 'config', n: 'Must be enabled. Confirm whether it reads secured data or only the serial number.' },
        desfire: { s: 'config', n: 'Must be configured for the site application and keys. EV3 requires firmware 10.0.2.4 or later.' },
        mobile_hid: { s: 'yes', n: 'Requires mobile credential licensing.' },
        wallet_hid: { s: 'yes' }
      } },

    // Wavelynx
    { id: 'wavelynx-apex-summit', name: 'Wavelynx APEX Summit (125 kHz + 13.56 MHz)', group: 'Wavelynx', examples: 'APEX AX-10 / 15 / 20 / 25-S',
      bands: ['125', 'hf', 'ble'], ecosystem: 'wavelynx', osdp: 'yes', sources: ['wavelynx'],
      support: {
        prox_hid: { s: 'yes', n: 'HID FSK formats up to 37 bits.' },
        prox_em: { s: 'config', n: 'Requires custom output configuration.' },
        prox_indala: { s: 'no', n: 'Wavelynx states Indala cannot be read.' },
        iclass_legacy: { s: 'csn', n: 'Reads the serial number as shipped. Reading badge data requires a custom configuration.' },
        iclass_elite: { s: 'csn', n: 'Serial number only as shipped.' },
        seos: { s: 'no', n: 'Wavelynx states Seos cannot be read.' },
        mifare_classic: { s: 'csn', n: '32-bit serial number as shipped. Sector reads are a custom engineering project.' },
        desfire: { s: 'config', n: 'EV2 / EV3 read securely with Wavelynx or customer keys. EV1 is read by serial number only.' },
        leaf_universal: { s: 'yes', n: 'Out of the box, no configuration.' },
        leaf_enterprise: { s: 'config', n: 'Requires a custom configuration file with the organization keys.' },
        leaf_verified: { s: 'yes' },
        mobile_wavelynx: { s: 'config', n: 'Requires the Wavelynx mobile configuration.' },
        wallet_wavelynx: { s: 'config', n: 'Listed as supported with custom configuration.' },
        aliro: { s: 'verify', n: 'Announced as Aliro compatible; the Wavelynx Aliro wallet credential was described as in development.' }
      } },
    { id: 'wavelynx-apex-ascent', name: 'Wavelynx APEX Ascent (13.56 MHz only)', group: 'Wavelynx', examples: 'APEX AX-10 / 15 / 20 / 25-A',
      bands: ['hf', 'ble'], ecosystem: 'wavelynx', osdp: 'yes', sources: ['wavelynx'],
      support: {
        iclass_legacy: { s: 'csn', n: 'Reads the serial number as shipped. Reading badge data requires a custom configuration.' },
        iclass_elite: { s: 'csn', n: 'Serial number only as shipped.' },
        seos: { s: 'no', n: 'Wavelynx states Seos cannot be read.' },
        mifare_classic: { s: 'csn', n: '32-bit serial number as shipped. Sector reads are a custom engineering project.' },
        desfire: { s: 'config', n: 'EV2 / EV3 read securely with Wavelynx or customer keys. EV1 is read by serial number only.' },
        leaf_universal: { s: 'yes', n: 'Out of the box, no configuration.' },
        leaf_enterprise: { s: 'config', n: 'Requires a custom configuration file with the organization keys.' },
        leaf_verified: { s: 'yes' },
        mobile_wavelynx: { s: 'config', n: 'Requires the Wavelynx mobile configuration.' },
        wallet_wavelynx: { s: 'config', n: 'Listed as supported with custom configuration.' },
        aliro: { s: 'verify', n: 'Announced as Aliro compatible; the Wavelynx Aliro wallet credential was described as in development.' }
      } },
    { id: 'wavelynx-ethos', name: 'Wavelynx Ethos (end of life Dec 31, 2026)', group: 'Wavelynx', examples: 'Ethos ET10 / ET20 / ET25',
      bands: ['125', 'hf', 'ble'], ecosystem: 'wavelynx', osdp: 'yes', sources: ['wavelynx'],
      support: {
        prox_hid: { s: 'config', n: '125 kHz-capable models only.' },
        prox_em: { s: 'config', n: '125 kHz-capable models, with custom output configuration.' },
        prox_indala: { s: 'no', n: 'Wavelynx states Indala cannot be read.' },
        prox_awid: { s: 'config', n: '125 kHz-capable models on firmware 2.4.0 or later.' },
        prox_casi: { s: 'config', n: '125 kHz-capable models only.' },
        iclass_legacy: { s: 'csn', n: 'Reads the serial number as shipped. Reading badge data requires a custom configuration.' },
        iclass_elite: { s: 'csn', n: 'Serial number only as shipped.' },
        seos: { s: 'no', n: 'Wavelynx states Seos cannot be read.' },
        mifare_classic: { s: 'csn', n: '32-bit serial number as shipped.' },
        desfire: { s: 'config', n: 'EV2 / EV3 read securely with Wavelynx or customer keys. EV1 is read by serial number only.' },
        leaf_universal: { s: 'yes' },
        leaf_enterprise: { s: 'config', n: 'Requires a custom configuration file with the organization keys.' },
        mobile_wavelynx: { s: 'config', n: 'Requires the Wavelynx mobile configuration.' },
        wallet_wavelynx: { s: 'config', n: 'Listed as supported with custom configuration.' },
        aliro: { s: 'verify', n: 'Announced, but Ethos reaches end of life on December 31, 2026. APEX is the successor.' }
      } },

    // STid
    { id: 'stid-architect-blue', name: 'STid Architect Blue (13.56 MHz + Bluetooth)', group: 'STid', examples: 'ARCS-B-BT series',
      bands: ['hf', 'ble'], ecosystem: 'stid', osdp: 'yes', sources: ['stid'],
      support: {
        mifare_classic: { s: 'config', n: 'Serial number or secured sector read depending on configuration and model.' },
        mifare_plus: { s: 'yes' },
        desfire: { s: 'yes', n: 'DESFire EV1, EV2, and EV3, with Secure Messaging and Proximity Check on EV3.' },
        iclass_legacy: { s: 'verify', n: 'Some Architect models read iCLASS by serial number only.' },
        mobile_stid: { s: 'yes' }
      } },
    { id: 'stid-architect-blue-hybrid', name: 'STid Architect Blue Hybrid (125 kHz + 13.56 MHz + Bluetooth)', group: 'STid', examples: 'Architect Blue Hybrid / Multi-Prox',
      bands: ['125', 'hf', 'ble'], ecosystem: 'stid', osdp: 'yes', sources: ['stid'],
      support: {
        prox_hid: { s: 'yes' },
        prox_em: { s: 'verify', n: 'EM42xx and EM4x50 are listed. EM4100 / EM4102 is not named explicitly.' },
        prox_indala: { s: 'config', n: 'Listed for 26-bit and 27-bit Wiegand formats only.' },
        prox_awid: { s: 'yes' },
        mifare_classic: { s: 'config', n: 'Serial number or secured sector read depending on configuration and model.' },
        mifare_plus: { s: 'yes' },
        desfire: { s: 'yes', n: 'DESFire EV1, EV2, and EV3.' },
        iclass_legacy: { s: 'verify', n: 'Some Architect models read iCLASS by serial number only.' },
        mobile_stid: { s: 'yes' }
      } },

    // Farpointe
    { id: 'farpointe-pyramid', name: 'Farpointe Pyramid proximity reader', group: 'Farpointe Data', examples: 'P-300, P-500, P-640, P-900',
      bands: ['125'], ecosystem: 'farpointe', osdp: 'verify', sources: ['farpointe'],
      support: {
        prox_pyramid: { s: 'yes' },
        prox_hid: { s: 'config', n: 'Factory "-H" models only (such as P-300-H).' },
        prox_awid: { s: 'config', n: 'Factory "-A" models only.' },
        prox_indala: { s: 'verify', n: 'Listed as optional by a third party; not confirmed by Farpointe.' }
      } },
    { id: 'farpointe-delta', name: 'Farpointe Delta smart card reader', group: 'Farpointe Data', examples: 'Delta3, Delta5, Delta64',
      bands: ['hf'], ecosystem: 'farpointe', osdp: 'config', sources: ['farpointe'],
      support: {
        desfire: { s: 'yes', n: 'EV1 and EV2 confirmed. EV3 support varies by source; confirm on the datasheet.' }
      } },
    { id: 'farpointe-conekt', name: 'Farpointe Conekt mobile-ready reader', group: 'Farpointe Data', examples: 'CSR-35L, CSR-6.2L / 6.4L, DE2-125',
      bands: ['125', 'hf', 'ble'], ecosystem: 'farpointe', osdp: 'yes', sources: ['farpointe'],
      support: {
        prox_hid: { s: 'verify', n: '125 kHz only on "-P" / DE2-125 variants, and supported formats are not confirmed.' },
        prox_pyramid: { s: 'verify', n: '125 kHz only on "-P" / DE2-125 variants, and supported formats are not confirmed.' },
        mifare_classic: { s: 'config', n: 'Listed on the datasheet. Serial number versus secured read is not stated.' },
        desfire: { s: 'yes', n: 'Older material lists EV1 / EV2; newer material lists EV2 / EV3.' },
        mobile_conekt: { s: 'yes' }
      } },

    // Allegion / Schlage
    { id: 'schlage-mt', name: 'Schlage MT / MTB multi-technology reader', group: 'Allegion / Schlage', examples: 'MT11, MT15, MTB11, MTB15, MTKB15',
      bands: ['125', 'hf', 'ble'], ecosystem: 'schlage', osdp: 'config', sources: ['schlage'],
      support: {
        prox_hid: { s: 'yes', n: 'Up to 37 bits.' },
        prox_awid: { s: 'yes', n: 'Up to 42 bits.' },
        iclass_legacy: { s: 'csn' },
        iclass_elite: { s: 'csn' },
        iclass_se: { s: 'csn' },
        mifare_classic: { s: 'csn', n: 'Other brands are read by serial number. Schlage-programmed cards are read securely.' },
        mifare_plus: { s: 'csn', n: 'Other brands are read by serial number. Schlage-programmed cards are read securely.' },
        desfire: { s: 'csn', n: 'Other brands are read by serial number. Schlage-programmed cards are read securely.' },
        leaf_enterprise: { s: 'config', n: 'Listed as a LEAF custom DESFire configuration.' },
        schlage_card: { s: 'yes' },
        mobile_schlage: { s: 'config', n: 'MTB (mobile-enabled) models only.' },
        wallet_schlage: { s: 'config', n: 'MTB (mobile-enabled) models only.' }
      } },

    // Cloud platforms
    { id: 'verkada-reader', name: 'Verkada door reader', group: 'Verkada', examples: 'AD31, AD32, AD33, AD34, AD62, AD64',
      bands: ['125', 'hf', 'ble'], ecosystem: 'verkada', platform: 'Verkada access controllers', osdp: 'verify', sources: ['verkada'],
      support: {
        prox_hid: { s: 'yes', n: 'H10301 26-bit, H10302 / H10304 37-bit, and Corporate 1000 35-bit listed.' },
        prox_indala: { s: 'no', n: 'Verkada states Indala is not supported; use a third-party reader.' },
        iclass_legacy: { s: 'no', n: 'Verkada states iCLASS is not supported on Verkada readers.' },
        iclass_elite: { s: 'no' }, iclass_se: { s: 'no' }, seos: { s: 'no' },
        mifare_classic: { s: 'csn' },
        desfire: { s: 'csn', n: 'Third-party DESFire cards are read by serial number.' },
        verkada_card: { s: 'config', n: 'Secure read listed on newer models such as AD34. Confirm the model.' },
        mobile_verkada: { s: 'yes' },
        wallet_verkada: { s: 'config', n: 'AD34 and AD64 only.' }
      } },
    { id: 'alta-reader', name: 'Avigilon Alta (Openpath) Smart Reader', group: 'Avigilon Alta', examples: 'Smart Reader v2, Smart Keypad Reader, Video Reader Pro',
      bands: ['125', 'hf', 'ble'], ecosystem: 'alta', platform: 'Avigilon Alta controllers', osdp: 'verify', sources: ['alta'],
      support: {
        prox_hid: { s: 'verify', n: 'Older datasheets list HID Proximity; the current datasheet lists Avigilon prox cards.' },
        iclass_legacy: { s: 'verify', n: 'Avigilon support documentation conflicts on iCLASS.' },
        seos: { s: 'no', n: 'Avigilon states Seos will not function natively.' },
        mifare_classic: { s: 'csn', n: 'Enrolled as "Mifare Fast (CSN)".' },
        desfire: { s: 'csn', n: 'Third-party DESFire is read by serial number only.' },
        alta_card: { s: 'yes' },
        mobile_alta: { s: 'yes' },
        wallet_alta: { s: 'config', n: 'Specific v2 models; video readers made after June 2023.' }
      } },
    { id: 'brivo-reader', name: 'Brivo Smart Reader', group: 'Brivo', examples: 'AX-R5, AX-R10, AX-R15, AX-R20, AX-R25',
      bands: ['125', 'hf', 'ble'], ecosystem: 'brivo', osdp: 'yes', sources: ['brivo'],
      support: {
        prox_hid: { s: 'verify', n: 'Brivo lists legacy 125 kHz proximity without naming formats.' },
        mifare_classic: { s: 'csn', n: 'Serial number reading is disabled when Brivo Wallet Key is enabled.' },
        desfire: { s: 'csn', n: 'Serial number reading is disabled when Brivo Wallet Key is enabled.' },
        leaf_universal: { s: 'verify', n: 'Brivo cards use the LEAF file structure; reading third-party LEAF Universal cards is not confirmed.' },
        brivo_card: { s: 'yes' },
        mobile_brivo: { s: 'yes' },
        wallet_brivo: { s: 'yes' }
      } },
    { id: 'bluediamond-reader', name: 'LenelS2 BlueDiamond reader', group: 'LenelS2', examples: 'BlueDiamond mobile and multi-technology readers',
      bands: ['125', 'hf', 'ble'], ecosystem: 'lenels2', osdp: 'yes', sources: ['lenels2'],
      support: {
        prox_hid: { s: 'yes' }, prox_awid: { s: 'yes' }, prox_casi: { s: 'yes' },
        iclass_legacy: { s: 'yes', n: 'Standard keys only.' },
        iclass_elite: { s: 'no', n: 'LenelS2 states Elite keys are not supported.' },
        iclass_se: { s: 'no' }, seos: { s: 'no' },
        mifare_classic: { s: 'config', n: 'Listed. Serial number versus secured read is not stated.' },
        desfire: { s: 'config', n: 'EV1 / EV2 listed; the 2025 brochure adds EV3. Serial number versus secured read is not stated.' },
        mobile_bluediamond: { s: 'yes' },
        wallet_lenels2: { s: 'config', n: 'Requires OnGuard 8.2 or later, the cloud connector, and supported reader firmware. North America.' }
      } },
    { id: 'identiv-ts', name: 'Identiv uTrust TS reader', group: 'Identiv', examples: 'uTrust TS series',
      bands: ['hf'], ecosystem: 'identiv', osdp: 'yes', sources: ['identiv'],
      support: {
        iclass_legacy: { s: 'csn' },
        mifare_classic: { s: 'csn', n: 'Older ordering guides list serial number reads. Confirm for current models.' },
        desfire: { s: 'csn', n: 'Older ordering guides list serial number reads. Confirm for current models.' }
      } },
    { id: 'paxton-reader', name: 'Paxton reader (Paxton10 / Net2)', group: 'Paxton', examples: 'Paxton10 readers, Net2 readers',
      bands: ['125', 'hf', 'ble'], ecosystem: 'paxton', platform: 'Paxton10 or Net2 controllers (some Net2 models offer Wiegand output)', osdp: 'verify', sources: ['paxton'],
      support: {
        paxton_token: { s: 'yes' },
        prox_em: { s: 'yes', n: 'Serial number of EM4100 / EM4102.' },
        prox_hid: { s: 'config', n: 'Paxton10 readers, and Net2 HID-capable models. Net2 readers switched to Wiegand output stop reading Paxton and EM tokens.' },
        mifare_classic: { s: 'csn', n: 'Serial number, with some models also reading user memory.' },
        desfire: { s: 'csn' },
        mobile_paxton: { s: 'config', n: 'Paxton10 v3.3 or later, or Net2 with smartphone credentials.' }
      } },
    { id: 'elatec-secustos', name: 'ELATEC TWN4 Secustos reader', group: 'ELATEC', examples: 'TWN4 Secustos SG30',
      bands: ['125', 'hf', 'ble'], ecosystem: 'elatec', osdp: 'yes', sources: ['elatec'],
      support: {
        pkoc_nfc: { s: 'config', n: 'Listed by ELATEC among supported credentials. Confirm firmware and configuration.' },
        pkoc_ble: { s: 'config', n: 'Listed by ELATEC among supported credentials. Confirm firmware and configuration.' },
        leaf_universal: { s: 'config', n: 'Listed by ELATEC among supported credentials. Confirm configuration.' },
        aliro: { s: 'verify', n: 'Listed by ELATEC; confirm certification status.' }
      } },

    // Generic
    { id: 'other-prox-reader', name: 'Other-brand 125 kHz proximity reader', group: 'Other', examples: 'Single-technology EM, Indala, or AWID readers',
      bands: ['125'], ecosystem: null, osdp: 'verify', sources: [],
      support: {} },
    { id: 'open-smart-reader', name: 'Other-brand 13.56 MHz smart reader', group: 'Other', examples: 'Readers built on open MIFARE and DESFire standards',
      bands: ['hf'], ecosystem: null, osdp: 'verify', sources: [],
      support: {
        mifare_classic: { s: 'yes' },
        desfire: { s: 'config', n: 'Must be configured with the site application and keys. Out of the box many read only the serial number.' }
      } }
  ];

  // Dual-technology bridge cards that exist for credentials-first migrations.
  var bridgeCards = {
    prox_hid: ['iclass_legacy', 'iclass_se', 'seos', 'desfire']
  };

  // Shown in the "Sources" list. Research citations first, then manufacturer documents.
  var sources = {
    prox: { label: '125 kHz proximity cloning has been widely demonstrated since at least 2007 with the open-source Proxmark platform and later low-cost handheld cloners.' },
    mifare2008: { label: 'Garcia et al., "Dismantling MIFARE Classic," ESORICS 2008.' },
    iclass2010: { label: 'Meriac and Plötz, "Heart of Darkness: exploring the uncharted backwaters of HID iCLASS security," 27th Chaos Communication Congress, 2010.' },
    iclass2012: { label: 'Garcia, de Koning Gans, Verdult, and Meriac, "Dismantling iClass and iClass Elite," ESORICS 2012.' },
    desfire2011: { label: 'Oswald and Paar, "Breaking Mifare DESFire MF3ICD40: Power Analysis and Templates in the Real World," CHES 2011.' },
    hid2024: { label: 'HID Global reader security notification, January 2024.' },
    hid: { label: 'HID Global product information for Signo, iCLASS SE, multiCLASS SE, and MIFARE DESFire EV3.', url: 'https://www.hidglobal.com' },
    wavelynx: { label: 'Wavelynx Credential Compatibility Guide and APEX datasheet, July 2026.', url: 'https://wavelynx.com' },
    stid: { label: 'STid Architect Blue product information.', url: 'https://stid-security.com' },
    farpointe: { label: 'Farpointe Data Pyramid, Delta, and Conekt datasheets.', url: 'https://www.farpointedata.com' },
    schlage: { label: 'Schlage readers and credentials compatibility guide and multi-technology reader datasheets.', url: 'https://commercial.schlage.com' },
    verkada: { label: 'Verkada supported card formats and reader datasheets.', url: 'https://help.verkada.com/access-control/installation/badge-reader-support/supported-card-formats' },
    alta: { label: 'Avigilon Alta Smart Reader datasheet and reader card compatibility documentation.', url: 'https://support.avigilon.com/s/article/Openpath-Reader-Card-Compatibility?language=en_US' },
    brivo: { label: 'Brivo Smart Readers and Unified Credential datasheets.', url: 'https://resources.brivo.com' },
    lenels2: { label: 'LenelS2 BlueDiamond brochure (May 2025) and datasheet.', url: 'https://www.lenels2.com' },
    identiv: { label: 'Identiv uTrust TS reader datasheet and ordering guide.', url: 'https://www.identiv.com' },
    paxton: { label: 'Paxton reader product pages and datasheets.', url: 'https://www.paxton-access.com' },
    elatec: { label: 'ELATEC TWN4 Secustos reader series.', url: 'https://www.elatec-rfid.com/en-us/product-detail/twn4-secustos-reader-series' },
    leaf: { label: 'LEAF Community and LEAF Universal specifications.', url: 'https://www.leaf-community.com' },
    pkoc: { label: 'PSIA PKOC Core, NFC, and BLE specifications, version 2.0.1, August 2026.', url: 'https://psialliance.org' },
    aliro: { label: 'Connectivity Standards Alliance, "Introducing Aliro 1.0," February 26, 2026.', url: 'https://csa-iot.org/newsroom/introducing-aliro-1-0-a-unified-standard-to-transform-the-access-control-ecosystem/' },
    wallet: { label: 'Apple, "Add an employee badge to Apple Wallet," and Google Wallet corporate badge documentation.', url: 'https://support.apple.com/119901' }
  };

  var data = {
    version: '0.2.0',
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
