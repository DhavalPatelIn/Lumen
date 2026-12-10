import { supabase } from '../lib/supabase';
import { slugify } from '../lib/slugify';

const LISTING_COLUMNS = [
  'id',
  '"Customer ID"',
  '"Company Name"',
  'Industry',
  '"Primary Contact First Name"',
  '"Primary Contact Last Name"',
  '"Email Primary"',
  'City',
  'Country',
  '"Support Level"',
  '"Customer Since"',
  '"Account Manager"',
].join(', ');

export function getDataSlug(row) {
  const title = row?.['Company Name'] || row?.company_name || '';
  return slugify(title) || `record-${row?.id ?? ''}`;
}

// GET: Fast listing payload (skips heavy text columns)
export const getDataRows = async () => {
  const { data, error } = await supabase
    .from('Data')
    .select(LISTING_COLUMNS)
    .order('id', { ascending: true });

  if (error) {
    console.error('Data API Error:', error.message);
    throw error;
  }

  return data ?? [];
};

// GET: Fetch a single Data row by id (full detail)
export const getDataRow = async (id) => {
  const { data, error } = await supabase
    .from('Data')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;

  return data;
};

// GET: Resolve slug with a light query, then load full row
export const getDataRowBySlug = async (slug) => {
  const { data, error } = await supabase
    .from('Data')
    .select('id, "Company Name"')
    .order('id', { ascending: true });

  if (error) {
    console.error('Data slug lookup error:', error.message);
    throw error;
  }

  const match = (data ?? []).find((row) => getDataSlug(row) === slug);
  if (!match) return null;

  return getDataRow(match.id);
};
