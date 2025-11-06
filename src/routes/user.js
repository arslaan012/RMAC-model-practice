const express = require('express')
const router = express.Router()
const {viewUser, updateUser, deleteUser, profileUser} = require('../controller/userController')
const { verify } = require('../middleware/verify')
const { authorize } = require('../middleware/authorize')

/**
 * @swagger
 * tags:
 *   name: User
 *   description: CRUD opreations for the user
 */


/**
 * @swagger
 * /user/readAll:
 *   get:
 *     summary: Read specific data from file
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: Key of object to read
 *     responses:
 *       200:
 *         description: Data fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Data found"
 *               data:
 *                 name: "user1"
 *                 email: "John"
 *       400:
 *         description: Missing query parameter
 *       404:
 *         description: Object not found
 */

router.get('/readAll', verify, authorize('admin'), viewUser)

/**
 * @swagger
 * /user/readProfile:
 *   get:
 *     summary: Get logged-in user's profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     description: Returns profile data of the authenticated user based on the JWT token.
 *     responses:
 *       200:
 *         description: User profile data fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "User data fetched"
 *               user:
 *                 id: 1
 *                 name: "John Doe"
 *                 email: "john@example.com"
 *       401:
 *         description: Token missing or invalid
 *       500:
 *         description: Server error
 */

router.get('/readProfile', verify, authorize('admin', 'user'), profileUser)


/**
 * @swagger
 * /user/update:
 *   put:
 *     summary: Update existing file data
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, name]
 *             properties:
 *               email:
 *                 type: string
 *                 example: user1
 *               name:
 *                 type: string
 *                 example: Updated Name
 *     responses:
 *       200:
 *         description: Data updated successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Data updated"
 *       400:
 *         description: Missing fields
 *       404:
 *         description: Object not found
 */
router.put('/update', verify, authorize('admin'), updateUser)


/**
 * @swagger
 * /user/delete:
 *   delete:
 *     summary: Delete data by key
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: Key to delete
 *     responses:
 *       200:
 *         description: Data deleted successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Deleted successfully"
 *       400:
 *         description: Object key missing
 *       404:
 *         description: Not found
 */
router.delete('/delete', verify, authorize('admin'), deleteUser)



module.exports = router