const SCRIPT = 'https://pay.google.com/gp/p/js/pay.js'

interface ButtonOptions {
  onClick: () => void
  buttonColor: 'black' | 'white'
  buttonType: 'pay' | 'buy'
  buttonSizeMode: 'fill'
  buttonRadius: number
  buttonLocale: string
}

interface GooglePay {
  payments: {
    api: {
      PaymentsClient: new (options: { environment: 'TEST' | 'PRODUCTION' }) => {
        createButton: (options: ButtonOptions) => HTMLElement
      }
    }
  }
}

declare global {
  interface Window {
    google?: GooglePay
  }
}

let loading: Promise<GooglePay> | undefined

/** Loads Google's script once, the first time a button needs it. */
function loadGooglePay() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const fail = () => {
      loading = undefined
      script.remove()
      reject(new Error('Google Pay didn’t load'))
    }
    script.src = SCRIPT
    script.async = true
    script.onload = () =>
      window.google?.payments ? resolve(window.google) : fail()
    script.onerror = fail
    document.head.append(script)
  })
  return loading
}

/** Google draws its own button, so it always follows their brand rules. */
export async function createGooglePayButton(onClick: () => void) {
  const google = await loadGooglePay()
  return new google.payments.api.PaymentsClient({
    environment: 'TEST',
  }).createButton({
    onClick,
    buttonColor: 'black',
    buttonType: 'pay',
    buttonSizeMode: 'fill',
    // Square, because WalletButtons rounds it to match the theme.
    buttonRadius: 0,
    buttonLocale: 'en',
  })
}
