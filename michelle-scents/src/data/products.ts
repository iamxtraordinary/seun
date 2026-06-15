import { Product } from "../context/CartContext";

const descriptions = [
  "A luxurious and captivating scent that leaves a lasting impression.",
  "An elegant blend of floral and woody notes, perfect for any occasion.",
  "Fresh, vibrant, and utterly irresistible. A modern classic.",
  "Deep, mysterious, and undeniably sophisticated.",
];

function getRandomPrice() {
  return Math.floor(Math.random() * (50000 - 10000 + 1) + 10000);
}

function getDesc() {
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

export const products: Product[] = [
  { id: "1", name: "Jo Malone 2", price: getRandomPrice(), image: "jo malone 2 1.webp", description: getDesc() },
  { id: "2", name: "Jo Malone 3", price: getRandomPrice(), image: "jo malone 3 1.webp", description: getDesc() },
  { id: "3", name: "Jo Malone Perfume", price: getRandomPrice(), image: "jo malone perfume 1.webp", description: getDesc() },
  { id: "4", name: "Perfume 1", price: getRandomPrice(), image: "perfume 1.webp", description: getDesc() },
  { id: "5", name: "Perfume 2", price: getRandomPrice(), image: "perfume 2.webp", description: getDesc() },
  { id: "6", name: "Perfume 3", price: getRandomPrice(), image: "perfume 3.webp", description: getDesc() },
  { id: "7", name: "Perfume 4", price: getRandomPrice(), image: "perfume 4.webp", description: getDesc() },
  { id: "8", name: "Prada Milano 3", price: getRandomPrice(), image: "Prada milano 3 1.webp", description: getDesc() },
  { id: "9", name: "Prada Milano", price: getRandomPrice(), image: "prada milano 3.webp", description: getDesc() },
  { id: "10", name: "Zara Perfume 2", price: getRandomPrice(), image: "zara perfume 2 1.webp", description: getDesc() },
  { id: "11", name: "Zara Perfume 3", price: getRandomPrice(), image: "zara perfume 3 1.webp", description: getDesc() },
];
