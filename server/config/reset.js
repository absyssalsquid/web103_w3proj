import { pool } from './database.js'
import './dotenv.js'
import eventData from '../data/events.js'
import locationData from '../data/locations.js'

const createTables = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS events;
        DROP TABLE IF EXISTS locations;

        CREATE TABLE IF NOT EXISTS locations (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL UNIQUE,
            address VARCHAR(255) NOT NULL,
            image TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS events (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            location_id INT REFERENCES locations(id),
            sublocation VARCHAR(255) NULL,
            start_timestamp TIMESTAMPTZ NOT NULL,
            end_timestamp TIMESTAMPTZ NOT NULL,
            description TEXT NOT NULL,
            image TEXT NOT NULL
        );
    `

    try {
        await pool.query(createTableQuery)
        console.log('🎉 tables created successfully')
    } catch (err) {
        console.error('⚠️ error creating tables', err)
    }
}

const seedLocationsTable = async () => {
    for (const location of locationData) {
        const insertQuery = {
            text: 'INSERT INTO locations (name, address, image) VALUES ($1, $2, $3)'
        }
        const values = [location.name, location.address, location.image]

        try {
            await pool.query(insertQuery, values)
            console.log(`✅ ${location.name} added successfully`)
        } catch (err) {
            console.error('⚠️ error inserting location ' + location.name, err)
        }
    }
}

const seedEventsTable = async () => {
    for (const event of eventData) {
        const insertQuery = {
            text: 'INSERT INTO events (name, location_id, sublocation, start_timestamp, end_timestamp, description, image) VALUES ($1, $2, $3, $4, $5, $6, $7)'
        }

        const values = [
            event.name,
            event.location,
            event.sublocation,
            event.start_timestamp,
            event.end_timestamp,
            event.desc,
            event.image
        ]

        try {
            await pool.query(insertQuery, values)
            console.log(`✅ ${event.name} added successfully`)
        } catch (err) {
            console.error('⚠️ error inserting event ' + event.name, err)
        }
    }
}

const seedAll = async () => {
    await createTables()
    await seedLocationsTable()
    await seedEventsTable()
}

seedAll()