import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLoan } from "../../redux/actions/loans/actions/loan.actions";

// The loan a payments page belongs to, always fetched so that the balance is current
export const useLoan = loanId => {
  const dispatch = useDispatch();
  const loan = useSelector(state => state.loans.loan);

  useEffect(() => {
    dispatch(getLoan(loanId));
  }, [loanId]);

  return loanId && loan.loanId === loanId ? loan : undefined;
};
