import { Button, Flex, Heading, useDisclosure } from "@chakra-ui/react";
import Summary from "../summary";
import ExpenseView from "../expense-view";
import { useState } from "react";

export default function Main() {

   const [isOpen, setIsOpen] = useState(false);

const onOpen = () => setIsOpen(true);
const onClose = () => setIsOpen(false);
  return (
    <Flex textAlign={"center"} flexDirection={"column"} pr={"5"} pl={"5"}>
      <Flex alignItems={"center"} justifyContent={"space-between"} mt={"12"}>
        <Heading
          color={"blue.400"}
          display={["none", "block", "block", "block", "block"]}
        >
          Expense Tracker
        </Heading>
        <Flex alignItems={"center"}>
          <Button onClick={onOpen} bg={"blue.500"} color={"black"} ml={"4"} transition="all 0.2s"
  _hover={{
    bg: "blue.600",
    transform: "translateY(-2px)",
  }}>
            
            Add new Transaction
          </Button>
        </Flex>
      </Flex>
      <Summary isOpen={isOpen} onClose={onClose}/>
      <Flex
      w="full"
      alignItems={"flex-start"}
      justifyContent={"space-evenly"}
      flexDirection={["column" , "column" , "row" , "row"]}
      >
        <ExpenseView />
        <ExpenseView />

      </Flex>
    </Flex>
  );
}
