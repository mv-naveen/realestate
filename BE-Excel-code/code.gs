const SHEET_ID = "10GkRi7rFmX6RA9BNOSvEq4cni6TIOQ3D2spDiLUHg6w";

const FILTER_SEED = [
  ["type", "value", "label", "min_rupees", "max_rupees", "sort_field", "sort_direction"],
  ["category", "Apartment", "", "", "", "", ""],
  ["category", "Villa", "", "", "", "", ""],
  ["category", "Plots", "", "", "", "", ""],
  ["category", "Farm Land", "", "", "", "", ""],
  ["zone", "Chennai North", "", "", "", "", ""],
  ["zone", "Chennai South", "", "", "", "", ""],
  ["zone", "Chennai Central", "", "", "", "", ""],
  ["zone", "OMR & ECR", "", "", "", "", ""],
  ["zone", "Chengalpattu", "", "", "", "", ""],
  ["zone", "Kanchipuram", "", "", "", "", ""],
  ["zone", "Thiruvallur", "", "", "", "", ""],
  ["price", "below_1cr", "Below ₹1 Cr", 0, 9999999, "", ""],
  ["price", "1cr_to_2cr", "₹1 Cr to ₹2 Cr", 10000000, 20000000, "", ""],
  ["price", "above_2cr", "Above ₹2 Cr", 20000001, "", "", ""],
  ["sort", "featured", "Featured First", "", "", "featured", "desc"],
  ["sort", "price_low", "Price: Low to High", "", "", "priceInRupees", "asc"],
  ["sort", "price_high", "Price: High to Low", "", "", "priceInRupees", "desc"],
  ["sort", "area", "Area: Largest First", "", "", "areaSqFt", "desc"]
];

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.dropdowns === "1") return filterDropdowns();
  return handleRequest(e);
}

function filterDropdowns() {
  try {
    const entries = readFilterEntries(SpreadsheetApp.openById(SHEET_ID));
    const dropdowns = { category: [], zone: [], price: [], sort: [] };
    const seen = { category: {}, zone: {} };

    entries.forEach(function (entry) {
      if (entry.type === "category" || entry.type === "zone") {
        const token = entry.label.toLowerCase();
        if (seen[entry.type][token]) return;
        seen[entry.type][token] = true;
        dropdowns[entry.type].push(entry.label);
        return;
      }
      if (entry.type === "price") dropdowns.price.push({ value: entry.value, label: entry.label });
      if (entry.type === "sort") dropdowns.sort.push({ value: entry.value, label: entry.label });
    });

    return json({ success: true, dropdowns: dropdowns });
  } catch (error) {
    return json({ success: false, error: String(error) });
  }
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const catalog = loadFilterCatalog(spreadsheet);
    const filters = readFilters(e, catalog);
    const filterError = validateFilters(filters, catalog);
    if (filterError) return json({ success: false, error: filterError });

    const sheet = findPropertySheet(spreadsheet);
    if (!sheet) {
      return json({
        success: false,
        error: "No sheet with headers id, title, and is_active was found."
      });
    }

    const values = sheet.getDataRange().getValues();
    const headers = values[0].map(normalizeHeader);
    const rows = values.slice(1);
    let properties = [];
    const rejected = [];

    rows.forEach(function (row, rowIndex) {
      const record = {};
      headers.forEach(function (header, index) {
        if (header) record[header] = row[index];
      });

      const id = text(record.id);
      if (!id) return;
      if (!isActive(record.isactive)) return;

      const category = text(record.category);
      const zone = text(record.zone);
      const sheetRow = rowIndex + 2;
      if (catalog.options.categories.indexOf(category) === -1) {
        rejected.push({
          row: sheetRow,
          id: id,
          column: "category",
          value: category,
          error: "Use one of: " + catalog.options.categories.join(", ")
        });
        return;
      }
      if (catalog.options.zones.indexOf(zone) === -1) {
        rejected.push({
          row: sheetRow,
          id: id,
          column: "zone",
          value: zone,
          error: "Use one of: " + catalog.options.zones.join(", ")
        });
        return;
      }

      const imageUrls = splitUrls(record.imageurl);
      const property = {
        id: id,
        title: text(record.title),
        developer: text(record.developer),
        category: category,
        zone: zone,
        locality: text(record.locality),
        priceInRupees: number(record.priceinrupees),
        priceDisplay: text(record.pricedisplay),
        pricePerSqFt: number(record.pricepersqft),
        bhk: number(record.bhk),
        areaSqFt: number(record.areasqft),
        imageUrl: imageUrls[0] || "",
        imageUrls: imageUrls,
        possession: text(record.possession),
        reraId: text(record.reraid),
        featured: isYes(record.featured),
        highlights: splitList(record.highlights),
        description: text(record.description),
        amenities: splitList(record.amenities),
        isSold: isYes(record.issold),
        isActive: true
      };

      if (matchesFilters(property, filters, catalog)) properties.push(property);
    });

    properties = sortProperties(properties, filters.sort, catalog);

    const payload = {
      success: true,
      total: properties.length,
      applied: {
        category: filters.category || "all",
        zone: filters.zone || "all",
        price: filters.price || "all",
        bhk: filters.bhk || "all",
        q: filters.q,
        sort: filters.sort
      },
      options: catalog.options,
      properties: properties
    };
    if (rejected.length) payload.rejected = rejected;

    if (filters.debug) {
      payload.sheetName = sheet.getName();
      payload.headers = headers;
      payload.scannedRows = rows.length;
    }

    return json(payload);
  } catch (error) {
    return json({ success: false, error: String(error) });
  }
}

