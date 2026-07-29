// Joseph Garcia
// Warmup: Car Dealership Challenge

const inventory = [
  {
    vin: "1HGCM82633A123456",
    make: "Honda",
    model: "Accord",
    year: 2022,
    isRunning: true,
  },
  {
    vin: "1N4AL3AP5GC123457",
    make: "Nissan",
    model: "Altima",
    year: 2018,
    isRunning: true,
  },
  {
    vin: "1FAFP404X1F123458",
    make: "Ford",
    model: "Mustang",
    year: 2015,
    isRunning: false,
  },
  {
    vin: "1G1JC5244R7123459",
    make: "Chevrolet",
    model: "Malibu",
    year: 2020,
    isRunning: true,
  },
  {
    vin: "2T1BURHE5FC123460",
    make: "Toyota",
    model: "Corolla",
    year: 2017,
    isRunning: true,
  },
  {
    vin: "3C4PDCAB7ET123461",
    make: "Dodge",
    model: "Journey",
    year: 2014,
    isRunning: false,
  },
  {
    vin: "5NPE24AF4FH123462",
    make: "Hyundai",
    model: "Sonata",
    year: 2019,
    isRunning: true,
  },
  {
    vin: "KNAFX4A85E5123463",
    make: "Kia",
    model: "Forte",
    year: 2016,
    isRunning: true,
  },
  {
    vin: "JM1BL1V74C1123464",
    make: "Mazda",
    model: "Mazda3",
    year: 2012,
    isRunning: false,
  },
  {
    vin: "JHMFA16586S123465",
    make: "Honda",
    model: "Civic",
    year: 2008,
    isRunning: true,
  },
  {
    vin: "1C4RJFAG0FC123466",
    make: "Jeep",
    model: "Cherokee",
    year: 2021,
    isRunning: true,
  },
  {
    vin: "WBA3A5C55DF123467",
    make: "BMW",
    model: "328i",
    year: 2013,
    isRunning: false,
  },
  {
    vin: "WA1LFAFP7EA123468",
    make: "Audi",
    model: "Q5",
    year: 2018,
    isRunning: true,
  },
  {
    vin: "4T1BF1FK5GU123469",
    make: "Toyota",
    model: "Camry",
    year: 2023,
    isRunning: true,
  },
  {
    vin: "1GKS2BKC3FR123470",
    make: "GMC",
    model: "Yukon",
    year: 2016,
    isRunning: false,
  },
  {
    vin: "2C3KA53G76H123471",
    make: "Chrysler",
    model: "300",
    year: 2010,
    isRunning: true,
  },
  {
    vin: "3VWFE21C04M123472",
    make: "Volkswagen",
    model: "Jetta",
    year: 2006,
    isRunning: false,
  },
  {
    vin: "1FMCU0GX9FU123473",
    make: "Ford",
    model: "Escape",
    year: 2019,
    isRunning: true,
  },
  {
    vin: "JF1GPAA63D8123474",
    make: "Subaru",
    model: "Impreza",
    year: 2011,
    isRunning: false,
  },
  {
    vin: "YV1MS382X92123475",
    make: "Volvo",
    model: "S40",
    year: 2009,
    isRunning: true,
  },
];

// -----------------------------
// Part 1 - Display Inventory
// -----------------------------

function displayInventory() {
  console.log("CAR DEALERSHIP INVENTORY");
  console.log("========================");

  for (let i = 0; i < inventory.length; i++) {
    let runningStatus = "No";

    if (inventory[i].isRunning) {
      runningStatus = "Yes";
    }

    console.log(`VIN: ${inventory[i].vin}`);
    console.log(
      `${inventory[i].year} ${inventory[i].make} ${inventory[i].model}`
    );
    console.log(`Running: ${runningStatus}`);
    console.log("--------------------");
  }
}

// -----------------------------
// Part 2 - Inventory Statistics
// -----------------------------

function displayStatistics() {
  let runningVehicles = 0;
  let notRunningVehicles = 0;
  let oldestVehicle = inventory[0];
  let newestVehicle = inventory[0];

  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].isRunning) {
      runningVehicles++;
    } else {
      notRunningVehicles++;
    }

    if (inventory[i].year < oldestVehicle.year) {
      oldestVehicle = inventory[i];
    }

    if (inventory[i].year > newestVehicle.year) {
      newestVehicle = inventory[i];
    }
  }

  console.log("\nINVENTORY STATISTICS");
  console.log("====================");
  console.log(`Total vehicles: ${inventory.length}`);
  console.log(`Running vehicles: ${runningVehicles}`);
  console.log(`Not running vehicles: ${notRunningVehicles}`);
  console.log(
    `Oldest vehicle: ${oldestVehicle.year} ${oldestVehicle.make} ${oldestVehicle.model}`
  );
  console.log(
    `Newest vehicle: ${newestVehicle.year} ${newestVehicle.make} ${newestVehicle.model}`
  );
}

// -----------------------------
// Part 3 - Search Inventory
// -----------------------------

function searchInventory(searchTerm) {
  const lowerCaseSearch = searchTerm.toLowerCase();
  let matchFound = false;

  console.log(`\nSEARCH RESULTS FOR: ${searchTerm}`);
  console.log("==============================");

  for (let i = 0; i < inventory.length; i++) {
    const vin = inventory[i].vin.toLowerCase();
    const make = inventory[i].make.toLowerCase();
    const model = inventory[i].model.toLowerCase();

    if (
      vin.includes(lowerCaseSearch) ||
      make.includes(lowerCaseSearch) ||
      model.includes(lowerCaseSearch)
    ) {
      let runningStatus = "No";

      if (inventory[i].isRunning) {
        runningStatus = "Yes";
      }

      console.log(`VIN: ${inventory[i].vin}`);
      console.log(
        `${inventory[i].year} ${inventory[i].make} ${inventory[i].model}`
      );
      console.log(`Running: ${runningStatus}`);
      console.log("--------------------");

      matchFound = true;
    }
  }

  if (!matchFound) {
    console.log("No matching vehicles were found.");
  }
}

// -----------------------------
// Part 4 - Sold Car
// -----------------------------

function soldCar(vin) {
  const carIndex = inventory.findIndex(function (car) {
    return car.vin === vin;
  });

  if (carIndex === -1) {
    console.log("\nVehicle was not found.");
  } else {
    const soldVehicle = inventory[carIndex];

    inventory.splice(carIndex, 1);

    console.log(
      `\nSold and removed: ${soldVehicle.year} ${soldVehicle.make} ${soldVehicle.model}`
    );
    console.log(`Updated inventory total: ${inventory.length}`);
  }
}

// -----------------------------
// Function Calls
// -----------------------------

displayInventory();
displayStatistics();
searchInventory("Honda");
searchInventory("accord");
searchInventory("1hgcm82633a123456");
searchInventory("Tesla");
soldCar("1FAFP404X1F123458");
