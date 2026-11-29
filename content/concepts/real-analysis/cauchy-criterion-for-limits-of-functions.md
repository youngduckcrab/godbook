---
title: 함수의 극한에 대한 코시 판정법
title_en: Cauchy Criterion for Limits of Functions
aliases: [함수의 코시 판정법, 함수의 극한의 코시 조건, Cauchy criterion for functions]
kind: theorem
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 함수가 극한의 자리에서 수렴하는 것은 정확히, 모든 양수 ε 에 대하여 그 자리 가까이의 어느 두 점에서도 함숫값의 차가 ε 보다 작을 때이다. 극한값을 미리 알지 못해도 수렴을 판정할 수 있고, 수열을 고르지 않고 상한과 하한으로 증명한다.
requires: [prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, sequence, cauchy-sequence, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, real-valued-function, cluster-point, limit-of-a-function, one-sided-limit, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Limits Inferior and Superior, Definition 2.1.10, Theorem 2.1.11 (trench_real_analysis.tex:3807–3912); 연습문제 2.1.26 (tex:4187–4211), 2.1.36, 2.1.38–2.1.41 (tex:4307–4403); 2.2 Continuity, 연습문제 2.2.31 (tex:5698–5707)"
    checked: original
    note: "출처의 Exercise 2.1.38(tex:4364)은 lim_{x→x₀−} f(x) 가 (유한하게) 있는 것은 정확히 모든 ε > 0 에 δ > 0 이 있어 x₀ − δ < x₁, x₂ < x₀ 이면 |f(x₁) − f(x₂)| < ε 일 때라는 것을 증명하라는 것이고, 이 항목의 (2)의 (나)이다. 출처의 힌트는 f 가 어떤 구간 (a, x₀) 에서 유계임을 보이고 왼쪽 상극한과 하극한이 같음을 보인 뒤 Exercise 2.1.36 (c)(상극한 = 하극한 이면 극한이 있다)를 쓰라는 것이며, 힌트의 식은 'lim sup_{x→0−}' 로 적혀 있는데 문맥상 x → x₀− 이다. 출처의 왼쪽 상극한(Definition 2.1.10, tex:3816)은 S_f(x; x₀) = sup_{x≤t<x₀} f(t) 의 x → x₀− 극한이다. 이 항목은 상극한을 정의하지 않고, δ 에 따라 줄어드는 집합 위의 하한들의 상한 A 와 상한들의 하한 B 를 직접 잡아 A = B 를 보인다(단조함수의 극한을 거치지 않는다). 출처는 정의역을 구간 (a, x₀) 으로 두지만 이 항목은 자리의 조건만 요구한다. 오른쪽과 두 쪽의 상극한·하극한은 Exercise 2.1.39–2.1.41 에 있다. 반례 '정수점에서만 1 인 함수의 코시 조건'은 Exercise 2.1.26(tex:4187–4211, 어느 빠진 근방에나 |f(x₁) − f(x₂)| ≥ ε₀ 인 두 점이 있으면 극한이 없다는 판정과 (b)의 x → ∞ 판)과 같은 발상이다. 출처 2.2절 Exercise 2.2.31 (a)(tex:5698–5707)는 유계인 열린구간 (a, b) 위에서 고르게 연속인 f 의 f(a+), f(b−) 가 있음을 Exercise 2.1.38 을 힌트로 보이라는 것으로, extension-of-uniformly-continuous-function 의 (1)이 이 항목을 쓰는 길과 같다."
  - ref: lebl-basic-analysis
    loc: 3.5.4절 Exercise 3.5.7 (p.148); 5.5.2절 Exercises, Exercise 5.5.8 (p.225)
    checked: original
    note: "출처의 Exercise 5.5.8(p.225)은 f : [0, ∞) → ℝ 가 모든 [0, b] 에서 리만 적분가능할 때 ∫_0^∞ f 가 수렴하는 것은 정확히 모든 ε > 0 에 M 이 있어 M ≤ a < b 이면 |∫_a^b f| < ε 일 때라는 것을 보이라는 것이다. 이것은 x ↦ ∫_0^x f 에 이 항목의 (2)의 (라)를 쓴 꼴이다. 확인 질문 '$S = \\mathbb{N}$이고 $\\alpha = \\infty$이면 코시 조건은 무엇인가?'는 ℕ 위의 함수의 ∞ 에서의 극한과 수열의 극한을 맞대어 본다는 점에서 출처 Exercise 3.5.7(p.148)과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
극한의 자리, 자리 가까이에서 성립한다는 것, 자리에서 수렴한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이고, 집합 $S_{<c}$, $S_{>c}$는 [[one-sided-limit|한쪽 극한]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 실함수, $\alpha$를 $S$의 자리라 하자.

**자리의 조각.** $\alpha$와 실수 $r$에 대하여 $S$의 부분집합 $N_\alpha(r)$을 다음처럼 정한다. (가)–(다)에서는 $0 < r$일 때만 정한다.

| 자리 $\alpha$ | $N_\alpha(r)$ |
|---|---|
| (가) $c$ | $\{x \in S : x \ne c,\ \lvert x - c \rvert < r\}$ |
| (나) $c^-$ | $\{x \in S : c - r < x < c\}$ |
| (다) $c^+$ | $\{x \in S : c < x < c + r\}$ |
| (라) $\infty$ | $\{x \in S : r < x\}$ |
| (마) $-\infty$ | $\{x \in S : x < r\}$ |

**코시 조건.** $f$가 **$\alpha$에서 코시 조건을 만족한다**는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $r$이 있어 $N_\alpha(r)$의 모든 원소 $x$, $x'$에서 $|f(x) - f(x')| < \varepsilon$일 때이다.

다음이 성립한다.

1. (조각과 가까이) $S$의 원소 $x$에 관한 열린 문장 $P(x)$가 $\alpha$ 가까이에서 성립하는 것은 정확히, 어떤 $r$이 있어 $N_\alpha(r)$의 모든 원소 $x$에서 $P(x)$가 참일 때이다. 모든 $N_\alpha(r)$은 공집합이 아니다.
2. (**코시 판정법**, Cauchy criterion) $f$가 $\alpha$에서 수렴하는 것은 정확히 $f$가 $\alpha$에서 코시 조건을 만족할 때이다. 펼쳐 쓰면, 예를 들어 (나)에서는 $f$가 $c$에서 왼쪽에서 수렴하는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\delta$가 있어 $x, x' \in S$이고 $c - \delta < x < c$, $c - \delta < x' < c$이면 $|f(x) - f(x')| < \varepsilon$일 때이고, (라)에서는 $f$가 $\infty$에서 수렴하는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어 $x, x' \in S$이고 $K < x$, $K < x'$이면 $|f(x) - f(x')| < \varepsilon$일 때이다.
3. (극한까지의 거리) $f$가 $\alpha$에서 $L$로 수렴하고, 양의 실수 $\varepsilon$과 $r$에 대하여 $N_\alpha(r)$의 모든 원소 $x$, $x'$에서 $|f(x) - f(x')| \le \varepsilon$이면, $N_\alpha(r)$의 모든 원소 $x$에서 $|f(x) - L| \le \varepsilon$이다.
:::