// Run this once from the Apps Script editor after the filterdata tab exists.
// It puts dropdowns on category and zone. Any other name is blocked.
function applySheetRules() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  const filterSheet = ensureFilterSheet(spreadsheet);
  const catalog = loadFilterCatalog(spreadsheet);
  const sheet = findPropertySheet(spreadsheet);
  if (!sheet) throw new Error("No sheet with headers id, title, and is_active was found.");

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(normalizeHeader);
  const columns = {
    category: headers.indexOf("category") + 1,
    zone: headers.indexOf("zone") + 1
  };
  if (!columns.category || !columns.zone) {
    throw new Error("The property sheet needs category and zone columns.");
  }

  const height = sheet.getMaxRows() - 1;
  const filterHeaders = filterSheet.getRange(1, 1, 1, filterSheet.getLastColumn()).getValues()[0].map(normalizeHeader);
  const typeColumn = filterHeaders.indexOf("type") + 1;
  if (!typeColumn) throw new Error("filterdata is missing the type column.");

  setDropdown(sheet, columns.category, height, catalog.options.categories, "category");
  setDropdown(sheet, columns.zone, height, catalog.options.zones, "zone");
  setDropdown(filterSheet, typeColumn, Math.max(filterSheet.getMaxRows() - 1, 1), ["category", "zone", "price", "sort"], "type");

  const invalid = findInvalidCells(sheet, columns, catalog);
  if (invalid.length) {
    throw new Error("Dropdowns are on. Fix these cells before saving new rows: " + invalid.join("; "));
  }

  return "Dropdowns applied. category and zone only accept labels from the filterdata tab.";
}

function setDropdown(sheet, column, height, values, columnName) {
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(values, true)
    .setAllowInvalid(false)
    .setHelpText("Select a " + columnName + " from the filterdata tab. Other names are blocked.")
    .build();
  sheet.getRange(2, column, height, 1).setDataValidation(rule);
}

function findInvalidCells(sheet, columns, catalog) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const width = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, width).getValues()[0].map(normalizeHeader);
  const idIndex = headers.indexOf("id");
  const rows = sheet.getRange(2, 1, lastRow - 1, width).getValues();
  const invalid = [];

  rows.forEach(function (row, index) {
    const id = text(idIndex === -1 ? "" : row[idIndex]);
    if (!id) return;
    const category = text(row[columns.category - 1]);
    const zone = text(row[columns.zone - 1]);
    const sheetRow = index + 2;
    if (catalog.options.categories.indexOf(category) === -1) {
      invalid.push("row " + sheetRow + " category \"" + category + "\"");
    }
    if (catalog.options.zones.indexOf(zone) === -1) {
      invalid.push("row " + sheetRow + " zone \"" + zone + "\"");
    }
  });

  return invalid;
}

