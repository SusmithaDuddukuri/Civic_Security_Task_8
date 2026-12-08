/**
 * Apartment Court Impact Mapping
 *
 * Summarize incident impact by apartment court and building area.
 *
 * Lifeline civic-safety workflow module.
 * This module provides local data helpers only. It does not dispatch
 * emergency services, contact residents, or make real-world decisions.
 */

export const FEATURE = Object.freeze({"summary":"Summarize incident impact by apartment court and building area.","title":"Apartment Court Impact Mapping","id":"court-area-impact","area":"Building Systems"});

export function validateRecord(record, requiredFields = []) {
  const errors = [];

  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return { valid: false, errors: ["A record object is required."] };
  }

  for (const field of requiredFields) {
    const value = record[field];
    if (value === undefined || value === null || String(value).trim() === "") {
      errors.push(`${field} is required.`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function normalizeStatus(value) {
  return String(value ?? "unknown")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
}

export function summarizeRecords(records = []) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array.");
  }

  const byStatus = {};
  const byArea = {};

  for (const record of records) {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      continue;
    }

    const status = normalizeStatus(record.status);
    const area = String(record.area ?? "unspecified").trim().toLowerCase();

    byStatus[status] = (byStatus[status] ?? 0) + 1;
    byArea[area] = (byArea[area] ?? 0) + 1;
  }

  return {
    feature: FEATURE.id,
    total: records.length,
    byStatus,
    byArea
  };
}

export function filterRecords(records = [], filters = {}) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array.");
  }

  const status = filters.status ? normalizeStatus(filters.status) : null;
  const area = filters.area
    ? String(filters.area).trim().toLowerCase()
    : null;
  const query = String(filters.query ?? "").trim().toLowerCase();

  return records.filter(record => {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return false;
    }

    if (status && normalizeStatus(record.status) !== status) return false;

    if (
      area &&
      String(record.area ?? "").trim().toLowerCase() !== area
    ) return false;

    if (query) {
      const searchable = [
        record.id,
        record.title,
        record.description,
        record.type,
        record.area,
        record.status
      ].join(" ").toLowerCase();

      if (!searchable.includes(query)) return false;
    }

    return true;
  });
}

export function sortByPriority(records = []) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array.");
  }

  const rank = {
    critical: 0,
    high: 1,
    medium: 2,
    low: 3,
    unknown: 4
  };

  return [...records].sort((a, b) => {
    const left = rank[normalizeStatus(a?.priority)] ?? 4;
    const right = rank[normalizeStatus(b?.priority)] ?? 4;
    return left - right;
  });
}

export function createReviewQueue(initialRecords = []) {
  const records = new Map();

  for (const record of initialRecords) {
    if (!record || record.id === undefined || record.id === null) {
      throw new TypeError("Every record must have an id.");
    }

    records.set(String(record.id), {
      ...record,
      id: String(record.id)
    });
  }

  function list() {
    return Array.from(records.values(), item => ({ ...item }));
  }

  function add(record) {
    if (!record || record.id === undefined || record.id === null) {
      throw new TypeError("A record with an id is required.");
    }

    const id = String(record.id);
    if (records.has(id)) {
      throw new Error(`Record ${id} already exists.`);
    }

    const saved = { ...record, id };
    records.set(id, saved);
    return { ...saved };
  }

  function update(id, changes) {
    const key = String(id);
    const current = records.get(key);

    if (!current) {
      throw new Error(`Record ${key} was not found.`);
    }

    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
      throw new TypeError("Changes must be an object.");
    }

    const updated = { ...current, ...changes, id: key };
    records.set(key, updated);
    return { ...updated };
  }

  function remove(id) {
    return records.delete(String(id));
  }

  return Object.freeze({
    list,
    add,
    update,
    remove,
    summarize: () => summarizeRecords(list()),
    filter: filters => filterRecords(list(), filters)
  });
}
