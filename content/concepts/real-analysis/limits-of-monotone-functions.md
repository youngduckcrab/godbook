---
title: 단조함수의 한쪽 극한과 무한대에서의 극한
title_en: One-Sided Limits and Limits at Infinity of Monotone Functions
aliases: [단조함수의 극한, 단조함수의 한쪽 극한, limits of monotone functions]
kind: theorem
field: real-analysis
msc: ["26A48"]
level: undergrad
summary: 단조증가하는 함수는 c 의 왼쪽에서 값들의 상한으로 수렴하거나 ∞ 로 발산하고, 오른쪽에서는 하한으로 수렴하거나 −∞ 로 발산하며, ∞ 와 −∞ 에서도 같다. 단조수렴정리와의 일치와, 한 수열의 함숫값으로 극한을 정하는 판정을 함께 진술한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, sequence, limit-of-sequence, limit-is-unique, limits-preserve-inequalities, monotone-convergence-theorem, prime-number, archimedean-property, limit-and-one-sided-limits, sequence-diverges-to-infinity, real-valued-function, cluster-point, derivative-and-monotonicity, one-sided-limit, limit-at-infinity, function-diverges-to-infinity]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 3.5.1절 Example 3.5.4 (p.145)와 그 뒤 문단 (p.146); 3.6절 Monotone functions and continuity, Definition 3.6.1 (p.149), 3.6.1절 Proposition 3.6.2 와 그 증명, 그 뒤 문단 (p.149–150); 3.6.3절 Exercise 3.6.2, 3.6.6 (p.153); 5.5절 Proposition 5.5.4 (ii) 와 그 증명 (p.215–216)
    checked: original
    note: "출처의 Proposition 3.6.2(p.149)는 단조증가 f 와 단조감소 g 에 대하여 c 가 S ∩ (−∞, c) 의 집적점이면 lim_{x→c−} f(x) = sup{f(x) : x < c, x ∈ S} 이고, 오른쪽·∞·−∞ 에서도 sup 또는 inf 와 같다는 것이며, 상한이 ∞ 일 수 있는 확장 실수의 등식으로 적는다. 이 항목은 ∞ 를 수로 쓰지 않으므로 '위로 유계이면 상한으로 수렴하고, 아니면 ∞ 로 발산한다'로 나누어 (1)–(3)으로 진술했다. 출처는 증가하는 f 의 왼쪽 극한만 증명하고(상한이 ∞ 인 경우와 유한한 경우, 존재 한 번과 증가성) 나머지를 Exercise 3.6.2(p.153, 감소하는 g 는 −g 로)로 둔다. 이 항목은 증가하는 경우의 네 자리를 직접 증명하고 감소하는 경우는 −f 와 infimum-exists 의 (4)로 옮겼다. (4)는 출처가 증명 뒤 문단(p.150)에서 c ∈ S 이고 두 한쪽 극한이 있으면 lim_{x→c−} f(x) ≤ f(c) ≤ lim_{x→c+} f(x) 라고 적는 것이다. Exercise 3.6.6 a)(p.153)는 증가하는 f 의 오른쪽 극한이 ∞ 가 아니라는 것이고, (2)에서 증가하는 함수의 오른쪽에 ∞ 로의 발산이 없는 것과 같은 내용이다. (6)의 '한 수열로 충분하다'는 Proposition 5.5.4 (ii)(p.215–216)가 0 이상인 함수의 x ↦ ∫_a^x f(증가함수)에 대해 ∞ 로 가는 한 수열 x_n 에서 ∫_a^{x_n} f 가 수렴하면 이상적분이 수렴한다고 증명하는 논법(모든 x 에 x_m ≥ x 인 m 이 있다)을 일반 단조함수로 옮긴 것이다. 반례 '정수점에서만 1 인 함수'는 출처 p.146 의 문단이 수열 sin(πn) 은 0 으로 수렴하지만 sin(πx) 의 x → ∞ 극한은 없다고 적는 것(Example 3.5.4, p.145)과 같은 발상으로, 단조가 아니면 한 수열로 극한을 정할 수 없음을 보인다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Monotonic Function, Example 2.1.16, Theorem 2.1.9 와 그 증명 (trench_real_analysis.tex:3648–3805); 연습문제 2.1.34 (tex:4297)"
    checked: original
    note: "출처의 Theorem 2.1.9 는 (a, b) 위의 단조함수에 대하여 α = inf, β = sup 로 두면 증가할 때 f(a+) = α, f(b−) = β(a = −∞, b = ∞ 를 포함하고 α, β 는 ±∞ 일 수 있다), 감소할 때는 바뀌며, (c) 안쪽 점 x₀ 에서 두 한쪽 극한이 유한하고 f(x₀−) ≤ f(x₀) ≤ f(x₀+)(증가)라는 것이다. 정의역을 열린구간으로 두는 것이 이 항목(일반 부분집합 S)과 다르다. (c)는 이 항목의 (4)이다. 출처의 증명도 존재 한 번과 증가성이고, (b)와 감소하는 경우의 (c)는 Exercise 2.1.34 로 둔다. 예시 '한 점에서 1 만큼 뛰는 증가함수'는 Example 2.1.16 의 계단(0 ≤ x < 1 에서 x, 1 ≤ x ≤ 2 에서 2)처럼 한 점에서 값이 뛰는 증가함수의 두 한쪽 극한을 보는 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
