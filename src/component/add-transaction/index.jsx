
import { Dialog ,Button, DialogHeader, DialogRoot, Input  , RadioGroup, Field, CloseButton} from "@chakra-ui/react";



export default function TransactionForm({onClose , isOpen}){
    return <Dialog.Root open={isOpen} 
    onOpenChange={(e) => {
        if (!e.open) onClose();
    }}>
        <form>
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
                        />
                    </Field.Root>
                    <Field.Root>
                        <Field.Label>Enter Amount </Field.Label>
                        <Input 
                        placeholder="Enter Transaction description"
                        name="amount"
                        type="number"
                        />
                    </Field.Root>
                    <RadioGroup.Root defaultValue="income">
  <RadioGroup.Item value="income">
    <RadioGroup.ItemHiddenInput />
    <RadioGroup.ItemIndicator />
    <RadioGroup.ItemText>
      Income
    </RadioGroup.ItemText>
  </RadioGroup.Item>

  <RadioGroup.Item value="expense">
    <RadioGroup.ItemHiddenInput />
    <RadioGroup.ItemIndicator />
    <RadioGroup.ItemText>
      Expense
    </RadioGroup.ItemText>
  </RadioGroup.Item>
</RadioGroup.Root>
                </Dialog.Body>
                <Dialog.Footer>
                    <Button mr={'4'} onClick={onClose}>Cancel</Button>
                    <Button>Add</Button>
                </Dialog.Footer>
            </Dialog.Content>
            </Dialog.Positioner>
        </form>

    </Dialog.Root>
}