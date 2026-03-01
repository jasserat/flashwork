import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import LabeledDropdownMenu from "../../ui/dropDown/LabelDropDown";

const DetailForm = () => {
    return (
        <div className="flex flex-col items-center gap-6">
            <div className="w-full flex items-center justify-center">
                <SimpleInput
                    name=""
                    placeholder="Votre nom complet"
                    register={() => console.log("first")}
                    title="Nom complet"
                    editable={false}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <LabeledDropdownMenu
                    buttonLabel="Sex"
                    name="gender"
                    options={[
                        { label: "Homme", value: "male" },
                        { label: "femme", value: "female" },
                    ]}
                    setValue={() => console.log("first")}
                    label="Sexe"
                    icon={true}
                    isEditable={false}
                />
                <SimpleInput
                    name=""
                    placeholder=""
                    register={() => console.log("first")}
                    type="Date"
                    title="Date de naissance"
                    editable={false}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                    name=""
                    placeholder="Votre adresse courriel"
                    register={() => console.log("first")}
                    title="Adresse courriel"
                    editable={false}
                />
                <SimpleInput
                    name=""
                    placeholder="Votre numéro de téléphone"
                    register={() => console.log("first")}
                    title="Numéro de téléphone"
                    editable={false}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <LabeledDropdownMenu
                    buttonLabel="Sushi X"
                    name="work_adress"
                    options={[
                        { label: "Homme", value: "male" },
                        { label: "femme", value: "female" },
                    ]}
                    setValue={() => console.log("first")}
                    label="Lieu de travail"
                    icon={true}
                    isEditable={false}
                />
                <SimpleInput
                    name=""
                    placeholder="Server"
                    register={() => console.log("first")}
                    title="Emploi"
                    editable={false}
                />
            </div>
            <div className="w-full flex items-center justify-center">
                <LabeledDropdownMenu
                    buttonLabel="Steven Paradis"
                    name="responsable"
                    options={[
                        { label: "option 2", value: "option_2" },
                        { label: "option 3", value: "option_3" },
                    ]}
                    setValue={() => console.log("first")}
                    label="Responsable"
                    icon={true}
                    isEditable={false}
                />
            </div>
            <div className="w-full flex items-center justify-center">
                <SimpleInput
                    name=""
                    placeholder="15616516315"
                    register={() => console.log("first")}
                    title="Matricule"
                    editable={false}
                />
            </div>
        </div>
    );
};

export default DetailForm;
