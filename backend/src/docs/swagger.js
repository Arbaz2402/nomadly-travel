/**
 * NOMADLY Travel Platform — OpenAPI 3.0.3 Specification
 */

export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'NOMADLY Travel Platform REST API',
    version: '1.0.0',
    description: `
**NOMADLY** is a collaborative travel planner, expense splitter, and travel utilities platform.
This interactive Swagger documentation details all active API endpoints across:
- **Authentication & Profile** (Firebase Auth + JWT fallback, profile preferences)
- **Trip Planner Engine** (1–30 day route-ordered itinerary synthesis, overnight stays, inline refinement, activity swap, and export to My Journeys)
- **Currency & Cash Tools** (Live market FX rates, historical pair trends, and currency conversion)
- **My Journeys Workspace** (Trips CRUD, itinerary builder, multi-currency expenses, debt settlement, email reminders, Open-Meteo 7-day weather, collaborators, document vault, and activity logs)
- **Admin Governance** (Platform KPIs, user role/suspension management, and security audit logs)
    `,
    contact: {
      name: 'NOMADLY',
      url: 'https://nomadly-travel.netlify.app',
      email: 'support@nomadly.travel',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000/api/v1',
      description: 'Local Development Server',
    },
    {
      url: 'https://nomadly-travel.onrender.com/api/v1',
      description: 'Production Cloud API (Render)',
    },
  ],
  tags: [
    { name: 'Authentication & Profile', description: 'User authentication, profile settings, and demo login' },
    { name: 'Trip Planner Engine', description: '1–30 day route-ordered itinerary generation, refinement, activity swap, and export' },
    { name: 'Currency & Cash Tools', description: 'Live FX rates, historical pair trends, and currency conversion' },
    { name: 'My Journeys (Trips)', description: 'Collaborative trips, itinerary items, weather, expenses, settlements, collaborators, and documents' },
    { name: 'Admin Governance', description: 'User management, journey KPIs, and security audit logs' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT / Firebase ID Token',
      },
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Unauthorized access.' },
        },
      },
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          displayName: { type: 'string', example: 'Aarav Sharma' },
          email: { type: 'string', example: 'traveler@nomadly.travel' },
          role: { type: 'string', enum: ['customer', 'admin'] },
          isSuspended: { type: 'boolean', example: false },
          preferences: {
            type: 'object',
            properties: {
              currency: { type: 'string', example: 'INR' },
              notificationsEnabled: { type: 'boolean', example: true },
            },
          },
        },
      },
      Trip: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          title: { type: 'string', example: 'Wayanad, Coorg & Kabini Road Trip' },
          destination: { type: 'string', example: 'Coorg' },
          additionalDestinations: { type: 'array', items: { type: 'string' } },
          startDate: { type: 'string', format: 'date' },
          endDate: { type: 'string', format: 'date' },
          travelersCount: { type: 'integer', example: 4 },
          currency: { type: 'string', example: 'INR' },
          status: { type: 'string', enum: ['draft', 'upcoming', 'ongoing', 'completed', 'cancelled'] },
          budget: {
            type: 'object',
            properties: {
              totalBudget: { type: 'number', example: 85000 },
              currency: { type: 'string', example: 'INR' },
            },
          },
        },
      },
    },
  },
  paths: {
    // -------------------------------------------------------------
    // AUTHENTICATION & PROFILE
    // -------------------------------------------------------------
    '/auth/me': {
      get: {
        tags: ['Authentication & Profile'],
        summary: 'Get authenticated user profile',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'User profile retrieved' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/auth/profile': {
      put: {
        tags: ['Authentication & Profile'],
        summary: 'Update user profile & preferences',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  displayName: { type: 'string' },
                  phoneNumber: { type: 'string' },
                  preferences: {
                    type: 'object',
                    properties: {
                      currency: { type: 'string', example: 'INR' },
                      notificationsEnabled: { type: 'boolean' },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Profile updated successfully' },
        },
      },
    },
    '/auth/demo-login': {
      post: {
        tags: ['Authentication & Profile'],
        summary: 'Sign in with demo Traveler or Admin account',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  role: { type: 'string', enum: ['customer', 'admin'], example: 'customer' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Returns JWT token and user profile' },
        },
      },
    },

    // -------------------------------------------------------------
    // TRIP PLANNER ENGINE
    // -------------------------------------------------------------
    '/ai/generate-itinerary': {
      post: {
        tags: ['Trip Planner Engine'],
        summary: 'Generate or surgically refine a 1–30 day personalized itinerary',
        description: 'Generates a route-ordered itinerary anchored to departureCity and overnight stays, or refines an existing itinerary when currentItinerary + refinement are provided.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['destination'],
                properties: {
                  destination: { type: 'string', example: 'Wayanad, Coorg, Kabini' },
                  departureCity: { type: 'string', example: 'Bangalore' },
                  stayLocation: { type: 'string', example: 'Madikeri' },
                  days: { type: 'integer', minimum: 1, maximum: 30, example: 10 },
                  travelersCount: { type: 'integer', example: 4 },
                  budgetStyle: { type: 'string', enum: ['budget', 'moderate', 'luxury'], example: 'moderate' },
                  transportMode: { type: 'string', enum: ['car', 'cab', 'train_local', 'flight_cab', 'bike'], example: 'car' },
                  pace: { type: 'string', enum: ['relaxed', 'balanced', 'packed'], example: 'relaxed' },
                  foodPreference: { type: 'string', enum: ['any', 'veg', 'jain', 'nonveg', 'halal'], example: 'any' },
                  groupType: { type: 'string', enum: ['solo', 'couple', 'family_kids', 'friends', 'elderly'], example: 'family_kids' },
                  interests: { type: 'array', items: { type: 'string' }, example: ['sightseeing', 'food'] },
                  customPrompt: { type: 'string' },
                  refinement: { type: 'string' },
                  currentItinerary: { type: 'object', description: 'Existing itinerary JSON for surgical refinement' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Generated or refined itinerary with per-day stops, transit notes, and overnightStay recommendations' },
          503: { description: 'Refinement temporarily unavailable; existing plan preserved' },
        },
      },
    },
    '/ai/export-to-journey': {
      post: {
        tags: ['Trip Planner Engine'],
        summary: 'Export generated itinerary into My Journeys workspace',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  destination: { type: 'string' },
                  days: { type: 'array', items: { type: 'object' } },
                  travelersCount: { type: 'integer' },
                  estimatedTotalBudget: { type: 'number' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Journey workspace created and populated with itinerary items' },
        },
      },
    },
    '/ai/modify-activity': {
      post: {
        tags: ['Trip Planner Engine'],
        summary: 'Replace a single itinerary activity using natural-language instructions',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['userPrompt'],
                properties: {
                  destination: { type: 'string' },
                  currentActivity: { type: 'object' },
                  userPrompt: { type: 'string', example: 'Replace with a peaceful sunset café' },
                  dayTitle: { type: 'string' },
                  stayLocation: { type: 'string' },
                  existingActivities: { type: 'array', items: { type: 'string' } },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Replacement activity suggestion' },
        },
      },
    },

    // -------------------------------------------------------------
    // CURRENCY & CASH TOOLS
    // -------------------------------------------------------------
    '/currency/rates': {
      get: {
        tags: ['Currency & Cash Tools'],
        summary: 'Get live exchange rates for a base currency',
        parameters: [
          { name: 'base', in: 'query', schema: { type: 'string', default: 'USD' } },
          { name: 'refresh', in: 'query', schema: { type: 'boolean', default: false } },
        ],
        responses: {
          200: { description: 'Live FX rates matrix' },
          400: { description: 'Invalid currency code' },
        },
      },
    },
    '/currency/pair': {
      get: {
        tags: ['Currency & Cash Tools'],
        summary: 'Get live currency pair quote and historical trend data',
        parameters: [
          { name: 'from', in: 'query', schema: { type: 'string', default: 'EUR' } },
          { name: 'to', in: 'query', schema: { type: 'string', default: 'INR' } },
          { name: 'range', in: 'query', schema: { type: 'string', enum: ['1d', '5d', '1mo', '1y'], default: '1mo' } },
          { name: 'refresh', in: 'query', schema: { type: 'boolean', default: false } },
        ],
        responses: {
          200: { description: 'Pair quote, inverseRate, changePercent, and chart history' },
        },
      },
    },
    '/currency/convert': {
      get: {
        tags: ['Currency & Cash Tools'],
        summary: 'Convert an amount between two currencies (GET)',
        parameters: [
          { name: 'amount', in: 'query', required: true, schema: { type: 'number', example: 100 } },
          { name: 'from', in: 'query', required: true, schema: { type: 'string', example: 'USD' } },
          { name: 'to', in: 'query', required: true, schema: { type: 'string', example: 'INR' } },
        ],
        responses: {
          200: { description: 'Converted amount and rate' },
        },
      },
      post: {
        tags: ['Currency & Cash Tools'],
        summary: 'Convert an amount between two currencies (POST)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['amount', 'from', 'to'],
                properties: {
                  amount: { type: 'number', example: 100 },
                  from: { type: 'string', example: 'USD' },
                  to: { type: 'string', example: 'INR' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Converted amount and rate' },
        },
      },
    },

    // -------------------------------------------------------------
    // MY JOURNEYS (TRIPS WORKSPACE)
    // -------------------------------------------------------------
    '/trips': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get user journeys',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'q', in: 'query', schema: { type: 'string' } },
          { name: 'status', in: 'query', schema: { type: 'string' } },
          { name: 'sort', in: 'query', schema: { type: 'string', enum: ['newest', 'date_desc'] } },
        ],
        responses: {
          200: { description: 'List of journeys and summary metrics' },
        },
      },
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Create a new journey',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Trip' },
            },
          },
        },
        responses: {
          201: { description: 'Journey created' },
        },
      },
    },
    '/trips/{id}': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get journey details',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Journey workspace data' },
          403: { description: 'Access denied' },
        },
      },
      put: {
        tags: ['My Journeys (Trips)'],
        summary: 'Update journey details, status, dates, or packing list',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Journey updated' },
        },
      },
      delete: {
        tags: ['My Journeys (Trips)'],
        summary: 'Delete a journey (Owner only)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Journey deleted' },
        },
      },
    },
    '/trips/{id}/itinerary': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get grouped daily itinerary & conflict warnings',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Grouped itinerary and warnings' } },
      },
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Add an activity to the itinerary',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 201: { description: 'Itinerary item added' } },
      },
    },
    '/trips/{id}/itinerary/{itemId}': {
      put: {
        tags: ['My Journeys (Trips)'],
        summary: 'Update an itinerary activity',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'itemId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Itinerary item updated' } },
      },
      delete: {
        tags: ['My Journeys (Trips)'],
        summary: 'Delete an itinerary activity',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'itemId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Itinerary item deleted' } },
      },
    },
    '/trips/{id}/itinerary/reorder': {
      patch: {
        tags: ['My Journeys (Trips)'],
        summary: 'Reorder itinerary activities',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Itinerary reordered' } },
      },
    },
    '/trips/{id}/expenses': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get trip expenses',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Expenses list and category breakdown' } },
      },
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Record a multi-currency trip expense',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 201: { description: 'Expense recorded' } },
      },
    },
    '/trips/{id}/expenses/{expenseId}': {
      put: {
        tags: ['My Journeys (Trips)'],
        summary: 'Update a trip expense',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'expenseId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Expense updated' } },
      },
      delete: {
        tags: ['My Journeys (Trips)'],
        summary: 'Delete a trip expense',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'expenseId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Expense deleted' } },
      },
    },
    '/trips/{id}/settlement': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get net balances and debt-minimized settlement plan',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Member balances and suggested settlement transfers' } },
      },
    },
    '/trips/{id}/settlement/settle': {
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Mark an expense share as settled or unsettled',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Settlement state updated' } },
      },
    },
    '/trips/{id}/settlement/notify': {
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Send a settlement reminder email with optional custom message',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['debtorEmail', 'amount'],
                properties: {
                  debtorName: { type: 'string' },
                  debtorEmail: { type: 'string', format: 'email' },
                  creditorName: { type: 'string' },
                  amount: { type: 'number', example: 1500 },
                  customMessage: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Reminder email dispatched' },
          400: { description: 'Missing email or invalid amount' },
        },
      },
    },
    '/trips/{id}/analytics': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get journey budget utilization and spending analytics',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Journey analytics summary' } },
      },
    },
    '/trips/{id}/weather': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get 7-day Open-Meteo weather forecast and packing alerts for trip destination',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'destination', in: 'query', schema: { type: 'string' } },
        ],
        responses: { 200: { description: '7-day forecast with rainAlert and coldAlert flags' } },
      },
    },
    '/trips/{id}/participants': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'List journey collaborators and pending invitations',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Participants list' } },
      },
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Invite a collaborator via email',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 201: { description: 'Invitation sent with pending status' } },
      },
    },
    '/trips/{id}/invitation/respond': {
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Accept or decline a journey invitation',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['action'],
                properties: {
                  action: { type: 'string', enum: ['accept', 'decline'] },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Invitation response recorded' } },
      },
    },
    '/trips/{id}/participants/{participantId}/resend': {
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Resend invitation email to a pending collaborator (Owner only)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'participantId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Invitation resent' } },
      },
    },
    '/trips/{id}/participants/{participantId}': {
      put: {
        tags: ['My Journeys (Trips)'],
        summary: 'Update collaborator role (Owner only)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'participantId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Collaborator role updated' } },
      },
      delete: {
        tags: ['My Journeys (Trips)'],
        summary: 'Remove a collaborator (Owner only)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'participantId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Collaborator removed' } },
      },
    },
    '/trips/{id}/leave': {
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Voluntarily leave a shared journey (non-owner)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Left journey' },
          400: { description: 'Owners cannot leave their own journey' },
        },
      },
    },
    '/trips/{id}/documents': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'List private journey documents',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Documents list' } },
      },
      post: {
        tags: ['My Journeys (Trips)'],
        summary: 'Upload a travel document (PDF or image)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 201: { description: 'Document uploaded' } },
      },
    },
    '/trips/{id}/documents/{docId}/download': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Download or preview a journey document',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'docId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Document payload' } },
      },
    },
    '/trips/{id}/documents/{docId}': {
      delete: {
        tags: ['My Journeys (Trips)'],
        summary: 'Delete a journey document',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'docId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Document deleted' } },
      },
    },
    '/trips/{id}/activity-logs': {
      get: {
        tags: ['My Journeys (Trips)'],
        summary: 'Get chronological activity log for a journey',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Activity logs' } },
      },
    },

    // -------------------------------------------------------------
    // ADMIN GOVERNANCE
    // -------------------------------------------------------------
    '/admin/overview': {
      get: {
        tags: ['Admin Governance'],
        summary: 'Admin dashboard metrics overview',
        description: 'Aggregates platform total users, journeys, tracked expenses, and vault documents. Requires admin role.',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Executive summary statistics' },
          403: { description: 'Admin access required' },
        },
      },
    },
    '/admin/users': {
      get: {
        tags: ['Admin Governance'],
        summary: 'List platform users',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'role', in: 'query', schema: { type: 'string', enum: ['customer', 'admin'] } },
        ],
        responses: { 200: { description: 'Paginated user accounts directory' } },
      },
    },
    '/admin/users/{id}/suspend': {
      put: {
        tags: ['Admin Governance'],
        summary: 'Toggle user suspension status',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'User suspension status updated' } },
      },
    },
    '/admin/users/{id}/role': {
      put: {
        tags: ['Admin Governance'],
        summary: 'Update a user role (customer / admin)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'User role updated' } },
      },
    },
    '/admin/audit-logs': {
      get: {
        tags: ['Admin Governance'],
        summary: 'List platform security audit logs',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Recent audit logs' } },
      },
    },
  },
};
