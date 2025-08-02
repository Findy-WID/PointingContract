import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";



const PointingModule = buildModule("PointingModule", (m) => {


 
 
  const pointingContract = m.contract("PointingContract" ,[]);
 

  return { pointingContract };
});

export default PointingModule;