# LedgerLite secure coding standard

## Rule 1: Validate every input through Zod before it touches Prisma
Only parsed.data may reach a Prisma create, update or upsert. Never use
.passthrough() on a schema. Traces to: Project 1 Threat #5, SR-5,
TICKET-08. Step 3 will add the enforcing checks ledgerlite-no-zod-passthrough and
ledgerlite-no-raw-body-into-prisma.

## Rule 2: Every authorisation check goes through lib/auth.ts
Call assertOwnerOrAdmin() or requireAdmin(); never write an inline
ownership comparison in a route. Ownership failure returns 404, not 403.
Traces to: Project 1 Threats #1 and #2, SR-7. Step 3 will add the enforcing check
ledgerlite-no-inline-ownership-check.

## Rule 3: Money is integer cents, never a float
Every monetary Prisma field is an Int and every monetary Zod schema uses
.int(). Traces to: SR-9. Step 3 will add the enforcing check ledgerlite-money-field-requires-int.

## Rule 4: A lifecycle field needs a transition check, not just a type check
Read the current value and check the move is legal before writing.
Traces to: Project 1 Threat #4, SR-1, TICKET-04. Step 3 will add the advising check
ledgerlite-status-write-should-check-transition.

## Rule 5: Handle the database errors your write can actually produce
Where an upsert can race on another unique field, catch Prisma error
P2002 and recover. Traces to: Project 1 Threat #16, TICKET-12. Step 3 will add the advising check
by ledgerlite-upsert-without-p2002-handling.

