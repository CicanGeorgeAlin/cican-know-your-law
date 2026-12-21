import Ajv2020 from 'ajv/dist/2020.js';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const failures = [];
const passes = [];
const check = (condition, message) => (condition ? passes : failures).push(message);
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const isText = value => typeof value === 'string' && value.trim().length > 0;
const isOfficialUrl = value => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.irishstatutebook.ie';
  } catch {
    return false;
  }
};
const isIsoDate = value => value === null ||
  (typeof value === 'string' &&
   /^[0-9]{4}-[0-9]{2}-[0-9]{2}(T.*Z)?$/.test(value) &&
   !Number.isNaN(Date.parse(value)));

let dataset;
let schema;
try {
  dataset = await readJson('data/constitution/articles.json');
  schema = await readJson('data/schema/legal-provision.schema.json');
  passes.push('Dataset and JSON Schema parse as valid JSON');
} catch (error) {
  console.error('FAIL: Cannot parse required JSON:', error.message);
  process.exit(1);
}

check(dataset.jurisdiction === 'Republic of Ireland', 'Dataset jurisdiction is Republic of Ireland');
check(Array.isArray(dataset.articles), 'Dataset has an articles array');
check(schema.$schema === 'https://json-schema.org/draft/2020-12/schema', 'Schema declares JSON Schema 2020-12');
check(schema.type === 'object' && Array.isArray(schema.required), 'Schema declares object and required fields');
const ajv = new Ajv2020({ allErrors: true, strict: false });
const validateRecord = ajv.compile(schema);
const snapshotSchema = await readJson('data/schema/legal-text-snapshot.schema.json');
const validateSnapshot = ajv.compile(snapshotSchema);
check(snapshotSchema.$schema === 'https://json-schema.org/draft/2020-12/schema', 'Legal text snapshot schema declares JSON Schema 2020-12');
check(typeof validateSnapshot === 'function', 'Legal text snapshot schema compiles');

