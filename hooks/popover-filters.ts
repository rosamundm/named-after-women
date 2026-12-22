import { Street } from '@/types';

/*
    the popover will be rendered according to the info available about the street/eponym.
*/

export const eponymValuesAreTruthy = (street: Street) => (
  [
    street.eponymDateOfBirth,
    street.eponymPlaceOfBirth,
    street.eponymDateOfDeath,
    street.eponymPlaceOfDeath,
  ].every(Boolean)
)

export const birthDeathValuesUnavailable = (street: Street) => (
  !street.eponymDateOfBirth &&
  !street.eponymPlaceOfBirth &&
  !street.eponymDateOfDeath &&
  !street.eponymPlaceOfDeath
)

export const stillLivingPerson = (street: Street) => (
  street.eponymDateOfBirth &&
  street.eponymPlaceOfBirth &&
  !street.eponymDateOfDeath &&
  !street.eponymPlaceOfDeath
)

export const descriptionAvailable = (street: Street) => street.eponymDescription

export const imageAvailable = (street: Street) => street.imagePath
