---
title: 극한과 두 한쪽 극한
title_en: Limits and the Two One-Sided Limits
aliases: [극한과 한쪽 극한의 관계, 좌극한과 우극한, limit and one-sided limits]
kind: theorem
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: c 가 정의역의 집적점이면 c 는 왼쪽 집합이나 오른쪽 집합의 집적점이다. 두 쪽이 모두 집적점이면 극한이 있는 것은 두 한쪽 극한이 있고 같을 때이고, 한쪽만 집적점이면 극한은 그쪽의 한쪽 극한과 같다. 연속을 한쪽 극한으로 판정하는 법도 증명한다.
requires: [proof-by-contradiction, natural-numbers-are-infinite, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, sequence, limit-of-sequence, basic-limits, real-valued-function, cluster-point, limit-of-a-function, continuous-function, one-sided-limit]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 3.1.1절의 예 (i), (iv) (p.113); 3.1.4절 Definition 3.1.16 뒤 문단 (p.119), Proposition 3.1.17 (p.120), 연습문제 3.1.12 (p.120); 3.2.2절 Example 3.2.13 (p.127); 3.6.1절 Proposition 3.6.2 뒤 문단 (p.150)
    checked: original
    note: "출처의 Proposition 3.1.17(p.120)은 c 가 S ∩ (−∞, c) 와 S ∩ (c, ∞) 의 집적점일 때 c 가 S 의 집적점이고, lim_{x→c} f(x) = L 인 것은 정확히 두 한쪽 극한이 모두 L 일 때라고 진술하고, 핵심은 두 집합의 합집합이 S \\ {c} 라는 것이라고 적은 뒤 증명을 연습문제 3.1.12 로 둔다. 이 항목의 (3)이 그것이다. (2)와 (4)는 한쪽만 집적점인 경우를 다룬다. 출처의 3.6.1절 Proposition 3.6.2 뒤 문단(p.150)은 증가함수 f 가 c ∈ S 에서 두 한쪽 극한을 가질 때 f 가 c 에서 연속인 것은 두 극한이 같을 때라고 적고 Proposition 3.1.17 을 함께 보라고 한다. (5)는 단조를 가정하지 않은 꼴이다. 예시 '두 한쪽 극한이 같지만 함숫값이 다른 점'은 극한은 있지만 함숫값이 극한과 달라 연속이 아닌 점을 보인다는 점에서 출처 3.2.2절 Example 3.2.13(p.127, 제거가능 불연속점)과 같은 발상이다. 예시 '멀리 떨어진 오른쪽 조각'의 정의역 [0, 1] ∪ [2, 3] 은 출처 3.1.1절의 예 (iv)(p.113)가 집적점을 구하는 집합 [0, 1) ∪ {2} 와 같은 발상이다. 반례 '0 에서 왼쪽 극한과 오른쪽 극한이 다른 함수'는 출처 p.119 의 계단함수와 같은 발상이다. 확인 질문 '집합 T = {n⁻¹ : n ∈ ℕ} 위의 함수의 0 에서의 극한은 어느 쪽 극한과 같은가?'의 집합은 출처 3.1.1절의 예 (i)(p.113)가 0 을 유일한 집적점으로 갖는다고 적는 집합과 같다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 One-Sided Limits 첫머리, tex:3246–3278, Theorem 2.1.6, trench_real_analysis.tex:3381–3397, 연습문제 2.1.12, tex:4052–4053; 2.2 Continuity, Definition 2.2.1, Theorem 2.2.2 와 그 뒤 문단, Example 2.2.1, tex:4436–4533; 2.3 Differentiable Functions of One Variable, Example 2.3.2, tex:5981–6018"
    checked: original
    note: "출처의 Theorem 2.1.6 은 f 가 x_0 에서 극한을 갖는 것은 정확히 두 한쪽 극한이 있고 같을 때라고 진술하고 증명은 연습문제 2.1.12 로 둔다. 출처의 극한의 정의(Definition 2.1.2)는 x_0 의 빠진 근방에서 정의된 함수에만 쓰므로, 출처의 진술은 이 항목의 (3)에 해당한다. 출처의 Definition 2.2.1 은 x_0 를 품는 열린구간에서 정의된 함수에 대해 연속을, 열린구간 (a, x_0), (x_0, b) 에서 정의된 함수에 대해 왼쪽·오른쪽 연속(continuous from the left/right)을 정의하고, 그 뒤 문단(tex:4487–4494)에서 f 가 x_0 에서 연속인 것은 정확히 f(x_0−) = f(x_0+) = f(x_0) 일 때라고 적는다. (5)의 둘째 문장이 그것이다. 이 항목은 '왼쪽 연속'이라는 이름을 두지 않는다. 예시 '두 한쪽 극한이 같지만 함숫값이 다른 점'은 1 에서 식이 바뀌는 함수의 한쪽 극한과 함숫값을 비교한다는 점에서 출처 Example 2.2.1(tex:4496–4533)과 같은 발상이다. 반례 '0 에서 왼쪽 극한과 오른쪽 극한이 다른 함수'는 출처 소절 One-Sided Limits 첫머리(tex:3262–3278)의 g(x) = x + |x|/x(x > 0 이면 x + 1, x < 0 이면 x − 1)와 같은 발상이다. 확인 질문 '절댓값 함수는 0 에서 연속인가? 한쪽 극한으로 판정하라.'의 함수 |x| 는 출처 Example 2.3.2(tex:5981–6018)가 0 에서 연속이지만 미분가능하지 않다고 적는 함수와 같은 대상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