단조증가·단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 상계·상한·하한과 위로·아래로 유계는 [[upper-bound-and-supremum]]의 것이다. 집합 $S_{<c}$, $S_{>c}$와 한쪽 극한, $\infty$·$-\infty$에서의 극한, 극한의 자리와 $\infty$·$-\infty$로의 발산은 [[one-sided-limit|한쪽 극한]], [[limit-at-infinity|무한대에서의 극한]], [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 실함수라 하자. $S$의 부분집합 $D$에 대하여 $f(D) = \{f(x) : x \in D\}$로 쓴다.

1. (왼쪽) $c$가 $S_{<c}$의 집적점이고 $E = f(S_{<c})$라 하자.
   - (i) $f$가 단조증가이고 $E$가 위로 유계이면 $f$는 $c$에서 왼쪽에서 $\sup E$로 수렴한다. 곧 $\lim_{x \to c^-} f(x) = \sup\{f(x) : x \in S,\ x < c\}$이다. $E$가 위로 유계가 아니면 $f$는 $c^-$에서 $\infty$로 발산한다.
   - (ii) $f$가 단조감소이고 $E$가 아래로 유계이면 $f$는 $c$에서 왼쪽에서 $\inf E$로 수렴하고, $E$가 아래로 유계가 아니면 $f$는 $c^-$에서 $-\infty$로 발산한다.
2. (오른쪽) $c$가 $S_{>c}$의 집적점이고 $E = f(S_{>c})$라 하자.
   - (i) $f$가 단조증가이고 $E$가 아래로 유계이면 $f$는 $c$에서 오른쪽에서 $\inf E$로 수렴하고, $E$가 아래로 유계가 아니면 $f$는 $c^+$에서 $-\infty$로 발산한다.
   - (ii) $f$가 단조감소이고 $E$가 위로 유계이면 $f$는 $c$에서 오른쪽에서 $\sup E$로 수렴하고, $E$가 위로 유계가 아니면 $f$는 $c^+$에서 $\infty$로 발산한다.
3. ($\infty$와 $-\infty$) $E = f(S)$라 하자.
   - (i) $S$가 위로 유계가 아니고 $f$가 단조증가이면, $E$가 위로 유계일 때 $f$는 $\infty$에서 $\sup E$로 수렴하고, $E$가 위로 유계가 아닐 때 $\infty$에서 $\infty$로 발산한다. $f$가 단조감소이면, $E$가 아래로 유계일 때 $\infty$에서 $\inf E$로 수렴하고, 아닐 때 $\infty$에서 $-\infty$로 발산한다.
   - (ii) $S$가 아래로 유계가 아니고 $f$가 단조증가이면, $E$가 아래로 유계일 때 $f$는 $-\infty$에서 $\inf E$로 수렴하고, 아닐 때 $-\infty$에서 $-\infty$로 발산한다. $f$가 단조감소이면, $E$가 위로 유계일 때 $-\infty$에서 $\sup E$로 수렴하고, 아닐 때 $-\infty$에서 $\infty$로 발산한다.
4. ($c$가 정의역의 원소일 때) $c \in S$라 하자. $f$가 단조증가이면, $c$가 $S_{<c}$의 집적점일 때 $f$는 $c$에서 왼쪽에서 수렴하고 $\lim_{x \to c^-} f(x) \le f(c)$이며, $c$가 $S_{>c}$의 집적점일 때 $f$는 $c$에서 오른쪽에서 수렴하고 $f(c) \le \lim_{x \to c^+} f(x)$이다. 둘 다이면 $\lim_{x \to c^-} f(x) \le f(c) \le \lim_{x \to c^+} f(x)$이다. $f$가 단조감소이면 같은 문장에서 부등호의 방향을 바꾼 것, 곧 $f(c) \le \lim_{x \to c^-} f(x)$와 $\lim_{x \to c^+} f(x) \le f(c)$가 성립한다.
5. (단조수렴정리와의 일치) $h : \mathbb{N} \to \mathbb{R}$에 대하여, $h$가 단조증가인 함수인 것은 정확히 $n$번째 항이 $h(n)$인 수열이 [[sequence]]의 뜻으로 단조증가일 때이다. 이때 (3)의 (i)을 $S = \mathbb{N}$, $f = h$에 쓴 결론("위로 유계이면 $\infty$에서 상한으로 수렴하고, 아니면 $\infty$로 발산한다")은 [[monotone-convergence-theorem|단조수렴정리]]의 (1)과 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (5)의 결론과 같다. 단조감소도 같다.
6. (한 수열로 충분하다)
   - (i) $S$가 위로 유계가 아니고 $f$가 단조증가이며, 수열 $(x_n)$의 모든 항이 $S$에 속하고 $(x_n)$이 $\infty$로 발산한다고 하자. 수열 $(f(x_n))$이 실수 $L$로 수렴하면, $S$의 모든 원소 $x$에서 $f(x) \le L$이고 $f$는 $\infty$에서 $L$로 수렴한다. $(f(x_n))$이 $\infty$로 발산하면 $f$는 $\infty$에서 $\infty$로 발산한다.
   - (ii) $c$가 $S_{<c}$의 집적점이고 $f$가 단조증가이며, 수열 $(x_n)$이 모든 $n$에서 $x_n \in S$, $x_n < c$이고 $c$로 수렴한다고 하자. $(f(x_n))$이 실수 $L$로 수렴하면, $S_{<c}$의 모든 원소 $x$에서 $f(x) \le L$이고 $f$는 $c$에서 왼쪽에서 $L$로 수렴한다. $(f(x_n))$이 $\infty$로 발산하면 $f$는 $c^-$에서 $\infty$로 발산한다.
   - (iii) (i), (ii)에서 "단조증가"를 "단조감소"로, "$f(x) \le L$"을 "$L \le f(x)$"로, "$\infty$로 발산"을 "$-\infty$로 발산"으로 바꾼 것도 성립한다.
:::

:::english
Increasing and decreasing are as in the entry on derivatives and monotonicity, and upper bounds, suprema, infima and boundedness as in the entry on upper bounds. The sets $S_{<c}$, $S_{>c}$ and one-sided limits, limits at $\infty$, $-\infty$, places of limits and divergence to $\infty$, $-\infty$ are as in their entries. Let $S$ be a subset of $\mathbb{R}$ and $f : S \to \mathbb{R}$ a real-valued function. For a subset $D$ of $S$ we write $f(D) = \{f(x) : x \in D\}$.

1. (Left) Suppose $c$ is a cluster point of $S_{<c}$ and $E = f(S_{<c})$.
   - (i) If $f$ is increasing and $E$ is bounded above, then $f$ converges to $\sup E$ from the left at $c$; that is, $\lim_{x \to c^-} f(x) = \sup\{f(x) : x \in S,\ x < c\}$. If $E$ is not bounded above, $f$ diverges to $\infty$ at $c^-$.
   - (ii) If $f$ is decreasing and $E$ is bounded below, then $f$ converges to $\inf E$ from the left at $c$, and if $E$ is not bounded below, $f$ diverges to $-\infty$ at $c^-$.
2. (Right) Suppose $c$ is a cluster point of $S_{>c}$ and $E = f(S_{>c})$.
   - (i) If $f$ is increasing and $E$ is bounded below, then $f$ converges to $\inf E$ from the right at $c$, and if $E$ is not bounded below, $f$ diverges to $-\infty$ at $c^+$.
   - (ii) If $f$ is decreasing and $E$ is bounded above, then $f$ converges to $\sup E$ from the right at $c$, and if $E$ is not bounded above, $f$ diverges to $\infty$ at $c^+$.
3. ($\infty$ and $-\infty$) Let $E = f(S)$.
   - (i) If $S$ is not bounded above and $f$ is increasing, then $f$ converges to $\sup E$ at $\infty$ when $E$ is bounded above, and diverges to $\infty$ at $\infty$ when it is not. If $f$ is decreasing, then $f$ converges to $\inf E$ at $\infty$ when $E$ is bounded below, and diverges to $-\infty$ at $\infty$ when it is not.
   - (ii) If $S$ is not bounded below and $f$ is increasing, then $f$ converges to $\inf E$ at $-\infty$ when $E$ is bounded below, and diverges to $-\infty$ at $-\infty$ when it is not. If $f$ is decreasing, then $f$ converges to $\sup E$ at $-\infty$ when $E$ is bounded above, and diverges to $\infty$ at $-\infty$ when it is not.
4. (When $c$ is in the domain) Let $c \in S$. If $f$ is increasing, then when $c$ is a cluster point of $S_{<c}$, $f$ converges from the left at $c$ and $\lim_{x \to c^-} f(x) \le f(c)$, and when $c$ is a cluster point of $S_{>c}$, $f$ converges from the right at $c$ and $f(c) \le \lim_{x \to c^+} f(x)$. If both hold, $\lim_{x \to c^-} f(x) \le f(c) \le \lim_{x \to c^+} f(x)$. If $f$ is decreasing, the same holds with the inequalities reversed, that is, $f(c) \le \lim_{x \to c^-} f(x)$ and $\lim_{x \to c^+} f(x) \le f(c)$.
5. (Agreement with the monotone convergence theorem) For $h : \mathbb{N} \to \mathbb{R}$, $h$ is an increasing function exactly when the sequence whose $n$th term is $h(n)$ is monotone increasing in the sense of sequences. In this case the conclusion of (3)(i) applied to $S = \mathbb{N}$, $f = h$ ("if bounded above, it converges to the supremum at $\infty$; otherwise it diverges to $\infty$") is the same as the conclusions of (1) of the monotone convergence theorem and (5) of the entry on sequences diverging to infinity. The same holds for decreasing.
6. (One sequence suffices)
   - (i) Suppose $S$ is not bounded above, $f$ is increasing, every term of a sequence $(x_n)$ lies in $S$, and $(x_n)$ diverges to $\infty$. If the sequence $(f(x_n))$ converges to a real number $L$, then $f(x) \le L$ for every element $x$ of $S$ and $f$ converges to $L$ at $\infty$. If $(f(x_n))$ diverges to $\infty$, then $f$ diverges to $\infty$ at $\infty$.
   - (ii) Suppose $c$ is a cluster point of $S_{<c}$, $f$ is increasing, and a sequence $(x_n)$ satisfies $x_n \in S$, $x_n < c$ for all $n$ and converges to $c$. If $(f(x_n))$ converges to a real number $L$, then $f(x) \le L$ for every element $x$ of $S_{<c}$ and $f$ converges to $L$ from the left at $c$. If $(f(x_n))$ diverges to $\infty$, then $f$ diverges to $\infty$ at $c^-$.
   - (iii) (i) and (ii) also hold with "increasing" replaced by "decreasing", "$f(x) \le L$" by "$L \le f(x)$", and "diverges to $\infty$" by "diverges to $-\infty$".
:::

## 직관

단조증가하는 함수는 $x$가 커질수록 값이 내려가지 않습니다. 그래서 $x$가 $c$의 왼쪽에서 $c$로 다가갈 때 값은 오르기만 하고, 오를 수 있는 한계는 왼쪽 값들의 상한입니다. 계단을 오르는 사람이 천장에 닿을 듯이 다가가는 것과 같습니다. 천장(상한)이 있으면 그 높이로 수렴하고, 천장이 없으면(위로 유계가 아니면) 한없이 올라가 $\infty$로 발산합니다. 비유의 "오르기만 한다"가 단조증가이고, "천장"이 $\sup E$입니다. 비유가 맞지 않는 곳은, 계단이 천장에 실제로 닿을 수도 있다는 점입니다. 예를 들어 상수함수는 처음부터 상한의 값을 갖습니다.

오른쪽에서 다가갈 때는 방향이 거꾸로입니다. $x$가 오른쪽에서 $c$로 다가가면 $x$는 작아지므로 증가함수의 값은 내려가기만 하고, 한계는 하한입니다. 그래서 (2)에서는 증가함수가 하한으로 수렴하거나 $-\infty$로 발산합니다.

(6)은 단조함수의 극한을 알려면 자리로 가는 수열 **하나**만 보면 된다는 것입니다. 일반 함수에서는 수열 하나로 극한을 정할 수 없지만(반례 '정수점에서만 1 인 함수'), 단조함수에서는 수열의 함숫값이 다른 모든 함숫값을 위에서 누르기 때문입니다.

## 증명

:::idea
상한 $s$보다 조금 작은 수 $s - \varepsilon$은 상계가 아니므로 그보다 큰 함숫값 $f(x_\varepsilon)$이 있다. 단조증가이므로 $x_\varepsilon$보다 $c$ 쪽에 있는 모든 $x$에서 $s - \varepsilon < f(x_\varepsilon) \le f(x) \le s$이다. 감소함수는 $-f$로 옮긴다.
:::

:::hint
$\delta = c - x_\varepsilon$으로 두면 $c - \delta < x < c$인 $x$는 $x_\varepsilon < x$를 만족한다.
:::

:::hint
(6)에서는 모든 $x$에 대하여 $x < x_n$인 번호가 있다는 것과, 극한이 부등식을 지킨다는 것으로 $f(x) \le L$을 얻는다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)"은 [[order-properties-of-reals]], [[absolute-value]]의 번호이고, "상한 (n)"은 [[upper-bound-and-supremum]], "자리 (n)"은 [[function-diverges-to-infinity]], "한쪽 극한 (n)"은 [[one-sided-limit]], "무한대 극한 (n)"은 [[limit-at-infinity]]의 번호이다. 증가함수의 네 경우를 먼저 보이고, 감소함수는 끝에서 $-f$로 옮긴다.

