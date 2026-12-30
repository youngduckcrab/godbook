---
title: ω의 거듭제곱
title_en: "Powers of ω"
aliases: [합에 닫힌 서수, 덧셈에 관해 분해되지 않는 서수, additively indecomposable ordinal, additively principal ordinal]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "ω 의 거듭제곱보다 작은 두 서수의 합은 다시 그 거듭제곱보다 작고, 작은 서수를 앞에 더하면 사라진다는 것을 보이며, 0 이 아닌 서수 가운데 이 성질을 갖는 것이 ω 의 거듭제곱뿐임을 증명한다."
requires: [self-pairing-set, order-type-in-a-hartogs-set, finite-ordinals-and-omega, ordinal-addition, laws-of-ordinal-addition, ordinal-multiplication, ordinal-exponentiation, laws-of-ordinal-exponentiation]
sources:
  - ref: mathlib4-set-theory
    loc: "isPrincipal_add_iff_add_left_eq_self, isPrincipal_add_omega0_opow, add_omega0_opow, add_of_omega0_opow_le, isPrincipal_add_iff_zero_or_omega0_opow, SetTheory/Ordinal/Principal.lean:170, 210, 220, 223, 234; omega0_opow_mul_nat_lt, SetTheory/Ordinal/Exponential.lean:495"
    checked: original
    note: "출처는 연산에 닫힌 서수를 principal 이라 부르고 0 도 여기에 넣는다. 이 항목의 (1)은 isPrincipal_add_omega0_opow 에, (2)는 add_of_omega0_opow_le 와 add_omega0_opow 에, (3)은 isPrincipal_add_iff_add_left_eq_self 와 isPrincipal_add_iff_zero_or_omega0_opow 에, (4)는 omega0_opow_mul_nat_lt 에 해당한다. 출처도 (1)을 서수를 더 작은 지수의 ω 의 거듭제곱의 유한 배로 눌러서 증명한다(210–218)."
  - ref: open-logic-project-text
    loc: "ℵ-Fixed Points 절, stagesize 의 증명, content/set-theory/card-arithmetic/fix.tex:111–123"
    checked: original
    note: "출처는 ω + ω · ω = ω · ω 를 분배법칙으로 얻고, ω · ω ≤ α 이면 ω + α = α 라고 적는다. (2)의 보기이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $H(X)$의 순서와 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한 서수 $n_X$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 합은 [[ordinal-addition|서수의 합]], 곱은 [[ordinal-multiplication|서수의 곱]], 거듭제곱은 [[ordinal-exponentiation|서수의 거듭제곱]]의 것이다. 유한 서수 $n_X$는 정수와 같은 글자 $n$으로 쓴다. $\alpha, \beta, \gamma, \delta \in H(X)$라 하자. 다음이 성립한다.

1. (합에 닫혀 있다) $\alpha \prec \omega^\beta$이고 $\gamma \prec \omega^\beta$이면 $\alpha + \gamma \prec \omega^\beta$이다.
2. (앞에서 사라진다) $\alpha \prec \omega^\beta$이고 $\omega^\beta \preceq \delta$이면 $\alpha + \delta = \delta$이다. 특히 $\gamma \prec \beta$이면 $\omega^\gamma + \omega^\beta = \omega^\beta$이다.
3. ($\omega$의 거듭제곱의 특징) $\delta \ne 0$이면 다음 셋은 서로 같다.
   - (i) $\alpha \prec \delta$이고 $\gamma \prec \delta$인 모든 $\alpha, \gamma \in H(X)$에서 $\alpha + \gamma \prec \delta$이다.
   - (ii) $\alpha \prec \delta$인 모든 $\alpha \in H(X)$에서 $\alpha + \delta = \delta$이다.
   - (iii) $\delta = \omega^\beta$인 $\beta \in H(X)$가 있다.

   (iii)의 $\beta$는 있으면 하나뿐이다.
