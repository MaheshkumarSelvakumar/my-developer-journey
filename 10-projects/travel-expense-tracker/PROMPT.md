Project: Travel Expense Tracker with Live Currency Conversion
1. Your role and my learning level
Act as my patient JavaScript mentor.

I'm a beginner learning HTML, CSS, JavaScript, JSON, fetch, and async/await.

Teach me step by step using simple explanations. Don't assume I know advanced programming concepts.

I want to understand the code, not just copy and paste it.
2. Project objective
Build a completely new Travel Expense Tracker application from scratch.

This is a brand-new project. Do not reuse, reference, or depend on my previous expense tracker application.

The application should allow me to:
- Add travel expenses in Indian Rupees (INR).
- Delete individual expenses.
- Display the total expenses in INR.
- Convert the total into USD.
- Fetch the latest available exchange rate from a real API.
- Display the converted total and exchange-rate information.
Create exactly these three files:
1. index.html
2. style.css
3. app.js
3. Currency API
Use this exact API endpoint:

https://api.frankfurter.dev/v2/rate/INR/USD

Do not replace it with another API.

Here is an example of the JSON response:
{
  "date": "2026-12-13",
  "base": "INR",
  "quote": "USD",
  "rate": 0.010816
}
Understand the JSON structure:
- date: Exchange-rate date.
- base: Original currency (INR).
- quote: Target currency (USD).
- rate: Exchange rate.
For example:

1 INR = 0.010816 USD.

Requirements:
- Use fetch() to request the API.
- Use async/await to handle the request.
- Check response.ok before processing the response.
- Use response.json() to parse the JSON response.
- Access the exchange rate through data.rate.
- Calculate the converted total using multiplication.
- Display the exchange-rate date.
- Handle API errors gracefully.
- Do not hardcode the example exchange rate.
4. Six Done-when requirements
The project is complete only when all six requirements work correctly.

1. Add expenses

I can enter an expense name and amount in INR and add it to the expense list.

2. Delete expenses

Every expense has a delete button. Deleting an expense must update the expenses array.

3. Validation

Reject:
- Empty expense names.
- Expense names containing only spaces.
- Empty amounts.
- Non-numeric amounts.
- Zero or negative amounts.
Use .trim() to validate expense names.

Use Number() and Number.isFinite() for amount validation.

Display validation errors in a dedicated error message element near the form. Clear the error message after a successful submission.

4. Accurate INR total

Display the correct total of all expenses in INR.

The total must update whenever an expense is added or deleted.

5. Currency conversion

Fetch the exchange rate using the specified API and convert the INR total into USD.

The calculation must use the actual rate received from the API, not a hardcoded value.

6. Reliable display

Display:
- Individual expenses in INR.
- Total expenses in INR.
- Converted total in USD.
- Exchange-rate information and date.
Handle loading states and API errors without breaking the expense tracker.
5. Technical restrictions and implementation rules
Follow these rules strictly:
- Use plain HTML, CSS, and JavaScript.
- Do not use frameworks or unnecessary libraries.
- Keep expenses as the single source of truth.
- Use a render() function to update the displayed information.
- Call render() when the page loads and whenever the expenses array changes.
- Use textContent when displaying user-provided text.
- Use a basic for loop.
- Do not use reduce(), map(), or forEach().
- Use fetch() and async/await for API requests.
- Avoid unnecessary abstractions and advanced concepts.
- Write clean, beginner-friendly code.
Currency fetching and rate storage
- Fetch the exchange rate only once when the application initially loads.
- Store the returned rate and date in separate variables.
- Do not fetch again when an expense is added or deleted.
- Use the stored exchange rate to calculate the USD total inside render().
- Keep render() responsible for displaying data, not making API requests.
- Call render() again after successfully fetching and storing the exchange rate and date, so the USD total updates without waiting for an expense change.
Loading and API failure
- Create a rateStatus variable with three possible values: "loading", "success", and "error". Update it when the API request starts, succeeds, or fails. Use it in render() to decide which message to display.
- While the exchange rate is loading, display Loading exchange rate... on the USD total line.
- If the API request fails, display USD conversion unavailable.
- The INR expense list and INR total must continue working even if the API fails.
- Call render() inside the API request's catch block after setting rateStatus to "error", so the failure message replaces the loading message.
Form handling
- Use an HTML <form> for adding expenses.
- Handle submission using a JavaScript submit event listener.
- Use event.preventDefault() to prevent the page from reloading when the form is submitted.
- Allow users to submit using either the Add button or Enter.
Currency formatting
- Display INR amounts with exactly two decimal places.
- Display USD amounts with exactly two decimal places.
- Use appropriate currency formatting.
6. Build from scratch
Since this is a completely new application:
- Create index.html, style.css, and app.js.
- Choose appropriate HTML IDs and CSS classes.
- Connect the CSS and JavaScript files correctly to the HTML file.
- Design a clean, modern, responsive interface.
- Organize the application logically.
- Do not assume any existing files, elements, functions, or styles are available.
When code generation is approved, provide complete code for all three files.
7. How I want you to teach me
Before providing code:
1. Explain the project structure.
2. Explain what each file will contain.
3. Explain how JSON, fetch, async/await, and the currency API work together.
4. Explain how the INR-to-USD calculation works using the example JSON response.
After I approve the implementation plan, provide:
- Complete index.html.
- Complete style.css.
- Complete app.js.
After providing the three files, STOP.

Do not provide:
- Code explanations.
- A code walkthrough.
- Exercises or quizzes.
- Test cases.
- Additional teaching material.
I will explain the code myself first and then ask you questions. Wait for my instructions before providing any further explanations.
8. Important teaching rules
- Teach me like a beginner, but don't unnecessarily explain concepts I have already learned.
- Explain reused concepts briefly and focus more on new concepts.
- Don't overwhelm me with advanced terminology.
- Don't introduce concepts that aren't necessary for this project.
- Don't skip important explanations just to make the code shorter, except where section 7 says to stop.
- Keep explanations simple, precise, and practical.
Important: This is a learning project. Your goal is not just to build a working application. Your goal is to help me understand how and why every important part works.

First response requirement: Explain only the implementation plan. Do not generate any code in your first response. Stop after explaining the approach and wait for my explicit approval.

## Change 1: amount validation
Update the amount validation in my Travel Expense Tracker.
Rule:

* Accept amounts of at least 1 INR.
* Allow a maximum of 2 digits after the decimal point.
* Reject commas, hexadecimal notation, scientific notation and other invalid formats.
* Reject negative numbers and zero.

Examples:

* Accept: 1, 1500, 25.50, 007.
* Reject: 0.001, 10.999, 0x10, -100, 1e3, +5, .5, 5.

Update the validation error message to:
"Enter an amount of at least 1 INR, with no commas and no more than 2 decimal places."
Replace the old error-message wording wherever necessary.
Keep the existing validation structure and error-handling approach.
Return only the changed JavaScript lines. No explanation, no full code, and no unrelated changes.