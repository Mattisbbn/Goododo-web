import { h } from 'vue'
import Vue3Toastify, { toast, type ToastContainerOptions } from 'vue3-toastify'

export default defineNuxtPlugin(({ vueApp }) => {
  const options: ToastContainerOptions = {
    position: toast.POSITION.BOTTOM_RIGHT,
    transition: toast.TRANSITIONS.SLIDE,
    theme: toast.THEME.DARK,
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    closeButton: ({ closeToast }) =>
      h(
        'button',
        {
          type: 'button',
          class: 'goododo-toast-close',
          'aria-label': 'Fermer la notification',
          onClick: (event: MouseEvent) => {
            event.stopPropagation()
            closeToast(event)
          },
        },
        '×',
      ),
    containerClassName: 'goododo-toasts',
  }

  vueApp.use(Vue3Toastify, options)

  return { provide: { toast } }
})
