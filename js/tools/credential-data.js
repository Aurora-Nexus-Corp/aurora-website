/*
 * Credential & Reader Compatibility - reference data
 *
 * Technology-level data only. Contains no Aurora Nexus Catalog SKUs or pricing.
 *
 * Reader support statuses:
 *   yes     - Supported by this reader as normally shipped.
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
 * Readers are defined as families with variants. A variant inherits the family's
 * support table and overrides only what differs; an override of null removes the
 * entry so the rules above apply. Support keys may list several technologies
 * separated by "|".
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
    prox_kantech: { name: 'Kantech ioProx (125 kHz)', band: '125', risk: 'critical', ecosystem: 'kantech' },

    iclass_legacy: { name: 'iCLASS (standard keys)', band: 'hf', risk: 'high' },
    iclass_elite: { name: 'iCLASS (Elite keys)', band: 'hf', risk: 'high', keyed: true },
    iclass_se_std: { name: 'iCLASS SE / SR (standard keys)', band: 'hf', risk: 'moderate', keyed: true },
    iclass_se_elite: { name: 'iCLASS SE / SR (Elite keys)', band: 'hf', risk: 'moderate', keyed: true },
    seos_std: { name: 'Seos (standard keys)', band: 'hf', risk: 'low', keyed: true },
    seos_elite: { name: 'Seos (Elite keys)', band: 'hf', risk: 'low', keyed: true },
    sio_mifare: { name: 'HID SIO on MIFARE Classic', band: 'hf', risk: 'moderate', keyed: true },
    sio_desfire: { name: 'HID SIO on MIFARE DESFire', band: 'hf', risk: 'low', keyed: true },

    mifare_classic: { name: 'MIFARE Classic', band: 'hf', risk: 'high', keyed: true, sectorRead: true },
    mifare_plus: { name: 'MIFARE Plus (Security Level 3)', band: 'hf', risk: 'low', keyed: true, sectorRead: true },
    desfire_ev1: { name: 'MIFARE DESFire EV1', band: 'hf', risk: 'low', keyed: true, sectorRead: true },
    desfire: { name: 'MIFARE DESFire EV2 / EV3', band: 'hf', risk: 'low', keyed: true, sectorRead: true },
    leaf_universal: { name: 'LEAF Universal', band: 'hf', risk: 'low' },
    leaf_enterprise: { name: 'LEAF Enterprise (custom keys)', band: 'hf', risk: 'low', keyed: true },
    leaf_verified: { name: 'LEAF Verified (public key)', band: 'hf', risk: 'low' },
    piv: { name: 'PIV, PIV-I, and CAC (FIPS 201)', band: 'hf', risk: 'low' },
    pkoc_nfc: { name: 'PKOC over NFC', band: 'hf', risk: 'low' },
    pkoc_ble: { name: 'PKOC over Bluetooth', band: 'ble', risk: 'low' },
    aliro: { name: 'Aliro', band: 'hf', risk: 'low' },

    kantech_iosmart: { name: 'Kantech ioSmart (MIFARE Plus EV1, Kantech keys)', band: 'hf', risk: 'low', keyed: true, ecosystem: 'kantech' },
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
    mobile_kantech: { name: 'Kantech ioSmart mobile credential', band: 'ble', risk: 'low', ecosystem: 'kantech' },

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

  // ---------------------------------------------------------------------------
  // Credentials. aliases feed the search box only.
  // ---------------------------------------------------------------------------
  var credentials = [
    // 125 kHz
    { id: 'hid-prox', name: 'HID Prox', group: '125 kHz proximity', techs: ['prox_hid'],
      aliases: 'ProxCard II ISOProx II ProxKey 1326 1386 1346 H10301 26-bit Corporate 1000',
      notes: 'The credential transmits a fixed ID in the clear every time it is energized. Anyone who gets within reading range can capture and replay it.' },
    { id: 'em4100', name: 'EM4100 / EM4102', group: '125 kHz proximity', techs: ['prox_em'], aliases: 'EM Marin',
      notes: 'Read-only fixed ID with no authentication. Writable clone tags are sold openly.' },
    { id: 'kantech-ioprox', name: 'Kantech ioProx', group: '125 kHz proximity', techs: ['prox_kantech'], aliases: 'XSF Extended Secure Format',
      notes: 'Kantech 125 kHz card encoded with both Kantech XSF and 26-bit data. No cryptography: common handheld tools read and copy it, and the number is printed on the card.' },
    { id: 'indala', name: 'Indala', group: '125 kHz proximity', techs: ['prox_indala'], aliases: 'Motorola FlexCard FlexSecur',
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.' },
    { id: 'awid', name: 'AWID', group: '125 kHz proximity', techs: ['prox_awid'], aliases: 'LenelProx',
      notes: 'Fixed ID with no authentication. Same exposure as other 125 kHz formats.' },
    { id: 'casi', name: 'GE / CASI ProxLite', group: '125 kHz proximity', techs: ['prox_casi'], aliases: 'CASI-Rusco Interlogix',
      notes: 'Legacy GE / CASI-Rusco proximity. Fixed ID with no authentication.' },
    { id: 'pyramid', name: 'Farpointe Pyramid (PSC-1)', group: '125 kHz proximity', techs: ['prox_pyramid'], aliases: 'Keri PSC-1',
      notes: 'Pyramid-format proximity credential. A standard PSC-1 reads on Pyramid readers; HID-compatible versions (PSC-1-H) are sold separately.' },
    { id: 'pyramid-h', name: 'Farpointe Pyramid HID-compatible (PSC-1-H)', group: '125 kHz proximity', techs: ['prox_hid'], aliases: 'Keri PSC-1-H',
      notes: 'Pyramid credential encoded in HID Proximity protocols and listed as compatible with HID proximity readers. Facility code and format must still match.' },
    { id: 'paxton-token', name: 'Paxton token', group: '125 kHz proximity', techs: ['paxton_token'], aliases: 'Net2 Paxton10 keyfob',
      notes: 'Paxton proprietary token for Net2 and Paxton10 systems.' },

    // HID iCLASS and Seos
    { id: 'iclass-legacy', name: 'iCLASS (standard keys)', group: 'HID iCLASS and Seos', techs: ['iclass_legacy'], aliases: 'iCLASS legacy 2k 16k 32k',
      notes: 'The standard iCLASS master authentication key was publicly extracted in 2010, so standard-key credentials can be read and copied with public tools.' },
    { id: 'iclass-elite', name: 'iCLASS (Elite keys)', group: 'HID iCLASS and Seos', techs: ['iclass_elite'], aliases: 'iCLASS legacy Elite custom keys ICE',
      notes: 'Elite keys raise the bar over standard keys, but published research showed practical attacks against iCLASS Elite as well. Reads only on readers loaded with the same Elite keys.' },
    { id: 'iclass-se-std', name: 'iCLASS SE / SR (standard keys)', group: 'HID iCLASS and Seos', techs: ['iclass_se_std'], aliases: 'SIO Secure Identity Object',
      notes: 'SIO adds a signed, encrypted data layer on top of the iCLASS chip. Overall risk depends on reader configuration, especially whether readers still accept legacy iCLASS data.' },
    { id: 'iclass-se-elite', name: 'iCLASS SE / SR (Elite keys)', group: 'HID iCLASS and Seos', techs: ['iclass_se_elite'], aliases: 'SIO Secure Identity Object Elite ICE',
      notes: 'iCLASS SE / SR programmed with site-specific Elite keys. Reads only on readers loaded with the same Elite keys.' },
    { id: 'seos-std', name: 'Seos (standard keys)', group: 'HID iCLASS and Seos', techs: ['seos_std'], aliases: 'iCLASS Seos',
      notes: 'Current-generation HID credential with modern cryptography, programmed with HID default keys. Not backward compatible with legacy iCLASS readers.' },
    { id: 'seos-elite', name: 'Seos (Elite keys)', group: 'HID iCLASS and Seos', techs: ['seos_elite'], aliases: 'iCLASS Seos Elite ICE custom keys',
      notes: 'Seos programmed with site-specific Elite keys. The strongest HID card option, readable only by readers loaded with the same Elite keys.' },
    { id: 'sio-mifare', name: 'HID SIO on MIFARE Classic', group: 'HID iCLASS and Seos', techs: ['sio_mifare'], aliases: 'MIFARE Classic SIO',
      notes: 'HID Secure Identity Object stored on a MIFARE Classic chip. The SIO is signed and encrypted, but it sits on a chip whose cipher is publicly broken.' },
    { id: 'sio-desfire', name: 'HID SIO on MIFARE DESFire (EV1 / EV3)', group: 'HID iCLASS and Seos', techs: ['sio_desfire'], aliases: 'DESFire SIO profile 801 802',
      notes: 'HID Secure Identity Object on DESFire. HID offers EV3 profiles alongside the legacy EV1 SIO application, which HID Signo, iCLASS SE, and multiCLASS SE readers support.' },

    // MIFARE / DESFire
    { id: 'mifare-classic', name: 'MIFARE Classic 1K / 4K', group: 'MIFARE and DESFire', techs: ['mifare_classic'], aliases: 'NXP MIFARE 1K 4K EV1',
      notes: 'The Crypto-1 cipher was publicly broken in 2008. Card keys can be recovered with public tools, especially when default keys are in use.' },
    { id: 'mifare-plus', name: 'MIFARE Plus (Security Level 3)', group: 'MIFARE and DESFire', techs: ['mifare_plus'], aliases: 'NXP MIFARE Plus S X EV1 EV2 SL3',
      notes: 'AES-based when run in Security Level 3. MIFARE Plus cards left in Security Level 1 behave like MIFARE Classic and carry the same risk.' },
    { id: 'desfire-ev1', name: 'MIFARE DESFire EV1 (site keys)', group: 'MIFARE and DESFire', techs: ['desfire_ev1'], aliases: 'NXP DESFire EV1',
      notes: 'AES-capable DESFire. Some readers read EV1 only by serial number even when they read EV2 / EV3 securely. The original pre-EV1 DESFire (MF3ICD40) was broken in 2011 and should be treated as high risk.' },
    { id: 'desfire', name: 'MIFARE DESFire EV2 / EV3 (site keys)', group: 'MIFARE and DESFire', techs: ['desfire'], aliases: 'NXP DESFire EV2 EV3',
      notes: 'AES-based and strong when the system reads a secured application with site keys. EV3 adds secure messaging and proximity check features. If the system reads only the serial number, it can be imitated.' },

    // LEAF
    { id: 'leaf-universal', name: 'LEAF Universal', group: 'LEAF', techs: ['leaf_universal'], aliases: 'Wavelynx LEAF',
      notes: 'Open LEAF credential on MIFARE DESFire EV3 with AES. Uses a shared key set so participating LEAF readers can read it without site keys.' },
    { id: 'leaf-enterprise', name: 'LEAF Enterprise (custom keys)', group: 'LEAF', techs: ['leaf_enterprise'], aliases: 'Wavelynx LEAF Cc custom keys',
      notes: 'LEAF on MIFARE DESFire EV3 with keys exclusive to one organization. The organization chooses which reader makers receive its keys.' },
    { id: 'leaf-verified', name: 'LEAF Verified (public key)', group: 'LEAF', techs: ['leaf_verified'], aliases: 'Wavelynx LEAF DUOX',
      notes: 'LEAF credential on MIFARE DUOX using P-256 public key cryptography. Newer than Universal and Enterprise, with narrower reader support today.' },

    // Open standards
    { id: 'piv-card', name: 'PIV, PIV-I, or CAC card (FIPS 201)', group: 'Open standards', techs: ['piv'], aliases: 'government federal TWIC CIV FICAM common access card',
      notes: 'US government smart card. Secure when the reader and system authenticate the card with its certificates; systems that read only the card number (CHUID) can be fooled by a copy.' },
    { id: 'pkoc-card', name: 'PKOC card', group: 'Open standards', techs: ['pkoc_nfc'], aliases: 'PSIA Public Key Open Credential',
      notes: 'PSIA open standard. The card holds a P-256 private key in a secure element and proves possession by signing a reader challenge, so there is no shared secret to steal. Royalty-free.' },
    { id: 'pkoc-mobile', name: 'PKOC mobile credential', group: 'Open standards', techs: ['pkoc_ble', 'pkoc_nfc'], aliases: 'PSIA Public Key Open Credential phone',
      notes: 'PKOC on a phone, usually over Bluetooth. Same public key model as PKOC cards.' },
    { id: 'aliro', name: 'Aliro (phone or wallet)', group: 'Open standards', techs: ['aliro'], aliases: 'CSA Connectivity Standards Alliance UWB',
      notes: 'Connectivity Standards Alliance standard released February 26, 2026, backed by Apple, Google, and Samsung. Uses public key cryptography over NFC, Bluetooth, or Bluetooth plus UWB. Certified products were still emerging in late 2026.' },

    // Wallet badges
    { id: 'wallet-hid', name: 'Apple / Google Wallet badge (HID Seos)', group: 'Wallet employee badges', techs: ['wallet_hid'], aliases: 'iPhone Android employee badge',
      notes: 'Employee badge in Apple Wallet or Google Wallet, issued through an access control platform that uses HID Seos.' },
    { id: 'wallet-wavelynx', name: 'Apple / Google Wallet badge (Wavelynx)', group: 'Wallet employee badges', techs: ['wallet_wavelynx'], aliases: 'iPhone Android Samsung employee badge',
      notes: 'Employee badge in Apple, Google, or Samsung Wallet, issued through a platform using Wavelynx.' },
    { id: 'wallet-schlage', name: 'Apple / Google Wallet badge (Schlage)', group: 'Wallet employee badges', techs: ['wallet_schlage'], aliases: 'iPhone Android Allegion employee badge',
      notes: 'Allegion describes this as an NFC credential emulating MIFARE DESFire with AES-128.' },
    { id: 'wallet-brivo', name: 'Apple / Google Wallet badge (Brivo)', group: 'Wallet employee badges', techs: ['wallet_brivo'], aliases: 'iPhone Android Brivo Wallet Key',
      notes: 'Brivo Wallet Key. Google Wallet requires Android 8 or later.' },
    { id: 'wallet-verkada', name: 'Apple Wallet badge (Verkada)', group: 'Wallet employee badges', techs: ['wallet_verkada'], aliases: 'iPhone employee badge',
      notes: 'Verkada Apple Wallet badge, supported on specific Verkada reader models.' },
    { id: 'wallet-alta', name: 'Apple Wallet badge (Avigilon Alta)', group: 'Wallet employee badges', techs: ['wallet_alta'], aliases: 'iPhone Openpath employee badge',
      notes: 'Avigilon Alta Apple Wallet badge, supported on specific Alta reader models.' },
    { id: 'wallet-lenels2', name: 'Apple Wallet badge (LenelS2 OnGuard)', group: 'Wallet employee badges', techs: ['wallet_lenels2'], aliases: 'iPhone employee badge OnGuard',
      notes: 'Requires OnGuard 8.2 or later with the cloud connector and BlueDiamond readers on supported firmware.' },

    // Vendor mobile apps
    { id: 'mobile-hid', name: 'HID Mobile Access', group: 'Vendor mobile apps', techs: ['mobile_hid'], aliases: 'HID Mobile ID Origo phone',
      notes: 'HID phone credential over Bluetooth and NFC. Requires mobile-capable HID readers and licensing.' },
    { id: 'mobile-wavelynx', name: 'Wavelynx mobile credential', group: 'Vendor mobile apps', techs: ['mobile_wavelynx'], aliases: 'MyPass phone', notes: 'Wavelynx phone credential. Works on Wavelynx readers configured for it.' },
    { id: 'mobile-stid', name: 'STid Mobile ID', group: 'Vendor mobile apps', techs: ['mobile_stid'], aliases: 'phone', notes: 'STid phone credential over Bluetooth and NFC, with hands-free range options.' },
    { id: 'mobile-conekt', name: 'Farpointe Conekt mobile', group: 'Vendor mobile apps', techs: ['mobile_conekt'], aliases: 'CMC-2 phone', notes: 'Farpointe phone credential over Bluetooth for Conekt readers.' },
    { id: 'mobile-schlage', name: 'Schlage Mobile Access', group: 'Vendor mobile apps', techs: ['mobile_schlage'], aliases: 'Allegion phone', notes: 'Schlage phone credential for mobile-enabled Schlage readers and locks.' },
    { id: 'mobile-verkada', name: 'Verkada Pass', group: 'Vendor mobile apps', techs: ['mobile_verkada'], aliases: 'phone', notes: 'Verkada phone credential over Bluetooth for Verkada readers.' },
    { id: 'mobile-alta', name: 'Avigilon Alta Open app', group: 'Vendor mobile apps', techs: ['mobile_alta'], aliases: 'Openpath phone', notes: 'Avigilon Alta (formerly Openpath) phone credential.' },
    { id: 'mobile-brivo', name: 'Brivo Mobile Pass / Mobile Key', group: 'Vendor mobile apps', techs: ['mobile_brivo'], aliases: 'phone', notes: 'Brivo phone credential for Brivo readers.' },
    { id: 'mobile-bluediamond', name: 'LenelS2 BlueDiamond mobile', group: 'Vendor mobile apps', techs: ['mobile_bluediamond'], aliases: 'phone', notes: 'LenelS2 phone credential over Bluetooth for BlueDiamond readers.' },
    { id: 'mobile-kantech', name: 'Kantech ioSmart mobile credential', group: 'Vendor mobile apps', techs: ['mobile_kantech'], aliases: 'SmartTap goPass phone', notes: 'Kantech phone credential over Bluetooth for second-generation ioSmart readers.' },
    { id: 'mobile-paxton', name: 'Paxton Key', group: 'Vendor mobile apps', techs: ['mobile_paxton'], aliases: 'phone', notes: 'Paxton phone credential for Paxton10 and Net2 systems.' },

    // Vendor platform cards
    { id: 'kantech-iosmart-card', name: 'Kantech ioSmart card', group: 'Vendor platform cards', techs: ['kantech_iosmart'], aliases: 'MIFARE Plus EV1 MFP-2K',
      notes: 'MIFARE Plus EV1 card protected with Kantech AES-128 keys. Read securely only by Kantech ioSmart readers; other readers see only the serial number.' },
    { id: 'verkada-card', name: 'Verkada DESFire EV3 card', group: 'Vendor platform cards', techs: ['verkada_card'], aliases: '', notes: 'Verkada-issued DESFire EV3 card. Read securely only by supported Verkada readers.' },
    { id: 'alta-card', name: 'Avigilon Alta / Openpath DESFire card', group: 'Vendor platform cards', techs: ['alta_card'], aliases: 'EV3-A EV3-B', notes: 'Alta-issued DESFire card. Third-party DESFire cards are read by serial number only on Alta readers.' },
    { id: 'brivo-card', name: 'Brivo Unified Credential', group: 'Vendor platform cards', techs: ['brivo_card'], aliases: 'DESFire LEAF', notes: 'Brivo DESFire EV3 card using the LEAF file structure.' },
    { id: 'schlage-card', name: 'Schlage MIFARE / DESFire credential', group: 'Vendor platform cards', techs: ['schlage_card'], aliases: 'Allegion', notes: 'Schlage-programmed MIFARE Classic, MIFARE Plus, or DESFire. Read securely by Schlage readers and locks; other brands typically read these by serial number only.' },

    // Dual-technology
    { id: 'combo-prox-iclass', name: 'HID Prox + iCLASS (dual technology)', group: 'Dual-technology (migration)', techs: ['prox_hid', 'iclass_legacy'], aliases: 'combo multi-technology',
      notes: 'Useful for migrations. The credential is only as secure as the weakest technology any reader at the site still accepts.' },
    { id: 'combo-prox-iclass-se', name: 'HID Prox + iCLASS SE (dual technology)', group: 'Dual-technology (migration)', techs: ['prox_hid', 'iclass_se_std'], aliases: 'combo multi-technology',
      notes: 'Bridge credential for prox-to-iCLASS SE migrations. Disable prox reading once the migration is complete.' },
    { id: 'combo-prox-seos', name: 'HID Prox + Seos (dual technology)', group: 'Dual-technology (migration)', techs: ['prox_hid', 'seos_std'], aliases: 'combo multi-technology',
      notes: 'Common bridge credential for prox-to-Seos migrations. Once all readers read Seos, prox reading should be disabled or the clone risk remains.' },
    { id: 'combo-prox-desfire', name: 'HID Prox + DESFire EV3 (dual technology)', group: 'Dual-technology (migration)', techs: ['prox_hid', 'desfire'], aliases: 'combo multi-technology',
      notes: 'Bridge credential for prox-to-DESFire migrations. Disable prox reading once the migration is complete.' }
  ];

  // ---------------------------------------------------------------------------
  // Reader families and variants.
  // bands: radios present. ecosystem: vendor key. platform: set when the reader
  // only works with that vendor's own controllers.
  // ---------------------------------------------------------------------------
  var ELITE_ONLY = 'Elite-keyed credentials read only on readers loaded with the same Elite keys.';
  var STD_ONLY = 'This reader is keyed for Elite credentials. Standard-key credentials need a standard-keyed reader.';
  var ELITE_MATCH = 'Only credentials programmed with the same Elite keys (same Elite key reference) as the reader.';

  var hidStandardKeys = {
    'iclass_elite|iclass_se_elite|seos_elite': { s: 'no', n: ELITE_ONLY }
  };
  var hidEliteKeys = {
    'iclass_legacy|iclass_se_std|seos_std': { s: 'no', n: STD_ONLY },
    'iclass_elite|iclass_se_elite|seos_elite': { s: 'config', n: ELITE_MATCH },
    'sio_mifare|sio_desfire': { s: 'verify', n: 'Confirm with HID whether this Elite configuration reads SIO on MIFARE or DESFire.' }
  };

  var families = [
    // ---------------- HID ----------------
    { id: 'hid-prox-reader', name: 'HID proximity reader (125 kHz)', group: 'HID', examples: 'ProxPoint Plus, ProxPro, MaxiProx, MiniProx, ThinLine II',
      aliases: '6005 5355 5375 5365 5395', bands: ['125'], ecosystem: 'hid', osdp: 'verify', sources: [],
      support: {
        prox_hid: { s: 'yes' },
        'prox_awid|prox_em': { s: 'verify', n: 'Most HID proximity readers are built for HID Prox formats only. Check the datasheet.' },
        prox_indala: { s: 'verify', n: 'Indala usually needs an Indala-specific reader. Check the datasheet.' }
      } },

    { id: 'iclass-legacy', group: 'HID', bands: ['hf'], ecosystem: 'hid', osdp: 'verify', sources: [],
      aliases: 'R10 R30 R40 RK40 iCLASS legacy',
      support: {
        iclass_legacy: { s: 'yes' },
        'iclass_se_std|iclass_se_elite': { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR credentials may still work if their legacy application is programmed.' },
        'seos_std|seos_elite': { s: 'no', n: 'HID states Seos is not backward compatible with legacy iCLASS readers.' },
        'sio_mifare|sio_desfire': { s: 'no', n: 'Legacy readers cannot read SIO data.' },
        'mifare_classic|desfire_ev1|desfire': { s: 'verify', n: 'Some legacy iCLASS readers read only the serial number.' }
      },
      variants: [
        { id: 'iclass-legacy-reader', name: 'HID iCLASS legacy reader (standard keys)', examples: 'Original iCLASS R10, R30, R40, RK40',
          support: { iclass_elite: { s: 'no', n: ELITE_ONLY } } },
        { id: 'iclass-legacy-elite-reader', name: 'HID iCLASS legacy reader (Elite keys)', examples: 'Original iCLASS R10, R30, R40, RK40 with Elite keys',
          support: { iclass_legacy: { s: 'no', n: STD_ONLY }, iclass_elite: { s: 'config', n: ELITE_MATCH } } }
      ] },

    { id: 'multiclass-legacy', group: 'HID', bands: ['125', 'hf'], ecosystem: 'hid', osdp: 'verify', sources: [],
      aliases: 'RP10 RP15 RP40 RPK40 multiCLASS legacy',
      support: {
        prox_hid: { s: 'yes' },
        iclass_legacy: { s: 'yes' },
        'iclass_se_std|iclass_se_elite': { s: 'verify', n: 'Legacy readers cannot read SIO data. iCLASS SR credentials may still work if their legacy application is programmed.' },
        'seos_std|seos_elite': { s: 'no', n: 'HID states Seos is not backward compatible with legacy iCLASS readers.' },
        'sio_mifare|sio_desfire': { s: 'no', n: 'Legacy readers cannot read SIO data.' },
        'mifare_classic|desfire_ev1|desfire': { s: 'verify', n: 'Some legacy readers read only the serial number.' }
      },
      variants: [
        { id: 'multiclass-legacy-reader', name: 'HID multiCLASS legacy reader (standard keys)', examples: 'Original multiCLASS RP10, RP40, RPK40',
          support: { iclass_elite: { s: 'no', n: ELITE_ONLY } } },
        { id: 'multiclass-legacy-elite-reader', name: 'HID multiCLASS legacy reader (Elite keys)', examples: 'Original multiCLASS RP10, RP40, RPK40 with Elite keys',
          support: { iclass_legacy: { s: 'no', n: STD_ONLY }, iclass_elite: { s: 'config', n: ELITE_MATCH } } }
      ] },

    { id: 'iclass-se', group: 'HID', ecosystem: 'hid', osdp: 'config', sources: ['hid', 'hid2024'],
      support: {
        iclass_legacy: { s: 'yes', n: 'HID recommends disabling technologies the site does not use. Leaving legacy iCLASS enabled keeps an easily cloned path open.' },
        iclass_se_std: { s: 'yes' },
        seos_std: { s: 'yes', n: 'Confirm firmware level for the specific model.' },
        sio_desfire: { s: 'yes', n: 'HID lists the EV1 SIO application as supported. Confirm EV3 profile support for the firmware.' },
        sio_mifare: { s: 'config', n: 'Confirm the reader configuration reads SIO on MIFARE.' },
        mifare_classic: { s: 'config', n: 'Must be configured. Confirm whether it reads secured data or only the serial number.' },
        'desfire_ev1|desfire': { s: 'config', n: 'Must be configured. Confirm whether it reads a secured application or only the serial number.' },
        mobile_hid: { s: 'config', n: 'Mobile-ready models only, plus mobile licensing.' },
        wallet_hid: { s: 'config', n: 'Mobile-ready ("Wallet ready") models only, using existing Seos keys.' }
      },
      variants: [
        { id: 'iclass-se-reader', name: 'HID iCLASS SE reader (13.56 MHz, standard keys)', examples: 'iCLASS SE R10, R15, R40, RK40',
          aliases: 'R10 R15 R40 RK40', bands: ['hf', 'ble'], support: hidStandardKeys },
        { id: 'iclass-se-elite-reader', name: 'HID iCLASS SE reader (13.56 MHz, Elite keys)', examples: 'iCLASS SE R10, R15, R40, RK40 with Elite keys',
          aliases: 'R10E R15E R40E RK40E', bands: ['hf', 'ble'], support: hidEliteKeys },
        { id: 'multiclass-se-reader', name: 'HID multiCLASS SE reader (125 kHz + 13.56 MHz, standard keys)', examples: 'multiCLASS SE RP10, RP15, RP40, RPK40',
          aliases: 'RP10 RP15 RP40 RPK40', bands: ['125', 'hf', 'ble'],
          support: merge(hidStandardKeys, { prox_hid: { s: 'yes' }, 'prox_em|prox_indala': { s: 'config', n: 'Supported on multiCLASS SE; confirm the format is enabled.' } }) },
        { id: 'multiclass-se-elite-reader', name: 'HID multiCLASS SE reader (125 kHz + 13.56 MHz, Elite keys)', examples: 'multiCLASS SE RP10, RP15, RP40, RPK40 with Elite keys',
          aliases: 'RP10E RP15E RP40E RPK40E', bands: ['125', 'hf', 'ble'],
          support: merge(hidEliteKeys, { prox_hid: { s: 'yes' }, 'prox_em|prox_indala': { s: 'config', n: 'Supported on multiCLASS SE; confirm the format is enabled.' } }) }
      ] },

    { id: 'signo', group: 'HID', ecosystem: 'hid', osdp: 'yes', sources: ['hid', 'hid2024'],
      aliases: 'Signo 20 20K 40 40K 25B 30',
      support: {
        iclass_legacy: { s: 'yes', n: 'Part of the Standard profile. HID recommends disabling technologies the site does not use.' },
        iclass_se_std: { s: 'yes' },
        seos_std: { s: 'yes' },
        sio_desfire: { s: 'yes', n: 'HID lists the EV1 SIO application as supported. Confirm EV3 profile support for the firmware.' },
        sio_mifare: { s: 'config', n: 'Confirm the reader configuration reads SIO on MIFARE.' },
        mifare_classic: { s: 'config', n: 'Must be enabled. Confirm whether it reads secured data or only the serial number.' },
        desfire_ev1: { s: 'config', n: 'Must be configured for the site application and keys.' },
        desfire: { s: 'config', n: 'Must be configured for the site application and keys. EV3 requires firmware 10.0.2.4 or later.' },
        mobile_hid: { s: 'yes', n: 'Requires mobile credential licensing.' },
        wallet_hid: { s: 'yes' }
      },
      variants: [
        { id: 'signo-reader', name: 'HID Signo (standard keys, Standard profile, with 125 kHz)', examples: 'Signo 20, 20K, 40, 40K',
          bands: ['125', 'hf', 'ble'],
          support: merge(hidStandardKeys, {
            prox_hid: { s: 'yes', n: 'Part of the Standard profile.' },
            prox_indala: { s: 'yes', n: 'Part of the Standard profile.' },
            'prox_em|prox_awid': { s: 'config', n: 'Listed on the Signo datasheet for 125 kHz; confirm it is enabled in the ordered configuration.' }
          }) },
        { id: 'signo-hf-reader', name: 'HID Signo (standard keys, 13.56 MHz only)', examples: 'Signo 30 Decor, Signo 25B biometric, and 13.56 MHz-only Signo configurations',
          aliases: 'Decor biometric fingerprint', bands: ['hf', 'ble'], support: hidStandardKeys },
        { id: 'signo-seos-reader', name: 'HID Signo (standard keys, Seos profile)', examples: 'Signo ordered with the Seos profile',
          bands: ['hf', 'ble'],
          support: merge(hidStandardKeys, {
            'iclass_legacy|iclass_se_std|sio_mifare|sio_desfire': { s: 'no', n: 'The Seos profile reads Seos credentials only.' },
            'mifare_classic|desfire_ev1|desfire': { s: 'no', n: 'The Seos profile reads Seos credentials only.' }
          }) },
        { id: 'signo-elite-reader', name: 'HID Signo (Elite keys)', examples: 'Signo ordered with Elite keys (configuration "E")',
          aliases: 'Elite ICE', bands: ['125', 'hf', 'ble'],
          support: merge(hidEliteKeys, {
            'prox_hid|prox_indala|prox_em|prox_awid': { s: 'config', n: 'Only on 125 kHz-capable configurations with the format enabled.' },
            wallet_hid: { s: 'verify', n: 'Confirm with HID that wallet credentials are issued on the same Elite keys.' }
          }) },
        { id: 'signo-elite-seos-reader', name: 'HID Signo (Elite keys, Seos only)', examples: 'Signo ordered with an Elite (ICE) reference for Seos only',
          aliases: 'Elite ICE', bands: ['hf', 'ble'],
          support: merge(hidEliteKeys, {
            'iclass_elite|iclass_se_elite': { s: 'no', n: 'HID states this configuration reads only Seos credentials with HID Elite keys.' },
            'sio_mifare|sio_desfire|mifare_classic|desfire_ev1|desfire': { s: 'no', n: 'This configuration reads only Seos credentials with HID Elite keys.' },
            wallet_hid: { s: 'verify', n: 'Confirm with HID that wallet credentials are issued on the same Elite keys.' }
          }) }
      ] },

    // ---------------- Wavelynx ----------------
    { id: 'wavelynx', group: 'Wavelynx', ecosystem: 'wavelynx', osdp: 'yes', sources: ['wavelynx'],
      support: {
        'iclass_legacy|iclass_elite': { s: 'csn', n: 'Reads the serial number as shipped. Reading badge data requires a custom configuration.' },
        'seos_std|seos_elite': { s: 'no', n: 'Wavelynx states Seos cannot be read.' },
        mifare_classic: { s: 'csn', n: '32-bit serial number as shipped. Sector reads are a custom engineering project.' },
        desfire_ev1: { s: 'csn', n: 'DESFire EV1 is read by serial number only.' },
        desfire: { s: 'config', n: 'EV2 / EV3 read securely with Wavelynx or customer keys.' },
        leaf_universal: { s: 'yes', n: 'Out of the box, no configuration.' },
        leaf_enterprise: { s: 'config', n: 'Requires a custom configuration file with the organization keys.' },
        mobile_wavelynx: { s: 'config', n: 'Requires the Wavelynx mobile configuration.' },
        wallet_wavelynx: { s: 'config', n: 'Listed as supported with custom configuration.' },
        aliro: { s: 'verify', n: 'Announced as Aliro compatible; the Wavelynx Aliro wallet credential was described as in development.' }
      },
      variants: [
        { id: 'wavelynx-apex-summit', name: 'Wavelynx APEX Summit (125 kHz + 13.56 MHz)', examples: 'APEX AX-10-S, AX-15-S, AX-20-S, AX-25-S',
          aliases: 'AX-10 AX-15 AX-20 AX-25', bands: ['125', 'hf', 'ble'],
          support: {
            prox_hid: { s: 'yes', n: 'HID FSK formats up to 37 bits.' },
            prox_em: { s: 'config', n: 'Requires custom output configuration.' },
            prox_indala: { s: 'no', n: 'Wavelynx states Indala cannot be read.' },
            leaf_verified: { s: 'yes' }
          } },
        { id: 'wavelynx-apex-ascent', name: 'Wavelynx APEX Ascent (13.56 MHz only)', examples: 'APEX AX-10-A, AX-15-A, AX-20-A, AX-25-A',
          aliases: 'AX-10 AX-15 AX-20 AX-25', bands: ['hf', 'ble'],
          support: { leaf_verified: { s: 'yes' } } },
        { id: 'wavelynx-ethos', name: 'Wavelynx Ethos with 125 kHz (end of life Dec 31, 2026)', examples: 'Ethos ET10, ET20, ET25 with 125 kHz',
          aliases: 'ET10 ET20 ET25 7WS', bands: ['125', 'hf', 'ble'],
          support: {
            prox_hid: { s: 'yes', n: 'HID FSK formats.' },
            prox_em: { s: 'config', n: 'Requires custom output configuration.' },
            prox_indala: { s: 'no', n: 'Wavelynx states Indala cannot be read.' },
            prox_awid: { s: 'config', n: 'Requires firmware 2.4.0 or later.' },
            prox_casi: { s: 'yes' },
            aliro: { s: 'verify', n: 'Announced, but Ethos reaches end of life on December 31, 2026. APEX is the successor.' }
          } },
        { id: 'wavelynx-ethos-hf', name: 'Wavelynx Ethos 13.56 MHz only (end of life Dec 31, 2026)', examples: 'Ethos ET10, ET20, ET25 without 125 kHz',
          aliases: 'ET10 ET20 ET25 2WS', bands: ['hf', 'ble'],
          support: { aliro: { s: 'verify', n: 'Announced, but Ethos reaches end of life on December 31, 2026. APEX is the successor.' } } }
      ] },

    // ---------------- STid ----------------
    { id: 'stid', group: 'STid', ecosystem: 'stid', osdp: 'yes', sources: ['stid'],
      support: {
        mifare_classic: { s: 'config', n: 'Serial number or secured sector read depending on configuration and model.' },
        mifare_plus: { s: 'yes' },
        desfire_ev1: { s: 'yes' },
        desfire: { s: 'yes', n: 'EV3 adds Secure Messaging and Proximity Check.' },
        iclass_legacy: { s: 'verify', n: 'Some Architect models read iCLASS by serial number only.' },
        mobile_stid: { s: 'yes' }
      },
      variants: [
        { id: 'stid-architect-blue', name: 'STid Architect Blue (13.56 MHz + Bluetooth)', examples: 'Architect Blue ARCS-B-BT series, Touchscreen, Biometrics',
          aliases: 'ARCS ARC', bands: ['hf', 'ble'] },
        { id: 'stid-architect-blue-hybrid', name: 'STid Architect Blue Hybrid (125 kHz + 13.56 MHz + Bluetooth)', examples: 'Architect Blue Hybrid / Multi-Prox',
          aliases: 'ARCS Multi-Prox', bands: ['125', 'hf', 'ble'],
          support: {
            prox_hid: { s: 'yes' },
            prox_em: { s: 'verify', n: 'EM42xx and EM4x50 are listed. EM4100 / EM4102 is not named explicitly.' },
            prox_indala: { s: 'config', n: 'Listed for 26-bit and 27-bit Wiegand formats only.' },
            prox_awid: { s: 'yes' }
          } }
      ] },

    // ---------------- Farpointe ----------------
    { id: 'farpointe-pyramid', group: 'Farpointe Data', ecosystem: 'farpointe', osdp: 'verify', sources: ['farpointe'], bands: ['125'],
      aliases: 'P-300 P-500 P-530 P-640 P-710 P-900 Keri',
      support: {
        prox_pyramid: { s: 'yes' },
        prox_hid: { s: 'no', n: 'Requires a factory "-H" model.' },
        prox_awid: { s: 'no', n: 'Requires a factory "-A" model.' },
        prox_indala: { s: 'verify', n: 'Listed as optional by a third party; not confirmed by Farpointe.' }
      },
      variants: [
        { id: 'farpointe-pyramid-reader', name: 'Farpointe Pyramid reader (Pyramid format)', examples: 'P-300, P-500, P-640, P-900' },
        { id: 'farpointe-pyramid-h', name: 'Farpointe Pyramid reader, HID-compatible (-H)', examples: 'P-300-H, P-500-H, P-640-H',
          aliases: 'P-300-H', support: { prox_hid: { s: 'yes', n: 'Factory "-H" model.' } } },
        { id: 'farpointe-pyramid-a', name: 'Farpointe Pyramid reader, AWID-compatible (-A)', examples: 'P-300-A, P-500-A',
          aliases: 'P-300-A', support: { prox_awid: { s: 'yes', n: 'Factory "-A" model.' } } },
        { id: 'farpointe-pyramid-ha', name: 'Farpointe Pyramid reader, HID + AWID (-H-A)', examples: 'P-300-H-A, P-500-H-A',
          aliases: 'P-300-H-A', support: { prox_hid: { s: 'yes' }, prox_awid: { s: 'yes' } } }
      ] },
    { id: 'farpointe-delta', name: 'Farpointe Delta smart card reader', group: 'Farpointe Data', examples: 'Delta3, Delta5, Delta64',
      aliases: 'Delta3 Delta5 Delta64 OSDP', bands: ['hf'], ecosystem: 'farpointe', osdp: 'config', sources: ['farpointe'],
      support: {
        desfire_ev1: { s: 'yes' },
        desfire: { s: 'yes', n: 'EV2 confirmed. EV3 support varies by source; confirm on the datasheet.' }
      } },
    { id: 'farpointe-conekt', group: 'Farpointe Data', ecosystem: 'farpointe', osdp: 'yes', sources: ['farpointe'],
      support: {
        mifare_classic: { s: 'config', n: 'Listed on the datasheet. Serial number versus secured read is not stated.' },
        desfire_ev1: { s: 'yes' },
        desfire: { s: 'yes', n: 'Newer material lists EV2 / EV3.' },
        mobile_conekt: { s: 'yes' }
      },
      variants: [
        { id: 'farpointe-conekt-reader', name: 'Farpointe Conekt reader (13.56 MHz + Bluetooth)', examples: 'CSR-35L, CSR-6.2L, CSR-6.4L',
          aliases: 'CSR-35L CSR-6.2L CSR-6.4L', bands: ['hf', 'ble'] },
        { id: 'farpointe-conekt-prox', name: 'Farpointe Conekt reader with 125 kHz', examples: 'CSR-35P, DE2-125',
          aliases: 'CSR-35P DE2-125', bands: ['125', 'hf', 'ble'],
          support: { 'prox_hid|prox_pyramid': { s: 'verify', n: '125 kHz is present, but supported formats are not confirmed.' } } }
      ] },

    // ---------------- Allegion / Schlage ----------------
    { id: 'schlage-mt', group: 'Allegion / Schlage', bands: ['125', 'hf'], ecosystem: 'schlage', sources: ['schlage'],
      support: {
        prox_hid: { s: 'yes', n: 'Up to 37 bits.' },
        prox_awid: { s: 'yes', n: 'Up to 42 bits.' },
        'iclass_legacy|iclass_elite|iclass_se_std|iclass_se_elite': { s: 'csn' },
        'mifare_classic|mifare_plus|desfire_ev1|desfire': { s: 'csn', n: 'Other brands are read by serial number. Schlage-programmed credentials are read securely.' },
        leaf_enterprise: { s: 'config', n: 'Listed as a LEAF custom DESFire configuration.' },
        schlage_card: { s: 'yes' }
      },
      variants: [
        { id: 'schlage-mt-reader', name: 'Schlage MT multi-technology reader', examples: 'MT11 mullion, MT15 single gang, MTK15 keypad',
          aliases: 'MT11 MT15 MTK15', osdp: 'verify' },
        { id: 'schlage-mtb-reader', name: 'Schlage MTB mobile-enabled reader', examples: 'MTB11 mullion, MTB15 single gang, MTKB15 keypad',
          aliases: 'MTB11 MTB15 MTKB15', bands: ['125', 'hf', 'ble'], osdp: 'yes',
          support: { mobile_schlage: { s: 'yes' }, wallet_schlage: { s: 'yes' } } }
      ] },

    // ---------------- Cloud platforms ----------------
    { id: 'verkada', group: 'Verkada', bands: ['125', 'hf', 'ble'], ecosystem: 'verkada', platform: 'Verkada access controllers', osdp: 'verify', sources: ['verkada'],
      support: {
        prox_hid: { s: 'yes', n: 'H10301 26-bit, H10302 / H10304 37-bit, and Corporate 1000 35-bit listed.' },
        prox_indala: { s: 'no', n: 'Verkada states Indala is not supported; use a third-party reader.' },
        'iclass_legacy|iclass_elite|iclass_se_std|iclass_se_elite|seos_std|seos_elite': { s: 'no', n: 'Verkada states iCLASS is not supported on Verkada readers.' },
        'mifare_classic|desfire_ev1|desfire': { s: 'csn', n: 'Third-party cards are read by serial number.' },
        mobile_verkada: { s: 'yes' }
      },
      variants: [
        { id: 'verkada-ad34', name: 'Verkada AD34 / AD64 reader', examples: 'AD34, AD64 keypad', aliases: 'AD34 AD64', osdp: 'yes',
          support: { verkada_card: { s: 'yes' }, wallet_verkada: { s: 'yes' } } },
        { id: 'verkada-reader', name: 'Verkada AD31 / AD32 / AD33 reader', examples: 'AD31, AD32, AD33', aliases: 'AD31 AD32 AD33',
          support: { verkada_card: { s: 'verify', n: 'Secure reading of Verkada cards is documented for the AD34 / AD64.' }, wallet_verkada: { s: 'no', n: 'Apple Wallet is not supported on these models.' } } }
      ] },
    { id: 'alta-reader', name: 'Avigilon Alta (Openpath) Smart Reader', group: 'Avigilon Alta', examples: 'Smart Reader v2, Smart Keypad Reader v2, Video Reader Pro',
      aliases: 'Openpath OP-R2X OP-RKP OP-VID', bands: ['125', 'hf', 'ble'], ecosystem: 'alta', platform: 'Avigilon Alta controllers', osdp: 'verify', sources: ['alta'],
      support: {
        prox_hid: { s: 'verify', n: 'Older datasheets list HID Proximity; the current datasheet lists Avigilon prox cards.' },
        iclass_legacy: { s: 'verify', n: 'Avigilon support documentation conflicts on iCLASS.' },
        'seos_std|seos_elite': { s: 'no', n: 'Avigilon states Seos will not function natively.' },
        mifare_classic: { s: 'csn', n: 'Enrolled as "Mifare Fast (CSN)".' },
        'desfire_ev1|desfire': { s: 'csn', n: 'Third-party DESFire is read by serial number only.' },
        alta_card: { s: 'yes' },
        mobile_alta: { s: 'yes' },
        wallet_alta: { s: 'config', n: 'Mullion Smart Reader v2, Standard Smart Keypad Reader v2, and video readers made after June 2023.' }
      } },
    { id: 'brivo-reader', name: 'Brivo Smart Reader', group: 'Brivo', examples: 'AX-R5, AX-R10, AX-R15, AX-R20, AX-R25',
      aliases: 'AX-R5 AX-R10 AX-R15 AX-R20 AX-R25', bands: ['125', 'hf', 'ble'], ecosystem: 'brivo', osdp: 'yes', sources: ['brivo'],
      support: {
        prox_hid: { s: 'verify', n: 'Brivo lists legacy 125 kHz proximity without naming formats.' },
        'mifare_classic|desfire_ev1|desfire': { s: 'csn', n: 'Serial number reading is disabled when Brivo Wallet Key is enabled.' },
        leaf_universal: { s: 'verify', n: 'Brivo cards use the LEAF file structure; reading third-party LEAF Universal credentials is not confirmed.' },
        brivo_card: { s: 'yes' },
        mobile_brivo: { s: 'yes' },
        wallet_brivo: { s: 'yes' }
      } },
    { id: 'bluediamond-reader', name: 'LenelS2 BlueDiamond reader', group: 'LenelS2', examples: 'BlueDiamond mobile and multi-technology readers',
      aliases: 'Lenel S2 OnGuard', bands: ['125', 'hf', 'ble'], ecosystem: 'lenels2', osdp: 'yes', sources: ['lenels2'],
      support: {
        'prox_hid|prox_awid|prox_casi': { s: 'yes' },
        iclass_legacy: { s: 'yes', n: 'Standard keys only.' },
        iclass_elite: { s: 'no', n: 'LenelS2 states Elite keys are not supported.' },
        'iclass_se_std|iclass_se_elite|seos_std|seos_elite': { s: 'no', n: 'LenelS2 states iCLASS SE and Seos are not supported.' },
        mifare_classic: { s: 'config', n: 'Listed. Serial number versus secured read is not stated.' },
        desfire_ev1: { s: 'config', n: 'Listed. Serial number versus secured read is not stated.' },
        desfire: { s: 'config', n: 'EV2 listed; the 2025 brochure adds EV3. Serial number versus secured read is not stated.' },
        mobile_bluediamond: { s: 'yes' },
        wallet_lenels2: { s: 'config', n: 'Requires OnGuard 8.2 or later, the cloud connector, and supported reader firmware. North America.' }
      } },
    { id: 'identiv-ts', name: 'Identiv uTrust TS reader', group: 'Identiv', examples: 'uTrust TS series',
      aliases: 'Hirsch uTrust TS', bands: ['hf'], ecosystem: 'identiv', osdp: 'yes', sources: ['identiv'],
      support: {
        iclass_legacy: { s: 'csn' },
        'mifare_classic|desfire_ev1|desfire': { s: 'csn', n: 'Older ordering guides list serial number reads. Confirm for current models.' }
      } },
    { id: 'paxton', group: 'Paxton', bands: ['125', 'hf', 'ble'], ecosystem: 'paxton', osdp: 'verify', sources: ['paxton'],
      support: {
        paxton_token: { s: 'yes' },
        prox_em: { s: 'yes', n: 'Serial number of EM4100 / EM4102.' },
        mifare_classic: { s: 'csn', n: 'Serial number, with some models also reading user memory.' },
        'desfire_ev1|desfire': { s: 'csn' }
      },
      variants: [
        { id: 'paxton10-reader', name: 'Paxton10 reader', examples: 'Paxton10 readers and keypad readers', aliases: 'Paxton 10',
          platform: 'Paxton10 controllers',
          support: { prox_hid: { s: 'yes' }, mobile_paxton: { s: 'config', n: 'Paxton10 v3.3 or later.' } } },
        { id: 'paxton-net2-reader', name: 'Paxton Net2 reader', examples: 'Net2 proximity and MIFARE readers', aliases: 'Net2 P50',
          platform: 'Net2 controllers (some models offer Wiegand output)',
          support: {
            prox_hid: { s: 'config', n: 'HID-capable Net2 models only. Readers switched to Wiegand output stop reading Paxton and EM tokens.' },
            mobile_paxton: { s: 'config', n: 'Net2 with smartphone credentials enabled.' }
          } }
      ] },
    { id: 'elatec-secustos', name: 'ELATEC TWN4 Secustos reader', group: 'ELATEC', examples: 'TWN4 Secustos SG30',
      aliases: 'SG30 Allegion', bands: ['125', 'hf', 'ble'], ecosystem: 'elatec', osdp: 'yes', sources: ['elatec'],
      support: {
        'pkoc_nfc|pkoc_ble': { s: 'config', n: 'Listed by ELATEC among supported credentials. Confirm firmware and configuration.' },
        leaf_universal: { s: 'config', n: 'Listed by ELATEC among supported credentials. Confirm configuration.' },
        aliro: { s: 'verify', n: 'Listed by ELATEC; confirm certification status.' }
      } },

    // ---------------- Hirsch (Identiv) ----------------
    { id: 'hirsch-ts-scramblepad', group: 'Hirsch (Identiv)', ecosystem: 'identiv', sources: ['hirsch'],
      aliases: 'Hirsch ScramblePad TS uTrust 8332 8352 8336 8356 Velocity DIGI*TRAC Mx',
      support: {
        piv: { s: 'yes', n: 'On the GSA FIPS 201 approved list. Full certificate checks require Hirsch controllers and the FICAM models.' },
        'mifare_classic|desfire_ev1|desfire': { s: 'config', n: 'Listed by Hirsch. Confirm whether the reader reads a secured application or only the serial number.' }
      },
      variants: [
        { id: 'hirsch-ts-scramblepad-hflf', name: 'Hirsch TS ScramblePad (13.56 MHz + 125 kHz)', examples: '8332, 8336 (with contact slot)', aliases: '8332 8336 HF/LF', bands: ['125', 'hf'], osdp: 'config',
          support: { 'prox_hid|prox_indala|prox_casi|prox_awid': { s: 'yes', n: '125 kHz formats listed for HF/LF models.' } } },
        { id: 'hirsch-ts-scramblepad-hf', name: 'Hirsch TS ScramblePad (13.56 MHz only)', examples: '8352, 8356 (with contact slot)', aliases: '8352 8356 HF', bands: ['hf'], osdp: 'config' }
      ] },
    { id: 'hirsch-scramblefactor', name: 'Hirsch ScrambleFactor', group: 'Hirsch (Identiv)', examples: 'SF.1 (8400, 8410), SF.3 with fingerprint (8403, 8413)',
      aliases: 'ScrambleFactor SF.1 SF.3 touchscreen biometric', bands: ['125', 'hf'], ecosystem: 'identiv', osdp: 'verify', sources: ['hirsch'],
      support: {
        piv: { s: 'yes', n: 'Built for federal high-assurance and multi-factor use.' },
        'prox_hid|prox_indala|prox_casi|prox_awid': { s: 'config', n: 'HF/LF models (8410, 8413) only.' }
      } },
    { id: 'hirsch-scrambleprox', name: 'Hirsch ScrambleProx (legacy)', group: 'Hirsch (Identiv)', examples: 'DS47L-SPX, DS47L-SPX-I',
      aliases: 'ScramblePad DS47L SPX', bands: ['125'], ecosystem: 'identiv', osdp: 'no', sources: ['hirsch'],
      support: {
        prox_hid: { s: 'config', n: 'DS47L-SPX models.' },
        prox_indala: { s: 'config', n: 'DS47L-SPX-I models.' }
      } },

    // ---------------- Kantech ----------------
    { id: 'kantech-ioprox-reader', name: 'Kantech ioProx reader (125 kHz)', group: 'Kantech', examples: 'P225XSF, P325XSF, P225KPXSF, P325KPXSF, P600',
      aliases: 'ioProx XSF W26 P225 P325 P600 Johnson Controls Tyco', bands: ['125'], ecosystem: 'kantech', osdp: 'verify', sources: ['kantech'],
      support: {
        prox_kantech: { s: 'yes', n: 'XSF output works only with Kantech EntraPass systems; W26 models output 26-bit Wiegand.' },
        prox_hid: { s: 'verify', n: 'Not confirmed. ioProx uses its own 125 kHz modulation.' }
      } },
    { id: 'kantech-iosmart', group: 'Kantech', ecosystem: 'kantech', sources: ['kantech'],
      aliases: 'ioSmart KT-MUL KT-SG Johnson Controls Tyco',
      support: {
        kantech_iosmart: { s: 'yes', n: 'Encrypted read with Kantech AES-128 keys.' },
        'mifare_classic|mifare_plus|desfire_ev1': { s: 'csn', n: 'Kantech lists third-party MIFARE and DESFire cards as serial number reads.' },
        desfire: { s: 'verify', n: 'DESFire EV2 / EV3 support not confirmed.' }
      },
      variants: [
        { id: 'kantech-iosmart-sc', name: 'Kantech ioSmart reader (13.56 MHz only)', examples: 'KT-MUL-SC, KT-SG-SC', aliases: 'SC', bands: ['hf'], osdp: 'verify' },
        { id: 'kantech-iosmart-mt', name: 'Kantech ioSmart multi-technology reader (with 125 kHz)', examples: 'KT-MUL-MT, KT-SG-MT, KT-SG-MT-KP', aliases: 'MT KP', bands: ['125', 'hf'], osdp: 'verify',
          support: { prox_kantech: { s: 'yes' }, prox_hid: { s: 'yes', n: 'Common formats such as 26-bit and Corporate 1000.' } } },
        { id: 'kantech-iosmart-gen2', name: 'Kantech ioSmart second generation (Bluetooth, OSDP)', examples: 'KT-MUL-MT2, KT-SG-MT2, KT-SG-MT-KP2, KT-MUL-SC2', aliases: 'MT2 SC2 KP2 SmartTap', bands: ['125', 'hf', 'ble'], osdp: 'yes',
          support: {
            mobile_kantech: { s: 'yes' },
            prox_kantech: { s: 'config', n: 'MT2 models only.' },
            prox_hid: { s: 'config', n: 'MT2 models only, common formats.' }
          } }
      ] },

    // ---------------- Generic ----------------
    { id: 'other-prox-reader', name: 'Other-brand 125 kHz proximity reader', group: 'Other', examples: 'Single-technology EM, Indala, or AWID readers',
      bands: ['125'], ecosystem: null, osdp: 'verify', sources: [], support: {} },
    { id: 'open-smart-reader', name: 'Other-brand 13.56 MHz smart reader', group: 'Other', examples: 'Readers built on open MIFARE and DESFire standards',
      bands: ['hf'], ecosystem: null, osdp: 'verify', sources: [],
      support: {
        mifare_classic: { s: 'yes' },
        'desfire_ev1|desfire': { s: 'config', n: 'Must be configured with the site application and keys. Out of the box many read only the serial number.' }
      } }
  ];

  // ---------------------------------------------------------------------------
  // Expansion helpers
  // ---------------------------------------------------------------------------
  function merge(a, b) {
    var out = {};
    [a, b].forEach(function (src) { Object.keys(src || {}).forEach(function (k) { out[k] = src[k]; }); });
    return out;
  }

  // Split "a|b" keys into one entry per technology. Later keys win.
  function expandSupport(table) {
    var out = {};
    Object.keys(table || {}).forEach(function (key) {
      key.split('|').forEach(function (t) { out[t] = table[key]; });
    });
    return out;
  }

  function expandFamilies(list) {
    var readers = [];
    list.forEach(function (fam) {
      var base = expandSupport(fam.support);
      var variants = fam.variants || [fam];
      variants.forEach(function (v) {
        var support = merge(base, v === fam ? {} : expandSupport(v.support));
        Object.keys(support).forEach(function (k) { if (support[k] === null) delete support[k]; });
        readers.push({
          id: v.id,
          name: v.name || fam.name,
          group: fam.group,
          examples: v.examples || fam.examples || '',
          aliases: [fam.aliases, v === fam ? '' : v.aliases].filter(Boolean).join(' '),
          bands: v.bands || fam.bands,
          ecosystem: fam.ecosystem,
          platform: v.platform || fam.platform || null,
          osdp: v.osdp || fam.osdp,
          sources: fam.sources || [],
          support: support
        });
      });
    });
    return readers;
  }

  var readers = expandFamilies(families);

  // Dual-technology bridge credentials that exist for credentials-first migrations.
  var bridgeCards = {
    prox_hid: ['iclass_legacy', 'iclass_se_std', 'seos_std', 'desfire']
  };

  // Shown in the "Sources" list. Research citations first, then manufacturer documents.
  var sources = {
    prox: { label: '125 kHz proximity cloning has been widely demonstrated since at least 2007 with the open-source Proxmark platform and later low-cost handheld cloners.' },
    mifare2008: { label: 'Garcia et al., "Dismantling MIFARE Classic," ESORICS 2008.' },
    iclass2010: { label: 'Meriac and Plötz, "Heart of Darkness: exploring the uncharted backwaters of HID iCLASS security," 27th Chaos Communication Congress, 2010.' },
    iclass2012: { label: 'Garcia, de Koning Gans, Verdult, and Meriac, "Dismantling iClass and iClass Elite," ESORICS 2012.' },
    desfire2011: { label: 'Oswald and Paar, "Breaking Mifare DESFire MF3ICD40: Power Analysis and Templates in the Real World," CHES 2011.' },
    hid2024: { label: 'HID Global reader security notification, January 2024.' },
    hid: { label: 'HID Global Readers and Credentials How to Order Guide (PLT-02630) and Signo, iCLASS SE, and multiCLASS SE product information.', url: 'https://www.hidglobal.com/readers-and-credentials-order-guides' },
    wavelynx: { label: 'Wavelynx Credential Compatibility Guide and APEX datasheet, July 2026.', url: 'https://wavelynx.com' },
    stid: { label: 'STid Architect Blue product information.', url: 'https://stid-security.com' },
    farpointe: { label: 'Farpointe Data Pyramid, Delta, and Conekt datasheets.', url: 'https://www.farpointedata.com' },
    schlage: { label: 'Schlage readers and credentials compatibility guide and MT / MTB reader datasheets.', url: 'https://commercial.schlage.com' },
    verkada: { label: 'Verkada supported card formats and reader datasheets.', url: 'https://help.verkada.com/access-control/installation/badge-reader-support/supported-card-formats' },
    alta: { label: 'Avigilon Alta Smart Reader datasheet and reader card compatibility documentation.', url: 'https://support.avigilon.com/s/article/Openpath-Reader-Card-Compatibility?language=en_US' },
    brivo: { label: 'Brivo Smart Readers and Unified Credential datasheets.', url: 'https://resources.brivo.com' },
    lenels2: { label: 'LenelS2 BlueDiamond brochure (May 2025) and datasheet.', url: 'https://www.lenels2.com' },
    identiv: { label: 'Identiv uTrust TS reader datasheet and ordering guide.', url: 'https://www.identiv.com' },
    hirsch: { label: 'Hirsch (Identiv) TS ScramblePad, ScramblePad SC, ScrambleFactor, and DIGI*TRAC reader family datasheets.', url: 'https://www.hirschsecure.com' },
    kantech: { label: 'Kantech ioProx and ioSmart product guide (2018) and ioSmart second-generation datasheets.', url: 'https://www.kantech.com' },
    paxton: { label: 'Paxton reader product pages and datasheets.', url: 'https://www.paxton-access.com' },
    elatec: { label: 'ELATEC TWN4 Secustos reader series.', url: 'https://www.elatec-rfid.com/en-us/product-detail/twn4-secustos-reader-series' },
    leaf: { label: 'LEAF Community and LEAF Universal specifications.', url: 'https://www.leaf-community.com' },
    pkoc: { label: 'PSIA PKOC Core, NFC, and BLE specifications, version 2.0.1, August 2026.', url: 'https://psialliance.org' },
    aliro: { label: 'Connectivity Standards Alliance, "Introducing Aliro 1.0," February 26, 2026.', url: 'https://csa-iot.org/newsroom/introducing-aliro-1-0-a-unified-standard-to-transform-the-access-control-ecosystem/' },
    wallet: { label: 'Apple, "Add an employee badge to Apple Wallet," and Google Wallet corporate badge documentation.', url: 'https://support.apple.com/119901' }
  };

  var data = {
    version: '0.3.0',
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
