import axios from "axios"

interface ValidationBody {
    token: string,
    expectedAction: string,
    siteKey: string
}

export const ValidateCaptcha = (CaptchaApiKey: string, Body: ValidationBody): Promise<Axios.AxiosXHR<unknown>> => {
    return new Promise((Resolve, Reject) => {
        axios.post("https://recaptchaenterprise.googleapis.com/v1/projects/crime-roleplay-1736825765544/assessments?key=" + CaptchaApiKey, {
            "event": {
                "token": Body.token,
                "expectedAction": Body.expectedAction,
                "siteKey": Body.siteKey
            }
        }).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            Reject(Error)
        })
    })
}