---
title: ε₀
title_en: "Epsilon Zero"
aliases: [엡실론 제로, 엡실론 영, epsilon zero, epsilon nought, ω를 밑으로 하는 거듭제곱의 고정점]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "1 에서 시작해 ω 의 지수로 올리는 일을 되풀이해 얻는 서수들의 상한 ε₀ 를 치환 공리와 선택 없이 만들고, 이것이 ω 의 거듭제곱의 값이 자기 자신과 같은 가장 작은 서수이며 그 아래가 덧셈, 곱셈, 거듭제곱에 닫혀 있음을 증명한다."
requires: [self-pairing-set, order-type-in-a-hartogs-set, well-orders-on-subsets, nested-hartogs-sets, successor-limit-and-supremum-of-ordinals, supremum-of-represented-ordinals, finite-ordinals-and-omega, normal-functions-on-well-ordered-sets, ordinal-addition, ordinal-multiplication, ordinal-exponentiation, laws-of-ordinal-exponentiation, powers-of-omega, cantor-normal-form, natural-sum-of-ordinals, recursion-theorem, mathematical-induction, comparing-cardinalities]
sources:
  - ref: mathlib4-set-theory
    loc: "epsilon_zero_eq_nfp, epsilon_zero_le_of_omega0_opow_le, omega0_opow_epsilon, isPrincipal_opow_epsilon, lt_epsilon_zero, omega0_lt_epsilon, epsilon_zero_lt_omega_one, SetTheory/Ordinal/Veblen.lean:542, 552, 563, 566, 575, 584, 759"
    checked: original
    note: "출처는 ε₀ 를 0 에서 시작해 ω 의 거듭제곱을 되풀이한 값들의 상한으로 적는다. 이 항목은 1 에서 시작하고, 0 에서 시작한 열과는 첫 항 하나만큼 어긋날 뿐이다. 상한이 있다는 것은 정렬에서 정렬로 가는 함수를 되풀이해 X 의 부분집합 위의 정렬의 열을 만들어 얻는다. 마지막 정리의 ω₁ 보다 작다는 것이 (5)의 가산이라는 말에 해당한다."
  - ref: rathjen-goodstein-revisited
    loc: "1절 p.3; 2절 Cantor normal forms, p.4"
    checked: original
    note: "출처는 ε₀ 를 ω^β = β 인 가장 작은 서수 β 로 정하고, 그 아래의 서수의 표준형에서 지수가 그 서수보다 작다고 적는다. (2)와 (3)이 이것이다. p.3 에는 굿스타인이 쓴 열 ϑ₀ = ω, ϑ_{k+1} = ω^{ϑ_k} 가 있고, ϑ_k 는 이 항목의 e_{k+1} 이다. p.4 의 complete Cantor normal form 은 지수까지 모두 표준형으로 풀어 쓴 식이며 첫 예시와 같은 생각이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $H(X)$의 순서와 $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], 상한과 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 거듭제곱은 [[ordinal-exponentiation|서수의 거듭제곱]], 자연합은 [[natural-sum-of-ordinals|자연합]]의 것이다.

[[recursion-theorem|재귀 정리]]로 $X$의 서수 $e_0, e_1, e_2, \dots$을
$$e_0 = 1, \qquad e_{n+1} = \omega^{e_n}$$
으로 정한다. $n$은 $0$ 이상인 정수이다. 다음이 성립한다. $\alpha, \beta \in H(X)$이다.

1. (있다) 모든 $n \ge 0$에서 $e_n \prec e_{n+1}$이고, $\{e_n : n \ge 0\}$은 $H(X)$에서 상한을 갖는다. 이 상한을 $\varepsilon_0$이라 한다. $\varepsilon_0$은 극한 서수이고 $\omega \prec \varepsilon_0$이다. $\alpha \prec \varepsilon_0$인 것은 정확히 $\alpha \prec e_n$인 $n$이 있을 때이다.
2. (가장 작은 고정점) $\omega^{\varepsilon_0} = \varepsilon_0$이다. $\omega^\alpha = \alpha$이면 $\varepsilon_0 \preceq \alpha$이다.
3. (표준형의 지수) $\alpha \prec \varepsilon_0$이면 $\alpha \prec \omega^\alpha$이고, $\alpha$의 [[cantor-normal-form|칸토어 표준형]]의 모든 지수는 $\alpha$보다 작다. 또 $\alpha \prec \varepsilon_0$인 것은 정확히 $\alpha$의 표준형의 모든 지수가 $\varepsilon_0$보다 작을 때이다.
4. (연산에 닫혀 있다) $\alpha \prec \varepsilon_0$이고 $\beta \prec \varepsilon_0$이면 $\alpha + \beta$, $\alpha \mathbin{\natural} \beta$, $\alpha \cdot \beta$, $\alpha^\beta$는 모두 $\varepsilon_0$보다 작다.
5. (집합을 키우기, 가산) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{X,Y}$는 $H(X)$의 $\varepsilon_0$을 $H(Y)$의 $\varepsilon_0$으로 보낸다. 또 $|H(X)_{\prec \varepsilon_0}| \le |\mathbb{N}|$이다.
:::

