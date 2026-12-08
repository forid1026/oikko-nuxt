// API-র /v1/bootstrap থেকে আসা ডাটা app/data/*-এর তালিকা ও অবজেক্টে বসায়।
// ফাইলগুলোর মান থাকে ব্যাকআপ হিসেবে: API বন্ধ থাকলে সাইট সেগুলো দিয়েই চলে।
import { categories, categoryOrder, categoryTones, type CategoryMeta, type ProjectCategory } from './categories'
import { bankTransfer, confirmationSteps, donationTexts, impactTiers, mobileBanking } from './donation'
import { founder } from './founder'
import { funds, quickAmounts } from './funds'
import { gallery } from './gallery'
import { joinTypes } from './join'
import { milestones } from './milestones'
import { partners } from './partners'
import { site } from './site'
import { slides } from './slides'
import { groupTeam, team } from './team'
import { video } from './videos'

type Any = Record<string, any>

/** তালিকার জায়গায় নতুন তালিকা (একই reactive array থাকে) */
function fill<T>(target: T[], items: unknown) {
  if (Array.isArray(items)) target.splice(0, target.length, ...(items as T[]))
}

/** null / undefined নয় এমন মানগুলো বসায়, যাতে ফাঁকা ঘর ব্যাকআপ মান মুছে না দেয় */
function assign(target: Any, source: Any | undefined, skip: string[] = []) {
  if (!source) return
  for (const [k, v] of Object.entries(source)) {
    if (v !== null && v !== undefined && !skip.includes(k)) target[k] = v
  }
}

/** API-র ছবি না থাকলে (null) undefined, যাতে কম্পোনেন্ট placeholder দেখায় */
const clean = <T extends Any>(o: T): T =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null)) as T

export function applyBootstrap(d: Any) {
  if (d.site) {
    assign(site, d.site, ['video', 'stats', 'foundedYear'])
    if (d.site.foundedYear) site.foundedYear = Number(d.site.foundedYear) || site.foundedYear
    if (d.site.stats) assign(site.stats, d.site.stats)
    assign(video, d.site.video)
  }

  if (Array.isArray(d.categories) && d.categories.length) {
    const order: ProjectCategory[] = []
    for (const c of d.categories) {
      const tone = categoryTones[c.color] ?? categoryTones.blue!
      ;(categories as Record<string, CategoryMeta>)[c.key] = { key: c.key, label: c.label, icon: c.icon, ...tone }
      order.push(c.key)
    }
    fill(categoryOrder, order)
  }

  fill(slides, d.slides?.map(clean))
  fill(funds, d.funds?.map(clean))
  fill(gallery, d.gallery?.map(clean))
  fill(milestones, d.milestones)
  fill(partners, d.partners?.map(clean))
  // API রঙের নাম দেয় ('blue'); টাইলের দরকার পুরো class ('bg-blue text-white')
  fill(joinTypes, d.joinTypes?.map((j: Any) => ({ ...j, tone: j.tone?.includes('bg-') ? j.tone : (categoryTones[j.tone] ?? categoryTones.blue!).badge })))
  if (Array.isArray(d.team)) {
    fill(team, d.team.map(clean))
    groupTeam()
  }
  assign(founder, d.founder)

  const dn = d.donation
  if (dn) {
    fill(mobileBanking, dn.mobileBanking)
    fill(bankTransfer, dn.bankTransfer)
    fill(impactTiers, dn.impactTiers)
    fill(confirmationSteps, dn.confirmationSteps)
    if (dn.quickAmounts?.length) fill(quickAmounts, dn.quickAmounts)
    if (dn.warningText) donationTexts.warning = dn.warningText
    if (dn.transparencyText) donationTexts.transparency = dn.transparencyText
  }
}
