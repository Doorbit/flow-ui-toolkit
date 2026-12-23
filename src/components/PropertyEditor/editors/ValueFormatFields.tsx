import React from 'react';
import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { ValueFormat } from '../../../models/uiElements';

interface ValueFormatFieldsProps {
  format?: ValueFormat;
  onChange: (format: ValueFormat | undefined) => void;
}

/**
 * Anzeige-Format eines Werts (portal `ValueFormat`): Nachkommastellen 0–3, Präfix, Suffix.
 * Leere Angaben werden nicht geschrieben; ohne jede Angabe entfällt `format` ganz (Round-Trip bleibt stabil).
 */
const ValueFormatFields: React.FC<ValueFormatFieldsProps> = ({ format, onChange }) => {
  const update = (key: keyof ValueFormat, value: string | number | undefined) => {
    const next: ValueFormat = { ...(format || {}) };
    if (value === undefined || value === '') {
      delete next[key];
    } else {
      (next as Record<string, string | number>)[key] = value;
    }
    onChange(Object.keys(next).length > 0 ? next : undefined);
  };

  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Nachkommastellen</InputLabel>
        <Select
          label="Nachkommastellen"
          value={format?.decimals === undefined ? '' : String(format.decimals)}
          onChange={(e) => update('decimals', e.target.value === '' ? undefined : Number(e.target.value))}
        >
          <MenuItem value="">Automatisch</MenuItem>
          {[0, 1, 2, 3].map((n) => (
            <MenuItem key={n} value={String(n)}>{n}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField label="Präfix" size="small" sx={{ width: 110 }} value={format?.prefix || ''} onChange={(e) => update('prefix', e.target.value)} />
      <TextField label="Suffix" size="small" sx={{ width: 110 }} value={format?.suffix || ''} onChange={(e) => update('suffix', e.target.value)} />
    </Box>
  );
};

export default ValueFormatFields;