집적점은 [[cluster-point]]의 것이고, 수렴과 기호 $\lim_{x \to c}$는 [[limit-of-a-function]]의 것이며, 연속은 [[continuous-function]]의 것이다. 집합 $S_{<c}$, $S_{>c}$, 왼쪽·오른쪽에서 수렴한다는 것, 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 실함수, $c$와 $L$을 실수라 하자.

1. (집적점은 어느 한쪽의 집적점) $S - \{c\} = S_{<c} \cup S_{>c}$이다. $c$가 $S$의 집적점인 것은 정확히 $c$가 $S_{<c}$의 집적점이거나 $S_{>c}$의 집적점일 때이다.
2. (극한이 있으면 한쪽 극한도) $c$가 $S$의 집적점이고 $f$가 $c$에서 $L$로 수렴한다고 하자. $c$가 $S_{<c}$의 집적점이면 $f$는 $c$에서 왼쪽에서 $L$로 수렴하고, $c$가 $S_{>c}$의 집적점이면 $f$는 $c$에서 오른쪽에서 $L$로 수렴한다.
3. (두 쪽이 모두 집적점일 때) $c$가 $S_{<c}$와 $S_{>c}$의 집적점이면, $c$는 $S$의 집적점이고, $f$가 $c$에서 $L$로 수렴하는 것은 정확히 $f$가 $c$에서 왼쪽에서 $L$로 수렴하고 오른쪽에서도 $L$로 수렴할 때이다. 곧 $\lim_{x \to c} f(x)$가 있는 것은 정확히 두 한쪽 극한이 있고 서로 같을 때이고, 이때 세 극한은 같다.
4. (한쪽만 집적점일 때) $c$가 $S_{<c}$의 집적점이고 $S_{>c}$의 집적점이 아니면, $c$는 $S$의 집적점이고, $f$가 $c$에서 $L$로 수렴하는 것은 정확히 $f$가 $c$에서 왼쪽에서 $L$로 수렴할 때이다. 이때 $\lim_{x \to c} f(x) = \lim_{x \to c^-} f(x)$이다. $c$가 $S_{>c}$의 집적점이고 $S_{<c}$의 집적점이 아니면, 같은 문장에서 왼쪽을 오른쪽으로, $\lim_{x \to c^-}$를 $\lim_{x \to c^+}$로 바꾼 것이 성립한다.
5. (연속) $c \in S$이고 $c$가 $S$의 집적점이라 하자. $f$가 $c$에서 연속인 것은 정확히, $S_{<c}$와 $S_{>c}$ 가운데 $c$가 집적점인 것마다 $f$가 그쪽에서 $f(c)$로 수렴할 때이다. 특히 $c$가 두 집합의 집적점이면, $f$가 $c$에서 연속인 것은 정확히 $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$일 때이다.
:::

