import styled from "@emotion/styled";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import ndleaLogo from "./assets/ndleaLogo.png";

const HeaderWrapper = styled.header`
  width: 100%;
  background-color: rgb(255, 255, 255);
  box-shadow: 0 2px 10px rgb(0 0 0 / 8%);
  font-family: Arial, sans-serif;
`;

const TopBar = styled.div`
  background-color: rgb(26, 156, 89);
  color: rgb(255, 255, 255);
`;

const TopBarInner = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 8px 32px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 28px;
  font-size: 14px;
`;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgb(255, 255, 255);
  text-decoration: none;
`;

const MainHeader = styled.div`
  background-color: rgb(255, 255, 255);
`;

const MainHeaderInner = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 10px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LogoImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
`;

const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;
`;

const NavLink = styled.a`
  color: rgb(30, 30, 30);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;

  &:hover {
    color: rgb(214, 0, 0);
  }
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const GreenButton = styled.a`
  padding: 10px 18px;
  border-radius: 4px;
  background-color: rgb(26, 156, 89);
  color: rgb(255, 255, 255);
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
`;

const RedButton = styled.a`
  padding: 10px 18px;
  border-radius: 4px;
  border: 1px solid  rgb(26, 156, 89);
  background-color: rgb(255, 255, 255);
  color: rgb(26, 156, 89);
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
`;

const ReportGovButton = styled.button`
  display: inline-flex;
  align-items: center;
  border: none;
  padding: 0;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  background-color: transparent;
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 800;
`;

const ReportGovMain = styled.span`
  background-color:rgb(214, 0, 0);
  padding: 10px 12px;
`;

const ReportGovNg = styled.span`
  background-color: rgb(26, 156, 89);
  padding: 10px 12px;
`;

function NdleaHeader() {
  const openReportGov = () => {
    window.open("https://reportgov.ng", "_blank");
  };

  return (
    <HeaderWrapper>
      <TopBar>
        <TopBarInner>
          <ContactLink href="tel:+2347007002040">
            <FaPhoneAlt />
            <span>+2347007002040</span>
          </ContactLink>

          <ContactLink href="mailto:drugandvisa@ndlea.gov.ng">
            <FaEnvelope />
            <span>info@ndlea.org</span>
          </ContactLink>
        </TopBarInner>
      </TopBar>

      <MainHeader>
        <MainHeaderInner>
          <a href="/">
            <LogoImage src={ndleaLogo} alt="NDLEA logo" />
          </a>

          <NavMenu>
            <NavLink href="/">Home</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/services">Services</NavLink>
            <NavLink href="/faq">How it works</NavLink>
            <NavLink href="/contact">About Us</NavLink>
          </NavMenu>

            <ActionButtons>
                <ReportGovButton type="button" onClick={openReportGov}>
                  <ReportGovMain>reportgov</ReportGovMain>
                  <ReportGovNg>.ng</ReportGovNg>
                </ReportGovButton>
              <GreenButton href="/signin">Create Account</GreenButton>
              <RedButton href="/signup">Sign In</RedButton>
            </ActionButtons>

        </MainHeaderInner>

      </MainHeader>

    </HeaderWrapper>
  );
}

export default NdleaHeader;