**1의 (i)의 증명.** $c$가 $S_{<c}$의 집적점이므로 [[cluster-point]]의 정의에 의해 $S_{<c}$는 공집합이 아니고, $E$도 공집합이 아니다. $E$가 위로 유계이면 [[least-upper-bound-property|최소상계 성질]]에 의해 $s = \sup E$가 있다. 양의 실수 $\varepsilon$을 잡는다. 순서 성질 (3)의 (i)에 의해 $s - \varepsilon < s$이므로 상한 (4)에 의해 $s - \varepsilon < f(x_\varepsilon)$인 $x_\varepsilon \in S_{<c}$가 있다. $\delta = c - x_\varepsilon$으로 두면 $0 < \delta$이다. $x \in S$, $c - \delta < x < c$이면 $c - \delta = x_\varepsilon$이므로 $x_\varepsilon < x$이고, $f$가 단조증가이므로 $f(x_\varepsilon) \le f(x)$이며, $x \in S_{<c}$이므로 $f(x) \in E$이고 $f(x) \le s$이다. 따라서 $s - \varepsilon < f(x) \le s < s + \varepsilon$이고 절댓값 (8)에 의해 $|f(x) - s| < \varepsilon$이다. 한쪽 극한 (1)에 의해 $f$는 $c$에서 왼쪽에서 $s$로 수렴한다. $E$가 위로 유계가 아니면, 실수 $M$에 대하여 $M$은 $E$의 상계가 아니므로 $M < f(x_M)$인 $x_M \in S_{<c}$가 있고, $\delta = c - x_M$으로 두면 같은 까닭으로 $x \in S$, $c - \delta < x < c$이면 $M < f(x_M) \le f(x)$이다. 자리 (2)의 (나)에 의해 $f$는 $c^-$에서 $\infty$로 발산한다.

