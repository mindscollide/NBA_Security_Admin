// Every action reads the login token from localStorage at request time, so
// these configs only name the RequestMethod. (A hard-coded WOF JWT and the
// unused _token fields were removed, as in NBA_MAIN.)
const authenticationRequestConfigs = {
  RequestMethod: "ServiceManager.Login",
};
const requestList = {
  RequestMethod: "ServiceManager.GetNewUserRequests",
};
const requestListCount = {
  RequestMethod: "ServiceManager.GetNewUserRequestsCount",
};
const saveuserrequest = {
  RequestMethod: "ServiceManager.SaveUserRequest",
};
const saveuserbysecurityadmin = {
  RequestMethod: "ServiceManager.SaveUser",
};
const rejectuserbysecurityadmin = {
  RequestMethod: "ServiceManager.RejectUserRequest",
};
const getalluserdataforadmin = {
  RequestMethod: "ServiceManager.GetAllUsersList",
};
const editUserDataForAdmin = {
  RequestMethod: "ServiceManager.EditUser",
};
const authenticationRefreshToken = {
  RequestMethod: "ServiceManager.RefreshToken",
};
const findCustomerFromMisysConfigs = {
  RequestMethod: "ServiceManager.FindCustomer",
};
const findCustomerAccountDetailsFromMisysConfigs = {
  RequestMethod: "ServiceManager.FindAccountDetails",
};
const addWriteOffConfigs = {
  RequestMethod: "ServiceManager.AddWriteOff",
};
const editWriteOffConfigs = {
  RequestMethod: "ServiceManager.EditWriteOff",
};
const deleteWriteOffConfigs = {
  RequestMethod: "ServiceManager.DeleteWriteOff",
};
const approvalsCountConfigs = {
  RequestMethod: "ServiceManager.FindApprovalCount",
};
const approvalsConfigs = {
  RequestMethod: "ServiceManager.FindApproval",
};
const viewApprovalHistoryConfigs = {
  RequestMethod: "ServiceManager.ViewApprovalHistory",
};
const saveApprovalsConfig = {
  RequestMethod: "ServiceManager.SaveApproval",
};
const viewWriteOff = {
  RequestMethod: "ServiceManager.ViewWriteOff",
};
const listOffWriteOff = {
  ListWriteOff: "ServiceManager.ListWriteOff",
  FindMyCases: "ServiceManager.FindMyCases",
};
const completeReportConfigs = {
  RequestMethod: "ServiceManager.ShowCompleteReport",
};
const creditPolicyReportConfigs = {
  RequestMethod: "ServiceManager.ShowCreditPolicyReport",
};
const balanceSheetReportConfigs = {
  RequestMethod: "ServiceManager.ShowBalanceSheetReport",
};
const GetSetupFormConfigs = {
  GetBorrowerType: "ServiceManager.GetBorrowerType",
  GetAdvanceClassification: "ServiceManager.GetAdvanceClassification",
  GetManagementUnit: "ServiceManager.GetManagementUnit",
  GetNatureofCharge: "ServiceManager.GetNatureofCharge",
  GetNatureOfSecurity: "ServiceManager.GetNatureOfSecurity",
  GetWOFReason: "ServiceManager.GetWOFReason",
  GetApprovalReason: "ServiceManager.GetApprovalReason",
  GetRejectionReason: "ServiceManager.GetRejectionReason",
  GetApprovalFlow: "ServiceManager.GetApprovalFlow",
  GetApprovalFlowForEdit: "ServiceManager.GetApprovalFlowForEdit",
};
const PostSetupFormConfigs = {
  AddBorrowerType: "ServiceManager.AddBorrowerType",
  UpdateBorrowerType: "ServiceManager.UpdateBorrowerType",
  DeleteBorrowerType: "ServiceManager.DeleteBorrowerType",
  AddAdvanceClassification: "ServiceManager.AddAdvanceClassification",
  UpdateAdvanceClassification: "ServiceManager.UpdateAdvanceClassification",
  DeleteAdvanceClassification: "ServiceManager.DeleteAdvanceClassification",
  AddManagementUnit: "ServiceManager.AddManagementUnit",
  UpdateManagementUnit: "ServiceManager.UpdateManagementUnit",
  DeleteManagementUnit: "ServiceManager.DeleteManagementUnit",
  AddNatureofCharge: "ServiceManager.AddNatureofCharge",
  UpdateNatureofCharge: "ServiceManager.UpdateNatureofCharge",
  DeleteNatureofCharge: "ServiceManager.DeleteNatureofCharge",
  AddNatureOfSecurity: "ServiceManager.AddNatureOfSecurity",
  UpdateNatureOfSecurity: "ServiceManager.UpdateNatureOfSecurity",
  DeleteNatureOfSecurity: "ServiceManager.DeleteNatureOfSecurity",
  AddWOFReason: "ServiceManager.AddWOFReason",
  UpdateWOFReason: "ServiceManager.UpdateWOFReason",
  DeleteWOFReason: "ServiceManager.DeleteWOFReason",
  AddApprovalReason: "ServiceManager.AddApprovalReason",
  UpdateApprovalReason: "ServiceManager.UpdateApprovalReason",
  DeleteApprovalReason: "ServiceManager.DeleteApprovalReason",
  AddRejectionReason: "ServiceManager.AddRejectionReason",
  UpdateRejectionReason: "ServiceManager.UpdateRejectionReason",
  DeleteRejectionReason: "ServiceManager.DeleteRejectionReason",
  DeleteApprovalFlow: "ServiceManager.DeleteApprovalFlow",
  UpdateApprovalFlowForUser: "ServiceManager.UpdateApprovalFlowForUser",
  DeleteApprovalFlowForUser: "ServiceManager.DeleteApprovalFlowForUser",  
};
const SearchSetupFormConfigs = {
  SearchBorrowerType: "ServiceManager.SearchBorrowerType",
  SearchAdvanceClassification: "ServiceManager.SearchAdvanceClassification",
  SearchManagementUnit: "ServiceManager.SearchManagementUnit",
  SearchWOFReason: "ServiceManager.SearchWOFReason",
  SearchNatureofCharge: "ServiceManager.SearchNatureofCharge",
  SearchNatureOfSecurity: "ServiceManager.SearchNatureOfSecurity",
  SearchApprovalReason: "ServiceManager.SearchApprovalReason",
  SearchRejectionReason: "ServiceManager.SearchRejectionReason",
  SearchApprovalFlow: "ServiceManager.SearchApprovalFlow",
}
const completeReportExcelConfigs = {
  RequestMethod: "CompleteReportExcel",
};
const creditReportExcelConfigs = {
  RequestMethod: "CreditReportExcel",
};
const completeDownloadLoginHistoryReport = {
  RequestMethod: "LoginHistoryReportExcel",
};
const completeDownloadStatusWiseReport = {
  RequestMethod: "StatusWiseReportExcel",
};
const completeDownloadAccessDetailReport = {
  RequestMethod: "AccessDetailReportExcel",
};
const completeLastLoginReport = {
  RequestMethod: "LastLoginReportExcel",
};
const balanceReportExcelConfigs = {
  RequestMethod: "BalanceSheetReportExcel",
};
export {
  editUserDataForAdmin,
  completeDownloadLoginHistoryReport,
  completeDownloadAccessDetailReport,
  completeDownloadStatusWiseReport,
  completeLastLoginReport,
  requestList,
  getalluserdataforadmin,
  saveuserbysecurityadmin,
  rejectuserbysecurityadmin,
  requestListCount,
  saveuserrequest,
  authenticationRequestConfigs,
  authenticationRefreshToken,
  findCustomerFromMisysConfigs,
  findCustomerAccountDetailsFromMisysConfigs,
  addWriteOffConfigs,
  approvalsCountConfigs,
  approvalsConfigs,
  saveApprovalsConfig,
  viewWriteOff,
  listOffWriteOff,
  viewApprovalHistoryConfigs,
  completeReportConfigs,
  creditPolicyReportConfigs,
  editWriteOffConfigs,
  balanceSheetReportConfigs,
  deleteWriteOffConfigs,
  GetSetupFormConfigs,
  PostSetupFormConfigs,
  SearchSetupFormConfigs,
  completeReportExcelConfigs,
  creditReportExcelConfigs,
  balanceReportExcelConfigs
};