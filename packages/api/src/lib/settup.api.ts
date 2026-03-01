import axios, { AxiosError } from 'axios'
export const Api = axios.create({
  //   baseURL: process.env['NEXT_PUBLIC_SERVER'] as string,
  //baseURL: 'https://server.flashwork.ca',
     baseURL: 'http://localhost:3333',
  withCredentials: true,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
})
export const onFailed = (error: unknown) => {
  if (error && error instanceof AxiosError)
    throw new Error(
      error?.response?.data?.message || 'Oops une erreur est survenue'
    )
  else throw new Error('Oops une erreur est survenue')
}