:::english
Cluster points are as in [[cluster-point]]; convergence and the symbol $\lim_{x \to c}$ are as in [[limit-of-a-function]]; continuity is as in [[continuous-function]]. The sets $S_{<c}$, $S_{>c}$, convergence from the left and from the right, and the symbols $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in [[one-sided-limit]]. Let $S$ be a subset of $\mathbb{R}$, $f : S \to \mathbb{R}$ a real-valued function, and $c$, $L$ real numbers.

1. (A cluster point is a cluster point of one side) $S - \{c\} = S_{<c} \cup S_{>c}$. The point $c$ is a cluster point of $S$ exactly when $c$ is a cluster point of $S_{<c}$ or a cluster point of $S_{>c}$.
2. (A limit gives the one-sided limits) Suppose $c$ is a cluster point of $S$ and $f$ converges to $L$ at $c$. If $c$ is a cluster point of $S_{<c}$, then $f$ converges to $L$ from the left at $c$; if $c$ is a cluster point of $S_{>c}$, then $f$ converges to $L$ from the right at $c$.
3. (When both sides are cluster sets) If $c$ is a cluster point of both $S_{<c}$ and $S_{>c}$, then $c$ is a cluster point of $S$, and $f$ converges to $L$ at $c$ exactly when $f$ converges to $L$ from the left at $c$ and also converges to $L$ from the right. That is, $\lim_{x \to c} f(x)$ exists exactly when both one-sided limits exist and are equal, and then the three limits are equal.
4. (When only one side is) If $c$ is a cluster point of $S_{<c}$ but not of $S_{>c}$, then $c$ is a cluster point of $S$, and $f$ converges to $L$ at $c$ exactly when $f$ converges to $L$ from the left at $c$; in that case $\lim_{x \to c} f(x) = \lim_{x \to c^-} f(x)$. If $c$ is a cluster point of $S_{>c}$ but not of $S_{<c}$, the same statement with left replaced by right and $\lim_{x \to c^-}$ by $\lim_{x \to c^+}$ holds.
5. (Continuity) Suppose $c \in S$ and $c$ is a cluster point of $S$. Then $f$ is continuous at $c$ exactly when, for each of $S_{<c}$ and $S_{>c}$ of which $c$ is a cluster point, $f$ converges to $f(c)$ from that side. In particular, if $c$ is a cluster point of both sets, $f$ is continuous at $c$ exactly when $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$.
:::

## 직관

$c$와 다른 정의역의 점은 $c$보다 작거나 크므로, $c$로 다가가는 점들은 왼쪽에서 오는 것과 오른쪽에서 오는 것으로 나뉩니다((1)). 두 무리가 모두 $f$의 값을 $L$ 가까이로 데려가면 전체도 그렇고, 한 무리라도 다른 곳으로 데려가면 전체의 극한은 없습니다((3)). 두 갈래 길이 한 마을로 모이는 것에 비유하면, 극한이 있다는 것은 어느 길로 와도 같은 마을에 닿는다는 것입니다. 비유가 맞지 않는 곳은, 길이 하나뿐일 수도 있다는 것입니다. 정의역이 구간이고 $c$가 그 끝점이면 한쪽 길만 있고, 그때는 그 길의 한쪽 극한이 곧 극한입니다((4)).

(1)이 있어서 (3)과 (4)가 모든 경우를 덮습니다. $c$가 $S$의 집적점이면 두 쪽이 모두 집적점이거나, 한쪽만 집적점입니다. 두 쪽이 모두 집적점이 아니면 $c$는 $S$의 집적점이 아니고, 그때는 극한을 말하지 않습니다.

## 증명

:::idea
극한의 정의가 보는 점 $x \ne c$는 $x < c$이거나 $c < x$이므로, 두 한쪽 극한이 주는 $\delta$ 가운데 작은 것을 잡으면 양쪽을 한꺼번에 다룰 수 있다.
:::

