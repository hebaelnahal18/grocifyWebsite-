import Butter from '../../assets/butter.png'
import Strawberry from '../../assets/strawberry.png'
import Eggs from '../../assets/eggs.png'
import Cabbage from '../../assets/cabbage.png'
import Eggplant from '../../assets/eggplant.png'
import Shrimp from '../../assets/shrimp.png'
import Kiwi from '../../assets/kiwi.png'
import Capsicum from '../../assets/capsicum.png'
import Broccoli from '../../assets/broccoli.png'
import Yogurt from '../../assets/yogurt.png'
import Beef from '../../assets/beef.png'
import ChickenBreast from '../../assets/chicken-breast.png'
import Kale from '../../assets/kale.png'
import Cheese from '../../assets/cheese.png'
import CondensedMilk from '../../assets/condensed-milk.png'
import Salmon from '../../assets/salmon.png'
import Banana from '../../assets/banana.png'
import Milk from '../../assets/milk.png'
import Pineapple from '../../assets/pineapple.png'
import Tofu from '../../assets/tofu.png'
import Tilapia from '../../assets/tilapia.png'
import SliceCheese from '../../assets/slice-cheese.png'
import RicottaCheese from '../../assets/ricotta-cheese.png'
import Grapes from '../../assets/grapes.png'
import Lettuce from '../../assets/lettuce.png'
import { v4 as uuidv4 } from "uuid";



const products = [
    {
        id: uuidv4(),
        name: 'Strawberry',
        price: 30.0,
        category: 'Fruits',
        image: Strawberry
    },
    {
        id: uuidv4(),
        name: 'Butter',
        price: 35.0,
        category: 'Dairy',
        image: Butter
    },
    {
        id: uuidv4(),
        name: 'Eggs',
        price: 25.0,
        category: 'Dairy',
        image: Eggs
    },
    {
        id: uuidv4(),
        name: 'Cabbage',
        price: 30.0,
        category: 'Vegetables',
        image: Cabbage
    },
    {
        id: uuidv4(),
        name: 'Eggplant',
        price: 40,
        category: 'Vegetables',
        image: Eggplant
    },
    {
        id: uuidv4(),
        name: 'Shrimp',
        price: 500.0
        , category: 'SeaFood',
        image: Shrimp
    },
    {
        id: uuidv4(),
        name: 'Kiwi',
        price: 200.0,
        category: 'Fruits',
        image: Kiwi
    },
    {
        id: uuidv4(),
        name: 'Green Capsicum',
        price: 400.0,
        category: 'Vegetables',
        image: Capsicum
    },
    {
        id: uuidv4(),
        name: 'Broccoli',
        price: 150.0,
        category: 'Vegetables',
        image: Broccoli
    },
    {
        id: uuidv4(),
        name: 'Yogurt',
        price: 30.0,
        category: 'Dairy',
        image: Yogurt
    },
    {
        id: uuidv4(),
        name: 'Beef',
        price: 80.0,
        category: 'Meat',
        image: Beef
    },
    {
        id: uuidv4(),
        name: 'Chicken Breast',
        price: 120.0,
        category: 'Meat',
        image: ChickenBreast
    },
    {
        id: uuidv4(),
        name: 'Kale Leaves',
        price: 30.0,
        category: 'Vegetables',
        image: Kale
    },
    {
        id: uuidv4(),
        name: 'Mozzarella Cheese',
        price: 70.0,
        category: 'Dairy',
        image: Cheese
    },
    {
        id: uuidv4(),
        name: 'Condensed Milk',
        price: 50.0,
        category: 'Dairy',
        image: CondensedMilk
    },
    {
        id: uuidv4(),
        name: 'Salmon Filet ',
        price: 400.0,
        category: 'SeaFood',
        image: Salmon
    },
    {
        id: uuidv4(),
        name: 'Banana ',
        price: 30.0,
        category: 'Fruits',
        image: Banana
    },
    {
        id: uuidv4(),
        name: 'Milk Bottle (3)',
        price: 20.0,
        category: 'Dairy',
        image: Milk
    },
    {
        id: uuidv4(),
        name: 'PineApple',
        price: 100.0,
        category: 'Fruits',
        image: Pineapple
    },
    {
        id: uuidv4(),
        name: 'Tofu Cubes',
        price: 60.0,
        category: 'Dairy',
        image: Tofu
    },
    {
        id: uuidv4(),
        name: 'Tilapia Fish',
        price: 300.0,
        category: 'SeaFood',
        image: Tilapia
    },
    {
        id: uuidv4(),
        name: 'Slice Cheese',
        price: 250.0,
        category: 'Dairy',
        image: SliceCheese
    },
    {
        id: uuidv4(),
        name: 'Ricotta Cheese',
        price: 70.0,
        category: 'Dairy',
        image: RicottaCheese
    },
    {
        id: uuidv4(),
        name: 'Grapes',
        price: 30.0,
        category: 'Fruits',
        image: Grapes
    },
    {
        id: uuidv4(),
        name: 'Lettuce Leaf',
        price: 30.0,
        category: 'Vegetables',
        image: Lettuce
    },
];

export default products;