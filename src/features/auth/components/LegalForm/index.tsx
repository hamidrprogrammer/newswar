import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Checkbox from "@/lib/shared/components/Checkbox/Checkbox";

import {
  useAuthStore,
  selectIsAuthenticated,
  selectAuthError,
} from "../../stores/authStore";
import * as S from "./LegalPage.styles";
import { useNavigate } from "react-router-dom";
import { getUnAssignedLegals } from "../../services/authApi";

const LegalForm: React.FC = () => {
  const [userLegals, setUserLegals] = useState<Record<string, number[]>>();
  const [controlledLegals, setControllerLegals] = useState<
    { key: string; accepted: boolean; need_acceptance: boolean }[]
  >([]);
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const serverError = useAuthStore(selectAuthError); // API errors from the store

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // Clear any existing server errors when the component first loads

  // Logic to handle successful login (e.g., redirect to dashboard)
  useEffect(() => {
    if (isAuthenticated) {
      // In a real app, you would use your router here:
      // history.push('/dashboard');
      // For this example, we'll just show an alert.
    }
  }, [isAuthenticated]);

  // --- VALIDATION & FORM HANDLING ---

  // --- RENDER LOGIC ---
  const pages: Record<string, { title: string; link: string }> = {
    returns_and_replacements: {
      title: "Return Policy",
      link: "/legal/returns_and_replacements",
    },
    term_conditions: {
      title: "Terms",
      link: "/legal/term_conditions",
    },
    legal_disclosure: {
      title: "Legal Disclosure",
      link: "/legal/legal_disclosure",
    },
    privacy_policy: {
      title: "Privacy Policy",
      link: "/legal/privacy_policy",
    },
    return_forms: {
      title: "Return Forms",
      link: "/legal/brand_partner_agreement",
    },
    delivery_policy: {
      title: "Delivery Policy",
      link: "/legal/delivery_policy",
    },
    payment_policy: {
      title: "Payment Policy",
      link: "/legal/payment_policy",
    },
    use_cookies: {
      title: "Use Cookies",
      link: "/legal/use_cookies",
    },
    warranty_policy: {
      title: "Warranty Policy",
      link: "/legal/warranty_policy",
    },
  };
  useEffect(() => {
    if (localStorage.getItem("authToken")) {
      getUnAssignedLegals(localStorage.getItem("authToken") as string).then(
        (legals: any) => {
          if (!Array.isArray(legals)) {
            const convertObject = (obj: any) => {
              let result: any = {};
              for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                  result[key] = obj[key].map((item: any) => item.id);
                }
              }
              return result;
            };

            setUserLegals(convertObject(legals));
            const keys: {
              key: string;
              accepted: boolean;
              need_acceptance: boolean;
            }[] = [];
            Object.keys(legals).forEach((key: any) => {
              keys.push({
                key,
                accepted: false,
                need_acceptance: legals[key][0].need_acceptance,
              });
            });

            setControllerLegals(keys);
          } else {
            navigate("/", { replace: true });
          }
        }
      );
    }
  }, []);

  const handleLegalCheck = (checked: boolean, key: string) => {
    setControllerLegals((prev) =>
      prev.map((legal) =>
        key === legal.key ? { ...legal, accepted: checked } : legal
      )
    );
  };

  const onSubmit = () => {
    // if (userLegals) {
    //   assignUserLegals(
    //     localStorage.getItem("authToken") as string,
    //     userLegals as Record<string, number[]>
    //   ).then(() => {
    //     if (user) {
    //       setUser({
    //         id: user.id,
    //         email: user.email,
    //         avatar: user.avatar,
    //         countryId: user.country.id,
    //         sponsorId: user.sponsor_id,
    //         partnerId: user.partner_id,
    //         fullName: user.person.full_name,
    //         sponsorFullName: user.sponsor?.fullname,
    //         invoiceContactGroupId: user.invoice_contact_group_id,
    //         deliveryContactGroupId: user.delivery_contact_group_id,
    //       });
    //       router.push(`/`);
    //     }
    //   });
    // }
  };

  const handleDecline = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("refreshToken");
    navigate("/", { replace: true });
  };

  return (
    <S.PageContainer>
      {/* Left branding panel */}
      <S.Panel variant="visual" data-aos="fade-right">
        <S.LogoContainer>{/* <YourLogo color="white" /> */}</S.LogoContainer>
        <S.Tagline>The future of hydration is here.</S.Tagline>
      </S.Panel>

      {/* Right form panel */}
      <S.Panel variant="form" data-aos="fade-left">
        <S.FormContainer>
          <S.StyledForm>
            <div data-aos="fade-up" data-aos-delay="100">
              <S.Title>Legals</S.Title>
              <S.Subtitle>
                To log in and place orders, please confirm the terms.
              </S.Subtitle>
            </div>

            <S.LegalContainer>
              {controlledLegals.map((legal, idx) => (
                <S.LegalItem key={`legal-${idx}`}>
                  {legal.need_acceptance ? (
                    <>
                      <Checkbox
                        id={legal.key}
                        checked={legal.accepted}
                        onChange={(e) =>
                          handleLegalCheck(e as boolean, legal.key)
                        }
                      />
                      <label htmlFor={legal.key}>
                        <S.LabelText>
                          {"I have read and agree with"}&nbsp;
                          <S.StyledLink2 href={pages[legal.key].link}>
                            {pages[legal.key].title}
                          </S.StyledLink2>
                        </S.LabelText>
                      </label>
                    </>
                  ) : (
                    <S.OffsetLabel htmlFor={legal.key}>
                      <S.LabelText>
                        {"I have read and agree with"}&nbsp;
                        <S.StyledLink2 href={pages[legal.key].link}>
                          {pages[legal.key].title}
                        </S.StyledLink2>
                      </S.LabelText>
                    </S.OffsetLabel>
                  )}
                </S.LegalItem>
              ))}
            </S.LegalContainer>

            <S.Button
              disabled={controlledLegals.some(
                (legal) => legal.need_acceptance && !legal.accepted
              )}
              onClick={onSubmit}
            >
              {"Confirm and log in"}
            </S.Button>

            <S.SecondaryButton onClick={handleDecline}>
              {"Don't confirm and leave the page"}
            </S.SecondaryButton>

            {serverError && (
              <S.FormError>
                {serverError.message || "An unknown error occurred."}
              </S.FormError>
            )}
          </S.StyledForm>

          <S.LegalLinksContainer>
            <S.LegalLink to="/legals/terms-and-conditions">
              Terms & Conditions
            </S.LegalLink>
            <S.LegalLink to="/legals/privacy-policy">
              Privacy Policy
            </S.LegalLink>
            <S.LegalLink to="/legals/returns-policy">
              Returns Policy
            </S.LegalLink>
            <S.LegalLink to="/legals/shipping-policy">
              Shipping Policy
            </S.LegalLink>
            <S.LegalLink to="/legals/warranty-policy">
              Warranty Policy
            </S.LegalLink>
            <S.LegalLink to="/legals/partner-agreement">
              Partner Agreement
            </S.LegalLink>
          </S.LegalLinksContainer>
        </S.FormContainer>
      </S.Panel>
    </S.PageContainer>
  );
};

export default LegalForm;
