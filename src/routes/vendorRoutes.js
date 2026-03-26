import express from 'express'
//  .. means go up one folder — from routes/ up to src/, then into services/
import vendorService from '../services/vendorService.js'

const router =express.Router()

// A function for getting the list from vendor service
// Const = Value can't be reassigned
router.get('/vendors', (req, res) =>{
    const vendor = vendorService.getAllVendors()
    res.json(vendor)
})

export default router