function ensureFilterSheet(spreadsheet) {
  let sheet = findFilterSheet(spreadsheet);
  if (!sheet) sheet = spreadsheet.insertSheet("filterdata");
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, FILTER_SEED.length, FILTER_SEED[0].length).setValues(FILTER_SEED);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readFilterEntries(spreadsheet) {
  const sheet = findFilterSheet(spreadsheet);
  if (!sheet) throw new Error("Sheet named filterdata was not found.");

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) throw new Error("filterdata has no rows.");

  const headers = values[0].map(normalizeHeader);
  const column = {};
  headers.forEach(function (header, index) {
    if (header) column[header] = index;
  });
  if (column.type === undefined) throw new Error("filterdata is missing the type column.");
  if (column.value === undefined && column.key === undefined && column.label === undefined) {
    throw new Error("filterdata needs a value column.");
  }

  const entries = [];
  values.slice(1).forEach(function (row) {
    const type = text(cell(row, column.type)).toLowerCase();
    const key = text(cell(row, column.key));
    const label = text(cell(row, column.label));
    const single = text(cell(row, column.value));
    if (!type && !key && !label && !single) return;

    const named = type === "category" || type === "zone";
    const canonical = named ? (label || single || key) : (single || key || label);
    if (!type || !canonical) return;

    entries.push({
      type: type,
      value: named ? canonical : (single || key || label),
      label: label || canonical,
      alias: (key || single || canonical).toLowerCase(),
      min: optionalNumber(cell(row, column.minrupees)),
      max: optionalNumber(cell(row, column.maxrupees)),
      sortField: text(cell(row, column.sortfield)),
      sortDirection: text(cell(row, column.sortdirection)).toLowerCase()
    });
  });

  return entries;
}

function loadFilterCatalog(spreadsheet) {
  const entries = readFilterEntries(spreadsheet);
  const catalog = {
    categories: {},
    zones: [],
    prices: {},
    sorts: {},
    options: { categories: [], zones: [], prices: [], sorts: [] }
  };

  entries.forEach(function (entry) {
    if (entry.type === "category") {
      catalog.categories[entry.alias] = entry.label;
      catalog.categories[entry.label.toLowerCase()] = entry.label;
      if (catalog.options.categories.indexOf(entry.label) === -1) catalog.options.categories.push(entry.label);
    }
    if (entry.type === "zone") {
      catalog.zones.push({ key: entry.alias, label: entry.label });
      if (catalog.options.zones.indexOf(entry.label) === -1) catalog.options.zones.push(entry.label);
    }
    if (entry.type === "price") {
      const priceKey = String(entry.value).toLowerCase();
      if (!catalog.prices[priceKey]) {
        catalog.prices[priceKey] = { label: entry.label, min: entry.min, max: entry.max };
        catalog.options.prices.push({ key: priceKey, label: entry.label, minRupees: entry.min, maxRupees: entry.max });
      }
    }
    if (entry.type === "sort") {
      const sortKey = String(entry.value).toLowerCase();
      if (!catalog.sorts[sortKey]) {
        catalog.sorts[sortKey] = {
          label: entry.label,
          field: entry.sortField,
          direction: entry.sortDirection === "asc" ? "asc" : "desc"
        };
        catalog.options.sorts.push({ key: sortKey, label: entry.label });
      }
    }
  });

  if (!catalog.options.categories.length || !catalog.options.zones.length || !catalog.options.prices.length || !catalog.options.sorts.length) {
    throw new Error("filterdata needs at least one category, zone, price, and sort row.");
  }

  return catalog;
}

function cell(row, index) {
  return index === undefined ? "" : row[index];
}

function findFilterSheet(spreadsheet) {
  const named = spreadsheet.getSheetByName("filterdata");
  if (named) return named;
  const sheets = spreadsheet.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (sheets[i].getName().toLowerCase().replace(/\s+/g, "") === "filterdata") return sheets[i];
  }
  return null;
}

function readFilters(e, catalog) {
  const params = (e && e.parameter) || {};
  return {
    category: canonicalCategory(params.category, catalog),
    zone: canonicalZone(params.zone, catalog),
    price: text(params.price).toLowerCase(),
    bhk: text(params.bhk).toLowerCase(),
    q: text(params.q),
    sort: text(params.sort).toLowerCase() || "featured",
    debug: params.debug === "1",
    rawCategory: text(params.category),
    rawZone: text(params.zone)
  };
}

function validateFilters(filters, catalog) {
  if (filters.rawCategory && filters.rawCategory.toLowerCase() !== "all" && !filters.category) {
    return "Unknown category. Use " + catalog.options.categories.join(", ") + ", or all.";
  }
  if (filters.rawZone && filters.rawZone.toLowerCase() !== "all" && !filters.zone) {
    return "Unknown zone. Use one of: " + catalog.options.zones.join(", ") + ", or all.";
  }
  if (filters.price && filters.price !== "all" && !catalog.prices[filters.price]) {
    return "Unknown price. Use " + Object.keys(catalog.prices).join(", ") + ", or all.";
  }
  if (filters.bhk && filters.bhk !== "all" && !/^\d+$/.test(filters.bhk)) {
    return "Unknown bhk. Use a whole number such as 2, 3, or 4, or all.";
  }
  if (!catalog.sorts[filters.sort]) {
    return "Unknown sort. Use " + Object.keys(catalog.sorts).join(", ") + ".";
  }
  return "";
}

