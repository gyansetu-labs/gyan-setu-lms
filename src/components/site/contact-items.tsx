import { IconMail, IconMapPin, IconPhone } from '@tabler/icons-react'
import React from 'react'

import { ContactItem } from './contact-item'
import { institute } from './data'

/** Phone, email and address cards. The parent lays them out. */
export function ContactItems() {
  return (
    <>
      <ContactItem
        icon={<IconPhone aria-hidden stroke={1.5} />}
        label="Phone"
        value={institute.phone}
        copiedMessage="Phone number copied"
      />
      <ContactItem
        icon={<IconMail aria-hidden stroke={1.5} />}
        label="Email"
        value={institute.email}
        copiedMessage="Email copied"
      />
      <ContactItem
        icon={<IconMapPin aria-hidden stroke={1.5} />}
        label="Address"
        value={institute.address}
      />
    </>
  )
}
