---
title: 멱집합의 크기의 공종도
title_en: "Cofinality of the Size of a Power Set"
aliases: [연속체의 공종도, cofinality of the continuum]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "무한집합 K 의 멱집합을 정렬할 수 있으면 그 기수의 공종도가 K 의 기수보다 크다는 것을 쾨니그 정리로 증명한다. 따라서 ℵ_ω 는 무한집합의 멱집합의 크기가 아니고, ℝ 을 정렬할 수 있으면 ℝ 의 크기도 ℵ_ω 가 아니다."
requires: [cofinality, initial-ordinals, aleph-numbers, finite-ordinals-and-omega, well-ordered-set, power-set, comparing-cardinalities, square-of-an-infinite-well-orderable-set, sizes-of-function-sets-between-infinite-sets, konig-theorem-on-cardinals, cantor-bernstein-theorem, cofinality-of-aleph-limits, regular-and-singular-cardinals, reals-and-power-set-of-naturals, cofinality-by-cofinal-functions]
sources:
  - ref: afp-cofinality-delta-system
    loc: "cf_cexp, cf_continuum, continuum_not_eq_Aleph_nat, Konig.thy:154–185"
    checked: original
    note: "출처는 2 이상인 기수 κ 와 무한 기수 ν 에서 κ 의 ν 제곱의 공종도가 ν 보다 크다는 것을 (1)과 같은 방법으로 증명하고, 두 따름정리로 연속체의 공종도가 ℵ₀ 보다 크다는 것과 연속체가 ℵ_ω 가 아니라는 것을 얻는다. 여기서는 멱집합의 경우를 정렬할 수 있다는 가정 아래에서 적었다."
  - ref: mathlib4-set-theory
    loc: "lt_cof_ord_power, SetTheory/Cardinal/Cofinality/Ordinal.lean:416"
    checked: original
    note: "무한 기수 a 와 1 보다 큰 기수 b 에서 a 가 b 의 a 제곱의 공종도보다 작다는 정리이다. b = 2 인 경우가 (1)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{cf}(\alpha)$는 [[cofinality|공종도]]의 것이고, $\operatorname{card}_X(A)$는 [[initial-ordinals|초기 서수와 기수]], $\aleph_\lambda$와 $D_X$는 [[aleph-numbers|알레프]], $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $\mathscr{P}(K)$는 [[power-set|멱집합]], $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]]의 것이다.

1. (멱집합의 크기의 공종도) $K$가 무한집합이고 $\mathscr{P}(K)$를 정렬할 수 있으며 $X$가 $|\mathscr{P}(K)| \le |X|$인 집합이라 하자($X = \mathscr{P}(K)$로 둘 수 있다). 그러면 $K$를 정렬할 수 있고
   $$
   \operatorname{card}_X(K) \prec \operatorname{cf}(\operatorname{card}_X(\mathscr{P}(K)))
   $$
   이다.
2. (알레프의 번호) (1)의 가정 아래에서 $\operatorname{card}_X(\mathscr{P}(K)) = \aleph_\lambda$인 $\lambda \in D_X$가 정확히 하나 있다. $\lambda$가 극한 서수이면 $\operatorname{card}_X(K) \prec \operatorname{cf}(\lambda)$이다. 특히 $\lambda \ne \omega$이다.
3. (실수 전체의 크기) $\mathbb{R}$을 정렬할 수 있고 $X$가 $|\mathbb{R}| \le |X|$인 집합이면 $\omega \prec \operatorname{cf}(\operatorname{card}_X(\mathbb{R}))$이다. 따라서 $\aleph_\omega$가 $H(X)$에 있어도 $\operatorname{card}_X(\mathbb{R}) \ne \aleph_\omega$이다.
:::

:::english
$\operatorname{cf}(\alpha)$, $\operatorname{card}_X(A)$, $\aleph_\lambda$, $D_X$, $\omega$, well-orderability, the power set $\mathscr{P}(K)$ and $|A| \le |B|$ are as in the earlier entries.

1. (Cofinality of the size of a power set) Let $K$ be an infinite set such that $\mathscr{P}(K)$ is well-orderable, and let $X$ be a set with $|\mathscr{P}(K)| \le |X|$ (one may take $X = \mathscr{P}(K)$). Then $K$ is well-orderable and
   $$
   \operatorname{card}_X(K) \prec \operatorname{cf}(\operatorname{card}_X(\mathscr{P}(K))).
   $$