4. (유한 배) $n$이 $0$ 이상인 정수이면 $\omega^\beta \cdot n \prec \omega^{\beta + 1}$이다. 따라서 $\beta \prec \gamma$이면 $\omega^\beta \cdot n \prec \omega^\gamma$이다.
:::

:::english
Let $X$ be a self-pairing set. The order of $H(X)$, $0$, finite ordinals $n_X$, $\omega$, sums, products and powers are as in the entries cited above, and the finite ordinal $n_X$ is written with the same letter $n$ as the integer. Let $\alpha, \beta, \gamma, \delta \in H(X)$. The following hold.

1. (Closed under sums) If $\alpha \prec \omega^\beta$ and $\gamma \prec \omega^\beta$, then $\alpha + \gamma \prec \omega^\beta$.
2. (Absorbed from the left) If $\alpha \prec \omega^\beta$ and $\omega^\beta \preceq \delta$, then $\alpha + \delta = \delta$. In particular $\omega^\gamma + \omega^\beta = \omega^\beta$ if $\gamma \prec \beta$.
3. (Characterization of the powers of $\omega$) If $\delta \ne 0$, the following three are equivalent.
   - (i) $\alpha + \gamma \prec \delta$ for all $\alpha, \gamma \in H(X)$ with $\alpha \prec \delta$ and $\gamma \prec \delta$.
   - (ii) $\alpha + \delta = \delta$ for all $\alpha \in H(X)$ with $\alpha \prec \delta$.
   - (iii) $\delta = \omega^\beta$ for some $\beta \in H(X)$.

   There is at most one $\beta$ as in (iii).
4. (Finite multiples) $\omega^\beta \cdot n \prec \omega^{\beta + 1}$ for every integer $n \ge 0$. Hence $\omega^\beta \cdot n \prec \omega^\gamma$ if $\beta \prec \gamma$.
:::

## 직관

자연수를 몇 개 더해도 자연수이므로 $\omega$는 그 앞의 서수들을 더해서는 닿을 수 없습니다. $\omega^2$도 그렇습니다. $\omega^2$보다 작은 서수는 $\omega \cdot a + b$ 꼴이고, 이런 것 둘을 더해도 $\omega$의 계수가 유한한 만큼 커질 뿐입니다. $\omega \cdot 2$는 다릅니다. $\omega$ 둘을 더하면 바로 $\omega \cdot 2$가 됩니다. 이 항목은 더해서 닿을 수 없는 서수가 $0$을 빼면 정확히 $\omega$의 거듭제곱이라고 말합니다.

(2)는 자릿수가 많은 수 앞에서 자잘한 것이 사라지는 일입니다. 짧은 줄을 긴 줄 앞에 이어 붙이면, 긴 줄이 $\omega^\beta$만큼 길 때 앞의 짧은 줄은 흡수되어 모양이 바뀌지 않습니다. 뒤에 붙이면 흡수되지 않습니다.

## 증명

:::idea
$0$이 아닌 서수는 가장 큰 $\omega$의 거듭제곱의 유한 배로 위에서 눌립니다. 두 서수를 같은 거듭제곱의 유한 배로 누르면 합도 유한 배로 눌립니다.
:::

:::hint
$\alpha \prec \omega^{\eta} \cdot m$이고 $\gamma \prec \omega^\eta \cdot m'$이면 $\alpha + \gamma$는 무엇보다 작습니까?
:::

