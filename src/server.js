const express = require('express')
const dotenv = require('dotenv')

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const authRouter = require('./routes/auth')
const userRouter = require('./routes/user')

const app = express()

dotenv.config()
app.use(express.json())

const PORT = process.env.PORT

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CRUD api',
      version: '0.0.1',
      description: 'API for CRUD operations with Authentication',
    },

    tags: [
      { name: "User", description: "CRUD operations for user endpoints" },
      { name: "Auth", description: "Authentication endpoints" }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },

    security: [
      {
        bearerAuth: []
      }
    ]
  },

  apis: ['./src/routes/*.js']
};



const swaggerDocs = swaggerJsdoc(swaggerOptions)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs))


app.use("/auth", authRouter)
app.use("/user", userRouter)



app.listen(PORT|| 3000, () => {
    console.log("Server running on port", PORT)
})