:::english
Places of limits, holding near a place and convergence at a place are as in the entry on functions diverging to infinity, and the sets $S_{<c}$, $S_{>c}$ as in the entry on one-sided limits. Let $S$ be a subset of $\mathbb{R}$, $f : S \to \mathbb{R}$ a real-valued function, and $\alpha$ a place of $S$.

**Pieces at a place.** For $\alpha$ and a real number $r$, define the subset $N_\alpha(r)$ of $S$ as follows. In (a)–(c) it is defined only when $0 < r$.

| place $\alpha$ | $N_\alpha(r)$ |
|---|---|
| (a) $c$ | $\{x \in S : x \ne c,\ \lvert x - c \rvert < r\}$ |
| (b) $c^-$ | $\{x \in S : c - r < x < c\}$ |
| (c) $c^+$ | $\{x \in S : c < x < c + r\}$ |
| (d) $\infty$ | $\{x \in S : r < x\}$ |
| (e) $-\infty$ | $\{x \in S : x < r\}$ |

**Cauchy condition.** $f$ **satisfies the Cauchy condition at $\alpha$** exactly when for every positive real $\varepsilon$ there is $r$ such that $|f(x) - f(x')| < \varepsilon$ for all elements $x$, $x'$ of $N_\alpha(r)$.

The following hold.

1. (Pieces and nearness) An open sentence $P(x)$ about elements $x$ of $S$ holds near $\alpha$ exactly when there is $r$ such that $P(x)$ is true for every element $x$ of $N_\alpha(r)$. Every $N_\alpha(r)$ is nonempty.
2. (**Cauchy criterion**) $f$ converges at $\alpha$ exactly when $f$ satisfies the Cauchy condition at $\alpha$. Unfolded, for example in case (b), $f$ converges from the left at $c$ exactly when for every positive real $\varepsilon$ there is a positive real $\delta$ such that $|f(x) - f(x')| < \varepsilon$ whenever $x, x' \in S$ with $c - \delta < x < c$ and $c - \delta < x' < c$; and in case (d), $f$ converges at $\infty$ exactly when for every positive real $\varepsilon$ there is a real $K$ such that $|f(x) - f(x')| < \varepsilon$ whenever $x, x' \in S$ with $K < x$ and $K < x'$.
3. (Distance to the limit) If $f$ converges to $L$ at $\alpha$, and for a positive real $\varepsilon$ and $r$ we have $|f(x) - f(x')| \le \varepsilon$ for all elements $x$, $x'$ of $N_\alpha(r)$, then $|f(x) - L| \le \varepsilon$ for every element $x$ of $N_\alpha(r)$.
:::

## 직관

수열의 코시 판정법([[cauchy-iff-convergent|코시 수열과 수렴]])은 "어느 번호부터 항끼리 서로 가깝다"로 수렴을 판정했습니다. 함수에서는 "자리 가까이의 점끼리 함숫값이 서로 가깝다"가 그 자리를 대신합니다. 판정에 극한값 $L$이 나오지 않으므로, 극한값을 모르는 채로 수렴한다는 것만 보일 수 있습니다. 이상적분처럼 극한값을 미리 계산할 수 없는 곳에서 이것이 쓰입니다.

증명의 생각은 다음과 같습니다. 자리에 가까운 조각 $N_\alpha(r)$ 위에서 함숫값의 하한 $m(r)$과 상한 $M(r)$을 봅니다. 조각이 작아질수록 $m$은 내려가지 않고 $M$은 올라가지 않으며, 코시 조건은 둘의 차가 결국 $\varepsilon$ 이하가 된다는 말입니다. 그러면 모든 $m(r)$의 상한과 모든 $M(r)$의 하한이 만나고, 그 수가 극한입니다. 조각에서 점을 하나씩 골라 수열을 만들 필요가 없습니다.

## 증명

:::idea
코시 조건이 성립하면 작은 조각 위에서 $f$는 유계이다. 조각들은 서로 하나가 다른 하나를 품으므로, 모든 조각의 하한의 상한 $A$와 상한의 하한 $B$는 $A \le B$이고, 코시 조건에 의해 $B - A$는 어떤 양수보다도 작아 $A = B$이다.
:::

:::hint
조각 $N(r)$과 $N(r')$ 가운데 하나는 다른 하나의 부분집합이다. 그래서 어느 조각의 하한도 다른 어느 조각의 상한 이하이다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)", "상한 (n)", "자리 (n)"은 [[order-properties-of-reals]], [[absolute-value]], [[upper-bound-and-supremum]], [[function-diverges-to-infinity]]의 번호이다. 아래에서 "$r$"는 (가)–(다)에서는 양의 실수, (라)·(마)에서는 실수를 뜻하고, $N(r) = N_\alpha(r)$로 줄여 쓴다.

**1의 증명.** 표의 $N_\alpha(r)$은 자리 가까이의 정의(자리 항목의 표가 가리키는 정의)에서 "$x$가 만족해야 하는 조건"을 모은 집합이다. (가)는 [[limit-of-a-function]]의 "$c$ 가까이에서", (나)·(다)는 [[one-sided-limit]]의 "왼쪽·오른쪽 가까이에서", (라)는 [[limit-at-infinity]]의 "충분히 큰 $x$에서", (마)는 [[limit-laws-at-infinity]]의 "충분히 작은 $x$에서"의 정의이고, $\delta_0$이나 $K$가 $r$이다. 공집합이 아님: (가)는 [[cluster-point]]의 정의, (나)는 [[one-sided-limit]]의 (2)의 (i), (다)는 그 (8), (라)는 $r$이 $S$의 상계가 아니라는 것, (마)는 $r$이 $S$의 하계가 아니라는 것이다.

**두 조각의 포함 (ㄱ).** 두 $r$, $r'$에 대하여 $N(r) \subseteq N(r')$이거나 $N(r') \subseteq N(r)$이다. (가)–(다)에서는 $r \le r'$이면 $N(r) \subseteq N(r')$이고, (라)에서는 $r' \le r$이면 $N(r) \subseteq N(r')$이며, (마)에서는 $r \le r'$이면 $N(r) \subseteq N(r')$이다(순서 성질 (1)의 (iv), (v)). 또 $N(r_1)$과 $N(r_2)$의 공통 부분은 그 가운데 작은 쪽이므로 둘 다에 속하는 조각이다.

**2의 증명, 필요조건.** $f$가 $\alpha$에서 $L$로 수렴한다고 하고 양의 실수 $\varepsilon$을 잡는다. 자리 (1)의 (iv)에 의해 "$|f(x) - L| < \varepsilon 2^{-1}$"이 $\alpha$ 가까이에서 성립하므로 (1)에 의해 그것이 참인 조각 $N(r)$이 있다. $x, x' \in N(r)$이면 [[triangle-inequality|삼각부등식]]과 절댓값 (3)에 의해 $|f(x) - f(x')| \le |f(x) - L| + |L - f(x')| < \varepsilon 2^{-1} + \varepsilon 2^{-1} = \varepsilon$이다.

**2의 증명, 충분조건.** $f$가 코시 조건을 만족한다고 하자.

- **유계인 조각.** $\varepsilon = 1$에 대한 조각 $N(r_1)$을 잡고 그 원소 $x_0$을 하나 잡는다((1)). $x \in N(r_1)$이면 $|f(x) - f(x_0)| < 1$이므로 절댓값 (8)에 의해 $f(x_0) - 1 < f(x) < f(x_0) + 1$이다.
- **하한과 상한.** 이제부터 $r$은 $N(r) \subseteq N(r_1)$인 것만 생각하고, 그런 $r$ 전체의 집합을 $R$이라 하자($r_1 \in R$). $r \in R$이면 $E(r) = \{f(x) : x \in N(r)\}$은 공집합이 아니고 $f(x_0) + 1$을 상계로, $f(x_0) - 1$을 하계로 가지므로, [[least-upper-bound-property|최소상계 성질]]과 [[infimum-exists|하한의 존재]]의 (4)에 의해 $M(r) = \sup E(r)$과 $m(r) = \inf E(r)$이 있고 $m(r) \le M(r)$이다.
- **어느 하한도 어느 상한 이하이다.** $r, r' \in R$라 하자. (ㄱ)에 의해 $N(r) \subseteq N(r')$이라 하면, $E(r) \subseteq E(r')$이므로 $m(r') \le m(r) \le M(r) \le M(r')$이다(하계·상계의 정의). 반대 포함이면 같은 꼴로 $m(r) \le m(r') \le M(r') \le M(r)$이다. 어느 경우든 $m(r) \le M(r')$이다.
- **$A$와 $B$.** 집합 $\{m(r) : r \in R\}$은 공집합이 아니고 $M(r_1)$을 상계로 가지므로 상한 $A$가 있고, $\{M(r) : r \in R\}$은 $m(r_1)$을 하계로 가지므로 하한 $B$가 있다. 위의 항목에 의해 모든 $M(r')$은 $\{m(r)\}$의 상계이므로 $A \le M(r')$이고, 따라서 $A$는 $\{M(r')\}$의 하계여서 $A \le B$이다. 모든 $r \in R$에서 $m(r) \le A \le B \le M(r)$이다.
- **$A = B$.** 양의 실수 $\varepsilon$을 잡고 코시 조건의 조각 $N(r_2)$을 잡는다. (ㄱ)에 의해 $N(r_1)$과 $N(r_2)$ 가운데 작은 쪽을 $N(r_3)$이라 하면 $r_3 \in R$이고, $x, x' \in N(r_3)$이면 $f(x) < f(x') + \varepsilon$이다. $x'$을 고정하면 $f(x') + \varepsilon$은 $E(r_3)$의 상계이므로 $M(r_3) \le f(x') + \varepsilon$이고, 곧 $M(r_3) - \varepsilon \le f(x')$가 모든 $x' \in N(r_3)$에서 성립하므로 $M(r_3) - \varepsilon \le m(r_3)$이다. 따라서 $0 \le B - A \le M(r_3) - m(r_3) \le \varepsilon$이다. 이것이 모든 양의 실수 $\varepsilon$에서 성립하므로 순서 성질 (9)에 의해 $B - A = 0$이고, $L = A = B$로 둔다.
- **수렴.** 양의 실수 $\varepsilon$에 대하여 위와 같이 $\varepsilon 2^{-1}$에 대한 $r_3 \in R$을 잡으면 $M(r_3) - m(r_3) \le \varepsilon 2^{-1}$이다. $x \in N(r_3)$이면 $m(r_3) \le f(x) \le M(r_3)$이고 $m(r_3) \le L \le M(r_3)$이므로 $|f(x) - L| \le M(r_3) - m(r_3) \le \varepsilon 2^{-1} < \varepsilon$이다(절댓값 (7)). (1)에 의해 "$|f(x) - L| < \varepsilon$"이 $\alpha$ 가까이에서 성립하고, 자리 (1)의 (iv)에 의해 $f$는 $\alpha$에서 $L$로 수렴한다.

펼친 꼴의 두 문장은 (나), (라)의 조각을 표대로 쓴 것이다.

**3의 증명.** $x \in N(r)$을 잡고 양의 실수 $\eta$를 잡는다. "$|f(x') - L| < \eta$"가 $\alpha$ 가까이에서 성립하므로 (1)과 (ㄱ)에 의해 $N(r)$에 포함되는 조각 $N(r')$에서 그것이 참이다. $N(r')$은 공집합이 아니므로 그 원소 $x'$을 잡으면 $x' \in N(r)$이어서 $|f(x) - L| \le |f(x) - f(x')| + |f(x') - L| < \varepsilon + \eta$이다. 모든 양의 $\eta$에서 $|f(x) - L| - \varepsilon < \eta$이므로 순서 성질 (9)에 의해 $|f(x) - L| - \varepsilon \le 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\infty$에서의 $(1 + x)^{-1}$]
$S = \{x : 0 < x\}$ 위에서 $f(x) = (1 + x)^{-1}$로 둡니다. 극한값을 쓰지 않고 수렴을 보입니다. $\varepsilon > 0$에 대하여 $K = \varepsilon^{-1}$로 두면, $K < x$, $K < x'$인 $x, x' \in S$에서 $0 < f(x) < x^{-1} < K^{-1} = \varepsilon$이고 같은 꼴로 $0 < f(x') < \varepsilon$이므로 $|f(x) - f(x')| < \varepsilon$입니다([[order-properties-of-reals]]의 (6)의 (ii), [[absolute-value]]의 (7)). (2)의 (라)에 의해 $f$는 $\infty$에서 수렴하고, 극한값은 따로 계산해야 합니다(여기서는 $0$).
:::

:::counterexample[정수점에서만 1 인 함수의 코시 조건]
$x$가 정수이면 $f(x) = 1$, 아니면 $0$인 $f : \mathbb{R} \to \mathbb{R}$는 $\infty$에서 코시 조건을 만족하지 않습니다. $\varepsilon = 2^{-1}$이고 실수 $K$를 잡으면, [[archimedean-property|아르키메데스 성질]]의 (1)로 $K < n$인 자연수 $n$을 잡아 $x = n$, $x' = n + 2^{-1}$로 둡니다. $x'$은 정수가 아니므로([[prime-number]]의 (Z1)) $|f(x) - f(x')| = 1 \ge 2^{-1}$입니다. 따라서 (2)에 의해 $f$는 $\infty$에서 수렴하지 않습니다.
:::

## 확인 질문

:::check[$S = \mathbb{N}$이고 $\alpha = \infty$이면 코시 조건은 무엇인가?]
$N_\infty(r) = \{n \in \mathbb{N} : r < n\}$이므로, 코시 조건은 모든 양의 실수 $\varepsilon$에 대하여 실수 $r$이 있어 $r < n$, $r < m$인 자연수 $n$, $m$에서 $|f(n) - f(m)| < \varepsilon$이라는 것입니다. [[archimedean-property|아르키메데스 성질]]의 (1)로 $r < K$인 자연수 $K$를 잡으면 $n, m \ge K + 1$에서 이것이 성립하고, 거꾸로 자연수 $K$에서 성립하면 $r = K - 1$로 둘 수 있습니다. 그래서 이것은 $n$번째 항이 $f(n)$인 수열이 [[cauchy-sequence|코시 수열]]이라는 것과 같은 말입니다.
:::
