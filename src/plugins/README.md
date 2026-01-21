# Plugins

## Available Utilities

### `convertToIndianFormat`

Converts numbers from International format (or raw numbers) to Indian number format.


**Examples:**

```typescript
import { convertToIndianFormat } from 'number_fmt';

// Basic conversions
convertToIndianFormat("123456");        // "1,23,456"
convertToIndianFormat("1234567");       // "12,34,567"
convertToIndianFormat("12345678");      // "1,23,45,678"
convertToIndianFormat("123456789");     // "12,34,56,789"

// With existing commas (International format)
convertToIndianFormat("1,234,567");    // "12,34,567"
convertToIndianFormat("123,456");      // "1,23,456"
```


### `convertToInternationalFormat`

Converts numbers from Indian format (or raw numbers) to International number format.

**Examples:**

```typescript
import { convertToInternationalFormat } from 'number_fmt';

// Converting from Indian format
convertToInternationalFormat("1,00,000");        // "100,000"
convertToInternationalFormat("12,34,567");      // "1,234,567"
convertToInternationalFormat("1,00,00,000");    // "10,000,000"
convertToInternationalFormat("9,99,99,999");    // "99,999,999"

// Converting from raw numbers (no commas)
convertToInternationalFormat("100000");         // "100,000"
convertToInternationalFormat("1000000");        // "1,000,000"
convertToInternationalFormat("1234567");        // "1,234,567"
```
