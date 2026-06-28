// Create an empty array to store all contacts
const contacts = [];

// Function to add a new contact to the contact book
function addContact(name, phone, email) {

  // Create a contact object with the provided details
  const contact = {
    name,
    phone,
    email,
  };

  // Add the contact object to the contacts array
  contacts.push(contact);

  // Display a success message
  console.log(`${name} added successfully`);
}

// Add 5 contacts to the contact book
addContact("Joshua", 984993993, "joshuaokoronkwo54@gmail.com");
addContact("Adim", 15367222, "adimsaviour54@gmail.com");
addContact("Kennedy", 989399993, "kennedy123@gmail.com");
addContact("Michael", 9896444, "michael13@gmail.com");
addContact("Nmeri", 559430303, "nmerijohnson22@gmail.com");

// Function to search for a contact by name
function searchContact(name) {

  // Use find() to return the first contact that matches the name
  return contacts.find((contact) => contact.name === name);
}

// Search for Kennedy and display the result
console.log(searchContact("Kennedy"));

// Function to list all contacts alphabetically
function listContact() {

  // Sort contacts by name in alphabetical order
  contacts.sort((a, b) => a.name.localeCompare(b.name));

  // Loop through the sorted contacts and display each one
  contacts.forEach((contact) => {
    console.log(contact);
  });
}

// Display all contacts in alphabetical order
listContact();