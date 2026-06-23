import { pool } from '../config/database.js'

const BASE_QUERY = `
    SELECT 
        events.*,
        locations.name AS location_name,
        locations.address AS location_address
    FROM events
    JOIN locations ON events.location_id = locations.id `
const QUERY_ORDER = ` ORDER BY start_timestamp ASC`

const getEvents = async (req, res) => {
    try {
        const query = BASE_QUERY
        const results = await pool.query(query)
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getEventById = async (req, res) => {
    const id  = req.params.id;
    console.log('Fetching event with ID:', id);

    const query = BASE_QUERY + `WHERE events.id = $1` + QUERY_ORDER

    try {
        const { rows } = await pool.query(query, [id])
        if (rows.length === 0) {
            res.status(404).json({ error: 'event not found' })
            return
        }
        res.status(200).json(rows[0])
    } catch (err) {
        console.error('Error fetching event by ID:', err)
        res.status(409).json({ error: err.message })
    }
}

const searchEvents = async (req, res) => {
    const { location_id } = req.query;

    const conditions = [];
    const values = [];

    if (location_id) {
        values.push(location_id);
        conditions.push(`location_id = $${values.length}`);
    }

    const whereClause = conditions.length
        ? `WHERE ${conditions.join(' AND ')}`
        : '';

    try {
        const result = await pool.query(
            BASE_QUERY + whereClause + QUERY_ORDER, values
        );
        res.json(result.rows);
    } catch (err) {
        console.error('⚠️ error fetching events', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export default {
    getEvents,
    getEventById,
    searchEvents
}
