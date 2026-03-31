export class AppError extends Error{
    public readonly statusCode: number;
    public readonly isoperational: boolean;
    public readonly details?: any;
    constructor(message:string,statusCode:number,isoperational = true,details?:any){

     super(message);
    this.statusCode = statusCode;
    this.isoperational = isoperational;
    this.details = details;
    Error.captureStackTrace(this);
    }
    
}

//not found error
export class NotFoundError extends AppError{
    constructor(message = "Resources not found"){
        super(message,404);
    }
}

//validation Error (use for joi/zod/react-hook-form validation errors)
export class ValidationError extends AppError{
    constructor(message = "Invalid request ",details?:any){
        super(message,400,true,details);
    }
}

// Authentication error
export class AuthError extends AppError{
    constructor(message = "Unauthorizes"){
        super(message, 401);
    }
}

// forbidden Error (for Insufficient permission)
export class forbiddenError extends AppError{
    constructor(message = "Forbidden access") {
        super(message,403);

    }
}

// Database Error (For MongoDB/postgres Errors)
export class DatabaseError extends AppError {
    constructor(message = "Database error",details?: any){
        super(message,500,true,details);
    }
}

// Rate limit Error (if user exceeds API limits)
export class RatelimitError extends AppError {
    constructor(message = "Too many requests,please try again") {
        super(message,429);
    }
}