2. (Index of the aleph) Under the assumptions of (1) there is exactly one $\lambda \in D_X$ with $\operatorname{card}_X(\mathscr{P}(K)) = \aleph_\lambda$. If $\lambda$ is a limit ordinal, then $\operatorname{card}_X(K) \prec \operatorname{cf}(\lambda)$. In particular $\lambda \ne \omega$.
3. (The size of the real numbers) If $\mathbb{R}$ is well-orderable and $X$ is a set with $|\mathbb{R}| \le |X|$, then $\omega \prec \operatorname{cf}(\operatorname{card}_X(\mathbb{R}))$. Hence $\operatorname{card}_X(\mathbb{R}) \ne \aleph_\omega$ even if $\aleph_\omega$ is in $H(X)$.
:::

## 직관

칸토어 정리는 멱집합이 원래 집합보다 크다고만 말합니다. 얼마나 큰지는 말하지 않습니다. 쾨니그 정리는 한 가지를 더 알려 줍니다. 멱집합의 원소를 가장 짧은 줄로 세우면, 그 줄의 끝에는 $K$의 원소의 개수만큼의 걸음으로 다가갈 수 없습니다.

까닭은 거듭제곱의 법칙에 있습니다. $\mathscr{P}(K)$의 원소를 $K$개씩 적은 표는 $K \times K$개의 예·아니요를 적은 것과 같고, $K \times K$는 $K$와 크기가 같으므로 표의 수는 $\mathscr{P}(K)$의 원소의 수를 넘지 않습니다. 만일 $K$만큼의 걸음으로 끝에 다가갈 수 있다면 앞 항목에 의해 그런 표가 $\mathscr{P}(K)$의 원소보다 많아야 합니다. 두 말은 함께 성립할 수 없습니다.

이 결과는 $\mathscr{P}(K)$의 크기가 될 수 없는 기수를 걸러 냅니다. $\aleph_\omega$는 $\omega$ 걸음으로 다가갈 수 있으므로 무한집합의 멱집합의 크기가 되지 못합니다. 어떤 알레프인지를 정해 주지는 않습니다.

## 증명

:::idea
공종도가 $\operatorname{card}_X(K)$ 이하라고 하면 쾨니그 정리의 결론과 $|\mathscr{P}(K)^D| \le |\mathscr{P}(K)|$가 부딪칩니다.
:::

:::proof
"기수 (n)"은 [[initial-ordinals|초기 서수와 기수]]의 번호이다.

**1의 증명.** $x \in K$에 $\{x\}$를 대응시키는 함수는 $K$에서 $\mathscr{P}(K)$로의 단사이다. 따라서 $K$를 정렬할 수 있고([[well-ordered-set|정렬집합]]의 (5)의 (iv)) $|K| \le |\mathscr{P}(K)| \le |X|$이며, $\operatorname{card}_X(K)$가 정해진다. $\mu = \operatorname{card}_X(\mathscr{P}(K))$, $M = H(X)_{\prec \mu}$라 하자. 기수 (1)에 의해 $\mu$는 $X$의 기수이고 $|M| = |\mathscr{P}(K)|$이다. $K$가 무한집합이므로 $M$도 무한집합이고 $\mu$는 무한 기수이다.

