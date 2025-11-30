
import { Outlet, useLocation, useNavigate} from "react-router-dom";
import { Button, Flex, Heading, Separator, Box,Text } from "@radix-ui/themes";

const linkStyle=(isActive)=>({
    padding: "10px 12px",
    borderRadius: 8,
    display: "block",
    background : isActive? "var (--color-panel)": "transparent", 
    color: "var(--gray-12)",
    cursor: "pointer",
});

export const DashBoard=()=>{
    const navigate=useNavigate();
    const {pathname}=useLocation();
    const active= pathname.includes('/dashboard/links')? "links":"shorten";
    return (
        <Flex direction="column" style={{minHeight: "100dvh"}}>
            <Box asChild>
                <header style={{padding: "12px 16px"}}>
                    <Flex align = "center" justify="between">
                        <Heading size="5">
                            🔗NanoLink, Welcome {localStorage.email}
                        </Heading>
                        <Button
                        variant="soft"
                        onClick={() => {
                        localStorage.removeItem("email");
                        navigate("/login", { replace: true });
                        }}
                        >Logout</Button>
                    </Flex>
                </header>
            </Box>

            <Separator size="4"/>

            <Flex style={{flex:1}}>
                <Box asChild>
                    <aside 
                    style={{
                    width: "240px",
                    padding: "16px",
                    borderRight: "1px solid var(--gray-5)",
                }}
                >
                     <Flex direction="column" gap="2">
                         <Text size="2" color="gray">
                             Menu
                         </Text>
                          <div
                            style={linkStyle(active === "shorten")}
                            onClick={() => navigate("/dashboard/shorten")}
                            >
                            Shorten URL
                            </div>
                            {/* <div
                            style={linkStyle(active === "links")}
                            onClick={() => navigate("/dashboard/links")}
                            >
                            My URLs
                            </div> */}
                     </Flex>
                     </aside>
                </Box>
                <Separator
                orientation="vertical"
                size="4"
                style={{ height: "100%" }}
                />

                <Box asChild>
                    <main style={{flex:1, padding:16}}>
                        <Outlet/>
                    </main>
                </Box>

            </Flex>
        </Flex>
    );
};