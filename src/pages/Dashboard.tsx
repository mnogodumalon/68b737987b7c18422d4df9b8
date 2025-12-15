import { useEffect, useState } from 'react';
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval, isPast, addDays } from 'date-fns';
import { de } from 'date-fns/locale';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  CalendarIcon,
  Users,
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Phone,
  Home,
  MapPin,
  Wifi,
  PlusCircle,
  TrendingUp,
  TrendingDown,
  FileText
} from 'lucide-react';
import { LivingAppsService, extractRecordId, createRecordUrl } from '@/services/livingAppsService';
import { APP_IDS } from '@/types/app';
import type {
  KimKundenInteraktionen,
  KimAufgaben,
  KimFirmen,
  KimAnsprechpartner,
  KimMitarbeiter,
  KimBerichte
} from '@/types/app';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Status-Mapping für visuelle Darstellung
const STATUS_LABELS = {
  in_planung: { label: 'Geplant', color: 'bg-blue-500' },
  aktuell: { label: 'Aktuell', color: 'bg-green-500' },
  abgeschlossen_archiv: { label: 'Abgeschlossen', color: 'bg-gray-500' },
  archiv: { label: 'Archiviert', color: 'bg-gray-400' }
};

const WIE_WO_LABELS = {
  per_telefon: { label: 'per Telefon', icon: Phone },
  im_haus: { label: 'im Haus', icon: Home },
  vor_ort: { label: 'vor Ort', icon: MapPin },
  remote: { label: 'remote', icon: Wifi }
};

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Data states
  const [interaktionen, setInteraktionen] = useState<KimKundenInteraktionen[]>([]);
  const [aufgaben, setAufgaben] = useState<KimAufgaben[]>([]);
  const [firmen, setFirmen] = useState<KimFirmen[]>([]);
  const [ansprechpartner, setAnsprechpartner] = useState<KimAnsprechpartner[]>([]);
  const [mitarbeiter, setMitarbeiter] = useState<KimMitarbeiter[]>([]);
  const [berichte, setBerichte] = useState<KimBerichte[]>([]);

  // Dialog state for new interaction
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    zweck: '',
    datum: format(new Date(), 'yyyy-MM-dd'),
    status: 'in_planung',
    wie_wo: 'per_telefon',
    kunde: '',
    text_1: ''
  });

  // Load data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [
        interaktionenData,
        aufgabenData,
        firmenData,
        ansprechpartnerData,
        mitarbeiterData,
        berichteData
      ] = await Promise.all([
        LivingAppsService.getKimKundenInteraktionen(),
        LivingAppsService.getKimAufgaben(),
        LivingAppsService.getKimFirmen(),
        LivingAppsService.getKimAnsprechpartner(),
        LivingAppsService.getKimMitarbeiter(),
        LivingAppsService.getKimBerichte()
      ]);

      setInteraktionen(interaktionenData);
      setAufgaben(aufgabenData);
      setFirmen(firmenData);
      setAnsprechpartner(ansprechpartnerData);
      setMitarbeiter(mitarbeiterData);
      setBerichte(berichteData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fehler beim Laden der Daten');
    } finally {
      setLoading(false);
    }
  };

  // Create new interaction
  const handleCreateInteraktion = async () => {
    try {
      const fields: KimKundenInteraktionen['fields'] = {
        zweck: formData.zweck,
        datum: formData.datum + 'T12:00', // Living Apps format!
        status: formData.status as any,
        wie_wo: formData.wie_wo as any,
        text_1: formData.text_1
      };

      // Add kunde if selected
      if (formData.kunde) {
        fields.kunde = createRecordUrl(APP_IDS.KIM_FIRMEN, formData.kunde);
      }

      await LivingAppsService.createKimKundenInteraktionenEntry(fields);

      // Reset form and close dialog
      setFormData({
        zweck: '',
        datum: format(new Date(), 'yyyy-MM-dd'),
        status: 'in_planung',
        wie_wo: 'per_telefon',
        kunde: '',
        text_1: ''
      });
      setDialogOpen(false);

      // Reload data
      await loadData();
    } catch (err) {
      alert('Fehler beim Erstellen der Interaktion: ' + (err instanceof Error ? err.message : 'Unbekannter Fehler'));
    }
  };

  // Calculate KPIs
  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const interaktionenThisMonth = interaktionen.filter(i => {
    if (!i.fields.datum) return false;
    try {
      const date = parseISO(i.fields.datum);
      return isWithinInterval(date, { start: monthStart, end: monthEnd });
    } catch {
      return false;
    }
  });

  const aufgabenOffen = aufgaben.filter(a => !a.fields.erledigt);
  const aufgabenUeberfaellig = aufgabenOffen.filter(a => {
    if (!a.fields.faellig) return false;
    try {
      return isPast(parseISO(a.fields.faellig));
    } catch {
      return false;
    }
  });

  const interaktionenAktuell = interaktionen.filter(i => i.fields.status === 'aktuell');
  const interaktionenGeplant = interaktionen.filter(i => i.fields.status === 'in_planung');

  // Status distribution for pie chart
  const statusDistribution = [
    { name: 'Geplant', value: interaktionen.filter(i => i.fields.status === 'in_planung').length },
    { name: 'Aktuell', value: interaktionen.filter(i => i.fields.status === 'aktuell').length },
    { name: 'Abgeschlossen', value: interaktionen.filter(i => i.fields.status === 'abgeschlossen_archiv').length },
    { name: 'Archiviert', value: interaktionen.filter(i => i.fields.status === 'archiv').length }
  ].filter(item => item.value > 0);

  // Interaction type distribution
  const typeDistribution = [
    { name: 'Telefon', value: interaktionen.filter(i => i.fields.wie_wo === 'per_telefon').length },
    { name: 'Im Haus', value: interaktionen.filter(i => i.fields.wie_wo === 'im_haus').length },
    { name: 'Vor Ort', value: interaktionen.filter(i => i.fields.wie_wo === 'vor_ort').length },
    { name: 'Remote', value: interaktionen.filter(i => i.fields.wie_wo === 'remote').length }
  ].filter(item => item.value > 0);

  // Timeline data (last 6 months)
  const timelineData = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    const monthStart = startOfMonth(date);
    const monthEnd = endOfMonth(date);

    const count = interaktionen.filter(int => {
      if (!int.fields.datum) return false;
      try {
        const intDate = parseISO(int.fields.datum);
        return isWithinInterval(intDate, { start: monthStart, end: monthEnd });
      } catch {
        return false;
      }
    }).length;

    return {
      monat: format(date, 'MMM', { locale: de }),
      anzahl: count
    };
  });

  // Get upcoming interactions (next 7 days)
  const upcomingInteraktionen = interaktionen
    .filter(i => {
      if (!i.fields.datum) return false;
      try {
        const date = parseISO(i.fields.datum);
        return isWithinInterval(date, { start: new Date(), end: addDays(new Date(), 7) }) &&
               (i.fields.status === 'in_planung' || i.fields.status === 'aktuell');
      } catch {
        return false;
      }
    })
    .sort((a, b) => {
      const dateA = a.fields.datum ? parseISO(a.fields.datum) : new Date(0);
      const dateB = b.fields.datum ? parseISO(b.fields.datum) : new Date(0);
      return dateA.getTime() - dateB.getTime();
    })
    .slice(0, 5);

  // Helper to get Firma name
  const getFirmaName = (firmaUrl: string | undefined) => {
    if (!firmaUrl) return '-';
    const firmaId = extractRecordId(firmaUrl);
    if (!firmaId) return '-';
    const firma = firmen.find(f => f.record_id === firmaId);
    return firma?.fields.name || '-';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Lade Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
          <p className="mt-4 text-gray-900 font-semibold">Fehler beim Laden</p>
          <p className="mt-2 text-gray-600">{error}</p>
          <Button onClick={loadData} className="mt-4">Erneut versuchen</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">KIM Dashboard</h1>
              <p className="text-gray-600 mt-2">Kundeninteraktionsmanagement - Übersicht</p>
            </div>

            {/* Action Button: New Interaction */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2">
                  <PlusCircle className="h-5 w-5" />
                  Neue Interaktion
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>Neue Kunden-Interaktion erstellen</DialogTitle>
                  <DialogDescription>
                    Erfassen Sie eine neue Kundeninteraktion im System.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="zweck">Zweck *</Label>
                    <Input
                      id="zweck"
                      value={formData.zweck}
                      onChange={(e) => setFormData({ ...formData, zweck: e.target.value })}
                      placeholder="z.B. Projektbesprechung, Support-Anfrage..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="datum">Datum *</Label>
                      <Input
                        id="datum"
                        type="date"
                        value={formData.datum}
                        onChange={(e) => setFormData({ ...formData, datum: e.target.value })}
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="status">Status *</Label>
                      <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="in_planung">Geplant</SelectItem>
                          <SelectItem value="aktuell">Aktuell</SelectItem>
                          <SelectItem value="abgeschlossen_archiv">Abgeschlossen</SelectItem>
                          <SelectItem value="archiv">Archiviert</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="wie_wo">Wie / Wo? *</Label>
                      <Select value={formData.wie_wo} onValueChange={(value) => setFormData({ ...formData, wie_wo: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="per_telefon">per Telefon</SelectItem>
                          <SelectItem value="im_haus">im Haus</SelectItem>
                          <SelectItem value="vor_ort">vor Ort</SelectItem>
                          <SelectItem value="remote">remote</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="kunde">Kunde</Label>
                      <Select value={formData.kunde} onValueChange={(value) => setFormData({ ...formData, kunde: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Kunde auswählen..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Kein Kunde</SelectItem>
                          {firmen.map(firma => (
                            <SelectItem key={firma.record_id} value={firma.record_id}>
                              {firma.fields.name || firma.fields.kd_nr || firma.record_id}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="notiz">Notiz</Label>
                    <Textarea
                      id="notiz"
                      value={formData.text_1}
                      onChange={(e) => setFormData({ ...formData, text_1: e.target.value })}
                      placeholder="Zusätzliche Informationen..."
                      rows={3}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Abbrechen
                  </Button>
                  <Button onClick={handleCreateInteraktion} disabled={!formData.zweck}>
                    Erstellen
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Interaktionen diesen Monat
              </CardTitle>
              <CalendarIcon className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{interaktionenThisMonth.length}</div>
              <div className="flex items-center mt-2 text-sm">
                {interaktionenThisMonth.length > interaktionen.length / 12 ? (
                  <>
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-green-600">Über Durchschnitt</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-gray-600">Normal</span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Aktuelle Interaktionen
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{interaktionenAktuell.length}</div>
              <p className="text-sm text-gray-600 mt-2">
                {interaktionenGeplant.length} geplant
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Offene Aufgaben
              </CardTitle>
              <Clock className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{aufgabenOffen.length}</div>
              {aufgabenUeberfaellig.length > 0 && (
                <div className="flex items-center mt-2">
                  <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">
                    {aufgabenUeberfaellig.length} überfällig
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Kunden & Partner
              </CardTitle>
              <Building2 className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{firmen.length}</div>
              <p className="text-sm text-gray-600 mt-2">
                {ansprechpartner.length} Ansprechpartner
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Timeline Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Interaktionen Verlauf</CardTitle>
              <CardDescription>Letzte 6 Monate</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="monat" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="anzahl" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Status-Verteilung</CardTitle>
              <CardDescription>Alle Interaktionen</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Type Distribution Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Interaktionsarten</CardTitle>
            <CardDescription>Verteilung nach Kommunikationskanal</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={typeDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upcoming Interactions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Anstehende Interaktionen</CardTitle>
            <CardDescription>Nächste 7 Tage</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingInteraktionen.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CalendarIcon className="mx-auto h-12 w-12 text-gray-300 mb-2" />
                <p>Keine anstehenden Interaktionen</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingInteraktionen.map((int) => {
                  const WieWoIcon = int.fields.wie_wo ? WIE_WO_LABELS[int.fields.wie_wo]?.icon : Phone;
                  return (
                    <div key={int.record_id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-shrink-0">
                        {WieWoIcon && <WieWoIcon className="h-6 w-6 text-blue-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900">
                          {int.fields.zweck || int.fields.zweck2 || 'Keine Beschreibung'}
                        </p>
                        <p className="text-sm text-gray-600">
                          {getFirmaName(int.fields.kunde)}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {int.fields.datum ? format(parseISO(int.fields.datum), 'dd. MMM yyyy', { locale: de }) : '-'}
                        </p>
                        {int.fields.status && (
                          <Badge className={`mt-1 ${STATUS_LABELS[int.fields.status]?.color || 'bg-gray-500'}`}>
                            {STATUS_LABELS[int.fields.status]?.label || int.fields.status}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mitarbeiter Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Mitarbeiter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-4">{mitarbeiter.length}</div>
              <div className="space-y-2 text-sm">
                {mitarbeiter.slice(0, 5).map(m => (
                  <div key={m.record_id} className="flex justify-between">
                    <span className="text-gray-700">{m.fields.name || '-'}</span>
                    <span className="text-gray-500">{m.fields.funktion || '-'}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Berichte Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Berichte
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-4">{berichte.length}</div>
              <p className="text-sm text-gray-600">
                Dokumentierte Interaktionen und Ergebnisse
              </p>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Zusammenfassung</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Gesamt Interaktionen:</span>
                  <span className="font-semibold">{interaktionen.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gesamt Aufgaben:</span>
                  <span className="font-semibold">{aufgaben.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Abgeschlossen:</span>
                  <span className="font-semibold">
                    {aufgaben.filter(a => a.fields.erledigt).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Erfolgsrate:</span>
                  <span className="font-semibold">
                    {aufgaben.length > 0
                      ? Math.round((aufgaben.filter(a => a.fields.erledigt).length / aufgaben.length) * 100)
                      : 0}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
