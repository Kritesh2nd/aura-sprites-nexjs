"use client";

import { BRAND, CONTACTS_DEFAULT, DIRECTORS, SPIRITS } from "@/constants";
import { Brand, Contact, Director, Spirit } from "@/types";
import React, { createContext, useContext, useState, ReactNode } from "react";

type AuraContextType = {
  brandData: Brand;
  setBrandData: (brandData: Brand) => void;
  sprites: Spirit[];
  setSprites: (sprites: Spirit[]) => void;
  directors: Director[];
  setDirectors: (directors: Director[]) => void;
  contacts: Contact[];
  setContacts: (contacts: Contact[]) => void;
  // loading
  brandDataLoading: boolean;
  setBrandDataLoading: (loading: boolean) => void;
  spritesLoading: boolean;
  setSpritesLoading: (loading: boolean) => void;
  directorsLoading: boolean;
  setDirectorsLoading: (loading: boolean) => void;
  contactsLoading: boolean;
  setContactsLoading: (loading: boolean) => void;
};

const AuraContext = createContext<AuraContextType | undefined>(undefined);

export const useAura = () => {
  const context = useContext(AuraContext);
  if (!context) {
    throw new Error("useAura must be used inside AuraProvider");
  }
  return context;
};

type AuraProviderProps = {
  children: ReactNode;
};

export const AuraProvider = ({ children }: AuraProviderProps) => {
  const [brandData, setBrandData] = useState<Brand>(BRAND);
  const [sprites, setSprites] = useState<Spirit[]>(SPIRITS);
  const [directors, setDirectors] = useState<Director[]>(DIRECTORS);
  const [contacts, setContacts] = useState<Contact[]>(CONTACTS_DEFAULT);
  //loading
  const [brandDataLoading, setBrandDataLoading] = useState<boolean>(false);
  const [spritesLoading, setSpritesLoading] = useState<boolean>(false);
  const [directorsLoading, setDirectorsLoading] = useState<boolean>(false);
  const [contactsLoading, setContactsLoading] = useState<boolean>(false);

  return (
    <AuraContext.Provider
      value={{
        brandData,
        setBrandData,
        sprites,
        setSprites,
        directors,
        setDirectors,
        contacts,
        setContacts,
        //loading
        brandDataLoading,
        setBrandDataLoading,
        spritesLoading,
        setSpritesLoading,
        directorsLoading,
        setDirectorsLoading,
        contactsLoading,
        setContactsLoading,
      }}
    >
      {children}
    </AuraContext.Provider>
  );
};
