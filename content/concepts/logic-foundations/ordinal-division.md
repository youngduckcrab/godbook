---
title: 서수의 나눗셈
title_en: "Division of Ordinals"
aliases: [서수의 나눗셈 정리, 서수의 몫과 나머지, ordinal division]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "0 이 아닌 서수 β 로 서수 α 를 나누어 α = βκ + ρ, ρ ≺ β 로 적는 방법이 정확히 하나라는 것을 증명하고, 몫이 βγ 가 α 를 넘지 않는 가장 큰 γ 라는 것과 유한 서수에서는 정수의 나눗셈 정리와 같다는 것을 보인다."
requires: [ordinal-multiplication, ordinal-addition, laws-of-ordinal-addition, self-pairing-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, division-theorem]
sources:
  - ref: mathlib4-set-theory
    loc: "div, lt_mul_iff_div_lt, lt_mul_succ_div, mod, mod_def, div_add_mod, mod_lt, natCast_div, natCast_mod, isSuccPrelimit_iff_omega0_dvd, SetTheory/Ordinal/Arithmetic.lean:548, 563, 566, 707, 710, 725, 728, 817, 829, 1063"
    checked: original
    note: "출처는 b · q ≤ a 인 q 전체의 상한을 몫으로, a 에서 b · (a / b) 를 왼쪽에서 뺀 것을 나머지로 정한다. 이 항목은 곱 앞에 선 서수들의 꼴에서 몫과 나머지를 함께 얻고, 상한이라는 것을 (2)로 증명한다. (3)은 lt_mul_iff_div_lt, (5)의 둘째 문장은 isSuccPrelimit_iff_omega0_dvd 와 같은 내용이다."
  - ref: open-logic-project-text
    loc: "Using Ordinal Addition 절, ordinfinitycharacter 의 증명, content/set-theory/ord-arithmetic/using-addition.tex:88–91"
    checked: original
    note: "출처는 무한한 서수를 극한 서수와 나머지의 합으로 적고 나머지를 가장 작게 잡는다. (5)와 견줄 수 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고 $\alpha, \beta \in H(X)$, $\beta \ne 0$이라 하자. 합은 [[ordinal-addition|서수의 합]], 곱은 [[ordinal-multiplication|서수의 곱]]의 것이고, 유한 서수 $n_X$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 것이다. 다음이 성립한다.

1. (나눗셈) $\kappa, \rho \in H(X)$로서
   $$\alpha = \beta\kappa + \rho, \qquad \rho \prec \beta$$
   인 쌍 $(\kappa, \rho)$가 정확히 하나 있다. $\kappa$를 $\alpha$를 $\beta$로 나눈 **몫**(quotient), $\rho$를 **나머지**(remainder)라 한다.
2. (몫의 크기) (1)의 $\kappa$에 대하여 $\kappa \preceq \alpha$이고 $\beta\kappa \preceq \alpha \prec \beta(\kappa + 1)$이다. $\kappa$는 $\beta\gamma \preceq \alpha$인 $\gamma \in H(X)$ 가운데 가장 크다.
3. (몫의 비교) (1)의 $\kappa$와 $\gamma \in H(X)$에 대하여 $\alpha \prec \beta\gamma$인 것은 정확히 $\kappa \prec \gamma$일 때이다.
4. (유한 서수) $a$가 $0$ 이상인 정수, $b$가 자연수이고 $\alpha = a_X$, $\beta = b_X$이면, [[division-theorem|나눗셈 정리]]에서 $a$를 $b$로 나눈 몫 $q$와 나머지 $r$에 대하여 $q \ge 0$이고 $\kappa = q_X$, $\rho = r_X$이다.
5. ($\omega$로 나누기) $\alpha = \omega\kappa + n_X$인 $\kappa \in H(X)$와 $0$ 이상인 정수 $n$의 쌍이 정확히 하나 있다. $n = 0$인 것은 정확히 $\alpha = 0$이거나 $\alpha$가 극한 서수일 때이다.
:::

:::english
Let $X$ be a self-pairing set, $\alpha, \beta \in H(X)$ and $\beta \ne 0$. Sums and products are as in the entries on ordinal addition and ordinal multiplication, the finite ordinals $n_X$ and $\omega$ as in the entry on finite ordinals, and limit ordinals as in the entry on successors, limits and suprema. The following hold.

