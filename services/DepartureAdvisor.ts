export const DepartureAdvisor = {
  getRecommendation: () => {
    const hours = new Date().getHours();
    const trafficFactor = (hours >= 7 && hours <= 9) || (hours >= 16 && hours <= 18) ? 'High' : 'Low';
    const weatherScore = Math.random() > 0.3 ? 'Good' : 'Rainy';
    
    let recommendation = "Start Now";
    if (trafficFactor === 'High') recommendation = "Wait 2 hours (Traffic)";
    if (weatherScore === 'Rainy') recommendation = "Wait for rain to stop";
    
    return {
      traffic: trafficFactor,
      weather: weatherScore,
      recommendation
    };
  }
};