:::hint
(1)의 "정확히" 가운데 어려운 쪽은 귀류법입니다. 두 쪽이 모두 집적점이 아니라면 각각 $c$에서 떨어진 거리 $\delta_1$, $\delta_2$가 있습니다.
:::

:::hint
(4)에서는 $S_{>c}$의 점이 $c$에서 어떤 양수 이상 떨어져 있다는 것을 씁니다. 그 양수보다 작은 $\delta$를 잡으면 $c$ 가까이의 점은 모두 왼쪽에 있습니다.
:::

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호, "집적점 (2)"는 [[cluster-point]]의 번호, "극한 (7)"은 [[limit-of-a-function]]의 번호, "한쪽 (1)"은 [[one-sided-limit]]의 번호, "연속 (3)"은 [[continuous-function]]의 번호이다. 먼저 한 사실을 본다.

- (ㄱ) 실수 $x$가 $x \in S$이고 $x \ne c$이면, (W1)에 의해 $x < c$이거나 $c < x$이고, 따라서 $x \in S_{<c}$이거나 $x \in S_{>c}$이다. 거꾸로 $x \in S_{<c}$이거나 $x \in S_{>c}$이면 $x \in S$이고 순서 성질 (1)의 (i)에 의해 $x \ne c$이다.

**1의 증명.** (ㄱ)에 의해 $S - \{c\}$와 $S_{<c} \cup S_{>c}$는 원소가 같으므로 같은 집합이다. $c$가 $S_{<c}$나 $S_{>c}$의 집적점이면, 두 집합은 $S$의 부분집합이므로 집적점 (4)에 의해 $c$는 $S$의 집적점이다.

거꾸로 $c$가 $S$의 집적점이라 하고, $c$가 $S_{<c}$의 집적점도 $S_{>c}$의 집적점도 아니라고 가정해 모순을 끌어낸다. 집적점 (2)에 의해, $c$와 다른 $S_{<c}$의 모든 원소 $x$에서 $|x - c| \ge \delta_1$인 양수 $\delta_1$과, $c$와 다른 $S_{>c}$의 모든 원소 $x$에서 $|x - c| \ge \delta_2$인 양수 $\delta_2$가 있다. $\delta = \min\{\delta_1, \delta_2\}$는 절댓값 (10)에 의해 양수이고 $\delta_1$ 이하이며 $\delta_2$ 이하이다. $c$가 $S$의 집적점이므로 $x \in S$, $x \ne c$, $|x - c| < \delta$인 $x$가 있다. (ㄱ)에 의해 $x \in S_{<c}$이거나 $x \in S_{>c}$이다. 앞의 경우 $|x - c| \ge \delta_1 \ge \delta$이고, 뒤의 경우 $|x - c| \ge \delta_2 \ge \delta$이어서, 어느 쪽이든 순서 성질 (1)의 (v)에 의해 $|x - c| \ge \delta$가 되어 $|x - c| < \delta$와 함께 성립할 수 없다(순서 성질 (1)의 (i)). 이 모순으로 $c$는 $S_{<c}$나 $S_{>c}$의 집적점이다.

**2의 증명.** $c$가 $S_{<c}$의 집적점이면, $S_{<c} \subseteq S$이므로 극한 (7)에 의해 $f|_{S_{<c}}$는 $c$에서 $L$로 수렴하고, 한쪽 극한의 정의에 의해 $f$는 $c$에서 왼쪽에서 $L$로 수렴한다. 오른쪽도 $S_{>c} \subseteq S$와 극한 (7)로 같다.

