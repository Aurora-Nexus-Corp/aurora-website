/*
 * Identify your reader - catalog of physical reader models.
 *
 * Appearance fields are filled only where a manufacturer document, datasheet,
 * or distributor listing supported them. A missing field means "not confirmed",
 * and the filter treats it as a possible match rather than excluding the reader.
 *
 *   shape:    mullion | wall | square | large
 *   colors:   black | gray | white | beige | silver
 *   led:      bar | ring | dots | single | three | pair   (ledAlt: further matches)
 *   features: keypad | fingerprint | touchscreen | camera | button | glass
 *   compat:   reader ids in credential-data.js, one per configuration
 *   photo:    optional image path; shown instead of the drawing when present
 */
(function (root) {
  'use strict';
  var readers = [
  {
    "id": "hid-proxpoint-plus",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID ProxPoint Plus",
    "models": "6005, 6008",
    "shape": "mullion",
    "size": "3.1 x 1.7 in, a small mullion",
    "colors": [
      "gray",
      "black",
      "white",
      "beige"
    ],
    "led": "single",
    "ledNote": "One status light, normally red and flashing green on a read. Position on the face not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/6005",
    "summary": "A small 125 kHz proximity reader for door frames. It reads only HID Prox cards, which are easy to copy.",
    "recognize": [
      "Shorter than most mullion readers, about 3 inches tall.",
      "Sold in charcoal gray, black, white, and beige.",
      "Part numbers start with 6005 (Wiegand) or 6008 (clock and data)."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/hid-proximity/6005",
      "https://www.barcodesinc.com/hid/part-6005bkb00.htm",
      "https://www.barcodesinc.com/hid/part-6005bwb00.htm",
      "https://adiglobaldistribution.co.uk/Product/6005BGB00"
    ]
  },
  {
    "id": "hid-miniprox",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID MiniProx",
    "models": "5365, 5368",
    "shape": "mullion",
    "size": "6.0 x 1.7 in",
    "colors": [
      "gray",
      "beige",
      "black",
      "white"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/5365",
    "summary": "A tall, narrow 125 kHz proximity reader with a built-in beeper. Reads HID Prox cards only.",
    "recognize": [
      "About 6 inches tall and 1.7 inches wide, noticeably longer than the ProxPoint Plus.",
      "Sold in charcoal gray, beige, black, and white.",
      "Part numbers start with 5365 or 5368."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/hid-proximity/5365",
      "https://www.barcodesinc.com/media/pdf/HID/miniprox-5365.pdf",
      "https://www.securityinformed.com/hid-miniprox-5365-5368-technical-details.html",
      "https://www.adiglobaldistribution.co.uk/Product/5365EWT00"
    ]
  },
  {
    "id": "hid-thinline-ii",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID ThinLine II",
    "models": "5395, 5398",
    "shape": "wall",
    "size": "4.7 x 3.0 x 0.68 in, very thin",
    "colors": [
      "white",
      "beige",
      "gray",
      "black"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/5395",
    "summary": "A thin, light-switch-plate style 125 kHz proximity reader. Reads HID Prox cards only.",
    "recognize": [
      "Very thin, under 0.7 inches deep, and about the size of a light switch cover.",
      "Two cover designs (Classic and Designer) in white, beige, charcoal gray, and black.",
      "Part numbers start with 5395 or 5398."
    ],
    "sources": [
      "https://www3.hidglobal.com/products/readers/hid-proximity/5395",
      "https://www.barcodesinc.com/media/pdf/Keyscan/hid5395.pdf",
      "https://www.shi.com/product/20220364/HID-ThinLine-II-5395",
      "https://www.securityinformed.com/hid-thinline-ii-5395-5398-technical-details.html"
    ]
  },
  {
    "id": "hid-proxpro",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID ProxPro",
    "models": "5355",
    "shape": "square",
    "size": "5 x 5 in",
    "colors": [
      "gray",
      "beige"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/5355",
    "summary": "A large, square 125 kHz proximity reader with a longer read range of about 8 inches. Reads HID Prox cards only.",
    "recognize": [
      "A 5 inch square, bigger than a light switch plate.",
      "Charcoal gray or beige.",
      "Part numbers start with 5355A."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/hid-proximity/5355",
      "https://tech.napcosecurity.com/techlibrary/downloadfile/id/1606",
      "https://www.barcodesinc.com/hid/part-5355agn00.htm",
      "https://www.cdw.com/product/hid-proxpro-5355-rf-proximity-reader-sia-26-bit-wiegand/1986165"
    ]
  },
  {
    "id": "hid-proxpro-keypad",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID ProxPro with keypad",
    "models": "5355 keypad (5355AGK00, 5355ABK00)",
    "shape": "square",
    "size": "5 x 5 in",
    "colors": [
      "gray",
      "beige"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/5355-keypad",
    "summary": "The 5 inch square ProxPro with a 12-key keypad. Reads HID Prox cards only.",
    "recognize": [
      "A 5 inch square reader with a 12-key keypad.",
      "Charcoal gray or beige.",
      "A \"K\" in the part number suffix marks the keypad model."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/hid-proximity/5355-keypad",
      "https://jmac.com/HID_5355AGK00_p/HID-5355AGK00.htm",
      "https://www.barcodesinc.com/hid/part-5355agk00.htm",
      "https://www.adiglobaldistribution.pr/Product/HU-5355ABK00"
    ]
  },
  {
    "id": "hid-proxpro-ii",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID ProxPro II",
    "models": "5455",
    "shape": "square",
    "size": "5 x 5 in",
    "colors": [
      "gray",
      "black",
      "white"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "summary": "The successor to the ProxPro, in the same 5 inch square footprint. Reads HID Prox cards only.",
    "recognize": [
      "Same 5 inch square footprint as the ProxPro 5355, so the part number on the label is the surest way to tell them apart.",
      "Charcoal gray, black, or white.",
      "Part numbers start with 5455."
    ],
    "sources": [
      "https://www.barcodesinc.com/hid/proxpro-ii-5455.htm",
      "https://www.barcodesinc.com/hid/part-5455bkn00.htm",
      "https://www.barcodesinc.com/hid/part-5455bwn00.htm",
      "https://www.hidglobal.com/zh-hans/products/5455"
    ]
  },
  {
    "id": "hid-maxiprox",
    "maker": "HID Global",
    "family": "hid-prox",
    "name": "HID MaxiProx",
    "models": "5375",
    "shape": "large",
    "size": "about 12 x 12 in",
    "colors": [
      "gray"
    ],
    "ledNote": "Status light normally red, flashing green on a read. Position not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/hid-proximity/5375",
    "summary": "A long-range 125 kHz proximity reader for vehicle gates and parking, with a read range of several feet.",
    "recognize": [
      "A large square panel, about 12 inches on a side, usually on a pole or wall at a gate.",
      "Charcoal gray.",
      "Part numbers start with 5375."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/hid-proximity/5375",
      "https://www.barcodesinc.com/media/pdf/Keyscan/hid5375.pdf",
      "https://www.adiglobaldistribution.us/Product/CQ-HID5375",
      "https://buildings.honeywell.com/ca/en/products/by-category/access-control/readers-and-keypads/card-readers/maxiprox-5375-card-reader"
    ]
  },
  {
    "id": "hid-iclass-r10",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID iCLASS R10 (original)",
    "models": "6100",
    "shape": "mullion",
    "size": "4.1 x 1.9 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Steady red by default, green on access. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS"
    ],
    "features": [],
    "compat": [
      {
        "id": "iclass-legacy-reader",
        "label": "Original iCLASS, standard keys"
      },
      {
        "id": "iclass-legacy-elite-reader",
        "label": "Original iCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "An original iCLASS 13.56 MHz mullion reader, replaced by the iCLASS SE R10. Original iCLASS security has been publicly broken.",
    "recognize": [
      "Same size as the iCLASS SE R10, so look for an \"iCLASS SE\" label. Without one, it is likely the original.",
      "Black or gray.",
      "Part numbers start with 6100."
    ],
    "sources": [
      "https://www.barcodesinc.com/hid/r10-6100.htm/page=2/",
      "https://www.paxton-access.com/wp-content/uploads/2019/04/HID-iClass-reader.pdf"
    ]
  },
  {
    "id": "hid-iclass-r30",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID iCLASS R30 (original)",
    "models": "6110",
    "shape": "square",
    "size": "3.3 x 3.3 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Red and green status light. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS"
    ],
    "features": [],
    "compat": [
      {
        "id": "iclass-legacy-reader",
        "label": "Original iCLASS, standard keys"
      },
      {
        "id": "iclass-legacy-elite-reader",
        "label": "Original iCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "A square original iCLASS reader sized for European and Asian back boxes. Uncommon in North America.",
    "recognize": [
      "A small 3.3 inch square.",
      "Black or gray.",
      "Part numbers start with 6110."
    ],
    "sources": [
      "https://www.securityinformed.com/hid-r30-technical-details.html",
      "https://ixtenso.com/technology/r30-reader.html",
      "https://www.identisys.com/products/product-details/hid-iclass-and-multiclass-13-56-mhz-readers"
    ]
  },
  {
    "id": "hid-iclass-r40",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID iCLASS R40 (original)",
    "models": "6120",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Red and green status light. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS"
    ],
    "features": [],
    "compat": [
      {
        "id": "iclass-legacy-reader",
        "label": "Original iCLASS, standard keys"
      },
      {
        "id": "iclass-legacy-elite-reader",
        "label": "Original iCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "An original iCLASS reader sized to cover a US single-gang box.",
    "recognize": [
      "Light-switch-plate size, the same footprint as the iCLASS SE R40.",
      "Black or gray.",
      "Part numbers start with 6120."
    ],
    "sources": [
      "https://www.barcodesinc.com/media/pdf/Keyscan/hid_r40.pdf",
      "https://www.barcodesinc.com/hid/iclass-r40-6120.htm",
      "https://www.barcodesinc.com/hid/part-6120ckt0000.htm"
    ]
  },
  {
    "id": "hid-iclass-rk40",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID iCLASS RK40 (original)",
    "models": "6130",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Red and green status light. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "iclass-legacy-reader",
        "label": "Original iCLASS, standard keys"
      },
      {
        "id": "iclass-legacy-elite-reader",
        "label": "Original iCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "An original iCLASS reader with a 12-key keypad.",
    "recognize": [
      "Light-switch-plate size with a 3 x 4 keypad.",
      "Black or gray.",
      "Part numbers start with 6130."
    ],
    "sources": [
      "https://www.hidglobal.com/products/rk40-0",
      "https://www.barcodesinc.com/hid/iclass-rk40-6130.htm",
      "https://www.barcodesinc.com/hid/part-6130bkn000000.htm"
    ]
  },
  {
    "id": "hid-multiclass-rp40",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID multiCLASS RP40 (original)",
    "models": "6125",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Red and green status light. Position not confirmed.",
    "markings": [
      "HID",
      "multiCLASS"
    ],
    "features": [],
    "compat": [
      {
        "id": "multiclass-legacy-reader",
        "label": "Original multiCLASS, standard keys"
      },
      {
        "id": "multiclass-legacy-elite-reader",
        "label": "Original multiCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "An original multiCLASS reader that reads both 125 kHz proximity and original iCLASS cards.",
    "recognize": [
      "Same footprint as the iCLASS R40.",
      "Black or gray.",
      "Part numbers start with 6125."
    ],
    "sources": [
      "https://www.barcodesinc.com/hid/part-6125bkn0000.htm",
      "https://www.barcodesinc.com/hid/part-6125cgn0000.htm",
      "https://old.galaxysys.com/data/docs/1408477704_fips_201.pdf"
    ]
  },
  {
    "id": "hid-multiclass-rpk40",
    "maker": "HID Global",
    "family": "hid-iclass",
    "name": "HID multiCLASS RPK40 (original)",
    "models": "6136",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Red and green status light. Position not confirmed.",
    "markings": [
      "HID",
      "multiCLASS"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "multiclass-legacy-reader",
        "label": "Original multiCLASS, standard keys"
      },
      {
        "id": "multiclass-legacy-elite-reader",
        "label": "Original multiCLASS, Elite keys"
      }
    ],
    "status": "discontinued",
    "summary": "An original multiCLASS reader with a keypad, reading 125 kHz proximity and original iCLASS cards.",
    "recognize": [
      "Light-switch-plate size with a 12-key keypad.",
      "Black or gray.",
      "Part numbers start with 6136."
    ],
    "sources": [
      "https://www.adiglobal.cz/iiWWW/docs.nsf/all/8992AFCBF6C7F2EAC1257A19005866B3/$FILE/iClass_RP15_RP40_RPK40_rev.C - Datasheet_EN.pdf"
    ]
  },
  {
    "id": "hid-iclass-se-r10",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID iCLASS SE R10 / R15",
    "models": "R10 (900N), R15 (910N), SE Express R10",
    "shape": "mullion",
    "size": "R10 4.1 x 1.9 in; R15 6.0 x 1.9 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. It can also show amber and blue. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS SE"
    ],
    "features": [],
    "compat": [
      {
        "id": "iclass-se-reader",
        "label": "iCLASS SE, standard keys"
      },
      {
        "id": "iclass-se-elite-reader",
        "label": "iCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/iclass-se/r10",
    "summary": "HID's 13.56 MHz mullion reader for iCLASS SE, Seos, and other secure credentials. The R15 is the taller version.",
    "recognize": [
      "Same size and shape as the original iCLASS reader it replaced. HID identifies SE readers by a blue HID label that reads \"iCLASS SE\" or \"multiCLASS SE\".",
      "Black.",
      "Part numbers start with 900N (R10) or 910N (R15)."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/iclass-se/r10",
      "https://www.hidglobal.com/products/iclass-se-express-r10",
      "https://ipvm.com/reports/new-software-houses-biggest-controller",
      "https://www.eos.com.au/pub/media/doc/hid/UserGuide_HID-SEOS-R10-Express.pdf"
    ]
  },
  {
    "id": "hid-iclass-se-r40",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID iCLASS SE R40",
    "models": "920N",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS SE"
    ],
    "features": [],
    "compat": [
      {
        "id": "iclass-se-reader",
        "label": "iCLASS SE, standard keys"
      },
      {
        "id": "iclass-se-elite-reader",
        "label": "iCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/iclass-se/r40",
    "summary": "HID's single-gang 13.56 MHz reader for iCLASS SE, Seos, and other secure credentials.",
    "recognize": [
      "Same size and shape as the original iCLASS reader it replaced. HID identifies SE readers by a blue HID label that reads \"iCLASS SE\" or \"multiCLASS SE\".",
      "Black.",
      "Part numbers start with 920N."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/iclass-se/r40",
      "https://www.cdwg.com/product/hid-iclass-r40-se-contactless-smart-card-reader-wall-switch-black/5768044",
      "https://ipvm.com/reports/new-software-houses-biggest-controller"
    ]
  },
  {
    "id": "hid-iclass-se-rk40",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID iCLASS SE RK40",
    "models": "921N",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. Position not confirmed.",
    "markings": [
      "HID",
      "iCLASS SE"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "iclass-se-reader",
        "label": "iCLASS SE, standard keys"
      },
      {
        "id": "iclass-se-elite-reader",
        "label": "iCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/iclass-se/rk40",
    "summary": "The iCLASS SE R40 with a 12-key keypad.",
    "recognize": [
      "Same size and shape as the original iCLASS reader it replaced. HID identifies SE readers by a blue HID label that reads \"iCLASS SE\" or \"multiCLASS SE\".",
      "Black, with a 3 x 4 keypad.",
      "Part numbers start with 921N."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/iclass-se/rk40",
      "https://www.adiglobaldistribution.us/Product/HU-921NTNNKP",
      "https://www.shi.com/product/33361579/HID-iCLASS-SE-RK40-Access-control-terminal"
    ]
  },
  {
    "id": "hid-multiclass-se-rp10",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID multiCLASS SE RP10 / RP15",
    "models": "RP10 (900P), RP15 (910P)",
    "shape": "mullion",
    "size": "RP10 4.1 x 1.9 in; RP15 6.0 x 1.9 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. Position not confirmed.",
    "markings": [
      "HID",
      "multiCLASS SE"
    ],
    "features": [],
    "compat": [
      {
        "id": "multiclass-se-reader",
        "label": "multiCLASS SE, standard keys"
      },
      {
        "id": "multiclass-se-elite-reader",
        "label": "multiCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/multiclass-se/rp10",
    "summary": "The multiCLASS version of the iCLASS SE mullion reader. It adds 125 kHz proximity, which keeps easy-to-copy cards working.",
    "recognize": [
      "Looks the same as the iCLASS SE R10 / R15. The label reads \"multiCLASS SE\" instead of \"iCLASS SE\".",
      "Black.",
      "Part numbers start with 900P (RP10) or 910P (RP15)."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/multiclass-se/rp10",
      "https://m.cdw.com/product/hid-multiclass-se-rp10-contactless-smart-card-reader/6028333",
      "https://www.hidglobal.com/products/rp15",
      "https://cdw.com/product/hid-multiclass-se-rp15-access-control-terminal-black/3120240"
    ]
  },
  {
    "id": "hid-multiclass-se-rp40",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID multiCLASS SE RP40",
    "models": "920P",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. Position not confirmed.",
    "markings": [
      "HID",
      "multiCLASS SE"
    ],
    "features": [],
    "compat": [
      {
        "id": "multiclass-se-reader",
        "label": "multiCLASS SE, standard keys"
      },
      {
        "id": "multiclass-se-elite-reader",
        "label": "multiCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/multiclass-se/rp40",
    "summary": "The multiCLASS version of the iCLASS SE R40. It adds 125 kHz proximity.",
    "recognize": [
      "Looks the same as the iCLASS SE R40. The label reads \"multiCLASS SE\".",
      "Black.",
      "Part numbers start with 920P."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/multiclass-se/rp40",
      "https://www.idwholesaler.com/media/brochures/920PTNNEK00000.pdf",
      "https://www.shi.com/product/27494711/HID-multiCLASS-SE-RP40"
    ]
  },
  {
    "id": "hid-multiclass-se-rpk40",
    "maker": "HID Global",
    "family": "hid-se",
    "name": "HID multiCLASS SE RPK40",
    "models": "921P",
    "shape": "wall",
    "size": "4.8 x 3.3 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A light bar, red by default and green on a read. Position not confirmed.",
    "markings": [
      "HID",
      "multiCLASS SE"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "multiclass-se-reader",
        "label": "multiCLASS SE, standard keys"
      },
      {
        "id": "multiclass-se-elite-reader",
        "label": "multiCLASS SE, Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/multiclass-se/rpk40",
    "summary": "The multiCLASS SE reader with a 12-key keypad. It reads 125 kHz proximity as well as secure 13.56 MHz credentials.",
    "recognize": [
      "Looks the same as the iCLASS SE RK40. The label reads \"multiCLASS SE\".",
      "Black, with a 3 x 4 keypad.",
      "Part numbers start with 921P."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/multiclass-se/rpk40",
      "https://www.shi.com/product/26920282/HID-multiCLASS-SE-RPK40",
      "https://knowledge.blub0x.com/Datasheets/Readers/HID/iCLASS_SE®/multiCLASS_SE®_Readers/RPK40"
    ]
  },
  {
    "id": "hid-signo-20",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo 20",
    "models": "20NKS, 20TKS",
    "shape": "mullion",
    "size": "4.8 x 1.8 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar with configurable colors. Position not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [],
    "compat": [
      {
        "id": "signo-reader",
        "label": "Standard keys, Standard profile (with 125 kHz)"
      },
      {
        "id": "signo-seos-reader",
        "label": "Standard keys, Seos profile"
      },
      {
        "id": "signo-elite-reader",
        "label": "Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/signo/20",
    "summary": "HID's current mullion reader. Reads Seos, iCLASS SE, and mobile and wallet credentials, and can be ordered with 125 kHz.",
    "recognize": [
      "A glossy face set in a silver trim baseplate.",
      "Black or white.",
      "Part numbers start with 20NKS or 20TKS."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/signo/20",
      "https://www.cemsys.com/images/uploads/products/CEM-Pacs-Signo-Reader-Family-DS.pdf",
      "https://www.csd.com.au/ts1714996086/attachments/ProductAttachmentGroup/1/HID%20Signo%20Reader%20Datasheet.pdf",
      "https://xscontrols.com/hid-signo-20-reader-review/"
    ]
  },
  {
    "id": "hid-signo-20k",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo 20K",
    "models": "20KNKS, 20KTKS",
    "shape": "mullion",
    "size": "4.8 x 1.8 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar with configurable colors. Position not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "signo-reader",
        "label": "Standard keys, Standard profile (with 125 kHz)"
      },
      {
        "id": "signo-seos-reader",
        "label": "Standard keys, Seos profile"
      },
      {
        "id": "signo-elite-reader",
        "label": "Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/signo/20k",
    "summary": "The Signo 20 with a touch keypad in the same narrow housing.",
    "recognize": [
      "A narrow reader with a 2 x 6 touch-sensitive keypad. A narrow reader with a keypad is usually a Signo 20K.",
      "Silver trim baseplate, black or white.",
      "Part numbers start with 20KNKS or 20KTKS."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/signo/20k",
      "https://www.cemsys.com/images/uploads/products/CEM-Pacs-Signo-Reader-Family-DS.pdf",
      "https://www.adiglobaldistribution.us/Product/HU-20KNKS000"
    ]
  },
  {
    "id": "hid-signo-40",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo 40",
    "models": "40NKS, 40TKS",
    "shape": "wall",
    "size": "4.8 x 3.2 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar with configurable colors. Position not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [],
    "compat": [
      {
        "id": "signo-reader",
        "label": "Standard keys, Standard profile (with 125 kHz)"
      },
      {
        "id": "signo-seos-reader",
        "label": "Standard keys, Seos profile"
      },
      {
        "id": "signo-elite-reader",
        "label": "Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/signo/40",
    "summary": "HID's current single-gang reader. Reads Seos, iCLASS SE, and mobile and wallet credentials, and can be ordered with 125 kHz.",
    "recognize": [
      "Light-switch-plate size with a silver trim baseplate.",
      "Black or white.",
      "Part numbers start with 40NKS or 40TKS."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/signo/40",
      "https://www.cemsys.com/images/uploads/products/CEM-Pacs-Signo-Reader-Family-DS.pdf",
      "https://www.cdwg.com/product/hid-signo-40-mullion-mount-seos-card-reader-black/6941000"
    ]
  },
  {
    "id": "hid-signo-40k",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo 40K",
    "models": "40KNKS, 40KTKS",
    "shape": "wall",
    "size": "4.8 x 3.2 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar with configurable colors. Position not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "signo-reader",
        "label": "Standard keys, Standard profile (with 125 kHz)"
      },
      {
        "id": "signo-seos-reader",
        "label": "Standard keys, Seos profile"
      },
      {
        "id": "signo-elite-reader",
        "label": "Elite keys"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/signo/40k",
    "summary": "The Signo 40 with a touch keypad.",
    "recognize": [
      "A 3 x 4 touch-sensitive keypad with no physical buttons.",
      "Silver trim baseplate, black or white.",
      "Part numbers start with 40KNKS or 40KTKS."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/signo/40k",
      "https://assaabloy.com/tr/en/products/access-control/wired-solutions/hid/readers/signo-readers/40k",
      "https://www.cemsys.com/images/uploads/products/CEM-Pacs-Signo-Reader-Family-DS.pdf"
    ]
  },
  {
    "id": "hid-signo-25b",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo Biometric 25B",
    "models": "25BNKS",
    "shape": "mullion",
    "size": "8.0 x 2.0 x 2.2 in, tall and deep",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "signo-hf-reader",
        "label": "Signo, 13.56 MHz"
      }
    ],
    "url": "https://www.hidglobal.com/products/readers/signo/25b",
    "summary": "A Signo card reader with a fingerprint sensor, for doors that need two factors.",
    "recognize": [
      "Much taller and deeper than other Signo readers, about 8 inches tall.",
      "A fingerprint sensor below the card reading area.",
      "Black with a silver bracket."
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/signo/25b",
      "https://www.jdsecurity.com.au/wp-content/uploads/hid-signo-biometric-reader-25b-datasheet.pdf",
      "https://www.shi.com/product/45219190/HID-Signo-25B-Bluetooth-RF-proximity-reader-SMART-card-fingerprint-reader"
    ]
  },
  {
    "id": "hid-signo-decor-30",
    "maker": "HID Global",
    "family": "hid-signo",
    "name": "HID Signo Decor Reader 30",
    "models": "Decor 30",
    "shape": "square",
    "size": "3.6 x 3.6 in glass face",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "HID",
      "Signo"
    ],
    "features": [
      "glass"
    ],
    "compat": [
      {
        "id": "signo-hf-reader",
        "label": "Signo, 13.56 MHz"
      }
    ],
    "url": "https://www.hidglobal.com/products/signo-decor-reader-30",
    "summary": "A flush, square glass-faced Signo reader for design-focused spaces. Sold mainly in Europe and Asia.",
    "recognize": [
      "A square glass face that sits almost flat against the wall.",
      "Black or white glass with silver trim.",
      "Uncommon in North America."
    ],
    "sources": [
      "https://www.hidglobal.com/products/signo-decor-reader-30",
      "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/55423707/hid-global-hid-introduces-signo-decor-reader-for-design-focused-spaces",
      "https://securitybrief.co.uk/story/hid-launches-signo-decor-reader-for-design-led-spaces"
    ]
  },
  {
    "id": "wavelynx-ethos-et10",
    "maker": "Wavelynx",
    "family": "wl-ethos",
    "name": "Wavelynx Ethos ET10",
    "models": "ET10",
    "shape": "mullion",
    "size": "5.1 x 1.7 in",
    "colors": [
      "black",
      "beige"
    ],
    "led": "bar",
    "ledNote": "A light bar showing red, green, and amber. Position not confirmed.",
    "markings": [
      "Wavelynx"
    ],
    "features": [],
    "compat": [
      {
        "id": "wavelynx-ethos",
        "label": "Ethos with 125 kHz"
      },
      {
        "id": "wavelynx-ethos-hf",
        "label": "Ethos, 13.56 MHz only"
      }
    ],
    "url": "https://wavelynx.com/products/ethos-readers",
    "status": "eol",
    "summary": "Wavelynx's earlier mullion reader for LEAF, mobile, and wallet credentials. Wavelynx lists end of life on December 31, 2026, with APEX as the successor.",
    "recognize": [
      "Black as standard, beige on request.",
      "About 5 inches tall."
    ],
    "sources": [
      "https://shop.cie-group.com/files/Ethos Reader Datasheet.pdf",
      "https://uploads.vanderbiltindustries.com/general/WL-EN-Ethos-Readers-Datasheet.pdf",
      "https://sourcesecurity.com/news/johnson-controls-introduces-wavelynx-ethos-line-co-2900-ga-co-1515499893-ga-npr.1571232493.html",
      "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Mullion_Reader_ADC-AC-ET10_Installation_Guide"
    ]
  },
  {
    "id": "wavelynx-ethos-et20",
    "maker": "Wavelynx",
    "family": "wl-ethos",
    "name": "Wavelynx Ethos ET20",
    "models": "ET20",
    "shape": "wall",
    "size": "5.1 x 3.25 in",
    "colors": [
      "black",
      "beige"
    ],
    "led": "bar",
    "ledNote": "A light bar showing red, green, and amber. Position not confirmed.",
    "markings": [
      "Wavelynx"
    ],
    "features": [],
    "compat": [
      {
        "id": "wavelynx-ethos",
        "label": "Ethos with 125 kHz"
      },
      {
        "id": "wavelynx-ethos-hf",
        "label": "Ethos, 13.56 MHz only"
      }
    ],
    "url": "https://wavelynx.com/products/ethos-readers",
    "status": "eol",
    "summary": "The single-gang Ethos reader. End of life December 31, 2026.",
    "recognize": [
      "Black as standard, beige on request.",
      "Light-switch-plate size."
    ],
    "sources": [
      "https://shop.cie-group.com/files/Ethos Reader Datasheet.pdf",
      "https://uploads.vanderbiltindustries.com/general/WL-EN-Ethos-Readers-Datasheet.pdf",
      "https://sourcesecurity.com/news/johnson-controls-introduces-wavelynx-ethos-line-co-2900-ga-co-1515499893-ga-npr.1571232493.html",
      "https://support.wavelynx.com/en_US/technical-drawings-and-specifications/et20-technical-drawing"
    ]
  },
  {
    "id": "wavelynx-ethos-et25",
    "maker": "Wavelynx",
    "family": "wl-ethos",
    "name": "Wavelynx Ethos ET25",
    "models": "ET25",
    "shape": "wall",
    "size": "single gang",
    "colors": [
      "black",
      "beige"
    ],
    "led": "bar",
    "ledNote": "A light bar showing red, green, and amber. Position not confirmed.",
    "markings": [
      "Wavelynx"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "wavelynx-ethos",
        "label": "Ethos with 125 kHz"
      },
      {
        "id": "wavelynx-ethos-hf",
        "label": "Ethos, 13.56 MHz only"
      }
    ],
    "url": "https://wavelynx.com/products/ethos-readers",
    "status": "eol",
    "summary": "The single-gang Ethos reader with a keypad. End of life December 31, 2026.",
    "recognize": [
      "Single-gang size with a keypad.",
      "Black as standard, beige on request."
    ],
    "sources": [
      "https://shop.cie-group.com/files/Ethos Reader Datasheet.pdf",
      "https://support.wavelynx.com/en_US/technical-drawings-and-specifications/et25-technical-drawing",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/proximity-access-reader-with-keypad-nfc-ble-apple-wallet_37241.php",
      "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet"
    ]
  },
  {
    "id": "wavelynx-apex-ax10",
    "maker": "Wavelynx",
    "family": "wl-apex",
    "name": "Wavelynx APEX AX-10",
    "models": "AX-10, AX-10-SUMMIT",
    "shape": "mullion",
    "size": "5.25 x 1.8 in",
    "led": "bar",
    "ledNote": "A red, green, and blue light bar at the top of the reader.",
    "markings": [
      "Wavelynx"
    ],
    "features": [],
    "compat": [
      {
        "id": "wavelynx-apex-summit",
        "label": "APEX Summit (adds 125 kHz)"
      },
      {
        "id": "wavelynx-apex-ascent",
        "label": "APEX Ascent (13.56 MHz only)"
      }
    ],
    "url": "https://wavelynx.com/products/apex-access-reader",
    "summary": "Wavelynx's current mullion reader for LEAF, mobile, and wallet credentials. The Summit version adds 125 kHz.",
    "recognize": [
      "A light bar across the top.",
      "Summit and Ascent share the same housing, so check the part number for \"SUMMIT\"."
    ],
    "sources": [
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide",
      "https://shop.cie-group.com/files/Apex Reader Datasheet_no logo (OEM Version).pdf",
      "https://wavelynx.com/products/apex-access-reader",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/apex-ascent-mullion-access-reader-1356mhz-ble-osdp-wallet_37300.php"
    ]
  },
  {
    "id": "wavelynx-apex-ax15",
    "maker": "Wavelynx",
    "family": "wl-apex",
    "name": "Wavelynx APEX AX-15",
    "models": "AX-15, AX-15-SUMMIT",
    "shape": "mullion",
    "size": "5.25 x 1.8 in",
    "led": "bar",
    "ledNote": "A red, green, and blue light bar at the top of the reader.",
    "markings": [
      "Wavelynx"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "wavelynx-apex-summit",
        "label": "APEX Summit (adds 125 kHz)"
      },
      {
        "id": "wavelynx-apex-ascent",
        "label": "APEX Ascent (13.56 MHz only)"
      }
    ],
    "url": "https://wavelynx.com/products/apex-access-reader",
    "summary": "The APEX mullion reader with a keypad.",
    "recognize": [
      "A keypad in a narrow mullion housing, with a light bar across the top."
    ],
    "sources": [
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide",
      "https://shop.cie-group.com/files/Apex Reader Datasheet_no logo (OEM Version).pdf",
      "https://wavelynx.com/products/apex-access-reader"
    ]
  },
  {
    "id": "wavelynx-apex-ax20",
    "maker": "Wavelynx",
    "family": "wl-apex",
    "name": "Wavelynx APEX AX-20",
    "models": "AX-20, AX-20-SUMMIT",
    "shape": "wall",
    "size": "5.25 x 3.3 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "A red, green, and blue light bar at the top of the reader.",
    "markings": [
      "Wavelynx"
    ],
    "features": [],
    "compat": [
      {
        "id": "wavelynx-apex-summit",
        "label": "APEX Summit (adds 125 kHz)"
      },
      {
        "id": "wavelynx-apex-ascent",
        "label": "APEX Ascent (13.56 MHz only)"
      }
    ],
    "url": "https://wavelynx.com/products/apex-access-reader",
    "summary": "The single-gang APEX reader.",
    "recognize": [
      "Light-switch-plate size with a light bar across the top.",
      "Black."
    ],
    "sources": [
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide",
      "https://shop.cie-group.com/files/Apex Reader Datasheet_no logo (OEM Version).pdf",
      "https://wavelynx.com/products/apex-access-reader",
      "https://www.cdw.com/product/wavelynx-apex-ax-20-rfid-proximity-reader-single-gang-black/9136134"
    ]
  },
  {
    "id": "wavelynx-apex-ax25",
    "maker": "Wavelynx",
    "family": "wl-apex",
    "name": "Wavelynx APEX AX-25",
    "models": "AX-25, AX-25-SUMMIT",
    "shape": "wall",
    "size": "5.25 x 3.3 in",
    "led": "bar",
    "ledNote": "A red, green, and blue light bar at the top of the reader.",
    "markings": [
      "Wavelynx"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "wavelynx-apex-summit",
        "label": "APEX Summit (adds 125 kHz)"
      },
      {
        "id": "wavelynx-apex-ascent",
        "label": "APEX Ascent (13.56 MHz only)"
      }
    ],
    "url": "https://wavelynx.com/products/apex-access-reader",
    "summary": "The single-gang APEX reader with a keypad.",
    "recognize": [
      "Single-gang size with a keypad and a light bar across the top."
    ],
    "sources": [
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide",
      "https://shop.cie-group.com/files/Apex Reader Datasheet_no logo (OEM Version).pdf",
      "https://wavelynx.com/products/apex-access-reader",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/apex-ascent-single-gang-keypad-access-reader-1356mhz-ble-osdp-wallet_37303.php"
    ]
  },
  {
    "id": "stid-arc1s",
    "maker": "STid",
    "family": "stid",
    "name": "STid Architect Blue mullion",
    "models": "ARC1S",
    "shape": "mullion",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Two multi-color lights, configurable to many colors. Position not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      },
      {
        "id": "stid-architect-blue-hybrid",
        "label": "Architect Blue Hybrid (adds 125 kHz)"
      }
    ],
    "url": "https://dev-security.stid.com/products/architect-one-blue-mullion/",
    "summary": "STid's modular mullion reader for secure cards and STid Mobile ID.",
    "recognize": [
      "Black or white; the part number includes a color digit (1 black, 2 white).",
      "Custom colors and printed logos are offered, so appearance varies."
    ],
    "sources": [
      "https://www.digitalid.co.uk/media/download/STid Architect Modular MIFARE® Standard Reader Datasheet.pdf",
      "https://cdn.commerce.boschsecurity.com/public/documents/ARC1__Quick_Installation_Guide_all_102635408011.pdf",
      "https://commerce.boschsecurity.com/gb/en/Card-reader-OSDP-mullion/p/F.01U.410.589"
    ]
  },
  {
    "id": "stid-arcs-a",
    "maker": "STid",
    "family": "stid",
    "name": "STid Architect Blue standard",
    "models": "ARCS-A",
    "shape": "wall",
    "size": "about 4.2 x 3.1 in",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Two multi-color lights, configurable to many colors. Position not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      },
      {
        "id": "stid-architect-blue-hybrid",
        "label": "Architect Blue Hybrid (adds 125 kHz)"
      }
    ],
    "url": "https://dev-security.stid.com/products/architect-blue-reader/",
    "summary": "STid's standard modular wall reader for secure cards and STid Mobile ID.",
    "recognize": [
      "Black or white, with custom colors available."
    ],
    "sources": [
      "https://www.digitalid.co.uk/media/download/STid Architect Modular MIFARE® Standard Reader Datasheet.pdf",
      "https://cdn.commerce.boschsecurity.com/public/documents/ARC1__Quick_Installation_Guide_all_102635408011.pdf",
      "https://www.ipsecuritydepot.com/stid-architect-blue-standard-reader-ttl-wiegand-26bits-arcs-r31-a-bt1-3i-1/"
    ]
  },
  {
    "id": "stid-arcs-b",
    "maker": "STid",
    "family": "stid",
    "name": "STid Architect Blue keypad",
    "models": "ARCS-B",
    "shape": "wall",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Two multi-color lights, configurable to many colors. Position not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      },
      {
        "id": "stid-architect-blue-hybrid",
        "label": "Architect Blue Hybrid (adds 125 kHz)"
      }
    ],
    "summary": "The Architect Blue reader with a touch keypad.",
    "recognize": [
      "A touch-sensitive keypad with 12 backlit keys.",
      "Black or white."
    ],
    "sources": [
      "https://www.digitalid.co.uk/media/download/STid Architect Modular MIFARE® Standard Reader Datasheet.pdf",
      "https://cdn.commerce.boschsecurity.com/public/documents/ARC1__Quick_Installation_Guide_all_102635408011.pdf",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/architect-blue-keypad-reader-pre-configured-wiegand-26-bits_37342.php",
      "https://www.digitalid.co.uk/media/download/STid Architect Modular MIFARE® Keypad Reader Datasheet.pdf"
    ]
  },
  {
    "id": "stid-arcs-c",
    "maker": "STid",
    "family": "stid",
    "name": "STid Architect Blue touchscreen",
    "models": "ARCS-C",
    "shape": "wall",
    "size": "5.0 x 3.1 in",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Two multi-color lights, configurable to many colors. Position not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [
      "touchscreen",
      "keypad"
    ],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      },
      {
        "id": "stid-architect-blue-hybrid",
        "label": "Architect Blue Hybrid (adds 125 kHz)"
      }
    ],
    "url": "https://dev-security.stid.com/products/architect-blue-touchscreen/",
    "summary": "The Architect Blue reader with a 2.8 inch color touchscreen that can show a scrambled keypad.",
    "recognize": [
      "A small color touchscreen on the face.",
      "Black or white."
    ],
    "sources": [
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/architect-blue-touchscreen--keypad-reader-scramble-pad-pre-configured-wiegand-26-bits_37343.php",
      "https://www.digitalid.co.uk/media/download/STid Architect Modular MIFARE® Touchscreen Reader Datasheet.pdf"
    ]
  },
  {
    "id": "farpointe-p300",
    "maker": "Farpointe Data",
    "family": "fp-pyramid",
    "name": "Farpointe Pyramid P-300",
    "models": "P-300, P-300-H, also sold by Keri",
    "aliases": "Keri",
    "shape": "mullion",
    "size": "3.2 x 1.7 in",
    "colors": [
      "black",
      "beige"
    ],
    "ledNote": "Red, green, and amber light. Position not confirmed.",
    "markings": [
      "Pyramid"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-pyramid-reader",
        "label": "Pyramid format"
      },
      {
        "id": "farpointe-pyramid-h",
        "label": "HID-compatible (-H)"
      },
      {
        "id": "farpointe-pyramid-a",
        "label": "AWID-compatible (-A)"
      }
    ],
    "summary": "A small 125 kHz proximity mullion reader. The -H version reads HID Prox cards.",
    "recognize": [
      "Ships with both black and off-white snap-on covers.",
      "A suffix on the part number (-H, -A) tells you which card formats it reads."
    ],
    "sources": [
      "https://help.kerisys.com/portal/en/kb/articles/farpointe-reader-specifications",
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/standard-frequency-readers-credentials/rci-125khz-“pyramid”-reader-series--dk_31104",
      "https://cdn.shopify.com/s/files/1/1320/8633/files/P-300H_Data_Sheet.pdf",
      "https://jmac.com/Keri_Systems_P_300H_p/KERI-SYSTEMS-P-300H.htm"
    ]
  },
  {
    "id": "farpointe-p500",
    "maker": "Farpointe Data",
    "family": "fp-pyramid",
    "name": "Farpointe Pyramid P-500",
    "models": "P-500, P-500-H",
    "shape": "wall",
    "size": "4.6 x 3.0 x 0.4 in, very thin",
    "colors": [
      "black",
      "beige"
    ],
    "ledNote": "Red, green, and amber light. Position not confirmed.",
    "markings": [
      "Pyramid"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-pyramid-reader",
        "label": "Pyramid format"
      },
      {
        "id": "farpointe-pyramid-h",
        "label": "HID-compatible (-H)"
      },
      {
        "id": "farpointe-pyramid-a",
        "label": "AWID-compatible (-A)"
      }
    ],
    "summary": "A thin, switch-plate 125 kHz proximity reader.",
    "recognize": [
      "Very thin, about 0.4 inches deep.",
      "Black and off-white snap-on covers."
    ],
    "sources": [
      "https://help.kerisys.com/portal/en/kb/articles/farpointe-reader-specifications",
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/standard-frequency-readers-credentials/rci-125khz-“pyramid”-reader-series--dk_31104",
      "https://www.securityinformed.com/pyramid-series-proximity-p-500-technical-details.html",
      "https://kerisys.com/products/p500-h-reader"
    ]
  },
  {
    "id": "farpointe-p620",
    "maker": "Farpointe Data",
    "family": "fp-pyramid",
    "name": "Farpointe Pyramid P-620",
    "models": "P-620, P-620-H",
    "shape": "mullion",
    "size": "6.1 x 1.8 in",
    "ledNote": "Red, green, and amber light. Position not confirmed.",
    "markings": [
      "Pyramid"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "farpointe-pyramid-reader",
        "label": "Pyramid format"
      },
      {
        "id": "farpointe-pyramid-h",
        "label": "HID-compatible (-H)"
      },
      {
        "id": "farpointe-pyramid-a",
        "label": "AWID-compatible (-A)"
      }
    ],
    "summary": "A 125 kHz proximity reader with a keypad in a narrow mullion housing.",
    "recognize": [
      "A keypad in a narrow housing about 6 inches tall."
    ],
    "sources": [
      "https://dormakaba-res.cloudinary.com/image/upload/v1747326362/dormakaba-prod/1531332440-dormakaba-ead-1771-fs-en-farpointe-p-620-h.pdf",
      "https://help.kerisys.com/portal/en/kb/articles/p-620h-reader-keypad-data-sheet"
    ]
  },
  {
    "id": "farpointe-p640",
    "maker": "Farpointe Data",
    "family": "fp-pyramid",
    "name": "Farpointe Pyramid P-640",
    "models": "P-640, P-640-H",
    "shape": "wall",
    "size": "4.6 x 3.0 in",
    "ledNote": "Red, green, and amber light. Position not confirmed.",
    "markings": [
      "Pyramid"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "farpointe-pyramid-reader",
        "label": "Pyramid format"
      },
      {
        "id": "farpointe-pyramid-h",
        "label": "HID-compatible (-H)"
      },
      {
        "id": "farpointe-pyramid-a",
        "label": "AWID-compatible (-A)"
      }
    ],
    "summary": "A single-gang 125 kHz proximity reader with a keypad.",
    "recognize": [
      "Switch-plate size with a keypad."
    ],
    "sources": [
      "https://kerisys.com/wp-content/uploads/2021/01/P640_TDS.pdf"
    ]
  },
  {
    "id": "farpointe-p900",
    "maker": "Farpointe Data",
    "family": "fp-pyramid",
    "name": "Farpointe Pyramid P-900",
    "models": "P-900, P-900-H",
    "shape": "large",
    "size": "10.5 x 10.5 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Pyramid"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-pyramid-reader",
        "label": "Pyramid format"
      },
      {
        "id": "farpointe-pyramid-h",
        "label": "HID-compatible (-H)"
      },
      {
        "id": "farpointe-pyramid-a",
        "label": "AWID-compatible (-A)"
      }
    ],
    "summary": "A long-range 125 kHz proximity reader, up to about 20 inches, for gates and parking.",
    "recognize": [
      "A large square panel, about 10.5 inches on a side."
    ],
    "sources": [
      "https://dormakaba-res.cloudinary.com/image/upload/v1747326362/dormakaba-prod/1531332671-dormakaba-ead-1773-fs-en-farpointe-p-900h.pdf",
      "https://adiglobaldistribution.pr/Product/CQ-P900H"
    ]
  },
  {
    "id": "farpointe-delta3",
    "maker": "Farpointe Data",
    "family": "fp-delta",
    "name": "Farpointe Delta3",
    "models": "Delta3",
    "shape": "mullion",
    "size": "3.2 x 1.7 in",
    "colors": [
      "black"
    ],
    "ledNote": "Red at idle, with green and amber. Position not confirmed.",
    "markings": [
      "Delta"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-delta",
        "label": "Delta smart card reader"
      }
    ],
    "summary": "A 13.56 MHz smart card mullion reader.",
    "recognize": [
      "Black snap-on cover.",
      "Same small footprint as the Pyramid P-300."
    ],
    "sources": [
      "https://old.galaxysys.com/data/docs/1408468141_Delta3_Datasheet.pdf",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/delta3-high-security-contactless-reader-for-advanced-access-control_37236.php"
    ]
  },
  {
    "id": "farpointe-delta5",
    "maker": "Farpointe Data",
    "family": "fp-delta",
    "name": "Farpointe Delta5",
    "models": "Delta5, Delta5.3",
    "shape": "wall",
    "size": "4.6 x 3.0 x 0.4 in",
    "colors": [
      "black"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Delta"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-delta",
        "label": "Delta smart card reader"
      }
    ],
    "summary": "A thin, single-gang 13.56 MHz smart card reader.",
    "recognize": [
      "Black snap-on cover.",
      "Very thin, about 0.4 inches deep."
    ],
    "sources": [
      "https://shop.cie-group.com/files/Delta5_datasheet.pdf",
      "https://www.smartrdistribution.com/?p=16216"
    ]
  },
  {
    "id": "farpointe-delta64",
    "maker": "Farpointe Data",
    "family": "fp-delta",
    "name": "Farpointe Delta6.4",
    "models": "Delta6.4",
    "shape": "wall",
    "size": "4.6 x 3.0 in",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Delta"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "farpointe-delta",
        "label": "Delta smart card reader"
      }
    ],
    "summary": "A single-gang 13.56 MHz smart card reader with a keypad.",
    "recognize": [
      "Switch-plate size with a keypad.",
      "Black."
    ],
    "sources": [
      "https://www.alphacard.com/media/files/Delta64_TDS.pdf",
      "https://www.smartrdistribution.com/product/farpointe-data-delta-6-4-contactless-smart-card-reader-with-keypad/"
    ]
  },
  {
    "id": "farpointe-csr35l",
    "maker": "Farpointe Data",
    "family": "fp-conekt",
    "name": "Farpointe Conekt CSR-35L",
    "models": "CSR-35L",
    "shape": "mullion",
    "size": "4.7 x 1.7 in",
    "colors": [
      "black"
    ],
    "ledNote": "Blue, red, green, and amber. Position not confirmed.",
    "markings": [
      "Conekt"
    ],
    "features": [],
    "compat": [
      {
        "id": "farpointe-conekt-reader",
        "label": "Conekt (13.56 MHz and Bluetooth)"
      },
      {
        "id": "farpointe-conekt-prox",
        "label": "Conekt with 125 kHz"
      }
    ],
    "summary": "A mobile-ready 13.56 MHz and Bluetooth reader. Ships with an adapter to mount on a single-gang box.",
    "recognize": [
      "Black.",
      "May be mounted on a larger switch-plate adapter, which makes it look like a wall reader."
    ],
    "sources": [
      "https://shop.cie-group.com/files/Farpointe_CSR35L_spec.pdf",
      "https://es.kerisys.com/wp-content/uploads/2021/05/CSR35L_Conekt_TDS.pdf",
      "https://www.adiglobaldistribution.us/product/ZE-CSR35L"
    ]
  },
  {
    "id": "farpointe-csr62l",
    "maker": "Farpointe Data",
    "family": "fp-conekt",
    "name": "Farpointe Conekt CSR-6.2L",
    "models": "CSR-6.2L",
    "shape": "mullion",
    "size": "6.1 x 1.8 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Conekt"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "farpointe-conekt-reader",
        "label": "Conekt (13.56 MHz and Bluetooth)"
      },
      {
        "id": "farpointe-conekt-prox",
        "label": "Conekt with 125 kHz"
      }
    ],
    "summary": "A Conekt reader with a backlit keypad in a narrow housing.",
    "recognize": [
      "Backlit keypad in a mullion-width housing."
    ],
    "sources": [
      "https://shop.cie-group.com/files/CSR62L-64L_Conekt_TDS - copy.pdf",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/mullion-mount-mobile-ready-contactless-smartcard-reader-and-keypad_37226.php"
    ]
  },
  {
    "id": "farpointe-csr64l",
    "maker": "Farpointe Data",
    "family": "fp-conekt",
    "name": "Farpointe Conekt CSR-6.4L",
    "models": "CSR-6.4L",
    "shape": "wall",
    "size": "4.6 x 3.0 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Conekt"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "farpointe-conekt-reader",
        "label": "Conekt (13.56 MHz and Bluetooth)"
      },
      {
        "id": "farpointe-conekt-prox",
        "label": "Conekt with 125 kHz"
      }
    ],
    "summary": "A single-gang Conekt reader with a backlit keypad.",
    "recognize": [
      "Backlit keypad, switch-plate size."
    ],
    "sources": [
      "https://shop.cie-group.com/files/CSR62L-64L_Conekt_TDS - copy.pdf",
      "https://cdn.adiglobaldistribution.us/pim/Original/10059/RU-CSR64L_Product%20Data%20Sheet.pdf"
    ]
  },
  {
    "id": "keri-ms3000",
    "maker": "Keri Systems",
    "family": "keri",
    "name": "Keri MicroStar MS-3000",
    "models": "MS-3000, MS-3000X",
    "shape": "mullion",
    "size": "3.4 x 1.4 x 0.38 in",
    "colors": [
      "black"
    ],
    "ledNote": "Red, green, and amber; amber at idle. Position not confirmed.",
    "markings": [
      "Keri"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "Keri 125 kHz proximity"
      }
    ],
    "summary": "A small, thin 125 kHz proximity reader from Keri Systems.",
    "recognize": [
      "Very small and thin, under half an inch deep.",
      "Black."
    ],
    "sources": [
      "https://es.kerisys.com/wp-content/uploads/2020/11/MS-SeriesReaders2019DataSheet.pdf",
      "https://cookandboardman.com/keri-systems-ms-3000-proximity-reader-black"
    ]
  },
  {
    "id": "schlage-mt11",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mt",
    "name": "Schlage MT11",
    "models": "MT11",
    "shape": "mullion",
    "size": "5.9 x 1.7 in",
    "colors": [
      "black",
      "beige",
      "gray"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [],
    "compat": [
      {
        "id": "schlage-mt-reader",
        "label": "Schlage MT"
      }
    ],
    "url": "https://commercial.schlage.com/en/products/readers/mt11-multi-technology-mullion-readers.html",
    "summary": "Schlage's multi-technology mullion reader for 125 kHz and 13.56 MHz cards.",
    "recognize": [
      "Black as standard. Replacement covers come in cream, gray, and brown."
    ],
    "sources": [
      "https://www.allegion.ca/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Multi_Technology_Readers_Data_Sheet_105354.pdf",
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Reader_Accessories_Data_Sheet_109621.pdf"
    ]
  },
  {
    "id": "schlage-mt15",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mt",
    "name": "Schlage MT15",
    "models": "MT15",
    "shape": "wall",
    "size": "5.1 x 3.25 in",
    "colors": [
      "black",
      "beige",
      "gray"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [],
    "compat": [
      {
        "id": "schlage-mt-reader",
        "label": "Schlage MT"
      }
    ],
    "summary": "Schlage's single-gang multi-technology reader.",
    "recognize": [
      "Black as standard, with cream, gray, and brown covers available."
    ],
    "sources": [
      "https://www.allegion.ca/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Multi_Technology_Readers_Data_Sheet_105354.pdf",
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Reader_Accessories_Data_Sheet_109621.pdf"
    ]
  },
  {
    "id": "schlage-mtk15",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mt",
    "name": "Schlage MTK15",
    "models": "MTK15",
    "shape": "wall",
    "size": "5.1 x 3.25 in",
    "colors": [
      "black",
      "beige",
      "gray"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "schlage-mt-reader",
        "label": "Schlage MT"
      }
    ],
    "summary": "The MT15 with a keypad.",
    "recognize": [
      "Same footprint as the MT15, with a keypad."
    ],
    "sources": [
      "https://www.allegion.ca/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Multi_Technology_Readers_Data_Sheet_105354.pdf",
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Reader_Accessories_Data_Sheet_109621.pdf",
      "https://www.gokeyless.com/products/schlage-mtk15-smart-card-reader"
    ]
  },
  {
    "id": "schlage-mtb11",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mtb",
    "name": "Schlage MTB11",
    "models": "MTB11",
    "shape": "mullion",
    "size": "5.9 x 1.7 in",
    "colors": [
      "black",
      "beige"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [],
    "compat": [
      {
        "id": "schlage-mtb-reader",
        "label": "Schlage MTB"
      }
    ],
    "summary": "The mobile-enabled version of the MT11, adding Bluetooth for Schlage Mobile Access.",
    "recognize": [
      "Black or cream.",
      "The \"B\" in the model number marks the mobile-enabled version."
    ],
    "sources": [
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Mobile_Enabled_Multi_Tech_Readers_Data_Sheet_113251.pdf",
      "https://us.allegion.com/content/dam/allegion-us-2/web-documents-2/InstallInstructions/Schlage_MTB11_Installation_Instructions_013479.pdf"
    ]
  },
  {
    "id": "schlage-mtb15",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mtb",
    "name": "Schlage MTB15",
    "models": "MTB15",
    "shape": "wall",
    "size": "5.1 x 3.25 in",
    "colors": [
      "black",
      "beige"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [],
    "compat": [
      {
        "id": "schlage-mtb-reader",
        "label": "Schlage MTB"
      }
    ],
    "url": "https://commercial.schlage.com/en/products/readers/mtb15-mobile-enabled-multi-technology-wall-readers.html",
    "summary": "The mobile-enabled single-gang Schlage reader.",
    "recognize": [
      "Black or cream."
    ],
    "sources": [
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Mobile_Enabled_Multi_Tech_Readers_Data_Sheet_113251.pdf"
    ]
  },
  {
    "id": "schlage-mtkb15",
    "maker": "Schlage (Allegion)",
    "family": "schlage-mtb",
    "name": "Schlage MTKB15",
    "models": "MTKB15",
    "shape": "wall",
    "size": "5.1 x 3.25 in",
    "colors": [
      "black",
      "beige"
    ],
    "ledNote": "Red, green, and amber. Position not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "schlage-mtb-reader",
        "label": "Schlage MTB"
      }
    ],
    "url": "https://commercial.schlage.com/en/products/readers/mtkb15-mobile-enabled-multi-technology-wall-readers-with-keypad.html",
    "summary": "The mobile-enabled single-gang Schlage reader with a keypad.",
    "recognize": [
      "Black or cream, with a keypad."
    ],
    "sources": [
      "https://commercial.schlage.com/content/dam/allegion-us-2/web-files/schlage/information-documents/Schlage_Mobile_Enabled_Multi_Tech_Readers_Data_Sheet_113251.pdf",
      "https://www.adiglobaldistribution.us/Product/6S-MTKB15BLK"
    ]
  },
  {
    "id": "awid-sr2400",
    "maker": "AWID",
    "family": "awid",
    "name": "AWID Sentinel-Prox SR-2400",
    "models": "SR-2400",
    "shape": "mullion",
    "size": "4.5 x 1.8 in",
    "colors": [
      "gray"
    ],
    "ledNote": "Three-color light. Position not confirmed.",
    "markings": [
      "AWID"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "AWID 125 kHz proximity"
      }
    ],
    "summary": "A 125 kHz AWID proximity mullion reader. AWID cards are as easy to copy as other proximity cards.",
    "recognize": [
      "Gray.",
      "Sold with an AWID logo on some versions."
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0141/9617/8998/files/Awid_SR-2400_specs.pdf",
      "https://allsecurityequipment.com/products/awid-sr-2400-gr-mp",
      "https://adiglobaldistribution.us/Catalog/shop-brands/awid/AH-SR2400G"
    ]
  },
  {
    "id": "awid-kp6840",
    "maker": "AWID",
    "family": "awid",
    "name": "AWID Sentinel-Prox KP-6840",
    "models": "KP-6840",
    "shape": "wall",
    "size": "single gang",
    "colors": [
      "gray"
    ],
    "ledNote": "Three-color light. Position not confirmed.",
    "markings": [
      "AWID"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "AWID 125 kHz proximity"
      }
    ],
    "summary": "A 125 kHz AWID proximity reader with a keypad.",
    "recognize": [
      "Gray, switch-plate size, with a keypad."
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0537/7916/9453/files/AWID-KP-6840-Gray-Integrated-Keypad-Proximity-Reader-Specifications-Sheet.pdf",
      "https://allsecurityequipment.com/products/awid-kp-6840-gr-mp"
    ]
  },
  {
    "id": "verkada-ad31",
    "maker": "Verkada",
    "family": "verkada",
    "name": "Verkada AD31",
    "models": "AD31",
    "shape": "wall",
    "size": "4.7 x 3.0 in",
    "led": "dots",
    "ledNote": "White status lights on the face; at power-up four white lights form a plus sign.",
    "markings": [
      "Verkada"
    ],
    "features": [],
    "compat": [
      {
        "id": "verkada-reader",
        "label": "Verkada AD31 / AD32 / AD33"
      }
    ],
    "url": "https://verkada.com/door-reader/ad31/",
    "summary": "Verkada's first multi-format reader, for Verkada access control.",
    "recognize": [
      "Single-gang size.",
      "Four white lights in a plus sign when it powers up."
    ],
    "sources": [
      "https://sourcesecurity.com/datasheets/verkada-ad31-hw-access-control-reader/co-1552977087-ga/ad31-hw.pdf",
      "https://help.verkada.com/en/articles/5152989-verkada-reader-led-behavior",
      "https://www.securityinformed.com/verkada-ad31-hw-access-control-reader-technical-details.html",
      "https://www.red-dot.org/zh/project/verkada-access-control-ad31-ac41-57626"
    ]
  },
  {
    "id": "verkada-ad32",
    "maker": "Verkada",
    "family": "verkada",
    "name": "Verkada AD32",
    "models": "AD32",
    "shape": "mullion",
    "size": "3.7 x 1.8 in (single-gang plate available)",
    "led": "dots",
    "ledAlt": [
      "bar"
    ],
    "ledNote": "Nine small soft-white lights on the face, plus a feedback bar at the top that turns green or red.",
    "markings": [
      "Verkada"
    ],
    "features": [],
    "compat": [
      {
        "id": "verkada-reader",
        "label": "Verkada AD31 / AD32 / AD33"
      }
    ],
    "summary": "A compact Verkada reader for Verkada access control.",
    "recognize": [
      "Nine small white lights on the face.",
      "A bar at the top lights green or red on a read.",
      "Can be mounted on a single-gang plate, which makes it look like a wall reader."
    ],
    "sources": [
      "https://www.verkada.com/blog/verkada-launches-ad32-door-reader/",
      "https://www.hunters-wholesalers.co.uk/image/descriptions/ad32-door-reader-datasheet.pdf",
      "https://www.manualslib.com/manual/2553577/Verkada-Ad32.html",
      "https://help.verkada.com/en/articles/5152989-verkada-reader-led-behavior"
    ]
  },
  {
    "id": "verkada-ad33",
    "maker": "Verkada",
    "family": "verkada",
    "name": "Verkada AD33",
    "models": "AD33",
    "shape": "mullion",
    "size": "3.7 x 1.8 in (single-gang plate available)",
    "led": "dots",
    "ledAlt": [
      "bar"
    ],
    "ledNote": "Nine small indicator lights plus a feedback light at the top (white, green, red).",
    "markings": [
      "Verkada"
    ],
    "features": [],
    "compat": [
      {
        "id": "verkada-reader",
        "label": "Verkada AD31 / AD32 / AD33"
      }
    ],
    "summary": "A compact Verkada reader, the successor to the AD32.",
    "recognize": [
      "Looks much like the AD32: nine small lights and a feedback light at the top."
    ],
    "sources": [
      "https://docs.verkada.com/docs/door-reader-ad33-datasheet-fr.pdf",
      "https://docs.verkada.com/docs/door-reader-ad33-datasheet-jp.pdf",
      "https://www.cdw.com/product/verkada-ad33-multi-format-card-reader/7447032",
      "https://www.manualslib.com/manual/3064140/Verkada-Ad33.html?page=3"
    ]
  },
  {
    "id": "verkada-ad34",
    "maker": "Verkada",
    "family": "verkada",
    "name": "Verkada AD34",
    "models": "AD34, AD34-G",
    "shape": "mullion",
    "size": "5.2 x 1.6 in (single-gang plate available)",
    "colors": [
      "black"
    ],
    "ledNote": "Status display; layout not confirmed.",
    "markings": [
      "Verkada"
    ],
    "features": [],
    "compat": [
      {
        "id": "verkada-ad34",
        "label": "Verkada AD34 / AD64"
      }
    ],
    "url": "https://www.verkada.com/access-control/door-readers/ad34/",
    "summary": "Verkada's current mullion reader, with a sensor that unlocks for a hand wave from an authorized phone.",
    "recognize": [
      "Taller than the AD32 and AD33, about 5.2 inches.",
      "Black."
    ],
    "sources": [
      "https://www.verkada.com/access-control/door-readers/ad34/",
      "https://www.verkada.com/blog/announcing-ad34-door-reader",
      "https://docs.verkada.com/docs/ad34-door-reader-government-grade.pdf",
      "https://www.securityinformed.com/verkada-ad34-hw-access-control-reader-technical-details.html"
    ]
  },
  {
    "id": "verkada-ad64",
    "maker": "Verkada",
    "family": "verkada",
    "name": "Verkada AD64",
    "models": "AD64, AD64-G",
    "shape": "wall",
    "size": "5.2 x 3.2 in",
    "colors": [
      "black"
    ],
    "ledNote": "Status display; layout not confirmed.",
    "markings": [
      "Verkada"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "verkada-ad34",
        "label": "Verkada AD34 / AD64"
      }
    ],
    "url": "https://www.verkada.com/access-control/door-readers/ad64/",
    "summary": "Verkada's keypad reader, supporting PIN codes and two-factor entry.",
    "recognize": [
      "Single-gang size with a keypad.",
      "Black."
    ],
    "sources": [
      "https://www.verkada.com/ca/access-control/door-readers/ad64/",
      "https://www.verkada.com/blog/announcing-ad64-door-reader/",
      "https://www.securityinformed.com/verkada-ad64-hw-access-control-reader-technical-details.html",
      "https://docs.verkada.com/docs/ad64-door-reader-datasheet-fr.pdf"
    ]
  },
  {
    "id": "alta-smart-reader-mullion",
    "maker": "Avigilon Alta (Openpath)",
    "family": "alta",
    "name": "Avigilon Alta Smart Reader v2, mullion",
    "models": "OP-R2X-MULL",
    "aliases": "Openpath",
    "shape": "mullion",
    "size": "4.7 x 1.7 in",
    "colors": [
      "black"
    ],
    "led": "ring",
    "ledNote": "A center dot of light surrounded by a ring of white lights. The dot shows the door is locked; the ring lights when it unlocks.",
    "markings": [
      "Openpath",
      "Avigilon"
    ],
    "features": [],
    "compat": [
      {
        "id": "alta-reader",
        "label": "Avigilon Alta reader"
      }
    ],
    "url": "https://avigilon.com/access-control/mullion-smart-reader",
    "summary": "The Avigilon Alta (formerly Openpath) mobile and card reader for door frames.",
    "recognize": [
      "A dot of light in the middle with a ring of lights around it.",
      "Black. Some units carry the Openpath logo."
    ],
    "sources": [
      "https://assets.avigilon.com/documents/avigilon-smart-readers-v2-datasheet-en.pdf",
      "https://www.sourcesecurity.com/avigilon-op-r2x-mull-access-control-reader-technical-details.html",
      "https://openpath.atlassian.net/wiki/spaces/EHC/pages/760153144/What+do+the+Smart+Reader+s+LEDs+mean",
      "https://www.whipsaw.com/project-award/2020-if-openpath"
    ]
  },
  {
    "id": "alta-smart-reader-standard",
    "maker": "Avigilon Alta (Openpath)",
    "family": "alta",
    "name": "Avigilon Alta Smart Reader v2, standard",
    "models": "OP-R2X-STND",
    "aliases": "Openpath",
    "shape": "wall",
    "size": "4.7 x 2.9 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "ring",
    "ledNote": "A center dot of light surrounded by a ring of white lights. The dot shows the door is locked; the ring lights when it unlocks.",
    "markings": [
      "Openpath",
      "Avigilon"
    ],
    "features": [],
    "compat": [
      {
        "id": "alta-reader",
        "label": "Avigilon Alta reader"
      }
    ],
    "summary": "The single-gang Avigilon Alta (formerly Openpath) reader.",
    "recognize": [
      "A dot of light in the middle with a ring of lights around it.",
      "Black, with an optional white front cover."
    ],
    "sources": [
      "https://assets.avigilon.com/documents/avigilon-smart-readers-v2-datasheet-en.pdf",
      "https://www.securityinformed.com/avigilon-op-r2x-stnd-access-control-reader-technical-details.html",
      "https://openpath.atlassian.net/wiki/spaces/EHC/pages/760153144/What+do+the+Smart+Reader+s+LEDs+mean"
    ]
  },
  {
    "id": "alta-keypad-reader",
    "maker": "Avigilon Alta (Openpath)",
    "family": "alta",
    "name": "Avigilon Alta Smart Keypad Reader",
    "models": "OP-RKP-STND, OP-RKP-MULL",
    "aliases": "Openpath",
    "shape": "wall",
    "size": "standard and mullion sizes",
    "colors": [
      "black"
    ],
    "ledNote": "Backlit keypad; status light layout not confirmed.",
    "markings": [
      "Openpath",
      "Avigilon"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "alta-reader",
        "label": "Avigilon Alta reader"
      }
    ],
    "url": "https://www.avigilon.com/access-control/keypad-reader-standard",
    "summary": "The Avigilon Alta reader with a touch keypad, in standard and mullion sizes.",
    "recognize": [
      "A touch keypad with a smooth, easy-to-clean surface.",
      "Black."
    ],
    "sources": [
      "https://www.avigilon.com/access-control/keypad-reader-standard",
      "https://www.avigilon.com/access-control/keypad-reader-mullion",
      "https://www.securityinformed.com/avigilon-op-rkp-stnd-access-control-reader-technical-details.html",
      "https://www.securityinformed.com/avigilon-op-rkp-mull-access-control-reader-technical-details.html"
    ]
  },
  {
    "id": "alta-video-reader-pro",
    "maker": "Avigilon Alta (Openpath)",
    "family": "alta",
    "name": "Avigilon Alta Video Reader Pro",
    "models": "OP-VID-PRO-RDR",
    "aliases": "Openpath",
    "shape": "mullion",
    "size": "about 8 x 1.9 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Openpath",
      "Avigilon"
    ],
    "features": [
      "camera"
    ],
    "compat": [
      {
        "id": "alta-reader",
        "label": "Avigilon Alta reader"
      }
    ],
    "url": "https://www.avigilon.com/access-control/video-reader-pro",
    "summary": "A tall reader with a built-in 5 megapixel camera that records who is at the door.",
    "recognize": [
      "Tall and narrow, about 8 inches, with a camera lens."
    ],
    "sources": [
      "https://assets.avigilon.com/documents/avigilon-video-reader-datasheet-en.pdf",
      "https://www.lttpartners.com/products/avigilon-alta-op-vid-pro-rdr-video-reader-pro",
      "https://www.securityinformed.com/avigilon-op-vid-pro-rdr-access-control-reader-technical-details.html"
    ]
  },
  {
    "id": "alta-video-intercom-pro",
    "maker": "Avigilon Alta (Openpath)",
    "family": "alta",
    "name": "Avigilon Alta Video Intercom Reader Pro",
    "models": "OP-VID-PRO-INT",
    "aliases": "Openpath",
    "shape": "mullion",
    "size": "about 8 x 1.9 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Openpath",
      "Avigilon"
    ],
    "features": [
      "camera",
      "button"
    ],
    "compat": [
      {
        "id": "alta-reader",
        "label": "Avigilon Alta reader"
      }
    ],
    "url": "https://www.avigilon.com/access-control/video-intercom-reader-pro",
    "summary": "The Video Reader Pro with an intercom call button, speaker, and microphone.",
    "recognize": [
      "Tall and narrow, with a camera and a call button."
    ],
    "sources": [
      "https://www.jdsecurity.com.au/wp-content/uploads/avigilon-video-intercom-reader-pro-brochure.pdf",
      "https://daywireless.com/downloads/avigilon/avigilon-video-intercom-reader-datasheet.pdf",
      "https://www.red-dot.org/project/openpath-video-intercom-reader-pro-57474",
      "https://ipvm.com/reports/alta-int-pro-test-25"
    ]
  },
  {
    "id": "brivo-smart-reader-mullion",
    "maker": "Brivo",
    "family": "brivo",
    "name": "Brivo Smart Reader, mullion",
    "models": "B-BSMF-B, B-BSMF-W",
    "shape": "mullion",
    "size": "5.7 x 1.7 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar that turns green on a valid card. Position not confirmed.",
    "markings": [
      "Brivo"
    ],
    "features": [],
    "compat": [
      {
        "id": "brivo-reader",
        "label": "Brivo Smart Reader"
      }
    ],
    "url": "https://brivo.com/products/smart-readers",
    "summary": "Brivo's mullion reader for Brivo cards and Brivo mobile credentials.",
    "recognize": [
      "Black (-B) or white (-W)."
    ],
    "sources": [
      "https://resources.brivo.com/data-sheets/brivo-smart-readers",
      "https://resources.brivo.com/ressources/brivo-smart-readers-fr-datasheet",
      "https://resources.brivo.com/quick-start-guides/brivo-smart-reader-mullion-install-guide",
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide"
    ]
  },
  {
    "id": "brivo-smart-reader-single-gang",
    "maker": "Brivo",
    "family": "brivo",
    "name": "Brivo Smart Reader, single gang",
    "models": "B-BSSF-B, B-BSSF-W",
    "shape": "wall",
    "size": "5.7 x 3.25 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar that turns green on a valid card. Position not confirmed.",
    "markings": [
      "Brivo"
    ],
    "features": [],
    "compat": [
      {
        "id": "brivo-reader",
        "label": "Brivo Smart Reader"
      }
    ],
    "url": "https://brivo.com/products/smart-readers",
    "summary": "Brivo's single-gang reader.",
    "recognize": [
      "Black or white."
    ],
    "sources": [
      "https://resources.brivo.com/data-sheets/brivo-smart-readers",
      "https://www.cdw.com/product/wavelynx-apex-ax-20-rfid-proximity-reader-single-gang-black/9136134",
      "https://support.wavelynx.com/en_US/how-tos/apex-technical-support-guide"
    ]
  },
  {
    "id": "brivo-smart-keypad-reader",
    "maker": "Brivo",
    "family": "brivo",
    "name": "Brivo Smart Keypad Reader",
    "models": "B-BSKF-B, B-BSKF-W",
    "shape": "wall",
    "size": "5.7 x 3.25 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "bar",
    "ledNote": "A light bar that turns green on a valid card. Position not confirmed.",
    "markings": [
      "Brivo"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "brivo-reader",
        "label": "Brivo Smart Reader"
      }
    ],
    "url": "https://brivo.com/products/smart-readers",
    "summary": "Brivo's single-gang reader with a keypad.",
    "recognize": [
      "Black or matte white, with a keypad."
    ],
    "sources": [
      "https://resources.brivo.com/ressources/brivo-smart-readers-fr-datasheet",
      "https://shop.cie-group.com/files/Apex Reader Datasheet_no logo (OEM Version).pdf"
    ]
  },
  {
    "id": "lenels2-bluediamond-mini-mullion",
    "maker": "LenelS2",
    "family": "bluediamond",
    "name": "LenelS2 BlueDiamond mini-mullion",
    "models": "LNL-R10330, LNL-R11330",
    "shape": "mullion",
    "size": "3.8 x 2.1 in, short and wide",
    "colors": [
      "black"
    ],
    "led": "single",
    "ledNote": "A single multi-color status light.",
    "markings": [
      "LenelS2"
    ],
    "features": [],
    "compat": [
      {
        "id": "bluediamond-reader",
        "label": "BlueDiamond"
      }
    ],
    "url": "https://buildings.honeywell.com/us/en/brands/our-brands/lenels2/security-products/blue-diamond",
    "summary": "LenelS2's short mullion reader for BlueDiamond mobile credentials and cards.",
    "recognize": [
      "Shorter and wider than a typical mullion reader.",
      "Textured, fingerprint-resistant matte black."
    ],
    "sources": [
      "https://www.lenels2.com/en/media/BlueDiamond_readers_Datasheet_tcm841-142047.pdf",
      "https://www.onity.com/en/au/media/Self-Storage%20BlueDiamond%20Reader%20Data%20Sheet_1023_tcm1064-213856.pdf",
      "https://kb.lenels2.com/home/bluediamond-reader-led-behaviors-when-used-with-wiu"
    ]
  },
  {
    "id": "lenels2-bluediamond-standard",
    "maker": "LenelS2",
    "family": "bluediamond",
    "name": "LenelS2 BlueDiamond standard",
    "models": "LNL-R11320",
    "shape": "wall",
    "size": "4.7 x 3.0 in",
    "colors": [
      "black"
    ],
    "led": "single",
    "ledNote": "A single multi-color status light.",
    "markings": [
      "LenelS2"
    ],
    "features": [],
    "compat": [
      {
        "id": "bluediamond-reader",
        "label": "BlueDiamond"
      }
    ],
    "url": "https://buildings.honeywell.com/us/en/brands/our-brands/lenels2/security-products/blue-diamond",
    "summary": "LenelS2's single-gang BlueDiamond reader.",
    "recognize": [
      "Textured matte black."
    ],
    "sources": [
      "https://www.lenels2.com/en/media/BlueDiamond_readers_Datasheet_tcm841-142047.pdf",
      "https://firealarm.com/product/lenel-lnl-r11320-05tb-bluediamond-mobile-reader/"
    ]
  },
  {
    "id": "lenels2-bluediamond-keypad",
    "maker": "LenelS2",
    "family": "bluediamond",
    "name": "LenelS2 BlueDiamond with PIN pad",
    "models": "LNL-R11325",
    "shape": "wall",
    "size": "4.7 x 3.0 in",
    "colors": [
      "black"
    ],
    "led": "single",
    "ledNote": "A single multi-color status light. The keypad is illuminated.",
    "markings": [
      "LenelS2"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "bluediamond-reader",
        "label": "BlueDiamond"
      }
    ],
    "url": "https://buildings.honeywell.com/us/en/brands/our-brands/lenels2/security-products/blue-diamond",
    "summary": "The BlueDiamond standard reader with an illuminated PIN pad.",
    "recognize": [
      "Textured matte black with a lit keypad."
    ],
    "sources": [
      "https://www.lenels2.com/en/media/BlueDiamond_readers_Datasheet_tcm841-142047.pdf",
      "https://www.corporate.carrier.com/Images/GSP-2656-LenelS2-Blue-Diamond-Brochure_tcm558-80386.pdf"
    ]
  },
  {
    "id": "identiv-ts-mullion",
    "maker": "Identiv",
    "family": "identiv",
    "name": "Identiv uTrust TS mullion",
    "models": "8000 series",
    "shape": "mullion",
    "size": "4.6 x 1.7 in",
    "colors": [
      "black"
    ],
    "led": "ring",
    "ledNote": "Identiv describes an LED color ring. Exact position not confirmed.",
    "markings": [
      "Identiv"
    ],
    "features": [],
    "compat": [
      {
        "id": "identiv-ts",
        "label": "uTrust TS"
      }
    ],
    "url": "https://www.identiv.com/products/physical-access-control/hardware/readers/ts-reader-family/",
    "summary": "Identiv's TouchSecure mullion reader.",
    "recognize": [
      "Black.",
      "Part numbers in the 8000 series."
    ],
    "sources": [
      "https://go.identiv.com/hubfs/44142801/PACs/datasheet/uTrust_TS_Readers_Data_Sheet.pdf",
      "https://files.identiv.com/products/physical-access/readers/uTrust_TS_Readers_DS.pdf",
      "https://go.hirschsecure.com/hubfs/Support/Legacy/ICPAM/Ordering_Guide-Identiv_TS_Readers.pdf",
      "https://www.identiv.com/products/physical-access-control/hardware/readers/ts-reader-family/"
    ]
  },
  {
    "id": "identiv-ts-wall",
    "maker": "Identiv",
    "family": "identiv",
    "name": "Identiv uTrust TS wall mount",
    "models": "8100 series",
    "shape": "wall",
    "size": "4.6 x 3.1 in",
    "colors": [
      "black"
    ],
    "led": "ring",
    "ledNote": "Identiv describes an LED color ring. Exact position not confirmed.",
    "markings": [
      "Identiv"
    ],
    "features": [],
    "compat": [
      {
        "id": "identiv-ts",
        "label": "uTrust TS"
      }
    ],
    "summary": "Identiv's single-gang TouchSecure reader.",
    "recognize": [
      "Black.",
      "Part numbers in the 8100 series."
    ],
    "sources": [
      "https://go.identiv.com/hubfs/44142801/PACs/datasheet/uTrust_TS_Readers_Data_Sheet.pdf",
      "https://go.hirschsecure.com/hubfs/Support/Legacy/ICPAM/Ordering_Guide-Identiv_TS_Readers.pdf"
    ]
  },
  {
    "id": "identiv-ts-keypad",
    "maker": "Identiv",
    "family": "identiv",
    "name": "Identiv uTrust TS keypad",
    "models": "8200 series",
    "shape": "wall",
    "size": "4.6 x 3.1 in",
    "colors": [
      "black"
    ],
    "led": "ring",
    "ledNote": "Identiv describes an LED color ring. Exact position not confirmed. The keys are backlit.",
    "markings": [
      "Identiv"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "identiv-ts",
        "label": "uTrust TS"
      }
    ],
    "summary": "Identiv's TouchSecure reader with a backlit keypad.",
    "recognize": [
      "Vandal-resistant metal keys.",
      "Part numbers in the 8200 series."
    ],
    "sources": [
      "https://go.identiv.com/hubfs/44142801/PACs/datasheet/uTrust_TS_Readers_Data_Sheet.pdf",
      "https://hirschdocs.atlassian.net/wiki/spaces/HBI/pages/76251140/8230+uTrust+Touch+Secure+Keypad+Reader"
    ]
  },
  {
    "id": "paxton10-reader",
    "maker": "Paxton",
    "family": "paxton10",
    "name": "Paxton10 reader",
    "models": "010-296",
    "shape": "mullion",
    "size": "4.1 x 1.9 in",
    "colors": [
      "black"
    ],
    "ledNote": "Can show a constant white locator light; amber means card plus PIN is required. Layout not confirmed.",
    "markings": [
      "Paxton"
    ],
    "features": [],
    "compat": [
      {
        "id": "paxton10-reader",
        "label": "Paxton10"
      }
    ],
    "summary": "The slimline reader for the Paxton10 system.",
    "recognize": [
      "Black."
    ],
    "sources": [
      "https://www.paxton-access.com/wp-content/uploads/2020/04/DS0011-US.pdf",
      "https://source.thenbs.com/product/paxton10-slimline-reader/82beP7wsZ2pPjQio8iUF8m",
      "https://adiglobaldistribution.us/Product/GA-010296US"
    ]
  },
  {
    "id": "paxton10-keypad",
    "maker": "Paxton",
    "family": "paxton10",
    "name": "Paxton10 keypad reader",
    "models": "010-824, 010-721-US",
    "shape": "wall",
    "size": "4.1 x 2.5 in",
    "colors": [
      "black"
    ],
    "ledNote": "Backlit keypad that wakes as you approach.",
    "markings": [
      "Paxton"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "paxton10-reader",
        "label": "Paxton10"
      }
    ],
    "url": "https://www.paxton-access.com/products/paxton10-keypad-reader/",
    "summary": "The Paxton10 reader with a keypad.",
    "recognize": [
      "Black, with a keypad that lights up as you approach."
    ],
    "sources": [
      "https://www.paxton-access.com/products/paxton10-keypad-reader/",
      "https://source.thenbs.com/product/paxton10-keypad-reader/ubkBX3pftESugeeRMn6EVn",
      "https://www.securityinformed.com/amp/paxton-access-010-824-access-control-reader-technical-details.html",
      "https://adiglobaldistribution.us/Product/GA-010721US"
    ]
  },
  {
    "id": "paxton-net2-p38",
    "maker": "Paxton",
    "family": "net2",
    "name": "Paxton Net2 P38",
    "models": "P38",
    "shape": "mullion",
    "size": "3.1 x 1.5 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "three",
    "ledNote": "Three small lights (red, amber, and green), all lit at idle. A single green or red light shows the result of a read.",
    "markings": [
      "Paxton"
    ],
    "features": [],
    "compat": [
      {
        "id": "paxton-net2-reader",
        "label": "Net2"
      }
    ],
    "summary": "A very small Net2 proximity reader.",
    "recognize": [
      "Very small and low profile.",
      "Black or white cover with a Paxton logo."
    ],
    "sources": [
      "https://www.paxton-access.com/wp-content/uploads/2019/03/DS1001-US.pdf",
      "https://pdf.directindustry.com/pdf/paxton/ds1001-proximity-reader-p38-p50-p75-p75-screw-connector/5736-597470.html"
    ]
  },
  {
    "id": "paxton-net2-p50",
    "maker": "Paxton",
    "family": "net2",
    "name": "Paxton Net2 P50",
    "models": "P50, P50 MIFARE (353-467)",
    "shape": "wall",
    "size": "3.9 x 2.0 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "three",
    "ledNote": "Three small lights (red, amber, and green), all lit at idle. A single green or red light shows the result of a read.",
    "markings": [
      "Paxton"
    ],
    "features": [],
    "compat": [
      {
        "id": "paxton-net2-reader",
        "label": "Net2"
      }
    ],
    "summary": "A mid-size Net2 proximity reader.",
    "recognize": [
      "Black or white cover with a Paxton logo."
    ],
    "sources": [
      "https://www.paxton-access.com/wp-content/uploads/2019/03/DS1001-US.pdf",
      "https://source.thenbs.com/product/proximity-reader-p50/nxzhbmbm6EaBRbUmnTGRAp"
    ]
  },
  {
    "id": "paxton-net2-p75",
    "maker": "Paxton",
    "family": "net2",
    "name": "Paxton Net2 P75",
    "models": "P75",
    "shape": "wall",
    "size": "5.6 x 3.0 in",
    "colors": [
      "black",
      "white"
    ],
    "led": "three",
    "ledNote": "Three small lights (red, amber, and green), all lit at idle. A single green or red light shows the result of a read.",
    "markings": [
      "Paxton"
    ],
    "features": [],
    "compat": [
      {
        "id": "paxton-net2-reader",
        "label": "Net2"
      }
    ],
    "summary": "The largest Net2 proximity reader, sized for a single-gang box.",
    "recognize": [
      "Black or white cover with a Paxton logo."
    ],
    "sources": [
      "https://www.paxton-access.com/wp-content/uploads/2019/03/DS1001-US.pdf",
      "https://www.adiglobaldistribution.pr/Product/GA-373110US"
    ]
  },
  {
    "id": "paxton-net2-kp75",
    "maker": "Paxton",
    "family": "net2",
    "name": "Paxton Net2 KP75",
    "models": "KP75",
    "shape": "wall",
    "size": "5.6 x 3.0 in",
    "colors": [
      "black",
      "white",
      "silver"
    ],
    "ledNote": "Red, amber, and green lights. Position not confirmed.",
    "markings": [
      "Paxton"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "paxton-net2-reader",
        "label": "Net2"
      }
    ],
    "summary": "A Net2 proximity reader with a keypad. A metal version is also sold.",
    "recognize": [
      "Black or white, or silver metal for the metal version."
    ],
    "sources": [
      "https://source.thenbs.com/product/net2-proximity-keypad-kp75/uCuB6DGLKZ4SwjcSBY46qw"
    ]
  },
  {
    "id": "elatec-secustos-sg30",
    "maker": "ELATEC",
    "family": "elatec",
    "name": "ELATEC TWN4 Secustos SG30",
    "models": "SG30",
    "shape": "mullion",
    "size": "4.8 x 1.65 x 0.32 in, very thin",
    "colors": [
      "silver",
      "gray"
    ],
    "led": "pair",
    "ledNote": "Two lights near the top: a multi-color light at upper left and a white light at upper right.",
    "markings": [
      "ELATEC"
    ],
    "features": [
      "glass"
    ],
    "compat": [
      {
        "id": "elatec-secustos",
        "label": "TWN4 Secustos"
      }
    ],
    "url": "https://www.elatec-rfid.com/en-us/product-detail/twn4-secustos-reader-series",
    "summary": "A thin, glass-fronted reader in a metal frame.",
    "recognize": [
      "A glass front in a silver or gray metal frame.",
      "Very thin, about a third of an inch."
    ],
    "sources": [
      "https://www.elatec-rfid.com/fileadmin/Documents/Data-Sheet/elatec-twn4-secustos-sg30-data-sheet-en.pdf"
    ]
  },
  {
    "id": "kantech-ioprox-p225",
    "maker": "Kantech",
    "family": "kantech-ioprox",
    "name": "Kantech ioProx P225",
    "models": "P225XSF, P225W26",
    "shape": "mullion",
    "size": "4.5 x 1.75 in",
    "colors": [
      "black"
    ],
    "ledNote": "A two-color light that turns green on a good read. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioProx"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-ioprox-reader",
        "label": "Kantech ioProx (125 kHz)"
      }
    ],
    "sources": [
      "https://www.securityinformed.com/kantech-p225xsf-technical-details.html",
      "https://norbain.com/ioprox-reader-xsf-mullion-kantech-0251660",
      "https://www.jmac.com/Kantech_KAN_P225XSF_p/KANTECH-P225XSF.htm",
      "https://www.adiglobaldistribution.us/Product/KW-P225XSF"
    ],
    "summary": "Kantech's 125 kHz proximity mullion reader. ioProx cards are easy to copy.",
    "recognize": [
      "Black, about 4.5 inches tall.",
      "XSF and W26 versions share the same housing; the part number tells you which."
    ]
  },
  {
    "id": "kantech-ioprox-p225kp",
    "maker": "Kantech",
    "family": "kantech-ioprox",
    "name": "Kantech ioProx P225 keypad",
    "models": "P225KPXSF, P225KPW26",
    "shape": "mullion",
    "size": "4.5 x 1.75 in",
    "colors": [
      "black"
    ],
    "ledNote": "A two-color light that turns green on a good read. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioProx"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "kantech-ioprox-reader",
        "label": "Kantech ioProx (125 kHz)"
      }
    ],
    "sources": [
      "https://www.securityinformed.com/kantech-p225kpxsf-technical-details.html",
      "https://www.adiglobaldistribution.us/Product/KW-P225KPXSF",
      "https://www.jmac.com/Kantech_KAN_P225KPXSF_p/KANTECH-P225KPXSF.htm",
      "https://cdn.adiglobaldistribution.us/pim/Original/10059/kantech-readers-comparison-chart_Manufacturer_Brochure.pdf"
    ],
    "summary": "The ioProx mullion reader with a keypad.",
    "recognize": [
      "A keypad in a narrow black housing the same size as the P225."
    ]
  },
  {
    "id": "kantech-ioprox-p325",
    "maker": "Kantech",
    "family": "kantech-ioprox",
    "name": "Kantech ioProx P325",
    "models": "P325XSF, P325W26",
    "shape": "wall",
    "size": "4.6 x 2.8 in",
    "colors": [
      "black"
    ],
    "ledNote": "A two-color light that turns green on a good read. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioProx"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-ioprox-reader",
        "label": "Kantech ioProx (125 kHz)"
      }
    ],
    "sources": [
      "https://norbain.com/ioprox-reader-xsf-single-gang-kantech-0274470",
      "https://www.securityinformed.com/kantech-p325xsf-technical-details.html",
      "https://www.jmac.com/Kantech_P325XSF_p/KANTECH-P325XSF.htm",
      "https://adiglobaldistribution.us/Product/KW-P325XSF"
    ],
    "summary": "Kantech's single-gang 125 kHz proximity reader.",
    "recognize": [
      "Black, switch-plate size."
    ]
  },
  {
    "id": "kantech-ioprox-p325kp",
    "maker": "Kantech",
    "family": "kantech-ioprox",
    "name": "Kantech ioProx P325 keypad",
    "models": "P325KPXSF, P325KPW26",
    "shape": "wall",
    "size": "4.6 x 2.8 in",
    "ledNote": "A two-color light that turns green on a good read. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioProx"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "kantech-ioprox-reader",
        "label": "Kantech ioProx (125 kHz)"
      }
    ],
    "sources": [
      "https://www.sourcesecurity.com/kantech-p325kpxsf-technical-details.html",
      "https://www.adiglobaldistribution.us/product/KW-P325KPXSF",
      "https://absupply.net/kantech-p325kpw26-single-gang-ioprox-26-bit-standard-proximity-reader-w-integrated-keypad-.aspx?ppt=3"
    ],
    "summary": "The single-gang ioProx reader with a keypad.",
    "recognize": [
      "Switch-plate size with a keypad."
    ]
  },
  {
    "id": "kantech-ioprox-p600",
    "maker": "Kantech",
    "family": "kantech-ioprox",
    "name": "Kantech ioProx P600",
    "models": "P600",
    "shape": "large",
    "size": "about 11 x 11 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Kantech",
      "ioProx"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-ioprox-reader",
        "label": "Kantech ioProx (125 kHz)"
      }
    ],
    "sources": [
      "https://www.securityinformed.com/kantech-p600-technical-details.html",
      "https://www.adiglobaldistribution.us/Product/KW-P600",
      "https://cdn.adiglobaldistribution.us/pim/Original/10046/Upload_KW-P600_AssemblyInstructions.pdf",
      "https://absupply.net/kantech-p600-ioprox-xsf-proximity-long-range-reader.aspx?ppt=3"
    ],
    "summary": "Kantech's long-range 125 kHz reader for gates and parking.",
    "recognize": [
      "A large square panel, about 11 inches on a side."
    ]
  },
  {
    "id": "kantech-iosmart-mullion",
    "maker": "Kantech",
    "family": "kantech-iosmart",
    "name": "Kantech ioSmart mullion",
    "models": "KT-MUL-SC, KT-MUL-MT",
    "shape": "mullion",
    "size": "4.6 x 1.8 in",
    "led": "bar",
    "ledNote": "An LED status bar that can show red, green, yellow, and blue. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioSmart"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-iosmart-sc",
        "label": "ioSmart SC (13.56 MHz only)"
      },
      {
        "id": "kantech-iosmart-mt",
        "label": "ioSmart MT (adds 125 kHz)"
      }
    ],
    "sources": [
      "https://www.secpral.ro/catalog_online/Kantech_prod_guide_2018/files/basic-html/page29.html",
      "https://www.secpral.ro/catalog_online/Kantech_prod_guide_2018/files/basic-html/page30.html",
      "https://www.securityinformed.com/kantech-kt-mul-sc-access-control-reader-technical-details.html",
      "https://www.securityinformed.com/kantech-kt-mul-mt-access-control-reader-technical-details.html"
    ],
    "summary": "Kantech's 13.56 MHz smart card mullion reader. It reads Kantech ioSmart cards securely and other MIFARE and DESFire cards by serial number only. MT models add 125 kHz.",
    "recognize": [
      "SC models read 13.56 MHz only; MT models add 125 kHz. The part number tells you which."
    ]
  },
  {
    "id": "kantech-iosmart-single-gang",
    "maker": "Kantech",
    "family": "kantech-iosmart",
    "name": "Kantech ioSmart single gang",
    "models": "KT-SG-SC, KT-SG-MT",
    "shape": "wall",
    "size": "4.6 x 2.8 in",
    "led": "bar",
    "ledNote": "An LED status bar that can show red, green, yellow, and blue. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioSmart"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-iosmart-sc",
        "label": "ioSmart SC (13.56 MHz only)"
      },
      {
        "id": "kantech-iosmart-mt",
        "label": "ioSmart MT (adds 125 kHz)"
      }
    ],
    "sources": [
      "https://www.securityinformed.com/kantech-kt-sg-mt-access-control-reader-technical-details.html",
      "https://www.sourcesecurity.com/kantech-kt-sg-sc-access-control-reader-technical-details.html",
      "https://www.secpral.ro/catalog_online/Kantech_prod_guide_2018/files/basic-html/page30.html",
      "https://www.fireandsafetyplus.com/product/kantech-kt-sg-mt-iosmart-multi-technology-smartcard-reader-1-gang/"
    ],
    "summary": "The single-gang ioSmart reader.",
    "recognize": [
      "Switch-plate size. SC or MT in the part number tells you whether it also reads 125 kHz."
    ]
  },
  {
    "id": "kantech-iosmart-keypad",
    "maker": "Kantech",
    "family": "kantech-iosmart",
    "name": "Kantech ioSmart single gang keypad",
    "models": "KT-SG-MT-KP",
    "shape": "wall",
    "size": "4.6 x 2.8 in",
    "colors": [
      "black"
    ],
    "led": "bar",
    "ledNote": "An LED status bar that can show red, green, yellow, and blue. Position not confirmed.",
    "markings": [
      "Kantech",
      "ioSmart"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "kantech-iosmart-mt",
        "label": "ioSmart MT (adds 125 kHz)"
      }
    ],
    "sources": [
      "https://www.adiglobaldistribution.co.uk/Product/KT-SG-MT-KP",
      "https://www.securityinformed.com/kantech-kt-sg-mt-kp-access-control-reader-technical-details.html",
      "https://www.jmac.com/Kantech_KT_SG_MT_KP_p/kantech-kt-sg-mt-kp.htm"
    ],
    "summary": "The single-gang ioSmart multi-technology reader with a keypad.",
    "recognize": [
      "Black, switch-plate size, with a keypad."
    ]
  },
  {
    "id": "kantech-iosmart-gen2-mullion",
    "maker": "Kantech",
    "family": "kantech-iosmart",
    "name": "Kantech ioSmart mullion, second generation",
    "models": "KT-MUL-SC2, KT-MUL-MT2, KT-MUL-MT-KP2",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Kantech",
      "ioSmart"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-iosmart-gen2",
        "label": "ioSmart second generation"
      }
    ],
    "sources": [
      "https://cdn.adiglobaldistribution.us/pim/Original/10137/KW-KTMULMT2_Product-Data-Sheet.pdf",
      "https://www.securityinformed.com/kantech-kt-mul-mt2-access-control-reader-technical-details.html",
      "https://www.securityinformed.com/kantech-kt-mul-sc2-access-control-reader-technical-details.html",
      "https://www.securityinformed.com/kantech-kt-mul-mt-kp2-access-control-reader-technical-details.html"
    ],
    "summary": "The second-generation ioSmart mullion reader. Adds Bluetooth for Kantech mobile credentials and supports OSDP.",
    "recognize": [
      "Part numbers end in 2 (such as KT-MUL-MT2). KP2 models add a keypad."
    ]
  },
  {
    "id": "kantech-iosmart-gen2-single-gang",
    "maker": "Kantech",
    "family": "kantech-iosmart",
    "name": "Kantech ioSmart single gang, second generation",
    "models": "KT-SG-MT2, KT-SG-SC-KP2, KT-SG-MT-KP2",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Kantech",
      "ioSmart"
    ],
    "features": [],
    "compat": [
      {
        "id": "kantech-iosmart-gen2",
        "label": "ioSmart second generation"
      }
    ],
    "sources": [
      "https://www.securityinformed.com/kantech-kt-sg-mt2-access-control-reader-technical-details.html",
      "https://www.securityinformed.com/kantech-kt-sg-mt-kp2-access-control-reader-technical-details.html",
      "https://cdn.adiglobaldistribution.us/pim/Original/10439/KW-SGMTKP2_Additional-Resources.pdf",
      "https://www.adiglobaldistribution.us/Product/KW-SGMTKP2"
    ],
    "summary": "The second-generation single-gang ioSmart reader, with Bluetooth and OSDP. KP2 models add a keypad.",
    "recognize": [
      "Part numbers end in 2 (such as KT-SG-MT2)."
    ]
  },
  {
    "id": "hirsch-ts-scramblepad",
    "maker": "Hirsch (Identiv)",
    "family": "hirsch",
    "name": "Hirsch TS ScramblePad",
    "models": "8332, 8352",
    "aliases": "Identiv uTrust",
    "shape": "wall",
    "size": "5.75 x 4.5 in face",
    "colors": [
      "black"
    ],
    "led": "single",
    "ledNote": "One multi-color status light. The keypad digits light up.",
    "markings": [
      "Hirsch",
      "ScramblePad"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "hirsch-ts-scramblepad-hflf",
        "label": "HF/LF models (8332, 8336)"
      },
      {
        "id": "hirsch-ts-scramblepad-hf",
        "label": "HF-only models (8352, 8356)"
      }
    ],
    "sources": [
      "https://files.identiv.com/products/physical-access/readers/scramblepad-readers/Identiv_Hirsch-TS-ScramblePad-Readers_DataSheet.pdf",
      "https://go.hirschsecure.com/hubfs/PACs/datasheet/Hirsch-TS-ScramblePad-Readers-Data-Sheet.pdf",
      "https://www.wcsecurity.com/store/products/hirsch-8332abt0000/",
      "https://www.wcsecurity.com/store/products/hirsch-8332abtr000/"
    ],
    "summary": "A card reader and scrambling keypad, common in government and high-security sites. Reads PIV and CAC cards; HF/LF models also read 125 kHz.",
    "recognize": [
      "A keypad whose digits are shown on the keys themselves. Digits appear on the keys in random positions each time, so people nearby cannot learn a PIN from finger positions or key wear.",
      "Black, larger than a light switch plate.",
      "Part numbers start with 8332 (HF/LF) or 8352 (HF only). Models ending R000 or F000 support OSDP."
    ]
  },
  {
    "id": "hirsch-ts-scramblepad-sc",
    "maker": "Hirsch (Identiv)",
    "family": "hirsch",
    "name": "Hirsch TS ScramblePad SC",
    "models": "8336, 8356",
    "aliases": "Identiv uTrust",
    "shape": "wall",
    "size": "5.0 x 3.5 x 2.75 in",
    "colors": [
      "black"
    ],
    "led": "single",
    "ledNote": "One multi-color status light. The keypad digits light up.",
    "markings": [
      "Hirsch",
      "ScramblePad"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "hirsch-ts-scramblepad-hflf",
        "label": "HF/LF models (8332, 8336)"
      },
      {
        "id": "hirsch-ts-scramblepad-hf",
        "label": "HF-only models (8352, 8356)"
      }
    ],
    "sources": [
      "https://files.identiv.com/products/physical-access/readers/scramblepad-readers/Hirsch-TS-ScramblePad-SC-datasheet.pdf",
      "https://identivdocs.atlassian.net/wiki/spaces/HBI/pages/84936039/8336+uTrust+Touch+Secure+ScramblePad+SC+Reader"
    ],
    "summary": "The TS ScramblePad with a slot for contact smart cards, used where PIV cards are inserted rather than tapped.",
    "recognize": [
      "A scrambling keypad with a card slot.",
      "Black, and deeper than most readers, about 2.75 inches."
    ]
  },
  {
    "id": "hirsch-scramblefactor-sf1",
    "maker": "Hirsch (Identiv)",
    "family": "hirsch",
    "name": "Hirsch ScrambleFactor SF.1",
    "models": "8400, 8410",
    "aliases": "Identiv",
    "shape": "wall",
    "size": "6.1 x 4.5 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hirsch",
      "ScrambleFactor"
    ],
    "features": [
      "touchscreen",
      "keypad"
    ],
    "compat": [
      {
        "id": "hirsch-scramblefactor",
        "label": "ScrambleFactor"
      }
    ],
    "sources": [
      "https://go.hirschsecure.com/hubfs/44142801/PACs/datasheet/ScrambleFactor_Data_Sheet.pdf",
      "https://www.guardall.com.ph/products/hirsch-scramble-factor-high-assurance-biometrics-and-multi-factor-authentication-reader/",
      "https://www.biometricupdate.com/202403/identiv-launches-biometric-mfa-reader-for-federal-government-access-control"
    ],
    "summary": "A reader with a 4.3 inch touchscreen showing a scrambling keypad, built for federal multi-factor use. Launched in 2024.",
    "recognize": [
      "A large touchscreen on the face. Digits appear on the keys in random positions each time, so people nearby cannot learn a PIN from finger positions or key wear."
    ]
  },
  {
    "id": "hirsch-scramblefactor-sf3",
    "maker": "Hirsch (Identiv)",
    "family": "hirsch",
    "name": "Hirsch ScrambleFactor SF.3",
    "models": "8403, 8413",
    "aliases": "Identiv",
    "shape": "wall",
    "size": "6.1 x 4.5 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hirsch",
      "ScrambleFactor"
    ],
    "features": [
      "touchscreen",
      "keypad",
      "fingerprint"
    ],
    "compat": [
      {
        "id": "hirsch-scramblefactor",
        "label": "ScrambleFactor"
      }
    ],
    "sources": [
      "https://go.hirschsecure.com/hubfs/44142801/PACs/datasheet/ScrambleFactor_Data_Sheet.pdf",
      "https://www.guardall.com.ph/products/hirsch-scramble-factor-high-assurance-biometrics-and-multi-factor-authentication-reader/",
      "https://www.biometricupdate.com/202403/identiv-launches-biometric-mfa-reader-for-federal-government-access-control"
    ],
    "summary": "The ScrambleFactor with a fingerprint sensor and a contact card slot, for three-factor entry.",
    "recognize": [
      "A touchscreen plus a fingerprint sensor."
    ]
  },
  {
    "id": "hirsch-scrambleprox",
    "maker": "Hirsch (Identiv)",
    "family": "hirsch",
    "name": "Hirsch ScrambleProx (legacy)",
    "models": "DS47L-SPX, DS47L-SPX-I",
    "shape": "wall",
    "size": "4.5 x 3.5 in",
    "colors": [
      "black"
    ],
    "ledNote": "Four status lights (red, green, and two yellow), and digits shown on the keys.",
    "markings": [
      "Hirsch",
      "ScramblePad"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "hirsch-scrambleprox",
        "label": "ScrambleProx"
      }
    ],
    "sources": [
      "https://sourcesecurity.com/hirsch-ds47l-spx-technical-details.html",
      "https://www.securityinformed.com/datasheets/hirsch-electronics-scramblepad/co-827-ga/ScramblePad Prox.pdf",
      "https://www.wcsecurity.com/store/products/hirsch-ds47l-spx-ts/",
      "https://go.hirschsecure.com/hubfs/44142801/PACs/datasheet/Hirsch_ScramblePad_Reader_Family_DIGI-TRAC_DS.pdf"
    ],
    "summary": "The older ScramblePad with a built-in 125 kHz proximity reader (HID Prox or Indala). It uses Hirsch wiring, not OSDP.",
    "recognize": [
      "A black keypad with lit digits on the keys. Digits appear on the keys in random positions each time, so people nearby cannot learn a PIN from finger positions or key wear.",
      "Part numbers start with DS47L."
    ]
  },
  {
    "id": "paxton10-vandal-reader",
    "maker": "Paxton",
    "family": "paxton10",
    "name": "Paxton10 vandal resistant reader",
    "models": "010-254",
    "shape": "mullion",
    "size": "4.2 x 2.3 in",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Paxton"
    ],
    "features": [],
    "compat": [
      {
        "id": "paxton10-reader",
        "label": "Paxton10"
      }
    ],
    "sources": [
      "https://www.paxton-access.com/wp-content/uploads/2019/10/DS0023.pdf",
      "https://shop.imlss.com/item_view/item/431900",
      "https://adiglobaldistribution.us/Product/GA-010254US",
      "https://www.securityinformed.com/paxton-access-010-254-access-control-reader-technical-details.html"
    ],
    "summary": "A heavier, impact-rated Paxton10 reader for exposed locations.",
    "recognize": [
      "Black and heavier than the slimline reader, about 500 g."
    ]
  },
  {
    "id": "paxton-net2-kp50",
    "maker": "Paxton",
    "family": "net2",
    "name": "Paxton Net2 KP50",
    "models": "355-110",
    "shape": "wall",
    "size": "3.9 x 2.0 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "Paxton"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "paxton-net2-reader",
        "label": "Net2"
      }
    ],
    "sources": [
      "https://sourcesecurity.com/datasheets/paxton-access-355-110/co-1283-ga/Proximity KP series keypads.pdf"
    ],
    "summary": "A mid-size Net2 proximity reader with a keypad.",
    "recognize": [
      "Same size as the P50, with a keypad."
    ]
  }
];
  var api = { version: '0.1.0', readers: readers };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ReaderCatalog = api;
})(typeof window !== 'undefined' ? window : this);
