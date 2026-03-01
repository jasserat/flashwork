"use client";
import { TEnterprise } from "@repo/db";
import { useForm } from "react-hook-form";
import SimpleInput from "../ui/components/inputs/SimpleInput";

const EntrpriseGenerale = ({ data }: { data: TEnterprise }) => {
    const { register, handleSubmit, reset } = useForm();

    const submitData = (data: any) => {
        console.log(data);
    };

    return (
        <form
            action="submit"
            onSubmit={handleSubmit(submitData)}
            className="flex flex-col items-start w-full gap-6"
        >
            <SimpleInput
                name="company_name"
                placeholder="Sushi X"
                register={register}
                defaultValue={data?.name}
                title={`Nom de l'entreprise`}
                editable={false}
            />
            <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <SimpleInput
                    name="email"
                    placeholder="Sushhix@gmail.com"
                    register={register}
                    defaultValue={data?.email}
                    title="Adresse courriel"
                    editable={false}
                />
                <SimpleInput
                    name="phone"
                    placeholder="05415451894"
                    register={register}
                    defaultValue={data?.phone}
                    title="Numéro de téléphone"
                    editable={false}
                />
            </div>
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 ">
                <SimpleInput
                    name="address"
                    placeholder="Rue bouvier"
                    register={register}
                    defaultValue={data?.address}
                    title="Localisation"
                    editable={false}
                />
            </div>
        </form>
    );
};

export default EntrpriseGenerale;
