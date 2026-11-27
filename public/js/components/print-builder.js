/**
 * Montador de documentos A4 para Impressão / Salvar como PDF
 * (Ficha de Avaliação Fisioterapêutica e Resumo de Alta).
 */
import { BODY_REGIONS, CATALOG, mapIdsToLabels } from '../icons-catalog.js';
import {
  computeAge,
  computePatientProgress,
  escapeHtml,
  formatDateBr,
  generateAssessmentText,
  generateDischargeText,
  getEvaDescriptor,
} from '../clinical-text.js';

function renderBadgeRow(items = []) {
  if (!items.length) return '<span class="print-muted">Nenhum item selecionado</span>';
  return `<div class="print-badges">${items
    .map((item) => `<span class="print-badge">${escapeHtml(item)}</span>`)
    .join('')}</div>`;
}

function renderDocumentHeader(title, profile, emitDate) {
  return `
    <header class="print-header">
      <div>
        <div class="print-brand">FisioClick · Fisioterapia</div>
        <h1 class="print-title">${escapeHtml(title)}</h1>
      </div>
      <div class="print-meta">
        <div><strong>Profissional:</strong> ${escapeHtml(profile?.name || 'Fisioterapeuta')}</div>
        ${profile?.crefito ? `<div><strong>Registro:</strong> ${escapeHtml(profile.crefito)}</div>` : ''}
        <div><strong>Emitido em:</strong> ${escapeHtml(emitDate)}</div>
      </div>
    </header>
  `;
}

function renderPatientBox(patient) {
  const age = computeAge(patient.birthDate);
  const ageText = age !== null ? ` (${age} anos)` : '';
  return `
    <section class="print-section">
      <h2>Identificação do Paciente</h2>
      <div class="print-grid">
        <div><strong>Nome:</strong> ${escapeHtml(patient.name)}</div>
        <div><strong>Nascimento:</strong> ${escapeHtml(formatDateBr(patient.birthDate))}${escapeHtml(ageText)}</div>
        <div><strong>Telefone:</strong> ${escapeHtml(patient.phone || '—')}</div>
        <div><strong>Diagnóstico / Queixa:</strong> ${escapeHtml(patient.diagnosis || '—')}</div>
      </div>
    </section>
  `;
}

function renderSignatureBlock(profile) {
  return `
    <footer class="print-signature">
      <div class="print-signature__line"></div>
      <div class="print-signature__name">${escapeHtml(profile?.name || 'Fisioterapeuta Responsável')}</div>
      <div class="print-signature__reg">${escapeHtml(profile?.crefito || 'CREFITO')}</div>
    </footer>
  `;
}

export function buildAssessmentPrintHtml(patient, profile) {
  const a = patient.assessment || {};
  const eva = getEvaDescriptor(a.evaInitial);
  const specs = mapIdsToLabels(a.specialty, CATALOG.specialties);
  const regions = mapIdsToLabels(a.bodyRegions, BODY_REGIONS);
  const symptoms = mapIdsToLabels(a.symptoms, CATALOG.symptoms);
  const objectives = mapIdsToLabels(a.objectives, CATALOG.objectives);
  const summaryText = a.generatedText || generateAssessmentText(a);

  return `
    <article class="print-doc">
      ${renderDocumentHeader('Ficha de Avaliação Fisioterapêutica', profile, formatDateBr(new Date()))}
      ${renderPatientBox(patient)}

      <section class="print-section">
        <h2>Dados da Avaliação (${escapeHtml(formatDateBr(a.completedAt || patient.createdAt))})</h2>
        <div class="print-eva-strip">
          <div>
            <span class="print-eva-strip__label">Dor Inicial (EVA)</span>
            <strong class="print-eva-strip__val" style="color:${eva.color}">
              ${a.evaInitial !== null && a.evaInitial !== undefined ? `${a.evaInitial}/10` : '—'} · ${escapeHtml(eva.label)}
            </strong>
          </div>
          <div>
            <span class="print-eva-strip__label">Perfil / Área</span>
            <div>${renderBadgeRow(specs)}</div>
          </div>
        </div>

        <div class="print-field">
          <h3>Regiões Corporais Acometidas</h3>
          ${renderBadgeRow(regions)}
        </div>

        <div class="print-field">
          <h3>Sinais e Sintomas</h3>
          ${renderBadgeRow(symptoms)}
        </div>

        <div class="print-field">
          <h3>Objetivos Terapêuticos</h3>
          ${renderBadgeRow(objectives)}
        </div>

        ${
          a.notes
            ? `<div class="print-field"><h3>Observações Clínicas</h3><p class="print-paragraph">${escapeHtml(a.notes)}</p></div>`
            : ''
        }

        <div class="print-field">
          <h3>Síntese da Avaliação</h3>
          <p class="print-paragraph">${escapeHtml(summaryText || 'Avaliação registrada.')}</p>
        </div>
      </section>

      ${renderSignatureBlock(profile)}
    </article>
  `;
}