$\operatorname{cf}(\mu) \preceq \operatorname{card}_X(K)$라 하고 $D = H(X)_{\prec \operatorname{cf}(\mu)}$라 하자. $D$는 $H(X)_{\prec \operatorname{card}_X(K)}$의 부분집합이고 기수 (1)에 의해 이것은 $K$와 크기가 같으므로 $|D| \le |K|$이다. [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|K \times K| = |K|$이므로, $|M| \le |\mathscr{P}(K)|$와 $|D| \le |K|$에 [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]의 (2)를 쓰면
$$
|M^D| \le |\mathscr{P}(K)| = |M|
$$
이다. 그런데 [[konig-theorem-on-cardinals|쾨니그 정리]]의 (4)에 의해 $|M| < |M^D|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|M| = |M^D|$가 되어 모순이다. $\preceq$는 전순서이므로 $\operatorname{card}_X(K) \prec \operatorname{cf}(\mu)$이다.

**2의 증명.** $\mu$가 $X$의 무한 기수이므로 [[aleph-numbers|알레프]]의 (1)에 의해 $\mu = \aleph_\lambda$인 $\lambda \in D_X$가 정확히 하나 있다. $\lambda$가 극한 서수이면 [[cofinality-of-aleph-limits|극한 번호 알레프의 공종도]]의 (2)의 (i)에 의해 $\operatorname{cf}(\mu) = \operatorname{cf}(\lambda)$이므로 (1)을 쓴다. $\lambda = \omega$라면 [[regular-and-singular-cardinals|정칙과 특이]]의 (4)에 의해 $\operatorname{card}_X(K) \prec \operatorname{cf}(\omega) = \omega$이다. 그러나 $\operatorname{card}_X(K)$는 $X$의 무한 기수이고 $\omega$는 가장 작은 무한 기수이므로(기수 (5)의 (ii)) 모순이다.

**3의 증명.** $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이므로([[reals-and-power-set-of-naturals|실수와 자연수의 멱집합]]의 (3)) $\mathscr{P}(\mathbb{N})$을 정렬할 수 있고 $|\mathscr{P}(\mathbb{N})| \le |X|$이며, 기수 (3)의 (i)에 의해 $\operatorname{card}_X(\mathbb{R}) = \operatorname{card}_X(\mathscr{P}(\mathbb{N}))$이다. $\mathbb{N}$은 가산 무한이므로 기수 (5)의 (iii)에 의해 $\operatorname{card}_X(\mathbb{N}) = \omega$이다. $K = \mathbb{N}$으로 둔 (1)이 첫 문장이고, 같은 $K$로 둔 (2)의 마지막 문장이 둘째 문장이다.
:::

## 예시와 반례

:::example[실수의 줄에서 열은 끝에 이르지 못한다]
$\mathbb{R}$을 정렬할 수 있다고 하고, $\mathbb{R}$ 위의 정렬 순서 $\preceq$를 순서형이 $\operatorname{card}_{\mathbb{R}}(\mathbb{R})$이 되게 잡읍시다. [[initial-ordinals|초기 서수와 기수]]의 (1)에 의해 그런 순서가 있습니다. (3)에 의해 이 줄의 공종도는 $\omega$보다 큽니다. 따라서 [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (6)에 의해 실수의 어떤 열 $x_1, x_2, x_3, \dots$에도 모든 $n$에서 $x_n \prec y$인 실수 $y$가 있습니다. 보통의 순서 $\le$에서는 열 $1, 2, 3, \dots$이 위로 유계가 아닙니다.
:::

:::counterexample[$K$가 유한집합이면]
(1)에서 $K$가 무한집합이라는 조건을 빼면 성립하지 않습니다. $K = \{1\}$이면 $\mathscr{P}(K)$의 원소는 $2$개이고 $\operatorname{cf}(2) = 1$이므로 $1 \prec 1$이 되어야 하는데 이것은 거짓입니다.
:::

:::counterexample[멱집합이 아니면]
(1)의 부등식에서 $\mathscr{P}(K)$ 자리에 $K$ 이상인 아무 집합이나 넣을 수는 없습니다. $K = \mathbb{N}$이고 $\mathscr{P}(K)$ 대신 $\mathbb{N}$을 넣으면 $\omega \prec \operatorname{cf}(\omega)$가 되는데 $\operatorname{cf}(\omega) = \omega$이므로 거짓입니다. $\mathscr{P}(K)$가 멱집합이라는 것은 $|M^D| \le |M|$을 얻는 데 쓰입니다.
:::

## 확인 질문

:::check[(3)은 $\mathbb{R}$의 크기가 $\aleph_1$이라고 말하는가?]
아닙니다. $\aleph_\omega$가 아니라는 것과 공종도가 $\omega$보다 크다는 것만 말합니다. $\mathbb{R}$을 정렬할 수 있다는 것도 증명하지 않고 가정했습니다.
:::

:::check[(2)에서 $\lambda = 0$일 수 있는가?]
없습니다. $\lambda = 0$이면 $\operatorname{card}_X(\mathscr{P}(K)) = \omega$이고 $\operatorname{cf}(\omega) = \omega$이므로 (1)에 의해 $\operatorname{card}_X(K) \prec \omega$가 되어 $K$가 무한집합이라는 데 어긋납니다. $\mathscr{P}(K)$가 비가산이라는 것을 다시 말한 셈입니다.
:::
