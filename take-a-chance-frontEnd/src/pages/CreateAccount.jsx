import UserFormular from "../components/UserFormular";
import "../App.css";
import "../css/Stylesheet.css";
import styles from "../css/createAccount.module.css";

const APIURL = "http://localhost:7070/users/register";

export default function CreateAccount() {

    async function createUser(user) {

        try {
            const response = await fetch(APIURL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: user.name,
                    email: user.email,
                    password: user.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Kunne ikke oprette bruger"
                );
            }

            console.log("Oprettet bruger:", data);

            alert("Brugeren er oprettet!");

            return true;

        } catch (error) {
            console.error(error);
            alert(error.message || "Der opstod en fejl");

            return false;
        }
    }

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.accountBox}>
                <h1>Opret bruger</h1>
                <UserFormular onSubmit={createUser} />
            </div>
        </div>
    );
}