1. (Division) There is exactly one pair $(\kappa, \rho)$ with $\kappa, \rho \in H(X)$ and
   $$\alpha = \beta\kappa + \rho, \qquad \rho \prec \beta.$$
   Here $\kappa$ is the **quotient** and $\rho$ the **remainder** of $\alpha$ divided by $\beta$.
2. (Size of the quotient) For the $\kappa$ of (1), $\kappa \preceq \alpha$ and $\beta\kappa \preceq \alpha \prec \beta(\kappa + 1)$. Moreover $\kappa$ is the greatest $\gamma \in H(X)$ with $\beta\gamma \preceq \alpha$.
3. (Comparing the quotient) For the $\kappa$ of (1) and $\gamma \in H(X)$, $\alpha \prec \beta\gamma$ exactly when $\kappa \prec \gamma$.
4. (Finite ordinals) If $a$ is a non-negative integer, $b$ a natural number, $\alpha = a_X$ and $\beta = b_X$, then the quotient $q$ and remainder $r$ of $a$ by $b$ in the division theorem satisfy $q \ge 0$, $\kappa = q_X$ and $\rho = r_X$.
5. (Division by $\omega$) There is exactly one pair of $\kappa \in H(X)$ and an integer $n \ge 0$ with $\alpha = \omega\kappa + n_X$. Here $n = 0$ exactly when $\alpha = 0$ or $\alpha$ is a limit ordinal.
:::

## 직관

$\alpha$ 모양의 줄을 앞에서부터 $\beta$만큼씩 잘라 묶음을 만듭니다. 완전한 묶음이 $\kappa$ 모양만큼 나오고, 마지막에 $\beta$보다 짧은 토막 $\rho$가 남습니다. 정수의 나눗셈과 같은 그림이고, 다른 것은 자르는 방향이 정해져 있다는 것입니다. 앞에서부터 자르므로 묶음의 모양 $\beta$가 곱의 왼쪽에 오고, 나머지는 맨 뒤에 붙습니다.

$\omega$로 나누면 나머지가 유한 서수입니다. 어떤 서수든 극한 서수나 $0$에서 시작해 유한 번 다음으로 넘어가면 닿는다는 뜻입니다.

## 증명

:::idea
곱 $\beta\gamma$보다 작은 서수는 $\beta\kappa + \rho$ 꼴로 하나씩 적힙니다. 그러므로 $\alpha \prec \beta\gamma$인 $\gamma$를 하나 찾으면 되고, $\gamma = \alpha + 1$이면 충분합니다.
:::

:::proof
"곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "법칙 (n)"은 [[laws-of-ordinal-addition|서수의 합의 법칙]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]]의 번호이다. $X$는 무한집합이므로([[self-pairing-set|짝지을 수 있는 집합]]의 (1)) 모든 $\alpha \in H(X)$에 $\alpha + 1$이 있다([[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (4)). [[ordinal-addition|서수의 합]]의 (3)에 의해 $\beta\kappa \preceq \beta\kappa + \rho$이다.

**1의 증명.** $\beta \ne 0$이므로 곱 (7)의 (iii)과 (i)에 의해
$$\alpha \preceq \beta\alpha \prec \beta(\alpha + 1)$$
이다. 곱 (2)를 $\beta \cdot (\alpha + 1)$에 쓰면 $\alpha = \beta\kappa + \rho$, $\kappa \prec \alpha + 1$, $\rho \prec \beta$인 쌍 $(\kappa, \rho)$가 정확히 하나 있다. $\kappa \prec \alpha + 1$이라는 조건은 빼도 된다. $\alpha = \beta\kappa + \rho$이면 곱 (7)의 (iii)에 의해 $\kappa \preceq \beta\kappa \preceq \alpha$이기 때문이다.

**2의 증명.** $\kappa \preceq \alpha$와 $\beta\kappa \preceq \alpha$는 방금 보았다. $\rho \prec \beta$이므로 법칙 (2)와 곱 (4)의 (i)에 의해 $\alpha = \beta\kappa + \rho \prec \beta\kappa + \beta = \beta(\kappa + 1)$이다. $\kappa \prec \gamma$이면 $\kappa + 1 \preceq \gamma$이므로 곱 (7)의 (ii)에 의해 $\alpha \prec \beta(\kappa + 1) \preceq \beta\gamma$이다. 따라서 $\beta\gamma \preceq \alpha$인 $\gamma$는 모두 $\kappa$ 이하이고, $\kappa$ 자신이 그런 $\gamma$이다.

