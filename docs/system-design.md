# this is our system design in the server end

## the layers data flow

* action layer:
 direct export function. so that client can consume
 authorization (layer?) we will introduce it later.[AUTHORIZATION]
 call validation layer[VALIDATION]
  * service layer: (class)
   do the business logics and side effect on the data, if needed[BUSINESS-LOGIC]
    * repository layer: (class) [database layer](PRISMA-CALLING)
   return data or formatted db errors
  * dto layer in service layer, if needed[DTO]
 then activity log [introduce later](ACTIVITY)
handle service layer results in action layer
return final response to client

## Data flow between layers

### Action layer

```typescript
const validationResults = userValidation.validateCreate(data);

if (!validationResults.success) return validationResults.error;
```

### validation layer

create a specific validation layer for each entity like this

```typescript
class UserValidation extends BaseValidation<typeof UserInfoCreateSchema> {
 protected readonly schema = UserInfoCreateSchema;

 constructor() {
  super("UserValidation");
 }

 validateCreate(data: unknown) {
  return this.validateWithSchema("create", UserInfoCreateSchema, data);
 }

 validateUpdate(data: unknown) {
  return this.validateWithSchema("update", UserInfoUpdateSchema, data);
 }

 validateDelete(data: unknown) {
  return this.validateWithSchema("delete", UserInfoDeleteSchema, data);
 }
}

export const userValidation = new UserValidation();
```
