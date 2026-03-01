export function generate_code() {
     const randomNumber = Math.floor(Math.random() * 1000);
     const code = randomNumber.toString().padStart(3, "0");

     return code;
}