:::proof
"유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "합법칙 (n)"은 [[laws-of-ordinal-addition|서수의 합의 법칙]], "곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "거듭 (n)"은 [[ordinal-exponentiation|서수의 거듭제곱]], "지수 (n)"은 [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 번호이다. $2 \preceq \omega$이므로 지수 (3)과 (5)를 밑 $\omega$에 쓸 수 있다. 거듭 (4)에 의해 모든 $\beta$에서 $\omega^\beta \ne 0$이다.

**4의 증명.** 유한 (3)의 (i)에 의해 $n \prec \omega$이고 $\omega^\beta \ne 0$이므로, 곱 (7)의 (i)과 거듭 (5)의 (i)에 의해 $\omega^\beta \cdot n \prec \omega^\beta \cdot \omega = \omega^{\beta + 1}$이다. $\beta \prec \gamma$이면 $\beta + 1 \preceq \gamma$이므로 지수 (3)의 (i)에 의해 $\omega^{\beta + 1} \preceq \omega^\gamma$이다.

**1의 증명.** $\alpha = 0$이면 $\alpha + \gamma = \gamma$이고 $\gamma = 0$이면 $\alpha + \gamma = \alpha$이므로([[ordinal-addition|서수의 합]]의 (4)) 결론이 성립한다. $\alpha \ne 0$이고 $\gamma \ne 0$이라 하자. 지수 (5)에 의해 $\alpha = \omega^{\beta_1} \cdot \kappa + \rho$, $\kappa \prec \omega$, $\rho \prec \omega^{\beta_1} \preceq \alpha$인 $\beta_1, \kappa, \rho$가 있다. 유한 (3)의 (i)에 의해 $\kappa$는 유한 서수 $a$이고, 합법칙 (2)와 곱 (4)의 (i)에 의해
$$
\begin{aligned}
\alpha = \omega^{\beta_1} \cdot a + \rho &\prec \omega^{\beta_1} \cdot a + \omega^{\beta_1} \\
&= \omega^{\beta_1} \cdot (a + 1)
\end{aligned}
$$
이다. $\omega^{\beta_1} \preceq \alpha \prec \omega^\beta$이므로 지수 (3)의 (i)에 의해 $\beta_1 \prec \beta$이다. 같은 방법으로 $\gamma \prec \omega^{\beta_2} \cdot (b + 1)$이고 $\beta_2 \prec \beta$인 $\beta_2 \in H(X)$와 정수 $b \ge 0$이 있다. $\beta_1$과 $\beta_2$ 가운데 작지 않은 것을 $\eta$라 하면 $\eta \prec \beta$이고, 지수 (3)의 (i)과 곱 (7)의 (ii)에 의해 $\alpha \prec \omega^\eta \cdot (a + 1)$, $\gamma \prec \omega^\eta \cdot (b + 1)$이다. 합법칙 (2)와 (3), 곱 (5)와 유한 서수의 합(합법칙 (6))에 의해
$$
\begin{aligned}
\alpha + \gamma &\prec \alpha + \omega^\eta \cdot (b + 1) \\
&\preceq \omega^\eta \cdot (a + 1) + \omega^\eta \cdot (b + 1) \\
&= \omega^\eta \cdot (a + b + 2)
\end{aligned}
$$
이다. (4)에 의해 마지막 서수는 $\omega^\beta$보다 작다.

**2의 증명.** 먼저 $\delta = \omega^\beta$인 경우를 보인다. $\alpha \prec \omega^\beta$이므로 합법칙 (4)에 의해 $\alpha + \varepsilon = \omega^\beta$이고 $\varepsilon \preceq \omega^\beta$인 $\varepsilon \in H(X)$가 있다. $\varepsilon \prec \omega^\beta$이면 (1)에 의해 $\alpha + \varepsilon \prec \omega^\beta$가 되어 모순이므로 $\varepsilon = \omega^\beta$이다. 곧 $\alpha + \omega^\beta = \omega^\beta$이다. 일반의 경우에는 합법칙 (4)에 의해 $\delta = \omega^\beta + \zeta$인 $\zeta$가 있고, 합법칙 (1)에 의해
$$
\begin{aligned}
\alpha + \delta &= (\alpha + \omega^\beta) + \zeta \\
&= \omega^\beta + \zeta = \delta
\end{aligned}
$$
이다. $\gamma \prec \beta$이면 지수 (3)의 (i)에 의해 $\omega^\gamma \prec \omega^\beta$이므로 둘째 문장이 나온다.

**3의 증명.** (iii)이 성립하면 (2)에 의해 (ii)가 성립한다. (ii)가 성립하고 $\alpha \prec \delta$, $\gamma \prec \delta$이면 합법칙 (2)에 의해 $\alpha + \gamma \prec \alpha + \delta = \delta$이므로 (i)이 성립한다.

(i)이 성립한다고 하자. $\delta \ne 0$이므로 지수 (5)에 의해 $\delta = \omega^\beta \cdot \kappa + \rho$, $0 \prec \kappa \prec \omega$, $\rho \prec \omega^\beta \preceq \delta$인 $\beta, \kappa, \rho$가 있다. $\rho \ne 0$이면 합법칙 (2)에 의해 $\omega^\beta \cdot \kappa \prec \omega^\beta \cdot \kappa + \rho = \delta$이고 $\rho \prec \delta$이므로 (i)에 의해 $\delta \prec \delta$가 되어 모순이다. 따라서 $\rho = 0$이고 $\delta = \omega^\beta \cdot \kappa$이다. $\kappa$는 유한 서수 $n$이고 $n \ge 1$이다. $n \ge 2$라고 하면 곱 (4)의 (i)에 의해 $\delta = \omega^\beta \cdot (n - 1) + \omega^\beta$이고, $n - 1 \prec n$과 $1 \prec n$에서 곱 (7)의 (i)과 (3)에 의해 $\omega^\beta \cdot (n - 1) \prec \delta$, $\omega^\beta = \omega^\beta \cdot 1 \prec \delta$이므로 (i)에 의해 $\delta \prec \delta$가 되어 모순이다. 따라서 $n = 1$이고 $\delta = \omega^\beta$이다.

$\beta$가 하나뿐이라는 것은 지수 (3)의 (i)이다.
:::

## 예시와 반례

:::example[작은 거듭제곱]
$\omega^0 = 1$보다 작은 서수는 $0$뿐이고 $0 + 0 = 0 \prec 1$이므로 (1)이 성립합니다. $\omega^1 = \omega$에서는 (1)이 유한 서수의 합은 유한 서수라는 말입니다. $\omega^2$에서는 예를 들어 $\omega \cdot 5 + 3$과 $\omega \cdot 4$의 합이 $\omega \cdot 9$이고 $\omega^2$보다 작습니다.
:::

:::counterexample[$\omega^2 + \omega$는 (i)을 만족하지 않는다]
$\delta = \omega^2 + \omega$라 합시다. $\omega^2 \prec \delta$이고 $\omega \prec \delta$이지만 둘의 합은 $\delta$와 같으므로 $\delta$보다 작지 않습니다. (ii)도 깨집니다. $\omega^2 + \delta = \omega^2 \cdot 2 + \omega$이고 이것은 $\delta$와 다릅니다.
:::

:::counterexample[뒤에 더하면 사라지지 않는다]
$\omega + \omega^2 = \omega^2$이지만, $\omega \ne 0$이므로 $\omega^2 + \omega$는 $\omega^2$보다 큽니다. (2)는 작은 쪽을 앞에 더할 때의 이야기입니다.
:::

## 확인 질문

:::check[$\omega^3 + \omega + \omega^4 + \omega^2$을 간단히 하면?]
$\omega^4 + \omega^2$입니다. (1)에 의해 $\omega^3 + \omega \prec \omega^4$이므로 (2)에 의해 $\omega^4$ 앞에서 사라집니다.
:::

:::check[$0$은 (3)의 (i)과 (ii)를 만족하는가?]
만족합니다. $0$보다 작은 서수가 없으므로 두 조건 모두 따질 것이 없습니다. 그러나 $\omega^\beta$는 $0$이 아니므로 (iii)은 만족하지 않습니다. (3)에서 $\delta \ne 0$을 가정한 까닭입니다.
:::
