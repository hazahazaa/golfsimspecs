// Affiliate programs and their /go/ short links.
// A brand's buttons only render once `active: true` AND its /go/<key> line exists in public/_redirects
// (scripts/seo-check.mjs fails the build if one is missing). Status: docs/affiliate-programs.md.
// In guides, place a button with:  ::buy{brand="skytrak" label="Check price at SkyTrak"}
// While the program is pending the directive renders nothing, so writers can pre-place buttons.
export const AFFILIATES = {
  mileseey: { name: 'Mileseey', active: false },
  skytrak: { name: 'SkyTrak', active: false },
  'shop-indoor-golf': { name: 'Shop Indoor Golf', active: false },
  'carls-place': { name: "Carl's Place", active: false },
  'rain-or-shine': { name: 'Rain or Shine Golf', active: false },
  rapsodo: { name: 'Rapsodo', active: false },
  amazon: { name: 'Amazon', active: false },
};

export const goHref = (key) => `/go/${key}`;
export const isActive = (key) => Boolean(AFFILIATES[key]?.active);