**2의 (i)의 증명.** $S_{>c}$와 $E$는 공집합이 아니다. $E$가 아래로 유계이면 [[infimum-exists|하한의 존재]]의 (4)에 의해 $t = \inf E$가 있다. 양의 실수 $\varepsilon$에 대하여 $t < t + \varepsilon$이므로 상한 (4)에 의해 $f(x_\varepsilon) < t + \varepsilon$인 $x_\varepsilon \in S_{>c}$가 있다. $\delta = x_\varepsilon - c > 0$으로 두면, $x \in S$, $c < x < c + \delta$이면 $x < x_\varepsilon$이므로 $f(x) \le f(x_\varepsilon)$이고 $t \le f(x)$이다. 따라서 $t - \varepsilon < t \le f(x) < t + \varepsilon$이고 $|f(x) - t| < \varepsilon$이다. 한쪽 극한 (1)과 (8)에 의해 $f$는 $c$에서 오른쪽에서 $t$로 수렴한다. $E$가 아래로 유계가 아니면, 실수 $M$에 대하여 $f(x_M) < M$인 $x_M \in S_{>c}$가 있고 $\delta = x_M - c$로 두면 $c < x < c + \delta$인 $x \in S$에서 $f(x) \le f(x_M) < M$이다. 자리 (2)의 (다)에 의해 $f$는 $c^+$에서 $-\infty$로 발산한다.