**3의 증명.** $c$가 $S$의 집적점이라는 것은 (1)이다. $f$가 $c$에서 $L$로 수렴하면 (2)에 의해 두 쪽에서 $L$로 수렴한다. 거꾸로 $f$가 $c$에서 왼쪽에서도 오른쪽에서도 $L$로 수렴한다고 하자. 양수 $\varepsilon$에 대하여 한쪽 (1)과 그 오른쪽 판(한쪽 (8))에 의해, $x \in S$이고 $c - \delta_1 < x < c$인 모든 $x$에서 $|f(x) - L| < \varepsilon$인 양수 $\delta_1$과, $x \in S$이고 $c < x < c + \delta_2$인 모든 $x$에서 $|f(x) - L| < \varepsilon$인 양수 $\delta_2$가 있다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 절댓값 (10)에 의해 양수이다. $x \in S$, $x \ne c$, $|x - c| < \delta$라 하자. 순서 성질 (1)의 (v)에 의해 $|x - c| < \delta_1$이고 $|x - c| < \delta_2$이며, 절댓값 (8)에 의해 $c - \delta_1 < x < c + \delta_1$이고 $c - \delta_2 < x < c + \delta_2$이다. (ㄱ)에 의해 $x < c$이거나 $c < x$이다. $x < c$이면 $c - \delta_1 < x < c$이므로 $|f(x) - L| < \varepsilon$이고, $c < x$이면 $c < x < c + \delta_2$이므로 $|f(x) - L| < \varepsilon$이다. 따라서 $f$는 $c$에서 $L$로 수렴한다.

둘째 문장: $\lim_{x \to c} f(x)$가 있으면 그것을 $L$로 두어 첫 문장에 쓰면 두 한쪽 극한이 있고 둘 다 $L$이다. 두 한쪽 극한이 있고 서로 같으면 그 값을 $L$로 두어 첫 문장에 쓰면 $f$는 $c$에서 $L$로 수렴한다. 어느 경우든 세 기호가 모두 $L$을 가리킨다.

**4의 증명.** 왼쪽이 집적점인 경우를 쓴다. $c$가 $S$의 집적점이라는 것은 (1)이다. $f$가 $c$에서 $L$로 수렴하면 (2)에 의해 왼쪽에서 $L$로 수렴한다. 거꾸로 $f$가 $c$에서 왼쪽에서 $L$로 수렴한다고 하자. $c$가 $S_{>c}$의 집적점이 아니므로 집적점 (2)에 의해, $c$와 다른 $S_{>c}$의 모든 원소 $x$에서 $|x - c| \ge \delta_2$인 양수 $\delta_2$가 있다. 양수 $\varepsilon$에 대하여 한쪽 (1)에 의해 $x \in S$이고 $c - \delta_1 < x < c$인 모든 $x$에서 $|f(x) - L| < \varepsilon$인 양수 $\delta_1$이 있다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 절댓값 (10)에 의해 양수이다. $x \in S$, $x \ne c$, $|x - c| < \delta$라 하자. 만약 $c < x$라면 $x \in S_{>c}$이고 $x \ne c$이므로 $|x - c| \ge \delta_2 \ge \delta$가 되어(순서 성질 (1)의 (v)) $|x - c| < \delta$와 함께 성립할 수 없다(순서 성질 (1)의 (i)). 따라서 (ㄱ)에 의해 $x < c$이다. 또 $|x - c| < \delta_1$이므로 절댓값 (8)에 의해 $c - \delta_1 < x$이고, 따라서 $|f(x) - L| < \varepsilon$이다. 곧 $f$는 $c$에서 $L$로 수렴한다. 셋째 문장의 등식은, 이제 보인 것에 의해 두 기호가 같은 $L$을 가리킨다는 것이다.

오른쪽이 집적점이고 왼쪽이 집적점이 아닌 경우를 쓴다. $c$가 $S$의 집적점이라는 것은 (1)이고, $f$가 $c$에서 $L$로 수렴하면 (2)에 의해 오른쪽에서 $L$로 수렴한다. 거꾸로 $f$가 $c$에서 오른쪽에서 $L$로 수렴한다고 하자. $c$가 $S_{<c}$의 집적점이 아니므로 집적점 (2)에 의해, $c$와 다른 $S_{<c}$의 모든 원소 $x$에서 $|x - c| \ge \delta_2$인 양수 $\delta_2$가 있다. 양수 $\varepsilon$에 대하여 한쪽 (1)의 오른쪽 판(한쪽 (8))에 의해 $x \in S$이고 $c < x < c + \delta_1$인 모든 $x$에서 $|f(x) - L| < \varepsilon$인 양수 $\delta_1$이 있다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 절댓값 (10)에 의해 양수이다. $x \in S$, $x \ne c$, $|x - c| < \delta$라 하자. 만약 $x < c$라면 $x \in S_{<c}$이고 $x \ne c$이므로 $|x - c| \ge \delta_2 \ge \delta$가 되어 $|x - c| < \delta$와 함께 성립할 수 없다. 따라서 (ㄱ)에 의해 $c < x$이다. 또 $|x - c| < \delta_1$이므로 절댓값 (8)에 의해 $x < c + \delta_1$이고, 따라서 $|f(x) - L| < \varepsilon$이다. 곧 $f$는 $c$에서 $L$로 수렴하고, 두 기호 $\lim_{x \to c} f(x)$, $\lim_{x \to c^+} f(x)$는 같은 $L$을 가리킨다.

