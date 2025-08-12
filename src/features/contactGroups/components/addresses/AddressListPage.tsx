// ge/features/user/components/addresses/AddressListPage.tsx

import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { useListContactGroupsQuery } from "@/features/contactGroups/hooks/useContactGroupQueries";
import {
  useGetUserProfileQuery,
  useChangeInvoiceContactGroupMutation,
} from "@/features/user/hooks/useUserQueries";
import { AddressCard } from "./AddressCard";
import { AddressFormModal } from "./AddressFormModal";
import {
  ContactGroup,
  ListContactGroupsParams,
} from "@/core/types/api/contactGroup";
import { Pagination } from "@/lib/shared/components/Pagination/Pagination";
import { DebouncedSearchInput } from "@/lib/shared/components/DebouncedSearchInput/DebouncedSearchInput";
import { SortDropdown } from "@/lib/shared/components/SortDropdown/SortDropdown";
import { showToast } from "@/lib/shared/stores/toastStore";
import { FiPlus } from "react-icons/fi";
import { SearchCodeIcon, SortAscIcon } from "lucide-react";

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #ffffff;
  border-radius: 12px;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    padding: 16px;
  }
`;



const CreateButton = styled.button`
  padding: 10px 20px;
  border: none;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 900;

  @media (max-width: 480px) {
    width: 100%;
    padding: 12px;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

// ✅ لیست جمع‌وجور آدرس‌ها

export const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 30px;
  line-height: 1.2;
  color: #072C3D;
  margin: 0;
`;

export const ActionsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
 
`;

const HeaderButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 9px 20px 10px;
  height: 39px;
  border-radius: 100px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.2s;
  white-space: nowrap;

  &:hover {
    opacity: 0.85;
  }
  
 
`;

export const PrimaryButton = styled(HeaderButton)`
  background: #60C9DA;
  border: 1px solid #60C9DA;
  color: #03171F;
`;

export const SecondaryButton = styled(HeaderButton)`
  background: transparent;
  border: 1px solid #60C9DA;
  color: #03171F;
`;

export const AddressList = styled.div`
  margin-top: 2rem;
`;


export const AddressListPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<ContactGroup | null>(
    null
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const { data: userProfileData } = useGetUserProfileQuery();
  const currentInvoiceId = userProfileData?.data.invoice_contact_group_id;
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("DESC");

  const listParams = useMemo(
    (): ListContactGroupsParams => ({
      isArchive: false,
      page: currentPage,
      per_page: itemsPerPage,
      "orderBy[id]": sort,
      search: search,
    }),
    [currentPage, search, sort]
  );

  const {
    data: addressesData,
    isLoading,
    isError,
    refetch,
  } = useListContactGroupsQuery(listParams);

  const { mutate: setInvoiceAddress, isPending: isSettingInvoice } =
    useChangeInvoiceContactGroupMutation();

  const handleEdit = (address: ContactGroup) => {
    setEditingAddress(address);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setEditingAddress(null);
    setIsModalOpen(true);
  };

  const handleSetAsInvoice = (id: number) => {
    if (id !== currentInvoiceId) {
      setInvoiceAddress(
        { invoice_contact_group_id: id },
        {
          onSuccess: () => {
            showToast("Default invoice address changed successfully!", "success");
            refetch();
          },
          onError: (err) => alert(`Error: ${err.message}`),
        }
      );
    }
  };

  return (
    <PageContainer>
      <HeaderWrapper>
          <Title>Addresses</Title>
          <ActionsWrapper>
           
              <DebouncedSearchInput
            value={search}
            onSearchChange={(value) => {
              setCurrentPage(1);
              setSearch(value);
            }}
            placeholder="Search"
          />
         
            <SecondaryButton>
              Sort by Newest
              <SortAscIcon />
            </SecondaryButton>
            <PrimaryButton onClick={handleCreateNew}>Add Address</PrimaryButton>
          </ActionsWrapper>
        </HeaderWrapper>

      {/* <Header >
        <Title>My Addresses</Title>
        <Row>
          <CreateButton onClick={handleCreateNew}>
            <FiPlus size={20} />
          </CreateButton>

          

          <SortDropdown
            value={sort}
            onChange={(value) => {
              setCurrentPage(1);
              setSort(value);
            }}
          />
        </Row>
      </Header> */}

      {isLoading && <p>Loading addresses...</p>}
      {isError && <p>Could not load addresses.</p>}

      {/* ✅ حالت لیست جمع‌وجور */}
      <AddressList>
        {addressesData?.data.map((address) => (
          <AddressCard
            refetch={refetch}
            key={address.id}
            address={address}
            isInvoiceDefault={address.id === currentInvoiceId}
            onEdit={() => handleEdit(address)}
            onSetAsInvoice={() => handleSetAsInvoice(address.id)}
            isSettingInvoice={
              isSettingInvoice && address.id === currentInvoiceId
            }
          />
        ))}
      </AddressList>

      {isModalOpen && (
        <AddressFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={editingAddress}
        />
      )}

      {(addressesData?.meta?.last_page ?? 1) > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={addressesData?.meta?.last_page ?? 1}
          onPageChange={setCurrentPage}
        />
      )}
    </PageContainer>
  );
};
