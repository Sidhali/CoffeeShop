import Espresso from './images/espresso.png';
import Latte from './images/latte.png';
import Coldbrew from './images/coldbrew.png';

const products = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Rich and bold espresso shot.',
    price: 2.99,
    image: Espresso,
  },
  {
    id: 2,
    name: 'Latte',
    description: 'Smooth espresso with steamed milk.',
    price: 3.99,
    image: Latte,
  },
  {
    id: 3,
    name: 'Cold Brew',
    description: 'Slow-steeped coffee served cold.',
    price: 4.49,
    image: Coldbrew,
  },
];

export default products;