**3의 증명(증가함수).** (i) $S$는 공집합이 아니므로 $E$도 그렇다. $E$가 위로 유계이면 $s = \sup E$가 있고, 양의 실수 $\varepsilon$에 대하여 $s - \varepsilon < f(x_\varepsilon)$인 $x_\varepsilon \in S$가 있다. $K = x_\varepsilon$으로 두면 $x \in S$, $K < x$이면 $s - \varepsilon < f(x_\varepsilon) \le f(x) \le s$이므로 $|f(x) - s| < \varepsilon$이다. [[limit-at-infinity]]의 정의에 의해 $f$는 $\infty$에서 $s$로 수렴한다. $E$가 위로 유계가 아니면, 실수 $M$에 대하여 $M < f(x_M)$인 $x_M \in S$가 있고 $K = x_M$으로 두면 $K < x$이면 $M < f(x)$이다. 자리 (2)의 (라)에 의해 $f$는 $\infty$에서 $\infty$로 발산한다.
(ii) $E$가 아래로 유계이면 $t = \inf E$가 있고, $\varepsilon$에 대하여 $f(x_\varepsilon) < t + \varepsilon$인 $x_\varepsilon \in S$를 잡아 $K = x_\varepsilon$으로 두면 $x \in S$, $x < K$이면 $t \le f(x) \le f(x_\varepsilon) < t + \varepsilon$이다. $-\infty$에서의 수렴의 정의에 의해 $f$는 $-\infty$에서 $t$로 수렴한다. 아래로 유계가 아니면 $M$에 대하여 $f(x_M) < M$인 $x_M$을 잡아 $K = x_M$으로 두면 $x < K$이면 $f(x) < M$이고, 자리 (2)의 (마)에 의해 $-\infty$로 발산한다.

