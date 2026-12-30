// Industry, lifecycle and country taxonomy for the unified map.
(function () {
  'use strict';

  window.INDUSTRIES = {
    space:        { label: 'Space Launch & Satellites', short: 'Space',        color: '#6ea8ff' },
    datacenters:  { label: 'Data Centers',              short: 'Data Centers', color: '#3ec6c6' },
    defense:      { label: 'Defense & Autonomy',        short: 'Defense',      color: '#c4a35a' },
    ev:           { label: 'EV, Energy & Chips',        short: 'EV / Energy',  color: '#e82127' },
    shipbuilding: { label: 'Shipbuilding & Maritime',   short: 'Maritime',     color: '#2e9e5b' },
  };

  window.PHASES = {
    existing:     { label: 'Existing',           color: '#2e9e5b' },
    construction: { label: 'Under Construction', color: '#e8862a' },
    planned:      { label: 'Planned',            color: '#3d7fd6' },
  };

  window.NA_BOUNDS = [[24.4, -128.0], [56.0, -52.0]];

  window.COUNTRIES = {
    us:     { label: 'United States' },
    canada: { label: 'Canada' },
    global: { label: 'Global / overseas' },
  };

  window.INDUSTRY_BY_COMPANY = {
    tesla: 'ev',
    joint: 'ev',
    spacex: 'space',
    rocketlab: 'space',
    nasa: 'space',
    anduril: 'defense',
    saronic: 'shipbuilding',
    other: 'ev',
  };

  window.PHASE_BY_STATUS = {
    operating: 'existing',
    construction: 'construction',
    permitted: 'planned',
    announced: 'planned',
    unverified: 'planned',
    cancelled: 'planned',
  };

  if (window.STATUS && !window.STATUS.cancelled) {
    window.STATUS.cancelled = { label: 'Cancelled', color: '#8a8f98' };
  }
  if (window.CATEGORIES) {
    window.CATEGORIES.datacenter = window.CATEGORIES.datacenter || { label: 'Data Centers' };
    window.CATEGORIES.satellite = window.CATEGORIES.satellite || { label: 'Satellites' };
  }
})();
