import { useState, useEffect } from 'react';
import { useAuthStore } from '@/features/auth/stores/authStore';
import { useSettingsStore } from '@/features/settings/stores/settingsStore';
import { useGetConfigDataQuery, useListCountriesQuery } from '@/features/settings/hooks/useSettingsQueries';
import { Country } from '@/core/types/api/contactGroup';
import { useCartStore } from '@/features/cart/store/cartStore';
import { showToast } from '@/lib/shared/stores/toastStore';
import { useGetUserProfileQuery } from '@/features/user/hooks/useUserQueries';

export const useCountry = () => {
  const { isAuthenticated } = useAuthStore();
  const {
    selectedCountryId,
    setSelectedCountryId,
    hasUserManuallySelectedCountry,
  } = useSettingsStore.getState();

  const clearCart = useCartStore((state) => state.clearCart);
  const [selectedCountry, setSelectedCountry] = useState<Country | undefined>();
  
   const { data: userProfileResponse, isLoading: isUserLoading } =
      useGetUserProfileQuery({
        enabled: isAuthenticated,
              refetchOnWindowFocus: false, // <-- این خط اضافه شده است
  
      });
      const user = userProfileResponse?.data;
  const { data: countriesState, isLoading: isLoadingCountries } = useListCountriesQuery({
    page: 1,
    per_page: 250,
  });

  const { data: configData, isLoading: isLoadingConfig } = useGetConfigDataQuery(
    {},
    {
      enabled: !hasUserManuallySelectedCountry() && !isAuthenticated,
    }
  );

  useEffect(() => {
    console.log('🔍 Determining selected country...');
    let activeCountryId: number | null = null;

    if (hasUserManuallySelectedCountry()) {
      activeCountryId = selectedCountryId;
      console.log('✅ Country manually selected by user:', activeCountryId);
    } else if (isAuthenticated && user?.country?.id) {
      activeCountryId = user?.country?.id;
      console.log('📦 Fallback to user.invoiceContactGroup.country_id:', activeCountryId);
      setSelectedCountryId(activeCountryId); // Optional: Persist this
    } else if (!isAuthenticated && configData?.data.country?.id) {
      activeCountryId = configData.data.country.id;
      console.log('🌐 Fallback to config default country:', activeCountryId);
      setSelectedCountryId(activeCountryId); // Optional: Persist this
    }

    if (activeCountryId && countriesState?.data) {
      const country = countriesState.data.find((c) => c.id === activeCountryId);
      if (country) {
        setSelectedCountry(country);
        console.log('✅ Country set to:', country);
      } else {
        console.warn('⚠️ Country ID not found in countries list:', activeCountryId);
      }
    } else if (countriesState?.data?.length) {
      setSelectedCountry(countriesState.data[0]);
      console.warn('⚠️ Using fallback: first country in list', countriesState.data[0]);
    }
  }, [countriesState, selectedCountryId, configData, isAuthenticated, user]);

  const handleSetSelectedCountry = (country: Country) => {
    console.log('📌 handleSetSelectedCountry called:', country);
    setSelectedCountry(country);
    useSettingsStore.getState().setSelectedCountryId(country.id, true); // ✅ manual=true
    clearCart();
    showToast('Your cart has been cleared due to changing the country.', 'info');
  };

  return {
    countries: countriesState?.data || [],
    selectedCountry,
    handleSetSelectedCountry,
    isLoading: isLoadingCountries || isLoadingConfig,
  };
};
