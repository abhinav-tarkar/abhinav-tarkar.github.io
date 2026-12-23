/* Published GST rules used by the engine. Each entry keeps its source so a reviewer can check it. */
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(); else root.GSTRules = make(); })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const STATES = { "01": "Jammu and Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh", "05": "Uttarakhand", "06": "Haryana", "07": "Delhi", "08": "Rajasthan", "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim", "12": "Arunachal Pradesh", "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura", "17": "Meghalaya", "18": "Assam", "19": "West Bengal", "20": "Jharkhand", "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh", "24": "Gujarat", "25": "Daman and Diu (old)", "26": "Dadra and Nagar Haveli and Daman and Diu", "27": "Maharashtra", "28": "Andhra Pradesh (old)", "29": "Karnataka", "30": "Goa", "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu", "34": "Puducherry", "35": "Andaman and Nicobar Islands", "36": "Telangana", "37": "Andhra Pradesh", "38": "Ladakh", "97": "Other Territory", "99": "Centre Jurisdiction" };
  return {
    checkedOn: "2026-12-23",
    STATES,
    claimCutoff: { month: 11, day: 30 },   // Section 16(4): 30 November after the financial year ends
    paymentDays: 180,                      // Section 16(2), second proviso, and Rule 37
    returnDueDay: 20,                      // GSTR-3B for monthly filers
    ITC_REASON: { P: "Place of supply is the supplier's state, but your registration is in another state", C: "Supplier filed after the cut-off for claiming this credit" },
    SOURCES: [
      { rule: "GSTR-2B file fields", detail: "docdata, b2b, cdnr, itcavl, igst, cgst, sgst", url: "https://docs.enriched-api.vayana.com/routes/basic/gstn/apis/returns/Gstr-Download-Lite-Api/gstr-2b/" },
      { rule: "GSTIN state codes", detail: "First two digits of a GSTIN", url: "https://cleartax.in/s/gst-state-code-jurisdiction" },
      { rule: "GSTIN check digit", detail: "Luhn mod 36 over the first 14 characters", url: "https://sources.debian.org/src/python-stdnum/2.2-1/stdnum/in_/gstin.py" },
      { rule: "Last date to claim credit", detail: "Section 16(4): 30 November after the financial year, or the annual return if earlier", url: "https://www.pvtltd.co/insights/itc-time-limit-section-16-4" },
      { rule: "180-day payment rule", detail: "Section 16(2) and Rule 37", url: "https://taxguru.in/goods-and-service-tax/180-day-payment-condition-gst.html" },
      { rule: "IMS and deemed acceptance", detail: "GSTN advisory: no action is treated as accepted", url: "https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf" }
    ]
  };
});
