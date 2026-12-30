import { test, expect } from '@playwright/test'

const game = new URL('../docs/index.html', import.meta.url).href

test('throw a piece of butter, pause and resume', async ({ page }, info) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(game)
  await expect(page).toHaveTitle('Serafina’s Butter Bash')
  await expect(page.locator('#tip')).toHaveText('Swipe up from the butter!')
  const { width, height } = page.viewportSize()
  await expect(page.locator('canvas')).toBeInViewport({ ratio: 1 })
  if (info.project.name === 'desktop') {
    await page.keyboard.press('Space')
  } else {
    await page.mouse.move(width / 2, height * 0.8)
    await page.mouse.down()
    await expect(page.locator('#tip')).toHaveText('Release to throw!')
    await page.mouse.move(width / 2, height * 0.36, { steps: 5 })
    await page.mouse.up()
  }
  const pause = page.getByRole('button', { name: 'Pause game' })
  await expect(pause).toBeVisible()
  // A throw either scores or costs one heart.
  await expect(page.locator('#score').filter({ hasText: /^1$/ }).or(page.getByLabel('2 hearts left'))).toBeVisible()
  await pause.click()
  await page.getByRole('button', { name: 'Resume' }).click()
  await expect(page.locator('section')).toBeHidden()
  expect(errors).toEqual([])
})

test('wait out a warning, then send one golden throw through the purple monster', async ({ page }) => {
  // Drive the game clock so the same monster crosses the lane on every run.
  await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') })
  await page.clock.pauseAt(new Date('2026-01-01T12:00:01Z'))
  await page.goto(game)
  const toss = async ms => {
    await page.keyboard.press('Space')
    await page.clock.runFor(ms)
  }
  await toss(480)
  await expect(page.locator('#tip')).toHaveText('Monster in the way!')
  await page.clock.runFor(480)
  await expect(page.getByLabel('1 of 3 bites in a row')).toBeVisible()
  await toss(1152)
  await expect(page.getByLabel('2 of 3 bites in a row')).toBeVisible()
  await toss(464)
  await expect(page.locator('#tip')).toHaveText('Throw through monsters!')
  await toss(480)
  await expect(page.locator('#score')).toHaveText('4')
  await expect(page.getByLabel('3 hearts left')).toBeVisible()
  await expect(page.locator('#meter')).toBeHidden()
})
