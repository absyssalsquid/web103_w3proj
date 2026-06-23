import { pool } from '../config/database.js'

const getLocations = async (req, res) => {
    
    try {
        const selectQuery = 'SELECT * FROM locations'
        const results = await pool.query(selectQuery)
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getLocationById = async (req, res) => {
    const id  = req.params.id;
    // console.log('Fetching location with ID:', id);
    const query = `SELECT * FROM locations WHERE id = $1`
    try {
        const { rows } = await pool.query(query, [id])
        if (rows.length === 0) {
            res.status(404).json({ error: 'location not found' })
            return
        }
        res.status(200).json(rows[0])
    } catch (err) {
        console.error('Error fetching location by ID:', err)
        res.status(409).json({ error: err.message })
    }
}


export default {
    getLocations,
    getLocationById,
}
