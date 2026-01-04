import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "../ui/textarea";

interface UnfitReasonModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UnfitReasonModal({
  open,
  onOpenChange,
}: UnfitReasonModalProps) {
  return (
    <Dialog
      data-slot="unfit-reason-modal"
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-w-sm rounded-xl border p-5 border-[#E4E4E4] bg-white">
        <DialogHeader>
          <DialogTitle className="text-base">Reason for Unfit</DialogTitle>
          <DialogDescription className="text-sm">
            Explain why <span className="font-medium">Max</span> is unfit for
            transport
          </DialogDescription>
        </DialogHeader>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            Short Description
          </p>

          <Textarea
            className="h-20 bg-[#F8FAFC] border-[#E4E4E4]"
            placeholder="Enter a short description"
          />
        </div>

        {/* Footer */}
        <DialogFooter className="gap-2 sm:gap-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-[#2B4AE5] text-white" variant={"default"}>
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
