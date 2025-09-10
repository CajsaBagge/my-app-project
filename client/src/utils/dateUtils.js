
const todayDate = () => {

const today = new Date();

return today;

}

const oneWeekAgoDate = () => {

const today = todayDate();
const oneWeekAgoDate = new Date(today);

oneWeekAgoDate.setDate(oneWeekAgoDate.getDate() - 7);

return oneWeekAgoDate;

}
export const isNewProduct = (publishDate) => {

  const today = todayDate();
  
  const sevendaysago = oneWeekAgoDate();

  const productDate = new Date(publishDate);

  if (productDate >= sevendaysago && productDate <= today) {
    return true;
  } else {
    return false; 
  }
 }