:::english
Let $X$ be a self-pairing set. The order of $H(X)$, $H(X)_{\prec \alpha}$, suprema, limit ordinals, finite ordinals, $\omega$, powers and natural sums are as in the entries cited above.

By the recursion theorem, define ordinals $e_0, e_1, e_2, \dots$ of $X$ by
$$e_0 = 1, \qquad e_{n+1} = \omega^{e_n},$$
where $n$ is an integer $\ge 0$. The following hold for $\alpha, \beta \in H(X)$.

1. (Existence) $e_n \prec e_{n+1}$ for all $n \ge 0$, and $\{e_n : n \ge 0\}$ has a supremum in $H(X)$. This supremum is called $\varepsilon_0$. It is a limit ordinal and $\omega \prec \varepsilon_0$. Moreover $\alpha \prec \varepsilon_0$ exactly when $\alpha \prec e_n$ for some $n$.
2. (Least fixed point) $\omega^{\varepsilon_0} = \varepsilon_0$. If $\omega^\alpha = \alpha$, then $\varepsilon_0 \preceq \alpha$.
3. (Exponents of the normal form) If $\alpha \prec \varepsilon_0$, then $\alpha \prec \omega^\alpha$, and all exponents of the Cantor normal form of $\alpha$ are less than $\alpha$. Moreover $\alpha \prec \varepsilon_0$ exactly when all exponents of the normal form of $\alpha$ are less than $\varepsilon_0$.
4. (Closed under the operations) If $\alpha \prec \varepsilon_0$ and $\beta \prec \varepsilon_0$, then $\alpha + \beta$, $\alpha \mathbin{\natural} \beta$, $\alpha \cdot \beta$ and $\alpha^\beta$ are all less than $\varepsilon_0$.
5. (Enlarging the set, countability) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then $j_{X,Y}$ sends the $\varepsilon_0$ of $H(X)$ to the $\varepsilon_0$ of $H(Y)$. Also $|H(X)_{\prec \varepsilon_0}| \le |\mathbb{N}|$.
:::

## 직관

$1, \omega, \omega^\omega, \omega^{\omega^\omega}, \dots$으로 지수의 탑을 한 층씩 쌓으면 그때마다 훨씬 긴 줄이 됩니다. 이 탑들을 모두 넘어서는 첫 서수가 $\varepsilon_0$입니다. 탑의 맨 위에 한 층을 더 얹어도 이미 넘어선 것들 사이에서 한 칸 움직일 뿐이므로, $\varepsilon_0$은 $\omega$의 지수에 올려도 커지지 않습니다.

$\varepsilon_0$보다 작은 서수에서는 표준형의 지수가 반드시 자기보다 작습니다. 그래서 지수를 다시 표준형으로 적고, 그 지수를 또 표준형으로 적는 일을 되풀이하면 유한 번에 끝나고, $\omega$와 자연수와 덧셈과 곱셈과 거듭제곱만으로 된 식이 남습니다. $\varepsilon_0$ 자신은 이렇게 적히지 않는 첫 서수입니다. 표준형이 $\omega^{\varepsilon_0}$이라서 풀어 쓰려고 하면 제자리로 돌아옵니다.

"큰 서수"처럼 보이지만 $\varepsilon_0$보다 작은 서수는 모두 합해 가산 개입니다. 유한한 식으로 적히는 것들이기 때문입니다.

이 사이트에서는 서수들의 열의 상한이 $H(X)$ 안에 있다는 것이 저절로 나오지 않습니다. 아래 증명은 서수마다 그것을 나타내는 $X$의 부분집합 위의 정렬을 함께 들고 다니는 방법으로, 고르는 일 없이 상한을 얻습니다.

## 증명

:::idea
거듭제곱을 정렬에서 정렬로 가는 함수로 되풀이하면 $e_n$을 나타내는 정렬의 열이 한꺼번에 생기고, 그러면 상한이 있습니다. 고정점이라는 것은 거듭제곱이 상한을 상한으로 보내기 때문입니다.
:::

:::hint
$\omega^\alpha = \alpha$이면 $e_0 \preceq \alpha$입니다. 양쪽을 $\omega$의 지수에 올리면 무엇이 나옵니까?
:::

