import accommodationSvg from '../assets/icons/accommodation.svg'
import transportSvg from '../assets/icons/transport.svg'
import servicesSvg from '../assets/icons/services.svg'
import othersSvg from '../assets/icons/others.svg'
import foodSvg from '../assets/icons/food.svg'

export const CATEGORIES = {
  food: {
    name: 'Alimentação',
    icon: foodSvg,
  },
  accommodation: {
    name: 'Hospedagem',
    icon: accommodationSvg,
  },
  transport: {
    name: 'Transporte',
    icon: transportSvg,
  },
  services: {
    name: 'Serviços',
    icon: servicesSvg,
  },
  others: {
    name: 'Outros',
    icon: othersSvg,
  },
}

export const categories_keys = Object.keys(CATEGORIES) as Array<
  keyof typeof CATEGORIES
>
