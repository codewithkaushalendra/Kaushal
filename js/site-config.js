/**
 * Central Site, Compliance & Google AdSense Configuration
 * ---------------------------------------------------------
 * Update these values before deploying to your custom domain.
 * Never commit real secret keys here (AdSense Publisher ID is public).
 */
window.SITE_CONFIG = {
  siteNameHi: "सीएम कमल योजना पोर्टल",
  siteNameEn: "CM Kamal Yojana Portal",
  // Replace with your live domain (without trailing slash) after deployment
  siteUrl: "https://cmkamalyojana.example.in",

  // Indian Web Compliance (IT Rules 2021 & DPDP Act 2023)
  publisherName: "Kaushalendra Singh & Editorial Team",
  contactEmail: "contact@cmkamalyojana.example.in",
  grievanceOfficerName: "Grievance Officer (CM Kamal Info Portal)",
  grievanceEmail: "grievance@cmkamalyojana.example.in",
  grievanceAddress: "Lucknow, Uttar Pradesh, India",
  jurisdiction: "Lucknow, Uttar Pradesh, India",

  // Google AdSense Configuration
  adsense: {
    // Set enabled: true and enter your real ca-pub-... ID once approved/configured
    enabled: false,
    publisherId: "ca-pub-XXXXXXXXXXXXXXXX",
    // Recommended 4 policy-compliant placements (instead of 20)
    slots: {
      "top": "1111111111",
      "below-hero": "2222222222",
      "mid-content": "3333333333",
      "above-footer": "4444444444"
    },
    // Set true to hide the local demo Ad Manager UI from normal visitors
    // Visitors can still open it anytime by appending ?admanager=1 to the URL
    hideDemoAdManagerInProd: true,
    // Limit simultaneous visible demo/house ads in production for Better Ads Standards
    maxHouseAdsOnPage: 4
  }
};