**3의 증명.** $\kappa \prec \gamma$이면 $\alpha \prec \beta\gamma$라는 것을 (2)의 증명에서 보았다. $\gamma \preceq \kappa$이면 $\beta\gamma \preceq \beta\kappa \preceq \alpha$이므로 $\alpha \prec \beta\gamma$가 아니다.

**4의 증명.** [[division-theorem|나눗셈 정리]]에서 $a = qb + r$, $0 \le r < b$라 하자. $q \le -1$이면 $a \le -b + r < 0$이 되므로 $q \ge 0$이다. 곱 (9)와 법칙 (6)에 의해 $b_X \cdot q_X + r_X = (bq + r)_X = a_X$이고, 유한 (2)에 의해 $r_X \prec b_X$이다. (1)의 유일성에 의해 $\kappa = q_X$, $\rho = r_X$이다.

**5의 증명.** (1)에서 $\beta = \omega$로 둔다. 유한 (3)의 (i)에 의해 $\rho \prec \omega$인 것은 $\rho = n_X$인 정수 $n \ge 0$이 있을 때이고 그런 $n$은 하나뿐이므로 첫 문장이 성립한다. $n = 0$이면 $\alpha = \omega\kappa$이고, $\kappa = 0$이면 $\alpha = 0$, $\kappa \ne 0$이면 곱 (8)에 의해 $\alpha$는 극한 서수이다. $n \ge 1$이면 $\alpha = (\omega\kappa + (n - 1)_X) + 1$은 다음 서수이므로 $0$도 극한 서수도 아니다.
:::

## 예시와 반례

:::example[$\omega$로 나누기]
$\alpha = \omega \cdot \omega + \omega \cdot 3 + 5$이면 왼쪽 분배법칙에 의해 $\alpha = \omega(\omega + 3) + 5$입니다. $5 \prec \omega$이므로 몫은 $\omega + 3$, 나머지는 $5$입니다. $\alpha$는 다음 서수이고, $5$를 뺀 $\omega \cdot \omega + \omega \cdot 3$은 극한 서수입니다.
:::

:::example[유한 서수로 나누기]
$\omega + 1$을 $2$로 나눕니다. $2 \cdot \omega = \omega$이므로 $\omega + 1 = 2 \cdot \omega + 1$이고, 몫은 $\omega$, 나머지는 $1$입니다. $\omega$를 $2$로 나누면 몫이 $\omega$이고 나머지가 $0$입니다. 몫이 나누어지는 서수와 같을 수 있으므로 (2)의 $\kappa \preceq \alpha$에서 등호를 뺄 수 없습니다.
:::

:::counterexample[나누는 서수를 오른쪽에 둔 식]
$\omega = \kappa \cdot 2 + \rho$이고 $\rho \prec 2$인 $\kappa$, $\rho$는 없습니다. $\kappa$가 유한 서수이면 오른쪽도 유한 서수입니다. $\omega \preceq \kappa$이면 $\kappa \cdot 2 = \kappa + \kappa \succeq \omega + \omega \succ \omega$입니다. 그래서 (1)에서 $\beta$는 왼쪽에 있어야 합니다.
:::

## 확인 질문

:::check[$\beta = 0$이면 (1)은 어떻게 되는가?]
$\rho \prec 0$인 $\rho$가 없으므로 조건을 만족하는 쌍이 하나도 없습니다. 정수를 $0$으로 나눌 때와 같습니다.
:::

:::check[$\alpha$의 $\omega$로 나눈 나머지가 $n$이고 $m$이 유한 서수이면 $\alpha + m$을 $\omega$로 나눈 나머지는 무엇인가?]
$\alpha = \omega\kappa + n$이면 $\alpha + m = \omega\kappa + (n + m)$이고 $n + m$은 유한 서수이므로 나머지는 $n + m$이고 몫은 그대로 $\kappa$입니다. 앞에 더하면 다릅니다. $\kappa \ne 0$이면 $\omega \preceq \alpha$이므로 $m + \alpha = \alpha$이고 나머지도 $n$ 그대로입니다.
:::
