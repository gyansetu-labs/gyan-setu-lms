import { redirect } from 'next/navigation'

import { studyHref } from '@/components/site/data'

/** Class 10 is the only class for now. Replace this with a class picker once there are more. */
export default function StudyPage() {
  redirect(studyHref)
}
