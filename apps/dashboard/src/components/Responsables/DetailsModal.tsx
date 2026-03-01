import moment from 'moment';
import React from 'react';

const DetailsModal = ({ data }: { data: any }) => {
  return (
    <dialog id="garantie_details" className="modal">
      <div className="modal-box bg-white">
        <div className="w-full flex items-center justify-center">
          <h3 className="font-bold text-xl">Détails de votre garanties</h3>
        </div>
        <p className="py-4 underline">
          Code de garantie: {String(data?.code).padStart(5, '0')}
        </p>
        <div className="flex flex-col gap-6 mb-6">
          <h4 className="text-lg font-bold">Informations Personnelles</h4>
          <div className="flex flex-col gap-2">
            <p className="text-md font-semibold">Prénom: {data?.first_name}</p>
            <p className="text-md font-semibold">Nom: {data?.last_name}</p>
            <p className="text-md font-semibold">Email: {data?.email}</p>
            <p className="text-md font-semibold">Telephone: {data?.phone}</p>
            <p className="text-md font-semibold">
              Telephone (travail): {data?.phone_work}
            </p>
            <p className="text-md font-semibold">
              Telephone: (maison): {data?.phone_home}
            </p>
            <p className="text-md font-semibold">
              Adresse: {data?.street},{data?.city},{data?.province},
              {data?.postal_code}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 mb-6">
          <h4 className="text-lg font-bold">Informations sur le Véhicule</h4>
          <div className="flex flex-col gap-2">
            <p className="text-md font-semibold">NIV: {data?.car?.niv}</p>
            <p className="text-md font-semibold">Marque: {data?.car?.brand}</p>
            <p className="text-md font-semibold">Modele: {data?.car?.model}</p>
            <p className="text-md font-semibold">Annee: {data?.car?.year}</p>
            <p className="text-md font-semibold">
              Condition: {data?.car?.condition}
            </p>
            <p className="text-md font-semibold">
              Catégorie: {data?.car?.category}
            </p>
            <p className="text-md font-semibold">
              Montant: {data?.car?.amount}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 mb-6">
          <h4 className="text-lg font-bold">Plan de Protection</h4>
          <div className="flex flex-col gap-2">
            <p className="text-md font-semibold">
              Type: {data?.protection_plan?.type}
            </p>
            <p className="text-md font-semibold">
              Sous-total: {data?.protection_plan?.subtotal}
            </p>
            <p className="text-md font-semibold">
              Date de Livraison: :{' '}
              {moment(data?.protection_plan?.delivery_date).format(
                'DD-MM-YYYY'
              )}
            </p>
            <p className="text-md font-semibold">
              Date de Garantie du Fabricant: 2:{' '}
              {moment(data?.protection_plan?.warranty_date).format(
                'DD-MM-YYYY'
              )}
            </p>
            <p className="text-md font-semibold">
              Date de Garantie:{' '}
              {moment(data?.protection_plan?.manufacturer_warranty_date).format(
                'DD-MM-YYYY'
              )}
            </p>
            <p className="text-md font-semibold">
              Termes de Garantie:{' '}
              {data?.protection_plan?.manufacturer_warranty_terms}
            </p>
            <p className="text-md font-semibold">
              Description: {data?.protection_plan?.warranty_description}
            </p>
          </div>
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn">Close</button>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default DetailsModal;