**감소함수.** $f$가 단조감소이면 순서 성질 (3)의 (iii)에 의해 $-f$는 단조증가이다. $D \subseteq S$에 대하여 $(-f)(D) = -f(D)$([[infimum-exists|하한의 존재]]의 기호)이고, 그 (1)에 의해 $f(D)$가 아래로(위로) 유계인 것은 정확히 $(-f)(D)$가 위로(아래로) 유계일 때이며, 그 (4)에 의해 이때 $\inf f(D) = -\sup(-f(D))$, $\sup f(D) = -\inf(-f(D))$이다(둘째 식은 첫째 식을 $-f(D)$에 쓰고 그 (2)의 $-(-E) = E$와 (K9)를 쓴 것이다). 증가함수에 대한 결과를 $-f$에 쓰면, $-f$가 어떤 자리에서 실수 $u$로 수렴할 때 $f$는 그 자리에서 $-u$로 수렴하고(자리 (1)의 (iv)와 절댓값 (3)에 의해 $|f(x) - (-u)| = |(-f)(x) - u|$), $-f$가 $\infty$($-\infty$)로 발산할 때 $f$는 자리 (3)에 의해 $-\infty$($\infty$)로 발산한다. 이것으로 (1)의 (ii), (2)의 (ii), (3)의 감소함수의 문장이 나온다.

