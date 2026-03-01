export const getUserStorage = (): any | null => {
    const user = localStorage.getItem("user");
    return user ? (JSON.parse(user) as any) : null;
};

export const setUserStorage = (value: any): void => {
    localStorage.setItem("user", JSON.stringify(value));
};

export const removeUserStorage = (): void => {
    localStorage.removeItem("user");
};
