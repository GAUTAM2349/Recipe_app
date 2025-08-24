const pool = {};

class UserRepo{

    async getUser(id, attributes=['name','email','bio','profile_picture','role','created_at','isBanned','updatedAt','createdAt']){
        const cols = attributes.join(',');
        const result = await pool.query(`SELECT ${cols} FROM users WHERE id = $1 `,[id]);
        return result.rows[0] || null;
    }

    async getFollowersCount(id){
        const result = await pool.query(`SELECT COUNT(*) AS count FROM follows WHERE followee_id = $1`,[id]);
        return parseInt(result.rows[0].count);
    }

    async getFollowingsCount(id){
        const result = await pool.query(`SELECT COUNT(*) AS count FROM follows WHERE follower_id = $1`,[id]);
        return parseInt(result.rows[0].count);
    }

    async updateUser(id, {name, bio, profile_picture}){
        const result = await pool.query(
            `UPDATE users 
            SET name = COALESCE($1, name)
            SET bio = COALESCE($2, bio),
            SET "profile_picture" = COALESCE($3, "profile_picture")
            WHERE id = ${id}
            RETURNING name, bio, profile_picture
            `
            ,[name, bio, profile_picture]
        )

        return result.rows[0];
    }


    
}

module.exports = new UserRepo();