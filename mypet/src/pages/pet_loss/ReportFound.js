import Header from '../../components/Header.js';
import Navigation from "../../components/Navigation.js";
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";

function ReportFound() {
    const navigate = useNavigate();

	return (
		<div className='report'>
            <Header />
            <div style={{ paddingTop: '76px' }}>
                <Navigation
                    backLabel="Επιστροφή στην Αρχική"
                    backPath="/"
                    crumbs={[{ label: "Αρχική", path: "/" }, { label: "Δήλωση εύρεσης" }]}
                />
                <Typography
                    variant="h1"
                    sx={{
                        fontSize: "35px",
                        fontWeight: 550,
                        marginBottom: "40px",
                        textAlign: "center",
                        lineHeight: 1.3,
                        color: 'black'
                    }}
                >
                    Δήλωση εύρεσης χαμμένου κατοικιδίου
                </Typography>
            </div>
        </div>
    );
}

export default ReportFound;