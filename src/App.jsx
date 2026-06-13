import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Box, Button, Container, Flex, HStack } from "@chakra-ui/react"
import Main from './component/main'

function App() {
  
  return (
    <Container bg={"blue.100"} maxW={"container.3xl"} height={"100vh"} p={"0"}>
      <Flex height={"full"}>
        <Box height={"full"} flex={5} w={["100%", "100%", "80%", "70%", "60%"]}> 
          <Main />
        </Box>
      </Flex>

    </Container>
  )

  
}

export default App
