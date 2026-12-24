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
 *   photo:    optional site-relative image path (assets/readers/<id>.webp), shown
 *             instead of the drawing; photoSource and photoCredit name the page
 *             the image came from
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
    "photo": "assets/readers/hid-proxpoint-plus.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/hid-6005bb00?option=HU-6005BKB00",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/hid-miniprox.webp",
    "photoSource": "https://lsc.com.au/hid-125khz-miniprox-proximity-reader-grey",
    "photoCredit": "LSC",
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
    "photo": "assets/readers/hid-thinline-ii.webp",
    "photoSource": "https://allsecurityequipment.com/products/hid-5395ck100",
    "photoCredit": "All Security Equipment",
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
    "photo": "assets/readers/hid-proxpro.webp",
    "photoSource": "https://www.barcodefactory.com/hid-global/proximity-readers/proxpro/5355agn00",
    "photoCredit": "Barcode Factory",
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
    "photo": "assets/readers/hid-proxpro-ii.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-5455BGN00",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/hid-maxiprox.webp",
    "photoSource": "https://lsc.com.au/hid-maxiprox-long-range-reader-5375agn00",
    "photoCredit": "LSC",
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
    "photo": "assets/readers/hid-iclass-r10.webp",
    "photoSource": "https://www.officedepot.com/a/products/153643/HID-iCLASS-R10-6100C-Smart-Card/",
    "photoCredit": "Office Depot",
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
    "photo": "assets/readers/hid-iclass-r30.webp",
    "photoSource": "https://ixtenso.com/technology/r30-reader.html",
    "photoCredit": "iXtenso",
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
    "oem": {
      "soldAs": [
        "Keyscan KR10SE / KR15SE"
      ]
    },
    "sources": [
      "https://www.hidglobal.com/products/readers/iclass-se/r10",
      "https://www.hidglobal.com/products/iclass-se-express-r10",
      "https://ipvm.com/reports/new-software-houses-biggest-controller",
      "https://www.eos.com.au/pub/media/doc/hid/UserGuide_HID-SEOS-R10-Express.pdf"
    ],
    "photo": "assets/readers/hid-iclass-se-r10.webp",
    "photoSource": "https://www.colorid.com/r10-reader.html",
    "photoCredit": "ColorID"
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
    "oem": {
      "soldAs": [
        "Keyscan KR40SE"
      ]
    },
    "photo": "assets/readers/hid-iclass-se-r40.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-920NTNNKV",
    "photoCredit": "ADI Global Distribution",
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
    "oem": {
      "soldAs": [
        "Keyscan KRK40SE"
      ]
    },
    "photo": "assets/readers/hid-iclass-se-rk40.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-921NTNNKP",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/hid-multiclass-se-rp10.webp",
    "photoSource": "https://www.lifesafetycom.com/product/hid-900ptnnek00000-rp10-multiclass-se-reader-mini-mulion/",
    "photoCredit": "Life Safety Consultants",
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
    "photo": "assets/readers/hid-multiclass-se-rp40.webp",
    "photoSource": "https://www.protegis.com/products/hid-920ptnnek00000",
    "photoCredit": "Protegis",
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
    "photo": "assets/readers/hid-multiclass-se-rpk40.webp",
    "photoSource": "https://knowledge.blub0x.com/Datasheets/Readers/HID/iCLASS_SE®/multiCLASS_SE®_Readers/RPK40",
    "photoCredit": "Blub0x",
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
    "photo": "assets/readers/hid-signo-20.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-20NKS020",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/hid-signo-20k.webp",
    "photoSource": "https://lsc.com.au/hid-signo-keypad-reader-20k-standard-profile-maximum-compatibility",
    "photoCredit": "LSC",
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
    "photo": "assets/readers/hid-signo-40.webp",
    "photoSource": "https://www.idwholesaler.com/40nks-00-000000.html",
    "photoCredit": "ID Wholesaler",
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
    "photo": "assets/readers/hid-signo-40k.webp",
    "photoSource": "https://www.barcodefactory.com/hid-global/proximity-readers/signo/40knks-00-000000",
    "photoCredit": "Barcode Factory",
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
      "Black with a silver bracket.",
      "The earlier iCLASS SE RB25F uses the same hardware under its original name."
    ],
    "photo": "assets/readers/hid-signo-25b.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-25BNKS100",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/hid-signo-decor-30.webp",
    "photoSource": "https://securitybrief.co.uk/story/hid-launches-signo-decor-reader-for-design-led-spaces",
    "photoCredit": "SecurityBrief",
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
    "photo": "assets/readers/wavelynx-ethos-et10.webp",
    "photoSource": "https://wavelynx.com/products/ethos-readers",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-ethos-et20.webp",
    "photoSource": "https://wavelynx.com/products/ethos-readers",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-ethos-et25.webp",
    "photoSource": "https://wavelynx.com/products/ethos-readers",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-apex-ax10.webp",
    "photoSource": "https://wavelynx.com/products/apex-access-reader",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-apex-ax15.webp",
    "photoSource": "https://wavelynx.com/products/apex-access-reader",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-apex-ax20.webp",
    "photoSource": "https://wavelynx.com/products/apex-access-reader",
    "photoCredit": "Wavelynx",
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
    "photo": "assets/readers/wavelynx-apex-ax25.webp",
    "photoSource": "https://wavelynx.com/products/apex-access-reader",
    "photoCredit": "Wavelynx",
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
    "oem": {
      "soldAs": [
        "Bosch ARC1"
      ]
    },
    "photo": "assets/readers/stid-arc1s.webp",
    "photoSource": "https://titansecuritysupply.com/?p=28211",
    "photoCredit": "Titan Security Supply",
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
    "oem": {
      "soldAs": [
        "Bosch ARC A"
      ]
    },
    "photo": "assets/readers/stid-arcs-a.webp",
    "photoSource": "https://stid-security.com/products/architect-blue-reader/",
    "photoCredit": "STid",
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
    "photo": "assets/readers/stid-arcs-b.webp",
    "photoSource": "https://stid-security.com/products/architect-blue-keypad/",
    "photoCredit": "STid",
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
    "photo": "assets/readers/stid-arcs-c.webp",
    "photoSource": "https://www.ccpartners.pl/en/systems/product/arcs-c-reader-lcd-keypad-secure-storage-eal5-bluetooth-osdpv2-interface",
    "photoCredit": "C&C Partners",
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
    "photo": "assets/readers/farpointe-p500.webp",
    "photoSource": "https://kerisys.com/products/p500-h-reader",
    "photoCredit": "Keri Systems",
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
    "oem": {
      "soldAs": [
        "Keyscan P-620"
      ]
    },
    "photo": "assets/readers/farpointe-p620.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/ZE-P620HAOSD",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/farpointe-p640.webp",
    "photoSource": "https://www.idwholesaler.com/p-640-h.html",
    "photoCredit": "ID Wholesaler",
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
    "oem": {
      "soldAs": [
        "Keyscan P-900",
        "RCI P-900-H-A"
      ]
    },
    "photo": "assets/readers/farpointe-p900.webp",
    "photoSource": "https://www.adiglobaldistribution.us/product/CQ-P900H",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/farpointe-delta3.webp",
    "photoSource": "https://www.idwholesaler.com/delta3-csn.html",
    "photoCredit": "ID Wholesaler",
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
    "photo": "assets/readers/farpointe-delta5.webp",
    "photoSource": "https://www.idwholesaler.com/delta5-csn.html",
    "photoCredit": "ID Wholesaler",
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
    "photo": "assets/readers/farpointe-delta64.webp",
    "photoSource": "https://www.smartrdistribution.com/product/farpointe-data-delta-6-4-contactless-smart-card-reader-with-keypad/",
    "photoCredit": "Smart R Distribution",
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
    "photo": "assets/readers/farpointe-csr35l.webp",
    "photoSource": "https://kerisys.com/?p=8407",
    "photoCredit": "Keri Systems",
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
    "photo": "assets/readers/farpointe-csr62l.webp",
    "photoSource": "https://www.farpointedata.com/resources/image-library.php",
    "photoCredit": "Farpointe Data",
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
    "photo": "assets/readers/farpointe-csr64l.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/ZE-CSR64LOS",
    "photoCredit": "ADI Global Distribution",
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
    "photo": "assets/readers/keri-ms3000.webp",
    "photoSource": "https://cookandboardman.com/keri-systems-ms-3000-proximity-reader-black",
    "photoCredit": "Cook and Boardman",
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
    "photo": "assets/readers/schlage-mt11.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/mt11-multi-technology-mullion-readers.html",
    "photoCredit": "Schlage",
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
    ],
    "photo": "assets/readers/schlage-mt15.webp",
    "photoSource": "https://www.allegion.co.uk/content/dam/allegionuk/Schlage_Multi_Technology_Readers_Data_Sheet_105354.pdf",
    "photoCredit": "Schlage"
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
    "photo": "assets/readers/schlage-mtk15.webp",
    "photoSource": "https://www.gokeyless.com/products/schlage-mtk15-smart-card-reader",
    "photoCredit": "GoKeyless",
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
    "photo": "assets/readers/schlage-mtb11.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/mt11-multi-technology-mullion-readers.html",
    "photoCredit": "Schlage",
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
    "photo": "assets/readers/schlage-mtb15.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/mtb15-mobile-enabled-multi-technology-wall-readers.html",
    "photoCredit": "Schlage",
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
    "photo": "assets/readers/schlage-mtkb15.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/mtkb15-mobile-enabled-multi-technology-wall-readers-with-keypad.html",
    "photoCredit": "Schlage",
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
    "photo": "assets/readers/awid-sr2400.webp",
    "photoSource": "https://allsecurityequipment.com/products/awid-sr-2400-gr-mp",
    "photoCredit": "All Security Equipment",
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
    "photo": "assets/readers/awid-kp6840.webp",
    "photoSource": "https://allsecurityequipment.com/products/awid-kp-6840-gr-mp",
    "photoCredit": "All Security Equipment",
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
    "photo": "assets/readers/verkada-ad31.webp",
    "photoSource": "https://www.red-dot.org/zh/project/verkada-access-control-ad31-ac41-57626",
    "photoCredit": "Red Dot Design Award",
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
    "photo": "assets/readers/verkada-ad32.webp",
    "photoSource": "https://www.verkada.com/blog/verkada-launches-ad32-door-reader/",
    "photoCredit": "Verkada",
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
    "photo": "assets/readers/verkada-ad33.webp",
    "photoSource": "https://www.cdw.com/product/verkada-ad33-multi-format-card-reader/7447032",
    "photoCredit": "CDW",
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
    "photo": "assets/readers/verkada-ad34.webp",
    "photoSource": "https://www.verkada.com/access-control/door-readers/ad34/",
    "photoCredit": "Verkada",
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
    "photo": "assets/readers/verkada-ad64.webp",
    "photoSource": "https://www.verkada.com/access-control/door-readers/ad64/",
    "photoCredit": "Verkada",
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
    "photo": "assets/readers/alta-smart-reader-mullion.webp",
    "photoSource": "https://avigilon.com/access-control/mullion-smart-reader",
    "photoCredit": "Avigilon",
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
    "photo": "assets/readers/alta-smart-reader-standard.webp",
    "photoSource": "https://www.visiotechsecurity.com/en/products/access-controls/avigilon-1001/readers-1002/avi-op-r2x-stnd-detail",
    "photoCredit": "Visiotech",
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
    "photo": "assets/readers/alta-keypad-reader.webp",
    "photoSource": "https://www.avigilon.com/access-control/keypad-reader-standard",
    "photoCredit": "Avigilon",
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
    "photo": "assets/readers/alta-video-reader-pro.webp",
    "photoSource": "https://www.lttpartners.com/products/avigilon-alta-op-vid-pro-rdr-video-reader-pro",
    "photoCredit": "LTT Partners",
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
    "photo": "assets/readers/alta-video-intercom-pro.webp",
    "photoSource": "https://www.avigilon.com/access-control/video-intercom-reader-pro",
    "photoCredit": "Avigilon",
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
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-apex-ax10",
      "note": "Brivo's datasheet lists the manufacturer models as AX-R5, AX-10, AX-15, AX-20, and AX-25, which are Wavelynx APEX model numbers."
    },
    "photo": "assets/readers/brivo-smart-reader-mullion.webp",
    "photoSource": "https://brivo.com/products/smart-readers",
    "photoCredit": "Brivo",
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
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-apex-ax20",
      "note": "Brivo's datasheet lists the manufacturer models as AX-R5, AX-10, AX-15, AX-20, and AX-25, which are Wavelynx APEX model numbers."
    },
    "photo": "assets/readers/brivo-smart-reader-single-gang.webp",
    "photoSource": "https://www.brivo.com/products/smart-readers",
    "photoCredit": "Brivo",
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
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-apex-ax25",
      "note": "Brivo's datasheet lists the manufacturer models as AX-R5, AX-10, AX-15, AX-20, and AX-25, which are Wavelynx APEX model numbers."
    },
    "photo": "assets/readers/brivo-smart-keypad-reader.webp",
    "photoSource": "https://brivo.com/products/smart-readers",
    "photoCredit": "Brivo",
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
    "photo": "assets/readers/lenels2-bluediamond-mini-mullion.webp",
    "photoSource": "https://nextsecuritycorp.com/products/lnl-r11330-05tb-lenel",
    "photoCredit": "Next Security Corp",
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
    "photo": "assets/readers/lenels2-bluediamond-standard.webp",
    "photoSource": "https://nextsecuritycorp.com/products/lnl-r11320-05tb-lenel",
    "photoCredit": "Next Security Corp",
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
    "photo": "assets/readers/lenels2-bluediamond-keypad.webp",
    "photoSource": "https://www.corporate.carrier.com/Images/GSP-2656-LenelS2-Blue-Diamond-Brochure_tcm558-80386.pdf",
    "photoCredit": "Carrier",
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
    "photo": "assets/readers/identiv-ts-mullion.webp",
    "photoSource": "https://www.proxcards.com/hirsch-8010abt0000-utrust-ts-mullion-hf-lf-commercial-terminal-wiegand-access-control-reader",
    "photoCredit": "ProxCards.com",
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
    "photo": "assets/readers/identiv-ts-keypad.webp",
    "photoSource": "https://www.wcsecurity.com/store/products/hirsch-8210abt0000/",
    "photoCredit": "WC Security",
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
    "photo": "assets/readers/paxton10-reader.webp",
    "photoSource": "https://source.thenbs.com/product/paxton10-slimline-reader/82beP7wsZ2pPjQio8iUF8m",
    "photoCredit": "NBS Source",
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
    "photo": "assets/readers/paxton10-keypad.webp",
    "photoSource": "https://www.paxton-access.com/products/paxton10-keypad-reader/",
    "photoCredit": "Paxton",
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
    "photo": "assets/readers/paxton-net2-p38.webp",
    "photoSource": "https://www.paxton-access.com/us/products/proximity-reader-p38-with-genuine-hid-technology/",
    "photoCredit": "Paxton",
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
    "photo": "assets/readers/paxton-net2-p50.webp",
    "photoSource": "https://source.thenbs.com/product/proximity-reader-p50/nxzhbmbm6EaBRbUmnTGRAp",
    "photoCredit": "NBS Source",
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
    "photo": "assets/readers/paxton-net2-p75.webp",
    "photoSource": "https://www.paxton-access.com/?p=8503",
    "photoCredit": "Paxton",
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
    "photo": "assets/readers/paxton-net2-kp75.webp",
    "photoSource": "https://source.thenbs.com/product/net2-proximity-keypad-kp75/uCuB6DGLKZ4SwjcSBY46qw",
    "photoCredit": "NBS Source",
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
    "photo": "assets/readers/elatec-secustos-sg30.webp",
    "photoSource": "https://www.elatec-rfid.com/en-us/product-detail/twn4-secustos-reader-series",
    "photoCredit": "ELATEC",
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
    ],
    "photo": "assets/readers/kantech-ioprox-p225.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-P225XSF",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-ioprox-p225kp.webp",
    "photoSource": "https://www.ashtonsecurity.com/products/p225kpxsf",
    "photoCredit": "Ashton Security"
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
    ],
    "photo": "assets/readers/kantech-ioprox-p325.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-P325W26",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-ioprox-p325kp.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-P325KPXSF",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-ioprox-p600.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-P600",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-iosmart-single-gang.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-KTSGSC2",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-iosmart-gen2-mullion.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-KTMULMT2",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/kantech-iosmart-gen2-single-gang.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/KW-KTSGSC2",
    "photoCredit": "ADI Global Distribution"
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
    ],
    "photo": "assets/readers/hirsch-ts-scramblepad.webp",
    "photoSource": "https://www.hirschsecure.com/us/en/products/access-control-readers/ts-scramblepad-readers",
    "photoCredit": "Hirsch"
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
    ],
    "photo": "assets/readers/hirsch-ts-scramblepad-sc.webp",
    "photoSource": "https://identivdocs.atlassian.net/wiki/spaces/HBI/pages/84936039/8336+uTrust+Touch+Secure+ScramblePad+SC+Reader",
    "photoCredit": "Identiv"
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
    ],
    "photo": "assets/readers/hirsch-scramblefactor-sf1.webp",
    "photoSource": "https://www.hirschsecure.com/products/physical-access-control-video-credentials/physical-access-readers/scramblefactor-reader",
    "photoCredit": "Hirsch"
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
    ],
    "photo": "assets/readers/hirsch-scramblefactor-sf3.webp",
    "photoSource": "https://www.hirschsecure.com/us/en-us/products/access-control-readers/scramblefactor-sf.3-reader",
    "photoCredit": "Hirsch"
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
    ],
    "photo": "assets/readers/hirsch-scrambleprox.webp",
    "photoSource": "https://www.wcsecurity.com/store/products/hirsch-ds47l-spx-ts/",
    "photoCredit": "WC Security"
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
    ],
    "photo": "assets/readers/paxton10-vandal-reader.webp",
    "photoSource": "https://www.paxton-access.com/?p=53561",
    "photoCredit": "Paxton"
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
    ],
    "photo": "assets/readers/paxton-net2-kp50.webp",
    "photoSource": "https://www.paxton-access.com/us/products/proximity-keypad-kp50/",
    "photoCredit": "Paxton"
  },
  {
    "id": "alarm-com-adc-ac-et10",
    "maker": "Alarm.com",
    "family": "alarm-com-alarm-com-access-control-readers",
    "name": "Alarm.com ADC-AC-ET10",
    "models": "ADC-AC-ET10",
    "shape": "mullion",
    "size": "5.1 x 1.7 x 0.7 in (13.0 x 4.3 x 1.8 cm)",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: HID Prox (FSK), ASK proximity, DESFire EV1/2/3, LEAF",
      "Phones: BLE / NFC (Alarm.com mobile credentials)",
      "OSDP: supported"
    ],
    "url": "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet",
    "summary": "Mullion multi-technology reader for Alarm.com Access Control: 125 kHz prox, DESFire EV1/EV2/EV3 and LEAF, NFC and Bluetooth mobile credentials; OSDP Secure Channel and Wiegand.",
    "recognize": [
      "Same housing and part-number suffix as Wavelynx Ethos ET10",
      "IP55, 5-16 VDC",
      "EV2 smart credentials only Alarm.com- or WaveLynx-branded"
    ],
    "sources": [
      "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet",
      "https://poweredbyalarm.com/eventresources/wp-content/uploads/sites/33/2022/10/ProductSummary_ADC_AccessControl_v5.pdf"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et10",
      "note": "The reader matches Wavelynx FCC filing 2AEI3WLTC-ET10-1357, and the Alarm.com datasheet requires \"Alarm.com and WaveLynx-branded\" cards for secure EV2 reading."
    },
    "photo": "assets/readers/alarm-com-adc-ac-et10.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/LA-ACET10",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "alarm-com-adc-ac-et20",
    "maker": "Alarm.com",
    "family": "alarm-com-alarm-com-access-control-readers",
    "name": "Alarm.com ADC-AC-ET20",
    "models": "ADC-AC-ET20",
    "shape": "wall",
    "size": "5.1 x 3.3 x 0.7 in (13.0 x 8.4 x 1.8 cm)",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: HID Prox (FSK), ASK proximity, DESFire EV1/2/3, LEAF",
      "Phones: BLE / NFC (Alarm.com mobile credentials)",
      "OSDP: supported"
    ],
    "url": "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet",
    "summary": "Single-gang multi-technology reader for Alarm.com Access Control; same technologies as the ET10.",
    "recognize": [
      "Single-gang version of the Wavelynx Ethos ET20 housing"
    ],
    "sources": [
      "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et20",
      "note": "The reader matches the Wavelynx Ethos ET2X FCC filing, and the Alarm.com datasheet requires \"Alarm.com and WaveLynx-branded\" cards for secure EV2 reading."
    },
    "photo": "assets/readers/alarm-com-adc-ac-et20.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/LA-ACET20",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "alarm-com-adc-ac-et25",
    "maker": "Alarm.com",
    "family": "alarm-com-alarm-com-access-control-readers",
    "name": "Alarm.com ADC-AC-ET25",
    "models": "ADC-AC-ET25",
    "shape": "wall",
    "size": "5.1 x 3.3 x 0.7 in (13.0 x 8.4 x 1.8 cm)",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: HID Prox (FSK), ASK proximity, DESFire EV1/2/3, LEAF",
      "Phones: BLE / NFC (Alarm.com mobile credentials)",
      "OSDP: supported"
    ],
    "url": "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet",
    "summary": "Single-gang multi-technology reader with keypad for Alarm.com Access Control.",
    "recognize": [
      "Single-gang keypad version of the Wavelynx Ethos ET25"
    ],
    "sources": [
      "https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Access_Control/Access_Control_Entry_Exit_Devices/Access_Control_Card_Readers_and_Keypads/Alarm.com_Access_Control_Readers_Data_Sheet",
      "https://cdn.tvc.mx/media/2420414/ADC-AC-ET25_Ficha_Técnica_Inglés.pdf"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et25",
      "note": "The reader matches the Wavelynx Ethos ET2X FCC filing, and the Alarm.com datasheet requires \"Alarm.com and WaveLynx-branded\" cards for secure EV2 reading."
    },
    "photo": "assets/readers/alarm-com-adc-ac-et25.webp",
    "photoSource": "https://alarmgrid.com/products/alarm-com-adc-ac-et25",
    "photoCredit": "Alarm Grid"
  },
  {
    "id": "pdk-red-mullion-reader",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v1",
    "name": "PDK Red Mullion Reader",
    "models": "RM, RMP, RMB, RMPB",
    "shape": "mullion",
    "size": "1.7 x 5.1 x 0.71 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "PDK"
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
    "reads": [
      "Cards and tags: 125 kHz prox (P models), 13.56 MHz high-security (DESFire)",
      "Phones: BLE (B models)",
      "OSDP: supported"
    ],
    "url": "https://www.pdk.com/readers",
    "summary": "PDK's first-generation Red high-security mullion reader: 13.56 MHz, optional 125 kHz prox (P) and Bluetooth mobile (B); OSDP and Wiegand.",
    "recognize": [
      "Part letters: M=mullion, P=prox, B=Bluetooth",
      "Same size, weight (7 oz), IP55, 5-16 V and certification list as Wavelynx Ethos ET10"
    ],
    "sources": [
      "https://www.pdk.com/readers",
      "https://www.controlledproducts.com/customer/docs/skudocs/rm-rmp-rg-rgp-rk-rkppdk-red-readers-data-sheet.pdf",
      "https://wavelynx.com/news/partner-spotlight-a-mobile-first-approach-with-pdk"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et10",
      "note": "PDK does not name the manufacturer. The match rests on published specifications identical to the Wavelynx Ethos line and a Wavelynx partner article that describes Wavelynx hardware and firmware for PDK."
    },
    "photo": "assets/readers/pdk-red-mullion-reader.webp",
    "photoSource": "https://www.pdk.com/readers",
    "photoCredit": "ProdataKey"
  },
  {
    "id": "pdk-red-single-gang-reader",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v1",
    "name": "PDK Red Single Gang Reader",
    "models": "RG, RGP, RGB, RGPB",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "PDK"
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
    "reads": [
      "Cards and tags: 125 kHz prox (P models), 13.56 MHz high-security (DESFire)",
      "Phones: BLE (B models)",
      "OSDP: supported"
    ],
    "url": "https://www.pdk.com/readers",
    "summary": "Single-gang version of PDK Red v1 (10 oz).",
    "recognize": [
      "G = single gang in part number"
    ],
    "sources": [
      "https://www.pdk.com/readers",
      "https://www.controlledproducts.com/customer/docs/skudocs/rm-rmp-rg-rgp-rk-rkppdk-red-readers-data-sheet.pdf"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et20",
      "note": "PDK does not name the manufacturer. The match rests on published specifications identical to the Wavelynx Ethos line and a Wavelynx partner article that describes Wavelynx hardware and firmware for PDK."
    },
    "photo": "assets/readers/pdk-red-single-gang-reader.webp",
    "photoSource": "https://www.pdk.com/readers",
    "photoCredit": "ProdataKey"
  },
  {
    "id": "pdk-red-keypad-reader",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v1",
    "name": "PDK Red Keypad Reader",
    "models": "RK, RKP, RKB, RKPB",
    "shape": "wall",
    "size": "3.25 x 5.1 x 0.71 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "PDK"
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
    "reads": [
      "Cards and tags: 125 kHz prox (P models), 13.56 MHz high-security (DESFire)",
      "Phones: BLE (B models)",
      "OSDP: supported"
    ],
    "url": "https://www.pdk.com/readers",
    "summary": "Single-gang keypad version of PDK Red v1 (11.3 oz).",
    "recognize": [
      "K = keypad in part number"
    ],
    "sources": [
      "https://www.pdk.com/readers",
      "https://www.controlledproducts.com/customer/docs/skudocs/rm-rmp-rg-rgp-rk-rkppdk-red-readers-data-sheet.pdf"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et25",
      "note": "PDK does not name the manufacturer. The match rests on published specifications identical to the Wavelynx Ethos line and a Wavelynx partner article that describes Wavelynx hardware and firmware for PDK."
    },
    "photo": "assets/readers/pdk-red-keypad-reader.webp",
    "photoSource": "https://www.pdk.com/readers",
    "photoCredit": "ProdataKey"
  },
  {
    "id": "pdk-red-reader-v2-mullion",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v2",
    "name": "PDK Red Reader v2 Mullion",
    "models": "RMPBV2",
    "shape": "mullion",
    "size": "5.25 x 1.81 x 0.73 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, DESFire EV2, DESFire EV3",
      "Phones: BLE",
      "OSDP: supported"
    ],
    "url": "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet",
    "summary": "Second-generation PDK Red mullion reader: 125 kHz, 13.56 MHz (DESFire EV2/EV3) and Bluetooth; OSDP and Wiegand; IP65, 5-24 VDC.",
    "recognize": [
      "IP65 and 5-24 VDC (v1 was IP55, 5-16 VDC)",
      "Slightly larger than v1: 5.25 in tall"
    ],
    "sources": [
      "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet"
    ],
    "photo": "assets/readers/pdk-red-reader-v2-mullion.webp",
    "photoSource": "https://nellyssecurity.com/products/prodatakey-rmpbv2-red-mullion-high-security-reader-rmpbv2",
    "photoCredit": "Nelly's Security"
  },
  {
    "id": "pdk-red-reader-v2-mullion-keypad",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v2",
    "name": "PDK Red Reader v2 Mullion Keypad",
    "models": "RMKPBV2",
    "shape": "mullion",
    "size": "5.25 x 1.81 x 0.92 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, DESFire EV2, DESFire EV3",
      "Phones: BLE",
      "OSDP: supported"
    ],
    "url": "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet",
    "summary": "Mullion PDK Red v2 with PIN keypad.",
    "recognize": [
      "Mullion reader with keypad, 0.92 in deep"
    ],
    "sources": [
      "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet"
    ],
    "photo": "assets/readers/pdk-red-reader-v2-mullion-keypad.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/JW-RMKPBV2",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "pdk-red-reader-v2-single-gang",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v2",
    "name": "PDK Red Reader v2 Single Gang",
    "models": "RGPBV2",
    "shape": "wall",
    "size": "5.25 x 3.29 x 0.73 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, DESFire EV2, DESFire EV3",
      "Phones: BLE",
      "OSDP: supported"
    ],
    "url": "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet",
    "summary": "Single-gang PDK Red v2 reader.",
    "recognize": [
      "Single gang, 5.25 x 3.29 in"
    ],
    "sources": [
      "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet"
    ],
    "photo": "assets/readers/pdk-red-reader-v2-single-gang.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/JW-RGPBV2",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "pdk-red-reader-v2-single-gang-keypad",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-red-readers-v2",
    "name": "PDK Red Reader v2 Single Gang Keypad",
    "models": "RKPBV2",
    "shape": "wall",
    "size": "5.25 x 3.29 x 0.92 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, DESFire EV2, DESFire EV3",
      "Phones: BLE",
      "OSDP: supported"
    ],
    "url": "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet",
    "summary": "Single-gang PDK Red v2 reader with PIN keypad.",
    "recognize": [
      "Single gang with keypad, 0.92 in deep"
    ],
    "sources": [
      "https://support.pdk.io/hc/en-us/articles/40257898621207-Red-Readers-v2-Data-Sheet"
    ],
    "photo": "assets/readers/pdk-red-reader-v2-single-gang-keypad.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/JW-RKPBV2",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "pdk-mullion-proximity-reader",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-pdk-proximity-readers",
    "name": "PDK Mullion Proximity Reader",
    "models": "RDRM",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox"
    ],
    "summary": "PDK weatherproof 125 kHz mullion proximity reader with Wiegand output.",
    "recognize": [
      "Listed as 'PDK Mullion Proximity Card Reader, Wiegand Compatible and Weatherproof (PDK-RDRM)'",
      "FCC ID 2BPQH-RDRM (125 kHz)"
    ],
    "sources": [
      "https://www.nellyssecurity.com/pdk-mullion-proximity-card-reader-wiegand-compatible-and-weatherproof-pdk-rdrm.html"
    ],
    "photo": "assets/readers/pdk-mullion-proximity-reader.webp",
    "photoSource": "https://www.nellyssecurity.com/pdk-mullion-proximity-card-reader-wiegand-compatible-and-weatherproof-pdk-rdrm.html",
    "photoCredit": "Nelly's Security"
  },
  {
    "id": "pdk-single-gang-proximity-reader",
    "maker": "ProdataKey (PDK)",
    "family": "prodatakey-pdk-pdk-proximity-readers",
    "name": "PDK Single Gang Proximity Reader",
    "models": "RDRG",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox"
    ],
    "summary": "PDK single-gang 125 kHz proximity reader with Wiegand output.",
    "recognize": [
      "Listed as 'ProdataKey RDRG Single Gang Reader Compatible Wiegand'",
      "FCC ID 2BPQH-RDRG (125 kHz)"
    ],
    "sources": [
      "https://www.walmart.com/ip/ProdataKey-RDRG-Single-Gang-Reader-Compatible-Wiegand/105815783"
    ],
    "photo": "assets/readers/pdk-single-gang-proximity-reader.webp",
    "photoSource": "https://nellyssecurity.com/products/rdrg",
    "photoCredit": "Nelly's Security"
  },
  {
    "id": "continental-access-cae-et5-cae-et10-mullion",
    "maker": "Continental Access (Napco)",
    "family": "continental-access-napco-e-access-readers",
    "name": "Continental Access CAE-ET5 / CAE-ET10 Mullion",
    "models": "CAE-ET5, CAE-ET10, NAE-ET10",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: 125 kHz prox (ET10 only), MIFARE (13.56 MHz)",
      "Phones: NFC; Bluetooth no-touch mobile credentials (ET10)"
    ],
    "summary": "Napco/Continental Access E-Access mullion reader. CAE-ET5 reads NFC and 13.56 MHz MIFARE; CAE-ET10 (and newer NAE-ET10) add 125 kHz prox and Bluetooth.",
    "recognize": [
      "'ET10' suffix, same as Wavelynx Ethos ET10"
    ],
    "sources": [
      "https://alarmax.com/customer/docs/skudocs/cac-caeet10.pdf",
      "https://napcosecurity.com/media/pdfs/A810-E-Access-Reader-Spec-Print.pdf",
      "https://www.securitysystemsnews.com/article/continental-access-introduces-e-access-readers"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et10",
      "note": "Continental Access does not name the manufacturer. The model numbers (ET5, ET10, ET20, ET25) and published specifications match the Wavelynx Ethos line."
    },
    "photo": "assets/readers/continental-access-cae-et5-cae-et10-mullion.webp",
    "photoSource": "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/21228666/continental-access-a-napco-security-group-company-continental-access-e-access-readers",
    "photoCredit": "SecurityInfoWatch"
  },
  {
    "id": "continental-access-cae-et20-cae-et25-single-gang",
    "maker": "Continental Access (Napco)",
    "family": "continental-access-napco-e-access-readers",
    "name": "Continental Access CAE-ET20 / CAE-ET25 Single Gang",
    "models": "CAE-ET20, CAE-ET25",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: 125 kHz prox, MIFARE (13.56 MHz)",
      "Phones: NFC, Bluetooth"
    ],
    "summary": "Napco/Continental E-Access single-gang reader (CAE-ET20) and single-gang keypad reader (CAE-ET25).",
    "recognize": [
      "CAE-ET25 has a keypad",
      "Same ET20/ET25 numbering as Wavelynx Ethos"
    ],
    "sources": [
      "https://alarmax.com/customer/docs/skudocs/eaccess-brochure.pdf",
      "https://napcosecurity.com/media/pdfs/A810-E-Access-Reader-Spec-Print.pdf"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "madeById": "wavelynx-ethos-et20",
      "note": "Continental Access does not name the manufacturer. The model numbers (ET5, ET10, ET20, ET25) and published specifications match the Wavelynx Ethos line."
    },
    "photo": "assets/readers/continental-access-cae-et20-cae-et25-single-gang.webp",
    "photoSource": "https://www.sdmmag.com/articles/99550-continental-access-e-access-readers-are-ultra-fast",
    "photoCredit": "SDM Magazine"
  },
  {
    "id": "software-house-swh-4100",
    "maker": "Software House",
    "family": "software-house-software-house-multi-technology-readers",
    "name": "Software House SWH-4100",
    "models": "SWH-4100, SWH-4100EG, SWH-4100-C",
    "shape": "wall",
    "size": "111 x 84 x 28 mm (4.37 x 3.31 x 1.10 in)",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox (incl. HID Prox formats), Indala (Indala variant), ISO 14443A serial number (MIFARE), ISO 15693 serial number, iCLASS serial number"
    ],
    "url": "https://www.swhouse.com/readers-and-credentials/readers",
    "summary": "Single-gang Software House (C-CURE/iSTAR) multi-technology reader that reads 125 kHz prox and the serial numbers of 13.56 MHz cards. Production ceased in November 2021.",
    "recognize": [
      "Black rectangular housing with a diagonal groove and a white label.",
      "The FCC ID on the label starts with IXL, the deister electronic code."
    ],
    "sources": [
      "https://www.swhouse.com/readers-and-credentials/readers",
      "https://cdn.tycosp.com/email_images/Software%20House/EOL/EoM%20Announcement%20-%20SWH%20Readers%20-%2018Nov2021.pdf",
      "https://sourcesecurity.com/datasheets/software-house-swh-3000/co-2554-ga/SWH_3000_4000.pdf"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "deister electronic",
      "note": "The FCC filings for this reader are held by deister electronic."
    },
    "photo": "assets/readers/software-house-swh-4100.webp",
    "photoSource": "https://literature.puertoricosupplier.com/080/SI79541.pdf",
    "photoCredit": "Software House"
  },
  {
    "id": "software-house-swh-4200-keypad",
    "maker": "Software House",
    "family": "software-house-software-house-multi-technology-readers",
    "name": "Software House SWH-4200 (keypad)",
    "models": "SWH-4200, SWH-4200EG",
    "shape": "wall",
    "size": "110.99 x 84.07 x 27.94 mm (4.37 x 3.31 x 1.10 in) with backplate",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox (all HID Prox formats), ISO 14443A serial number, ISO 15693 serial number"
    ],
    "summary": "Single-gang Software House multi-technology reader with 12-key keypad (CMD/ENTER and CE keys).",
    "recognize": [
      "12-key keypad with CMD/ENTER and CE keys"
    ],
    "sources": [
      "https://cdn.tycosp.com/email_images/Software%20House/EOL/EoM%20Announcement%20-%20SWH%20Readers%20-%2018Nov2021.pdf"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "deister electronic",
      "note": "The FCC filings for this reader are held by deister electronic."
    },
    "photo": "assets/readers/software-house-swh-4200-keypad.webp",
    "photoSource": "https://literature.puertoricosupplier.com/080/SI79541.pdf",
    "photoCredit": "Software House"
  },
  {
    "id": "software-house-swh-4000-mullion",
    "maker": "Software House",
    "family": "software-house-software-house-multi-technology-readers",
    "name": "Software House SWH-4000 (mullion)",
    "models": "SWH-4000",
    "shape": "mullion",
    "size": "120 x 45 x 25 mm per datasheet (FCC filing: 125 x 45 x 25 mm)",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, 13.56 MHz card serial numbers"
    ],
    "summary": "Mullion member of the Software House multi-technology reader family.",
    "recognize": [
      "Narrow mullion housing; FCC ID IXLPRD2SWH4000"
    ],
    "sources": [
      "https://sourcesecurity.com/datasheets/software-house-swh-3000/co-2554-ga/SWH_3000_4000.pdf"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "deister electronic",
      "note": "The FCC filings for this reader are held by deister electronic."
    },
    "photo": "assets/readers/software-house-swh-4000-mullion.webp",
    "photoSource": "https://literature.puertoricosupplier.com/080/SI79541.pdf",
    "photoCredit": "Puerto Rico Supplier"
  },
  {
    "id": "honeywell-omniprox-op30hons-mullion",
    "maker": "Honeywell",
    "family": "honeywell-omniprox",
    "name": "Honeywell OmniProx OP30HONS (mullion)",
    "models": "OP30HONS",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (125 kHz)"
    ],
    "url": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniprox-mullion-proximity-card-reader",
    "summary": "Honeywell OmniProx mullion 125 kHz proximity reader, HID Prox compatible.",
    "recognize": [
      "Honeywell branding.",
      "Reads HID-compatible proximity cards."
    ],
    "sources": [
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniprox-mullion-proximity-card-reader",
      "https://www.lifesafetycom.com/product/honeywell-op30hons-omniprox-mullion-proximity-reader-hid-compatible/"
    ],
    "photo": "assets/readers/honeywell-omniprox-op30hons-mullion.webp",
    "photoSource": "https://www.lifesafetycom.com/product/honeywell-op30hons-omniprox-mullion-proximity-reader-hid-compatible/",
    "photoCredit": "Life Safety Consultants"
  },
  {
    "id": "honeywell-omniprox-op10hons",
    "maker": "Honeywell",
    "family": "honeywell-omniprox",
    "name": "Honeywell OmniProx OP10HONS",
    "models": "OP10HONS",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (125 kHz)"
    ],
    "url": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniprox-vandal-resistantproximity-cardreader",
    "summary": "A small Honeywell OmniProx 125 kHz proximity reader that reads HID-compatible cards, with 26-bit Wiegand output.",
    "recognize": [
      "Sold as the OmniProx 2.0 Mini."
    ],
    "sources": [
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniprox-vandal-resistantproximity-cardreader",
      "https://www.adiglobaldistribution.us/product/NC-OP10HON",
      "https://www.lumen.ca/en/products/13-datacom/07-security-video-surveillance/01-access-control-systems/07-keypads-readers/p-aG9ub3AxMGhvbnM=-honop10hons-readerproxomniprox20mini"
    ],
    "photo": "assets/readers/honeywell-omniprox-op10hons.webp",
    "photoSource": "https://www.lumen.ca/en/products/13-datacom/07-security-video-surveillance/01-access-control-systems/07-keypads-readers/p-aG9ub3AxMGhvbnM=-honop10hons-readerproxomniprox20mini",
    "photoCredit": "Lumen"
  },
  {
    "id": "honeywell-omniclass-om-series",
    "maker": "Honeywell",
    "family": "honeywell-omniclass",
    "name": "Honeywell OmniClass (OM series)",
    "models": "OM15BHONCS, OM30BHONCS, OM70BHONC (long range)",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox or Indala (multi-technology models), OmniClass (iCLASS-based) 13.56 MHz"
    ],
    "url": "https://buildings.honeywell.com/ae/en/products/by-category/access-control/readers-and-keypads/card-readers/omni-class-smart-card-reader",
    "summary": "Honeywell OmniClass 13.56 MHz smart card readers. Multi-technology versions also read HID Prox or Indala cards. Honeywell lists the line as discontinued.",
    "recognize": [
      "Model codes follow the pattern OMxxBHONC. OM70 is the long-range model."
    ],
    "sources": [
      "https://buildings.honeywell.com/ae/en/products/by-category/access-control/readers-and-keypads/card-readers/omni-class-smart-card-reader",
      "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/Honeywell-Omniclass-DS-EN.pdf"
    ],
    "status": "discontinued",
    "photo": "assets/readers/honeywell-omniclass-om-series.webp",
    "photoSource": "https://buildings.honeywell.com/ae/en/products/by-category/access-control/readers-and-keypads/card-readers/omni-class-smart-card-reader",
    "photoCredit": "Honeywell"
  },
  {
    "id": "honeywell-omniclass-2-0",
    "maker": "Honeywell",
    "family": "honeywell-omniclass-2-0",
    "name": "Honeywell OmniClass 2.0",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox (multi-technology models), iCLASS SE/SR (SIO), DESFire EV1, MIFARE Classic",
      "Phones: mobile-enabled-ready models"
    ],
    "url": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniclass-2-0-multi-technology-large-mullion-reader",
    "summary": "The second-generation OmniClass family, in mini mullion, large mullion, wall switch, and keypad versions, with smart-only and multi-technology models. It supports SIO on iCLASS SE and SR cards. Honeywell lists several models as discontinued.",
    "recognize": [
      "Form factors: mini mullion, large mullion, wall switch, reader with keypad"
    ],
    "sources": [
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniclass-2-0-multi-technology-large-mullion-reader",
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniclass-2-0-mobile-enabled-ready-wall-switch-reader"
    ],
    "status": "discontinued",
    "photo": "assets/readers/honeywell-omniclass-2-0.webp",
    "photoSource": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/card-readers/omniclass-2-0-multi-technology-large-mullion-reader",
    "photoCredit": "Honeywell"
  },
  {
    "id": "honeywell-omniassure-original",
    "maker": "Honeywell",
    "family": "honeywell-omniassure",
    "name": "Honeywell OmniAssure (original)",
    "models": "OT30HONBS, OT35HONBM, OT30HONA, OT75HONAM",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE, PIV (FIPS 201)"
    ],
    "summary": "Honeywell OmniAssure contactless smart card readers for MIFARE cards, marketed as FIPS 201 compliant.",
    "recognize": [
      "Model codes follow the pattern OTxxHON."
    ],
    "sources": [
      "https://sourcesecurity.com/series/omniassure-series.html",
      "https://www.securitysales.com/news/honeywells-contactless-smart-card-readers-are-fips-201-compliant/",
      "https://www.securityinformed.com/honeywell-security-ot30honbs-access-control-reader-technical-details.html"
    ],
    "photo": "assets/readers/honeywell-omniassure-original.webp",
    "photoSource": "https://honeywellbuildings.in/intelligent-security/enterprise-solution/access-control-system/reader/smartcard-reader",
    "photoCredit": "Honeywell"
  },
  {
    "id": "honeywell-omniassure-touch",
    "maker": "Honeywell",
    "family": "honeywell-omniassure-touch",
    "name": "Honeywell OmniAssure Touch",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: multiple 125 kHz prox technologies, 13.56 MHz smart credentials",
      "Phones: BLE (OmniAssure mobile credentials, PKI-based)"
    ],
    "url": "https://hbtmkto.honeywell.com/Omni-Assure.html",
    "summary": "Honeywell reader range (2019) for 13.56 MHz smart cards, low-frequency prox and BLE mobile credentials; available in mullion and wall-switch sizes, with or without keypad.",
    "recognize": [
      "Mullion and wall-switch sizes, optional keypad",
      "Photo shows the mullion keypad version"
    ],
    "sources": [
      "https://hbtmkto.honeywell.com/Omni-Assure.html",
      "https://www.imotionsecurite.com/pdf/honeywell/Honeywell-OmniAssure-Touch-Overview.pdf",
      "https://cdn.adiglobal.de/pim/Original/10004/ODKEV28N38_Product-Data-Sheet.pdf",
      "https://www.securityinformed.com/news/honeywell-expands-reader-offering-omniassure-touch-co-2173-ga-npr.1574326810.html"
    ],
    "photo": "assets/readers/honeywell-omniassure-touch.webp",
    "photoSource": "https://www.imotionsecurite.com/pdf/honeywell/Honeywell-OmniAssure-Touch-Overview.pdf",
    "photoCredit": "Honeywell"
  },
  {
    "id": "amag-symmetry-blue-929f-mullion",
    "maker": "AMAG Technology",
    "family": "amag-technology-symmetry-blue",
    "name": "AMAG Symmetry Blue 929F mullion",
    "models": "929F, 929F-W (Wallet)",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, 13.56 MHz smart cards",
      "Phones: BLE (Symmetry Mobile app), NFC",
      "Wallet: Apple and Google Wallet (W variant)",
      "OSDP: supported"
    ],
    "url": "https://amag.com/resources/symmetry-blue-bluetooth-transition-reader/",
    "summary": "AMAG Symmetry Blue multi-technology mullion reader: 125 kHz, 13.56 MHz, NFC and Bluetooth app credentials; Wiegand, OSDP, F2F and 20 mA (MCLP) outputs; W variant adds Apple/Google Wallet.",
    "recognize": [
      "Output options include F2F and MCLP (unusual, AMAG-specific)"
    ],
    "sources": [
      "https://amag.com/resources/symmetry-blue-bluetooth-transition-reader/",
      "https://www.amag.com/wp-content/uploads/2026/03/AMAG-Symmetry-Blue-Feb26.pdf",
      "https://www.sourcesecurity.com/amag-929f-w-access-control-reader-technical-details.html",
      "https://www.amag.com/wp-content/uploads/2023/12/AMAG_Sym_Blue_2022.pdf"
    ],
    "photo": "assets/readers/amag-symmetry-blue-929f-mullion.webp",
    "photoSource": "https://www.amag.com/wp-content/uploads/2026/03/AMAG-Symmetry-Blue-Feb26.pdf",
    "photoCredit": "AMAG Technology"
  },
  {
    "id": "keyscan-ks40knks1-hid-signo-40k",
    "maker": "Keyscan",
    "family": "keyscan-dormakaba-hid-hid-signo-for-keyscan",
    "name": "Keyscan KS40KNKS1 (HID Signo 40K)",
    "models": "KS40KNKS1",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "summary": "Keyscan-part-numbered HID Signo wall mount reader with keypad, replacing discontinued HID 125 kHz readers for Keyscan systems. Technology support follows the HID Signo 40K already in the catalog.",
    "recognize": [
      "HID Signo housing, Keyscan part number"
    ],
    "sources": [
      "https://www.adiglobaldistribution.us/catalog/shop-brands/keyscan-by-dormakaba",
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/standard-frequency-readers-credentials/hid-reader-series--ka_500220"
    ],
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-signo-40k"
    },
    "photo": "assets/readers/keyscan-ks40knks1-hid-signo-40k.webp",
    "photoSource": "https://www.adiglobaldistribution.pr/Product/CQ-KS40KNKS2",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "avigilon-ac-hid-read-iclass-se-r10",
    "maker": "Avigilon",
    "family": "avigilon-avigilon-unity-acm-hid-readers",
    "name": "Avigilon AC-HID-READ-ICLASS-SE-R10",
    "models": "AC-HID-READ-ICLASS-SE-R10",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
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
    "reads": [
      "Cards and tags: iCLASS SE, iCLASS"
    ],
    "summary": "Avigilon part number for the HID iCLASS SE R10 13.56 MHz mullion reader, sold for Avigilon Unity / ACM.",
    "recognize": [
      "Physically an HID iCLASS SE R10"
    ],
    "sources": [
      "https://mayflex.com/shop/product/AC-HID-READ-ICLASS-SE-R10"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-iclass-se-r10"
    },
    "photo": "assets/readers/avigilon-ac-hid-read-iclass-se-r10.webp",
    "photoSource": "https://www.smartrdistribution.com/product/hid-iclass-se-r10-reader-base-part-number-900nt/",
    "photoCredit": "Smart R Distribution"
  },
  {
    "id": "avigilon-ac-hid-read-iclass-se-rp40",
    "maker": "Avigilon",
    "family": "avigilon-avigilon-unity-acm-hid-readers",
    "name": "Avigilon AC-HID-READ-ICLASS-SE-RP40",
    "models": "AC-HID-READ-ICLASS-SE-RP40",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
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
    "reads": [
      "Cards and tags: HID Prox, iCLASS SE, iCLASS"
    ],
    "summary": "Avigilon part number for the HID iCLASS SE RP40 multi-technology wall reader.",
    "recognize": [
      "Physically an HID iCLASS SE RP40"
    ],
    "sources": [
      "https://www.adiglobaldistribution.pr/Catalog/shopproducts/access-control/keypads-readers/smart-card-readers/HA-LASSSERP"
    ],
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-multiclass-se-rp40"
    },
    "photo": "assets/readers/avigilon-ac-hid-read-iclass-se-rp40.webp",
    "photoSource": "https://www.cdw.com/product/hid-multiclass-se-rp40-access-control-terminal-black/4224629",
    "photoCredit": "CDW"
  },
  {
    "id": "unifi-g3-reader",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G3 Reader",
    "models": "UA-G3",
    "shape": "mullion",
    "size": "93 x 40 x 36.5 mm",
    "ledNote": "R/G/B/W status LEDs (shape not stated)",
    "markings": [],
    "features": [
      "glass"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.1 + NFC (UniFi Identity / Touch Pass)",
      "Wallet: Apple Wallet and Google Wallet (Touch Pass)",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g3",
    "summary": "A compact third-generation UniFi Access reader that connects to the UniFi hub over PoE Ethernet. It reads 13.56 MHz NFC cards (MIFARE Classic and DESFire), phones over Bluetooth and NFC, and Apple and Google Wallet passes. A hand-wave sensor can act as request to exit.",
    "recognize": [
      "Narrow 93 x 40 mm glass-front body",
      "RJ45 PoE cable instead of Wiegand/RS-485 wires",
      "Proximity sensor and speaker; IP55"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g3"
    ],
    "photo": "assets/readers/unifi-g3-reader.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g3",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g2-reader",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G2 Reader",
    "models": "UA-G2, UA-G2-Black",
    "shape": "mullion",
    "size": "93 x 40 x 36.5 mm",
    "colors": [
      "white",
      "black"
    ],
    "ledNote": "R/G/B/W status LEDs (shape not stated)",
    "markings": [],
    "features": [
      "glass"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.1 + NFC (UniFi Identity)",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g2",
    "summary": "Second-generation compact PoE NFC reader for UniFi Access; same housing size as the G3 Reader but without wallet (ECP 2.0) support listed.",
    "recognize": [
      "Same 93 x 40 mm body as G3 Reader",
      "Black variant UA-G2-Black",
      "PoE RJ45 connection"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g2"
    ],
    "photo": "assets/readers/unifi-g2-reader.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g2",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g3-reader-pro",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G3 Reader Pro",
    "models": "UA-G3-Pro-W, UA-G3-Pro-B",
    "shape": "mullion",
    "size": "160 x 40.4 x 40.55 mm",
    "colors": [
      "white",
      "black"
    ],
    "ledNote": "R/G/B/W/Amber status LEDs",
    "markings": [],
    "features": [
      "camera",
      "touchscreen",
      "glass",
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.2 + NFC, QR code",
      "Wallet: Apple Wallet and Google Wallet",
      "Biometric: face (Face Unlock)",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g3-pro",
    "summary": "Tall narrow PoE reader/intercom with 4.7-inch portrait touchscreen (PIN), 12 MP camera, two-way audio, NFC cards, mobile, QR, wallet and face unlock.",
    "recognize": [
      "Tall 160 x 40 mm glass face with a narrow touchscreen strip and camera at top",
      "Doorbell/intercom function",
      "PoE GbE cable"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g3-pro"
    ],
    "photo": "assets/readers/unifi-g3-reader-pro.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g3-pro",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g2-reader-pro",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G2 Reader Pro",
    "models": "UA-G2-Pro, UA-G2-Pro-Black",
    "shape": "mullion",
    "size": "160 x 40.4 x 40.55 mm",
    "colors": [
      "white",
      "black"
    ],
    "ledNote": "R/G/B/W/Amber status LEDs",
    "markings": [],
    "features": [
      "camera",
      "touchscreen",
      "glass",
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.2 + NFC, QR code",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g2-pro",
    "summary": "Second-generation version of the Reader Pro: same 160 x 40 mm housing with camera, touchscreen PIN, intercom, NFC and mobile; no wallet listed.",
    "recognize": [
      "Identical housing to G3 Reader Pro",
      "Black variant available"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g2-pro"
    ],
    "photo": "assets/readers/unifi-g2-reader-pro.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g2-pro",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g3-reader-flex",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G3 Reader Flex",
    "models": "UA-G3-Flex",
    "shape": "square",
    "size": "88 x 88 x 36.5 mm",
    "ledNote": "R/G/B/W status LEDs",
    "markings": [],
    "features": [
      "keypad",
      "glass"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.1 + NFC",
      "Wallet: Apple Wallet and Google Wallet",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g3-flex",
    "summary": "Square PoE NFC reader with 12 capacitive keypad buttons (PIN), wallet and mobile support.",
    "recognize": [
      "Square 88 x 88 mm face with touch keypad",
      "PoE network cable"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g3-flex"
    ],
    "photo": "assets/readers/unifi-g3-reader-flex.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g3-flex",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g3-reader-fingerprint",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G3 Reader Fingerprint",
    "models": "UA-G3-Fingerprint",
    "shape": "mullion",
    "size": "126.2 x 45 x 56.9 mm",
    "ledNote": "R/G/B/W status LEDs",
    "markings": [],
    "features": [
      "fingerprint",
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, MIFARE Ultralight, DESFire, NFC",
      "Phones: BLE 4.2 + NFC",
      "Wallet: Apple Wallet and Google Wallet",
      "Biometric: fingerprint (capacitive, 300 templates)",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g3-fingerprint",
    "summary": "PoE reader with capacitive fingerprint sensor, PIN keypad, NFC cards, mobile and wallet.",
    "recognize": [
      "Narrow body with fingerprint pad",
      "Deeper housing (56.9 mm)"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g3-fingerprint"
    ],
    "photo": "assets/readers/unifi-g3-reader-fingerprint.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g3-fingerprint",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-retrofit-reader",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi Retrofit Reader",
    "models": "UA-Retrofit-Reader",
    "shape": "mullion",
    "size": "117 x 45 x 13.3 mm",
    "ledNote": "R/G/B/W status LEDs",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, MIFARE Ultralight, DESFire, NFC",
      "Phones: BLE 4.1 + NFC",
      "Wallet: Apple Wallet and Google Wallet",
      "OSDP: supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader",
    "summary": "Thin 12 VDC OSDP v2 (RS-485) reader for the UniFi Retrofit Hub, reusing existing reader cabling.",
    "recognize": [
      "Very thin (13.3 mm) narrow body",
      "Wired with RS-485/12 V conductors rather than Ethernet"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader"
    ],
    "photo": "assets/readers/unifi-retrofit-reader.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-retrofit-reader-fingerprint",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi Retrofit Reader Fingerprint",
    "models": "UA-Retrofit-Reader-Fingerprint",
    "shape": "mullion",
    "size": "126.2 x 45 x 49 mm",
    "ledNote": "R/G/B/W status LEDs",
    "markings": [],
    "features": [
      "fingerprint",
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, MIFARE Ultralight, DESFire, NFC",
      "Phones: BLE 4.2 + NFC",
      "Wallet: Apple Wallet and Google Wallet",
      "Biometric: fingerprint (300 templates)",
      "OSDP: supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader-fingerprint",
    "summary": "OSDP v2 RS-485 version of the fingerprint reader for retrofit installs on existing wiring.",
    "recognize": [
      "Looks like G3 Reader Fingerprint but wired on RS-485/12 V"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader-fingerprint"
    ],
    "photo": "assets/readers/unifi-retrofit-reader-fingerprint.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-retrofit-reader-fingerprint",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-access-ultra",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi Access Ultra",
    "models": "UA-Ultra",
    "shape": "mullion",
    "size": "126 x 45 x 37.45 mm",
    "ledNote": "R/G/B/W status LEDs",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, MIFARE Ultralight, DESFire, NFC",
      "Phones: BLE 4.2"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-ultra",
    "summary": "Reader with built-in single-door hub (12 V lock relay output, PoE+ powered, tamper switch); reads NFC cards and mobile.",
    "recognize": [
      "Narrow reader that also has lock wiring terminals (powered lock relay)",
      "PoE+ powered"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-ultra"
    ],
    "photo": "assets/readers/unifi-access-ultra.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-ultra",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-reader-lite",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi Reader Lite",
    "models": "UA-Lite, UA-Reader-Lite",
    "shape": "mullion",
    "size": "94.9 x 40 x 31.1 mm",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: NFC 13.56 MHz",
      "Phones: BLE 4.1",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-reader-lite",
    "summary": "First-generation compact PoE NFC reader for UniFi Access.",
    "recognize": [
      "Narrow 95 x 40 mm body, PoE Ethernet"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-reader-lite",
      "https://dl.ubnt.com/qsg/UA-Lite/UA-Lite_EN.html",
      "https://techspecs.ui.com/unifi/door-access/ua-reader-lite?subcategory=all-door-access"
    ],
    "photo": "assets/readers/unifi-reader-lite.webp",
    "photoSource": "https://dl.ubnt.com/qsg/UA-Lite/UA-Lite_EN.html",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "unifi-g3-intercom",
    "maker": "Ubiquiti",
    "family": "ubiquiti-unifi-access",
    "name": "UniFi G3 Intercom",
    "models": "UA-G3-Intercom",
    "shape": "large",
    "size": "324.8 x 113.7 x 28.3 mm",
    "ledNote": "Amber LED",
    "markings": [],
    "features": [
      "camera",
      "touchscreen",
      "glass",
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa (ID only), NFC",
      "Phones: BLE 4.2 + NFC, QR code",
      "Wallet: Apple Wallet and Google Wallet",
      "Biometric: face (Face Unlock)",
      "OSDP: not supported"
    ],
    "url": "https://techspecs.ui.com/unifi/door-access/ua-g3-intercom",
    "summary": "Large IP65 building-entry intercom with 7-inch touchscreen, 8 MP camera, NFC card reader, PIN, QR, wallet and face unlock.",
    "recognize": [
      "Tall 325 mm panel with 7-inch portrait screen",
      "Optional gooseneck pedestal and sunshield"
    ],
    "sources": [
      "https://techspecs.ui.com/unifi/door-access/ua-g3-intercom"
    ],
    "photo": "assets/readers/unifi-g3-intercom.webp",
    "photoSource": "https://techspecs.ui.com/unifi/door-access/ua-g3-intercom",
    "photoCredit": "Ubiquiti"
  },
  {
    "id": "kisi-reader-pro-2",
    "maker": "Kisi",
    "family": "kisi-reader-pro",
    "name": "Kisi Reader Pro 2",
    "models": "Reader Pro 2.0, Reader Pro 2.1 (HF/LF and HF-only versions)",
    "shape": "mullion",
    "size": "123 x 50 x 15 mm (backplate 148 x 75 x 3 mm)",
    "colors": [
      "black"
    ],
    "led": "ring",
    "ledNote": "LED circle; white idle, breathing when searching for phone, green grant, red deny",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz (third-party RFID cards), Kisi cards, third-party NFC cards",
      "Phones: BLE and NFC (Kisi app, MotionSense)",
      "Wallet: Apple Wallet (Reader Pro 2.1, ECP 2.0 certified)"
    ],
    "url": "https://www.getkisi.com/products/reader",
    "summary": "Black IP network reader (PoE or 12-24 VDC) with an LED ring; reads 125 kHz and 13.56 MHz cards plus phones. Version 2.1 adds Apple Wallet and two-wire adapter support.",
    "recognize": [
      "Black slim body with circular LED",
      "Do-not-cover proximity sensor under LED",
      "Magnetic tamper sensor; aluminum mounting frame"
    ],
    "sources": [
      "https://www.getkisi.com/products/reader",
      "https://docs.kisi.io/access_control/hardware/readers/kisi_reader_pro_2/",
      "https://docs.kisi.io/access_control/hardware/readers/"
    ],
    "photo": "assets/readers/kisi-reader-pro-2.webp",
    "photoSource": "https://www.getkisi.com/products/reader",
    "photoCredit": "Kisi"
  },
  {
    "id": "kisi-reader-pro-1",
    "maker": "Kisi",
    "family": "kisi-reader-pro",
    "name": "Kisi Reader Pro 1",
    "models": "Reader Pro (KRP50 indoor, KRP80 outdoor)",
    "shape": "wall",
    "size": "147 x 74 x 41 mm",
    "colors": [
      "gray"
    ],
    "led": "bar",
    "ledNote": "LED strip feedback",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: Kisi cards, third-party NFC cards",
      "Phones: BLE and NFC (Kisi app)"
    ],
    "url": "https://docs.kisi.io/access_control/hardware/readers/kisi_reader_pro_1/",
    "summary": "First-generation Kisi network reader in graphite gray plastic with an LED strip; NFC cards and phones only (no 125 kHz).",
    "recognize": [
      "Graphite gray, 5.8 x 2.95 in",
      "LED strip",
      "Wi-Fi or PoE Ethernet"
    ],
    "sources": [
      "https://docs.kisi.io/access_control/hardware/readers/kisi_reader_pro_1/"
    ],
    "photo": "assets/readers/kisi-reader-pro-1.webp",
    "photoSource": "https://docs.kisi.io/access_control/hardware/readers/kisi_reader_pro_1/",
    "photoCredit": "Kisi"
  },
  {
    "id": "rhombus-dr20",
    "maker": "Rhombus",
    "family": "rhombus-door-readers",
    "name": "Rhombus DR20",
    "models": "DR20",
    "shape": "mullion",
    "size": "130 x 50 x 20 mm",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: ISO 14443A (CSN), Rhombus Badge",
      "Phones: BLE / NFC (Rhombus Key app)",
      "OSDP: supported"
    ],
    "url": "https://www.rhombus.com/access-control/door-readers/dr20/",
    "summary": "Mullion OSDP (RS-485) reader for the Rhombus DC20 controller; reads Rhombus badges, ISO 14443A CSN and the Rhombus Key app. IP65.",
    "recognize": [
      "Rhombus logo",
      "Mullion 50 x 130 mm",
      "Wired to Rhombus DC20 on RS-485"
    ],
    "sources": [
      "https://www.rhombus.com/access-control/door-readers/dr20/",
      "https://www.rhombus.com/files/specs/DR20.pdf"
    ],
    "photo": "assets/readers/rhombus-dr20.webp",
    "photoSource": "https://www.rhombus.com/access-control/door-readers/dr20/",
    "photoCredit": "Rhombus"
  },
  {
    "id": "rhombus-dr40-video-intercom-reader",
    "maker": "Rhombus",
    "family": "rhombus-door-readers",
    "name": "Rhombus DR40 Video Intercom Reader",
    "models": "DR40",
    "shape": "mullion",
    "size": "165 x 50 x 35.1 mm",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "camera",
      "button"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: ISO 14443A (CSN), Rhombus Badge",
      "Phones: BLE / NFC (Rhombus Key app), Wave to Unlock",
      "OSDP: supported"
    ],
    "url": "https://www.rhombus.com/access-control/door-readers/dr40",
    "summary": "Mullion video intercom reader with 5 MP camera, two-way audio and built-in relay; OSDP to DC20 controller; IP65.",
    "recognize": [
      "Taller mullion (165 mm) with camera lens at top",
      "Rhombus logo"
    ],
    "sources": [
      "https://www.rhombus.com/access-control/door-readers/dr40",
      "https://www.rhombus.com/files/specs/DR40.pdf",
      "https://www.rhombus.com/files/manuals/DR40-Manual.pdf"
    ],
    "photo": "assets/readers/rhombus-dr40-video-intercom-reader.webp",
    "photoSource": "https://www.rhombus.com/access-control/door-readers/dr40",
    "photoCredit": "Rhombus"
  },
  {
    "id": "swiftlane-swiftreader-x",
    "maker": "Swiftlane",
    "family": "swiftlane-swiftreader",
    "name": "Swiftlane SwiftReader X",
    "models": "SwiftReader X",
    "shape": "large",
    "size": "Flush-mount cutout approx. 13.26 x 4.80 x 2.24 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "camera",
      "touchscreen",
      "keypad"
    ],
    "reads": [
      "Phones: BLE (Swiftlane app), remote unlock",
      "Biometric: face"
    ],
    "url": "https://swiftlane.com/swiftreader-x",
    "summary": "Face-recognition video intercom/reader terminal with PIN and mobile unlock, PoE; can accept an external Wiegand card reader.",
    "recognize": [
      "Tall face-recognition panel",
      "Swiftlane branding"
    ],
    "sources": [
      "https://swiftlane.com/swiftreader-x",
      "https://go.swiftlane.com/hubfs/PDF%20Downloads/Swiftreader-X-installation-manual.pdf"
    ],
    "photo": "assets/readers/swiftlane-swiftreader-x.webp",
    "photoSource": "https://swiftlane.com/swiftreader-x",
    "photoCredit": "Swiftlane"
  },
  {
    "id": "axis-a4020-e-reader",
    "maker": "Axis",
    "family": "axis-axis-readers",
    "name": "AXIS A4020-E Reader",
    "models": "A4020-E",
    "shape": "mullion",
    "size": "121 x 48 x 27 mm",
    "ledNote": "RGB LED for user feedback, plus buzzer",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, DESFire EV1/EV2/EV3",
      "OSDP: supported"
    ],
    "url": "https://www.axis.com/products/axis-a4020-e",
    "summary": "Mullion 13.56 MHz OSDP reader (IP65, IK07) for Axis door controllers.",
    "recognize": [
      "Axis logo",
      "Mullion 121 x 48 mm",
      "OSDP address DIP switches"
    ],
    "sources": [
      "https://www.axis.com/products/axis-a4020-e",
      "https://www.axis.com/dam/public/2a/6c/4e/datasheet-axis-a4020-e-reader-en-US-499649.pdf",
      "https://device.report/axis/a4020-e",
      "https://axis.com/products/axis-a4020-e"
    ],
    "status": "discontinued",
    "photo": "assets/readers/axis-a4020-e-reader.webp",
    "photoSource": "https://www.axis.com/products/axis-a4020-e",
    "photoCredit": "Axis"
  },
  {
    "id": "axis-a4120-e-reader-with-keypad",
    "maker": "Axis",
    "family": "axis-axis-readers",
    "name": "AXIS A4120-E Reader with Keypad",
    "models": "A4120-E",
    "shape": "wall",
    "size": "121 x 85 x 27 mm",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE Plus, DESFire",
      "OSDP: supported"
    ],
    "url": "https://www.axis.com/products/axis-a4120-e",
    "summary": "Single-gang 13.56 MHz OSDP reader with a capacitive 3x4 touch keypad, IP66/NEMA 4X.",
    "recognize": [
      "Axis logo",
      "Capacitive 3x4 keypad",
      "Single-gang 121 x 85 mm"
    ],
    "sources": [
      "https://www.axis.com/products/axis-a4120-e",
      "https://www.axis.com/dam/public/be/95/0e/datasheet-axis-a4120-e-reader-with-keypad-en-US-499650.pdf",
      "https://secure.axis.com/products/axis-a4120-e/support"
    ],
    "status": "discontinued",
    "photo": "assets/readers/axis-a4120-e-reader-with-keypad.webp",
    "photoSource": "https://www.axis.com/products/axis-a4120-e",
    "photoCredit": "Axis"
  },
  {
    "id": "isonas-rc-04-reader-controller-mullion",
    "maker": "ISONAS",
    "family": "isonas-pure-ip-powernet",
    "name": "ISONAS RC-04 Reader-Controller (mullion)",
    "models": "RC-04-PRX-M, RC-04-MCT-M",
    "shape": "mullion",
    "size": "5.1 x 1.7 x 0.75 in (reseller)",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox (PRX models), DESFire EV3, iCLASS, ISO 14443A/B"
    ],
    "url": "https://us.allegion.com/en/products/brands/isonas/rc-04-reader-controller.html",
    "summary": "PoE reader with the door controller built in (single CAT5 cable for power and data); PRX = 125 kHz, MCT = multi-technology 13.56 MHz.",
    "recognize": [
      "ISONAS logo",
      "Single Ethernet cable, lock wired at the door",
      "Part number suffix PRX or MCT, M = mullion"
    ],
    "sources": [
      "https://us.allegion.com/en/products/brands/isonas/rc-04-reader-controller.html",
      "https://us.allegion.com/content/dam/allegion-us-2/web-files/isonas/information-documents/ISONAS_RC04_Reader_Specification_112320.pdf",
      "https://shop.imlss.com/item_view/item/340157?_b=164508"
    ],
    "photo": "assets/readers/isonas-rc-04-reader-controller-mullion.webp",
    "photoSource": "https://www.southernlock.com/itemdetail/406-0010",
    "photoCredit": "Southern Lock and Supply"
  },
  {
    "id": "isonas-rc-04-reader-controller-wall-keypad",
    "maker": "ISONAS",
    "family": "isonas-pure-ip-powernet",
    "name": "ISONAS RC-04 Reader-Controller (wall / keypad)",
    "models": "RC-04-PRX-W, RC-04-MCT-W, RC-04-PRX-WK, RC-04-MCT-WK",
    "shape": "wall",
    "size": "5.1 x 3.25 x 0.71-0.75 in (reseller)",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox (PRX models), DESFire EV3, iCLASS, ISO 14443A/B"
    ],
    "url": "https://us.allegion.com/en/products/brands/isonas/rc-04-reader-controller.html",
    "summary": "Single-gang version of the RC-04 PoE reader-controller; WK suffix models add a keypad.",
    "recognize": [
      "ISONAS logo",
      "Suffix W = wall, WK = wall keypad"
    ],
    "sources": [
      "https://us.allegion.com/en/products/brands/isonas/rc-04-reader-controller.html",
      "https://us.allegion.com/content/dam/allegion-us-2/web-files/isonas/information-documents/ISONAS_RC04_Reader_Specification_112320.pdf",
      "https://www.adiglobaldistribution.us/Product/IX-RC04PRXWK"
    ],
    "photo": "assets/readers/isonas-rc-04-reader-controller-wall-keypad.webp",
    "photoSource": "https://www.beachaudio.com/isonas-rc-04-mct-wk-wall-mount-keypad-reader-ctlr-accs-13-56m-125khz-ble-backlit-rc04mctwk/",
    "photoCredit": "Beach Audio"
  },
  {
    "id": "butterflymx-mullion-reader",
    "maker": "ButterflyMX",
    "family": "butterflymx-butterflymx-access-readers",
    "name": "ButterflyMX Mullion Reader",
    "models": "Mullion Reader",
    "shape": "mullion",
    "size": "5.1 x 1.7 x 0.71 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz (ButterflyMX fobs/cards)",
      "Phones: ButterflyMX app"
    ],
    "url": "https://shop.butterflymx.com/products/mullion-reader",
    "summary": "Mullion 13.56 MHz and mobile reader (IP55) for the ButterflyMX cloud access controller.",
    "recognize": [
      "ButterflyMX branding."
    ],
    "sources": [
      "https://shop.butterflymx.com/products/mullion-reader",
      "https://butterflymx.com/products/access-control-system/fact-sheet/"
    ],
    "photo": "assets/readers/butterflymx-mullion-reader.webp",
    "photoSource": "https://shop.butterflymx.com/products/mullion-reader",
    "photoCredit": "ButterflyMX"
  },
  {
    "id": "butterflymx-single-gang-reader",
    "maker": "ButterflyMX",
    "family": "butterflymx-butterflymx-access-readers",
    "name": "ButterflyMX Single Gang Reader",
    "models": "Single Gang Reader",
    "shape": "wall",
    "size": "5.1 x 3.25 x 0.71 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz",
      "Phones: ButterflyMX app"
    ],
    "url": "https://butterflymx.com/products/access-control-system/fact-sheet/",
    "summary": "Single-gang version of the ButterflyMX cloud reader (13.56 MHz + mobile), IP55.",
    "recognize": [
      "ButterflyMX branding"
    ],
    "sources": [
      "https://butterflymx.com/products/access-control-system/fact-sheet/",
      "https://grow.butterflymx.com/hubfs/Installers/Cut%20sheets/butterflymx-single-gang-reader-cutsheet.pdf"
    ],
    "photo": "assets/readers/butterflymx-single-gang-reader.webp",
    "photoSource": "https://butterflymx.com/products/access-control-system/fact-sheet/",
    "photoCredit": "ButterflyMX"
  },
  {
    "id": "butterflymx-keypad-reader",
    "maker": "ButterflyMX",
    "family": "butterflymx-butterflymx-access-readers",
    "name": "ButterflyMX Keypad Reader",
    "models": "Keypad Reader",
    "shape": "wall",
    "size": "5.1 x 3.25 x 0.71 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz",
      "Phones: ButterflyMX app"
    ],
    "url": "https://butterflymx.com/products/access-control-system/fact-sheet/",
    "summary": "Single-gang keypad reader (PIN, 13.56 MHz, mobile) for ButterflyMX access control.",
    "recognize": [
      "ButterflyMX branding",
      "Keypad"
    ],
    "sources": [
      "https://butterflymx.com/products/access-control-system/fact-sheet/"
    ],
    "photo": "assets/readers/butterflymx-keypad-reader.webp",
    "photoSource": "https://butterflymx.com/products/access-control-system/fact-sheet/",
    "photoCredit": "ButterflyMX"
  },
  {
    "id": "latch-r2",
    "maker": "Latch",
    "family": "latch-latch-r-series",
    "name": "Latch R2",
    "models": "R2",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: NFC keycards",
      "Phones: Latch app"
    ],
    "url": "https://support.door.com/hc/en-us/articles/41305315258391-Latch-R2-specifications",
    "summary": "Wall-mounted reader, keypad and entry device with dry-contact relay; standalone or panel mode via Wiegand or RS-485. Unlocks with app, door code or keycard.",
    "recognize": [
      "Latch branding",
      "Keypad",
      "FCC ID 2AK5B-R2 on label"
    ],
    "sources": [
      "https://support.door.com/hc/en-us/articles/41305315258391-Latch-R2-specifications",
      "https://support.door.com/hc/en-us/articles/41305069517719-Latch-R2-overview"
    ],
    "photo": "assets/readers/latch-r2.webp",
    "photoSource": "https://shop.door.com/products/latch-r2-copy",
    "photoCredit": "Latch"
  },
  {
    "id": "latch-r",
    "maker": "Latch",
    "family": "latch-latch-r-series",
    "name": "Latch R",
    "models": "Latch R",
    "shape": "wall",
    "size": "5.6 x 3.2 x 0.8 in",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "keypad",
      "camera"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: NFC card",
      "Phones: Latch app (smartphone)"
    ],
    "summary": "The original Latch R reader and door controller for building entrances. It opens with a phone, an NFC card, or a door code.",
    "recognize": [
      "Latch branding",
      "Surface mount on single-gang box"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0578/4276/1779/files/Latch_R_specs.pdf"
    ],
    "photo": "assets/readers/latch-r.webp",
    "photoSource": "https://good-design.org/projects/latch-r/",
    "photoCredit": "Good Design Australia"
  },
  {
    "id": "brivo-acs100-reader-controller",
    "maker": "Brivo",
    "family": "brivo-acs100",
    "name": "Brivo ACS100 Reader/Controller",
    "models": "ACS100 (mullion, single gang, keypad)",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, 13.56 MHz smart cards (MIFARE/DESFire CSN)",
      "Phones: Brivo Mobile Pass",
      "OSDP: supported"
    ],
    "url": "https://brivo.com/acs100",
    "summary": "Brivo reader with the single-door controller built in (PoE or 12 VDC), IP55; mullion, single-gang and keypad versions; supports one external OSDP reader.",
    "recognize": [
      "Brivo logo",
      "Reader with lock wiring at the door",
      "Mullion/single gang/keypad variants"
    ],
    "sources": [
      "https://brivo.com/acs100",
      "https://resources.brivo.com/data-sheets/brivo-acs100-data-sheet",
      "https://www.brivo.com/resource-library/brivo-launches-unified-reader-controller-with-acs100/"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "note": "Industry reporting (IPVM) describes the ACS100 as contract manufactured by Wavelynx from its Ethos design. Brivo does not state this itself."
    },
    "photo": "assets/readers/brivo-acs100-reader-controller.webp",
    "photoSource": "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/21152622/brivo-systems-inc-brivos-acs100-allinone-reader-and-controller",
    "photoCredit": "SecurityInfoWatch"
  },
  {
    "id": "brivo-door-station",
    "maker": "Brivo",
    "family": "brivo-brivo-door-station",
    "name": "Brivo Door Station",
    "models": "Brivo Door Station",
    "shape": "wall",
    "size": "179 x 66 x 39 mm (with shield 188 x 75 x 54 mm)",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "camera",
      "button"
    ],
    "reads": [
      "Phones: Brivo Mobile Pass",
      "OSDP: supported"
    ],
    "url": "https://resources.brivo.com/installation-manual/brivo-door-station-installation-guide",
    "summary": "A Brivo video intercom for building entrances that opens with the Brivo mobile app. No card reader is confirmed.",
    "recognize": [
      "Brivo logo",
      "Tall narrow intercom with camera and call button",
      "Optional shield"
    ],
    "sources": [
      "https://resources.brivo.com/installation-manual/brivo-door-station-installation-guide",
      "https://alas-la.org/wp-content/uploads/2024/06/brivo-door-station-intercom-datasheet.pdf"
    ],
    "photo": "assets/readers/brivo-door-station.webp",
    "photoSource": "https://www.brivo.com/products/smart-readers",
    "photoCredit": "Brivo"
  },
  {
    "id": "verkada-af64-access-station-pro",
    "maker": "Verkada",
    "family": "verkada-access-station",
    "name": "Verkada AF64 Access Station Pro",
    "models": "AF64",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [
      "camera",
      "touchscreen",
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz prox, 13.56 MHz",
      "Phones: Verkada Pass (BLE), mobile NFC",
      "Wallet: Apple Wallet",
      "Biometric: face (3D + IR liveness)"
    ],
    "url": "https://www.verkada.com/access-control/access-station/af64/",
    "summary": "All-in-one access terminal with 5 MP camera, 5.5-inch touchscreen, face unlock, PIN, cards and mobile; PoE+.",
    "recognize": [
      "Verkada logo",
      "5.5-inch screen with camera above",
      "Mullion mount plate 112 x 138 mm"
    ],
    "sources": [
      "https://www.verkada.com/access-control/access-station/af64/",
      "https://docs.verkada.com/docs/af64-access-station-pro-install-guide.pdf",
      "https://www.verkada.com/blog/introducing-the-af64-access-station-pro/"
    ],
    "photo": "assets/readers/verkada-af64-access-station-pro.webp",
    "photoSource": "https://www.verkada.com/access-control/access-station/af64/",
    "photoCredit": "Verkada"
  },
  {
    "id": "suprema-xpass-2-mullion",
    "maker": "Suprema",
    "family": "suprema-xpass-2",
    "name": "Suprema XPass 2 (mullion)",
    "models": "XP2-MDPB, XP2-MAPB",
    "shape": "mullion",
    "size": "48 x 144.7 x 27 mm (WxHxD)",
    "ledNote": "Multi-color LED (shape not stated)",
    "markings": [
      "Suprema"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, HID Prox (XP2-MAPB only), MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa, iCLASS SE/SR, Seos (XP2-MAPB only)",
      "Phones: Suprema Mobile Access (NFC, BLE)",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp",
    "summary": "An outdoor mullion reader (IP65/IP67, IK08) that can also act as a networked door controller, with Ethernet, PoE, and a relay. It reads 125 kHz EM and 13.56 MHz MIFARE, DESFire, and FeliCa cards. The XP2-MAPB model adds HID Prox and iCLASS but is not sold in the US or Canada.",
    "recognize": [
      "48 mm wide slim body",
      "Suprema logo",
      "Has Ethernet/PoE cable as well as RS-485/Wiegand",
      "Weight about 144 g"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp",
      "https://www.iotphils.com/products/access-control/suprema/rf-mobile-readers/xpass-2/xp2-mdpb/"
    ],
    "photo": "assets/readers/suprema-xpass-2-mullion.webp",
    "photoSource": "https://www.iotphils.com/products/access-control/suprema/rf-mobile-readers/xpass-2/xp2-mdpb/",
    "photoCredit": "IOT Phils"
  },
  {
    "id": "suprema-xpass-2-gang-box",
    "maker": "Suprema",
    "family": "suprema-xpass-2",
    "name": "Suprema XPass 2 (gang box)",
    "models": "XP2-GDPB",
    "shape": "wall",
    "size": "80 x 130 x 25 mm (WxHxD)",
    "ledNote": "Multi-color LED (shape not stated)",
    "markings": [
      "Suprema"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa",
      "Phones: Suprema Mobile Access (NFC, BLE)",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp",
    "summary": "Gang-box version of the XPass 2 outdoor RFID reader/IP device, 125 kHz EM and 13.56 MHz MIFARE/DESFire/FeliCa plus NFC/BLE mobile.",
    "recognize": [
      "80 x 130 mm single-gang face without keypad",
      "Suprema logo"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp"
    ],
    "photo": "assets/readers/suprema-xpass-2-gang-box.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-XP2GDPB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-xpass-2-gang-box-keypad",
    "maker": "Suprema",
    "family": "suprema-xpass-2",
    "name": "Suprema XPass 2 (gang box keypad)",
    "models": "XP2-GKDPB",
    "shape": "wall",
    "size": "80 x 130 x 25 mm (WxHxD)",
    "ledNote": "Multi-color LED (shape not stated)",
    "markings": [
      "Suprema"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa",
      "Phones: Suprema Mobile Access (NFC, BLE)",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp",
    "summary": "Gang-box XPass 2 with a 3x4 keypad (homing bump on the 5 key); reads 125 kHz EM and 13.56 MHz MIFARE/DESFire/FeliCa plus NFC/BLE mobile.",
    "recognize": [
      "3x4 keypad below the card area",
      "Raised bump on the 5 key",
      "Suprema logo"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/outdoor-compact-rfid-device-xpass-2.asp"
    ],
    "photo": "assets/readers/suprema-xpass-2-gang-box-keypad.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-XP2GKDPB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-xpass-d2-mullion",
    "maker": "Suprema",
    "family": "suprema-xpass-d2",
    "name": "Suprema XPass D2 (mullion)",
    "models": "XPD2-MDB",
    "shape": "mullion",
    "size": "48 mm wide (full dimensions not confirmed)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
    "summary": "Compact outdoor (IP67, IK08) controller-connected RFID reader (RS-485/OSDP or Wiegand, no network). Dual frequency 125 kHz EM and 13.56 MHz MIFARE/DESFire/FeliCa.",
    "recognize": [
      "Looks like XPass 2 but is a plain reader (no Ethernet)",
      "Suprema logo",
      "Model code starts XPD2"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
      "https://www.anixter.com/content/dam/Suppliers/Suprema/XPass-D2-brochure.pdf"
    ],
    "photo": "assets/readers/suprema-xpass-d2-mullion.webp",
    "photoSource": "https://www.iotphils.com/products/access-control/suprema/rf-mobile-readers/xpass-d2/xpd2-mdb/",
    "photoCredit": "IOT Phils"
  },
  {
    "id": "suprema-xpass-d2-gang-box",
    "maker": "Suprema",
    "family": "suprema-xpass-d2",
    "name": "Suprema XPass D2 (gang box)",
    "models": "XPD2-GDB",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
    "summary": "Compact outdoor (IP67, IK08) controller-connected RFID reader (RS-485/OSDP or Wiegand, no network). Dual frequency 125 kHz EM and 13.56 MHz MIFARE/DESFire/FeliCa.",
    "recognize": [
      "Looks like XPass 2 but is a plain reader (no Ethernet)",
      "Suprema logo",
      "Model code starts XPD2"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
      "https://www.anixter.com/content/dam/Suppliers/Suprema/XPass-D2-brochure.pdf"
    ],
    "photo": "assets/readers/suprema-xpass-d2-gang-box.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-XPD2GDB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-xpass-d2-gang-box-keypad",
    "maker": "Suprema",
    "family": "suprema-xpass-d2",
    "name": "Suprema XPass D2 (gang box keypad)",
    "models": "XPD2-GKDB",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa",
      "OSDP: supported"
    ],
    "url": "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
    "summary": "Compact outdoor (IP67, IK08) controller-connected RFID reader (RS-485/OSDP or Wiegand, no network). Dual frequency 125 kHz EM and 13.56 MHz MIFARE/DESFire/FeliCa.",
    "recognize": [
      "Looks like XPass 2 but is a plain reader (no Ethernet)",
      "Suprema logo",
      "Model code starts XPD2"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/compact-outdoor-rfid-reader-xpass-d2.asp",
      "https://www.anixter.com/content/dam/Suppliers/Suprema/XPass-D2-brochure.pdf"
    ],
    "photo": "assets/readers/suprema-xpass-d2-gang-box-keypad.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-XPD2GKDB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-xpass-s2",
    "maker": "Suprema",
    "family": "suprema-xpass-s2",
    "name": "Suprema XPass S2",
    "models": "XPS2M",
    "shape": "wall",
    "size": "11.4 mm profile (other dimensions not confirmed)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire, FeliCa, ISO15693"
    ],
    "url": "https://supremainc.com/en/hardware/rfid_xpass-s2.asp",
    "summary": "Ultra-slim (11.4 mm) outdoor IP65 RFID device for a US/EU/Asia gang box, with RS-485, Wiegand, inputs and relay. Reads 13.56 MHz MIFARE, DESFire, ISO15693 and FeliCa.",
    "recognize": [
      "Very thin flat plate, about 11 mm deep",
      "Single-gang mount",
      "Suprema logo"
    ],
    "sources": [
      "https://supremainc.com/en/hardware/rfid_xpass-s2.asp",
      "https://secureinc.co.jp/download/spec/specification_XpassS2.pdf"
    ],
    "photo": "assets/readers/suprema-xpass-s2.webp",
    "photoSource": "https://www.adiglobaldistribution.pr/Product/BS-XPS2MV2",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-bioentry-w2",
    "maker": "Suprema",
    "family": "suprema-bioentry-w2",
    "name": "Suprema BioEntry W2",
    "models": "BEW2-ODPB, BEW2-OHPB, BEW2-OAPB",
    "shape": "mullion",
    "ledNote": "Multi-color LED (shape not stated)",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, HID Prox (OHPB, OAPB), MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa, iCLASS SE/SR (OAPB), Seos (OAPB)",
      "Phones: NFC, BLE (Suprema Mobile Access)",
      "Biometric: fingerprint",
      "OSDP: supported"
    ],
    "url": "https://docs.supremainc.com/en/device/bioentry_w2",
    "summary": "Rugged outdoor (IP67, IK09) narrow fingerprint and card device with Ethernet/PoE, relay and OSDP. Card options range from EM/MIFARE/DESFire to HID Prox and iCLASS/Seos depending on model suffix.",
    "recognize": [
      "Tall narrow body with optical fingerprint sensor below card area",
      "Suprema logo",
      "Bosch-branded version ARD-FPBEW2-H2/H3"
    ],
    "sources": [
      "https://docs.supremainc.com/en/device/bioentry_w2",
      "https://docs.supremainc.com/en/device/bioentry_w2/product-specifications",
      "https://www.securityinformed.com/datasheets/bosch-ard-fpbew2-h2-access-control-reader/co-289-ga/ard-fpbew2-h2.pdf",
      "https://www.eetgroup.com/en-eu/ard-fpbew2-h3-bosch-bioentry-w2-fingerprint-reader-multiclass-wid-w128381039"
    ],
    "oem": {
      "soldAs": [
        "Bosch ARD-FPBEW2-H2 / H3"
      ]
    },
    "photo": "assets/readers/suprema-bioentry-w2.webp",
    "photoSource": "https://www.iotphils.com/products/access-control/suprema/biometric-devices/suprema-bioentry-w2/",
    "photoCredit": "IOT Phils"
  },
  {
    "id": "suprema-bioentry-w3",
    "maker": "Suprema",
    "family": "suprema-bioentry-w3",
    "name": "Suprema BioEntry W3",
    "models": "BEW3-DB, BEW3-APB",
    "shape": "mullion",
    "size": "50 x 160 x 34.15 mm (WxHxD)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "camera"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, HID Prox (APB), MIFARE Classic, DESFire, FeliCa, iCLASS (APB)",
      "Biometric: face"
    ],
    "url": "https://www.supremainc.com/en/hardware/ai-powered-facial-authentication-device-bioentry-w3.asp",
    "summary": "Slim outdoor (IP67, IK08) AI face recognition device with a small 1.3 inch PMOLED status display and IR plus visible 2 MP cameras; reads cards too (APB adds HID Prox/iCLASS).",
    "recognize": [
      "Narrow 50 mm body with camera window at top",
      "Small OLED display, no touchscreen",
      "Suprema logo"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/ai-powered-facial-authentication-device-bioentry-w3.asp",
      "https://www.kimaldi.com/en/product/suprema-bioentry-w3-facial-recognition-with-ai-technology/"
    ],
    "photo": "assets/readers/suprema-bioentry-w3.webp",
    "photoSource": "https://www.supremainc.com/en/hardware/ai-powered-facial-authentication-device-bioentry-w3.asp",
    "photoCredit": "Suprema"
  },
  {
    "id": "suprema-bioentry-p2",
    "maker": "Suprema",
    "family": "suprema-bioentry-p2",
    "name": "Suprema BioEntry P2",
    "shape": "mullion",
    "size": "50 x 164 x 37.5 mm (per distributor table)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE Classic, DESFire",
      "Biometric: fingerprint"
    ],
    "url": "https://www.supremainc.com/en/hardware/compact-fingerprint-device-bioentry-p2.asp",
    "summary": "A compact indoor fingerprint reader with a built-in card reader for 125 kHz and 13.56 MHz cards. It has no display and connects to the network directly.",
    "recognize": [
      "Narrow body, fingerprint sensor, no screen",
      "Suprema logo",
      "BioConnect sells it as model BC-BPA"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/compact-fingerprint-device-bioentry-p2.asp",
      "https://bioconnect.com/supported-suprema-biometric-readers-bioconnect"
    ],
    "photo": "assets/readers/suprema-bioentry-p2.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-BEP2OD",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-bioentry-r2",
    "maker": "Suprema",
    "family": "suprema-bioentry-r2",
    "name": "Suprema BioEntry R2",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz (EM), 13.56 MHz MIFARE/DESFire",
      "Biometric: fingerprint"
    ],
    "url": "https://docs.supremainc.com/en/device/bioentry_r2",
    "summary": "Compact mullion fingerprint plus dual-frequency card reader made to work as a reader on an ACU such as Suprema CoreStation (not a standalone IP device).",
    "recognize": [
      "Mullion body with fingerprint sensor",
      "Wired to a CoreStation or other panel"
    ],
    "sources": [
      "https://docs.supremainc.com/en/device/bioentry_r2"
    ],
    "photo": "assets/readers/suprema-bioentry-r2.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-BER2OD",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-biolite-n2",
    "maker": "Suprema",
    "family": "suprema-biolite-n2",
    "name": "Suprema BioLite N2",
    "models": "BLN2-ODB",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz, 13.56 MHz",
      "Phones: NFC, BLE",
      "Biometric: fingerprint"
    ],
    "url": "https://docs.supremainc.com/en/device/biolite_n2",
    "summary": "Outdoor IP fingerprint terminal with a 1.77 inch screen and keypad for doors and time and attendance; reads fingerprints, cards and phones.",
    "recognize": [
      "Small color screen above a keypad and fingerprint sensor",
      "Suprema logo"
    ],
    "sources": [
      "https://docs.supremainc.com/en/device/biolite_n2",
      "https://logitsolution.com/products/biolite-n2"
    ],
    "photo": "assets/readers/suprema-biolite-n2.webp",
    "photoSource": "https://adiglobaldistribution.us/Product/BS-BLN2ODB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-biostation-2a",
    "maker": "Suprema",
    "family": "suprema-biostation-2a",
    "name": "Suprema BioStation 2a",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz, 13.56 MHz",
      "Phones: NFC, BLE",
      "Biometric: fingerprint"
    ],
    "url": "https://supremainc.com/en/hardware/feel-power-of-ai-biostation-2a.asp",
    "summary": "IP65 AI fingerprint terminal (successor to BioStation 2) with RFID and mobile (NFC/BLE) options.",
    "recognize": [
      "Fingerprint terminal with screen and keypad",
      "Suprema logo"
    ],
    "sources": [
      "https://supremainc.com/en/hardware/feel-power-of-ai-biostation-2a.asp",
      "https://docs.supremainc.com/en/device/biostation_2a/product-specifications"
    ],
    "photo": "assets/readers/suprema-biostation-2a.webp",
    "photoSource": "https://www.iotphils.com/products/access-control/suprema/biometric-devices/biostation-2a/",
    "photoCredit": "IOT Phils"
  },
  {
    "id": "suprema-biostation-3",
    "maker": "Suprema",
    "family": "suprema-biostation-3",
    "name": "Suprema BioStation 3",
    "models": "BS3-DB, BS3-APWB",
    "shape": "wall",
    "size": "82.5 x 171 x 23.4 mm (WxHxD, older brochure)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, HID Prox (APWB), MIFARE Classic, MIFARE Plus, DESFire EV1/2/3, FeliCa, iCLASS SE/SR (APWB), Seos (APWB)",
      "Biometric: face"
    ],
    "url": "https://www.supremainc.com/en/hardware/new-door-access-experience-biostation3.asp",
    "summary": "Slim IP65/IK06 face recognition terminal with touchscreen and QR/barcode, 47% smaller than FaceStation F2. BS3-APWB adds HID Prox/iCLASS/Seos, Wi-Fi and PoE+.",
    "recognize": [
      "Slim portrait touchscreen with camera at top",
      "Suprema logo"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/new-door-access-experience-biostation3.asp",
      "https://docs.supremainc.com/en/device/biostation_3/product-specifications",
      "https://www.supremainc.com/uploadfiles/Marketing_Materials/[SUPREMA-AHL-BS3-FR-REV03].pdf"
    ],
    "photo": "assets/readers/suprema-biostation-3.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-BS3DB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-facestation-f2",
    "maker": "Suprema",
    "family": "suprema-facestation-f2",
    "name": "Suprema FaceStation F2",
    "models": "FSF2-ODB",
    "shape": "large",
    "size": "119.8 x 268.3 x 23.5 (top) / 49.6 (bottom) mm (FSF2-ODB)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "camera",
      "touchscreen",
      "fingerprint"
    ],
    "reads": [
      "Biometric: face, fingerprint (fusion)"
    ],
    "url": "https://www.supremainc.com/en/hardware/fusion-multimodal-terminal-facestation-f2.asp",
    "summary": "Large fusion multimodal terminal combining face recognition and fingerprint with a touchscreen. Suprema says BioStation 3 Max replaces it as flagship.",
    "recognize": [
      "Tall terminal (about 27 cm) with touchscreen; fingerprint sensor on FSF2-ODB",
      "Suprema logo"
    ],
    "sources": [
      "https://www.supremainc.com/en/hardware/fusion-multimodal-terminal-facestation-f2.asp",
      "https://docs.supremainc.com/en/device/facestation_f2/product-specifications",
      "https://www.supremainc.com/en/about/news-detail.asp?iBOARD_CONT_NO=7959&iPage=1&News_Type=Releases&"
    ],
    "photo": "assets/readers/suprema-facestation-f2.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-FSF2ODB",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-facestation-2",
    "maker": "Suprema",
    "family": "suprema-facestation-2",
    "name": "Suprema FaceStation 2",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "reads": [
      "Biometric: face"
    ],
    "url": "https://docs.supremainc.com/en/device/facestation_2",
    "summary": "IP facial authentication terminal with touchscreen (predecessor of FaceStation F2).",
    "recognize": [
      "Face terminal with touchscreen",
      "Suprema logo"
    ],
    "sources": [
      "https://docs.supremainc.com/en/device/facestation_2",
      "https://docs.supremainc.com/en/"
    ],
    "photo": "assets/readers/suprema-facestation-2.webp",
    "photoSource": "https://lsc.com.au/suprema-face-station-2-mifare-tcp-ip-wiegand-rs485",
    "photoCredit": "LSC"
  },
  {
    "id": "suprema-x-station-2",
    "maker": "Suprema",
    "family": "suprema-x-station-2",
    "name": "Suprema X-Station 2",
    "models": "XS2-ODPB, XS2-OAPB, XS2-QDPB",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "touchscreen",
      "fingerprint"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz (model dependent)",
      "Phones: NFC, BLE",
      "Biometric: fingerprint (XS2-ODPB and XS2-OAPB only)"
    ],
    "url": "https://supremainc.com/en/hardware/versatile-intelligent-terminal-xstation2.asp",
    "summary": "Versatile intelligent terminal with touchscreen, card and mobile reading; QR model (QDPB) reads QR/barcodes and fingerprint module only on ODPB/OAPB.",
    "recognize": [
      "Touchscreen terminal; fingerprint sensor below screen on O-models",
      "Suprema logo"
    ],
    "sources": [
      "https://supremainc.com/en/hardware/versatile-intelligent-terminal-xstation2.asp",
      "https://docs.supremainc.com/en/device/xstation_2/product-specifications"
    ],
    "photo": "assets/readers/suprema-x-station-2.webp",
    "photoSource": "https://supremainc.com/en/hardware/versatile-intelligent-terminal-xstation2.asp",
    "photoCredit": "Suprema"
  },
  {
    "id": "suprema-biostation-l2",
    "maker": "Suprema",
    "family": "suprema-biostation-l2",
    "name": "Suprema BioStation L2",
    "shape": "wall",
    "size": "71 x 201 x 44 (bottom) / 34 (top) mm (per distributor table)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "summary": "Fingerprint access control and time and attendance terminal.",
    "recognize": [
      "Fingerprint terminal with keypad and small screen"
    ],
    "sources": [
      "https://microphoenixs.co.th/en/suprema/hardware/biostation-l2"
    ],
    "photo": "assets/readers/suprema-biostation-l2.webp",
    "photoSource": "https://www.iotphils.com/products/access-control/suprema/biometric-devices/suprema-biostation-l2/",
    "photoCredit": "IOT Phils"
  },
  {
    "id": "suprema-biostation-2",
    "maker": "Suprema",
    "family": "suprema-biostation-2",
    "name": "Suprema BioStation 2",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "url": "https://supremainc.com/en/hardware/eol_notice-list.asp",
    "summary": "Legacy Suprema fingerprint terminal (BioStation 2); listed by Suprema as discontinued.",
    "recognize": [
      "Older Suprema fingerprint terminal with keypad"
    ],
    "sources": [
      "https://supremainc.com/en/hardware/eol_notice-list.asp"
    ],
    "status": "discontinued",
    "photo": "assets/readers/suprema-biostation-2.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-BS2OHPW",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "suprema-biostation-a2",
    "maker": "Suprema",
    "family": "suprema-biostation-a2",
    "name": "Suprema BioStation A2",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Suprema"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "url": "https://supremainc.com/en/hardware/eol_notice-list.asp",
    "summary": "Legacy Suprema fingerprint terminal (BioStation A2); listed by Suprema as discontinued.",
    "recognize": [
      "Older Suprema fingerprint terminal with keypad"
    ],
    "sources": [
      "https://supremainc.com/en/hardware/eol_notice-list.asp"
    ],
    "status": "discontinued",
    "photo": "assets/readers/suprema-biostation-a2.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/BS-BSA2OMPW",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-sigma-lite",
    "maker": "IDEMIA",
    "family": "idemia-morphoaccess-sigma-lite",
    "name": "IDEMIA SIGMA Lite",
    "models": "293678615 (bio only), 293678628 (iCLASS), 293673665 (Prox), 293678636 (MIFARE/DESFire/NFC multi)",
    "shape": "mullion",
    "size": "156 x 68 x 62 mm, 280 g",
    "ledNote": "LED indicator (no screen) on Lite",
    "markings": [
      "IDEMIA",
      "Morpho"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (Prox model), iCLASS (iCLASS model), MIFARE Classic, DESFire, NFC (multi model)",
      "Biometric: fingerprint"
    ],
    "url": "https://www.idemia.com/fingerprint-access-control-range",
    "summary": "Slim touch fingerprint device for door frames and mullions, IP65, with optional Prox, iCLASS or MIFARE/DESFire card reader.",
    "recognize": [
      "Narrow body with optical fingerprint sensor and LED indicator, no screen",
      "IDEMIA or Morpho logo",
      "Part numbers start 2936"
    ],
    "sources": [
      "https://www.idemia.com/fingerprint-access-control-range",
      "https://buildings.honeywell.com/content/dam/hbtbt/en/documents/downloads/SIGMA-family-brochure-2021.pdf",
      "https://cdn.commerce.boschsecurity.com/public/documents/IDEMIA_Compatibility_list_enUS_97198686347.pdf"
    ],
    "photo": "assets/readers/idemia-sigma-lite.webp",
    "photoSource": "https://adiglobaldistribution.us/Product/0M-293673665",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-sigma-lite-plus",
    "maker": "IDEMIA",
    "family": "idemia-morphoaccess-sigma-lite-plus",
    "name": "IDEMIA SIGMA Lite+",
    "models": "293673644 (iCLASS), 293678678 (Prox), 293678660 (multi)",
    "shape": "mullion",
    "size": "156 x 68 x 62 mm (same form factor as SIGMA Lite)",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA",
      "Morpho"
    ],
    "features": [
      "fingerprint",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (Prox model), iCLASS (iCLASS model), MIFARE Classic, DESFire",
      "Biometric: fingerprint"
    ],
    "url": "https://www.idemia.com/fingerprint-access-control-range",
    "summary": "SIGMA Lite body with a 2.8 inch color touchscreen for PIN and time and attendance; fingerprint plus optional Prox, iCLASS or MIFARE/DESFire.",
    "recognize": [
      "Same slim body as SIGMA Lite but with small touchscreen above fingerprint sensor"
    ],
    "sources": [
      "https://www.idemia.com/fingerprint-access-control-range",
      "https://buildings.honeywell.com/content/dam/hbtbt/en/documents/downloads/SIGMA-family-brochure-2021.pdf",
      "https://cdn.commerce.boschsecurity.com/public/documents/IDEMIA_Compatibility_list_enUS_97198686347.pdf"
    ],
    "photo": "assets/readers/idemia-sigma-lite-plus.webp",
    "photoSource": "https://www.adiglobaldistribution.us/product/0M-293678660",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-sigma-wide",
    "maker": "IDEMIA",
    "family": "idemia-morphoaccess-sigma",
    "name": "IDEMIA SIGMA Wide",
    "shape": "square",
    "size": "153 x 151 x 58.5 mm, about 470 g",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA",
      "Morpho"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "summary": "Wide-format SIGMA family fingerprint terminal with touchscreen.",
    "recognize": [
      "Roughly square face, fingerprint sensor below a screen"
    ],
    "sources": [
      "https://buildings.honeywell.com/content/dam/hbtbt/en/documents/downloads/SIGMA-family-brochure-2021.pdf"
    ],
    "photo": "assets/readers/idemia-sigma-wide.webp",
    "photoSource": "https://idvisionme.com/product/idemia-sigma-wide/",
    "photoCredit": "ID Vision"
  },
  {
    "id": "idemia-sigma-extreme",
    "maker": "IDEMIA",
    "family": "idemia-morphoaccess-sigma-extreme",
    "name": "IDEMIA SIGMA Extreme",
    "shape": "large",
    "size": "301 x 142 x 97 mm, about 1.6 kg",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA",
      "Morpho"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "summary": "Large rugged outdoor SIGMA family fingerprint terminal (TWIC variants exist).",
    "recognize": [
      "Large heavy rugged housing, about 30 cm tall"
    ],
    "sources": [
      "https://buildings.honeywell.com/content/dam/hbtbt/en/documents/downloads/SIGMA-family-brochure-2021.pdf",
      "https://buildings.honeywell.com/gb/en/products/by-category/access-control/readers-and-keypads/biometric-readers/morphosigma-extreme-fingerprint-reader"
    ],
    "photo": "assets/readers/idemia-sigma-extreme.webp",
    "photoSource": "https://www.asmag.com/product_detail.aspx?id=33861",
    "photoCredit": "a&s Magazine"
  },
  {
    "id": "idemia-visionpass",
    "maker": "IDEMIA",
    "family": "idemia-visionpass",
    "name": "IDEMIA VisionPass",
    "models": "VisionPass MD, VisionPass MDPI (IDEMIA 293744604 listed by distributor)",
    "shape": "large",
    "size": "325 x 143 x 110 mm, 2.1 kg (distributor listing)",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (MDPI), MIFARE Classic, DESFire, iCLASS (MDPI), Seos (MDPI)",
      "Biometric: face"
    ],
    "url": "https://www.idemia.com/visionpass",
    "summary": "Face recognition terminal with 7 inch color touchscreen and PIN; MD reads MIFARE/DESFire, MDPI adds HID Prox and iCLASS/Seos.",
    "recognize": [
      "Large terminal with 7 inch touchscreen and camera array",
      "IDEMIA logo",
      "FCC ID prefix ZBW (IDEMIA/Morpho grantee)"
    ],
    "sources": [
      "https://www.idemia.com/visionpass",
      "https://www.idemia.com/wp-content/uploads/2020/12/brochure-visionpass-idemia-022022.pdf",
      "https://csd.com.au/products/SAF-VISIONPSMDPI",
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/biometric-readers/idemia-visionpass-reader-series"
    ],
    "photo": "assets/readers/idemia-visionpass.webp",
    "photoSource": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/biometric-readers/idemia-visionpass-reader-series",
    "photoCredit": "Honeywell"
  },
  {
    "id": "idemia-visionpass-sp",
    "maker": "IDEMIA",
    "family": "idemia-visionpass-sp",
    "name": "IDEMIA VisionPass SP",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA"
    ],
    "features": [
      "camera"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: embedded RFID (types not confirmed)",
      "Biometric: face",
      "OSDP: supported"
    ],
    "url": "https://na.idemia.com/wp-content/uploads/2024/08/VisionPass-SP_Brochure_2024-06_WEB.pdf",
    "summary": "Compact face recognition reader with embedded RFID, IP65/IK07, OSDP secure channel, Wiegand and relay; optional fingerprint add-on (combo about 26 x 10.2 x 5.6 cm).",
    "recognize": [
      "Slim face reader; may have fingerprint add-on module below"
    ],
    "sources": [
      "https://na.idemia.com/wp-content/uploads/2024/08/VisionPass-SP_Brochure_2024-06_WEB.pdf",
      "https://www.biotime-technology.com/wp-content/uploads/2026/03/VisionPass-SP-Fingerscan-Brochure-English.pdf"
    ],
    "photo": "assets/readers/idemia-visionpass-sp.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/0M-293793826",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-morphowave-xp",
    "maker": "IDEMIA",
    "family": "idemia-morphowave",
    "name": "IDEMIA MorphoWave XP",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox, MIFARE Classic, DESFire, iCLASS",
      "Biometric: contactless fingerprint (hand wave)",
      "OSDP: supported"
    ],
    "url": "https://www.idemia.com/wp-content/uploads/2022/01/morphowave-xp-idemia-brochure-202201.pdf",
    "summary": "Contactless 3D fingerprint reader: user waves four fingers through an open slot. Card options MIFARE/DESFire, iCLASS, HID Prox; OSDP with secure channel.",
    "recognize": [
      "Open arch/slot that the hand passes through",
      "IDEMIA logo"
    ],
    "sources": [
      "https://www.idemia.com/wp-content/uploads/2022/01/morphowave-xp-idemia-brochure-202201.pdf",
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/biometric-readers/idemia-morphowave-sp-and-xp"
    ],
    "photo": "assets/readers/idemia-morphowave-xp.webp",
    "photoSource": "https://www.adiglobaldistribution.pr/Product/0M-293771247",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-morphowave-sp",
    "maker": "IDEMIA",
    "family": "idemia-morphowave",
    "name": "IDEMIA MorphoWave SP",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox, MIFARE Classic, DESFire, iCLASS",
      "Biometric: contactless fingerprint (hand wave)",
      "OSDP: supported"
    ],
    "url": "https://www.idemia.com/wp-content/uploads/2022/01/morphowave-sp-idemia-brochure-202201.pdf",
    "summary": "Contactless 3D fingerprint reader: user waves four fingers through an open slot. Card options MIFARE/DESFire, iCLASS, HID Prox; OSDP with secure channel. Also scans printed QR codes.",
    "recognize": [
      "Open arch/slot that the hand passes through",
      "IDEMIA logo"
    ],
    "sources": [
      "https://www.idemia.com/wp-content/uploads/2022/01/morphowave-sp-idemia-brochure-202201.pdf",
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/biometric-readers/idemia-morphowave-sp-and-xp"
    ],
    "photo": "assets/readers/idemia-morphowave-sp.webp",
    "photoSource": "https://en.adiglobaldistribution.ca/Product/0M-293777380",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "idemia-morphowave-compact",
    "maker": "IDEMIA",
    "family": "idemia-morphowave",
    "name": "IDEMIA MorphoWave Compact",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "IDEMIA"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: contactless fingerprint (hand wave)"
    ],
    "url": "https://www.idemia.com/morphowave-compact",
    "summary": "Wall-mount compact version of the MorphoWave contactless fingerprint reader. Sold by Bosch under an ARD type number.",
    "recognize": [
      "Wall unit with open slot for hand wave"
    ],
    "sources": [
      "https://www.idemia.com/morphowave-compact"
    ],
    "photo": "assets/readers/idemia-morphowave-compact.webp",
    "photoSource": "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/biometric-readers/idemia-visionpass-reader-series",
    "photoCredit": "Honeywell"
  },
  {
    "id": "zkteco-kr500-series",
    "maker": "ZKTeco",
    "family": "zkteco-kr500",
    "name": "ZKTeco KR500 series",
    "models": "KR500, KR500H, KR500E, KR500-OSDP, KR502, KR503",
    "shape": "mullion",
    "size": "81 x 43 x 18 mm (KR500/KR500H)",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox (KR500H), EM4100 (KR500E)",
      "OSDP: supported"
    ],
    "summary": "Small outdoor mullion proximity readers with Wiegand output. The KR500-OSDP adds OSDP, and the KR502 and KR503 are larger single-gang versions.",
    "recognize": [
      "Very small mullion reader, about 81 mm tall",
      "ZKTeco logo"
    ],
    "sources": [
      "https://www.123securityproducts.com/downloads/dl/file/id/37136/kr500_series_data_sheet.pdf",
      "https://cctv.net/external-weigand-osdp-reader-mullion-mount",
      "https://www.adiglobaldistribution.us/Product/26-KR500H"
    ],
    "photo": "assets/readers/zkteco-kr500-series.webp",
    "photoSource": "https://new-website-file.s3.ap-southeast-1.amazonaws.com/files/20211214/799ef75e7f5dfd6796a224eab389ed31.pdf",
    "photoCredit": "ZKTeco"
  },
  {
    "id": "zkteco-kr600-series",
    "maker": "ZKTeco",
    "family": "zkteco-kr600",
    "name": "ZKTeco KR600 series",
    "models": "KR601, KR602 (mullion), other KR600 variants",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz, 13.56 MHz"
    ],
    "summary": "IP65 125 kHz and 13.56 MHz readers in Wiegand-only or Wiegand plus RS485 versions; KR601/KR602 are mullion mount.",
    "recognize": [
      "ZKTeco logo",
      "Model label KR60x"
    ],
    "sources": [
      "https://d1agmp9y4cki1i.cloudfront.net/files/20251216/KR600%20Series_Datasheet_2025.pdf"
    ],
    "photo": "assets/readers/zkteco-kr600-series.webp",
    "photoSource": "https://zkteco.com/en/KR600Series/KR600-Series",
    "photoCredit": "ZKTeco"
  },
  {
    "id": "zkteco-kr610",
    "maker": "ZKTeco",
    "family": "zkteco-kr610",
    "name": "ZKTeco KR610",
    "shape": "square",
    "size": "75 x 116 x 16 mm or 86 x 86 x 16 mm (model mapping unclear)",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity, ISO14443A"
    ],
    "url": "https://www.zkteco.eu/node/317",
    "summary": "125 kHz / 13.56 MHz ISO14443A Wiegand 26/34 card reader for metal frame or mullion.",
    "recognize": [
      "ZKTeco logo"
    ],
    "sources": [
      "https://www.zkteco.eu/node/317"
    ],
    "photo": "assets/readers/zkteco-kr610.webp",
    "photoSource": "https://idency.com/nl/products/authentication/access-control-products/zkteco-kr610d-mifare-outdoor-access-control-card-reader",
    "photoCredit": "Idency"
  },
  {
    "id": "zkteco-fr1200",
    "maker": "ZKTeco",
    "family": "zkteco-fr1200",
    "name": "ZKTeco FR1200",
    "models": "FR1200",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz ID (EM), 13.56 MHz IC (optional)",
      "Biometric: fingerprint",
      "OSDP: supported"
    ],
    "url": "https://www.zkteco.com/en/Access_Control/FR1200",
    "summary": "IP65 slave fingerprint plus card reader for ZKTeco InBio panels, RS485 or OSDP v2.1.7.",
    "recognize": [
      "Fingerprint sensor with card area, wired to InBio controller",
      "ZKTeco logo"
    ],
    "sources": [
      "https://www.zkteco.com/en/Access_Control/FR1200",
      "https://zkteco.com/en/FRSeries/FR1200"
    ],
    "photo": "assets/readers/zkteco-fr1200.webp",
    "photoSource": "https://www.zkteco.com/en/Access_Control/FR1200",
    "photoCredit": "ZKTeco"
  },
  {
    "id": "zkteco-speedface-v5l",
    "maker": "ZKTeco",
    "family": "zkteco-speedface",
    "name": "ZKTeco SpeedFace-V5L",
    "models": "SpeedFace-V5L (AC01-SP14H-P47), V5L-RFID, V5L[QR], V5L TD, V5L TI",
    "shape": "wall",
    "size": "91.93 x 202.93 x 21.5 mm (WxHxD)",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz ID (RFID model), 13.56 MHz IC (optional)",
      "Biometric: face, palm (optional)"
    ],
    "url": "https://www.zkteco.com/en/SpeedFaceSeries/SpeedFace-V5L-Series",
    "summary": "Face (and optional palm) recognition terminal with touchscreen; RFID and QR variants.",
    "recognize": [
      "Portrait touchscreen with dual camera at top",
      "ZKTeco logo"
    ],
    "sources": [
      "https://www.zkteco.com/en/SpeedFaceSeries/SpeedFace-V5L-Series",
      "https://cdn.tvc.mx/media/2453964/ZKTeco-SpeedFaceV5LPWIFI-Datasheet-EN.pdf"
    ],
    "photo": "assets/readers/zkteco-speedface-v5l.webp",
    "photoSource": "https://www.zkteco.com/en/SpeedFaceSeries/SpeedFace-V5L-Series",
    "photoCredit": "ZKTeco"
  },
  {
    "id": "zkteco-proface-x",
    "maker": "ZKTeco",
    "family": "zkteco-proface-x",
    "name": "ZKTeco ProFace X",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "ZKTeco"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "reads": [
      "Biometric: face"
    ],
    "url": "https://www.zkteco.com/en/Hybrid_BiometricHNf/ProFace_X",
    "summary": "Outdoor-capable face recognition terminal (-30 to 60 C), 30,000 faces standard.",
    "recognize": [
      "Face terminal with touchscreen",
      "ZKTeco logo"
    ],
    "sources": [
      "https://www.zkteco.com/en/Hybrid_BiometricHNf/ProFace_X",
      "https://cdn.shopify.com/s/files/1/0269/1088/3897/files/PRO-FACE-X.pdf"
    ],
    "photo": "assets/readers/zkteco-proface-x.webp",
    "photoSource": "https://www.zkteco.com/en/Hybrid_BiometricHNf/ProFace_X",
    "photoCredit": "ZKTeco"
  },
  {
    "id": "hikvision-ds-k1107am",
    "maker": "Hikvision",
    "family": "hikvision-pro-series-reader",
    "name": "Hikvision DS-K1107AM",
    "models": "DS-K1107AM, DS-K1107AMK",
    "shape": "mullion",
    "size": "115 x 44 x 22 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hikvision"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic (M1)",
      "OSDP: supported"
    ],
    "url": "https://www.hikvision.com/uk/products/Access-Control-Products/Readers/Pro-Series/ds-k1107am",
    "summary": "Narrow IP65 13.56 MHz MIFARE (M1) reader with RS-485, Wiegand (DIP switch) and OSDP; K suffix is the keypad version.",
    "recognize": [
      "Narrow 44 mm wide reader",
      "HIKVISION logo"
    ],
    "sources": [
      "https://www.hikvision.com/uk/products/Access-Control-Products/Readers/Pro-Series/ds-k1107am"
    ],
    "photo": "assets/readers/hikvision-ds-k1107am.webp",
    "photoSource": "https://technomate.com/products/ds-k1107am",
    "photoCredit": "Technomate"
  },
  {
    "id": "hikvision-ds-k1108a-series",
    "maker": "Hikvision",
    "family": "hikvision-pro-1108a-series",
    "name": "Hikvision DS-K1108A series",
    "models": "DS-K1108AD, DS-K1108ADK, DS-K1108AE, DS-K1108AEK, DS-K1108AM",
    "shape": "square",
    "size": "123 x 88 x 21 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hikvision"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100 (AE/AEK only), MIFARE Classic, DESFire (AD/ADK), FeliCa (AD/ADK)",
      "OSDP: supported"
    ],
    "url": "https://www.hikvision.com/fr/products/Access-Control-Products/Readers/Pro-Series/ds-k1108a",
    "summary": "Wall-mount card reader family with RS-485, Wiegand and OSDP. AD reads MIFARE/DESFire/FeliCa, AE reads 125 kHz EM; K suffix adds keypad.",
    "recognize": [
      "HIKVISION logo",
      "Model suffix K = keypad"
    ],
    "sources": [
      "https://www.hikvision.com/fr/products/Access-Control-Products/Readers/Pro-Series/ds-k1108a"
    ],
    "photo": "assets/readers/hikvision-ds-k1108a-series.webp",
    "photoSource": "https://www.orbitadigital.com/en/access-controls/readers/45491-hikvision-ds-k1108ad-access-reader-access-by-mf-desfire-card-led-and.html",
    "photoCredit": "Orbita Digital"
  },
  {
    "id": "hikvision-ds-k1t343-series",
    "maker": "Hikvision",
    "family": "hikvision-value-series-face-terminal",
    "name": "Hikvision DS-K1T343 series",
    "models": "DS-K1T343MX, DS-K1T343MWX, DS-K1T343MFX, DS-K1T343EX",
    "shape": "square",
    "size": "118.4 x 118.4 x 21.8 mm (DS-K1T343MFX)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hikvision"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic (M1)",
      "Biometric: face (F models add fingerprint)"
    ],
    "url": "https://www.hikvision.com/en/products/Access-Control-Products/Face-Recognition-Terminals/Value-Series/ds-k1t343mfwx-b",
    "summary": "Square 4.3 inch face access terminal; M models read 13.56 MHz M1 cards, E models EM, F models add fingerprint, W adds Wi-Fi.",
    "recognize": [
      "Square 118 mm face with 4.3 inch screen",
      "HIKVISION logo"
    ],
    "sources": [
      "https://www.hikvision.com/en/products/Access-Control-Products/Face-Recognition-Terminals/Value-Series/ds-k1t343mfwx-b",
      "https://assets.hikvision.com/prd/normal/all/doc/m000048811/DS-K1T343MFX_Datasheet_20260507.pdf",
      "https://pro-av.hikvision.com/content/dam/hikvision/mena/support/brochures/MENA-Product-Quick-Guide---Access-Control.pdf"
    ],
    "photo": "assets/readers/hikvision-ds-k1t343-series.webp",
    "photoSource": "https://s3-eu-west-1.amazonaws.com/files.visiotech.es/files/pdf/DS-K1T343MFX_EN.pdf",
    "photoCredit": "Hikvision"
  },
  {
    "id": "hikvision-ds-k1t671-series",
    "maker": "Hikvision",
    "family": "hikvision-ultra-series-face-terminal",
    "name": "Hikvision DS-K1T671 series",
    "models": "DS-K1T671TMW",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "Hikvision"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic (M1)",
      "Biometric: face"
    ],
    "url": "https://www.hikvision.com/th/products/Access-Control-Products/Face-Recognition-Terminals/Ultra-Series/ds-k1t671tmw/",
    "summary": "7 inch touchscreen face recognition terminal with 2 MP wide-angle lens and built-in M1 card module.",
    "recognize": [
      "7 inch screen",
      "HIKVISION logo"
    ],
    "sources": [
      "https://www.hikvision.com/th/products/Access-Control-Products/Face-Recognition-Terminals/Ultra-Series/ds-k1t671tmw/"
    ],
    "photo": "assets/readers/hikvision-ds-k1t671-series.webp",
    "photoSource": "https://www.averfocus.com.au/products/ace87d821c/4879715000000406584",
    "photoCredit": "Averfocus"
  },
  {
    "id": "dahua-asr1100b",
    "maker": "Dahua",
    "family": "dahua-asr-reader",
    "name": "Dahua ASR1100B",
    "models": "ASR1100B, ASR1100B-V1, ASR1100B-D-V1",
    "shape": "square",
    "size": "102 x 72 x 18 mm (WxHxD)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Dahua"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic"
    ],
    "url": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1100b-v1",
    "summary": "IP67 waterproof 13.56 MHz MIFARE reader with RS-485 and Wiegand 34.",
    "recognize": [
      "dahua logo"
    ],
    "sources": [
      "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1100b-v1"
    ],
    "photo": "assets/readers/dahua-asr1100b.webp",
    "photoSource": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1100b-v1",
    "photoCredit": "Dahua"
  },
  {
    "id": "dahua-asr1200e",
    "maker": "Dahua",
    "family": "dahua-asr-reader",
    "name": "Dahua ASR1200E",
    "models": "ASR1200E, ASR1200E-D",
    "shape": "mullion",
    "size": "97 x 44 x 17 mm (ASR1200E-D)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Dahua"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic 1K",
      "OSDP: supported"
    ],
    "url": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1200e",
    "summary": "Narrow 13.56 MHz MIFARE reader with OSDP; -D variant listed at 97 x 44 x 17 mm.",
    "recognize": [
      "Narrow 44 mm reader",
      "dahua logo"
    ],
    "sources": [
      "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1200e",
      "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1200e-d"
    ],
    "photo": "assets/readers/dahua-asr1200e.webp",
    "photoSource": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr1200e",
    "photoCredit": "Dahua"
  },
  {
    "id": "dahua-asr2100a",
    "maker": "Dahua",
    "family": "dahua-asr-reader",
    "name": "Dahua ASR2100A",
    "models": "ASR2100A, ASR2100A-D, ASR2100A-ME",
    "shape": "square",
    "size": "123 x 86 x 15 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Dahua"
    ],
    "features": [
      "glass"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic"
    ],
    "url": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr2100a",
    "summary": "IP66 PC body with acrylic front panel, 13.56 MHz MIFARE (IC) reader with RS-485 and Wiegand out.",
    "recognize": [
      "Glossy acrylic front",
      "dahua logo"
    ],
    "sources": [
      "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr2100a"
    ],
    "photo": "assets/readers/dahua-asr2100a.webp",
    "photoSource": "https://www.dahuasecurity.com/products/access-control-&-time-attendance/access-control/readers/asr2100a",
    "photoCredit": "Dahua"
  },
  {
    "id": "dahua-asi7213y",
    "maker": "Dahua",
    "family": "dahua-asi-face-terminal",
    "name": "Dahua ASI7213Y",
    "models": "ASI7213Y, ASI7213Y-D, ASI7213Y-V3, ASI7213YO-V3",
    "shape": "large",
    "size": "283 x 130 x 35 mm (V3: 36.9 mm deep)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Dahua"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz ID (-D), MIFARE (IC)",
      "Biometric: face"
    ],
    "url": "https://www.dahuasecurity.com/products/discontinued-products/access-control/asi7213y",
    "summary": "Large face recognition access terminal; Dahua lists ASI7213Y and V3 under discontinued products.",
    "recognize": [
      "Tall 28 cm terminal",
      "dahua logo"
    ],
    "sources": [
      "https://www.dahuasecurity.com/products/discontinued-products/access-control/asi7213y",
      "https://material.dahuasecurity.com/uploads/soft/20190826/ASI7213Y-datasheet-20190822.pdf"
    ],
    "status": "discontinued",
    "photo": "assets/readers/dahua-asi7213y.webp",
    "photoSource": "https://www.dahuasecurity.com/products/discontinued-products/access-control/asi7213y",
    "photoCredit": "Dahua"
  },
  {
    "id": "dahua-asi6214s",
    "maker": "Dahua",
    "family": "dahua-asi-face-terminal",
    "name": "Dahua ASI6214S",
    "models": "ASI6214S",
    "shape": "wall",
    "size": "180.1 x 90.1 x 27 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Dahua"
    ],
    "features": [
      "camera"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE (IC), DESFire EV3",
      "Biometric: face"
    ],
    "url": "https://www.dahuasecurity.com/au/products/access-control-&-time-attendance/ai/standalone/lite/asi6214s",
    "summary": "Compact Lite series face terminal reading IC and DESFire cards.",
    "recognize": [
      "dahua logo"
    ],
    "sources": [
      "https://www.dahuasecurity.com/au/products/access-control-&-time-attendance/ai/standalone/lite/asi6214s"
    ],
    "photo": "assets/readers/dahua-asi6214s.webp",
    "photoSource": "https://www.dahuasecurity.com/au/products/access-control-&-time-attendance/ai/standalone/lite/asi6214s",
    "photoCredit": "Dahua"
  },
  {
    "id": "invixium-ixm-titan",
    "maker": "Invixium",
    "family": "invixium-ixm-titan",
    "name": "Invixium IXM TITAN",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "Invixium"
    ],
    "features": [
      "camera",
      "touchscreen",
      "fingerprint"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, HID Prox, DESFire, iCLASS, iCLASS SE/SR, Seos, PIV",
      "Phones: mobile credentials (vendor)",
      "Biometric: face, fingerprint",
      "OSDP: supported"
    ],
    "url": "https://www.genetec.com/partners/partner-integration-hub/invixium/ixm-titan",
    "summary": "Flagship multi-biometric (face and fingerprint) terminal with touchscreen; card support includes HID Prox, iCLASS SE/SR, Seos, DESFire, PIV; OSDP over RS485.",
    "recognize": [
      "Large terminal with touchscreen, face camera and fingerprint sensor",
      "INVIXIUM branding"
    ],
    "sources": [
      "https://www.genetec.com/partners/partner-integration-hub/invixium/ixm-titan",
      "https://security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/Invixium-IXM-TITAN-datasheet-original.pdf",
      "https://buildings.honeywell.com/gb/en/products/by-category/access-control/readers-and-keypads/biometric-readers/invixium-titan-biometric-solution"
    ],
    "photo": "assets/readers/invixium-ixm-titan.webp",
    "photoSource": "https://www.invixium.com/ixm-titan/",
    "photoCredit": "Invixium"
  },
  {
    "id": "alcatraz-ai-rock",
    "maker": "Alcatraz AI",
    "family": "alcatraz-ai-rock",
    "name": "Alcatraz AI Rock",
    "shape": "square",
    "ledNote": "Not confirmed.",
    "markings": [
      "Alcatraz"
    ],
    "features": [
      "camera"
    ],
    "reads": [
      "Biometric: face",
      "OSDP: supported"
    ],
    "url": "https://alcatraz.ai/the-rock",
    "summary": "Indoor facial authentication reader that sits in-line between an existing badge reader and the panel (Wiegand or OSDP with secure channel); PoE+ powered.",
    "recognize": [
      "Camera-only face unit with no keypad, often mounted beside an existing badge reader"
    ],
    "sources": [
      "https://alcatraz.ai/the-rock",
      "https://www.alcatraz.ai/platform",
      "https://swhouse.com/Products/Alcatraz_AI"
    ],
    "photo": "assets/readers/alcatraz-ai-rock.webp",
    "photoSource": "https://www.alcatraz.ai/prebuilt-pages-v2/rock",
    "photoCredit": "Alcatraz AI"
  },
  {
    "id": "alcatraz-ai-rock-x",
    "maker": "Alcatraz AI",
    "family": "alcatraz-ai-rock",
    "name": "Alcatraz AI Rock X",
    "shape": "square",
    "size": "55 x 138 x 138 mm (aggregator, unverified)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Alcatraz"
    ],
    "features": [
      "camera"
    ],
    "reads": [
      "Biometric: face",
      "OSDP: supported"
    ],
    "url": "https://www.alcatraz.ai/rock-x",
    "summary": "IP66 outdoor version of the Rock facial authentication reader, Wiegand and OSDP.",
    "recognize": [
      "Square camera unit for outdoor doors"
    ],
    "sources": [
      "https://www.alcatraz.ai/rock-x",
      "https://securitybrief.co.uk/story/alcatraz-ai-launches-rock-x-advances-biometric-security"
    ],
    "photo": "assets/readers/alcatraz-ai-rock-x.webp",
    "photoSource": "https://www.alcatraz.ai/rock-x",
    "photoCredit": "Alcatraz AI"
  },
  {
    "id": "princeton-identity-access200",
    "maker": "Princeton Identity",
    "family": "princeton-identity-iom-access200",
    "name": "Princeton Identity Access200",
    "models": "Access200, Access200w",
    "shape": "large",
    "size": "about 6.3 x 7.8 x 3.3 in (standard), 6.5 x 7.9 x 4.0 in (other model) per 2019 datasheet",
    "ledNote": "Not confirmed.",
    "markings": [
      "Princeton Identity"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: built-in card reader (types not confirmed)",
      "Phones: mobile credential (Access200w)",
      "Biometric: iris, face",
      "OSDP: supported"
    ],
    "summary": "Iris on the Move iris and face recognition reader with touchscreen PIN; OSDP and built-in card reader added in 2021; Access200w is the weatherized outdoor model.",
    "recognize": [
      "Box-like iris camera unit with touchscreen",
      "Princeton Identity branding"
    ],
    "sources": [
      "https://old.galaxysys.com/data/docs/1588957499_Access200_Mar19.pdf",
      "https://www.prweb.com/releases/princeton_identity_upgrades_biometric_solutions_with_osdp_standard_and_built_in_card_reader_capability/prweb17727207.htm",
      "https://www.securitysales.com/product-news/princeton-identity-outdoor-iris-reader/"
    ],
    "photo": "assets/readers/princeton-identity-access200.webp",
    "photoSource": "https://www.asmag.com/product_detail.aspx?id=35942",
    "photoCredit": "a&s Magazine"
  },
  {
    "id": "iris-id-icam-7s",
    "maker": "Iris ID",
    "family": "iris-id-icam-7-series",
    "name": "Iris ID iCAM 7S",
    "models": "iCAM7101S-B, iCAM7111S-H1B",
    "shape": "large",
    "size": "178 x 211 x 64 mm (WxHxD), 1.5 kg",
    "ledNote": "Not confirmed.",
    "markings": [
      "Iris ID"
    ],
    "features": [
      "camera"
    ],
    "reads": [
      "Biometric: iris (and face capture)"
    ],
    "url": "https://www.irisid.com/?p=11546",
    "summary": "Wall-mount iris recognition reader with optional card reader; UL294 listed.",
    "recognize": [
      "Square-ish unit with iris camera window",
      "Iris ID logo"
    ],
    "sources": [
      "https://www.irisid.com/?p=11546",
      "https://www.irisid.com/?p=20867"
    ]
  },
  {
    "id": "anviz-w2-pro",
    "maker": "Anviz",
    "family": "anviz-w2-pro",
    "name": "Anviz W2 Pro",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Anviz"
    ],
    "features": [
      "fingerprint",
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE",
      "Biometric: fingerprint"
    ],
    "summary": "Fingerprint terminal with 2.8 inch color LCD and capacitive touch keypad; EM or MIFARE card options.",
    "recognize": [
      "Anviz logo"
    ],
    "sources": [
      "https://www.securityinformed.com/anviz-w2-pro-access-control-system-technical-details.html"
    ],
    "photo": "assets/readers/anviz-w2-pro.webp",
    "photoSource": "https://www.anviz.com/product/w2pro-access-control.html",
    "photoCredit": "Anviz"
  },
  {
    "id": "anviz-c2-pro",
    "maker": "Anviz",
    "family": "anviz-c2-pro",
    "name": "Anviz C2 Pro",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Anviz"
    ],
    "features": [
      "fingerprint"
    ],
    "reads": [
      "Biometric: fingerprint"
    ],
    "summary": "Fingerprint terminal that accepts HID, Allegion or Anviz RFID reader modules; RS485, PoE or Wi-Fi.",
    "recognize": [
      "Anviz logo"
    ],
    "sources": [
      "https://www.anviz.com/file/download/941.html"
    ],
    "photo": "assets/readers/anviz-c2-pro.webp",
    "photoSource": "https://www.visiotechsecurity.com/en/products/access-controls/anviz-79/standalone-254/c2pro-detail",
    "photoCredit": "Visiotech"
  },
  {
    "id": "anviz-facedeep-3",
    "maker": "Anviz",
    "family": "anviz-facedeep",
    "name": "Anviz FaceDeep 3",
    "models": "FaceDeep 3, FaceDeep 3 Pro",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Anviz"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM4100, MIFARE (Pro)",
      "Biometric: face"
    ],
    "url": "https://anviz.com/product/facedeep-3-smart-face-recognition-terminal.html",
    "summary": "Face recognition terminal with EM card and PIN; Pro version uses dual sensors and MIFARE.",
    "recognize": [
      "Anviz logo"
    ],
    "sources": [
      "https://anviz.com/product/facedeep-3-smart-face-recognition-terminal.html",
      "https://sourcesecurity.com/anviz-facedeep-3-access-control-system-technical-details.html"
    ],
    "photo": "assets/readers/anviz-facedeep-3.webp",
    "photoSource": "https://visiotechsecurity.com/en/products/access-controls/anviz-79/standalone-254/facedeep3-detail",
    "photoCredit": "Visiotech"
  },
  {
    "id": "hid-iclass-se-rb25f",
    "maker": "HID Global",
    "family": "hid-iclass-se",
    "name": "HID iCLASS SE RB25F",
    "models": "RB25F",
    "shape": "mullion",
    "size": "50 x 204 x 55 mm (1.93 x 7.95 x 2.17 in), 0.38 kg",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [
      "fingerprint"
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
    "reads": [
      "Cards and tags: iCLASS, iCLASS SE, Seos, MIFARE Classic, DESFire",
      "Phones: HID Mobile Access",
      "Biometric: fingerprint (Lumidigm multispectral)",
      "OSDP: supported"
    ],
    "url": "https://assaabloy.com/tr/en/products/access-control/wired-solutions/hid/readers/iclass-se-readers/rb25f",
    "summary": "An iCLASS SE mullion reader with a fingerprint sensor. HID later renamed it the Signo Biometric Reader 25B, which uses the same hardware.",
    "recognize": [
      "Black body on silver mounting bracket",
      "Fingerprint sensor below card area",
      "HID logo"
    ],
    "sources": [
      "https://assaabloy.com/tr/en/products/access-control/wired-solutions/hid/readers/iclass-se-readers/rb25f",
      "https://www.sourcesecurity.com/hid-iclass-se-rb25f-access-control-reader-technical-details.html"
    ],
    "photo": "assets/readers/hid-iclass-se-rb25f.webp",
    "photoSource": "https://www.epcom.net/products/RB25F-HID-169013.html",
    "photoCredit": "EPCOM"
  },
  {
    "id": "hid-amico-3-5",
    "maker": "HID Global",
    "family": "hid-amico",
    "name": "HID Amico 3.5",
    "models": "VL35LF",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz, 13.56 MHz",
      "Phones: HID Mobile Access (BLE)",
      "Biometric: face",
      "OSDP: supported"
    ],
    "url": "https://www.assaabloy.com/tw/zh-tw/content-fragments/products/biometric-facial-recognition-readers/hid-amico-biometric-facial-recognition-readers/product-assets/pacs-amico-facial-recognition-reader-ds-en_1.pdf",
    "summary": "A face recognition reader with a 3.5 inch touchscreen that also reads cards, QR codes, PINs, and HID Mobile Access. OSDP and Wiegand.",
    "recognize": [
      "Small touchscreen with a camera above it.",
      "HID logo.",
      "FCC ID JQ6-VL35LF on the label."
    ],
    "sources": [
      "https://www.assaabloy.com/tw/zh-tw/content-fragments/products/biometric-facial-recognition-readers/hid-amico-biometric-facial-recognition-readers/product-assets/pacs-amico-facial-recognition-reader-ds-en_1.pdf",
      "https://www.assaabloy.com/tw/zh-tw/content-fragments/products/biometric-facial-recognition-readers/hid-amico-biometric-facial-recognition-readers/product-assets/plt-07750-a.1-hid-amico-3.5-install-guide-en-web.pdf",
      "https://www.sdmmag.com/articles/105626-hid-makes-facial-biometrics-more-accessible-with-north-american-availability-of-hid-amico-readers"
    ],
    "photo": "assets/readers/hid-amico-3-5.webp",
    "photoSource": "https://www.sdmmag.com/articles/105626-hid-makes-facial-biometrics-more-accessible-with-north-american-availability-of-hid-amico-readers",
    "photoCredit": "SDM Magazine"
  },
  {
    "id": "hid-amico-7",
    "maker": "HID Global",
    "family": "hid-amico",
    "name": "HID Amico 7",
    "models": "VL70LF",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [
      "camera",
      "touchscreen"
    ],
    "reads": [
      "Phones: HID Mobile Access",
      "Biometric: face",
      "OSDP: supported"
    ],
    "url": "https://www.assaabloy.com/tw/zh-tw/content-fragments/products/biometric-facial-recognition-readers/hid-amico-biometric-facial-recognition-readers/product-assets/pacs-amico-facial-recognition-reader-br-en.pdf",
    "summary": "7 inch touchscreen version of HID Amico face reader (face, card, QR, PIN, mobile).",
    "recognize": [
      "7 inch touchscreen",
      "HID logo"
    ],
    "sources": [
      "https://www.assaabloy.com/tw/zh-tw/content-fragments/products/biometric-facial-recognition-readers/hid-amico-biometric-facial-recognition-readers/product-assets/pacs-amico-facial-recognition-reader-br-en.pdf"
    ],
    "photo": "assets/readers/hid-amico-7.webp",
    "photoSource": "https://callmc.com/hid-amico-facial-recognition-reader/",
    "photoCredit": "MCA"
  },
  {
    "id": "gallagher-t10",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T10",
    "models": "C300400 (black), C300401 (white)",
    "shape": "mullion",
    "size": "115 x 35 x 12 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Configurable illumination and sound (datasheet).",
    "markings": [
      "Gallagher"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Narrow mullion MIFARE-only reader in the Gallagher T-Series; connects to Gallagher controllers over the RS485 HBUS protocol. Datasheet lists no 125 kHz read range and only MIFARE part numbers for the T10.",
    "recognize": [
      "Thinnest T-Series housing, 35 mm wide",
      "GALLAGHER printed on face",
      "Optional bezels in black, white, silver or gold",
      "IP66, IK07"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf"
    ],
    "photo": "assets/readers/gallagher-t10.webp",
    "photoSource": "https://products.security.gallagher.com/security/nz/en_NZ/c/t10-mifare-reader/p/C300400",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-t11",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T11",
    "models": "C300410/C300411 (MIFARE black/white), C300430/C300431 (Multi Tech black/white)",
    "shape": "wall",
    "size": "115 x 70 x 12 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Configurable illumination and sound (datasheet).",
    "markings": [
      "Gallagher"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity (Multi Tech variants), MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic, NFC (Gallagher Mobile Connect, Android)",
      "Phones: Gallagher Mobile Connect (BLE; NFC on Android) - multi-tech variants only",
      "Wallet: Apple Wallet (ECP 2.3) and Android/Google Wallet credentials - multi-tech variants only"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Thin vertical-flushbox contactless reader; MIFARE version reads DESFire/Plus/Classic, Multi Tech adds 125 kHz prox, BLE Mobile Connect and wallet credentials. Talks HBUS (RS485) to Gallagher controllers; older units used Cardax IV.",
    "recognize": [
      "Thin (12 mm) rectangular slab, 115 x 70 mm",
      "GALLAGHER printed on face",
      "Bezels in black/white/silver/gold",
      "Older regulatory model codes C30042X/C30044X (FCC IDs M5VC30042XA / M5VC30044XB) are documented as T11 readers"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf"
    ],
    "photo": "assets/readers/gallagher-t11.webp",
    "photoSource": "https://products.security.gallagher.com/security/nz/en_NZ/products/access-control-hardware/readers-and-terminals/t11-mifare-reader/p/C300410",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-t12",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T12",
    "models": "C300420/C300421 (MIFARE black/white), C300440/C300441 (Multi Tech black/white)",
    "shape": "square",
    "size": "86 x 86 x 12 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Configurable illumination and sound (datasheet).",
    "markings": [
      "Gallagher"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity (Multi Tech variants), MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic, NFC (Gallagher Mobile Connect, Android)",
      "Phones: Gallagher Mobile Connect (BLE; NFC on Android) - multi-tech variants only",
      "Wallet: Apple Wallet (ECP 2.3) and Android/Google Wallet credentials - multi-tech variants only"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Square 86 x 86 mm (EU/AU flush box) Gallagher contactless reader; MIFARE or Multi Tech (adds 125 kHz, BLE and wallet).",
    "recognize": [
      "Square thin plate sized for 86 mm wall boxes",
      "GALLAGHER printed on face",
      "IP68"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf"
    ],
    "photo": "assets/readers/gallagher-t12.webp",
    "photoSource": "https://products.security.gallagher.com/security/us/en_US/c/t12-multi-tech-reader-black/p/C300440",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-t15",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T15",
    "models": "C300470/C300471 (MIFARE black/white), C300480/C300481 (Multi Tech black/white)",
    "shape": "mullion",
    "size": "139 x 44 x 23 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Configurable illumination and sound (datasheet).",
    "markings": [
      "Gallagher"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity (Multi Tech variants), MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic, NFC (Gallagher Mobile Connect, Android)",
      "Phones: Gallagher Mobile Connect (BLE; NFC on Android) - multi-tech variants only",
      "Wallet: Apple Wallet (ECP 2.3) and Android/Google Wallet credentials - multi-tech variants only"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Rugged slim mullion reader for outdoor and metal-mount use; standard (MIFARE) and Multi Tech variants.",
    "recognize": [
      "Deeper (23 mm) mullion housing than T10",
      "GALLAGHER on face",
      "IP68; protective cover and side-entry mounting block accessories"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf",
      "https://sourcesecurity.com/datasheets/gallagher-t15-access-control-reader/co-15214-ga/T15.pdf"
    ],
    "photo": "assets/readers/gallagher-t15.webp",
    "photoSource": "https://products.security.gallagher.com/security/nz/en_NZ/products/access-control-hardware/readers-and-terminals/t15-multi-tech-reader/p/C300480",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-t20-terminal",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T20 Terminal",
    "models": "C300450/C300451 (MIFARE black/white), C300460/C300461 (Multi Tech black/white), C300463/C300464 (Alarms Terminal, no reader)",
    "shape": "large",
    "size": "179.5 x 95.7 x 23 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Gallagher"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity (Multi Tech variants), MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic, NFC (Gallagher Mobile Connect, Android)",
      "Phones: Gallagher Mobile Connect (BLE; NFC on Android) - multi-tech variants only",
      "Wallet: Apple Wallet (ECP 2.3) and Android/Google Wallet credentials - multi-tech variants only"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Access terminal with 3.5 inch color screen and large backlit keypad; reads cards, takes PINs and can arm/disarm alarm zones.",
    "recognize": [
      "Tall terminal with color display above a full phone-style keypad",
      "Menu key",
      "GALLAGHER below keypad",
      "IP66, IK08, rear optical tamper"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf"
    ],
    "photo": "assets/readers/gallagher-t20-terminal.webp",
    "photoSource": "https://products.security.gallagher.com/security/global/en/c/t20-mifare-terminal-black/p/C300450",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-t30-keypad-reader",
    "maker": "Gallagher",
    "family": "gallagher-t-series",
    "name": "Gallagher T30 Keypad Reader",
    "models": "C300495/C300496 (MIFARE keypad black/white), C300490/C300491 (Multi Tech black/white)",
    "shape": "wall",
    "size": "118 x 86 x 27 mm (H x W x D)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Dedicated arming key with alarm zone status indication.",
    "markings": [
      "Gallagher"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Classic",
      "Phones: Gallagher Mobile Connect (multi-tech variants)"
    ],
    "url": "https://security.gallagher.com/Product-Ranges/Readers",
    "summary": "Rugged keypad card reader (IP68, IK09) with a dedicated arming key; surface or flush-box mount.",
    "recognize": [
      "Numeric 0-9 keypad below the read area",
      "GALLAGHER logo",
      "Dedicated arming key"
    ],
    "sources": [
      "https://security.gallagher.com/Product-Ranges/Readers",
      "https://www.security.gallagher.com/-/media/Bynder/Security/Document/Datasheet/T-Series-Readers-Datasheet-original.pdf"
    ],
    "photo": "assets/readers/gallagher-t30-keypad-reader.webp",
    "photoSource": "https://security.gallagher.com/Product-Ranges/Readers",
    "photoCredit": "Gallagher"
  },
  {
    "id": "gallagher-high-sec-t21-reader",
    "maker": "Gallagher",
    "family": "gallagher-high-sec-t-series-piv",
    "name": "Gallagher High Sec T21 Reader",
    "models": "C305500 (black), C305501 (white), C305505, C305506, BVC305500, BVC305505",
    "shape": "large",
    "size": "232 x 96 x 33 mm",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Illuminated contact card slot at the base of the reader.",
    "markings": [
      "Gallagher"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: PIV (contactless)"
    ],
    "url": "https://security.gallagher.com/products/t21-piv-reader",
    "summary": "T20-style terminal with screen and keypad plus a contact card slot at the bottom for PIV card + PIN authentication (NIST SP 800-116). The related High Sec T20 (C305450/C305451) is the contactless-only version.",
    "recognize": [
      "T20 look but taller, with an illuminated card insertion slot at the base",
      "Screen prompts to insert the PIV card"
    ],
    "sources": [
      "https://security.gallagher.com/products/t21-piv-reader"
    ],
    "photo": "assets/readers/gallagher-high-sec-t21-reader.webp",
    "photoSource": "https://products.security.gallagher.com/security/au/en_AU/c/high-sec-t21-reader/p/C305505",
    "photoCredit": "Gallagher"
  },
  {
    "id": "salto-design-xs-european-wall-reader",
    "maker": "SALTO",
    "family": "salto-design-xs-xs4-2-0",
    "name": "SALTO Design XS European wall reader",
    "models": "WRDx0E series",
    "shape": "square",
    "size": "96 x 96 x 22 mm",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Multi-colour LED; Salto readers signal green/red for access and blue while a key update is in progress (SVN).",
    "markings": [
      "SALTO"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Ultralight C, MIFARE Classic, iCLASS, Seos",
      "Phones: Salto JustIN Mobile (BLE and NFC)",
      "Wallet: Apple Wallet on Salto Homelok platform only"
    ],
    "url": "https://saltosystems.com/en/products/wall-readers/design-xs-reader/",
    "summary": "Square online wall reader for the 86 mm European box, wired (4 wires) to a Salto CU42/CU41 door controller; supports Salto Space, KS and Homelok platforms.",
    "recognize": [
      "Square face with lowercase 'salto' logo",
      "Black (RAL 7021) or white (RAL 9003) cover sticker",
      "Wired to a separate Salto controller rather than a panel's reader port"
    ],
    "sources": [
      "https://saltosystems.com/en/products/wall-readers/design-xs-reader/"
    ],
    "photo": "assets/readers/salto-design-xs-european-wall-reader.webp",
    "photoSource": "https://saltosystems.com/en/products/wall-readers/design-xs-reader/",
    "photoCredit": "SALTO"
  },
  {
    "id": "salto-design-xs-european-keypad-wall-reader",
    "maker": "SALTO",
    "family": "salto-design-xs-xs4-2-0",
    "name": "SALTO Design XS European keypad wall reader",
    "models": "WRDx0E..K series (such as WRDx0E04WK)",
    "shape": "square",
    "size": "96 x 96 x 23 mm",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Multi-colour LED.",
    "markings": [
      "SALTO"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1/EV2/EV3, MIFARE Plus, MIFARE Ultralight C, MIFARE Classic, iCLASS, Seos, LEGIC prime, LEGIC advant",
      "Phones: Salto JustIN Mobile (BLE and NFC)"
    ],
    "url": "https://saltosystems.com/en/products/wall-readers/design-xs-reader/",
    "summary": "Keypad version of the Design XS European wall reader; capacitive keypad with braille/embossed keys for card+PIN. IP66, IK09.",
    "recognize": [
      "Square face with 1-9, *, 0, # capacitive keypad",
      "salto logo"
    ],
    "sources": [
      "https://saltosystems.com/en/products/wall-readers/design-xs-reader/"
    ],
    "photo": "assets/readers/salto-design-xs-european-keypad-wall-reader.webp",
    "photoSource": "https://saltosystems.com/en/products/wall-readers/design-xs-reader/",
    "photoCredit": "SALTO"
  },
  {
    "id": "salto-design-xs-ansi-keypad-wall-reader",
    "maker": "SALTO",
    "family": "salto-design-xs-xs4-2-0",
    "name": "SALTO Design XS ANSI keypad wall reader",
    "shape": "wall",
    "ledNote": "Green/red and blue LED signalling.",
    "markings": [
      "SALTO"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE, iCLASS",
      "Phones: Salto JustIN Mobile (BLE/NFC)"
    ],
    "url": "https://saltosystems.com/en-us/products/design-xs-ansi-keypad-wall-reader",
    "summary": "North American (ANSI single-gang box) version of the Design XS keypad wall reader; IP66, IK07, up to 400 m from the door controller.",
    "recognize": [
      "Fits US single-gang box",
      "Capacitive keypad",
      "salto logo"
    ],
    "sources": [
      "https://saltosystems.com/en-us/products/design-xs-ansi-keypad-wall-reader",
      "https://saltosystems.com/en/products/design-xs-ansi-wall-reader/"
    ]
  },
  {
    "id": "salto-design-xs-mullion-wall-reader",
    "maker": "SALTO",
    "family": "salto-design-xs-xs4-2-0",
    "name": "SALTO Design XS mullion wall reader",
    "shape": "mullion",
    "size": "Width under 40 mm (datasheet)",
    "ledNote": "Green/red and blue clear LED; blue indicates key update via SVN.",
    "markings": [
      "SALTO"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE, HID (iCLASS)",
      "Phones: BLE and NFC"
    ],
    "summary": "Slim flush-mount reader for narrow frames, lifts and sliding doors; electronics potted in resin, IP66; wired to CU42 or Salto KS CU41 controllers.",
    "recognize": [
      "Very narrow (<40 mm) Salto reader on door frames",
      "Blue LED flash during SVN key update"
    ],
    "sources": [
      "https://shop.cie-group.com/files/DesignXS-MullionWallReader_Datasheet_en.pdf"
    ],
    "photo": "assets/readers/salto-design-xs-mullion-wall-reader.webp",
    "photoSource": "https://lsc.com.au/salto-xs4-mullion-reader-mifare-desfire-bluetooth-le-hse-in-white",
    "photoCredit": "LSC"
  },
  {
    "id": "salto-xs4-2-0-ansi-wall-reader-wrdm0a4w",
    "maker": "SALTO",
    "family": "salto-xs4-2-0",
    "name": "SALTO XS4 2.0 ANSI wall reader (WRDM0A4W)",
    "models": "WRDM0A4W (white)",
    "shape": "mullion",
    "size": "100 x 34.5 x 15 mm (distributor listing; the same listing also says compatible with standard electric boxes, so verify)",
    "colors": [
      "white"
    ],
    "ledNote": "Green/red and blue LED.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1, MIFARE Plus, MIFARE Ultralight C, MIFARE Classic, iCLASS",
      "Phones: BLE and NFC (Salto JustIN / BLUEnet)"
    ],
    "summary": "An XS4 2.0 wall reader for a US single-gang box that reads MIFARE cards and Bluetooth phones. It wires to a Salto CU42 or CUC1 door controller. IP66.",
    "recognize": [
      "White Salto reader with concealed fixing screws",
      "Tamper switch"
    ],
    "sources": [
      "https://lsc.com.au/salto-xs-ansi-wall-reader-with-hse-ble-and-mifare-desfire-rectangular-white-finish-for-cu42-and-cuc1-controllers"
    ],
    "photo": "assets/readers/salto-xs4-2-0-ansi-wall-reader-wrdm0a4w.webp",
    "photoSource": "https://lsc.com.au/salto-xs-ansi-wall-reader-with-hse-ble-and-mifare-desfire-rectangular-white-finish-for-cu42-and-cuc1-controllers",
    "photoCredit": "LSC"
  },
  {
    "id": "nedap-upass-target",
    "maker": "Nedap",
    "family": "nedap-upass",
    "name": "Nedap uPASS Target",
    "models": "9217363 (Region 1), 9217371 (Region 2&3)",
    "shape": "large",
    "size": "286 x 285 x 78 mm",
    "colors": [
      "gray",
      "silver"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Nedap"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF (ISO 18000-6C, EPC Gen2) windshield tags and badges"
    ],
    "summary": "A long-range UHF reader (ISO 18000-6C, EPC Gen2) for vehicle and driver identification, reading up to 10 meters, or 15 meters with a windshield tag. IP66, aluminum chassis.",
    "recognize": [
      "Large square panel in dark gray on an aluminum chassis.",
      "Pole-mounted at gates."
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0537/7916/9453/files/Nedap-9217371-Data-Sheet.pdf",
      "https://marketplace.spica.com/modules/uploader/uploads/s_product/file/Datasheet__uPASS_Target_EN_v3.0.pdf"
    ],
    "photo": "assets/readers/nedap-upass-target.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/2N-9217371",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "nedap-upass-reach",
    "maker": "Nedap",
    "family": "nedap-upass",
    "name": "Nedap uPASS Reach",
    "models": "9942319 (Region 1), 9945466 (Region 2&3)",
    "shape": "large",
    "size": "200 x 220 x 45 mm",
    "colors": [
      "gray"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Nedap"
    ],
    "features": [],
    "reads": [
      "Cards and tags: Nedap passive UHF tags and badges"
    ],
    "url": "https://nortechcontrol.com/products/long-range-readers/nedap-upass-reach",
    "summary": "Mid-range UHF reader (up to 5 m with passive Nedap UHF tags) for parking and hands-free access. IP65.",
    "recognize": [
      "Light gray, roughly square panel.",
      "Mounted beside barriers or doors."
    ],
    "sources": [
      "https://nortechcontrol.com/products/long-range-readers/nedap-upass-reach",
      "https://cdn.shopify.com/s/files/1/0537/7916/9453/files/Nedap-9943803-Data-Sheet.pdf"
    ],
    "photo": "assets/readers/nedap-upass-reach.webp",
    "photoSource": "https://nortechcontrol.com/products/long-range-readers/nedap-upass-reach",
    "photoCredit": "Nortech"
  },
  {
    "id": "nedap-transit-ultimate",
    "maker": "Nedap",
    "family": "nedap-transit",
    "name": "Nedap TRANSIT Ultimate",
    "models": "9215689 (per spec sheet file name)",
    "shape": "large",
    "size": "330 x 274 x 140 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Nedap"
    ],
    "features": [],
    "reads": [
      "Cards and tags: Nedap TRANSIT 2.45 GHz windshield tags"
    ],
    "url": "https://nortechcontrol.com/products/long-range-identification/long-range-readers/nedap-transit-ultimate",
    "summary": "2.45 GHz microwave vehicle identification reader, up to 10 m and 200 km/h, used with Nedap TRANSIT windshield tags/boosters.",
    "recognize": [
      "Large box reader on gate poles",
      "Reads active TRANSIT tags on windshields"
    ],
    "sources": [
      "https://nortechcontrol.com/products/long-range-identification/long-range-readers/nedap-transit-ultimate",
      "https://cdn.shopify.com/s/files/1/1320/8633/files/RFID_9215689_Spec_Sheet.pdf"
    ],
    "photo": "assets/readers/nedap-transit-ultimate.webp",
    "photoSource": "https://nortechcontrol.com/products/long-range-identification/long-range-readers/nedap-transit-ultimate",
    "photoCredit": "Nortech"
  },
  {
    "id": "nedap-mace-smart-reader",
    "maker": "Nedap",
    "family": "nedap-mace",
    "name": "Nedap MACE Smart reader",
    "models": "MACE Smart; MACE Reader MM, MACE Reader MM QR",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz smartcards",
      "Phones: MACE app (BLE, NFC, QR code)",
      "OSDP: supported"
    ],
    "summary": "Slim multi-technology mobile access reader (BLE beacon, NFC and QR scanner) that also reads conventional smartcards; Wiegand standard, OSDP via special firmware.",
    "recognize": [
      "Slim mullion-mount reader",
      "QR scanning window on QR variants"
    ],
    "sources": [
      "https://www.asmag.com/mobile/article_detail.aspx?aid=24499",
      "https://specificationonline.co.uk/articles/2018-10-31/nortech-s-mace-uses-mobile-access-technology-for-smart-people-identification"
    ],
    "photo": "assets/readers/nedap-mace-smart-reader.webp",
    "photoSource": "https://specificationonline.co.uk/articles/2018-10-31/nortech-s-mace-uses-mobile-access-technology-for-smart-people-identification",
    "photoCredit": "Specification Online"
  },
  {
    "id": "dormakaba-compact-reader-91-04",
    "maker": "dormakaba",
    "family": "dormakaba-compact-reader-91-xx",
    "name": "dormakaba compact reader 91 04",
    "models": "91 04",
    "shape": "mullion",
    "size": "35 x 122 x 16 mm (W x H x D)",
    "ledNote": "Not confirmed.",
    "markings": [
      "dormakaba"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: LEGIC prime, LEGIC advant, MIFARE DESFire, MIFARE Classic",
      "Phones: dormakaba Mobile Access (NFC and BLE)"
    ],
    "url": "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-04--ka_193359",
    "summary": "Door-frame (mullion) online reader in dormakaba's 91 xx family; IP66 version for outdoors.",
    "recognize": [
      "Narrow 35 mm reader on door frame",
      "dormakaba logo"
    ],
    "sources": [
      "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-04--ka_193359",
      "https://dormakaba-res.cloudinary.com/image/upload/v1745408790/dormakaba-prod/13624436312605879620-fs-compact-reader-9104-de.pdf"
    ],
    "photo": "assets/readers/dormakaba-compact-reader-91-04.webp",
    "photoSource": "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-04--ka_193359",
    "photoCredit": "dormakaba"
  },
  {
    "id": "dormakaba-compact-reader-91-10",
    "maker": "dormakaba",
    "family": "dormakaba-compact-reader-91-xx",
    "name": "dormakaba compact reader 91 10",
    "models": "91 10",
    "shape": "square",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "dormakaba"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: LEGIC, MIFARE"
    ],
    "url": "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/compact-reader-91-10--ka_104029",
    "summary": "A compact square wall reader that connects over RS-485, in flush and surface-mount versions, black or white.",
    "recognize": [
      "dormakaba logo",
      "Square wall plate, black or white"
    ],
    "sources": [
      "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/compact-reader-91-10--ka_104029"
    ],
    "photo": "assets/readers/dormakaba-compact-reader-91-10.webp",
    "photoSource": "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/compact-reader-91-10--ka_104029",
    "photoCredit": "dormakaba"
  },
  {
    "id": "dormakaba-compact-reader-91-12",
    "maker": "dormakaba",
    "family": "dormakaba-compact-reader-91-xx",
    "name": "dormakaba compact reader 91 12",
    "models": "91 12",
    "shape": "square",
    "size": "88.5 x 88.5 x 19.5 mm (flush variant)",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "dormakaba"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: LEGIC prime, LEGIC advant, MIFARE Classic, MIFARE DESFire"
    ],
    "url": "https://www.dormakaba.com/ie-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-12--dk_4",
    "summary": "Square compact wall reader with integrated PIN keypad, IP66.",
    "recognize": [
      "Square face with PIN keypad",
      "dormakaba logo"
    ],
    "sources": [
      "https://www.dormakaba.com/ie-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-12--dk_4"
    ],
    "photo": "assets/readers/dormakaba-compact-reader-91-12.webp",
    "photoSource": "https://www.dormakaba.com/ie-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-compact-reader-91-12--dk_4",
    "photoCredit": "dormakaba"
  },
  {
    "id": "dormakaba-registration-unit-90-02",
    "maker": "dormakaba",
    "family": "dormakaba-registration-unit-90-xx",
    "name": "dormakaba registration unit 90 02",
    "models": "90 02",
    "shape": "square",
    "size": "88.5 x 88.5 x 19.4 mm (rear panel); 26.4 mm deep with spacer frame",
    "ledNote": "Not confirmed.",
    "markings": [
      "dormakaba"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: LEGIC advant, MIFARE DESFire"
    ],
    "summary": "Keypad registration unit (reader head) wired by coax to a separate remote reader 91 15/91 25 electronics module on a DIN rail inside the secure side.",
    "recognize": [
      "Square keypad unit with no logic inside; look for a 91 15 remote reader on a DIN rail"
    ],
    "sources": [
      "https://dormakaba.com/za-en/offering/products/electronic-access-data/readers-terminals/dormakaba-remote-reader-91-15--ka_104031"
    ],
    "photo": "assets/readers/dormakaba-registration-unit-90-02.webp",
    "photoSource": "https://www.dormakaba.com/gb-en/offering/products/electronic-access-data/card-readers-terminals/dormakaba-registration-unit-90-02--ka_193803",
    "photoCredit": "dormakaba"
  },
  {
    "id": "rci-csr-6-2l-conekt-mullion-reader-and-keypad",
    "maker": "RCI by dormakaba",
    "family": "rci-by-dormakaba-conekt-csr-series",
    "name": "RCI CSR-6.2L Conekt mullion reader and keypad",
    "models": "CSR-6.2L, CSR-6.2L-OSDP",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "RCI"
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
    "reads": [
      "Cards and tags: 13.56 MHz contactless smartcard",
      "Phones: Conekt mobile credential (BLE), up to 15 ft",
      "OSDP: supported"
    ],
    "url": "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
    "summary": "Mullion-mount mobile-ready smartcard reader with keypad; Wiegand standard, OSDP as -OSDP model.",
    "recognize": [
      "Same housing as Farpointe Conekt mullion keypad reader",
      "RCI branding"
    ],
    "sources": [
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/mullion-mount-mobile-ready-contactless-smartcard-reader-and-keypad_37226.php",
      "https://www.adiglobaldistribution.us/product/RU-CSR64L"
    ],
    "oem": {
      "madeBy": "Farpointe Data",
      "madeById": "farpointe-csr62l"
    },
    "photo": "assets/readers/rci-csr-6-2l-conekt-mullion-reader-and-keypad.webp",
    "photoSource": "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
    "photoCredit": "dormakaba"
  },
  {
    "id": "rci-csr-6-4l-conekt-single-gang-reader-and-keypad",
    "maker": "RCI by dormakaba",
    "family": "rci-by-dormakaba-conekt-csr-series",
    "name": "RCI CSR-6.4L Conekt single-gang reader and keypad",
    "models": "CSR-6.4L, CSR-6.4L-OSDP",
    "shape": "wall",
    "size": "76 x 117 x 19 mm (3 x 4.6 x 0.75 in)",
    "ledNote": "Not confirmed.",
    "markings": [
      "RCI"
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
    "reads": [
      "Cards and tags: 13.56 MHz contactless smartcard",
      "Phones: Conekt mobile credential (BLE), up to 15 ft",
      "OSDP: supported"
    ],
    "url": "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
    "summary": "Single-gang mobile-ready smartcard reader with keypad; card range up to 2 in; Wiegand or OSDP (-OSDP model).",
    "recognize": [
      "Single-gang keypad reader identical to Farpointe Conekt",
      "RCI branding"
    ],
    "sources": [
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
      "https://cdn.adiglobaldistribution.us/pim/Original/10059/RU-CSR64L_Product%20Data%20Sheet.pdf",
      "https://www.adiglobaldistribution.us/product/RU-CSR64L"
    ],
    "oem": {
      "madeBy": "Farpointe Data",
      "madeById": "farpointe-csr64l"
    },
    "photo": "assets/readers/rci-csr-6-4l-conekt-single-gang-reader-and-keypad.webp",
    "photoSource": "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/high-frequency-readers-credentials/rci-csr-series-1356mhz-mobile-ready-readers--dk_30102",
    "photoCredit": "dormakaba"
  },
  {
    "id": "inner-range-sifer-smart-card-reader",
    "maker": "Inner Range",
    "family": "inner-range-sifer",
    "name": "Inner Range SIFER Smart Card Reader",
    "models": "994720 (standard), 994720MF (multi-format)",
    "shape": "mullion",
    "size": "39 x 95 x 15 mm (W x H x D); older datasheets say 93 mm high",
    "ledNote": "Not confirmed.",
    "markings": [
      "Inner Range"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: SIFER (MIFARE DESFire based), Multi-format: CSN/UID of other 13.56 MHz cards",
      "OSDP: supported"
    ],
    "url": "https://www.innerrange.com/products/user-interface/994720",
    "summary": "Inner Range's own encrypted SIFER reader for Integriti/Inception, RS485 multi-drop; OSDP compatible with manual addressing for third-party panels.",
    "recognize": [
      "Narrow mullion reader marked Inner Range",
      "Common in Australia/NZ Integriti and Inception sites"
    ],
    "sources": [
      "https://www.innerrange.com/products/user-interface/994720",
      "https://csd.com.au/ts1714996091/attachments/ProductAttachmentGroup/1/IR-994720xx%20Datasheet.pdf"
    ],
    "photo": "assets/readers/inner-range-sifer-smart-card-reader.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/994720",
    "photoCredit": "Inner Range"
  },
  {
    "id": "inner-range-sifer-keypad-reader",
    "maker": "Inner Range",
    "family": "inner-range-sifer",
    "name": "Inner Range SIFER Keypad Reader",
    "models": "994725 (standard), 994725MF (multi-format)",
    "shape": "wall",
    "size": "106 x 64 x 18 mm (L x W x D)",
    "ledNote": "Auto-dimming backlit keys.",
    "markings": [
      "Inner Range"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: SIFER, Multi-format: CSN/UID of other 13.56 MHz cards",
      "OSDP: supported"
    ],
    "url": "https://www.innerrange.com/products/user-interface/994725",
    "summary": "SIFER card reader with backlit keypad, AES-128 encrypted from keypad/card to the access module, RS485; optical tamper.",
    "recognize": [
      "Rectangular keypad reader marked Inner Range",
      "Backlit keys"
    ],
    "sources": [
      "https://www.innerrange.com/products/user-interface/994725",
      "https://cdn.shopify.com/s/files/1/0622/5834/8216/files/ir-994725xx_datasheet.pdf"
    ],
    "photo": "assets/readers/inner-range-sifer-keypad-reader.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/994725",
    "photoCredit": "Inner Range"
  },
  {
    "id": "inner-range-mobile-access-reader",
    "maker": "Inner Range",
    "family": "inner-range-mobile-access",
    "name": "Inner Range Mobile Access Reader",
    "models": "994723",
    "shape": "mullion",
    "size": "40 x 96 x 16.5 mm (26.5 mm with spacer)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Inner Range"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: SIFER cards and fobs",
      "Phones: Inner Range Mobile Access (Bluetooth)",
      "OSDP: supported"
    ],
    "url": "https://www.innerrange.com/products/user-interface/994723",
    "summary": "IP67 Bluetooth + SIFER smart card reader with site-specific encryption keys; OSDP compatible.",
    "recognize": [
      "Inner Range mullion reader, slightly larger than 994720"
    ],
    "sources": [
      "https://www.innerrange.com/products/user-interface/994723",
      "https://csd.com.au/ts1722484146/attachments/ProductAttachmentGroup/1/Inner%20Range%20Mobile%20Access%20Reader%20Datasheet.pdf"
    ],
    "photo": "assets/readers/inner-range-mobile-access-reader.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/994723",
    "photoCredit": "Inner Range"
  },
  {
    "id": "inner-range-mobile-access-keypad",
    "maker": "Inner Range",
    "family": "inner-range-mobile-access",
    "name": "Inner Range Mobile Access Keypad",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Inner Range"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: SIFER",
      "Phones: Inner Range Mobile Access (Bluetooth)"
    ],
    "summary": "A Bluetooth keypad reader that also reads Inner Range SIFER smart cards. IP67.",
    "recognize": [
      "Inner Range keypad reader"
    ],
    "sources": [
      "https://csd.com.au/ts1722484145/attachments/ProductAttachmentGroup/1/Inner%20Range%20Mobile%20Access%20Keypad%20Datasheet.pdf"
    ],
    "photo": "assets/readers/inner-range-mobile-access-keypad.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/994726",
    "photoCredit": "Inner Range"
  },
  {
    "id": "hid-hybrid-signo-20-20k-sifer-reader-inner-range",
    "maker": "Inner Range",
    "family": "hid-global-inner-range-edition-hid-hybrid-signo-sifer",
    "name": "Inner Range HID Signo 20 / 20K (SIFER)",
    "models": "HID-20-IR, HID-20K-IR (keypad), HID-20NKS-IR, HID-20KNKS-IR",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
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
    "reads": [
      "Cards and tags: SIFER-P, Seos/iCLASS and other HID-supported credentials",
      "OSDP: supported"
    ],
    "url": "https://www.innerrange.com/products/user-interface/hid-20-ir",
    "summary": "HID Signo 20 slim reader loaded with Inner Range SIFER-P support, sold through Inner Range; K variant adds keypad. OSDP.",
    "recognize": [
      "Looks like an HID Signo 20 but carries an Inner Range (IR) logo"
    ],
    "sources": [
      "https://www.innerrange.com/products/user-interface/hid-20-ir",
      "https://www.csd.com.au/ts1783032697/attachments/ProductAttachmentGroup/1/HID%20Hybrid%20Signo%20SIFER%20Readers%20Datasheet.pdf",
      "https://www.csd.com.au/products/HID-20NKS-IR"
    ],
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-signo-20",
      "note": "Inner Range lists these as HID Signo 20 and 20K readers loaded with its SIFER format."
    },
    "photo": "assets/readers/hid-hybrid-signo-20-20k-sifer-reader-inner-range.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/hid-20-ir",
    "photoCredit": "Inner Range"
  },
  {
    "id": "hid-hybrid-signo-40-40k-sifer-reader-inner-range",
    "maker": "Inner Range",
    "family": "hid-global-inner-range-edition-hid-hybrid-signo-sifer",
    "name": "Inner Range HID Signo 40 / 40K (SIFER)",
    "models": "HID-40-IR, HID-40K-IR (keypad), HID-40NKS-IR",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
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
    "reads": [
      "Cards and tags: SIFER-P, Seos/iCLASS and other HID-supported credentials",
      "OSDP: supported"
    ],
    "url": "https://www.innerrange.com/products/user-interface/hid-40-ir",
    "summary": "HID Signo 40 gang-box reader with Inner Range SIFER-P support; K variant adds keypad. OSDP.",
    "recognize": [
      "HID Signo 40 shape with Inner Range (IR) logo"
    ],
    "sources": [
      "https://www.innerrange.com/products/user-interface/hid-40-ir",
      "https://www.csd.com.au/ts1783032697/attachments/ProductAttachmentGroup/1/HID%20Hybrid%20Signo%20SIFER%20Readers%20Datasheet.pdf",
      "https://www.csd.com.au/products/HID-40NKS-IR"
    ],
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-signo-40",
      "note": "Inner Range lists these as HID Signo 40 and 40K readers loaded with its SIFER format."
    },
    "photo": "assets/readers/hid-hybrid-signo-40-40k-sifer-reader-inner-range.webp",
    "photoSource": "https://www.innerrange.com/products/user-interface/hid-40-ir",
    "photoCredit": "Inner Range"
  },
  {
    "id": "vanderbilt-vr20m-mf-vr50m-mf-mullion-readers",
    "maker": "Vanderbilt",
    "family": "vanderbilt-ngcr-vr-series",
    "name": "Vanderbilt VR20M-MF / VR50M-MF mullion readers",
    "models": "VR20M-MF, VR50M-MF (keypad)",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Vanderbilt"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE DESFire EV1, MIFARE Classic",
      "OSDP: supported"
    ],
    "url": "https://products-embed.vanderbiltindustries.com/access-control/products/readers/smart-card-1356mhz/vr20m-mf-ngcr-mifare-ev1-mullion-reader/documentation",
    "summary": "Mullion MIFARE EV1 readers; VR50M-MF adds a PIN keypad. OSDP up to 1 km or Wiegand up to 30 m.",
    "recognize": [
      "Narrow Vanderbilt reader; keypad on VR50M"
    ],
    "sources": [
      "https://products-embed.vanderbiltindustries.com/access-control/products/readers/smart-card-1356mhz/vr20m-mf-ngcr-mifare-ev1-mullion-reader/documentation",
      "https://www.securityinformed.com/vanderbilt-vr20m-mf-access-control-reader-technical-details.html"
    ],
    "photo": "assets/readers/vanderbilt-vr20m-mf-vr50m-mf-mullion-readers.webp",
    "photoSource": "https://products-embed.vanderbiltindustries.com/access-control/products/readers/smart-card-1356mhz/vr20m-mf-ngcr-mifare-ev1-mullion-reader/documentation",
    "photoCredit": "Vanderbilt"
  },
  {
    "id": "siemens-autec-rfid-mullion-reader",
    "maker": "Siemens",
    "family": "siemens-rfid-card-readers-autec",
    "name": "Siemens AUTEC RFID mullion reader",
    "shape": "mullion",
    "colors": [
      "silver",
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Siemens"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE DESFire EV1/EV2/EV3, LEGIC prime, LEGIC advant, iCLASS",
      "Phones: Optional BLE and/or NFC",
      "OSDP: supported"
    ],
    "url": "https://www.siemens.com/en-gb/products/autec-rfid-card-readers-siemens/",
    "summary": "Siemens mullion reader built by AUTEC. It connects over RS-485 with SecuCrypt or OSDP v2 using custom keys, and has a tamper contact and a SAM socket.",
    "recognize": [
      "Siemens branding on a narrow mullion housing."
    ],
    "sources": [
      "https://www.siemens.com/en-gb/products/autec-rfid-card-readers-siemens/"
    ],
    "oem": {
      "madeBy": "AUTEC",
      "note": "Siemens states on its product page that these readers are made by AUTEC."
    }
  },
  {
    "id": "siemens-autec-rfid-square-display-reader",
    "maker": "Siemens",
    "family": "siemens-rfid-card-readers-autec",
    "name": "Siemens AUTEC RFID square / display reader",
    "shape": "square",
    "ledNote": "Not confirmed.",
    "markings": [
      "Siemens"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE DESFire EV1/EV2/EV3, LEGIC prime, LEGIC advant, iCLASS",
      "Phones: Optional BLE and/or NFC",
      "OSDP: supported"
    ],
    "url": "https://www.siemens.com/en-gb/products/autec-rfid-card-readers-siemens/",
    "summary": "Square and display versions of the Siemens reader line built by AUTEC, using SecuCrypt or OSDP v2.",
    "recognize": [
      "Siemens branding on a square housing. Some versions have a display."
    ],
    "sources": [
      "https://www.siemens.com/en-gb/products/autec-rfid-card-readers-siemens/"
    ],
    "oem": {
      "madeBy": "AUTEC",
      "note": "Siemens states on its product page that these readers are made by AUTEC."
    }
  },
  {
    "id": "bosch-ard-ayk12-mini-mullion-em-reader",
    "maker": "Bosch",
    "family": "bosch-ard-ay-series",
    "name": "Bosch ARD-AYK12 mini-mullion EM reader",
    "models": "ARD-AYK12 (F.01U.075.408)",
    "shape": "mullion",
    "ledNote": "Dual-color LED.",
    "markings": [
      "Bosch"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz",
      "OSDP: not supported"
    ],
    "url": "https://commerce.boschsecurity.com/in/en/Card-reader-EM-mini-mullion/p/F.01U.075.408",
    "summary": "A 125 kHz EM mini-mullion reader with Wiegand output, for indoor or outdoor use. Discontinued.",
    "recognize": [
      "Mini-mullion size with a Bosch label."
    ],
    "sources": [
      "https://commerce.boschsecurity.com/in/en/Card-reader-EM-mini-mullion/p/F.01U.075.408",
      "https://cdn.commerce.boschsecurity.com/public/documents/ARD_AYK12___RFID_Pro_Data_sheet_enUS_1367433355.pdf"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "Rosslare",
      "madeById": "rosslare-ay-k12c-ay-k6255",
      "note": "Probable. Bosch does not name the manufacturer, but the model code and specifications match the Rosslare AY-K12."
    },
    "photo": "assets/readers/bosch-ard-ayk12-mini-mullion-em-reader.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/DS-ARDAYK12",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "bosch-ard-ayh12-em-reader",
    "maker": "Bosch",
    "family": "bosch-ard-ay-series",
    "name": "Bosch ARD-AYH12 EM reader",
    "models": "ARD-AYH12",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Bosch"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz",
      "OSDP: not supported"
    ],
    "summary": "A 125 kHz EM card reader for a US single-gang box, with Wiegand output. Discontinued.",
    "recognize": [
      "Single-gang size with a Bosch label."
    ],
    "sources": [
      "https://automa.net/bosch/ard-ayh12"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "Rosslare",
      "madeById": "rosslare-ay-h12c-ay-h6255",
      "note": "Probable. Bosch does not name the manufacturer, but the model code and specifications match the Rosslare AY-H12."
    }
  },
  {
    "id": "bosch-lectus-secure-1000",
    "maker": "Bosch",
    "family": "bosch-lectus-secure",
    "name": "Bosch LECTUS secure 1000",
    "models": "ARD-SER10-WI (Wiegand), ARD-SER10-RO (OSDP/reader-only)",
    "shape": "mullion",
    "size": "48 x 103 x 23 mm",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Bosch"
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
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE DESFire EV1 (Bosch data record), iCLASS, iCLASS SE, Seos",
      "OSDP: supported"
    ],
    "summary": "Mullion iCLASS SE/Seos/MIFARE reader; WI = Wiegand, RO = OSDP for Bosch AMC2. Wiegand version listed as discontinued.",
    "recognize": [
      "HID R10 shape with Bosch branding"
    ],
    "sources": [
      "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/12338768/bosch-security-and-safety-systems-bosch-lectus-secure-1000-card-reader"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-iclass-se-r10",
      "note": "Bosch states that HID listings for UL and FCC apply to this product family."
    },
    "photo": "assets/readers/bosch-lectus-secure-1000.webp",
    "photoSource": "https://commerce.keenfinity.tech/xl/en/LECTUS-secure-readers-Wiegand/p/F.01U.291.859/",
    "photoCredit": "Keenfinity"
  },
  {
    "id": "bosch-lectus-secure-4000",
    "maker": "Bosch",
    "family": "bosch-lectus-secure",
    "name": "Bosch LECTUS secure 4000",
    "models": "ARD-SER40-WI, ARD-SER40-RO",
    "shape": "wall",
    "size": "85 x 122 x 28 mm (another source: 84 x 122 x 24 mm)",
    "colors": [
      "black"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Bosch"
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
    "reads": [
      "Cards and tags: MIFARE Classic, MIFARE DESFire EV1 (Bosch data record), iCLASS, iCLASS SE, Seos",
      "OSDP: supported"
    ],
    "summary": "Wall-switch iCLASS SE/Seos/MIFARE reader with mounting plate for EU/Asian back boxes; Wiegand (WI) or OSDP (RO); IP55.",
    "recognize": [
      "HID R40 shape with Bosch branding"
    ],
    "sources": [
      "https://www.securityinformed.com/bosch-ard-ser40-ro-access-control-reader-technical-details.html",
      "https://commerce.boschsecurity.com/xf/en/LECTUS-secure-readers-OSDP/p/F.01U.291.572"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "HID Global",
      "madeById": "hid-iclass-se-r40",
      "note": "Bosch states that HID listings for UL and FCC apply to this product family."
    },
    "photo": "assets/readers/bosch-lectus-secure-4000.webp",
    "photoSource": "https://www.a1securitycameras.com/bosch-ard-ser40-wi-card-reader-iclass-wiegand.html",
    "photoCredit": "A1 Security Cameras"
  },
  {
    "id": "rosslare-ay-k12c-ay-k6255",
    "maker": "Rosslare",
    "family": "rosslare-ay-k-micro-mullion",
    "name": "Rosslare AY-K12C / AY-K6255",
    "models": "AY-K12, AY-K12C (125 kHz), AY-K6255 (13.56 MHz)",
    "shape": "mullion",
    "size": "AY-K12: 80 x 40 x 12.8 mm; AY-K6255: 80.5 x 40.5 x 14.7 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Rosslare"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz (AY-K12/K12C), MIFARE CSN, DESFire EV1 (AY-K6255)"
    ],
    "url": "https://rosslaresecurity.com",
    "summary": "Small micro-mullion reader; K12 reads 125 kHz EM (Wiegand 26, C model adds Clock and Data), K6255 reads 13.56 MHz CSN.",
    "recognize": [
      "Very short 80 mm mullion",
      "The letter after AY- gives the housing: K = micro-mullion"
    ],
    "sources": [
      "https://rosslaresecurity.com",
      "https://cdn.shopify.com/s/files/1/0622/5834/8216/files/ros-ayx12c_datasheet.pdf",
      "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf"
    ],
    "photo": "assets/readers/rosslare-ay-k12c-ay-k6255.webp",
    "photoSource": "https://www.proteccontrols.com/products/rosslare-ay-k12c-mini-rfid-mullion-mount-proximity-card-reader",
    "photoCredit": "Protec Controls"
  },
  {
    "id": "rosslare-ay-l12c-ay-l6255",
    "maker": "Rosslare",
    "family": "rosslare-ay-l-mullion",
    "name": "Rosslare AY-L12C / AY-L6255",
    "models": "AY-L12, AY-L12C, AY-L6255",
    "shape": "mullion",
    "size": "145 x 43 x 20 mm (L12); 145 x 43 x 22 mm (L6255)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Rosslare"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz (L12), MIFARE CSN, DESFire EV1 (L6255)"
    ],
    "summary": "Full-length mullion readers, 125 kHz or 13.56 MHz.",
    "recognize": [
      "L = full mullion"
    ],
    "sources": [
      "https://sourcesecurity.com/rosslare-ay-l12-ac-215-technical-details.html",
      "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf"
    ],
    "photo": "assets/readers/rosslare-ay-l12c-ay-l6255.webp",
    "photoSource": "https://www.locksmithkeyless.com/products/rosslare-ay-l6255-csn-select-smart-card-readers-13-56-mhz-ip65",
    "photoCredit": "Locksmith Keyless"
  },
  {
    "id": "rosslare-ay-m12c-ay-m6255",
    "maker": "Rosslare",
    "family": "rosslare-ay-m-square",
    "name": "Rosslare AY-M12C / AY-M6255",
    "models": "AY-M12C, AY-M6255",
    "shape": "square",
    "size": "89 x 89 x 15 mm (M12C); 89.5 x 88.9 x 16.8 mm (M6255)",
    "ledNote": "Not confirmed.",
    "markings": [
      "Rosslare"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz (M12C), MIFARE CSN, DESFire EV1 (M6255)"
    ],
    "summary": "Square readers for EU/Asia boxes.",
    "recognize": [
      "M = square"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0622/5834/8216/files/ros-ayx12c_datasheet.pdf",
      "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf"
    ],
    "photo": "assets/readers/rosslare-ay-m12c-ay-m6255.webp",
    "photoSource": "https://www.orbitadigital.com/en/discontinued/13910-rosslare-ay-m12c-ay-m12c.html",
    "photoCredit": "Orbita Digital"
  },
  {
    "id": "rosslare-ay-h12c-ay-h6255",
    "maker": "Rosslare",
    "family": "rosslare-ay-h-us-gang-box",
    "name": "Rosslare AY-H12C / AY-H6255",
    "models": "AY-H12, AY-H12C, AY-HR12B (older), AY-H6255, AY-H6255BT (keypad)",
    "shape": "wall",
    "size": "AY-HR12B: 109.9 x 74.9 x 15 mm; AY-H6255: 110.7 x 75 x 17.1 mm",
    "ledNote": "Not confirmed.",
    "markings": [
      "Rosslare"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: EM 125 kHz (H12), MIFARE CSN, DESFire EV1 (H6255)"
    ],
    "summary": "US single-gang size readers; 125 kHz or 13.56 MHz; AY-H6255BT/H6355BT variants have a keypad.",
    "recognize": [
      "H = US gang box",
      "Sold by Bosch as ARD-AYH12 (probable)"
    ],
    "sources": [
      "https://www.securityinformed.com/rosslare-security-products-ay-h12-ac215-technical-details.html",
      "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf"
    ],
    "photo": "assets/readers/rosslare-ay-h12c-ay-h6255.webp",
    "photoSource": "https://edlocks.com/rosslare-ay-h12c-multi-format-proximity-reader-for-us-gang-box",
    "photoCredit": "EDLocks"
  },
  {
    "id": "rosslare-ay-q6255-keypad-reader",
    "maker": "Rosslare",
    "family": "rosslare-ay-q-keypad",
    "name": "Rosslare AY-Q6255",
    "models": "AY-Q6255",
    "shape": "wall",
    "size": "120.0 x 76.0 x 21.5 mm",
    "led": "single",
    "ledNote": "One tri-colored status light at the top right of the face.",
    "markings": [
      "Rosslare"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE CSN, DESFire EV1"
    ],
    "summary": "Vandal-resistant 13.56 MHz smart card reader. It has no keypad.",
    "recognize": [
      "Silver frame, black inner border and plain silver-gray face, with no keypad.",
      "One status light at the top right of the face, and the Rosslare logo at the bottom."
    ],
    "sources": [
      "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf"
    ],
    "photo": "assets/readers/rosslare-ay-q6255-keypad-reader.webp",
    "photoSource": "https://rosslaresecurity.com/wp-content/uploads/2024/08/AY-x6255-Datasheet-V2024_07_28.pdf",
    "photoCredit": "Rosslare"
  },
  {
    "id": "hid-iclass-se-r90",
    "maker": "HID Global",
    "family": "hid-global-iclass-se",
    "name": "HID iCLASS SE R90",
    "models": "940N (base part number), such as 940NNNTKP",
    "shape": "large",
    "size": "13.1 x 13.1 x 1.55 in (33.3 x 33.3 x 3.9 cm); legacy iCLASS R90 was 12 x 12 x 1.25 in",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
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
    "reads": [
      "Cards and tags: Seos, iCLASS SE, iCLASS, MIFARE Classic, DESFire EV1",
      "OSDP: supported"
    ],
    "url": "https://www.hidglobal.com/products/readers/iclass-se/r90",
    "summary": "A large square 13.56 MHz long-range reader for gates and parking. It reads iCLASS cards at up to about 18 inches; Seos cards read at a shorter range. OSDP or Wiegand output.",
    "recognize": [
      "Large flat square panel about 13 in on a side",
      "Reads iCLASS cards from well over a foot away"
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/iclass-se/r90",
      "https://iportal2.schneider-electric.com/Contents/docs/ICLASS-SE-READERS-DS-EN.PDF",
      "https://www.syscom.mx/productosinfo/141819"
    ],
    "photo": "assets/readers/hid-iclass-se-r90.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-940NTNTKE",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-iclass-se-u90",
    "maker": "HID Global",
    "family": "hid-global-iclass-se",
    "name": "HID iCLASS SE U90",
    "models": "U90 (such as RDRSEU909K)",
    "shape": "large",
    "size": "9.1 x 9.1 x 2.75 in (23.1 x 23.1 x 7.0 cm)",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: UHF EPC Gen2 (ISO 18000-6C), SIO-enabled UHF, iCLASS (dual UHF/iCLASS credentials)",
      "OSDP: supported"
    ],
    "url": "https://www.hidglobal.com/products/u90-long-range-readers",
    "summary": "UHF long-range reader for parking and gate control, up to about 5 m; 865-868 or 902-928 MHz by region. OSDP and Wiegand, IP65, 12 or 24 VDC.",
    "recognize": [
      "Square box about 9 in on a side, thicker than door readers",
      "Mounted at vehicle gates for windshield tags"
    ],
    "sources": [
      "https://www.hidglobal.com/products/u90-long-range-readers",
      "https://www.ricelake.com/products/hid-long-range-readers?print=true",
      "https://dormakaba-res.cloudinary.com/image/upload/v1747326337/dormakaba-prod/1531243704-dormakaba-ead-1828-fs-en-ku90uhf.pdf"
    ],
    "photo": "assets/readers/hid-iclass-se-u90.webp",
    "photoSource": "https://www.adiglobaldistribution.us/catalog/shopproducts/access-control/keypads-readers/long-range-readers/hu-rdseu909k",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-pivclass-rp40-h",
    "maker": "HID Global",
    "family": "hid-global-pivclass",
    "name": "HID pivCLASS RP40-H",
    "models": "RP40-H (920PH series)",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "HID"
    ],
    "features": [],
    "compat": [
      {
        "id": "hid-prox-reader",
        "label": "HID 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox, PIV / FIPS 201, iCLASS"
    ],
    "url": "https://www.hidglobal.com/products/readers/pivclass",
    "summary": "Wall-switch pivCLASS reader for US government PIV / FIPS 201 cards plus 125 kHz prox (125 kHz / 13.56 MHz). Wiegand or RS-485, 12 VDC; UL 294, IP55.",
    "recognize": [
      "Looks like an iCLASS SE / multiCLASS RP40 but labelled pivCLASS",
      "Found in federal facilities"
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/pivclass",
      "https://www.shi.com/product/32088381/HID-pivCLASS-RP40-H-RF-proximity-reader-SMART-card-reader"
    ],
    "photo": "assets/readers/hid-pivclass-rp40-h.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-920PHRTK7",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-pivclass-rpk40-h",
    "maker": "HID Global",
    "family": "hid-global-pivclass",
    "name": "HID pivCLASS RPK40-H",
    "models": "921PHR (full duplex), 921PHP (half duplex)",
    "shape": "wall",
    "ledNote": "Not confirmed.",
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
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: HID Prox, PIV / FIPS 201, iCLASS"
    ],
    "url": "https://www.hidglobal.com/products/readers/pivclass",
    "summary": "Wall-switch keypad pivCLASS reader for PIV cards plus 125 kHz prox, for PIN-to-PACS. Needs the HID pivCLASS Authentication Module (M2000) for FICAM compliance; an optional sidecar adds a contact slot and LCD.",
    "recognize": [
      "Keypad version of the RP40-H housing",
      "Part number starts 921PH"
    ],
    "sources": [
      "https://www.hidglobal.com/products/readers/pivclass",
      "https://armosystems.ru/upload/iblock/204/4g8kaaittjn9u7hu1ivzkbv3b8jnx7ov.pdf",
      "https://www.shi.com/product/27637810/HID-pivCLASS-RPK40-H",
      "https://www.connection.com/product/synercard-hid-pivclass-rpk40-h-smart-card-reader/921phrtek0032w/31583641"
    ],
    "photo": "assets/readers/hid-pivclass-rpk40-h.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-92PHRNK3G",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-pivclass-rkcl40",
    "maker": "HID Global",
    "family": "hid-global-pivclass",
    "name": "HID pivCLASS RKCL40",
    "models": "RKCL40, RPKCL40-P (923PPP)",
    "shape": "wall",
    "ledNote": "Has an LCD for cardholder messages.",
    "markings": [
      "HID"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: PIV / FIPS 201 (contact and contactless)"
    ],
    "url": "https://www.hidglobal.com/products/pivclass-rkcl40",
    "summary": "Dual-interface pivCLASS keypad reader with an LCD and a contact card slot, for FIPS 201 Controlled and Limited areas; the contact slot is a backup when the card antenna fails.",
    "recognize": [
      "Keypad, small display and a slot to insert the card",
      "Federal PIV sites"
    ],
    "sources": [
      "https://www.hidglobal.com/products/pivclass-rkcl40",
      "https://www.connection.com/product/synercard-rpkcl40-p-smart-card-reader/923ppptek0033t/32585509"
    ],
    "photo": "assets/readers/hid-pivclass-rkcl40.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/HU-923PPPTKT",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-entryprox-4045",
    "maker": "HID Global",
    "family": "hid-global-hid-proximity",
    "name": "HID EntryProx 4045",
    "models": "4045CGNU0 (gray), 4045CGCU0, 4045BGKU0",
    "shape": "wall",
    "colors": [
      "gray"
    ],
    "ledNote": "Not confirmed.",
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
    "reads": [
      "Cards and tags: HID Prox"
    ],
    "url": "https://www.assaabloy.com/tr/en/products/access-control/wired-solutions/hid/readers/prox-readers/entryprox-4045",
    "summary": "Stand-alone single-door 125 kHz prox reader with a 12-key keypad; stores up to 2,000 cards and can be switched to Wiegand output to act as an online reader. Antenna can sit up to 10 ft from the control unit.",
    "recognize": [
      "Prox reader with keypad that controls a door with no panel",
      "Programmed from the keypad"
    ],
    "sources": [
      "https://www.assaabloy.com/tr/en/products/access-control/wired-solutions/hid/readers/prox-readers/entryprox-4045",
      "https://www.barcodesinc.com/hid/part-4045cgnu0.htm",
      "https://sourcesecurity.com/hid-entryprox-4045-technical-details.html"
    ],
    "photo": "assets/readers/hid-entryprox-4045.webp",
    "photoSource": "https://adiglobaldistribution.us/Product/HU-4045CGNU0",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "hid-indala-flexpass-slim-reader",
    "maker": "HID Global",
    "family": "hid-global-indala-flexpass",
    "name": "HID Indala FlexPass slim reader",
    "models": "FP2511A (Curve), FP3511A (Arch), FP4511A (Linear); 603 core module FP-0500A",
    "shape": "mullion",
    "size": "about 5 in tall (slim)",
    "colors": [
      "black",
      "gray",
      "white",
      "beige"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "Indala"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Indala"
    ],
    "url": "https://www3.hidglobal.com/products/readers/indala/603",
    "summary": "Slim 125 kHz Indala proximity reader with interchangeable bezel styles (Curve, Arch, Linear) on a 603 core module. Wiegand, ABA Track II or serial TTL output; 4-16 VDC.",
    "recognize": [
      "Bezel shape: Curve, Arch or Linear",
      "Indala marking",
      "Arch and Linear replace the look of the older ASR-500/600 series"
    ],
    "sources": [
      "https://www3.hidglobal.com/products/readers/indala/603",
      "https://cdn.shopify.com/s/files/1/0253/7553/9281/files/IND-CEM-603_Datasheet.pdf",
      "https://www.barcodefactory.com/hid-fargo/hid-proximity-readers/fp3511a"
    ],
    "photo": "assets/readers/hid-indala-flexpass-slim-reader.webp",
    "photoSource": "https://www.barcodefactory.com/hid-fargo/hid-proximity-readers/fp3511a",
    "photoCredit": "Barcode Factory"
  },
  {
    "id": "hid-indala-asr-503-slimline",
    "maker": "HID Global",
    "family": "hid-global-indala-legacy-asr",
    "name": "HID Indala ASR-503 SlimLine",
    "models": "ASR-503",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Indala"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Indala"
    ],
    "url": "https://www.sourcesecurity.com/hid-indala-legacy-asr-503-technical-details.html",
    "summary": "Legacy Indala 125 kHz mullion reader, epoxy potted, Wiegand or magnetic stripe output, about 100 mm read range. HID lists it as legacy.",
    "recognize": [
      "Narrow Indala-branded mullion reader",
      "Common in older Motorola / Indala installs"
    ],
    "sources": [
      "https://www.sourcesecurity.com/hid-indala-legacy-asr-503-technical-details.html"
    ]
  },
  {
    "id": "hid-indala-asr-505",
    "maker": "HID Global",
    "family": "hid-global-indala-legacy-asr",
    "name": "HID Indala ASR-505",
    "models": "ASR-505",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Indala"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Indala"
    ],
    "url": "https://www.securityinformed.com/hid-indala-legacy-asr-505-technical-details.html",
    "summary": "Legacy Indala 125 kHz wall-switch reader with Wiegand output and about 100 mm read range. Listed as legacy.",
    "recognize": [
      "Single-gang Indala-branded reader"
    ],
    "sources": [
      "https://www.securityinformed.com/hid-indala-legacy-asr-505-technical-details.html"
    ]
  },
  {
    "id": "hid-indala-asr-620-long-range",
    "maker": "HID Global",
    "family": "hid-global-indala-legacy-asr",
    "name": "HID Indala ASR-620 long range",
    "models": "ASR-620",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "Indala"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Indala"
    ],
    "summary": "Indala 125 kHz long-range proximity reader; 2006 datasheet lists -35 to 65 C operation and UL 294 / FCC.",
    "recognize": [
      "Large Indala panel at gates or parking entrances"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0253/7553/9281/files/IND-ASR620_Datasheet.pdf"
    ],
    "photo": "assets/readers/hid-indala-asr-620-long-range.webp",
    "photoSource": "https://www.caretek.ca/product/1013015358",
    "photoCredit": "Caretek IT Solutions"
  },
  {
    "id": "xceedid-xf1100",
    "maker": "XceedID (Allegion)",
    "family": "xceedid-allegion-xceedid-iso-x",
    "name": "XceedID XF1100",
    "models": "XF1100, XF-1100-C (charcoal), XF-1100-B (black), XF1100D; Schlage SXF1100",
    "shape": "mullion",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "XceedID"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: XceedID prox, HID Prox, AWID, GE/CASI ProxLite, 13.56 MHz smart (ISO-X)",
      "OSDP: not supported"
    ],
    "summary": "Legacy XceedID mullion reader, Wiegand output; multi-technology versions read 125 kHz prox and 13.56 MHz smart cards. Later sold as Schlage SXF1100.",
    "recognize": [
      "Narrow mullion reader branded XceedID, or Lenel OpenCard",
      "Charcoal or black housing"
    ],
    "sources": [
      "https://sourcesecurity.com/datasheets/lenel-lnl-xf1100d/co-1042-ga/LNL-XF[1].pdf",
      "https://www.securitymagazine.com/articles/77920-lenel-privately-labels-multi-tech-readers-1",
      "https://s3.amazonaws.com/s3-absupply-net/pdf/schlage_readers_catalog.pdf"
    ],
    "oem": {
      "soldAs": [
        "Lenel OpenCard LNL-XF1100D"
      ]
    },
    "photo": "assets/readers/xceedid-xf1100.webp",
    "photoSource": "https://store.greenwaveelectronics.com/products/xceedid-xf1100d-b-mullion-mount-proximity-card-reader",
    "photoCredit": "Greenwave Electronics"
  },
  {
    "id": "xceedid-xf1500",
    "maker": "XceedID (Allegion)",
    "family": "xceedid-allegion-xceedid-iso-x",
    "name": "XceedID XF1500",
    "models": "XF1500, XF1500WMT, XF1560WMT; Schlage SXF1500",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "XceedID"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: XceedID prox"
    ],
    "summary": "Legacy XceedID wall-mount reader; Allegion lists the Schlage MT15 as its replacement.",
    "recognize": [
      "Wall-mount XceedID reader, two screws 2.5 to 3.5 in apart"
    ],
    "sources": [
      "https://s3.amazonaws.com/s3-absupply-net/pdf/schlage_readers_catalog.pdf",
      "https://adiglobaldistribution.pr/Product/0L-MT15485"
    ],
    "status": "discontinued"
  },
  {
    "id": "xceedid-xf2100",
    "maker": "XceedID (Allegion)",
    "family": "xceedid-allegion-xceedid-iso-x",
    "name": "XceedID XF2100",
    "models": "XF2100, XF-2100-C (charcoal); Schlage SXF2100",
    "shape": "wall",
    "colors": [
      "gray"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "XceedID"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: XceedID prox, HID Prox, AWID, 13.56 MHz smart (ISO-X)"
    ],
    "summary": "Legacy XceedID single-gang (1-gang US mount) reader with Wiegand output; read range up to about 8 in on the OpenCard version.",
    "recognize": [
      "Single-gang reader branded XceedID or Lenel OpenCard"
    ],
    "sources": [
      "https://sourcesecurity.com/datasheets/lenel-lnl-xf1100d/co-1042-ga/LNL-XF[1].pdf"
    ],
    "oem": {
      "soldAs": [
        "Lenel OpenCard LNL-XF2100D"
      ]
    },
    "photo": "assets/readers/xceedid-xf2100.webp",
    "photoSource": "https://www.alibisecurity.com/card-reader-access-control-black-multi-technology",
    "photoCredit": "Alibi Security"
  },
  {
    "id": "xceedid-xf2110-keypad",
    "maker": "XceedID (Allegion)",
    "family": "xceedid-allegion-xceedid-iso-x",
    "name": "XceedID XF2110 keypad",
    "models": "XF2110, XF-2110-B (black), XF-2110-C (charcoal); Schlage SXF2110P-K",
    "shape": "wall",
    "size": "Lenel LNL-XF2110D listed at 5.85 x 1.72 x 1.14 in (sources conflict)",
    "colors": [
      "black",
      "gray"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "XceedID"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: XceedID prox, HID Prox, AWID, GE/CASI ProxLite, 13.56 MHz smart (ISO-X)"
    ],
    "summary": "Legacy XceedID keypad reader with prox and 13.56 MHz smart support and Wiegand output; Schlage sold it as SXF2110 mid-range keypad reader.",
    "recognize": [
      "Keypad reader branded XceedID, Schlage or Lenel OpenCard"
    ],
    "sources": [
      "https://www.securityinformed.com/lenel-lnl-xf2110d-technical-details.html",
      "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/10217822/allegion-schlage-sxf2110p-k-mid-range-keypad-proximity-card-reader"
    ],
    "oem": {
      "soldAs": [
        "Lenel OpenCard LNL-XF2110D"
      ]
    },
    "photo": "assets/readers/xceedid-xf2110-keypad.webp",
    "photoSource": "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/10217822/allegion-schlage-sxf2110p-k-mid-range-keypad-proximity-card-reader",
    "photoCredit": "SecurityInfoWatch"
  },
  {
    "id": "schlage-sm10",
    "maker": "Schlage (Allegion)",
    "family": "schlage-schlage-smart-readers",
    "name": "Schlage SM10",
    "models": "SM10",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 13.56 MHz smart (types not confirmed)"
    ],
    "url": "https://commercial.schlage.com/en/products/readers/sm10-smart-mini-mullion-readers.html",
    "summary": "13.56 MHz smart mini-mullion reader, formerly branded aptiQ, replacing the XceedID (S)XF1060MF.",
    "recognize": [
      "Mini-mullion, Schlage or aptiQ branded"
    ],
    "sources": [
      "https://commercial.schlage.com/en/products/readers/sm10-smart-mini-mullion-readers.html",
      "https://identisys.com/products/product-details/schlage-sm10-13-56-mhz-smart-mini-mullion-readers"
    ],
    "photo": "assets/readers/schlage-sm10.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/sm10-smart-mini-mullion-readers.html",
    "photoCredit": "Schlage"
  },
  {
    "id": "schlage-mtms15-mtmsk15-with-magnetic-stripe",
    "maker": "Schlage (Allegion)",
    "family": "schlage-schlage-multi-technology",
    "name": "Schlage MTMS15 / MTMSK15 (with magnetic stripe)",
    "models": "MTMS15, MTMSK15 (keypad)",
    "shape": "wall",
    "ledNote": "Not confirmed.",
    "markings": [
      "Schlage"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity, 13.56 MHz smart"
    ],
    "url": "https://commercial.schlage.com/en/products/readers/mtms15-multi-technology-readers-with-magnetic-stripe.html",
    "summary": "Schlage multi-technology wall reader that adds a magnetic stripe swipe slot; MTMSK15 adds a keypad (MTMS15 has none).",
    "recognize": [
      "Swipe slot for mag stripe cards on a Schlage MT15-style reader"
    ],
    "sources": [
      "https://commercial.schlage.com/en/products/readers/mtms15-multi-technology-readers-with-magnetic-stripe.html"
    ],
    "photo": "assets/readers/schlage-mtms15-mtmsk15-with-magnetic-stripe.webp",
    "photoSource": "https://commercial.schlage.com/en/products/readers/mtms15-multi-technology-readers-with-magnetic-stripe.html",
    "photoCredit": "Schlage"
  },
  {
    "id": "isonas-pure-ip-wiegand-reader-wall",
    "maker": "ISONAS",
    "family": "isonas-allegion-pure-ip",
    "name": "ISONAS Pure IP Wiegand reader, wall",
    "models": "R-1-MCT-W, R-1-MCT-WK (keypad)",
    "shape": "wall",
    "colors": [
      "black"
    ],
    "ledNote": "Indicating LEDs",
    "markings": [
      "ISONAS"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity, 13.56 MHz smart"
    ],
    "url": "https://allegion.ca/content/dam/allegion-us-2/web-documents-2/DataSheet/ISONAS_R1_Reader_Data_Sheet_112318.pdf",
    "summary": "A single-gang 125 kHz and 13.56 MHz Wiegand reader for ISONAS Pure IP systems, with an 8-wire pigtail. IP55. WK versions add a keypad.",
    "recognize": [
      "ISONAS brand, black, single-gang size."
    ],
    "sources": [
      "https://allegion.ca/content/dam/allegion-us-2/web-documents-2/DataSheet/ISONAS_R1_Reader_Data_Sheet_112318.pdf"
    ],
    "status": "discontinued",
    "oem": {
      "madeBy": "Wavelynx",
      "note": "The FCC notice in the ISONAS install guide names WaveLynx."
    },
    "photo": "assets/readers/isonas-pure-ip-wiegand-reader-wall.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/IX-R1MCTW",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "isonas-pure-ip-wiegand-reader-mullion",
    "maker": "ISONAS",
    "family": "isonas-allegion-pure-ip",
    "name": "ISONAS Pure IP Wiegand reader, mullion",
    "models": "R-1-MCT-M",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "ISONAS"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      },
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity, 13.56 MHz smart"
    ],
    "summary": "Mullion version of the ISONAS Pure IP multi-card Wiegand reader.",
    "recognize": [
      "ISONAS brand mullion reader"
    ],
    "sources": [
      "https://www.securityinformed.com/amp/isonas-r-1-mct-m-access-control-reader-technical-details.html"
    ],
    "oem": {
      "madeBy": "Wavelynx",
      "note": "The FCC notice in the ISONAS install guide names WaveLynx."
    },
    "photo": "assets/readers/isonas-pure-ip-wiegand-reader-mullion.webp",
    "photoSource": "https://www.adiglobaldistribution.us/Product/IX-R1MCTM",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "awid-mr-1824-medium-range",
    "maker": "AWID",
    "family": "awid-sentinel-prox",
    "name": "AWID MR-1824 medium range",
    "models": "MR-1824, MR-1824MC (metal compensated), MR-1824HiLo, MR-1824HiLoMC",
    "shape": "large",
    "colors": [
      "gray"
    ],
    "ledNote": "LED and beeper self-test",
    "markings": [
      "AWID"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: AWID",
      "OSDP: not supported"
    ],
    "summary": "Medium-range 125 kHz proximity reader, 18 to 24 in with cards, standard 26-bit Wiegand. Metal-compensated and HiLo (car and truck height) versions exist; needs its own DC supply.",
    "recognize": [
      "Gray panel with AWID logo",
      "Mounted on gate posts or parking pedestals"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0537/7916/9453/files/AWID-MR-1824-Gray-AWID-Logo-Medium-Range-Reader-Specifications-Sheet.pdf",
      "https://www.adiglobaldistribution.us/Product/AH-MR1824MC"
    ],
    "photo": "assets/readers/awid-mr-1824-medium-range.webp",
    "photoSource": "https://www.adiglobaldistribution.us/product/AH-MR1824GMP",
    "photoCredit": "ADI Global Distribution"
  },
  {
    "id": "awid-lr-2000",
    "maker": "AWID",
    "family": "awid-awid-long-range-uhf",
    "name": "AWID LR-2000",
    "models": "LR-2000, LR-2000HiLoMA",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "AWID"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF 902-928 MHz AWID tags"
    ],
    "summary": "UHF long-range vehicle (AVI) reader, frequency hopping in 902-928 MHz, up to about 20-25 ft. Successor to the LR-911; replaced by the LR-3000.",
    "recognize": [
      "Large outdoor panel at parking gates, AWID logo"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/0392/1141/files/LR-2000_Product_Sheet.pdf",
      "https://cdn.shopify.com/s/files/1/0392/1141/files/LR-2000_FAQs_v1.3.pdf",
      "https://elitegates.net/products/awid-lr-2000-long-range-avi-proximity-reader"
    ],
    "status": "discontinued",
    "photo": "assets/readers/awid-lr-2000.webp",
    "photoSource": "https://elitegates.net/products/awid-lr-2000-long-range-avi-proximity-reader",
    "photoCredit": "Elite Gates"
  },
  {
    "id": "awid-lr-3000",
    "maker": "AWID",
    "family": "awid-awid-long-range-uhf",
    "name": "AWID LR-3000",
    "models": "LR-3000 (such as LR-3000-0-0 white)",
    "shape": "large",
    "colors": [
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "AWID"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF 902-928 MHz AWID tags and cards"
    ],
    "summary": "Weather-resistant UHF long-range vehicle ID reader, 25 ft read range, 125 hopping channels. Replaces the LR-2000.",
    "recognize": [
      "White panel with AWID logo at a gate"
    ],
    "sources": [
      "https://cdn.shopify.com/s/files/1/1666/9427/files/LR-3000-brochure.pdf",
      "https://allsecurityequipment.com/products/awid-lr-3000-0-0",
      "https://buildings.honeywell.com/us/en/products/by-category/access-control/readers-and-keypads/long-range-readers/awid-reader-range"
    ],
    "photo": "assets/readers/awid-lr-3000.webp",
    "photoSource": "https://allsecurityequipment.com/products/awid-lr-3000-0-0",
    "photoCredit": "All Security Equipment"
  },
  {
    "id": "keri-nxt-3r",
    "maker": "Keri Systems",
    "family": "keri-systems-nxt",
    "name": "Keri NXT-3R",
    "models": "NXT-3R, NXT-3RE",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "Keri"
    ],
    "features": [],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Keri NXT"
    ],
    "url": "https://kerisys.com/products/readers/",
    "summary": "Keri NXT mullion proximity reader, up to 4 in read range, IP67; used through a Reader Interface Module on NXT controllers.",
    "recognize": [
      "Narrow Keri reader on NXT systems"
    ],
    "sources": [
      "https://kerisys.com/products/readers/",
      "https://eu.kerisys.com/Readers"
    ],
    "photo": "assets/readers/keri-nxt-3r.webp",
    "photoSource": "https://kerisys.com/products/readers/",
    "photoCredit": "Keri Systems"
  },
  {
    "id": "keri-nxt-6rk-keypad-reader",
    "maker": "Keri Systems",
    "family": "keri-systems-nxt",
    "name": "Keri NXT-6RK keypad reader",
    "models": "NXT-6RK (NXT-KPK kit with NXT-RM-3)",
    "shape": "wall",
    "ledNote": "Blue backlit keys; beeper and LED standard",
    "markings": [
      "Keri"
    ],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: Keri NXT"
    ],
    "url": "https://kerisys.com/products/nxt-6rk-proximity-reader/",
    "summary": "Keri NXT prox reader with keypad, mounts on a US single-gang box, card plus PIN or keypad only; 8-bit burst or 26-bit Wiegand keypad output.",
    "recognize": [
      "Blue-backlit keypad on a single-gang Keri reader"
    ],
    "sources": [
      "https://kerisys.com/products/nxt-6rk-proximity-reader/",
      "https://help.kerisys.com/portal/en/kb/articles/nxt-6rk-data-sheet",
      "https://es.kerisys.com/wp-content/uploads/2020/11/5-19NXT-6RK-DataSheet-1.pdf"
    ],
    "photo": "assets/readers/keri-nxt-6rk-keypad-reader.webp",
    "photoSource": "https://kerisys.com/products/nxt-6rk-proximity-reader/",
    "photoCredit": "Keri Systems"
  },
  {
    "id": "farpointe-pyramid-p-710",
    "maker": "Farpointe Data",
    "family": "farpointe-data-pyramid",
    "name": "Farpointe Pyramid P-710",
    "models": "P-710, P-710-H, P-710-H-A, P-710-H-A-OSDP",
    "shape": "large",
    "size": "8.5 x 6 x 1 in (216 x 152 x 25.4 mm)",
    "ledNote": "Not confirmed.",
    "markings": [],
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
    "reads": [
      "Cards and tags: Pyramid, HID Prox (-H), AWID (-A)",
      "OSDP: supported"
    ],
    "summary": "A medium-range 125 kHz proximity reader that reads up to about 15 inches. It is epoxy potted and mounts on a single or double gang box.",
    "recognize": [
      "A rectangular panel about 8.5 x 6 inches.",
      "Often labeled RCI or Keyscan."
    ],
    "sources": [
      "https://old.galaxysys.com/data/docs/1406569569_P-710_datasheet.pdf",
      "https://dormakaba-res.cloudinary.com/image/upload/v1745410928/dormakaba-prod/1531332534-p710h.pdf",
      "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/standard-frequency-readers-credentials/rci-125khz-medium-range-long-range-readers--dk_31103"
    ],
    "oem": {
      "soldAs": [
        "Keyscan P-710",
        "RCI P-710-H-A"
      ]
    },
    "photo": "assets/readers/farpointe-pyramid-p-710.webp",
    "photoSource": "https://www.dormakaba.com/us-en/offering/products/electronic-access-data/standard-frequency-readers-credentials/rci-125khz-medium-range-long-range-readers--dk_31103",
    "photoCredit": "dormakaba"
  },
  {
    "id": "farpointe-conekt-pcr-640l",
    "maker": "Farpointe Data",
    "family": "farpointe-data-conekt",
    "name": "Farpointe Conekt PCR-640L",
    "models": "PCR-640L",
    "shape": "wall",
    "ledNote": "Backlit keypad",
    "markings": [],
    "features": [
      "keypad"
    ],
    "compat": [
      {
        "id": "other-prox-reader",
        "label": "General guidance for 125 kHz proximity"
      }
    ],
    "reads": [
      "Cards and tags: 125 kHz proximity",
      "Phones: Conekt (Bluetooth, 2.4 GHz)"
    ],
    "summary": "Conekt-series 125 kHz proximity reader and keypad with mobile-ready Bluetooth; accepts credential and/or PIN.",
    "recognize": [
      "Backlit keypad, Conekt series"
    ],
    "sources": [
      "https://www.adiglobaldistribution.us/Product/ZE-PCR640L"
    ],
    "photo": "assets/readers/farpointe-conekt-pcr-640l.webp",
    "photoSource": "https://www.farpointedata.com/resources/image-library.php",
    "photoCredit": "Farpointe Data"
  },
  {
    "id": "stid-architect-one-mullion",
    "maker": "STid",
    "family": "stid-architect-one",
    "name": "STid Architect One mullion",
    "models": "ARC1-R31-x/PH5, ARC1S-R31-B/BT1 (Blue), ARC1S-W33-B/BT1 (EAL5+), Bosch ARC1W33BPH5B201A",
    "shape": "mullion",
    "ledNote": "Not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: MIFARE Classic, DESFire",
      "Phones: NFC; Bluetooth on ARC1S (STid Mobile ID)",
      "OSDP: supported"
    ],
    "url": "https://dev-security.stid.com/?p=2727",
    "summary": "Very compact STid mullion reader for 13.56 MHz MIFARE / DESFire cards and NFC phones; ARC1S adds Bluetooth. IP65, IK10; TTL Wiegand, RS-485, OSDP or SSCP versions.",
    "recognize": [
      "Narrow STid mullion",
      "Bosch-branded versions in Bosch AMS / BIS systems"
    ],
    "sources": [
      "https://dev-security.stid.com/?p=2727",
      "https://cdn.commerce.boschsecurity.com/public/documents/ARC1_OSDP_Data_sheet_enUS_102575227403.pdf",
      "https://www.ipsecuritydepot.com/arc1s-bt-architect-one-blue-mullion-reader-secure-storage-eal5-secure-read-only-ttl-wiegand-26bits-interface-3m-cable-with-connector/arc1s-r31-b-bt1-3i-1/"
    ],
    "photo": "assets/readers/stid-architect-one-mullion.webp",
    "photoSource": "https://stid-security.com/our-products/readers/architect/",
    "photoCredit": "STid"
  },
  {
    "id": "stid-architect-blue-touchscreen-biometric",
    "maker": "STid",
    "family": "stid-architect-blue",
    "name": "STid Architect Blue touchscreen biometric",
    "models": "ARCS-R31-F/BT1, ARCS-R33-F/BT1, ARCS-W33-F/BT1",
    "shape": "wall",
    "ledNote": "2.8 in color TFT touchscreen",
    "markings": [
      "STid"
    ],
    "features": [
      "touchscreen",
      "fingerprint"
    ],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      }
    ],
    "reads": [
      "Cards and tags: DESFire EV3",
      "Phones: Bluetooth (STid Mobile ID)",
      "Biometric: fingerprint",
      "OSDP: supported"
    ],
    "url": "https://dev-security.stid.com/products/architect-blue-touchscreen-biometrics/",
    "summary": "Architect Blue reader with a 2.8 in color touchscreen keypad and fingerprint sensor, DESFire EV3 and Bluetooth; STid says it is the first OSDP-certified biometric reader.",
    "recognize": [
      "Color touchscreen above a fingerprint sensor, STid logo"
    ],
    "sources": [
      "https://dev-security.stid.com/products/architect-blue-touchscreen-biometrics/",
      "https://smartrdistribution.com/?p=21533",
      "https://www.securityinfowatch.com/access-identity/access-control/reader-units/press-release/21260603/stid-stid-offers-industrys-widest-range-of-osdp-certified-readers"
    ],
    "photo": "assets/readers/stid-architect-blue-touchscreen-biometric.webp",
    "photoSource": "https://stid-security.com/products/architect-blue-touchscreen-biometrics/",
    "photoCredit": "STid"
  },
  {
    "id": "stid-architect-blue-keypad-biometric",
    "maker": "STid",
    "family": "stid-architect-blue",
    "name": "STid Architect Blue keypad biometric",
    "models": "ARCS-E/BT (keypad + fingerprint), ARCS-D/BT (standard + fingerprint)",
    "shape": "wall",
    "ledNote": "Backlit capacitive keypad, 12 keys",
    "markings": [
      "STid"
    ],
    "features": [
      "keypad",
      "fingerprint"
    ],
    "compat": [
      {
        "id": "stid-architect-blue",
        "label": "Architect Blue (13.56 MHz and Bluetooth)"
      }
    ],
    "reads": [
      "Cards and tags: DESFire EV3",
      "Phones: Bluetooth (STid Mobile ID)",
      "Biometric: fingerprint",
      "OSDP: supported"
    ],
    "url": "https://dev-security.stid.com/products/architect-blue-keypad-biometrics/",
    "summary": "Architect Blue reader with capacitive touch keypad and fingerprint sensor (ARCS-E); ARCS-D has the fingerprint sensor without keypad.",
    "recognize": [
      "Capacitive keypad plus fingerprint sensor on an STid Architect housing"
    ],
    "sources": [
      "https://dev-security.stid.com/products/architect-blue-keypad-biometrics/",
      "https://shop.cie-group.com/files/Flyer_Architect_ARCS-E-BT_US.pdf"
    ],
    "photo": "assets/readers/stid-architect-blue-keypad-biometric.webp",
    "photoSource": "https://stid-security.com/products/architect-blue-keypad-biometrics/",
    "photoCredit": "STid"
  },
  {
    "id": "stid-wal-flush-wall-box-reader",
    "maker": "STid",
    "family": "stid-architect",
    "name": "STid WAL (flush wall-box reader)",
    "models": "WAL2-R33-E, WAL2-S33-E, WAL2-W33-E",
    "shape": "square",
    "colors": [
      "black",
      "white"
    ],
    "ledNote": "Not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "compat": [
      {
        "id": "open-smart-reader",
        "label": "General guidance for 13.56 MHz smart cards"
      }
    ],
    "reads": [
      "Cards and tags: DESFire EV2/EV3, NFC",
      "Phones: STid Mobile ID (NFC)",
      "Wallet: Apple Wallet access passes (ECP2)",
      "OSDP: supported"
    ],
    "url": "https://dev-security.stid.com/?p=2747",
    "summary": "Flush-mounted STid reader for European wall boxes, reading DESFire EV2/EV3 cards, STid Mobile ID and Apple Wallet passes. Wiegand, Clock and Data, SSCP or OSDP; 100 mA at 12 VDC.",
    "recognize": [
      "Flush plate in a European switch box, black or white",
      "Mostly Europe"
    ],
    "sources": [
      "https://dev-security.stid.com/?p=2747"
    ],
    "photo": "assets/readers/stid-wal-flush-wall-box-reader.webp",
    "photoSource": "https://stid-security.com/products/architect-wall-switch/",
    "photoCredit": "STid"
  },
  {
    "id": "stid-spectre",
    "maker": "STid",
    "family": "stid-spectre",
    "name": "STid SPECTRE",
    "models": "SPECTRE",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF EPC1 Gen2",
      "Phones: Bluetooth (STid Mobile ID)"
    ],
    "url": "https://dev-security.stid.com/?p=1013",
    "summary": "UHF and Bluetooth automatic vehicle identification reader for gates, up to about 13-14 m. Wiegand interface.",
    "recognize": [
      "Large flat UHF antenna panel at a vehicle gate"
    ],
    "sources": [
      "https://dev-security.stid.com/?p=1013",
      "https://res.cloudinary.com/neuvieme-page/image/upload/stid/cdn/Flyer_Spectre_US_2023.pdf",
      "https://www.securityinfowatch.com:443/perimeter-security/physical-hardening/gates-gate-control-equipment/product/12427430/stid-spectre-automatic-vehicle-identification-reader-from-stid"
    ],
    "photo": "assets/readers/stid-spectre.webp",
    "photoSource": "https://www.securityinfowatch.com/perimeter-security/physical-hardening/gates-gate-control-equipment/product/12427430/stid-spectre-automatic-vehicle-identification-reader-from-stid",
    "photoCredit": "SecurityInfoWatch"
  },
  {
    "id": "stid-spectre-nano",
    "maker": "STid",
    "family": "stid-spectre",
    "name": "STid SPECTRE nano",
    "models": "SPECTRE nano",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "STid"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF EPC1 Gen2",
      "Phones: Bluetooth (STid Mobile ID)"
    ],
    "url": "https://dev-security.stid.com/?p=2791",
    "summary": "A compact UHF and Bluetooth reader for vehicle and driver identification, reading at about 6 meters. IK10, IP65, Wiegand.",
    "recognize": [
      "Smaller than SPECTRE, mounted at parking entries"
    ],
    "sources": [
      "https://dev-security.stid.com/?p=2791",
      "https://res.cloudinary.com/neuvieme-page/image/upload/stid/cdn/Flyer_Spectre_NANO_US_2023.pdf",
      "https://shop.cie-group.com/shop/access-control_1085/access-readers_1119/spectre-nano-long-range-uhf-reader_37221.php",
      "https://www.securityinfowatch.com/access-identity/access-control/reader-units/product/21239240/stid-spectre-nano-reader-from-stid"
    ],
    "photo": "assets/readers/stid-spectre-nano.webp",
    "photoSource": "https://www.castel.fr/en/?p=90772",
    "photoCredit": "Castel"
  },
  {
    "id": "transcore-encompass-4",
    "maker": "TransCore",
    "family": "transcore-encompass-4",
    "name": "TransCore Encompass 4",
    "models": "Encompass 4, Encompass 4-S (compact), Encompass 4 Flex",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "TransCore"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF eGo / eGo Plus / Super eGo, ATA, IAG; ISO 18000-63 (Flex)",
      "OSDP: not supported"
    ],
    "url": "https://transcore.com/wp-content/uploads/2025/06/Encompass-4-Flex-Reader.pdf",
    "summary": "Integrated UHF RFID reader for parking and gated access; reads eGo / eGo Plus windshield stickers at about 12-17 ft and translates tags to Wiegand. Needs at least 16 V at the reader.",
    "recognize": [
      "Box antenna aimed at the windshield lane at a gate",
      "eGo sticker tags on cars"
    ],
    "sources": [
      "https://transcore.com/wp-content/uploads/2025/06/Encompass-4-Flex-Reader.pdf",
      "https://awsys.com/wp-content/uploads/Encompass4Reader.pdf",
      "https://www.transcore.com/wp-content/uploads/2017/01/412109-009-E4-QSG.pdf"
    ],
    "photo": "assets/readers/transcore-encompass-4.webp",
    "photoSource": "https://transcore.com/wp-content/uploads/2025/06/Encompass-4-Flex-Reader.pdf",
    "photoCredit": "TransCore"
  },
  {
    "id": "transcore-ai1200",
    "maker": "TransCore",
    "family": "transcore-ai1200",
    "name": "TransCore AI1200",
    "models": "AI1200, AI1202 / AI1205 (harsh environment)",
    "shape": "large",
    "ledNote": "Not confirmed.",
    "markings": [
      "TransCore"
    ],
    "features": [],
    "reads": [
      "Cards and tags: UHF (TransCore AR2200 / AR2600 RF modules)"
    ],
    "url": "https://transcore.com/wp-content/uploads/2017/01/AI1200-Reader_0.pdf",
    "summary": "Older weatherproof dual-channel TransCore reader with status outputs to drive gates or lights; Wiegand output not confirmed.",
    "recognize": [
      "TransCore reader box with external antennas"
    ],
    "sources": [
      "https://transcore.com/wp-content/uploads/2017/01/AI1200-Reader_0.pdf",
      "https://transcore.com/wp-content/uploads/2017/01/AI1202-1205-Harsh-Environment-Readers.pdf"
    ],
    "photo": "assets/readers/transcore-ai1200.webp",
    "photoSource": "https://transcore.com/ai1200-reader_0",
    "photoCredit": "TransCore"
  }
];
  var api = { version: '0.1.0', readers: readers };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ReaderCatalog = api;
})(typeof window !== 'undefined' ? window : this);
