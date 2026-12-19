/**
 * CHO MARAWI PORTAL - STORAGE MODULE
 * Handles Cookies, LocalStorage, In-Memory Cache, and User Preferences.
 * Specifically manages:
 * - Cookie store & retrieve (Priority: Username & Password when 'Remember Me' is checked)
 * - User preferences: Theme (light/dark), Font Size (sm/md/lg/xl), Sidebar & Dropdown toggle states
 */

export const Storage = {
  /**
   * Cookie Management
   */
  cookies: {
    set(name, value, days = 30, path = '/') {
      let expires = '';
      if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        expires = '; expires=' + date.toUTCString();
      }
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}${expires}; path=${path}; SameSite=Lax${secure}`;
    },

    get(name) {
      const nameEQ = encodeURIComponent(name) + '=';
      const ca = document.cookie.split(';');
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) {
          return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
      }
      return null;
    },

    remove(name, path = '/') {
      this.set(name, '', -1, path);
    }
  },

  /**
   * LocalStorage with JSON parsing & error safety
   */
  local: {
    get(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(key);
        return item !== null ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.warn(`[CHO Storage] Error reading localStorage key "${key}":`, e);
        return defaultValue;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn(`[CHO Storage] Error setting localStorage key "${key}":`, e);
      }
    },

    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        console.warn(`[CHO Storage] Error removing localStorage key "${key}":`, e);
      }
    }
  },

  /**
   * Simple In-Memory Cache with TTL (in seconds)
   */
  cache: {
    _data: new Map(),

    set(key, value, ttlSeconds = 300) {
      const expiry = Date.now() + ttlSeconds * 1000;
      this._data.set(key, { value, expiry });
    },

    get(key, defaultValue = null) {
      const item = this._data.get(key);
      if (!item) return defaultValue;
      if (Date.now() > item.expiry) {
        this._data.delete(key);
        return defaultValue;
      }
      return item.value;
    },

    has(key) {
      return this.get(key) !== null;
    },

    remove(key) {
      this._data.delete(key);
    },

    clear() {
      this._data.clear();
    }
  },

  /**
   * Remember Me Credentials Manager
   * As requested: Stores username and password in client cookies when Remember Me is enabled.
   * Uses base64 obfuscation for cookie transport.
   */
  credentials: {
    COOKIE_USER: 'cho_rem_user',
    COOKIE_PASS: 'cho_rem_token',
    COOKIE_REMEMBER: 'cho_rem_flag',

    save(username, password, remember = true) {
      if (remember) {
        Storage.cookies.set(this.COOKIE_USER, username, 30);
        // Base64 encode password for cookie storage
        try {
          const encoded = btoa(unescape(encodeURIComponent(password)));
          Storage.cookies.set(this.COOKIE_PASS, encoded, 30);
          Storage.cookies.set(this.COOKIE_REMEMBER, '1', 30);
        } catch (e) {
          Storage.cookies.set(this.COOKIE_PASS, btoa(password), 30);
          Storage.cookies.set(this.COOKIE_REMEMBER, '1', 30);
        }
      } else {
        this.clear();
      }
    },

    load() {
      const isRemembered = Storage.cookies.get(this.COOKIE_REMEMBER) === '1';
      if (!isRemembered) return null;

      const username = Storage.cookies.get(this.COOKIE_USER) || '';
      const encodedPass = Storage.cookies.get(this.COOKIE_PASS) || '';
      let password = '';

      if (encodedPass) {
        try {
          password = decodeURIComponent(escape(atob(encodedPass)));
        } catch (e) {
          try {
            password = atob(encodedPass);
          } catch (err) {
            password = '';
          }
        }
      }

      return {
        username,
        password,
        remember: true
      };
    },

    clear() {
      Storage.cookies.remove(this.COOKIE_USER);
      Storage.cookies.remove(this.COOKIE_PASS);
      Storage.cookies.remove(this.COOKIE_REMEMBER);
    }
  },

  /**
   * User UI Preferences (Theme, Font Size, Dropdowns, Sidebar)
   * Stored in cookie 'cho_prefs' so PHP reads it server-side to prevent render flickers.
   */
  preferences: {
    COOKIE_NAME: 'cho_prefs',
    DEFAULTS: {
      theme: 'light',            // Force 'light' mode by default
      fontSize: 'md',            // 'sm' | 'md' | 'lg' | 'xl'
      dropdownsOpen: true,       // Default toggle ON for dropdowns
      sidebarCollapsed: false,   // Default full sidebar
      soundEffects: true         // Sound effects for notifications
    },

    getAll() {
      const raw = Storage.cookies.get(this.COOKIE_NAME);
      if (!raw) return { ...this.DEFAULTS };
      try {
        const parsed = JSON.parse(raw);
        // Guarantee valid theme setting, defaulting to 'light'
        if (!parsed.theme || !['light', 'dark', 'system'].includes(parsed.theme)) {
          parsed.theme = 'light';
        }
        return { ...this.DEFAULTS, ...parsed };
      } catch (e) {
        return { ...this.DEFAULTS };
      }
    },

    get(key) {
      const prefs = this.getAll();
      return prefs[key] ?? this.DEFAULTS[key];
    },

    set(key, value) {
      const prefs = this.getAll();
      prefs[key] = value;
      Storage.cookies.set(this.COOKIE_NAME, JSON.stringify(prefs), 365);
      Storage.local.set(this.COOKIE_NAME, prefs);
      return prefs;
    },

    saveAll(prefsObj) {
      const merged = { ...this.getAll(), ...prefsObj };
      Storage.cookies.set(this.COOKIE_NAME, JSON.stringify(merged), 365);
      Storage.local.set(this.COOKIE_NAME, merged);
      return merged;
    }
  },

  // START - UserPreferenceCookies: Subchild helper for individual and mapped UI preference cookies
  userPreferences: {
    COOKIE_PREFIX: 'cho_pref_',

    /**
     * Gets a specific UI preference from cookies
     * @param {string} key Preference identifier (e.g. 'dropdown_cho-nip-dropdown-menu')
     * @param {*} defaultValue Fallback value if not found
     * @returns {*}
     */
    get(key, defaultValue = null) {
      const val = Storage.cookies.get(this.COOKIE_PREFIX + key);
      if (val === null) return defaultValue;
      if (val === 'true' || val === '1') return true;
      if (val === 'false' || val === '0') return false;
      try {
        return JSON.parse(val);
      } catch (e) {
        return val;
      }
    },

    /**
     * Sets a specific UI preference cookie
     * @param {string} key Preference identifier
     * @param {*} value Boolean, string, or object
     * @param {number} days Expiration in days (default 365 days)
     */
    set(key, value, days = 365) {
      const serialized = typeof value === 'object' ? JSON.stringify(value) : String(value);
      Storage.cookies.set(this.COOKIE_PREFIX + key, serialized, days);
    },

    /**
     * Removes a specific UI preference cookie
     * @param {string} key Preference identifier
     */
    remove(key) {
      Storage.cookies.remove(this.COOKIE_PREFIX + key);
    },

    /**
     * Saves the toggle state of an accordion or dropdown menu
     * @param {string} menuId Element ID of the dropdown menu container
     * @param {boolean} isOpen Whether the dropdown is expanded/open
     */
    saveDropdownState(menuId, isOpen) {
      this.set(`dropdown_${menuId}`, isOpen ? '1' : '0');
    },

    /**
     * Loads the saved toggle state of an accordion or dropdown menu
     * @param {string} menuId Element ID of the dropdown menu container
     * @param {boolean} defaultState Default state if no cookie is found (defaults to false)
     * @returns {boolean}
     */
    getDropdownState(menuId, defaultState = false) {
      const stored = this.get(`dropdown_${menuId}`);
      if (stored === null) return defaultState;
      return stored === true || stored === '1';
    }
  },
  // END - UserPreferenceCookies

  // START - NipWorkbookStorage: Remembers uploaded/imported NIP Excel workbooks in localStorage
  nipWorkbooks: {
    LIST_KEY: 'cho_nip_uploaded_workbooks',
    ACTIVE_KEY: 'cho_nip_active_workbook',

    getUploadedWorkbooks() {
      return Storage.local.get(this.LIST_KEY, []);
    },

    saveUploadedWorkbook(fileMeta) {
      if (!fileMeta || !fileMeta.name) return [];
      const list = this.getUploadedWorkbooks().filter((item) => item.name !== fileMeta.name);
      list.unshift({
        name: fileMeta.name,
        size: fileMeta.size || 0,
        lastModified: fileMeta.lastModified || Date.now(),
        uploadedAt: new Date().toISOString()
      });
      Storage.local.set(this.LIST_KEY, list);
      this.setActiveWorkbook(fileMeta.name);
      return list;
    },

    getActiveWorkbook() {
      return Storage.local.get(this.ACTIVE_KEY, null);
    },

    setActiveWorkbook(filename) {
      Storage.local.set(this.ACTIVE_KEY, filename || null);
    },

    clearWorkbooks() {
      Storage.local.remove(this.LIST_KEY);
      Storage.local.remove(this.ACTIVE_KEY);
    }
  },
  // END - NipWorkbookStorage

  // START - NipDashboardCache: Persists parsed Excel stats & chart data across reloads until logout or new upload
  nipDashboardCache: {
    CACHE_KEY: 'cho_nip_dashboard_cache',

    save(kpiData) {
      if (!kpiData) return;
      Storage.local.set(this.CACHE_KEY, kpiData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipDashboardCache

  // START - NipPopulationCache: Persists parsed MARAWI POP 2024 rows & summary until logout or new upload
  nipPopulationCache: {
    CACHE_KEY: 'cho_nip_population_cache',

    save(popData) {
      if (!popData) return;
      Storage.local.set(this.CACHE_KEY, popData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipPopulationCache

  // START - NipUnderOnePopulationCache: Persists Under 1 (Babies) rows & summary separately from All Ages
  nipUnderOnePopulationCache: {
    CACHE_KEY: 'cho_nip_under1_population_cache',

    save(popData) {
      if (!popData) return;
      Storage.local.set(this.CACHE_KEY, popData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipUnderOnePopulationCache

  // START - NipRegionalPopulationCache: Persists Regional All Ages rows & summary separately from Local
  nipRegionalPopulationCache: {
    CACHE_KEY: 'cho_nip_regional_population_cache',

    save(popData) {
      if (!popData) return;
      Storage.local.set(this.CACHE_KEY, popData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipRegionalPopulationCache

  // START - NipRegionalUnderOneCache: Persists Regional Under 1 (Babies) rows & summary separately
  nipRegionalUnderOneCache: {
    CACHE_KEY: 'cho_nip_regional_under1_cache',

    save(popData) {
      if (!popData) return;
      Storage.local.set(this.CACHE_KEY, popData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipRegionalUnderOneCache

  // START - NipPopulationColumns: Persists hidden column keys for MarawiPopulationTable
  nipPopulationColumns: {
    PREF_KEY: 'cho_nip_pop_hidden_cols',

    save(hiddenKeys) {
      Storage.local.set(this.PREF_KEY, Array.isArray(hiddenKeys) ? hiddenKeys : []);
    },

    get() {
      const val = Storage.local.get(this.PREF_KEY, []);
      return Array.isArray(val) ? val : [];
    },

    clear() {
      Storage.local.remove(this.PREF_KEY);
    }
  },
  // END - NipPopulationColumns

  // START - NipQuarterlyCache: Persists Q1-Q4 monthly raw Male/Female tallies & barangay roster
  nipQuarterlyCache: {
    CACHE_KEY: 'cho_nip_quarterly_cache',

    save(qData) {
      if (!qData) return;
      Storage.local.set(this.CACHE_KEY, qData);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - NipQuarterlyCache

  // START - ActivityLogs: Persists CHO Marawi Portal user activity logs & role preview state
  activityLogs: {
    CACHE_KEY: 'cho_activity_logger_entries',
    ROLE_KEY: 'cho_activity_logger_role_mode',

    save(logs) {
      if (!Array.isArray(logs)) return;
      Storage.local.set(this.CACHE_KEY, logs);
    },

    get() {
      return Storage.local.get(this.CACHE_KEY, null);
    },

    setRoleMode(role) {
      Storage.local.set(this.ROLE_KEY, role || 'superadmin');
    },

    getRoleMode() {
      return Storage.local.get(this.ROLE_KEY, 'superadmin');
    },

    clear() {
      Storage.local.remove(this.CACHE_KEY);
    }
  },
  // END - ActivityLogs

  // START - NipResyncState: Tracks whether an Excel edit/add is pending user Resync & Refresh
  nipResyncState: {
    STATE_KEY: 'cho_nip_pending_resync',

    setPending(sourceFile) {
      Storage.local.set(this.STATE_KEY, {
        pending: true,
        source_file: sourceFile || 'MARAWI NIP DATA - UPGRADED.xlsx',
        updatedAt: new Date().toISOString()
      });
    },

    getPending() {
      const state = Storage.local.get(this.STATE_KEY, null);
      return state && state.pending ? state : null;
    },

    clear() {
      Storage.local.remove(this.STATE_KEY);
    }
  },
  // END - NipResyncState

  // START - OfflineSyncDB: IndexedDB subchild layer with pending_sync queue & local TCL records store (zero PWA required)
  offlineSync: {
    DB_NAME: 'cho_marawi_offline_db',
    DB_VERSION: 2,
    STORE_PENDING: 'pending_sync',
    STORE_TCL: 'tcl_records',
    STORE_QUARTERLY: 'quarterly_session_tallies',
    _dbPromise: null,

    // START - openDb: Opens or upgrades the IndexedDB database once and caches the connection
    openDb() {
      if (this._dbPromise) return this._dbPromise;
      if (typeof indexedDB === 'undefined') {
        return Promise.reject(new Error('IndexedDB is not supported in this browser.'));
      }

      this._dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(this.DB_NAME, this.DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.STORE_PENDING)) {
            db.createObjectStore(this.STORE_PENDING, { keyPath: 'id', autoIncrement: true });
          }
          if (!db.objectStoreNames.contains(this.STORE_TCL)) {
            db.createObjectStore(this.STORE_TCL, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(this.STORE_QUARTERLY)) {
            db.createObjectStore(this.STORE_QUARTERLY, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => {
          this._dbPromise = null;
          reject(req.error);
        };
      });

      return this._dbPromise;
    },
    // END - openDb

    // START - runStore: Shared transaction helper for object stores
    async runStore(storeName, mode, callback) {
      const db = await this.openDb();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = callback(store);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    },
    // END - runStore

    // START - enqueue: Adds an offline mutation into pending_sync
    async enqueue(item) {
      return this.runStore(this.STORE_PENDING, 'readwrite', (store) =>
        store.add({
          endpoint: item.endpoint,
          method: item.method || 'POST',
          payload: item.payload || {},
          label: item.label || 'Record',
          createdAt: new Date().toISOString()
        })
      );
    },
    // END - enqueue

    // START - getPending: Returns all queued offline mutations
    async getPending() {
      return this.runStore(this.STORE_PENDING, 'readonly', (store) => store.getAll());
    },
    // END - getPending

    // START - removePending: Deletes a synced mutation by its auto-increment id
    async removePending(id) {
      return this.runStore(this.STORE_PENDING, 'readwrite', (store) => store.delete(id));
    },
    // END - removePending

    // START - countPending: Returns total queued items in pending_sync
    async countPending() {
      return this.runStore(this.STORE_PENDING, 'readonly', (store) => store.count());
    },
    // END - countPending

    // START - saveTclRecord: Persists a NIP2 Target Client List record locally in IndexedDB
    async saveTclRecord(record) {
      if (!record || !record.id) return null;
      return this.runStore(this.STORE_TCL, 'readwrite', (store) => store.put(record));
    },
    // END - saveTclRecord

    // START - getAllTclRecords: Loads all locally saved NIP2 Target Client List records
    async getAllTclRecords() {
      return this.runStore(this.STORE_TCL, 'readonly', (store) => store.getAll());
    },
    // END - getAllTclRecords

    // START - deleteTclRecord: Removes a NIP2 Target Client List record from IndexedDB
    async deleteTclRecord(id) {
      return this.runStore(this.STORE_TCL, 'readwrite', (store) => store.delete(Number(id)));
    },
    // END - deleteTclRecord

    // START - saveQuarterlySession: Persists user-encoded quarterly test tallies in IndexedDB for current session
    async saveQuarterlySession(talliesByYear = {}) {
      return this.runStore(this.STORE_QUARTERLY, 'readwrite', (store) =>
        store.put({ id: 'active_session', talliesByYear, updatedAt: new Date().toISOString() })
      );
    },
    // END - saveQuarterlySession

    // START - getQuarterlySession: Loads user-encoded quarterly test tallies from IndexedDB
    async getQuarterlySession() {
      const rec = await this.runStore(this.STORE_QUARTERLY, 'readonly', (store) => store.get('active_session'));
      return rec?.talliesByYear || null;
    },
    // END - getQuarterlySession

    // START - clearSessionData: Wipes temporary IndexedDB quarterly test tallies & tally drafts on logout (keeps static mock data intact)
    async clearSessionData() {
      try {
        await this.runStore(this.STORE_QUARTERLY, 'readwrite', (store) => store.clear());
      } catch {}
      try {
        Storage.nipQuarterlyCache?.clear?.();
        Storage.nipTallyDraftCache?.clear?.();
      } catch {}
    }
    // END - clearSessionData
  },
  // END - OfflineSyncDB

  // START - nipTallyDraftCache: Temporary 3-minute sessionStorage draft cache for #nip-tally-antigens-list
  nipTallyDraftCache: {
    KEY: 'cho_nip_tally_draft',
    TTL_MS: 3 * 60 * 1000,

    // START - save: Saves current in-progress tally form inputs with timestamp
    save(draft) {
      if (!draft || typeof sessionStorage === 'undefined') return;
      try {
        sessionStorage.setItem(this.KEY, JSON.stringify({ ...draft, savedAt: Date.now() }));
      } catch {}
    },
    // END - save

    // START - get: Returns saved draft if still within 3-minute TTL, else clears and returns null
    get() {
      if (typeof sessionStorage === 'undefined') return null;
      try {
        const raw = sessionStorage.getItem(this.KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed?.savedAt || (Date.now() - Number(parsed.savedAt)) > this.TTL_MS) {
          this.clear();
          return null;
        }
        return parsed;
      } catch {
        this.clear();
        return null;
      }
    },
    // END - get

    // START - clear: Immediately wipes the temporary tally draft
    clear() {
      try {
        sessionStorage.removeItem(this.KEY);
      } catch {}
    }
    // END - clear
  },
  // END - nipTallyDraftCache

  // START - nipChartPreferences: Persists NIP chart layout (Enlarge vs 2x1 Grid, SEE MORE vs SEE LESS) in a 7-day inactivity cookie
  nipChartPreferences: {
    COOKIE_NAME: 'cho_nip_chart_prefs',
    TTL_DAYS: 7,
    INACTIVITY_MS: 7 * 24 * 60 * 60 * 1000,
    DEFAULTS: {
      expanded: true,
      seeMoreVisible: true
    },

    get() {
      const raw = Storage.cookies.get(this.COOKIE_NAME);
      if (!raw) return { ...this.DEFAULTS };

      try {
        const parsed = JSON.parse(raw);
        const lastActiveAt = Number(parsed?.lastActiveAt || 0);
        const isExpiredByInactivity = lastActiveAt > 0 && (Date.now() - lastActiveAt) > this.INACTIVITY_MS;

        if (isExpiredByInactivity) {
          this.clear();
          return { ...this.DEFAULTS };
        }

        const prefs = {
          expanded: typeof parsed?.expanded === 'boolean' ? parsed.expanded : this.DEFAULTS.expanded,
          seeMoreVisible: typeof parsed?.seeMoreVisible === 'boolean' ? parsed.seeMoreVisible : this.DEFAULTS.seeMoreVisible
        };

        // Slide the 7-day inactivity window forward on active read
        Storage.cookies.set(
          this.COOKIE_NAME,
          JSON.stringify({ ...prefs, lastActiveAt: Date.now() }),
          this.TTL_DAYS
        );

        return prefs;
      } catch (e) {
        this.clear();
        return { ...this.DEFAULTS };
      }
    },

    set(partial = {}) {
      const current = this.get();
      const next = {
        expanded: typeof partial.expanded === 'boolean' ? partial.expanded : current.expanded,
        seeMoreVisible: typeof partial.seeMoreVisible === 'boolean' ? partial.seeMoreVisible : current.seeMoreVisible
      };
      Storage.cookies.set(
        this.COOKIE_NAME,
        JSON.stringify({ ...next, lastActiveAt: Date.now() }),
        this.TTL_DAYS
      );
      return next;
    },

    clear() {
      Storage.cookies.remove(this.COOKIE_NAME);
    }
  }
  // END - nipChartPreferences
};
