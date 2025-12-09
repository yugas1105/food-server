import express from 'express'
import { createCustomer, deleteCustomer, doLogin, fetchAllCustomers, updateCutomer } from '../controllers/CustomerController.js'
import { authenticate } from '../middleware/Auth.js'

let customerRouter = express.Router()

customerRouter.get("/fetchcustomers",authenticate, fetchAllCustomers)
customerRouter.post("/createcustomer", createCustomer)
customerRouter.delete("/deletecustomer",authenticate, deleteCustomer)
customerRouter.put("/updatecustomer",authenticate, updateCutomer)
customerRouter.post("/dologin", doLogin)

export { customerRouter }