import pg from 'pg';


const pool = new pg.Pool({
    user: 'postgres',          
    host: 'localhost',
    database: 'kibernum_movies', 
    password: 'jeje',   
    port: 5432,
});

// 1. Insertar un actor nuevo
export const insertActor = async (name, birthdate, nationality) => {
    const query = {
        text: 'INSERT INTO actors (name, birthdate, nationality) VALUES ($1, $2, $3) RETURNING *',
        values: [name, birthdate, nationality],
    };
    const result = await pool.query(query);
    return result.rows[0];
};

// 2. Actualizar birthdate por ID
export const updateActorBirthdate = async (id, birthdate) => {
    const query = {
        text: 'UPDATE actors SET birthdate = $2 WHERE id = $1 RETURNING *',
        values: [id, birthdate],
    };
    const result = await pool.query(query);
    return result.rows[0];
};

// 3. Eliminar actor por ID
export const deleteActorById = async (id) => {
    const query = {
        text: 'DELETE FROM actors WHERE id = $1 RETURNING *',
        values: [id],
    };
    const result = await pool.query(query);
    return result.rows[0];
};