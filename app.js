const prompt = require("prompt-sync")({ sigint: true });

const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const Customer = require("./models/customer.js");

let running = true;

console.log('Welcome to the CRM')

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_SERVER);

    while (running) {
        const render = prompt(
          "What would you like to do? \n1. Create a customer \n2. View all customers \n3. Update a customer \n4. Delete a customer \n5. Quit \n"
        );

      if (render === "1") {
        const name = prompt("Enter customer name: ");
        const age = prompt("Enter customer age: ");
        await createCustomer(name, age);
        console.log("Customer created");
      }
      else if (render === "2") {
        await viewCustomers();
      }
      else if (render === "3") {
        const id = prompt("enter customer id: ");
        const newName = prompt("enter new name: ");
        const newAge = prompt("enter new age: ");
        await updateCustomer(id, newName, newAge);
      }
      else if (render === "4") {
        const id = prompt("which customer would you like do delete? ");
        await deleteCustomer(id);
      }
      else if (render === "5") {
        console.log("exiting...");
        running = false;
        // mongoose.disconnect();
        mongoose.connection.close();
      }
    }
  } catch (err) {
    console.error(err);
  };
};

const createCustomer = async (newName, newAge) => {
  const customer = Customer.create({
    name: newName,
    age: newAge,
  });
};

const viewCustomers = async () => {
  const customers = await Customer.find({});
  console.log(customers);
};

const updateCustomer = async (customerId, newName, newAge) => {
  const updatedCustomer = await Customer.findByIdAndUpdate(
    customerId,
    { name: newName, age: newAge },
    { new: true }
  );
  console.log("customer updated:", updatedCustomer);
};

const deleteCustomer = async (id) => {
  const customer = await Customer.findById(id);
  const deleteResponse = await customer.deleteOne();
  console.log(deleteResponse);
};

main();
