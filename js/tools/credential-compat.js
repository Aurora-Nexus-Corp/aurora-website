/*
 * Credential & Reader Compatibility - logic engine (PROTOTYPE)
 *
 * Pure functions over CredentialData. No DOM access, so the same file runs in the
 * browser (window.CredentialCompat) and in Node for tests (require()).
 */
(function (root) {
  'use strict';

  var STATUS_RANK = { no: 0, verify: 1, csn: 2, config: 3, yes: 4 };
  var STATUS_LABEL = {
    yes: 'Compatible',
    config: 'Compatible with configuration',
    csn: 'Reads serial number only',
    verify: 'Unconfirmed - check the datasheet',
    no: 'Not compatible'
  };
  var BAND_NAME = { '125': '125 kHz', hf: '13.56 MHz', ble: 'Bluetooth' };

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function accepted(status) {
    return STATUS_RANK[status] >= STATUS_RANK.csn;
  }

  // Resolve a reader's support for a technology: explicit entry, else rules.
  function techSupport(data, reader, tech) {
    var entry = reader.support[tech];
    if (entry) return { s: entry.s, n: entry.n || '' };
    var t = data.technologies[tech];
    if (reader.bands.indexOf(t.band) === -1) {
      return { s: 'no', n: 'This reader has no ' + BAND_NAME[t.band] + ' radio.' };
    }
    if (t.ecosystem && reader.ecosystem && t.ecosystem !== reader.ecosystem) {
      return { s: 'no', n: 'This credential works only with its own vendor ecosystem.' };
    }
    return { s: 'verify', n: 'Not confirmed in the sources we reviewed. Check the reader datasheet.' };
  }

  // Risk of a technology as this reader uses it. A serial-number-only read is
  // never better than high risk, because serial numbers are not protected.
  function riskAt(data, tech, status) {
    var base = data.technologies[tech].risk;
    if (status === 'csn' && data.riskLevels[base].rank < data.riskLevels.high.rank) return 'high';
    return base;
  }

  function riskRank(data, tech) {
    return data.riskLevels[data.technologies[tech].risk].rank;
  }

  function techNames(data, techs) {
    var names = techs.map(function (t) { return data.technologies[t].name; });
    if (names.length <= 2) return names.join(' and ');
    return names.slice(0, -1).join(', ') + ', and ' + names[names.length - 1];
  }

  function union(a, b) {
    return a.concat(b.filter(function (t) { return a.indexOf(t) === -1; }));
  }

  /**
   * Can this reader read this credential, and what does that mean for security?
   */
  function checkCompatibility(data, credentialId, readerId) {
    var cred = byId(data.credentials, credentialId);
    var reader = byId(data.readers, readerId);
    if (!cred || !reader) return null;

    var matches = cred.techs.map(function (tech) {
      var sup = techSupport(data, reader, tech);
      return { tech: tech, name: data.technologies[tech].name, status: sup.s, note: sup.n, risk: riskAt(data, tech, sup.s) };
    });

    var status = matches.reduce(function (best, m) {
      return STATUS_RANK[m.status] > STATUS_RANK[best] ? m.status : best;
    }, 'no');

    var acceptedMatches = matches.filter(function (m) { return accepted(m.status); });
    var acceptedTechs = acceptedMatches.map(function (m) { return m.tech; });
    function mRank(m) { return data.riskLevels[m.risk].rank; }
    var warnings = [];
    var checks = [];

    // Effective clone risk: an attacker copies the weakest technology the reader will accept.
    var effectiveRisk = null;
    if (acceptedMatches.length) {
      var weakestM = acceptedMatches.reduce(function (a, b) { return mRank(b) > mRank(a) ? b : a; });
      var strongestM = acceptedMatches.reduce(function (a, b) { return mRank(b) < mRank(a) ? b : a; });
      var weakest = weakestM.tech, strongest = strongestM.tech;
      effectiveRisk = weakestM.risk;

      acceptedMatches.filter(function (m) { return m.status === 'csn'; }).forEach(function (m) {
        warnings.push({
          level: 'error',
          text: 'This reader reads only the serial number of the ' + m.name + ' card, not its protected data. Serial numbers are not secret and can be copied onto inexpensive blank cards, so the card\'s own security does not help here.'
        });
      });

      if (weakest !== strongest) {
        warnings.push({
          level: 'warning',
          text: 'This card carries ' + weakestM.name + ' as well as ' + strongestM.name +
            ', and this reader can accept both. Until ' + weakestM.name +
            ' is disabled on the reader, the card is only as hard to clone as its weakest technology.'
        });
      } else if (weakestM.status !== 'csn' && mRank(weakestM) >= data.riskLevels.high.rank) {
        warnings.push({
          level: 'error',
          text: 'This pairing works, but it relies on ' + weakestM.name +
            ', which is ' + data.riskLevels[weakestM.risk].label.toLowerCase() + ' risk. Plan an upgrade path.'
        });
      }

      // Reader still accepts weak technologies this credential does not use.
      var credIsStrong = mRank(strongestM) <= data.riskLevels.moderate.rank;
      if (credIsStrong) {
        var openLegacy = Object.keys(reader.support).filter(function (t) {
          return reader.support[t].s === 'yes' && cred.techs.indexOf(t) === -1 &&
            riskRank(data, t) >= data.riskLevels.high.rank;
        });
        if (openLegacy.length) {
          warnings.push({
            level: 'warning',
            text: 'This reader class accepts ' + techNames(data, openLegacy) +
              ' by default. If the site no longer issues those cards, disable them on the reader so they cannot be used as a weaker way in.'
          });
        }
      }

      // Keys.
      var keyed = acceptedMatches.filter(function (m) { return m.status !== 'csn' && data.technologies[m.tech].keyed; })
        .map(function (m) { return m.tech; });
      if (keyed.length) {
        checks.push({
          title: 'Keys',
          text: 'Readers must be loaded with the same keys as the cards for ' + techNames(data, keyed) +
            '. Cards programmed with custom or Elite keys will not read on readers left at standard keys, and the reverse.'
        });
      }

      // Secured-data reads that are not confirmed to be more than a serial number read.
      var csnRisk = acceptedMatches.filter(function (m) { return m.status !== 'csn' && data.technologies[m.tech].sectorRead; })
        .map(function (m) { return m.tech; });
      if (csnRisk.length) {
        warnings.push({
          level: 'warning',
          text: 'Confirm the system reads a secured application on the ' + techNames(data, csnRisk) +
            ' card, not just its serial number (CSN / UID). Serial numbers can be imitated, which removes most of the card\'s security.'
        });
      }
    }

    if (status === 'verify') {
      warnings.push({
        level: 'info',
        text: 'Support for this combination varies by model and firmware, and we have not confirmed it. Check the reader datasheet before quoting.'
      });
    }

    if (status !== 'no') {
      checks.push({
        title: 'Card format',
        text: 'The access control panel and software must support the card\'s data format (bit length), such as 26-bit H10301 or a 35-bit or longer corporate format.'
      });

      var wiring = {
        yes: 'This reader class supports OSDP. Use OSDP Secure Channel rather than Wiegand so card data cannot be captured on the wire.',
        config: 'OSDP is available on many models in this class. Confirm the model, and use OSDP Secure Channel rather than Wiegand where the panel supports it.',
        verify: 'Confirm whether this model supports OSDP. Wiegand wiring sends card data unencrypted and can be intercepted at the reader.',
        no: 'This reader class typically uses Wiegand, which sends card data unencrypted and can be intercepted at the reader.'
      };
      checks.push({ title: 'Reader wiring', text: wiring[reader.osdp] || wiring.verify });

      if (reader.platform) {
        checks.push({ title: 'Platform', text: 'This reader is designed to work with ' + reader.platform + ', not with third-party access control panels.' });
      }
    }

    return {
      credential: cred,
      reader: reader,
      status: status,
      statusLabel: STATUS_LABEL[status],
      matches: matches,
      acceptedTechs: acceptedTechs,
      effectiveRisk: effectiveRisk,
      warnings: warnings,
      checks: checks
    };
  }

  function findBridgeCard(data, legacyTech, targetTech) {
    for (var i = 0; i < data.credentials.length; i++) {
      var t = data.credentials[i].techs;
      if (t.length === 2 && t.indexOf(legacyTech) !== -1 && t.indexOf(targetTech) !== -1) return data.credentials[i];
    }
    return null;
  }

  /**
   * Plan a move from the current credential + reader to a target credential + reader.
   * Returns a recommended strategy, ordered steps, and every option considered with its reason.
   */
  function planMigration(data, input) {
    var cur = checkCompatibility(data, input.currentCredential, input.currentReader);
    var tgt = checkCompatibility(data, input.targetCredential, input.targetReader);
    if (!cur || !tgt) return null;

    var sameCred = input.currentCredential === input.targetCredential;
    var sameReader = input.currentReader === input.targetReader;
    var curCred = cur.credential, tgtCred = tgt.credential, curReader = cur.reader, tgtReader = tgt.reader;
    var notes = [];

    if (sameCred && sameReader) {
      return { strategy: 'none', title: 'Nothing to migrate', summary: 'The current and target setups are the same.', steps: [], options: [], notes: notes, current: cur, target: tgt };
    }

    if (tgt.status === 'no') {
      return {
        strategy: 'blocked', title: 'Target combination does not work',
        summary: tgtReader.name + ' cannot read ' + tgtCred.name + '. Choose a different target reader or credential.',
        steps: [], options: [], notes: notes, current: cur, target: tgt
      };
    }
    if (tgt.status === 'verify') {
      notes.push({ level: 'info', text: 'The target combination is unconfirmed for this reader class. Verify on the datasheet before committing to the plan.' });
    }

    if (cur.effectiveRisk && tgt.effectiveRisk &&
        data.riskLevels[tgt.effectiveRisk].rank >= data.riskLevels[cur.effectiveRisk].rank) {
      notes.push({
        level: 'warning',
        text: 'The target is not lower risk than today (' + data.riskLevels[cur.effectiveRisk].label + ' now, ' +
          data.riskLevels[tgt.effectiveRisk].label + ' after). Consider a stronger target credential.'
      });
    }

    var legacyTechs = curCred.techs.filter(function (t) { return tgtCred.techs.indexOf(t) === -1; });
    var legacyNames = legacyTechs.length ? techNames(data, legacyTechs) : 'the legacy technology';
    var formatStep = {
      title: 'Confirm the panel and card formats',
      text: 'Make sure the access control panel and software support the new card format alongside the current one, and decide how cardholder records will hold both card numbers during the transition.'
    };
    var osdpStep = (tgtReader.osdp === 'yes' || tgtReader.osdp === 'config') && !sameReader
      ? ' Wire the new readers with OSDP Secure Channel where the panel supports it.' : '';
    var closeStep = {
      title: 'Close the legacy path',
      text: 'Revoke the old cards and disable ' + legacyNames + ' on every reader. Until this step is done, the site still carries the old clone risk.'
    };

    // Option feasibility.
    var oldOnNewReader = sameReader ? cur : checkCompatibility(data, input.currentCredential, input.targetReader);
    var newOnOldReader = sameCred ? cur : checkCompatibility(data, input.targetCredential, input.currentReader);
    var readersFirstOk = !sameReader && accepted(oldOnNewReader.status);
    var credsFirstDirectOk = !sameCred && accepted(newOnOldReader.status);

    var bridge = null;
    if (!sameCred && !sameReader && !credsFirstDirectOk) {
      cur.acceptedTechs.forEach(function (legacy) {
        if (bridge || !data.bridgeCards[legacy]) return;
        tgt.acceptedTechs.forEach(function (target) {
          if (bridge || data.bridgeCards[legacy].indexOf(target) === -1) return;
          bridge = { legacy: legacy, target: target, card: findBridgeCard(data, legacy, target) };
        });
      });
    }
    var credsFirstOk = credsFirstDirectOk || !!bridge;

    function conditions(result) {
      return result.matches.filter(function (m) { return m.status === 'csn' || (m.status === 'config' && m.note); })
        .map(function (m) {
          return m.name + ': ' + (m.status === 'csn' ? 'read by serial number only, which does not protect the transition. ' : '') + (m.note || '');
        });
    }

    // Single-dimension changes.
    if (sameCred) {
      notes.push({ level: 'warning', text: 'The credential is not changing, so card clone risk stays the same. Replacing readers alone does not make the cards harder to copy.' });
      return {
        strategy: 'readers-only', title: 'Readers only', current: cur, target: tgt, notes: notes, options: [],
        summary: 'Cards stay the same. Replace readers door by door; ' + tgtReader.name + ' reads the existing cards.',
        steps: [
          formatStep,
          { title: 'Replace readers', text: 'Replace readers with ' + tgtReader.name + ' configured for ' + techNames(data, tgt.acceptedTechs) + '. Existing cards keep working at every replaced door.' + osdpStep }
        ]
      };
    }
    if (sameReader) {
      if (!credsFirstDirectOk) {
        return {
          strategy: 'blocked', title: 'Current readers cannot read the new credential', current: cur, target: tgt, notes: notes, options: [],
          summary: curReader.name + ' cannot read ' + tgtCred.name + '. Choose a target reader that can.', steps: []
        };
      }
      return {
        strategy: 'credentials-only', title: 'Credentials only', current: cur, target: tgt, notes: notes, options: [],
        summary: 'Readers stay. Configure them for the new credential, reissue cards, then switch off the old technology.',
        steps: [
          formatStep,
          { title: 'Configure readers', text: 'Enable ' + techNames(data, newOnOldReader.acceptedTechs) + ' on the existing readers and load the site keys if the new cards use custom keys.' },
          { title: 'Issue new credentials', text: 'Issue ' + tgtCred.name + ' to cardholders. Old and new cards work side by side during the changeover.' },
          closeStep
        ]
      };
    }

    var options = [
      {
        id: 'readers-first', name: 'Readers first', feasible: readersFirstOk,
        reason: readersFirstOk
          ? tgtReader.name + ' can read today\'s ' + curCred.name + ', so cards keep working as each door is replaced.'
          : tgtReader.name + ' cannot read today\'s ' + curCred.name + ', so people would be locked out of replaced doors until they have new cards.'
      },
      {
        id: 'credentials-first', name: 'Credentials first', feasible: credsFirstOk,
        reason: credsFirstDirectOk
          ? 'Today\'s ' + curReader.name + ' can already read ' + tgtCred.name + ', so new cards work before any reader is replaced.'
          : bridge
            ? 'Dual-technology cards carrying ' + techNames(data, [bridge.legacy, bridge.target]) + ' work on today\'s readers and on the new readers.'
            : 'Today\'s readers cannot read the new credential, and no common dual-technology card bridges the two.'
      },
      {
        id: 'all-at-once', name: 'All at once', feasible: true,
        reason: 'Always possible, but every door and every cardholder in an area must change in the same window.'
      }
    ];

    var strategy, title, summary, steps;
    if (readersFirstOk) {
      strategy = 'readers-first'; title = 'Readers first (recommended)';
      summary = 'Replace readers first, configured to read both old and new cards. Then reissue cards and switch off the old technology.';
      steps = [
        formatStep,
        { title: 'Replace readers', text: 'Replace readers with ' + tgtReader.name + ' configured to read ' + techNames(data, union(oldOnNewReader.acceptedTechs, tgt.acceptedTechs)) + ' during the transition. Existing cards keep working at every replaced door.' + osdpStep },
        { title: 'Issue new credentials', text: 'Once all readers are replaced, issue ' + tgtCred.name + ' to cardholders. Every door already reads them.' },
        closeStep
      ];
      conditions(oldOnNewReader).forEach(function (c) {
        notes.push({ level: 'warning', text: 'Readers first depends on this: ' + c });
      });
      if (credsFirstOk) {
        notes.push({ level: 'info', text: 'Credentials first would also work here. Readers first is recommended because reader replacement is a project the integrator schedules and controls, while card reissue depends on reaching every cardholder, which is easier once every door already reads the new card.' });
      }
    } else if (credsFirstOk) {
      strategy = 'credentials-first'; title = 'Credentials first (recommended)';
      if (credsFirstDirectOk) {
        conditions(newOnOldReader).forEach(function (c) {
          notes.push({ level: 'warning', text: 'Credentials first depends on this: ' + c });
        });
        summary = 'Issue the new credentials first. Today\'s readers already read them, so readers can be replaced afterward without lockouts.';
        steps = [
          formatStep,
          { title: 'Issue new credentials', text: 'Issue ' + tgtCred.name + ' to cardholders. Today\'s ' + curReader.name + ' reads them using ' + techNames(data, newOnOldReader.acceptedTechs) + '.' },
          { title: 'Replace readers', text: 'Replace readers with ' + tgtReader.name + ' configured for ' + techNames(data, tgt.acceptedTechs) + '.' + osdpStep },
          closeStep
        ];
      } else {
        var bridgeName = bridge.card ? bridge.card.name : 'Dual-technology cards with ' + techNames(data, [bridge.legacy, bridge.target]);
        summary = 'Issue dual-technology bridge cards first. They work on today\'s readers and the new ones, so readers can then be replaced without lockouts.';
        steps = [
          formatStep,
          { title: 'Issue bridge cards', text: 'Issue ' + bridgeName + (bridge.card ? ' credentials' : '') + ' to all cardholders. Today\'s readers read the ' + data.technologies[bridge.legacy].name + ' side, so nothing changes at the door yet.' },
          { title: 'Replace readers', text: 'Replace readers with ' + tgtReader.name + ' configured for ' + data.technologies[bridge.target].name + '.' + osdpStep },
          {
            title: 'Close the legacy path',
            text: 'Disable ' + data.technologies[bridge.legacy].name + ' on every reader and revoke the old cards. Until this step is done, the bridge cards are only as hard to clone as their ' + data.technologies[bridge.legacy].name + ' side. Single-technology ' + tgtCred.name + ' cards can replace the bridge cards through normal attrition.'
          }
        ];
      }
    } else {
      strategy = 'all-at-once'; title = 'All at once, by area';
      summary = 'There is no overlap between the old and new setups, so each door and its cardholders must change together. Phase the cutover by building or zone.';
      steps = [
        formatStep,
        { title: 'Pre-enroll new credentials', text: 'Enroll ' + tgtCred.name + ' in the access control system before cutover so cards are ready to hand out.' },
        { title: 'Cut over by area', text: 'For each building or zone, replace readers with ' + tgtReader.name + ' and hand out new cards to the people who use those doors in the same visit.' + osdpStep },
        { title: 'Plan for people who cross zones', text: 'People who use doors in more than one zone may need to carry both old and new cards until the last area is cut over.' },
        { title: 'Retire the old system', text: 'After the last area is cut over, revoke all old cards.' }
      ];
    }

    return { strategy: strategy, title: title, summary: summary, steps: steps, options: options, notes: notes, current: cur, target: tgt };
  }

  var api = {
    STATUS_LABEL: STATUS_LABEL,
    techSupport: techSupport,
    checkCompatibility: checkCompatibility,
    planMigration: planMigration
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CredentialCompat = api;
  }
})(typeof window !== 'undefined' ? window : this);
