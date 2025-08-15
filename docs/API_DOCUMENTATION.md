# API Documentation

This document provides comprehensive information about the API endpoints and data structures used in the Alma Frontend Assessment application.

## Base URL

For local development: `http://localhost:3000`

## Authentication

Currently, the API does not require authentication for development purposes. In a production environment, admin endpoints would be protected with appropriate authentication mechanisms.

## Endpoints

### Leads API

#### Get Leads

Retrieve a paginated list of leads with optional filtering and searching capabilities.

```http
GET /api/leads
```

##### Query Parameters

| Parameter | Type   | Required | Description                                           | Default | Example          |
| --------- | ------ | -------- | ----------------------------------------------------- | ------- | ---------------- |
| `search`  | string | No       | Filter leads by name (case-insensitive partial match) | -       | `search=john`    |
| `status`  | string | No       | Filter leads by status                                | -       | `status=Pending` |
| `page`    | number | No       | Page number for pagination (1-based)                  | 1       | `page=2`         |
| `limit`   | number | No       | Number of results per page                            | 10      | `limit=25`       |

##### Example Requests

```bash
# Get all leads (first page, 10 items)
GET /api/leads

# Search for leads with "john" in the name
GET /api/leads?search=john

# Get pending leads
GET /api/leads?status=Pending

# Get second page with 25 items per page
GET /api/leads?page=2&limit=25

# Combined filters
GET /api/leads?search=maria&status=Reached%20Out&page=1&limit=15
```

##### Response Format

```json
{
  "message": "Success",
  "data": [
    {
      "name": "Jorge Ruiz",
      "submittedAt": "02/02/2024, 2:45 PM",
      "status": "Pending",
      "country": "Mexico"
    }
  ],
  "totalCount": 241
}
```

##### Response Fields

| Field        | Type   | Description                                        |
| ------------ | ------ | -------------------------------------------------- |
| `message`    | string | Response status message                            |
| `data`       | Lead[] | Array of lead objects                              |
| `totalCount` | number | Total number of leads matching the filter criteria |

##### Status Codes

| Code | Description                            |
| ---- | -------------------------------------- |
| 200  | Success - leads retrieved successfully |
| 400  | Bad Request - invalid query parameters |
| 500  | Internal Server Error - server error   |

## Data Models

### Lead

Represents a potential client who has submitted an immigration assessment form.

```typescript
interface Lead {
  name: string;
  submittedAt: string;
  status: LeadStatus;
  country: string;
}
```

#### Lead Fields

| Field         | Type       | Required | Description                                                           | Example               |
| ------------- | ---------- | -------- | --------------------------------------------------------------------- | --------------------- |
| `name`        | string     | Yes      | Full name of the lead                                                 | "Jorge Ruiz"          |
| `submittedAt` | string     | Yes      | Timestamp when the form was submitted (MM/DD/YYYY, H:MM AM/PM format) | "02/02/2024, 2:45 PM" |
| `status`      | LeadStatus | Yes      | Current status of the lead                                            | "Pending"             |
| `country`     | string     | Yes      | Country of citizenship                                                | "Mexico"              |

### Lead Status

Enumeration of possible lead statuses.

```typescript
enum LeadStatus {
  Pending = "Pending",
  ReachedOut = "Reached Out",
  Approved = "Approved",
  Rejected = "Rejected",
}
```

#### Status Values

| Status        | Description                                  |
| ------------- | -------------------------------------------- |
| `Pending`     | Lead has been submitted but not yet reviewed |
| `Reached Out` | Team has contacted the lead                  |
| `Approved`    | Lead has been approved for services          |
| `Rejected`    | Lead has been rejected or declined services  |

## Pagination

The API uses offset-based pagination with the following behavior:

### Pagination Parameters

- `page`: 1-based page number
- `limit`: Number of items per page (1-100, default: 10)

### Pagination Calculation

```javascript
const offset = (page - 1) * limit;
const paginatedData = filteredData.slice(offset, offset + limit);
```

### Response Pagination Info

- `totalCount`: Total number of items matching the filters
- `data.length`: Number of items in current page
- Calculate total pages: `Math.ceil(totalCount / limit)`

### Example Pagination

For 241 total leads with `limit=10`:

- Page 1: items 1-10
- Page 2: items 11-20
- Page 25: items 241 (last page)

## Filtering

### Search Functionality

- **Field**: Searches the `name` field only
- **Type**: Case-insensitive partial match
- **Behavior**: Uses JavaScript `.includes()` method

```javascript
// Search implementation
if (search) {
  data = data.filter((lead) =>
    lead.name.toLowerCase().includes(search.toLowerCase())
  );
}
```

### Status Filtering

- **Field**: Exact match on `status` field
- **Values**: Must be one of the valid LeadStatus enum values
- **Case sensitivity**: Exact case match required

```javascript
// Status filter implementation
if (status) {
  data = data.filter((lead) => lead.status === status);
}
```

## Data Storage

### Current Implementation

- **Type**: Static JSON file
- **Location**: `app/api/leads/leads.json`
- **Format**: Array of Lead objects
- **Total records**: 241 sample leads

### Sample Data Structure

```json
[
  {
    "name": "Jorge Ruiz",
    "submittedAt": "02/02/2024, 2:45 PM",
    "status": "Pending",
    "country": "Mexico"
  },
  {
    "name": "Anand Jain",
    "submittedAt": "02/02/2024, 2:45 PM",
    "status": "Reached Out",
    "country": "Mexico"
  }
]
```

## Error Handling

### Error Response Format

```json
{
  "error": "Error message",
  "details": "Detailed error information (development only)"
}
```

### Common Error Scenarios

#### Invalid Page Parameter

```bash
GET /api/leads?page=0
# Returns: 400 Bad Request
```

#### Invalid Limit Parameter

```bash
GET /api/leads?limit=0
# Returns: 400 Bad Request
```

#### Invalid Status Filter

```bash
GET /api/leads?status=InvalidStatus
# Returns: 400 Bad Request
```

## Performance Considerations

### Response Times

- **Small datasets** (< 100 records): < 10ms
- **Full dataset** (241 records): < 50ms
- **With filtering**: Minimal impact (< 5ms additional)

### Optimization Notes

- Filtering and pagination happen in memory
- No database queries or external API calls
- Response size scales with `limit` parameter

## Future Enhancements

### Planned API Improvements

1. **Authentication**: JWT-based auth for admin endpoints
2. **Rate limiting**: Prevent API abuse
3. **Sorting**: Support for multi-field sorting
4. **Advanced filtering**: Date ranges, multiple status filters
5. **Database integration**: Replace JSON files with proper database
6. **Validation**: Request parameter validation middleware
7. **Caching**: Redis caching for frequently accessed data

### Additional Endpoints (Future)

```http
POST /api/leads          # Create new lead
PUT /api/leads/:id       # Update lead status
DELETE /api/leads/:id    # Delete lead
GET /api/leads/:id       # Get single lead details
GET /api/leads/stats     # Get lead statistics
```

---

For questions about API usage or to report issues, please refer to the main project documentation or contact the development team.
