//
//  This repository shall:
//  - Connect to the database (using the pool provided by the database.js)
// -  Perfrom the SQL querries to implement the bellow API
//
import {pool} from "../utils/database.js"

// const mysql = require('mysql2/promise')
// const pool = mysql.createPool({...})

// Get all articles
export async function getArticles() {
    // TODO
    
    const [rows] = await pool.query('select * from articles')
    return rows
}

// Get one article by ID
export async function getArticleById(id) {
    // TODO
    const articleID = parseInt(id, 10)
    if(isNaN(articleID)){
        throw new Error('Invalid article ID: must be an integer')
    }

    const [rows] = await pool.query(
        "select * from articles where id = ?", [articleID]
    )
    return rows[0]
}

// Create a new article
export async function createArticle(article) {
    // TODO
    //Get value
    const {title, content, journalist, category} = article

    //create and insert the value into articles
    const [result] = await pool.query(
        `Insert into articles
        (title, content, journalist, category) values
        (?,?,?,?)
        `, [title, content, journalist, category]
    )

    //Return to show what we have insert
    return {
        id: result.insertId,
        ...article,
    }
}

// Update an article by ID
export async function updateArticle(id, updatedData) {
    // TODO
    const {title, content, journalist, category} = updatedData

    const [result] = await pool.query(
        `update articles
         set title = ?,
            content = ?,
            journalist = ?,
            category = ?
        where id = ?
        `, [title, content, journalist, category, id]
    )

    if (result.affectedRows === 0){
        return null
    }

    return getArticleById(id)
}

// Delete an article by ID
export async function deleteArticle(id) {
    // TODO
    const [result] = await pool.query(`
            Delete from articles where id = ?
        `, [id]
    )

    return result.affectedRows > 0
}
