// Algorithm - providing set of rules/instructions passed to a computer 
// (or code we write) to achieve a specific outcome

// SPECIFIC OUTCOME - REGISTER USER

// ALGORITHM IS SIMPLIFIED AS:
// INPUT + ALGORITHM = OUTPUT

// input - coming from the user
// - email - oyedepokehinde2016@gmail.com
// - password = kenny
// - phone number = +2347065539202
// - username - kenny_92
// - date of birth - 1992-05-12

// we can different set of rules/instructions to achieve the set outcome
// 0. Check to confirm user submitted all required fields (spaces).
// 1. Validate the input - email format is valid (@gmail.com), password strength, etc.
// 2. Check if user with this email already exists - in the database.
// 3. Hash the password - increase the security of the password.
// 4. Store the user in the database.
// 5. Send a welcome email.

// output - user is registered successfully

// Variables are used to associate a name (the variable name) with a value (usually input from user), 
//    --- which can change during the algorithm .
// variable - act as a temporary storage for data in an algorithm process - 
// for reusable information - for example - email, password, username, etc.

// syntax - email_value_from_user = "oyedepokehinde2016@gmail.com"
// NOTE: email_value_from_user is the variable name
// and the value is "oyedepokehinde2016@gmail.com"

// password_input_from_user = "kenny"
// NOTE: password_input_from_user is the variable name
// and the value is "kenny"

// phone_number_value_from_user = +2347065539202
// NOTE: phone_number_value_from_user is the variable name
// and the value is +2347065539202

// updated set of rules/instructions with the use of the declared variables
// NOTE: all selective statements (conditional) - meaning each check will return either true or false
// NOTE: for the computer to execute the algorithm successfully, all checks must 
// return true

// NOTE: each of the selective statements (conditional) can return either true or false
// 0. Check to confirm user submitted all required fields 

// conditions
// IF - email_value_from_user IS NOT EMPTY
    // AND password_input_from_user IS NOT EMPTY
    // AND phone_number_value_from_user IS NOT EMPTY
    // AND username_value_from_user IS NOT EMPTY
    // AND date_of_birth_value_from_user IS NOT EMPTY

// THEN PROCEED TO NEXT STEP
    // 1. Validate the input - email_value_from_user format is valid (@gmail.com), password strength, etc.
    // conditions
    // IF email_value_from_user IS IN A VALID FORMAT
    // AND password_input_from_user MEETS THE REQUIRED STRENGTH

        // THEN PROCEED TO NEXT STEP
        // 2. Check if user with this email already exists - in the database
        // conditions
        // IF NO RECORD OF email_value_from_user EXISTS IN THE DATABASE

            // THEN PROCEED TO NEXT STEP
            // 3. Hash the password - increase the security of the password_input_from_user
            // conditions
            // IF password_input_from_user IS SUCCESSFULLY HASHED

                // THEN PROCEED TO NEXT STEP
                    // 4. Store the user in the database
                    // conditions
                    // IF THE USER DETAILS ARE SUCCESSFULLY STORED IN THE DATABASE

                        // THEN PROCEED TO NEXT STEP
                        // 5. Send a welcome email - says registeration successful
                        // conditions
                        // IF THE WELCOME EMAIL IS SUCCESSFULLY SENT TO email_value_from_user

                            // THEN OUTPUT - user is registered successfully
        // ELSE - condition failed - output an error message says - user with this email already exists
    // ELSE - output an error message says - email is invalid or password is weak
// ELSE - output an error message says - all input fields are required

// process that contributes to creating a variable
// - value type
// - different value types can be associated with a variable
// - string - any data or input wrapped in a quote ("" or '' or ``) - "hello world", "kenny_92", etc.
// - number - numeric value - can be both INTEGER AND FLOAT - 12345, 3.142, etc.
// - boolean - true or false - this is useful for conditional (selective statement or selection processing) checks -
//   --- e.g if email input is submitted by a user - true
// - array - collection of values - ["kenny_92", "hello world"]

// SPECIFIC OUTCOME - POST A BLOG

// ALGORITHM IS SIMPLIFIED AS:
// INPUT + ALGORITHM = OUTPUT

// input - coming from the user
// - author name - Oyedepo Kehinde
// - image - image.jpg
// - content - "This is my first blog post"
// - title - My First Blog Post
// - tags - [introduction, firstpost, blog]

// we can different set of rules/instructions to achieve the set outcome
// 0. check to confirm user submitted author name
// 1. check to confirm the image format is jpg or png
// 2. check if the user exist and if the user is allowed to post a blog
// 3. check to confirm the title is not empty
// 4. check to length of the content - minimum 100 words
// 5. check to confirm at least one tag is provided
// 6. check to confirm content is not empty
// 7. check to confirm image is uploaded successfully
// 8. store the blog post in the database

// output - blog post is published successfully