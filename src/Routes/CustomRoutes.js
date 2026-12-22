import { Route, Routes } from "react-router";
import React from "react";
// Rendered under App's "/NBASecurityAdmin/*" route, so these paths are relative
// to /NBASecurityAdmin: the role's first entry is the index (landing) page, and
// every item.path is a bare relative segment like "Admin/AddEditUsers".
const CustomRoutes = ({ RoutingData }) => {
  const IndexComponent = RoutingData ? RoutingData[0].component : null;
  return (
    <Routes>
      {RoutingData ? (
        <>
          <Route index element={<IndexComponent />} />
          {RoutingData.map((item, index) => (
            <Route key={index} path={item.path} element={<item.component />} />
          ))}
        </>
      ) : null}
    </Routes>
  );
};
export default CustomRoutes;
