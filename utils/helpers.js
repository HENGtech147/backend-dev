// Generic helpers with no knowledge of the data model.
import mongoose from 'mongoose'

// Every response uses the same shape: { success, message, data } or { success, message }
export const ok = (res, status, message, data) =>
    res.status(status).json({ success: true, message, data })

export const fail = (res, status, message) =>
    res.status(status).json({ success: false, message })

// Look up a document by id. A malformed id gives null (so a 404) instead of a Mongoose CastError (a 500)
export const findDocById = (model, id) =>
    mongoose.isObjectIdOrHexString(id) ? model.findById(id) : null

export const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== ''

// "UI Design" -> "ui-design"
export const slugify = (name) =>
    name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Accepts a positive integer userId sent as a number or a numeric string; returns null otherwise
export const parseUserId = (value) => {
    if (value === undefined || value === null || value === '') return null
    const userId = Number(value)
    return Number.isInteger(userId) && userId > 0 ? userId : null
}
