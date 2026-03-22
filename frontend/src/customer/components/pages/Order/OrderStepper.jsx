import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const steps = [
  { name: "Order Placed", description: "on Thu, 11 Jul", value: "PLACED" },
  {
    name: "Packed",
    description: "Item Packed in Dispatch Warehouse",
    value: "CONFIRMED",
  },
  { name: "Shipped", description: "by Mon, 15 Jul", value: "SHIPPED" },
  { name: "Arriving", description: "by 16 Jul - 18 Jul", value: "ARRIVING" },
  { name: "Arrived", description: "by 16 Jul - 18 Jul", value: "DELIVERED" },
];

const cancelStep = [
  { name: "Order Placed", description: "on Thu, 11 Jul", value: "PLACED" },
  {
    name: "Order Cancelled",
    description: "on Thu, 11 Jul",
    value: "CANCELLED",
  },
];

const currentStep = 2;

const OrderStepper = ({ orderStatus }) => {
  const [statusStep, setStatusStep] = useState(steps);

  useEffect(() => {
    if (orderStatus === "CANCELLED") {
      setStatusStep(cancelStep);
    } else {
      setStatusStep(steps);
    }
  }, [orderStatus]);

  return (
    <Box className="mx-auto my-10">
      {steps.map((step, index) => (
        <div key={index} className="flex px-4">
          <div className="flex flex-col items-center">
            <Box
              className={`w-8 h-8 rounded-full flex items-center justify-center
              ${
                index <= currentStep
                  ? "bg-gray-200 text-teal-500"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {step.value === orderStatus ? (
                <CheckCircleIcon />
              ) : (
                <FiberManualRecordIcon sx={{ fontSize: 12 }} />
              )}
            </Box>

            {index < steps.length - 1 && (
              <div
                className={`h-20 w-[2px] ${
                  index < currentStep 
                  ? "bg-emerald-300" 
                  : "bg-gray-300 text-gray-600"
                }`}
              ></div>
            )}
          </div>

          <div className="ml-2 w-full">
            <div
              className={`${
                step.value === orderStatus
                  ? "bg-primary-color p-2 text-white font-medium rounded-md -translate-y-3"
                  : ""
              } ${
                orderStatus === "CANCELLED" && step.value === orderStatus
                  ? "bg-red-500"
                  : ""
              } w-full`}
            >
              <p>{step.name}</p>

              <p
                className={`text-xs ${
                  step.value  === orderStatus ? "text-gray-200" : "text-gray-500"
                }`}
              >
                {step.description}
              </p> 
            </div>
            
          </div>  
        </div>
      ))}
    </Box>
  );
};

export default OrderStepper;