**4의 증명.** $f$가 단조증가이고 $c$가 $S_{<c}$의 집적점이라 하자. $x \in S_{<c}$이면 $x < c$이므로 $f(x) \le f(c)$이다. 곧 $f(c)$는 $E = f(S_{<c})$의 상계이고, (1)의 (i)에 의해 $f$는 $c$에서 왼쪽에서 $\sup E$로 수렴하며, 상한의 정의에 의해 $\sup E \le f(c)$이다. 오른쪽은 $f(c)$가 $f(S_{>c})$의 하계이고 (2)의 (i)과 하한의 정의에 의해 $f(c) \le \inf f(S_{>c})$이다. 둘째 문장은 이 둘과 순서 성질 (1)의 (v)이다. 감소함수는 $-f$에 이것을 쓰고, 위와 같이 $-f$의 한쪽 극한이 $f$의 한쪽 극한의 $-1$배라는 것과 순서 성질 (3)의 (iii)을 쓴다.

**5의 증명.** $h$가 단조증가인 함수이면 자연수 $n < n + 1$에서 $h(n) \le h(n + 1)$이므로 수열이 단조증가이다. 거꾸로 수열이 단조증가이면 [[sequence]]의 (4)에 의해 $n \le m$이면 $h(n) \le h(m)$이므로, 특히 $n < m$이면 $h(n) \le h(m)$이다. [[limit-at-infinity]]의 (7)의 (i)에 의해 $h$가 $\infty$에서 $L$로 수렴하는 것은 정확히 수열이 $L$로 수렴할 때이고, [[function-diverges-to-infinity]]의 (6)의 (i)에 의해 $h$가 $\infty$에서 $\infty$로 발산하는 것은 정확히 수열이 $\infty$로 발산할 때이다. 또 $h(\mathbb{N})$은 수열의 값의 집합이고 [[sequence]]의 (2)에 의해 위로 유계인 것이 서로 같은 뜻이다. 따라서 (3)의 (i)의 결론은 [[monotone-convergence-theorem|단조수렴정리]]의 (1)(위로 유계이면 $\sup$으로 수렴)과 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (5)(위로 유계가 아니면 $\infty$로 발산)의 결론과 같다. 감소는 단조수렴정리의 (2)와 그 (5)의 감소 문장이다.

**6의 증명.** (i) $x \in S$를 잡는다. $(x_n)$이 $\infty$로 발산하므로 자연수 $N$이 있어 $n \ge N$이면 $x < x_n$이고, $f$가 단조증가이므로 $f(x) \le f(x_n)$이다. $(f(x_n))$이 $L$로 수렴하면 [[limits-preserve-inequalities|극한과 부등식]]의 (3)("어떤 자연수 $K$ 이상인 모든 $n$에서"의 꼴)에 의해 $f(x) \le L$이다. 따라서 $L$은 $E = f(S)$의 상계이고, (3)의 (i)에 의해 $f$는 $\infty$에서 $s = \sup E$로 수렴한다. [[limit-at-infinity]]의 (8)에 의해 수열 $(f(x_n))$은 $s$로 수렴하고, [[limit-is-unique|극한의 유일성]]에 의해 $s = L$이다. $(f(x_n))$이 $\infty$로 발산하면 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (3)에 의해 그 수열은 위로 유계가 아니고, 그 값들은 $E$의 원소이므로 $E$도 위로 유계가 아니다. (3)의 (i)에 의해 $f$는 $\infty$에서 $\infty$로 발산한다.
(ii) $x \in S_{<c}$를 잡으면 $0 < c - x$이고, $(x_n)$이 $c$로 수렴하므로 $n \ge N$이면 $|x_n - c| < c - x$인 $N$이 있다. 절댓값 (8)에 의해 $c - (c - x) < x_n$, 곧 $x < x_n$이므로 $f(x) \le f(x_n)$이다. 나머지는 (i)과 같다: $(f(x_n))$이 $L$로 수렴하면 $f(x) \le L$이므로 $L$은 $f(S_{<c})$의 상계이고, (1)의 (i)에 의해 $f$는 $c$에서 왼쪽에서 $s = \sup f(S_{<c})$로 수렴하며, 한쪽 극한 (7)에 의해 $(f(x_n))$은 $s$로 수렴하므로 $s = L$이다. $(f(x_n))$이 $\infty$로 발산하면 $f(S_{<c})$가 위로 유계가 아니고 (1)의 (i)에 의해 $f$는 $c^-$에서 $\infty$로 발산한다.
(iii) $f$가 단조감소이면 $-f$는 단조증가이고, $(f(x_n))$이 $L$로 수렴하는 것은 정확히 $(-f(x_n))$이 $-L$로 수렴할 때이며([[limit-of-sequence]]의 정의와 절댓값 (3)), $(f(x_n))$이 $-\infty$로 발산하는 것은 정확히 $(-f(x_n))$이 $\infty$로 발산할 때이다(무한대로 발산하는 수열의 (1)). (i), (ii)를 $-f$에 쓰고, $-f(x) \le -L$을 순서 성질 (3)의 (iii)으로 $L \le f(x)$로, $-f$의 결론을 위의 "감소함수" 문단과 같이 $f$의 결론으로 옮긴다. $\blacksquare$
:::

