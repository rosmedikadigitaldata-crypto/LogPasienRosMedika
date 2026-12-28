/**
 * =============================================================================
 * ROS LOG PASIEN - STATIC CONFIGURATION (config.js)
 * =============================================================================
 * Konfigurasi statis terpusat untuk deployment ke repositori GitHub /
 * GitHub Pages tanpa mengubah file frontend `index (8).html`.
 *
 * Mode aktif: FULL READ-WRITE & TWO-WAY SYNC dengan folder Google Drive sumber
 * `1S-thSZTk6Pk8DEMNgXERA01nG1kH7_vo` — mendukung tarik data eksisting,
 * tambah data pasien baru, edit data, hapus data, serta aktivasi/pengalihan/
 * penonaktifan event secara penuh.
 *
 * Kompatibilitas:
 *   - Browser (Global): window.ROS_CONFIG
 *   - Node.js / Build Tooling: module.exports = ROS_CONFIG
 *
 * Catatan Keamanan Repositori Publik:
 *   Password supervisor di bawah mencerminkan nilai yang saat ini ada pada
 *   frontend `index (8).html`. Jika repositori GitHub bersifat publik, disarankan
 *   melakukan rotasi password secara berkala di lingkungan produksi.
 * =============================================================================
 */

(function (root, factory) {
  'use strict';
  const config = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  }
  if (root && typeof root === 'object') {
    root.ROS_CONFIG = config;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function () {
  'use strict';

  /**
   * Membekukan objek dan seluruh array/properti bersarangnya secara rekursif
   * agar tidak dapat dimodifikasi secara tidak sengaja saat aplikasi berjalan.
   */
  function deepFreeze(target) {
    if (!target || typeof target !== 'object' || Object.isFrozen(target)) {
      return target;
    }
    Object.freeze(target);
    Object.keys(target).forEach(function (key) {
      deepFreeze(target[key]);
    });
    return target;
  }

  const RAW_CONFIG = {
    // -------------------------------------------------------------------------
    // 1. Metadata Aplikasi & Mode Deployment Statis (GitHub Repo / Pages)
    // -------------------------------------------------------------------------
    APP_META: {
      NAME: 'Log Pasien - ROS',
      VERSION: '3.1.0',
      LOCALE: 'id-ID',
      TIMEZONE: 'Asia/Jakarta',
      DEPLOYMENT_MODE: 'STATIC_GITHUB_PAGES',
      FRONTEND_ENTRY: 'https://rosmedikadigitaldata-crypto.github.io/LogPasienRosMedika/?',
      READ_ONLY_MODE: false,
      DATA_SYNC_POLICY: 'FULL_READ_WRITE_SYNC',
      SOURCE_FILES_READ_ONLY: false,
      ALLOW_ADD_RECORDS: true,
      ALLOW_EDIT_RECORDS: true,
      ALLOW_DELETE_RECORDS: true,
      ALLOW_ACTIVATE_EVENTS: true,
      SERVICE_WORKER_URL: './sw.js'
    },

    // -------------------------------------------------------------------------
    // 2. Endpoint Backend Google Apps Script & Sumber Folder Drive
    // -------------------------------------------------------------------------
    ENDPOINTS: {
      GAS_WEBAPP_URL: 'https://script.google.com/macros/s/AKfycbwyOx7xDUxuYjD-_J8iwtsSEncQyQ-g2JRytAEuTmn_xNI7RqDQ44U2Zm9syS4fZQel7g/exec',
      SOURCE_DRIVE_FOLDER_ID: '1S-thSZTk6Pk8DEMNgXERA01nG1kH7_vo',
      SOURCE_DRIVE_FOLDER_URL: 'https://drive.google.com/drive/folders/1S-thSZTk6Pk8DEMNgXERA01nG1kH7_vo?usp=drive_link',
      READ_ONLY_MODE: false,
      SOURCE_FILES_READ_ONLY: false,
      WRITE_BACK_TO_SOURCE_DRIVE: true,
      ALLOW_ADD_RECORDS: true,
      ALLOW_EDIT_RECORDS: true,
      ALLOW_DELETE_RECORDS: true,
      ALLOW_ACTIVATE_EVENTS: true,
      DATA_SYNC_POLICY: 'FULL_READ_WRITE_SYNC',
      GET_ACTIONS: ['get_state', 'list_files', 'ping', 'health', 'get_reference_data', 'get_pharmacy_logs'],
      POST_ACTIONS: [
        'staff_login',
        'staff_logout',
        'kick_staff',
        'end_input_data_all',
        'activate_event',
        'switch_posko_phase',
        'deactivate_event',
        'add_custom_icd',
        'delete_custom_icd',
        'add_patient_record',
        'update_patient_record',
        'batch_add_patient_records',
        'delete_patient_record',
        'heartbeat',
        'sync_all_to_drive'
      ]
    },

    PHARMACY_BRIDGE: {
      LOCAL_STORAGE_KEY: 'rosmedika_pharmacy_bridge_v1',
      MAX_BRIDGE_RECORDS: 500
    },

    // -------------------------------------------------------------------------
    // 3. Kunci Penyimpanan Lokal (LocalStorage / SessionStorage)
    // -------------------------------------------------------------------------
    STORAGE_KEYS: {
      RECORDS: 'ros_log_pasien_records_v3',
      ACTIVATED_EVENTS: 'ros_log_pasien_activated_events_v3',
      ACTIVE_SESSIONS: 'ros_log_pasien_active_sessions_v3',
      CUSTOM_ICD: 'ros_log_pasien_custom_icd_v1',
      SAVED_LOGIN_PROFILE: 'ros_log_pasien_saved_login_v3',
      CURRENT_AUTH: 'ros_log_pasien_auth_session_v3',
      DEVICE_ID: 'ros_log_pasien_device_id_v3',
      BATCH_LOCK_PREFIX: 'ros_batch_lock_until_',
      OFFLINE_QUEUE_KEY: 'ros_offline_post_queue_v1',
      ROLLBACK_BACKUP_KEY: 'ros_fifo_rollback_backup_v1'
    },

    // -------------------------------------------------------------------------
    // 4. Batasan Operasional, Sinkronisasi & Antrean Offline FIFO
    // -------------------------------------------------------------------------
    LIMITS: {
      BATCH_COOLDOWN_MS: 30 * 60 * 1000, // 30 menit
      RECORDS_PER_PAGE: 5,
      MAX_PHOTOCARD_PHOTOS: 5,
      MAX_PHOTOCARD_TOTAL_BYTES: 10 * 1024 * 1024, // 10 MB
      PHOTOCARD_COMPRESS_MAX_WIDTH: 1080,
      PHOTOCARD_COMPRESS_QUALITY: 0.72,
      SYNC_INTERVAL_MS: 30000, // 30 detik
      REQUEST_TIMEOUT_MS: 12000,
      GAS_GET_TIMEOUT_MS: 15000,
      GAS_POST_TIMEOUT_MS: 20000,
      MAX_OFFLINE_QUEUE_SIZE: 500,
      FIFO_FLUSH_BATCH_SIZE: 5,
      FIFO_FLUSH_ITEM_DELAY_MS: 180
    },

    // -------------------------------------------------------------------------
    // 5. Struktur Akun (ROS00 Supervisor & ROS01-ROS40 Petugas)
    // -------------------------------------------------------------------------
    AUTH: {
      SUPERVISOR_USERNAME: 'ROS00',
      SUPERVISOR_PASSWORDS: ['majubersama08','ADMINROS'],
      STAFF_USERNAMES: Array.from({ length: 40 }, function (_, i) {
        return 'ROS' + String(i + 1).padStart(2, '0');
      }),
      STAFF_PASSWORD_HINT: 'Sesuai kode user (mis. ROS01), ROSXX@2026, atau 123456'
    },

    // -------------------------------------------------------------------------
    // 6. Data Skema Google Sheets (Sinkron dengan Code.gs)
    // -------------------------------------------------------------------------
    DATABASE_SHEETS: {
      RECORDS: 'PatientRecords',
      EVENTS: 'ActivatedEvents',
      SESSIONS: 'StaffSessions',
      CUSTOM_ICD: 'CustomICD',
      MEDICATION_LOGS: 'MedicationLogs',
      AUDIT_LOGS: 'AuditLogs',
      REF_ICD10: 'Ref_ICD10',
      REF_DRUGS: 'Ref_Drugs',
      REF_TREATMENTS: 'Ref_Treatments',
      REF_VENUES_BOXES: 'Ref_Venues_Boxes'
    },

    // -------------------------------------------------------------------------
    // 7. Data Master Statis (Salinan Persis dari Frontend)
    // -------------------------------------------------------------------------
    PRESET_VENUES: [
      'BCIS',
      'GBK Main Stadium',
      'ICE BSD',
      'Indonesia Arena',
      'Istora Senayan',
      'JIExpo Kemayoran',
      'JIS',
      'Madya Stadium Senayan',
      'Tennis Indoor Senayan'
    ],

    BOX_OBAT_LIST: Array.from({ length: 35 }, function (_, i) {
      return 'BOX ' + String(i + 1).padStart(2, '0');
    }),

    BOX_ADDONS: [
      'Trolley emergency',
      'Box Fisio',
      'Box Injeksi',
      'Box GV',
      'Box Inhalasi'
    ],

    TICKET_CATEGORIES: [
      'Festival',
      'VIP',
      'VVIP',
      'CAT 1',
      'CAT 2',
      'Tribune',
      'Crew / Panitia'
    ],

    ROSMEDIKA_DRUGS: [
      { name: 'Paracetamol 500mg', unit: 'Tablet' },
      { name: 'Ibuprofen 400mg', unit: 'Tablet' },
      { name: 'Asam Mefenamat 500mg', unit: 'Tablet' },
      { name: 'Ketorolac 10mg', unit: 'Tablet' },
      { name: 'Antasida Doen', unit: 'Tablet' },
      { name: 'Omeprazole 20mg', unit: 'Kapsul' },
      { name: 'Lansoprazole 30mg', unit: 'Kapsul' },
      { name: 'Ondansetron 4mg', unit: 'Tablet' },
      { name: 'Domperidone 10mg', unit: 'Tablet' },
      { name: 'Loperamide 2mg', unit: 'Tablet' },
      { name: 'Oralit 200ml', unit: 'Sachet' },
      { name: 'CTM 4mg', unit: 'Tablet' },
      { name: 'Cetirizine 10mg', unit: 'Tablet' },
      { name: 'Dexamethasone 0.5mg', unit: 'Tablet' },
      { name: 'Salbutamol Inhaler', unit: 'Puff' },
      { name: 'Amlodipine 5mg', unit: 'Tablet' },
      { name: 'Amlodipine 10mg', unit: 'Tablet' },
      { name: 'Captopril 25mg', unit: 'Tablet' },
      { name: 'Betahistine 6mg', unit: 'Tablet' },
      { name: 'Dimenhydrinate 50mg', unit: 'Tablet' },
      { name: 'Ambroxol 30mg', unit: 'Tablet' },
      { name: 'OBH Combi', unit: 'Sachet' },
      { name: 'Tolak Angin', unit: 'Sachet' },
      { name: 'Minyak Kayu Putih', unit: 'Botol' },
      { name: 'Povidone Iodine 10%', unit: 'mL' },
      { name: 'NaCl 0.9% 500ml', unit: 'Botol' },
      { name: 'Kasa Steril', unit: 'Pcs' },
      { name: 'Plester / Hansaplast', unit: 'Pcs' },
      { name: 'Ethyl Chloride Spray', unit: 'Spray' },
      { name: 'Counterpain / Analgesik Balm', unit: 'Oles' },
      { name: 'Vitamin C 500mg', unit: 'Tablet' },
      { name: 'Neurobion', unit: 'Tablet' },
      { name: 'Glukosa Oral / Teh Manis', unit: 'Gelas' },
      { name: 'Oksigenasi Nasal Kanul', unit: 'Lpm' },
      { name: 'Epinephrine 1mg/mL (Inj)', unit: 'Ampul' },
      { name: 'D40% (Dextrose)', unit: 'Flacon' },
      { name: 'Ringer Laktat (RL) 500ml', unit: 'Kolf' }
    ],

    BASE_ICD10_DISEASES: [
      { code: 'R51', label: 'Headache (Sakit Kepala)', keywords: 'sakit kepala pusing nyeri kepala headache cephalgia' },
      { code: 'G43.9', label: 'Migraine, unspecified', keywords: 'migrain sakit kepala sebelah' },
      { code: 'R42', label: 'Dizziness and giddiness (Pusing Berputar / Kliyengan)', keywords: 'pusing kliyengan sempoyongan dizziness vertigo' },
      { code: 'H81.1', label: 'Benign paroxysmal vertigo', keywords: 'vertigo berputar' },
      { code: 'R55', label: 'Syncope and collapse (Pingsan)', keywords: 'pingsan kolaps jatuh syncope fainting' },
      { code: 'R53', label: 'Malaise and fatigue (Kelelahan / Lemas)', keywords: 'lemas kelelahan capek fatigue malaise' },
      { code: 'E86.0', label: 'Dehydration (Dehidrasi)', keywords: 'dehidrasi kurang cairan haus' },
      { code: 'E16.2', label: 'Hypoglycaemia, unspecified (Gula Darah Rendah)', keywords: 'hipoglikemia belum makan gula rendah' },
      { code: 'K21.9', label: 'GERD without esophagitis (Acid Reflux)', keywords: 'gerd asam lambung reflux maag ulu hati' },
      { code: 'K30', label: 'Functional dyspepsia (Maag / Dispepsia)', keywords: 'maag dispepsia kembung perih lambung' },
      { code: 'K29.7', label: 'Gastritis, unspecified', keywords: 'gastritis radang lambung' },
      { code: 'R11.2', label: 'Nausea with vomiting (Mual & Muntah)', keywords: 'mual muntah nausea vomiting' },
      { code: 'R11.0', label: 'Nausea (Mual)', keywords: 'mual enek' },
      { code: 'R10.4', label: 'Other and unspecified abdominal pain (Nyeri Perut)', keywords: 'nyeri perut sakit perut kram perut' },
      { code: 'A09', label: 'Infectious gastroenteritis and colitis (Diare)', keywords: 'diare mencret bab cair' },
      { code: 'R06.0', label: 'Dyspnoea (Sesak Napas)', keywords: 'sesak napas napas pendek dyspnoea' },
      { code: 'R06.4', label: 'Hyperventilation (Hiperventilasi)', keywords: 'hiperventilasi panik napas cepat' },
      { code: 'J45.9', label: 'Asthma, unspecified (Asma)', keywords: 'asma mengi bengek wheezing' },
      { code: 'J06.9', label: 'Acute upper respiratory infection (ISPA Akut)', keywords: 'ispa batuk pilek radang tenggorokan' },
      { code: 'R07.9', label: 'Chest pain, unspecified (Nyeri Dada)', keywords: 'nyeri dada sesak dada' },
      { code: 'R00.2', label: 'Palpitations (Berdebar)', keywords: 'jantung berdebar palpitasi' },
      { code: 'I10', label: 'Essential (primary) hypertension (Hipertensi)', keywords: 'hipertensi darah tinggi tensi tinggi' },
      { code: 'I95.9', label: 'Hypotension, unspecified (Hipotensi)', keywords: 'hipotensi darah rendah tensi rendah' },
      { code: 'R50.9', label: 'Fever, unspecified (Demam)', keywords: 'demam panas meriang febris' },
      { code: 'F41.9', label: 'Anxiety disorder, unspecified (Cemas / Panic Attack)', keywords: 'cemas panik anxiety gelisah' },
      { code: 'M79.1', label: 'Myalgia (Nyeri Otot)', keywords: 'nyeri otot pegal kram myalgia' },
      { code: 'M62.8', label: 'Muscle spasm / cramp (Kram Otot)', keywords: 'kram otot kejang otot' },
      { code: 'S93.4', label: 'Sprain of ankle (Keseleo Pergelangan Kaki)', keywords: 'keseleo engkel ankle sprain terkilir' },
      { code: 'S63.5', label: 'Sprain of wrist (Keseleo Pergelangan Tangan)', keywords: 'keseleo tangan pergelangan tangan' },
      { code: 'T14.0', label: 'Superficial injury (Luka Lecet / Memar)', keywords: 'luka lecet baret memar abrasi' },
      { code: 'T14.1', label: 'Open wound (Luka Terbuka / Robek)', keywords: 'luka robek terbuka berdarah' },
      { code: 'T30.0', label: 'Burn of unspecified body region (Luka Bakar)', keywords: 'luka bakar melepuh' },
      { code: 'T78.4', label: 'Allergy, unspecified (Alergi / Gatal)', keywords: 'alergi gatal biduran urtikaria ruam' },
      { code: 'T67.5', label: 'Heat exhaustion (Kelelahan Panas)', keywords: 'kepanasan heat exhaustion pingsan panas' },
      { code: 'N94.6', label: 'Dysmenorrhoea, unspecified (Nyeri Haid)', keywords: 'nyeri haid mens datang bulan' },
      { code: 'R04.0', label: 'Epistaxis (Mimisan)', keywords: 'mimisan berdarah hidung' },
      { code: 'K08.8', label: 'Toothache / dental pain (Sakit Gigi)', keywords: 'sakit gigi' },
      { code: 'H10.9', label: 'Conjunctivitis / iritasi mata', keywords: 'mata merah perih kelilipan iritasi' },
      { code: 'R56.9', label: 'Unspecified convulsions (Kejang)', keywords: 'kejang epilepsi ayan' },
      { code: 'T14.9', label: 'Injury, unspecified (Trauma / Cedera)', keywords: 'cedera jatuh terbentur trauma' }
    ],

    TREATMENT_STANDARDS: [
      'Observasi & Istirahat di Posko Medis',
      'Antasida Doen 1-2 tab kunyah',
      'Ondan 4mg + OMZ 20mg 1 tab',
      'Paracetamol 500mg 1 tab',
      'Ibuprofen 400mg 1 tab',
      'Oralit / Cairan Elektrolit + Air Mineral',
      'Teh Manis Hangat / Glukosa Oral',
      'Oksigenasi Nasal Kanul 2-4 Lpm',
      'Oksigenasi NRM 10-15 Lpm',
      'Wound Care NaCl 0.9% + Povidone Iodine',
      'Kompres Dingin / Ice Pack + Ethyl Chloride',
      'Balut Elastis / Elastic Bandage (RICE)',
      'Cetirizine 10mg 1 tab',
      'Salbutamol Inhaler 2 puff',
      'Terapi Relaksasi & Paper Bag Rebreathing',
      'Posisi Trendelenburg & Longgarkan Pakaian',
      'Pemasangan Infus RL / NaCl 0.9%',
      'Stabilisasi ABC & Persiapan Rujukan Ambulans'
    ],

    DIAGNOSTIC_TRANSLATIONS_EN: {
      'sakit kepala': 'Headache',
      'pusing': 'Dizziness',
      'pingsan': 'Syncope / Collapse',
      'kelelahan': 'Fatigue / Exhaustion',
      'lemas': 'General Weakness',
      'dehidrasi': 'Dehydration',
      'asam lambung': 'Acid Reflux / GERD',
      'maag': 'Functional Dyspepsia',
      'mual': 'Nausea',
      'muntah': 'Vomiting',
      'nyeri perut': 'Abdominal Pain',
      'diare': 'Diarrhea',
      'sesak napas': 'Shortness of Breath',
      'asma': 'Asthma Attack',
      'hipertensi': 'Hypertension',
      'hipotensi': 'Hypotension',
      'demam': 'Fever',
      'nyeri otot': 'Myalgia / Muscle Pain',
      'keseleo': 'Sprain',
      'luka lecet': 'Abrasion / Superficial Injury',
      'luka terbuka': 'Open Wound',
      'alergi': 'Allergy',
      'mimisan': 'Epistaxis / Nosebleed',
      'nyeri haid': 'Dysmenorrhea',
      'selesai': 'Completed',
      'dirujuk': 'Referred',
      'laki-laki': 'Male',
      'perempuan': 'Female'
    }
  };

  return deepFreeze(RAW_CONFIG);
});
