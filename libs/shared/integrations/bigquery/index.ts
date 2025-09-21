import { BigQuery } from '@google-cloud/bigquery';

const bigquery = new BigQuery();
const datasetId = 'trip_planner_analytics';
const tableId = 'trip_events';

export async function trackEvent(event: any) {
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) return;
  try {
    await bigquery.dataset(datasetId).table(tableId).insert([event]);
  } catch (error) {
    console.error('Failed to track event to BigQuery:', error);
  }
}

export async function getTopDestinations() {
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) return [];
  const query = `SELECT destination, COUNT(destination) as count FROM 
${datasetId}.${tableId}
 GROUP BY destination ORDER BY count DESC LIMIT 10`;
  const [rows] = await bigquery.query(query);
  return rows;
}
