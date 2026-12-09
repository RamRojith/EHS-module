import { useMemo, useState } from 'react';
import { RotateCcw, Search, UserRound } from 'lucide-react';
import type { Incident, Severity } from '@/data/types';
import { BODY_REGIONS, BODY_REGION_LABEL, incidentAnatomyNodeIds, incidentRegions, injuryPartsOf, type BodyRegionId } from '@/data/bodyMap';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DataTable, type Column } from '@/components/common/DataTable';
import { Input, Label } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { formatDate, formatNumber } from '@/lib/format';
import { FullBodySvg } from './FullBodySvg';

const SEVERITIES: Severity[] = ['Critical', 'High', 'Medium', 'Low'];

interface BodyInjuryExplorerProps {
  incidents: Incident[];
  unitCode: (unitId: string) => string;
  onOpenIncident: (incident: Incident) => void;
}

export function BodyInjuryExplorer({ incidents, unitCode, onOpenIncident }: BodyInjuryExplorerProps) {
  const [selectedRegion, setSelectedRegion] = useState<BodyRegionId | null>(null);
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [severity, setSeverity] = useState<'ALL' | Severity>('ALL');

  const recordsByRegion = useMemo(() => {
    const map = new Map<BodyRegionId, Incident[]>();
    for (const incident of incidents) {
      const regionIds = new Set<BodyRegionId>([
        ...incidentRegions(incident),
        ...incidentAnatomyNodeIds(incident).filter((id): id is BodyRegionId => BODY_REGIONS.some((region) => region.id === id)),
      ]);
      for (const regionId of regionIds) {
        const rows = map.get(regionId) ?? [];
        if (!rows.some((row) => row.id === incident.id)) rows.push(incident);
        map.set(regionId, rows);
      }
    }
    return map;
  }, [incidents]);

  const counts = useMemo(
    () => new Map(BODY_REGIONS.map((region) => [region.id, recordsByRegion.get(region.id)?.length ?? 0])),
    [recordsByRegion],
  );
  const maxCount = Math.max(1, ...counts.values());
  const selectedRecords = selectedRegion ? recordsByRegion.get(selectedRegion) ?? [] : [];
  const departments = [...new Set(incidents.map((incident) => incident.department))].sort((a, b) => a.localeCompare(b));

  const filteredRecords = selectedRecords.filter((incident) => {
    const employee = employeeQuery.trim().toLowerCase();
    if (employee && !`${incident.reportedById} ${incident.reportedByName}`.toLowerCase().includes(employee)) return false;
    if (dateFrom && incident.date < dateFrom) return false;
    if (dateTo && incident.date > dateTo) return false;
    if (department !== 'ALL' && incident.department !== department) return false;
    if (severity !== 'ALL' && incident.severity !== severity) return false;
    return true;
  });

  const columns: Column<Incident>[] = [
    { key: 'incident', header: 'Incident ID', cell: (row) => <span className="font-medium text-ink-800">{row.incidentNo}</span>, sortValue: (row) => row.incidentNo, exportValue: (row) => row.incidentNo },
    { key: 'employeeId', header: 'Employee ID', cell: (row) => <span className="font-mono text-[10px]">{row.reportedById}</span>, sortValue: (row) => row.reportedById, exportValue: (row) => row.reportedById },
    { key: 'employeeName', header: 'Employee Name', cell: (row) => <span className="font-medium text-ink-800">{row.reportedByName}</span>, sortValue: (row) => row.reportedByName, exportValue: (row) => row.reportedByName },
    { key: 'department', header: 'Department / Unit', cell: (row) => <div><p>{row.department}</p><p className="text-[10px] text-ink-500">{unitCode(row.unitId)}</p></div>, sortValue: (row) => row.department, exportValue: (row) => row.department },
    { key: 'date', header: 'Incident Date', cell: (row) => formatDate(row.date), sortValue: (row) => row.date, exportValue: (row) => row.date },
    { key: 'part', header: 'Injured Body Part', cell: (row) => injuryPartsOf(row).join(', ') || '—', sortValue: (row) => injuryPartsOf(row).join(', '), exportValue: (row) => injuryPartsOf(row).join(', ') },
    { key: 'description', header: 'Injury Description', cell: (row) => <span className="block max-w-[240px] truncate" title={row.description}>{row.description}</span>, exportValue: (row) => row.description },
    { key: 'severity', header: 'Injury Severity', cell: (row) => <StatusBadge value={row.severity} size="xs" />, sortValue: (row) => row.severity, exportValue: (row) => row.severity },
    { key: 'status', header: 'Incident Status', cell: (row) => row.status, sortValue: (row) => row.status, exportValue: (row) => row.status },
    { key: 'action', header: '', align: 'right', cell: (row) => <Button size="sm" variant="ghost" onClick={(event) => { event.stopPropagation(); onOpenIncident(row); }}>View details</Button> },
  ];

  const clearFilters = () => {
    setEmployeeQuery('');
    setDateFrom('');
    setDateTo('');
    setDepartment('ALL');
    setSeverity('ALL');
  };

  return (
    <div className="space-y-4">
      <div className="mx-auto w-full max-w-[820px]">
        <FullBodySvg
          view="both"
          counts={counts}
          max={maxCount}
          selectedId={selectedRegion}
          onSelect={(id) => setSelectedRegion(id as BodyRegionId)}
        />
        <p className="mt-2 text-center text-xs text-ink-500">Select a numbered body region to show its incident records.</p>
      </div>

      <section aria-label="Incident records" className="border-t border-ink-200 pt-4">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-ink-900">
              {selectedRegion ? `${BODY_REGION_LABEL[selectedRegion]} incidents` : 'Incident records'}
            </h3>
            <p className="mt-0.5 text-xs text-ink-500">
              {selectedRegion
                ? `${formatNumber(filteredRecords.length)} of ${formatNumber(selectedRecords.length)} records in the current dashboard scope`
                : 'Click an anatomical region above to filter the records.'}
            </p>
          </div>
          {selectedRegion ? (
            <Button size="sm" variant="outline" onClick={() => setSelectedRegion(null)}>
              <RotateCcw className="mr-1 h-3.5 w-3.5" /> Clear body selection
            </Button>
          ) : null}
        </div>

        <div className="mb-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
          <div>
            <Label htmlFor="body-employee">Employee</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-400" />
              <Input id="body-employee" value={employeeQuery} onChange={(event) => setEmployeeQuery(event.target.value)} placeholder="ID or name" className="pl-8" />
            </div>
          </div>
          <div>
            <Label htmlFor="body-department">Department</Label>
            <Select id="body-department" value={department} onValueChange={setDepartment} options={[{ value: 'ALL', label: 'All departments' }, ...departments.map((value) => ({ value, label: value }))]} size="sm" />
          </div>
          <div>
            <Label htmlFor="body-date-from">From date</Label>
            <Input id="body-date-from" type="date" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="body-date-to">To date</Label>
            <Input id="body-date-to" type="date" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="body-severity">Severity</Label>
            <Select id="body-severity" value={severity} onValueChange={(value) => setSeverity(value as 'ALL' | Severity)} options={[{ value: 'ALL', label: 'All severities' }, ...SEVERITIES.map((value) => ({ value, label: value }))]} size="sm" />
          </div>
        </div>

        {selectedRegion && filteredRecords.length > 0 ? (
          <DataTable
            data={filteredRecords}
            columns={columns}
            rowKey={(row) => row.id}
            pageSize={8}
            onRowClick={onOpenIncident}
            searchable={false}
            showExport={false}
            emptyLabel="No incidents for this body region"
          />
        ) : selectedRegion ? (
          <div className="flex min-h-40 flex-col items-center justify-center rounded-lg border border-dashed border-ink-200 px-4 text-center">
            <UserRound className="mb-2 h-5 w-5 text-ink-400" />
            <p className="text-sm font-medium text-ink-800">No matching incidents</p>
            <p className="mt-1 text-xs text-ink-500">Adjust the filters or select another body region.</p>
          </div>
        ) : (
          <div className="flex min-h-32 items-center justify-center rounded-lg border border-dashed border-ink-200 px-4 text-center text-xs text-ink-500">
            Select a numbered body region to load incident records.
          </div>
        )}
        {selectedRegion ? <button type="button" onClick={clearFilters} className="mt-2 text-xs font-medium text-teal-700 hover:underline">Reset record filters</button> : null}
      </section>
    </div>
  );
}
