
  # Modern Portfolio Website

  This is a code bundle for Modern Portfolio Website. The original project is available at https://www.figma.com/design/JTn0Ty4OCdYl7AUj3S6OVU/Modern-Portfolio-Website.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
  ## Web3Forms setup

  To enable sending messages from the contact form via Web3Forms, create a `.env` or `.env.local` file at the project root and add your access key:

  ```
  VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
  ```

  Restart the dev server after adding the env file. If the env var is not set the form will fallback to the local "submitted" behavior.
  