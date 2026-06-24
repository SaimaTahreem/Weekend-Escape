function findDestination() {

    let traveler =
        document.getElementById("traveler").value;

    let destination =
        document.getElementById("category").value;

    let result =
        document.getElementById("result");

    if(traveler === "" || destination === ""){
        result.innerHTML =
        "Please select all options.";
        return;
    }

    let recommendation = "";

    if(traveler === "couple" && destination === "beach"){
        recommendation = "Goa Beach";
    }
    else if(traveler === "friends" && destination === "adventure"){
        recommendation = "chickmagalur";
    }
    else if(traveler === "family" && destination === "mall"){
        recommendation = "Phoenix Marketcity, Bengaluru";
    }
    else if(traveler === "solo" && destination === "mountain"){
        recommendation = "Coorg Hills";
    }
    else if(traveler === "solo" && destination === "adventure"){
    recommendation = "Skandagiri Trek";
    }
    else if(traveler === "family" && destination === "adventure"){
    recommendation = "Wonderla";
    }
    else if(traveler === "family" && destination === "mall"){
    recommendation = "Lulu mall";
    }
    else if(traveler === "couple" && destination === "cafe"){
    recommendation = "One8 Commune, Bangalore";
    }
    else if(traveler === "friends" && destination === "beach"){
    recommendation = "Gokarna Beach";
    }
    else{
        recommendation = "No destination found for this Combination";
        
    }

    result.innerHTML =
    "<h3>Recommended Destination:</h3>" +
    recommendation;
}
  