:::proof
"표준 (n)"은 [[cantor-normal-form|칸토어 표준형]], "ω (n)"은 [[powers-of-omega|ω의 거듭제곱]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "거듭 (n)"은 [[ordinal-exponentiation|서수의 거듭제곱]], "지수 (n)"은 [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 번호이다. 지수 (3)은 밑 $\omega$에 쓴다. $\mathcal{W}(X)$와 $[p]$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이다.

**1의 증명.** $e_0 = 1 \prec \omega = \omega^1 = e_1$이고(거듭 (4)), $e_n \prec e_{n+1}$이면 지수 (3)의 (i)에 의해 $e_{n+1} = \omega^{e_n} \prec \omega^{e_{n+1}} = e_{n+2}$이다. [[mathematical-induction|귀납법]]에 의해 모든 $n$에서 $e_n \prec e_{n+1}$이다.

$A = H(X)_{\prec \omega}$라 하자. $A$는 $0$을 원소로 가지므로 공집합이 아니고, [[order-type-in-a-hartogs-set|순서형과 서수]]의 (3)에 의해 $|A| \le |X|$이고 $\operatorname{ot}_X(A) = \omega$이다. 거듭 (8)에 의해 모든 $p \in \mathcal{W}(X)$에서 $[E(p)] = \omega^{[p]}$인 함수 $E : \mathcal{W}(X) \to \mathcal{W}(X)$가 있다. $[p_1] = 1$인 $p_1 \in \mathcal{W}(X)$ 하나를 잡고 [[recursion-theorem|재귀 정리]]로 $p(1) = p_1$, $p(n + 1) = E(p(n))$인 함수 $p : \mathbb{N} \to \mathcal{W}(X)$를 정하면, 귀납법에 의해 모든 자연수 $n$에서 $[p(n)] = e_{n-1}$이다. $X$는 짝지을 수 있는 집합이므로 [[supremum-of-represented-ordinals|대표가 주어진 서수의 상한]]의 (4)에 의해 $\{e_n : n \ge 0\}$은 상한 $\varepsilon_0$을 갖는다.

$e_n \prec e_{n+1}$이므로 $\{e_n : n \ge 0\}$은 최대 원소를 갖지 않고, 상한 (3)의 (iii)에 의해 $\varepsilon_0$은 이 집합에 속하지 않는 극한 서수이다. $e_1 = \omega$이므로 $\omega \prec \varepsilon_0$이다. 마지막 문장은 상한 (3)의 (ii)이다.

**2의 증명.** 지수 (3)의 (ii)에 의해 $\beta$를 $\omega^\beta$로 보내는 함수는 정규함수이므로 [[normal-functions-on-well-ordered-sets|정규함수]]의 (2)에 의해
$$
\begin{aligned}
\omega^{\varepsilon_0} &= \sup\{\omega^{e_n} : n \ge 0\} \\
&= \sup\{e_{n+1} : n \ge 0\} = \varepsilon_0
\end{aligned}
$$
이다. 마지막 등식은 $e_0 \prec e_1$이므로 $e_0$을 빼도 상계가 같다는 것이다.

$\omega^\alpha = \alpha$라 하자. $\omega^\alpha \ne 0$이므로 $e_0 = 1 \preceq \alpha$이다. $e_n \preceq \alpha$이면 $e_{n+1} = \omega^{e_n} \preceq \omega^\alpha = \alpha$이다. 귀납법에 의해 $\alpha$는 $\{e_n : n \ge 0\}$의 상계이므로 $\varepsilon_0 \preceq \alpha$이다.

**3의 증명.** $\alpha \prec \varepsilon_0$이라 하자. 지수 (3)의 (ii)에 의해 $\alpha \preceq \omega^\alpha$이고, (2)에 의해 $\alpha \ne \omega^\alpha$이므로 $\alpha \prec \omega^\alpha$이다. 표준 (4)에 의해 $\alpha$의 모든 지수는 $\alpha$보다 작다. 마지막 문장은 $\varepsilon_0 = \omega^{\varepsilon_0}$이므로 표준 (4)에서 $\gamma = \varepsilon_0$으로 둔 것이다.

**4의 증명.** $\varepsilon_0 = \omega^{\varepsilon_0}$이므로 $\alpha + \beta \prec \varepsilon_0$은 ω (1)이고, $\alpha \mathbin{\natural} \beta \prec \varepsilon_0$은 [[natural-sum-of-ordinals|자연합]]의 (4)이다.

(1)에 의해 $\alpha \prec e_n$, $\beta \prec e_m$인 $n$, $m$이 있다. $n$, $m$ 가운데 작지 않은 것을 $k$라 하면 $\alpha, \beta \preceq e_k \preceq e_{k+1} = \omega^{e_k}$이다. [[ordinal-multiplication|서수의 곱]]의 (7)의 (ii)와 지수 (1)에 의해
$$
\alpha \cdot \beta \preceq \omega^{e_k} \cdot \omega^{e_k} = \omega^{e_k + e_k}
$$
이고, 이미 보인 것에 의해 $e_k + e_k \prec \varepsilon_0$이므로 지수 (3)의 (i)에 의해 $\omega^{e_k + e_k} \prec \omega^{\varepsilon_0} = \varepsilon_0$이다. 지수 (4)와 (2)에 의해
$$
\alpha^\beta \preceq (\omega^{e_k})^\beta = \omega^{e_k \cdot \beta}
$$
이고, 방금 보인 것에 의해 $e_k \cdot \beta \prec \varepsilon_0$이므로 같은 까닭으로 $\alpha^\beta \prec \varepsilon_0$이다.

**5의 증명.** $j = j_{X,Y}$라 하고 $H(Y)$에서 정한 $e_n$을 $e'_n$으로 쓰자. $j(1) = 1$, $j(\omega) = \omega$이고([[finite-ordinals-and-omega|유한 서수와 ω]]의 (5)) $j(\omega^\beta) = \omega^{j(\beta)}$이므로(거듭 (7)) 귀납법에 의해 $j(e_n) = e'_n$이다. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (6)의 (iii)에 의해 $j(\varepsilon_0)$은 $\{e'_n : n \ge 0\}$의 상한, 곧 $H(Y)$의 $\varepsilon_0$이다.

$\mathbb{N}$은 짝지을 수 있는 집합이고(짝지을 수 있는 집합의 (5)) $|\mathbb{N}| \le |X|$이므로, 방금 보인 것에 의해 $j_{\mathbb{N}, X}$는 $H(\mathbb{N})$의 $\varepsilon_0$을 $H(X)$의 $\varepsilon_0$으로 보낸다. 집합을 키울 때의 서수의 (2)에 의해 $j_{\mathbb{N}, X}$는 $H(\mathbb{N})_{\prec \varepsilon_0}$에서 $H(X)_{\prec \varepsilon_0}$으로의 전단사를 주고, 순서형과 서수의 (3)에 의해 $|H(\mathbb{N})_{\prec \varepsilon_0}| \le |\mathbb{N}|$이다. 따라서 $|H(X)_{\prec \varepsilon_0}| \le |\mathbb{N}|$이다([[comparing-cardinalities|크기의 비교]]).
:::

## 예시와 반례

:::example[$\varepsilon_0$보다 작은 서수를 끝까지 풀어 쓰기]
$\alpha = \omega^{\omega^{\omega} + \omega \cdot 2} \cdot 3 + \omega^5$이라 합시다. 지수는 $\omega^\omega + \omega \cdot 2$와 $5$이고 모두 $\alpha$보다 작습니다. 첫 지수의 표준형의 지수는 $\omega$와 $1$이고, $\omega = \omega^1$의 지수는 $1$, $1 = \omega^0$의 지수는 $0$입니다. $0$에는 지수가 없으므로 풀어 쓰기가 끝납니다.
:::

:::counterexample[$\varepsilon_0$에서는 지수가 작아지지 않는다]
$\varepsilon_0$의 표준형은 $\omega^{\varepsilon_0} \cdot 1$이고 그 지수는 $\varepsilon_0$ 자신입니다. (3)에서 $\alpha \prec \varepsilon_0$이라는 가정을 빼면 지수가 $\alpha$보다 작다는 말이 거짓이 됩니다. $\alpha \preceq \omega^\alpha$만 남습니다.
:::

:::example[$\varepsilon_0$의 다음]
$\varepsilon_0 + 1$에서는 $\omega^{\varepsilon_0 + 1} = \varepsilon_0 \cdot \omega$이고 이것은 $\varepsilon_0 + 1$보다 큽니다. 그러므로 $\varepsilon_0$보다 큰 서수가 모두 고정점인 것은 아닙니다. $\varepsilon_0 + 1$의 표준형은 $\omega^{\varepsilon_0} + 1$이고 지수는 $\varepsilon_0$과 $0$입니다.
:::

## 확인 질문

:::check[$\omega^{\omega^\omega} \cdot 7 + \omega^{100}$은 $\varepsilon_0$보다 작은가?]
작습니다. 지수 $\omega^\omega = e_2$와 $100$이 $\varepsilon_0$보다 작으므로 (3)의 마지막 문장을 씁니다. (4)를 되풀이해 써도 됩니다.
:::

:::check[$e_0 = 0$으로 시작하면 상한이 달라지는가?]
달라지지 않습니다. $\omega^0 = 1$이므로 열이 $0, 1, \omega, \omega^\omega, \dots$이 되어 앞에 $0$이 하나 붙을 뿐이고 상계가 같습니다. $\varepsilon_0$에서 시작하면 모든 항이 $\varepsilon_0$입니다.
:::
