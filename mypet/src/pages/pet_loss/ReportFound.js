import '../../styles/ReportFound.css';
import Header from '../../components/Header.js';
import { useNavigate } from "react-router-dom";

function ReportFound() {
    const navigate = useNavigate();

	return (
		<div className='report'>
            <Header />
            Σελίδα υπό κατασκευή
        </div>
    );
}

export default ReportFound;