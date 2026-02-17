function showDay(dayId){

  const ids = [
    "roseDay","proposeDay","chocolateDay","teddyDay",
    "promiseDay","hugDay","kissDay","valentinesDay"
  ];

  ids.forEach(id => {
    document.getElementById(id).style.display = "none";
  });

  document.getElementById(dayId).style.display = "block";

 
  let dayName = "";

  if(dayId == "roseDay") dayName = "Today 7th February Rose Day 🌹🌹🌹";
  if(dayId == "proposeDay") dayName = "Today 8th February Propose Day 💍💍💍";
  if(dayId == "chocolateDay") dayName = "Today 9th February Chocolate Day 🍫🍫🍫";
  if(dayId == "teddyDay") dayName = "Today 10th February Teddy Day 🧸🧸🧸";
  if(dayId == "promiseDay") dayName = "Today 11th February Promise Day 🤝🤝🤝";
  if(dayId == "hugDay") dayName = "Today 12th February Hug Day 🤗🤗🤗";
  if(dayId == "kissDay") dayName = "Today 13th February Kiss Day 😘😘😘";
  if(dayId == "valentinesDay") dayName = "Today 14th February Valentine's Day ❤️❤️❤️";

  document.getElementById("dayText").innerText = dayName;
}
