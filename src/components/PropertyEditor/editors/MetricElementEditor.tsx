import React from 'react';
import { Box, Divider, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import { MetricUIElement } from '../../../models/uiElements';
import ValueFormatFields from './ValueFormatFields';

interface MetricElementEditorProps {
  element: MetricUIElement;
  onUpdate: (element: MetricUIElement) => void;
}

/** Kennzahl der Ergebnisseite: Beschriftung, Wert (Feld-ID, Einheit, Format) und Hervorhebung. */
const MetricElementEditor: React.FC<MetricElementEditorProps> = ({ element, onUpdate }) => (
  <>
    <Typography variant="subtitle1" sx={{ mb: 1 }}>Kennzahl (View)</Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
      Zeigt einen Wert groß als Kachel. Aufeinanderfolgende Kennzahlen stehen in einer Reihe.
    </Typography>
    <Divider sx={{ mb: 2 }} />
    <TextField
      label="Beschriftung (Deutsch)" size="small" fullWidth sx={{ mb: 1 }}
      value={element.label?.de || ''}
      onChange={(e) => onUpdate({ ...element, label: { ...element.label, de: e.target.value } })}
    />
    <TextField
      label="Beschriftung (Englisch)" size="small" fullWidth sx={{ mb: 2 }}
      value={element.label?.en || ''}
      onChange={(e) => onUpdate({ ...element, label: { ...element.label, en: e.target.value } })}
    />
    <TextField
      label="Feld-ID (value)" size="small" fullWidth sx={{ mb: 2 }}
      helperText="Feld des Moduls oder Feldname einer eigenen Berechnung"
      value={element.value?.field_id?.field_name || ''}
      onChange={(e) => onUpdate({ ...element, value: { ...element.value, field_id: { field_name: e.target.value } } })}
    />
    <TextField
      label="Einheit (optional)" size="small" fullWidth sx={{ mb: 2 }}
      value={element.value?.unit || ''}
      onChange={(e) => {
        const value = { ...element.value, unit: e.target.value || undefined };
        if (!value.unit) delete value.unit;
        onUpdate({ ...element, value });
      }}
    />
    <Box sx={{ mb: 2 }}>
      <ValueFormatFields
        format={element.value?.format}
        onChange={(format) => {
          const value = { ...element.value, format };
          if (!format) delete value.format;
          onUpdate({ ...element, value });
        }}
      />
    </Box>
    <FormControl fullWidth size="small">
      <InputLabel>Hervorhebung</InputLabel>
      <Select
        label="Hervorhebung"
        value={element.emphasis || 'DEFAULT'}
        onChange={(e) => onUpdate({ ...element, emphasis: e.target.value as 'DEFAULT' | 'PRIMARY' })}
      >
        <MenuItem value="DEFAULT">Normal</MenuItem>
        <MenuItem value="PRIMARY">Hervorgehoben (groß, farbig)</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default MetricElementEditor;
