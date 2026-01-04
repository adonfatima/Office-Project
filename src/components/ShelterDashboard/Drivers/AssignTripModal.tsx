import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import {
  useAssignADriverMutation,
  useGetActiveTransportsQuery,
} from "@/redux/features/shelter/selActiveTableApi";
import { toast } from "sonner";

interface AssignTripModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAssign: (requestId: string) => void;
  name: string;
  driverId: string;
}

export function AssignTripModal({
  open,
  name,
  driverId,
  onOpenChange,
  onAssign,
}: AssignTripModalProps) {
  const [selectedRequest, setSelectedRequest] = useState<string>("");
  const { data, isLoading } = useGetActiveTransportsQuery({
    limit: 50,
    page: 1,
  });
  const [assignDriver, { isLoading: isAssigning }] = useAssignADriverMutation();
  const handleAssign = async () => {
    console.log(selectedRequest);
    try {
      await assignDriver({
        id: selectedRequest,
        driverId: driverId,
      }).unwrap();
      onAssign(selectedRequest);
      toast.success("Driver assigned successfully!");
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to assign driver:", error);
      toast.error("Failed to assign driver");
    }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white border border-gray-200">
        <DialogHeader>
          <DialogTitle>Assign Trip to {name}</DialogTitle>
          <DialogDescription className="text-xs">
            Select a pending transport request to assign to this driver
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Available Transport Requests
          </label>

          <Select onValueChange={setSelectedRequest}>
            <SelectTrigger className="w-full cursor-pointer">
              <SelectValue placeholder="Select a pending request" />
            </SelectTrigger>
            <SelectContent>
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                data?.data.map((request) => (
                  <SelectItem key={request.id} value={request.id}>
                    {request.animalName}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        <DialogFooter className="">
          <div className="flex text-right justify-end gap-2  w-full ">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              className="bg-[#2E6FF3] text-white"
              disabled={!selectedRequest}
              onClick={handleAssign}
            >
              {isAssigning ? "Assigning..." : "Assign"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
