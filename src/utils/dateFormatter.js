export const formatDate = (dateString) => {
  if (!dateString) return "";
  
  // TMDB date formats arrive as "YYYY-MM-DD"
  const [year, month, day] = dateString.split('-');
  return `${day}-${month}-${year}`;
};