## 예시와 반례

:::example[한 점에서 1 만큼 뛰는 증가함수]
$x < 1$이면 $f(x) = x$, $1 \le x$이면 $f(x) = x + 1$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 단조증가입니다($x < y$이면 두 점이 같은 쪽에 있을 때는 바로, $x < 1 \le y$이면 $f(x) = x < 1 < 2 \le y + 1 = f(y)$). $E = f(\mathbb{R}_{<1}) = \{x : x < 1\}$의 상한은 $1$이므로($1$은 상계이고, $c < 1$이면 [[order-properties-of-reals|순서 성질]]의 (8)에 의해 $c < (c + 1)2^{-1} < 1$이어서 $c$는 상계가 아니다) (1)의 (i)에 의해 $\lim_{x \to 1^-} f(x) = 1$이고, $f(\mathbb{R}_{>1}) = \{y : 2 < y\}$의 하한은 같은 까닭으로 $2$이므로 (2)의 (i)에 의해 $\lim_{x \to 1^+} f(x) = 2$입니다. $f(1) = 2$이므로 (4)의 $1 \le f(1) \le 2$가 성립하고, 두 한쪽 극한이 다르므로 [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (3)에 의해 $f$는 $1$에서 수렴하지 않습니다. 상한 $1$이 $E$의 값으로 나타나지 않는 것에서 보듯 한쪽 극한은 함숫값이 아닐 수 있습니다.
:::

:::counterexample[정수점에서만 1 인 함수]
$x$가 정수이면 $f(x) = 1$, 아니면 $f(x) = 0$으로 정한 $f : \mathbb{R} \to \mathbb{R}$와 $x_n = n$을 생각합니다. $(x_n)$은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)에 의해 $\infty$로 발산하고 $f(x_n) = 1$이므로 $(f(x_n))$은 $1$로 수렴합니다. 그러나 $f$는 $\infty$에서 $1$로 수렴하지 않습니다. $\varepsilon = 2^{-1}$에 대하여 어떤 실수 $K$도 "$K < x$이면 $|f(x) - 1| < 2^{-1}$"을 만족하지 않습니다. 실수 $K$마다 [[archimedean-property|아르키메데스 성질]]의 (1)로 $K < n$인 자연수 $n$을 잡으면 $n + 2^{-1}$은 정수가 아니어서($n < n + 2^{-1} < n + 1$이고 이웃한 두 정수 사이에 정수는 없다, [[prime-number]]의 (Z1)) $K < n + 2^{-1}$이고 $|f(n + 2^{-1}) - 1| = 1$이기 때문입니다([[limit-at-infinity|무한대에서의 극한]]의 (3)). $f$는 단조가 아니므로 (6)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[$S = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $f(x) = x^{-1}$은 $\infty$에서 어떻게 되는가?]
$0$으로 수렴합니다. $f$는 순감소이고([[order-properties-of-reals]]의 (6)의 (ii)) $0$이 $f(S)$의 하계입니다. 양의 실수 $\varepsilon$에 대하여 $x = 2\varepsilon^{-1}$이면 $f(x) = \varepsilon 2^{-1} < \varepsilon$이므로 $\varepsilon$은 하계가 아니고, $\inf f(S) = 0$입니다. (3)의 (i)의 감소 문장에 의해 $f$는 $\infty$에서 $0$으로 수렴합니다.
:::

:::check[$f : \mathbb{R} \to \mathbb{R}$가 단조증가이고 모든 자연수 $n$에서 $f(n) = n$이면 $f$는 $\infty$에서 어떻게 되는가?]
$\infty$로 발산합니다. $x_n = n$은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)에 의해 $\infty$로 발산하고, $(f(x_n)) = (n)$도 $\infty$로 발산하므로 (6)의 (i)에 의해 그렇습니다. $f$가 정수가 아닌 점에서 어떤 값을 갖는지는 몰라도 됩니다.
:::
