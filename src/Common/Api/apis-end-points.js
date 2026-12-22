// this is our base url or machine api: VITE_API_BASE_URL at build time (e.g.
// in .env / .env.production, no trailing slash, no port), else the NBA server.
const baseURL = import.meta.env.VITE_API_BASE_URL || "http://192.168.18.243";
// this is our service URLs
const authenticationServiceURL = ":9020/ERM_Auth";
// Leftover WOF entries now point at the NBA services (as in NBA_MAIN):
// WOF_Search :9012 -> NBA_CustomerSearch :9025, WOF_Persist :9013 -> NBA_Persist :9023.
const findCustomerFromMisysServiceURL = ":9025/NBA_CustomerSearch";
const findCustomerAccountDetailsFromMisysServiceURL = ":9025/NBA_CustomerSearch";
const WriteOffServiceURL = ":9023/NBA_Persist";
const ApprovalsServiceURL = ":9022/NBA_Approval";
const reportsURL = ":9024/NBA_Reports";
const SetupFormsUrl = ":9021/NBA_Admin";
const downloadExcelURL = ":9024/ExcelReport";
const NBAApprovals = ":9022/NBA_Approval";
const NBAPersists = ":9023/NBA_Persist";
const findCustomerSeacrh = ":9025/NBA_CustomerSearch";

// this is our final Apis
const authenticationApi = baseURL + authenticationServiceURL;
const findCustomerFromMisysApi = baseURL + findCustomerFromMisysServiceURL;
const findCustomerAccountDetailsFromMisysApi =
  baseURL + findCustomerAccountDetailsFromMisysServiceURL;
const WriteOffApi = baseURL + WriteOffServiceURL;
const SetupFormApi = baseURL + SetupFormsUrl;
const ApprovalsApi = baseURL + ApprovalsServiceURL;
const reportsApi = baseURL + reportsURL;
const downloadExcelFile = baseURL + downloadExcelURL;
const NBAApprovalApi = baseURL + NBAApprovals;
const NBAPersistApi = baseURL + NBAPersists;
const searchMysisCustomer = baseURL + findCustomerSeacrh;

export {
  authenticationApi,
  findCustomerFromMisysApi,
  findCustomerAccountDetailsFromMisysApi,
  WriteOffApi,
  ApprovalsApi,
  reportsApi,
  SetupFormApi,
  downloadExcelFile,
  NBAApprovalApi,
  NBAPersistApi,
  searchMysisCustomer,
};