**5의 증명.** 연속 (3)에 의해 $f$가 $c$에서 연속인 것은 정확히 $f$가 $c$에서 $f(c)$로 수렴할 때이다. (1)에 의해 $c$는 $S_{<c}$나 $S_{>c}$의 집적점이므로 다음 세 경우 가운데 하나이다. 두 쪽이 모두 집적점이면 (3)을 $L = f(c)$로 쓰면, $f$가 $c$에서 $f(c)$로 수렴하는 것은 정확히 두 쪽에서 $f(c)$로 수렴할 때이다. 왼쪽만 집적점이면 (4)를 $L = f(c)$로 쓰면, 정확히 왼쪽에서 $f(c)$로 수렴할 때이다. 오른쪽만 집적점이면 (4)의 오른쪽 판으로 같다. 세 경우 모두 첫 문장이 말하는 조건과 같다. 둘째 문장은 첫째 경우를 기호로 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 한쪽 극한이 같지만 함숫값이 다른 점]
$f(x) = 3x - 2$ ($x < 1$일 때), $f(1) = 5$, $f(x) = x x$ ($1 < x$일 때)로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅니다. [[interval]]의 (2)에 의해 $\mathbb{R}$은 구간이고 $0 < 1 < 2$이므로, [[one-sided-limit|한쪽 극한]]의 (2)의 (iii)과 그 오른쪽 판에 의해 $1$은 $\mathbb{R}_{<1}$과 $\mathbb{R}_{>1}$의 집적점입니다.

$\mathbb{R}_{<1}$에서 $f$는 $3\,i_{\mathbb{R}} - u$($u$는 값이 $2$인 상수함수)와 값이 같으므로, 한쪽 극한의 (5)의 (i), (ii)와 (6)의 (i)에 의해 $\lim_{x \to 1^-} f(x) = 3 \cdot 1 - 2 = 1$입니다. $\mathbb{R}_{>1}$에서 $f$는 $i_{\mathbb{R}}\,i_{\mathbb{R}}$과 값이 같으므로, 같은 번호의 오른쪽 판에 의해 $\lim_{x \to 1^+} f(x) = 1 \cdot 1 = 1$입니다. 두 한쪽 극한이 같으므로 (3)에 의해 $\lim_{x \to 1} f(x) = 1$입니다. 그러나 $f(1) = 5 \ne 1$이므로 (5)에 의해 $f$는 $1$에서 연속이 아닙니다.
:::

:::example[멀리 떨어진 오른쪽 조각]
$S = [0, 1] \cup [2, 3]$ 위에서 $f(x) = x$ ($x \in [0, 1]$일 때), $f(x) = 7$ ($x \in [2, 3]$일 때)로 정한 $f : S \to \mathbb{R}$를 봅니다. 두 닫힌구간은 겹치지 않으므로 $S$의 각 원소는 정확히 한 경우에 듭니다. $c = 1$에서, $S_{>1} = [2, 3]$의 원소 $x$는 $2 \le x$이므로 $|x - 1| = x - 1 \ge 1$이고([[absolute-value]]의 (1), [[order-properties-of-reals]]의 (2)), [[cluster-point]]의 (2)를 $\delta = 1$로 쓰면 $1$은 $S_{>1}$의 집적점이 아닙니다. 한편 열린구간 $(0, 1)$은 $S$의 부분집합이므로 한쪽 극한의 (2)의 (ii)에 의해 $1$은 $S_{<1}$의 집적점입니다.

