import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLoans } from "../../redux/actions/loans/actions/loan.actions";

// The loan a payments page belongs to, always fetched so that the balance is current
export const useLoan = loanId => {
  const dispatch = useDispatch();
  const loan = useSelector(state => state.loans.loans.find(item => item.loanId === loanId));

  useEffect(() => {
    dispatch(getLoans());
  }, [loanId]);

  return loan;
};
