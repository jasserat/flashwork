import DocumentIcon from "@/assets/icons/DocumentIcon";
import Download from "@/assets/icons/Download";
import DocumentItm from "../DocumentItm";

const list = ["Contrat -Dave.pdf", "Contrat -Dave.pdf", "Contrat -Dave.pdf", "Contrat -Dave.pdf"];

const EmployeDocumentsDetail = () => {
    return (
        <div className="flex flex-col items-center gap-8 pt-7">
            <DocumentIcon />
            <h4 className="font-bold text-xl font-Nunito text-grey-scale-900">
                Glisser ou télécharger un fichier
            </h4>
            <button
                disabled
                className="flex items-center mt-4 justify-center gap-2 py-3 rounded-[10px] w-[250px]  bg-grey-scale-900 text-white  "
            >
                <Download className="[&>path]:stroke-[#fff]" />
                <span>Téléverser</span>
            </button>
            <div className="w-full flex flex-col items-center ">
                <div className="bg-grey-scale-50 flex items-center justify-between w-full py-5 px-4 text-grey-scale-500 font-bold font-Nunito text-xs  rounded-[10px]">
                    <span>Nom du document</span>
                    <span>Action</span>
                </div>
                {list.map((item, i) => (
                    <DocumentItm key={i} title={item} />
                ))}
            </div>
        </div>
    );
};

export default EmployeDocumentsDetail;