$S_{<1} = \{x \in [0, 1] : x < 1\}$의 모든 원소에서 $f(x) = x$이므로 한쪽 극한의 (5)의 (i)과 (6)의 (i)에 의해 $f$는 $1$에서 왼쪽에서 $1$로 수렴합니다. (4)에 의해 $\lim_{x \to 1} f(x) = 1$이고, $f(1) = 1$이므로 (5)에 의해 $f$는 $1$에서 연속입니다. 오른쪽의 값 $7$은 $1$에서 $1$ 이상 떨어진 점의 값이어서 극한에 영향을 주지 않습니다.
:::

:::counterexample[0 에서 왼쪽 극한과 오른쪽 극한이 다른 함수]
$g(x) = 1 - x$ ($x \le 0$일 때), $g(x) = 2x$ ($0 < x$일 때)로 정한 $g : \mathbb{R} \to \mathbb{R}$를 봅니다. 위 예시와 같은 까닭으로 $0$은 $\mathbb{R}_{<0}$과 $\mathbb{R}_{>0}$의 집적점입니다. $\mathbb{R}_{<0}$에서 $g$는 $v - i_{\mathbb{R}}$($v$는 값이 $1$인 상수함수)과 값이 같으므로 한쪽 극한의 (5)의 (i), (ii)와 (6)의 (i)에 의해 $\lim_{x \to 0^-} g(x) = 1 - 0 = 1$이고, $\mathbb{R}_{>0}$에서 $g$는 $2\,i_{\mathbb{R}}$과 값이 같으므로 같은 번호의 오른쪽 판에 의해 $\lim_{x \to 0^+} g(x) = 2 \cdot 0 = 0$입니다. 두 한쪽 극한이 $1 \ne 0$으로 다르므로 (3)에 의해 $g$는 $0$에서 수렴하지 않습니다. 두 한쪽 극한이 모두 있어도 극한이 없을 수 있습니다.
:::

## 확인 질문

:::check[집합 T = {n⁻¹ : n ∈ ℕ} 위의 함수의 0 에서의 극한은 어느 쪽 극한과 같은가?]
오른쪽 극한과 같습니다. $T$의 원소는 모두 양수이므로([[order-properties-of-reals]]의 (6)의 (i)) $T_{<0}$은 공집합이어서 $0$은 그 집적점이 아니고, $T_{>0} = T$입니다. $n$번째 항이 $n^{-1}$인 수열은 모든 항이 $T$에 속하고 $0$이 아니며 $0$으로 수렴하므로([[basic-limits]]) [[cluster-point]]의 (7)에 의해 $0$은 $T$의 집적점, 곧 $T_{>0}$의 집적점입니다. 따라서 (4)의 오른쪽 판에 의해 $T$ 위의 실함수 $f$가 $0$에서 $L$로 수렴하는 것은 정확히 $0$에서 오른쪽에서 $L$로 수렴할 때입니다.
:::

:::check[절댓값 함수는 0 에서 연속인가? 한쪽 극한으로 판정하라.]
연속입니다. $s(x) = |x|$로 정한 $s : \mathbb{R} \to \mathbb{R}$에서 $0$은 $\mathbb{R}_{<0}$과 $\mathbb{R}_{>0}$의 집적점입니다([[one-sided-limit|한쪽 극한]]의 (2)의 (iii)). [[absolute-value|절댓값]]의 정의에 의해 $\mathbb{R}_{<0}$에서 $s(x) = -x$, $\mathbb{R}_{>0}$에서 $s(x) = x$이므로, 한쪽 극한의 (5)의 (i), (ii), (6)의 (i)과 그 오른쪽 판에 의해 $\lim_{x \to 0^-} s(x) = (-1) \cdot 0 = 0$, $\lim_{x \to 0^+} s(x) = 0$입니다. $s(0) = |0| = 0$이므로 (5)에 의해 $s$는 $0$에서 연속입니다.
:::