const articles = Array.isArray(dataset.articles) ? dataset.articles : [];
let hierarchy;
try {
  hierarchy = await readJson('data/constitution/provision-hierarchy.json');
  passes.push('Constitution provision hierarchy pilot parses as valid JSON');
} catch (error) {
  console.error('FAIL: Cannot parse Constitution provision hierarchy:', error.message);
  process.exit(1);
}
const nodes = hierarchy.nodes || [];
const nodeIds = nodes.map(node => node.id);
check(hierarchy.jurisdiction === 'Republic of Ireland', 'Provision hierarchy jurisdiction is explicit');
check(hierarchy.status === 'article_level_register_with_sections_pilot_articles_3_6_8_9_10_12_13_14_15_16_17_18_19_20_21_22_23', 'Provision hierarchy clearly distinguishes article-level register from subsection pilot');
check(hierarchy.counts?.scoped_article_and_preamble_identifiers === 68 && hierarchy.counts?.nested_provisions_captured === 176 && nodes.length === 244, 'Provision hierarchy contains 68 scoped identifiers plus one hundred and seventy-six nested provisions');
check(hierarchy.counts?.total_nodes === 244, 'Provision hierarchy total-node count matches its top-level and nested records');
check(new Set(nodeIds).size === nodeIds.length, 'Provision hierarchy node IDs are unique');
check(nodes.every(node => node.text_status === 'not_captured' && node.legal_status === 'unverified'), 'Hierarchy nodes do not overstate text capture or legal verification');
check(nodes.every(node => node.source_url === 'https://www.irishstatutebook.ie/eli/cons/en/html'), 'Every hierarchy node cites the official eISB Constitution page');
check(nodes.filter(node => node.parent_id !== null).every(node => nodeIds.includes(node.parent_id)), 'Every nested provision has an existing parent node');
check(nodes.filter(node => node.parent_id === 'article-3').map(node => node.numbering).sort().join(',') === '1,2', 'Article 3 has distinct sections 1 and 2');
check(nodes.filter(node => node.parent_id === 'article-6').map(node => node.numbering).sort().join(',') === '1,2', 'Article 6 has distinct sections 1 and 2');
check(nodes.filter(node => node.parent_id === 'article-8').map(node => node.numbering).sort().join(',') === '1,2,3', 'Article 8 has distinct sections 1, 2 and 3');
check(nodes.filter(node => node.parent_id === 'article-9').map(node => node.numbering).sort().join(',') === '1,2,3', 'Article 9 has distinct sections 1, 2 and 3');
check(nodes.filter(node => node.parent_id === 'article-10').map(node => node.numbering).sort().join(',') === '1,2,3,4', 'Article 10 has distinct sections 1, 2, 3 and 4');
check(nodes.filter(node => node.parent_id === 'article-12').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3,4,5,6,7,8,9,10,11', 'Article 12 has distinct sections 1 through 11');
check(nodes.filter(node => node.parent_id === 'article-13').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3,4,5,6,7,8,9,10,11', 'Article 13 has distinct sections 1 through 11');
check(nodes.filter(node => node.parent_id === 'article-14').map(node => node.numbering).sort().join(',') === '1,2,3,4,5', 'Article 14 has distinct sections 1 through 5');
check(nodes.filter(node => node.parent_id === 'article-15').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15', 'Article 15 has distinct sections 1 through 15');
check(nodes.filter(node => node.parent_id === 'article-16').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3,4,5,6,7', 'Article 16 has distinct sections 1 through 7');
check(nodes.filter(node => node.parent_id === 'article-17').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2', 'Article 17 has distinct sections 1 and 2');
check(nodes.filter(node => node.parent_id === 'article-17-1').map(node => node.numbering).sort().join(',') === '1°,2°', 'Article 17 section 1 has degree-numbered subparagraphs 1° and 2°');
check(nodes.filter(node => node.parent_id === 'article-17-2').length === 0, 'Article 17 section 2 remains an unnumbered paragraph');
check(nodes.filter(node => node.parent_id === 'article-19').length === 1 && nodes.find(node => node.id === 'article-19-paragraph-1')?.level === 'paragraph' && nodes.find(node => node.id === 'article-19-paragraph-1')?.numbering === 'unnumbered', 'Article 19 is represented as one unnumbered paragraph');
check(nodes.filter(node => node.parent_id === 'article-20').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3', 'Article 20 has distinct sections 1 through 3');
check(nodes.filter(node => node.parent_id === 'article-20-2').map(node => node.numbering).sort().join(',') === '1°,2°', 'Article 20 section 2 has degree-numbered subparagraphs 1° and 2°');
check(nodes.filter(node => node.parent_id === 'article-20-1').length === 0 && nodes.filter(node => node.parent_id === 'article-20-3').length === 0, 'Article 20 sections 1 and 3 remain single paragraphs');
check(nodes.filter(node => node.parent_id === 'article-21').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2', 'Article 21 has distinct sections 1 and 2');
for (const section of ['1','2']) {
 const actual=nodes.filter(node=>node.parent_id===`article-21-${section}`).map(node=>node.numbering).sort().join(',');
 check(actual==='1°,2°',`Article 21 section ${section} has subparagraphs 1° and 2°`);
}



check(nodes.filter(node => node.parent_id === 'article-18').map(node => node.numbering).sort((a,b) => Number(a)-Number(b)).join(',') === '1,2,3,4,5,6,7,8,9,10', 'Article 18 has distinct sections 1 through 10');
for (const [section, expected] of Object.entries({'4':'1°,2°,3°','7':'1°,2°','10':'1°'})) {
 const actual=nodes.filter(node=>node.parent_id===`article-18-${section}`).map(node=>node.numbering).sort().join(',');
 check(actual===expected,`Article 18 section ${section} has the expected captured subparagraphs`);
}
for (const [parent, expected] of Object.entries({'article-18-4-1':'i,ii,iii','article-18-4-2':'i,ii','article-18-7-1':'i,ii,iii,iv,v'})) {
 const actual=nodes.filter(node=>node.parent_id===parent).map(node=>node.numbering).sort().join(',');
 check(actual===expected,`Article 18 ${parent} has the expected roman-numbered clauses`);
}


for (const [section, expected] of Object.entries({ '1':'1°,2°,3°,4°', '2':'1°,2°,3°,4°,5°,6°', '3':'1°,2°', '4':'1°,2°' })) {
  const actual = nodes.filter(node => node.parent_id === `article-16-${section}`).map(node => node.numbering).sort().join(',');
  check(actual === expected, `Article 16 section ${section} has the expected degree-numbered subparagraphs`);
}
check(nodes.filter(node => node.parent_id === 'article-16-1-2').map(node => node.numbering).sort().join(',') === 'i,ii', 'Article 16 section 1(2°) preserves roman-numbered clauses i and ii');

for (const [section, expected] of Object.entries({ '1':'1°,2°,3°', '2':'1°,2°', '3':'1°,2°', '4':'1°,2°', '5':'1°,2°', '6':'1°,2°', '8':'1°,2°', '9':'1°,2°', '11':'1°' })) {
  const actual = nodes.filter(node => node.parent_id === `article-15-${section}`).map(node => node.numbering).sort().join(',');
  check(actual === expected, `Article 15 section ${section} has the observed degree-numbered subparagraphs`);
}

for (const [section, expected] of Object.entries({ '2':'1°,2°,3°,4°', '5':'1°,2°' })) {
  const actual = nodes.filter(node => node.parent_id === `article-14-${section}`).map(node => node.numbering).sort().join(',');
  check(actual === expected, `Article 14 section ${section} has the expected degree-numbered subparagraphs`);
}
for (const [section, expected] of Object.entries({ '1':'1°,2°,3°', '2':'1°,2°,3°', '3':'1°,2°', '5':'1°,2°', '7':'1°,2°,3°', '8':'1°,2°' })) {
  const actual = nodes.filter(node => node.parent_id === `article-13-${section}`).map(node => node.numbering).sort().join(',');
  check(actual === expected, `Article 13 section ${section} has the expected degree-numbered subparagraphs`);
}
check(nodes.filter(node => node.track === 'transitory_provisions').every(node => node.level === 'transitory_article'), 'Transitory provisions remain structurally separate');
let constitutionInventory;
try {
  constitutionInventory = await readJson('data/constitution/inventory.json');
  passes.push('Constitution inventory register parses as valid JSON');
} catch (error) {
  console.error('FAIL: Cannot parse Constitution inventory register:', error.message);
  process.exit(1);
}
check(constitutionInventory.jurisdiction === 'Republic of Ireland', 'Constitution inventory jurisdiction is explicit');
check(constitutionInventory.inventory_status === 'initial_identifier_register_only', 'Constitution inventory is clearly labelled as an initial register, not verified legal content');
check(constitutionInventory.source_edition?.edition_date === '2020-01', 'Constitution source edition date is explicit');
const inventoryRecords = constitutionInventory.records || [];
const inventoryIds = inventoryRecords.map(record => record.id);
check(inventoryRecords.length === 68, 'Constitution inventory contains 68 scoped identifiers (preamble, main-body articles, inserted articles and transitory articles)');
check(new Set(inventoryIds).size === inventoryIds.length, 'Constitution inventory identifiers are unique');
check(inventoryRecords.some(record => record.id === 'preamble' && record.track === 'main_text'), 'Preamble is tracked separately');
check(['article-28A', 'article-42A'].every(id => inventoryRecords.some(record => record.id === id && record.track === 'main_text')), 'Inserted main-body Articles 28A and 42A are included');
check(['article-34A', ...Array.from({length:14}, (_,i) => 'article-' + (i+51))].every(id => inventoryRecords.some(record => record.id === id && record.track === 'transitory_provisions')), 'Article 34A and Articles 51–64 are tracked as transitory provisions');
check(inventoryRecords.every(record => record.inventory_status === 'inventory_pending'), 'No inventory identifier is prematurely marked text- or status-verified');
check(inventoryRecords.every(record => record.source_url === 'https://www.irishstatutebook.ie/eli/cons/en/html'), 'Every inventory identifier points to the official eISB Constitution source');
let actDataset;
try { actDataset = await readJson('data/legislation/acts.json'); } catch (error) { console.error('FAIL: Cannot parse Act test dataset:', error.message); process.exit(1); }
const actRecords = Array.isArray(actDataset.sections) ? actDataset.sections : [];
check(actDataset.jurisdiction === 'Republic of Ireland', 'Act test dataset jurisdiction is Republic of Ireland');
check(actRecords.length > 0, 'Act test dataset contains at least one section record');
check(actRecords.every(record => record.document_type === 'Act'), 'Act test dataset records are typed as Acts');
const ids = articles.map(record => record?.id).filter(isText);
check(ids.length === articles.length, 'Every article has a non-empty ID');
check(new Set(ids).size === ids.length, 'Article IDs are unique');

const allowedStatuses = new Set([
  'needs_verification', 'in_force', 'not_yet_in_force',
  'repealed', 'expired', 'prospective', 'unknown'
]);
const allowedDocs = new Set(['Constitution', 'Act', 'Statutory Instrument']);

for (const record of [...articles, ...actRecords]) {
  const prefix = record?.id || '(missing ID)';
  const schemaValid = validateRecord(record);
  check(schemaValid, prefix + ': conforms to legal provision JSON Schema' + (schemaValid ? '' : ' — ' + ajv.errorsText(validateRecord.errors)));
  check(record.jurisdiction === 'Republic of Ireland', prefix + ': jurisdiction is explicit');
  check(allowedDocs.has(record.document_type), prefix + ': document type is allowed');
  check(isText(record.title) && isText(record.category) && isText(record.description), prefix + ': display fields are present');
  check(record.citation && isText(record.citation.short), prefix + ': short citation is present');
  check(record.citation && isOfficialUrl(record.citation.official_url), prefix + ': citation URL uses official Irish Statute Book');
  check(record.text && isText(record.text.verbatim) && isText(record.text.language), prefix + ': verbatim text and language are present');
  check(record.learning && isText(record.learning.plain_english) &&
    isText(record.learning.everyday_relevance) && isText(record.learning.limitations),
    prefix + ': learning explanation and limitations are present');
  check(record.learning && Array.isArray(record.learning.examples) &&
    Array.isArray(record.learning.quiz_ids), prefix + ': examples and quiz references are arrays');
  check(Array.isArray(record.topic_tags) && record.topic_tags.every(isText), prefix + ': topic tags are valid');
  check(record.legal_status && allowedStatuses.has(record.legal_status.status), prefix + ': legal status is recognised');
  for (const key of ['commencement_date', 'effective_from', 'effective_to']) {
    check(record.legal_status && isIsoDate(record.legal_status[key]), prefix + ': ' + key + ' is null or ISO date');
  }
  check(record.version && isIsoDate(record.version.checked_at) &&
    isIsoDate(record.version.source_version_date), prefix + ': version dates are valid or null');
  const events = record.version?.legal_events || [];
  check(Array.isArray(events), prefix + ': legal event history is an array');
  check(new Set(events.map(event => event.event_id)).size === events.length, prefix + ': legal event IDs are unique within the provision');
  for (const event of events) {
    check(isText(event.affected_provision) && isText(event.effect_note), prefix + ': legal event identifies its affected provision and effect');
    check(isIsoDate(event.effective_date), prefix + ': legal event effective date is null or ISO');
    check(event.instrument_citation === null || isText(event.instrument_citation), prefix + ': legal event instrument citation is explicit or null');
    check(isOfficialUrl(event.source_url), prefix + ': legal event source uses the official Irish Statute Book');
  }
  check(record.provenance && isText(record.provenance.source_name) &&
    isOfficialUrl(record.provenance.source_url), prefix + ': official source provenance is present');
  check(record.review && typeof record.review.legal_professional_review === 'boolean',
    prefix + ': professional review state is explicit');
  if (record.review?.legal_professional_review === true) {
    check(isText(record.review.reviewer) && isIsoDate(record.review.reviewed_at) &&
      record.review.reviewed_at !== null, prefix + ': claimed professional review has reviewer and date');
  }
  if (record.legal_status?.status === 'needs_verification') {
    check(record.review?.editorial_status !== 'published', prefix + ': unverified record is not marked published');
  }
  check(Array.isArray(record.learning?.quiz_ids) && record.learning.quiz_ids.every(isText),
    prefix + ': quiz IDs are non-empty strings');
}

const index = await readFile('index.html', 'utf8');
const scriptStart = index.indexOf('<script>') + '<script>'.length;
const scriptEnd = index.indexOf('</script>', scriptStart);
const appScript = scriptStart >= '<script>'.length && scriptEnd > scriptStart ? index.slice(scriptStart, scriptEnd) : '';
check(index.includes("fetch('./data/constitution/articles.json'"), 'Application loads the structured Constitution dataset');
check(index.includes('loadLawData();'), 'Application invokes the dataset loader');
check(!['l.quote', 'l.plain', 'l.context'].some(field => appScript.includes(field)),
  'Application no longer depends on legacy embedded record fields');

const quizIds = [...articles, ...actRecords].flatMap(record => record.learning?.quiz_ids || []);
if (quizIds.length) {
  const quizPath = 'data/quizzes/questions.json';
  check(existsSync(quizPath), 'Quiz registry exists when provision records reference quizzes');
  if (existsSync(quizPath)) {
    const quizData = await readJson(quizPath);
    const known = new Set((quizData.questions || []).map(question => question.id));
    check(quizIds.every(id => known.has(id)), 'Every provision quiz reference resolves to a quiz question');
  }
} else {
  passes.push('No unresolved quiz references (quiz IDs are currently empty)');
}

console.log('CICAN KNOW YOUR LAW — DATA VALIDATION');
for (const item of passes) console.log('PASS  ' + item);
for (const item of failures) console.error('FAIL  ' + item);
console.log('Result: ' + passes.length + ' passed, ' + failures.length + ' failed, ' + (articles.length + actRecords.length) + ' records checked.');
if (failures.length) process.exit(1);
