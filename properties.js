/* ─── Twinforce Properties · Shared Data Layer ─── */
(function (w) {
  'use strict';

  var STORE_KEY = 'twinforce_properties';

  /* ── Seed data ── */
  var SEED = [
    {
      id: 'p1',
      name: 'Contemporary 5-Bed Detached House',
      location: 'Lekki Phase 1, Lagos',
      type: 'House',
      status: 'Active',
      listingType: 'sale',
      price: 150000000,
      beds: 5, baths: 6, sqft: 4200,
      verified: true,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80'
    },
    {
      id: 'p2',
      name: 'Luxury 3-Bed Serviced Apartment',
      location: 'Victoria Island, Lagos',
      type: 'Apartment',
      status: 'Active',
      listingType: 'rent',
      price: 4500000,
      priceLabel: '/yr',
      beds: 3, baths: 3, sqft: 2100,
      verified: true,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80'
    },
    {
      id: 'p3',
      name: 'Spacious 4-Bed Terrace House',
      location: 'Ikate, Lekki',
      type: 'House',
      status: 'Active',
      listingType: 'sale',
      price: 85000000,
      beds: 4, baths: 4, sqft: 3000,
      verified: false,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80'
    },
    {
      id: 'p4',
      name: 'Premium Office Space',
      location: 'Ikoyi, Lagos',
      type: 'Commercial',
      status: 'Active',
      listingType: 'rent',
      price: 120000,
      priceLabel: '/sqm',
      beds: null, baths: null, sqft: 500,
      verified: true,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'
    },
    {
      id: 'p5',
      name: 'Modern 2 Bedroom Apartment',
      location: 'Victoria Island, Lagos',
      type: 'Apartment',
      status: 'Active',
      listingType: 'sale',
      price: 85000000,
      beds: 2, baths: 2, sqft: 1200,
      verified: true,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=120&q=80'
    },
    {
      id: 'p6',
      name: '3 Bedroom Bungalow',
      location: 'Gwarinpa, FCT Abuja',
      type: 'House',
      status: 'Pending',
      listingType: 'sale',
      price: 45000000,
      beds: 3, baths: 2, sqft: 1800,
      verified: false,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=120&q=80'
    },
    {
      id: 'p7',
      name: 'Commercial Plaza',
      location: 'Wuse 2, FCT Abuja',
      type: 'Commercial',
      status: 'Active',
      listingType: 'sale',
      price: 350000000,
      beds: null, baths: null, sqft: 3500,
      verified: true,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&q=80'
    },
    {
      id: 'p8',
      name: '500sqm Residential Land',
      location: 'Abijo GRA, Lagos',
      type: 'Land',
      status: 'Sold',
      listingType: 'sale',
      price: 25000000,
      beds: null, baths: null, sqft: 500,
      verified: false,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=120&q=80'
    }
  ];

  /* ── API ── */
  var Props = {
    _load: function () {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || null; } catch (e) { return null; }
    },
    _save: function (list) {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
    },
    seed: function () {
      if (!this._load()) this._save(SEED);
    },
    getAll: function () {
      return this._load() || SEED;
    },
    get: function (id) {
      return this.getAll().find(function (p) { return p.id === id; }) || null;
    },
    add: function (data) {
      var list = this.getAll();
      data.id = 'p' + Date.now();
      list.unshift(data);
      this._save(list);
      return data;
    },
    update: function (id, data) {
      var list = this.getAll();
      var idx = list.findIndex(function (p) { return p.id === id; });
      if (idx === -1) return null;
      list[idx] = Object.assign({}, list[idx], data, { id: id });
      this._save(list);
      return list[idx];
    },
    remove: function (id) {
      var list = this.getAll().filter(function (p) { return p.id !== id; });
      this._save(list);
    },
    formatPrice: function (p) {
      if (p.price >= 1000000) return '₦' + (p.price / 1000000).toFixed(p.price % 1000000 === 0 ? 0 : 1) + 'M';
      if (p.price >= 1000) return '₦' + (p.price / 1000).toFixed(0) + 'K';
      return '₦' + p.price.toLocaleString();
    }
  };

  Props.seed();
  w.Props = Props;
}(window));
