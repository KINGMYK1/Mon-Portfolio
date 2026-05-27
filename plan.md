1. **Optimize `Skills` component in `src/components/layout/Skills/skills.tsx`:**
   - The `Skills` component uses an interval to update a `glowingIndex` state every 2000ms.
   - This causes the entire `Skills` component and all of its mapped tech cards to re-render every 2 seconds.
   - I will extract the mapped element into a separate `SkillCard` component wrapped in `React.memo`.
   - I will hoist `itemVariants` and `containerVariants` outside of the parent component to maintain stable references.
   - I will add proper TypeScript interfaces (`Tech` and `SkillCardProps`) as per the codebase requirements.
   - This prevents all 14 skill cards from re-rendering every 2 seconds, reducing it to only the 2 cards whose `isGlowing` prop actually changes.

2. **Verify changes:**
   - Check that `yarn build` and `yarn lint` complete successfully.
   - Check that the `skills.tsx` file is correctly formatted and optimized.

3. **Complete pre commit steps to ensure proper testing, verification, review, and reflection are done.**
   - Run `pre_commit_instructions` and follow steps.

4. **Submit PR:**
   - Title: "⚡ Bolt: [performance improvement]"
   - Description format matching BOLT specifications.