function matchesFilters(property, filters, catalog) {
  if (filters.category && property.category !== filters.category) return false;
  if (filters.zone && property.zone !== filters.zone) return false;
  if (!matchesPrice(property.priceInRupees, filters.price, catalog)) return false;
  if (filters.bhk && filters.bhk !== "all" && property.bhk !== Number(filters.bhk)) return false;
  if (!matchesQuery(property, filters.q, catalog)) return false;
  return true;
}

function matchesPrice(amount, price, catalog) {
  if (!price || price === "all") return true;
  const rule = catalog.prices[price];
  if (!rule) return false;
  if (rule.min !== null && amount < rule.min) return false;
  if (rule.max !== null && amount > rule.max) return false;
  return true;
}

function matchesQuery(property, q, catalog) {
  if (!q) return true;
  const query = q.toLowerCase();
  if (property.title.toLowerCase().indexOf(query) !== -1) return true;
  if (property.developer.toLowerCase().indexOf(query) !== -1) return true;
  if (property.locality.toLowerCase().indexOf(query) !== -1) return true;
  if (property.zone.toLowerCase().indexOf(query) !== -1) return true;
  if (property.category.toLowerCase().indexOf(query) !== -1) return true;

  const categoryKeys = Object.keys(catalog.categories);
  for (let i = 0; i < categoryKeys.length; i++) {
    const key = categoryKeys[i];
    if (query.indexOf(key) !== -1 && property.category === catalog.categories[key]) return true;
  }
  for (let j = 0; j < catalog.zones.length; j++) {
    const zone = catalog.zones[j];
    if (zone.key !== zone.label.toLowerCase() && query.indexOf(zone.key) !== -1 && property.zone === zone.label) {
      return true;
    }
  }
  return false;
}

function sortProperties(properties, sort, catalog) {
  const rule = catalog.sorts[sort];
  const direction = rule.direction === "asc" ? 1 : -1;
  return properties.slice().sort(function (a, b) {
    const left = a[rule.field];
    const right = b[rule.field];
    const leftValue = typeof left === "boolean" ? (left ? 1 : 0) : left;
    const rightValue = typeof right === "boolean" ? (right ? 1 : 0) : right;
    return (leftValue - rightValue) * direction;
  });
}

function canonicalCategory(value, catalog) {
  const token = text(value).toLowerCase();
  if (!token || token === "all") return "";
  if (catalog.categories[token]) return catalog.categories[token];
  for (let i = 0; i < catalog.options.categories.length; i++) {
    if (catalog.options.categories[i].toLowerCase() === token) return catalog.options.categories[i];
  }
  return "";
}

function canonicalZone(value, catalog) {
  const token = text(value).toLowerCase();
  if (!token || token === "all") return "";
  for (let i = 0; i < catalog.zones.length; i++) {
    if (catalog.zones[i].key === token || catalog.zones[i].label.toLowerCase() === token) {
      return catalog.zones[i].label;
    }
  }
  return "";
}

function findPropertySheet(spreadsheet) {
  const sheets = spreadsheet.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    const lastColumn = sheets[i].getLastColumn();
    if (!lastColumn) continue;
    const headers = sheets[i].getRange(1, 1, 1, lastColumn).getValues()[0];
    const names = headers.map(normalizeHeader);
    if (names.indexOf("id") !== -1 && names.indexOf("title") !== -1 && names.indexOf("isactive") !== -1) {
      return sheets[i];
    }
  }
  return null;
}

function normalizeHeader(value) {
  return String(value || "").toLowerCase().replace(/[\s_]+/g, "");
}

function text(value) {
  return String(value || "").trim();
}

function number(value) {
  const parsed = Number(String(value || "").replace(/[^\d.]/g, ""));
  return parsed || 0;
}

function optionalNumber(value) {
  const raw = text(value);
  if (!raw) return null;
  const parsed = Number(raw.replace(/[^\d.]/g, ""));
  return isNaN(parsed) ? null : parsed;
}

function splitList(value) {
  return String(value || "").split(/[|;]/).map(function (item) {
    return item.trim();
  }).filter(Boolean);
}

function splitUrls(value) {
  return String(value || "").split(",").map(function (item) {
    return item.trim();
  }).filter(Boolean);
}

function isYes(value) {
  const token = String(value).trim().toLowerCase();
  return token === "1" || token === "true" || token === "yes" || token === "y";
}

function isActive(value) {
  const token = String(value).trim().toLowerCase();
  if (!token) return true;
  return token !== "0" && token !== "false" && token !== "no" && token !== "inactive";
}

function json(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}