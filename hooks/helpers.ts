import { Street, UpstreamStreet } from '@/types';

export const getImpressumAddress = (): string[] | undefined => {
  if (process.env.IMPRESSUM_ADDRESS) {
    return process.env.IMPRESSUM_ADDRESS.split('--');
  }
};

export const getImpressumEmail = (): string | undefined => process.env.IMPRESSUM_EMAIL;

export const camelizeStreetProps = (streets: UpstreamStreet[]): Street[] => 
  streets.map((street: UpstreamStreet) =>
    ({
      name: street.name,
      district: street.district,
      geocode: street.geocode,
      entryComplete: street.entry_complete,
      eponymName: street.eponym_name,
      eponymDateOfBirth: street.eponym_date_of_birth,
      eponymDateOfDeath: street.eponym_date_of_death,
      eponymPlaceOfBirth: street.eponym_place_of_birth,
      eponymPlaceOfDeath: street.eponym_place_of_death,
      eponymDescription: street.eponym_description,
      imagePath: street.image_path,
      tags: street.tags
}))

export const checkAllEponymValuesTrue = (street: Street, fn = Boolean) => {
  const arr = [
    street.eponymDateOfBirth,
    street.eponymPlaceOfBirth,
    street.eponymDateOfDeath,
    street.eponymPlaceOfDeath,
  ];
  return arr.every(fn);
};