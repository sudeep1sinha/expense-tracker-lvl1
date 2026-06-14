import { GlobalContext } from "../../context/index"
import {
  Dialog,
  Button,
  Input,
  RadioGroup,
  Field,
  CloseButton,
} from "@chakra-ui/react";
import { useContext } from "react";

export default function TransactionForm({ onClose, isOpen }) {
  const { formData, setFormData, value, setValue , handleFormSubmit } = useContext(GlobalContext);

  function handleFormChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event){
    event.preventDefault();
    handleFormSubmit(formData)
  }

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
    >
      <form onSubmit={handleSubmit}>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header> add transaction</Dialog.Header>
            <Dialog.CloseTrigger asChild>
              <CloseButton />
            </Dialog.CloseTrigger>
            <Dialog.Body>
              <Field.Root>
                <Field.Label>Enter Description </Field.Label>
                <Input
                  placeholder="Enter Transaction description"
                  name="description"
                  type="text"
                  onChange={handleFormChange}
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Enter Amount </Field.Label>
                <Input
                  placeholder="Enter Transaction description"
                  name="amount"
                  type="number"
                  onChange={handleFormChange}
                />
              </Field.Root>
              <RadioGroup.Root mt="5" value={formData.type}
  onValueChange={(e) =>
    setFormData({
      ...formData,
      type: e.value,
    })
  }>
                <RadioGroup.Item value="income" _checked={{
      bg: "blue.50",
      borderColor: "blue.500",
      color: "blue.600",
    }}>
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator _checked={{
      bg: "green.500",
      borderColor: "green.500",
    }}/>
                  <RadioGroup.ItemText >Income</RadioGroup.ItemText>
                </RadioGroup.Item>

                <RadioGroup.Item value="expense" _checked={{
      bg: "red.50",
      borderColor: "red.500",
      color: "red.600",
    }}>
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator _checked={{
      bg: "red.500",
      borderColor: "red.500",
    }}/>
                  <RadioGroup.ItemText>Expense</RadioGroup.ItemText>
                </RadioGroup.Item>
              </RadioGroup.Root>
            </Dialog.Body>
            <Dialog.Footer>
              <Button mr={"4"} onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={onClose} type="submit">Add</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </form>
    </Dialog.Root>
  );
}
