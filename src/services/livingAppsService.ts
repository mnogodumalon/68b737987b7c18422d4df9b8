// AUTOMATICALLY GENERATED SERVICE
import { APP_IDS } from '@/types/app';
import type { KimKundenInteraktionen, KimAnsprechpartner, KimHowto, KimFirmen, KimBerichte, KimTemplates, KimAufgaben, KimMitarbeiter } from '@/types/app';

// Base Configuration
const API_BASE_URL = 'https://my.living-apps.de/rest';

// --- HELPER FUNCTIONS ---
export function extractRecordId(url: string | null | undefined): string | null {
  if (!url) return null;
  const parts = url.split('/');
  return parts[parts.length - 1];
}

export function createRecordUrl(appId: string, recordId: string): string {
  return `https://my.living-apps.de/rest/apps/${appId}/records/${recordId}`;
}

async function callApi(method: string, endpoint: string, data?: any) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',  // Nutze Session Cookies für Auth
    body: data ? JSON.stringify(data) : undefined
  });
  if (!response.ok) throw new Error(await response.text());
  // DELETE returns often empty body or simple status
  if (method === 'DELETE') return true;
  return response.json();
}

export class LivingAppsService {
  // --- KIM___KUNDEN_INTERAKTIONEN ---
  static async getKimKundenInteraktionen(): Promise<KimKundenInteraktionen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_KUNDEN_INTERAKTIONEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimKundenInteraktionenEntry(id: string): Promise<KimKundenInteraktionen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_KUNDEN_INTERAKTIONEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimKundenInteraktionenEntry(fields: KimKundenInteraktionen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_KUNDEN_INTERAKTIONEN}/records`, { fields });
  }
  static async updateKimKundenInteraktionenEntry(id: string, fields: Partial<KimKundenInteraktionen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_KUNDEN_INTERAKTIONEN}/records/${id}`, { fields });
  }
  static async deleteKimKundenInteraktionenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_KUNDEN_INTERAKTIONEN}/records/${id}`);
  }

  // --- KIM___ANSPRECHPARTNER ---
  static async getKimAnsprechpartner(): Promise<KimAnsprechpartner[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_ANSPRECHPARTNER}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimAnsprechpartnerEntry(id: string): Promise<KimAnsprechpartner | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_ANSPRECHPARTNER}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimAnsprechpartnerEntry(fields: KimAnsprechpartner['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_ANSPRECHPARTNER}/records`, { fields });
  }
  static async updateKimAnsprechpartnerEntry(id: string, fields: Partial<KimAnsprechpartner['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_ANSPRECHPARTNER}/records/${id}`, { fields });
  }
  static async deleteKimAnsprechpartnerEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_ANSPRECHPARTNER}/records/${id}`);
  }

  // --- KIM___HOWTO ---
  static async getKimHowto(): Promise<KimHowto[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_HOWTO}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimHowtoEntry(id: string): Promise<KimHowto | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_HOWTO}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimHowtoEntry(fields: KimHowto['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_HOWTO}/records`, { fields });
  }
  static async updateKimHowtoEntry(id: string, fields: Partial<KimHowto['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_HOWTO}/records/${id}`, { fields });
  }
  static async deleteKimHowtoEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_HOWTO}/records/${id}`);
  }

  // --- KIM___FIRMEN ---
  static async getKimFirmen(): Promise<KimFirmen[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_FIRMEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimFirmenEntry(id: string): Promise<KimFirmen | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_FIRMEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimFirmenEntry(fields: KimFirmen['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_FIRMEN}/records`, { fields });
  }
  static async updateKimFirmenEntry(id: string, fields: Partial<KimFirmen['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_FIRMEN}/records/${id}`, { fields });
  }
  static async deleteKimFirmenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_FIRMEN}/records/${id}`);
  }

  // --- KIM___BERICHTE ---
  static async getKimBerichte(): Promise<KimBerichte[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_BERICHTE}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimBerichteEntry(id: string): Promise<KimBerichte | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_BERICHTE}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimBerichteEntry(fields: KimBerichte['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_BERICHTE}/records`, { fields });
  }
  static async updateKimBerichteEntry(id: string, fields: Partial<KimBerichte['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_BERICHTE}/records/${id}`, { fields });
  }
  static async deleteKimBerichteEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_BERICHTE}/records/${id}`);
  }

  // --- KIM___TEMPLATES ---
  static async getKimTemplates(): Promise<KimTemplates[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_TEMPLATES}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimTemplate(id: string): Promise<KimTemplates | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_TEMPLATES}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimTemplate(fields: KimTemplates['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_TEMPLATES}/records`, { fields });
  }
  static async updateKimTemplate(id: string, fields: Partial<KimTemplates['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_TEMPLATES}/records/${id}`, { fields });
  }
  static async deleteKimTemplate(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_TEMPLATES}/records/${id}`);
  }

  // --- KIM___AUFGABEN ---
  static async getKimAufgaben(): Promise<KimAufgaben[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_AUFGABEN}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimAufgabenEntry(id: string): Promise<KimAufgaben | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_AUFGABEN}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimAufgabenEntry(fields: KimAufgaben['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_AUFGABEN}/records`, { fields });
  }
  static async updateKimAufgabenEntry(id: string, fields: Partial<KimAufgaben['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_AUFGABEN}/records/${id}`, { fields });
  }
  static async deleteKimAufgabenEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_AUFGABEN}/records/${id}`);
  }

  // --- KIM___MITARBEITER ---
  static async getKimMitarbeiter(): Promise<KimMitarbeiter[]> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_MITARBEITER}/records`);
    return Object.entries(data).map(([id, rec]: [string, any]) => ({
      record_id: id, ...rec
    }));
  }
  static async getKimMitarbeiterEntry(id: string): Promise<KimMitarbeiter | undefined> {
    const data = await callApi('GET', `/apps/${APP_IDS.KIM_MITARBEITER}/records/${id}`);
    return { record_id: data.id, ...data };
  }
  static async createKimMitarbeiterEntry(fields: KimMitarbeiter['fields']) {
    return callApi('POST', `/apps/${APP_IDS.KIM_MITARBEITER}/records`, { fields });
  }
  static async updateKimMitarbeiterEntry(id: string, fields: Partial<KimMitarbeiter['fields']>) {
    return callApi('PATCH', `/apps/${APP_IDS.KIM_MITARBEITER}/records/${id}`, { fields });
  }
  static async deleteKimMitarbeiterEntry(id: string) {
    return callApi('DELETE', `/apps/${APP_IDS.KIM_MITARBEITER}/records/${id}`);
  }

}