export function buildDischargePrintHtml(patient, evolutions, profile) {
  const d = patient.discharge || {};
  const progress = computePatientProgress(patient, evolutions);
  const reasons = mapIdsToLabels(d.reason ? [d.reason] : [], CATALOG.dischargeReasons);
  const functional = mapIdsToLabels(d.functionalStatus, CATALOG.functionalStatus);
  const guidance = mapIdsToLabels(d.homeGuidance, CATALOG.homeGuidance);
  const summaryText = generateDischargeText(d, progress);

  return `
    <article class="print-doc">
      ${renderDocumentHeader('Resumo de Alta Fisioterapêutica', profile, formatDateBr(new Date()))}
      ${renderPatientBox(patient)}

      <section class="print-section">
        <h2>Indicadores de Evolução</h2>
        <div class="print-kpi-row">
          <div class="print-kpi">
            <span>Sessões Realizadas</span>
            <strong>${progress.sessionCount}</strong>
          </div>
          <div class="print-kpi">
            <span>EVA Inicial</span>
            <strong>${progress.evaInitial !== null ? `${progress.evaInitial}/10` : '—'}</strong>
          </div>
          <div class="print-kpi">
            <span>EVA na Alta</span>
            <strong>${d.evaFinal !== null && d.evaFinal !== undefined ? `${d.evaFinal}/10` : '—'}</strong>
          </div>
          <div class="print-kpi">
            <span>Data da Alta</span>
            <strong>${escapeHtml(formatDateBr(d.completedAt || new Date()))}</strong>
          </div>
        </div>
      </section>

      <section class="print-section">
        <h2>Conclusão Clínica</h2>
        <div class="print-field">
          <h3>Motivo da Alta</h3>
          ${renderBadgeRow(reasons)}
        </div>
        <div class="print-field">
          <h3>Condição Funcional na Alta</h3>
          ${renderBadgeRow(functional)}
        </div>
        <div class="print-field">
          <h3>Principais Condutas Utilizadas</h3>
          ${renderBadgeRow(progress.topProcedures)}
        </div>
        <div class="print-field">
          <h3>Orientações Pós-Alta ao Paciente</h3>
          ${renderBadgeRow(guidance)}
        </div>
        ${
          d.notes
            ? `<div class="print-field"><h3>Observações Finais</h3><p class="print-paragraph">${escapeHtml(d.notes)}</p></div>`
            : ''
        }
        <div class="print-field">
          <h3>Síntese de Alta</h3>
          <p class="print-paragraph">${escapeHtml(summaryText)}</p>
        </div>
      </section>

      ${renderSignatureBlock(profile)}
    </article>
  `;
}

export function triggerPrintDocument(htmlContent, documentTitle) {
  const printArea = document.getElementById('print-area');
  if (!printArea) return;
  const previousTitle = document.title;
  printArea.innerHTML = htmlContent;
  document.title = documentTitle || previousTitle;
  window.print();
  window.setTimeout(() => {
    document.title = previousTitle;
  }, 500);
}
