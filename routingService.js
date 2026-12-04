"use strict";

async function getRoute(lon1, lat1, lon2, lat2){

  //Create the OSRM URL
  let url = "https://routing.openstreetmap.de/routed-car/route/v1/dummy/"
  + lon1 + "," + lat1 + ";"
  + lon2 + "," + lat2
  + "?geometries=geojson";

  //Send request
  let response = await fetch(url);

  //Read JSON response
  let json = await response.json();

  //Check if a route was found
  if (json.code !== "Ok" || !json.routes || json.routes.length ===0){
    throw new Error("No route found");
  }

  //Returen route data
  return json.routes[0];
}

  
