/*Project 8: Smart Traffic Signal System
Features

Normal Traffic Signal

Emergency Vehicle Override

Pedestrian Crossing

Heavy Traffic Mode */
// let Ambulance = "yes";
// let FireTruck = "No";
// let police = "Yes";
// let emergencyVehicle = "No";
// let pedestrian = "Yes";
// let heavyTraffic = "No";

function checkSignal(emergencyVehicle, pedestrian,
    heavyTraffic) { //create a function checksignal so that we give three parameters 
    if (emergencyVehicle === "Yes") { //for decsion making we check conditon  if /else use
        return "Green Light IMMEDIATELY";
    }
    else if (pedestrian === "Yes") {
        return "RED LIGHT FOR VEHICLES";
    }
    else if (heavyTraffic === "Yes") {
        return "GREEN LIGHT LONGER";
    } else {
        return "NORMAL SIGNAL";
    }
}
//log the print and call the function checksignal with yes or no arguments we created pramaters because for that we can use global variable but in funtion we can resue the block that is why we inside function we the execute the code and giving paramters
console.log(checkSignal("yes", "No", "Yes"));



