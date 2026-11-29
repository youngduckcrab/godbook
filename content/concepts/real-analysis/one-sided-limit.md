---
title: 한쪽 극한
title_en: One-Sided Limit
aliases: [왼쪽 극한, 오른쪽 극한, 좌극한, 우극한, one-sided limit, left-hand limit, right-hand limit]
kind: definition
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 실수 c 보다 작은 정의역의 점들로 제한한 함수가 c 에서 L 로 수렴할 때 f 가 c 에서 왼쪽에서 L 로 수렴한다고 하고, 오른쪽도 같이 정의한다. ε–δ 로 쓴 꼴, c 가 한쪽 집합의 집적점일 조건, 유일성과 기호, 사칙연산과 부등식, 정의역을 줄여도 한쪽 극한이 같다는 것, 수열로 본 한 방향을 증명한다.
requires: [set, subset, open-sentence, natural-numbers-are-infinite, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, interval, real-valued-function, cluster-point, limit-of-a-function, limit-laws-for-functions, limits-of-functions-and-inequalities, sequence, limit-of-sequence, sequences-and-continuity]
sources:
  - ref: lebl-basic-analysis
    loc: 3.1.4절 Definition 3.1.14, Proposition 3.1.15 (p.118–119), Definition 3.1.16 과 그 뒤 문단 (p.119); 3.1.5절 연습문제 3.1.15 (p.121); 3.6.1절 Proposition 3.6.2 진술 끝 문단 (p.149)
    checked: original
    note: "출처의 Definition 3.1.16(p.119)은 f : S → ℝ 와 c ∈ ℝ 에 대하여 c 가 S ∩ (c, ∞) 의 집적점이고 그 집합으로 제한한 함수의 극한이 있으면 lim_{x→c+} f(x) 를 그 제한의 극한으로 정의하고, 왼쪽은 S ∩ (−∞, c) 로 같게 한다. 이 항목의 정의는 같은 내용이다. 이 항목은 구간 기호 안에 ∞ 를 쓰지 않으므로(그 기호는 이 강의 4단원의 '유계가 아닌 구간의 기호'가 정한다) 집합을 S_{<c}, S_{>c} 로 적고, 기호 c^-, c^+ 는 출처의 x→c−, x→c+ 를 위첨자로 옮긴 것이다(출처 p.119 의 각주는 x ↑ c, x ↗ c 같은 다른 한쪽 극한 기호도 쓰인다고 적는다). 출처는 Proposition 3.1.15(국소성)가 한쪽 극한에 쓰이지 않는다고 적고(p.119), 그 뒤 문단에서 x < 0 이면 1, x ≥ 0 이면 0 인 함수의 두 한쪽 극한이 1, 0 이고 극한은 없다는 것을 독자에게 확인하라고 한다. 예시 '두 식으로 정한 함수의 2 에서의 한쪽 극한'은 구간마다 다른 식으로 정한 함수의 두 한쪽 극한을 구한다는 점에서 이 예와 같은 발상이다. 출처 p.149 의 Proposition 3.6.2 진술 끝 문단(증명 앞)은 단조함수에 대하여 왼쪽 극한이 있다고 말할 때 c 가 S ∩ (−∞, c) 의 집적점이라는 것을 뜻한다고 적는다. 이 항목은 그 조건을 정의에 넣는다. (6)의 (iii)은 출처의 Proposition 3.1.15 의 증명(δ := min{δ′, α})을 한쪽 집합에 맞게 옮긴 것이고, 제한 f|_A 는 Definition 3.1.14 이다. 확인 질문 'ℕ 위의 실함수의 1 에서의 한쪽 극한을 말할 수 있는가?'는 집적점이 아닌 점에서는 극한을 말하지 않는다는 것을 보인다는 점에서 연습문제 3.1.15(p.121)와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 One-Sided Limits, Definition 2.1.5, Example 2.1.8–2.1.10 과 그 뒤 문단, trench_real_analysis.tex:3246–3405; 같은 절 소절 Infinite Limits, Example 2.1.12, tex:3537–3556; 연습문제 2.1.7–2.1.9, 2.1.13, tex:3999–4063; 2.2 Continuity, Example 2.2.1, tex:4496–4525"
    checked: original
    note: "출처의 Definition 2.1.5(tex:3288–3315)는 f 가 어떤 열린구간 (a, x_0) 에서 정의되어 있고 모든 ε > 0 에 x_0 − δ < x < x_0 이면 |f(x) − L| < ε 인 δ > 0 이 있을 때 lim_{x→x_0−} f(x) = L 이라 하고, 오른쪽은 (x_0, b) 로 같게 한다. 정의역에 열린구간을 요구하는 것이 이 항목보다 강하다. 이 항목의 (1)은 출처의 ε–δ 꼴과 같고, (2)의 (ii)는 출처의 정의역 조건이 이 항목의 조건을 만족시킨다는 것이다. 이름 '왼쪽 극한·오른쪽 극한'은 출처의 left-hand limit, right-hand limit(tex:3291, 3303)과 맞고, 출처는 둘을 one-sided limits 라 부른다(tex:3373). 출처의 줄임 표기 f(x_0−), f(x_0+)(tex:3373–3379)는 쓰지 않는다. 출처는 Theorem 2.1.3(유일성)과 Theorem 2.1.4(사칙연산)가 부등식 0 < |x − x_0| < δ 를 x_0 − δ < x < x_0 로 바꾸면 한쪽 극한에도 성립한다고 적고 증명은 연습문제 2.1.13 으로 둔다(tex:3399–3405, 4055–4063). (3)과 (5)의 (ii)의 합·차·곱, (iv)의 몫은 그것이고, 이 항목은 한쪽 극한을 제한의 극한으로 보아 limit-laws-for-functions 에서 얻는다. (5)의 (iii)은 연습문제 2.1.9 (b), (c)(tex:4026–4040), (5)의 (vi)의 첫 문장은 연습문제 2.1.8(tex:4013–4024)과 같은 내용이다. 예시 '한쪽에만 정의된 함수'는 출처의 소절 첫머리(tex:3249–3262)가 0 의 오른쪽에서만 정의된 함수 2x sin√x 를 들어 한쪽 극한의 정의로 나아가는 것과 같은 상황을 보고, 출처 Example 2.1.10(tex:3364–3371)이 0 의 오른쪽에서만 정의된 sin√x 의 왼쪽 극한은 없다고 적는 것과 같은 발상이다. 예시 '두 식으로 정한 함수의 2 에서의 한쪽 극한'은 연습문제 2.1.7 (a)(tex:4005, (x + |x|)/x 의 0 에서의 두 한쪽 극한)와 같은 발상이고, 출처 2.2절 Example 2.2.1(tex:4496–4525)이 1 의 양쪽에서 x², x + 1 로 정한 함수의 두 한쪽 극한 1, 2 와 f(1) = 2 를 비교하는 것과 같은 꼴(오른쪽 식이 그 점의 값을 정한다)이다. 반례 '0 의 오른쪽에서 수렴하지 않는 역수 함수'의 함수 x⁻¹ 은 출처 Example 2.1.12(tex:3537–3556)가 0 의 양쪽에서 무한대로 발산하는 예로 드는 함수와 같고, 0 에서 오른쪽 극한이 없다는 결론은 Example 2.1.9(tex:3336–3362)가 다른 함수로 보이는 것과 같다. 확인 질문 '절댓값 함수의 0 에서의 왼쪽 극한은 무엇인가?'는 출처 Example 2.1.8(tex:3320–3332)이 x/|x| 의 한쪽 극한을 구하며 x < 0 에서 |x| = −x 를 쓰는 것과 같은 계산을 한다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
실함수와 상수함수, 항등함수 $i_S$, 제한은 [[real-valued-function]]의 것이고, 집적점은 [[cluster-point]]의 것이며, 수렴, "$c$ 가까이에서 성립한다", 기호 $\lim_{x \to c}$는 [[limit-of-a-function]]의 것이다. 절댓값은 [[absolute-value]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 $S$ 위의 실함수, $c$와 $L$을 실수라 하자.

**한쪽의 집합.** $\mathbb{R}$의 부분집합 $A$에 대하여
$$
\begin{aligned}
A_{<c} &= \{x \in A : x < c\}, \\
A_{>c} &= \{x \in A : c < x\}
\end{aligned}
$$
로 쓴다. 둘은 $A$의 부분집합이고 $c$를 원소로 갖지 않는다.

**한쪽에서 수렴한다.** $f$가 $c$에서 **왼쪽에서 $L$로 수렴한다**(converges to $L$ from the left at $c$)는 것은 정확히, $c$가 $S_{<c}$의 집적점이고 제한 $f|_{S_{<c}}$가 $c$에서 $L$로 수렴할 때이다. $f$가 $c$에서 **오른쪽에서 $L$로 수렴한다**(converges to $L$ from the right at $c$)는 것은 정확히, $c$가 $S_{>c}$의 집적점이고 $f|_{S_{>c}}$가 $c$에서 $L$로 수렴할 때이다. $f$가 $c$에서 왼쪽에서 **수렴한다**는 것은 정확히 어떤 실수로 왼쪽에서 수렴할 때이고, 오른쪽도 같다. $c$가 $S_{<c}$의 집적점이 아니면 왼쪽에 대하여 이 말들을 쓰지 않고, $c$가 $S_{>c}$의 집적점이 아니면 오른쪽에 대하여 쓰지 않는다. $c$가 $S$에 속하는지와 $f(c)$의 값은 이 정의에 나오지 않는다.

**한쪽 극한의 기호.** 아래 (3)에 의해 $f$가 $c$에서 왼쪽에서 수렴하면 수렴하는 실수는 하나뿐이다. 그 수를 $f$의 $c$에서의 **왼쪽 극한**(left-hand limit)이라 하고 $\lim_{x \to c^-} f(x)$로 쓴다. 곧
$$
\lim_{x \to c^-} f(x) = \lim_{x \to c} f|_{S_{<c}}(x)
$$
이다. 같은 꼴로 **오른쪽 극한**(right-hand limit)을 $\lim_{x \to c^+} f(x) = \lim_{x \to c} f|_{S_{>c}}(x)$로 쓰고, 둘을 **한쪽 극한**(one-sided limit)이라 한다. 기호의 $c^-$, $c^+$는 실수가 아니라 기호의 일부이다. 실수 $L$에 대하여 "$\lim_{x \to c^-} f(x) = L$"은 정확히 $f$가 $c$에서 왼쪽에서 $L$로 수렴한다는 뜻이다. 한쪽에서 수렴하지 않으면 그쪽의 기호를 쓰지 않는다. $f$가 식 $f(x) = r(x)$로 정한 함수이면 $\lim_{x \to c^-} r(x)$로도 쓴다.

**$c$의 한쪽 가까이에서.** $S$의 원소 $x$에 관한 [[open-sentence|열린 문장]] $P(x)$가 **$c$의 왼쪽 가까이에서 성립한다**는 것은 정확히, 어떤 양의 실수 $\delta_0$이 있어 $x \in S$이고 $c - \delta_0 < x < c$인 모든 $x$에서 $P(x)$가 참일 때이다. **$c$의 오른쪽 가까이에서 성립한다**는 것은 정확히, 어떤 양의 실수 $\delta_0$이 있어 $x \in S$이고 $c < x < c + \delta_0$인 모든 $x$에서 $P(x)$가 참일 때이다.

다음이 성립한다. (1)–(7)은 왼쪽에 대하여 적고, 오른쪽은 (8)에 있다.

1. ($\varepsilon$–$\delta$로 쓰기) $c$가 $S_{<c}$의 집적점이라 하자. $f$가 $c$에서 왼쪽에서 $L$로 수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\delta$가 있어 $x \in S$이고 $c - \delta < x < c$인 모든 $x$에서 $|f(x) - L| < \varepsilon$일 때이다. 곧 모든 양의 실수 $\varepsilon$에 대하여 "$|f(x) - L| < \varepsilon$"이 $c$의 왼쪽 가까이에서 성립할 때이다.
2. ($c$가 $S_{<c}$의 집적점일 조건)
   - (i) $c$가 $S_{<c}$의 집적점인 것은 정확히, 모든 양의 실수 $\delta$에 대하여 $c - \delta < x < c$인 $x \in S$가 있을 때이다.
   - (ii) $a < c$인 실수 $a$가 있어 열린구간 $(a, c)$가 $S$의 부분집합이면, $c$는 $S_{<c}$의 집적점이다.
   - (iii) $I$가 [[interval|구간]]이고 $c \in I$이면, $c$가 $I_{<c}$의 집적점인 것은 정확히 $x < c$인 $I$의 원소 $x$가 있을 때, 곧 $c$가 $I$의 최솟값([[upper-bound-and-supremum]])이 아닐 때이다.
   - (iv) $c$가 $S_{<c}$의 집적점이면 $c$는 $S$의 집적점이다.
3. (유일성) $f$가 $c$에서 왼쪽에서 $L$로 수렴하고 실수 $L'$으로도 왼쪽에서 수렴하면 $L = L'$이다.
4. ($c$의 왼쪽 가까이에서 성립하는 조건) $P(x)$, $Q(x)$를 $S$의 원소 $x$에 관한 열린 문장이라 하자.
   - (i) $P(x)$와 $Q(x)$가 각각 $c$의 왼쪽 가까이에서 성립하면 "$P(x)$이고 $Q(x)$"도 $c$의 왼쪽 가까이에서 성립한다.
   - (ii) $c$가 $S_{<c}$의 집적점이고 $P(x)$가 $c$의 왼쪽 가까이에서 성립하면, $c$는 집합 $\{x \in S_{<c} : P(x)\}$의 집적점이다. 특히 $x \in S$, $x < c$이고 $P(x)$가 참인 $x$가 있다.
5. (상수함수, 사칙연산, 부등식) $c$가 $S_{<c}$의 집적점이라 하고, $g$, $h$를 $S$ 위의 실함수, $k$, $a$, $b$를 실수라 하자. (ii)–(vi)에서는 $f$, $g$가 $c$에서 왼쪽에서 각각 $L_1$, $L_2$로 수렴한다고 한다.
   - (i) $S$ 위의 값이 $k$인 상수함수는 $c$에서 왼쪽에서 $k$로 수렴하고, 항등함수 $i_S$는 $c$에서 왼쪽에서 $c$로 수렴한다.
   - (ii) $f + g$, $f - g$, $fg$, $kf$, $|f|$는 $c$에서 왼쪽에서 각각 $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$로 수렴한다.
   - (iii) "$|f(x)| < |L_1| + 1$"이 $c$의 왼쪽 가까이에서 성립한다.
   - (iv) $L_2 \ne 0$이라 하고 $Z = \{x \in S : g(x) \ne 0\}$으로 두자. 그러면 "$g(x) \ne 0$"이 $c$의 왼쪽 가까이에서 성립하고, $c$는 $Z_{<c}$의 집적점이며, $1/g : Z \to \mathbb{R}$와 $f/g : Z \to \mathbb{R}$는 $c$에서 왼쪽에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴한다.
   - (v) $a < L_1$이면 "$a < f(x)$"가 $c$의 왼쪽 가까이에서 성립하고, $L_1 < b$이면 "$f(x) < b$"가 $c$의 왼쪽 가까이에서 성립한다.
   - (vi) "$f(x) \le g(x)$"가 $c$의 왼쪽 가까이에서 성립하면 $L_1 \le L_2$이다. "$a \le f(x)$"가 $c$의 왼쪽 가까이에서 성립하면 $a \le L_1$이고, "$f(x) \le b$"가 $c$의 왼쪽 가까이에서 성립하면 $L_1 \le b$이다.
   - (vii) (조임) "$f(x) \le h(x) \le g(x)$"가 $c$의 왼쪽 가까이에서 성립하고 $L_1 = L_2$이면, $h$는 $c$에서 왼쪽에서 $L_1$로 수렴한다.
6. (같은 값, 제한, 정의역 줄이기)
   - (i) $g : S \to \mathbb{R}$가 실함수이고 "$f(x) = g(x)$"가 $c$의 왼쪽 가까이에서 성립하면, $f$가 $c$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 $g$가 $c$에서 왼쪽에서 $L$로 수렴할 때이다. 특히 $S_{<c}$의 모든 원소 $x$에서 $f(x) = g(x)$이면 그렇다. 따라서 $c \le x$인 $x \in S$에서의 값은, $c \in S$일 때의 $f(c)$도 포함해, $f$가 왼쪽에서 $L$로 수렴하는지에 영향을 주지 않는다.
   - (ii) $A \subseteq S$이고 $c$가 $A_{<c}$의 집적점이며 $f$가 $c$에서 왼쪽에서 $L$로 수렴하면, $f|_A$도 $c$에서 왼쪽에서 $L$로 수렴한다.
   - (iii) $\delta_0$이 양의 실수이고 $A \subseteq S$가 $c - \delta_0 < x < c$인 $S$의 모든 원소 $x$를 원소로 가지면, $c$가 $S_{<c}$의 집적점인 것은 정확히 $c$가 $A_{<c}$의 집적점일 때이고, 이때 $f$가 $c$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 $f|_A$가 $c$에서 왼쪽에서 $L$로 수렴할 때이다.
   - (iv) $S$의 모든 원소가 $c$보다 작으면 $S_{<c} = S$이고 $f|_{S_{<c}} = f$이다. 따라서 $f$가 $c$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 $c$가 $S$의 집적점이고 $f$가 $c$에서 $L$로 수렴할 때이며, 이때 $\lim_{x \to c^-} f(x) = \lim_{x \to c} f(x)$이다.
7. (수열로 보기) $f$가 $c$에서 왼쪽에서 $L$로 수렴한다고 하자. [[sequence|수열]] $(x_n)$이 모든 자연수 $n$에서 $x_n \in S$이고 $x_n < c$이며 $c$로 수렴하면([[limit-of-sequence]]), 수열 $(f(x_n))$은 $L$로 수렴한다.
8. (오른쪽) (1)–(7)에서 "왼쪽"을 "오른쪽"으로, $S_{<c}$, $A_{<c}$, $I_{<c}$, $Z_{<c}$를 $S_{>c}$, $A_{>c}$, $I_{>c}$, $Z_{>c}$로, "$c - \delta < x < c$", "$c - \delta_0 < x < c$"를 "$c < x < c + \delta$", "$c < x < c + \delta_0$"으로, "$x < c$"를 "$c < x$"로, "$c$보다 작으면"을 "$c$보다 크면"으로, "$c \le x$"를 "$x \le c$"로, "최솟값"을 "최댓값"으로, $\lim_{x \to c^-}$를 $\lim_{x \to c^+}$로 바꾼 것도 성립한다. 다만 (2)의 (ii)는 "$c < b$인 실수 $b$가 있어 열린구간 $(c, b)$가 $S$의 부분집합이면 $c$는 $S_{>c}$의 집적점이다"가 된다.
:::

:::english
Real-valued functions, constant functions, the identity function $i_S$ and restrictions are as in [[real-valued-function]]; cluster points are as in [[cluster-point]]; convergence, "holds near $c$" and the symbol $\lim_{x \to c}$ are as in [[limit-of-a-function]]. Absolute value is as in [[absolute-value]]. Let $S$ be a subset of $\mathbb{R}$, $f : S \to \mathbb{R}$ a real-valued function on $S$, and $c$, $L$ real numbers.

**The one-sided sets.** For a subset $A$ of $\mathbb{R}$ we write
$$
\begin{aligned}
A_{<c} &= \{x \in A : x < c\}, \\
A_{>c} &= \{x \in A : c < x\}.
\end{aligned}
$$
Both are subsets of $A$ and neither contains $c$.

**Convergence from one side.** We say $f$ **converges to $L$ from the left at $c$** exactly when $c$ is a cluster point of $S_{<c}$ and the restriction $f|_{S_{<c}}$ converges to $L$ at $c$. We say $f$ **converges to $L$ from the right at $c$** exactly when $c$ is a cluster point of $S_{>c}$ and $f|_{S_{>c}}$ converges to $L$ at $c$. We say $f$ **converges** from the left at $c$ exactly when it converges from the left to some real number, and likewise from the right. If $c$ is not a cluster point of $S_{<c}$, these words are not used for the left; if $c$ is not a cluster point of $S_{>c}$, they are not used for the right. Whether $c$ belongs to $S$, and the value $f(c)$, do not appear in this definition.

**Notation for one-sided limits.** By (3) below, if $f$ converges from the left at $c$, the real number it converges to is unique. That number is called the **left-hand limit** of $f$ at $c$ and is written $\lim_{x \to c^-} f(x)$; that is,
$$
\lim_{x \to c^-} f(x) = \lim_{x \to c} f|_{S_{<c}}(x).
$$
In the same way we write the **right-hand limit** as $\lim_{x \to c^+} f(x) = \lim_{x \to c} f|_{S_{>c}}(x)$, and both are called **one-sided limits**. The $c^-$ and $c^+$ in the notation are not real numbers but part of the symbol. For a real number $L$, "$\lim_{x \to c^-} f(x) = L$" means exactly that $f$ converges to $L$ from the left at $c$. When $f$ does not converge from a side, the symbol for that side is not used. When $f$ is defined by a formula $f(x) = r(x)$, we also write $\lim_{x \to c^-} r(x)$.

**Near $c$ on one side.** An [[open-sentence|open sentence]] $P(x)$ about elements $x$ of $S$ **holds near $c$ on the left** exactly when there is a positive real number $\delta_0$ such that $P(x)$ is true for every $x \in S$ with $c - \delta_0 < x < c$. It **holds near $c$ on the right** exactly when there is a positive real number $\delta_0$ such that $P(x)$ is true for every $x \in S$ with $c < x < c + \delta_0$.

The following hold. Items (1)–(7) are stated for the left; the right is in (8).

1. (In $\varepsilon$–$\delta$ form) Suppose $c$ is a cluster point of $S_{<c}$. Then $f$ converges to $L$ from the left at $c$ exactly when for every positive real number $\varepsilon$ there is a positive real number $\delta$ such that $|f(x) - L| < \varepsilon$ for every $x \in S$ with $c - \delta < x < c$; that is, exactly when for every positive real $\varepsilon$, "$|f(x) - L| < \varepsilon$" holds near $c$ on the left.
2. (When $c$ is a cluster point of $S_{<c}$)
   - (i) $c$ is a cluster point of $S_{<c}$ exactly when for every positive real number $\delta$ there is an $x \in S$ with $c - \delta < x < c$.
   - (ii) If there is a real number $a$ with $a < c$ such that the open interval $(a, c)$ is a subset of $S$, then $c$ is a cluster point of $S_{<c}$.
   - (iii) If $I$ is an [[interval]] and $c \in I$, then $c$ is a cluster point of $I_{<c}$ exactly when there is an element $x$ of $I$ with $x < c$, that is, exactly when $c$ is not the minimum ([[upper-bound-and-supremum]]) of $I$.
   - (iv) If $c$ is a cluster point of $S_{<c}$, then $c$ is a cluster point of $S$.
3. (Uniqueness) If $f$ converges to $L$ from the left at $c$ and also converges to a real number $L'$ from the left at $c$, then $L = L'$.
4. (Conditions holding near $c$ on the left) Let $P(x)$, $Q(x)$ be open sentences about elements $x$ of $S$.
   - (i) If $P(x)$ and $Q(x)$ each hold near $c$ on the left, then "$P(x)$ and $Q(x)$" holds near $c$ on the left.
   - (ii) If $c$ is a cluster point of $S_{<c}$ and $P(x)$ holds near $c$ on the left, then $c$ is a cluster point of the set $\{x \in S_{<c} : P(x)\}$. In particular there is an $x$ with $x \in S$, $x < c$ and $P(x)$ true.
5. (Constants, arithmetic, inequalities) Suppose $c$ is a cluster point of $S_{<c}$, and let $g$, $h$ be real-valued functions on $S$ and $k$, $a$, $b$ real numbers. In (ii)–(vi), $f$ and $g$ converge from the left at $c$ to $L_1$ and $L_2$ respectively.
   - (i) The constant function on $S$ with value $k$ converges to $k$ from the left at $c$, and the identity function $i_S$ converges to $c$ from the left at $c$.
   - (ii) $f + g$, $f - g$, $fg$, $kf$, $|f|$ converge from the left at $c$ to $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$ respectively.
   - (iii) "$|f(x)| < |L_1| + 1$" holds near $c$ on the left.
   - (iv) Suppose $L_2 \ne 0$ and let $Z = \{x \in S : g(x) \ne 0\}$. Then "$g(x) \ne 0$" holds near $c$ on the left, $c$ is a cluster point of $Z_{<c}$, and $1/g : Z \to \mathbb{R}$ and $f/g : Z \to \mathbb{R}$ converge from the left at $c$ to $L_2^{-1}$ and $L_1/L_2$ respectively.
   - (v) If $a < L_1$, then "$a < f(x)$" holds near $c$ on the left; if $L_1 < b$, then "$f(x) < b$" holds near $c$ on the left.
   - (vi) If "$f(x) \le g(x)$" holds near $c$ on the left, then $L_1 \le L_2$. If "$a \le f(x)$" holds near $c$ on the left, then $a \le L_1$; if "$f(x) \le b$" holds near $c$ on the left, then $L_1 \le b$.
   - (vii) (Squeeze) If "$f(x) \le h(x) \le g(x)$" holds near $c$ on the left and $L_1 = L_2$, then $h$ converges to $L_1$ from the left at $c$.
6. (Equal values, restriction, shrinking the domain)
   - (i) If $g : S \to \mathbb{R}$ is a real-valued function and "$f(x) = g(x)$" holds near $c$ on the left, then $f$ converges to $L$ from the left at $c$ exactly when $g$ does. In particular this is so if $f(x) = g(x)$ for every element $x$ of $S_{<c}$. Hence the values at $x \in S$ with $c \le x$, including $f(c)$ when $c \in S$, do not affect whether $f$ converges to $L$ from the left.
   - (ii) If $A \subseteq S$, $c$ is a cluster point of $A_{<c}$, and $f$ converges to $L$ from the left at $c$, then $f|_A$ also converges to $L$ from the left at $c$.
   - (iii) If $\delta_0$ is a positive real number and $A \subseteq S$ contains every element $x$ of $S$ with $c - \delta_0 < x < c$, then $c$ is a cluster point of $S_{<c}$ exactly when $c$ is a cluster point of $A_{<c}$, and in that case $f$ converges to $L$ from the left at $c$ exactly when $f|_A$ converges to $L$ from the left at $c$.
   - (iv) If every element of $S$ is less than $c$, then $S_{<c} = S$ and $f|_{S_{<c}} = f$. Hence $f$ converges to $L$ from the left at $c$ exactly when $c$ is a cluster point of $S$ and $f$ converges to $L$ at $c$, and in that case $\lim_{x \to c^-} f(x) = \lim_{x \to c} f(x)$.
7. (Via sequences) Suppose $f$ converges to $L$ from the left at $c$. If a [[sequence]] $(x_n)$ satisfies $x_n \in S$ and $x_n < c$ for every natural number $n$ and converges to $c$ ([[limit-of-sequence]]), then the sequence $(f(x_n))$ converges to $L$.
8. (The right) The statements obtained from (1)–(7) by replacing "left" with "right"; $S_{<c}$, $A_{<c}$, $I_{<c}$, $Z_{<c}$ with $S_{>c}$, $A_{>c}$, $I_{>c}$, $Z_{>c}$; "$c - \delta < x < c$", "$c - \delta_0 < x < c$" with "$c < x < c + \delta$", "$c < x < c + \delta_0$"; "$x < c$" with "$c < x$"; "less than $c$" with "greater than $c$"; "$c \le x$" with "$x \le c$"; "minimum" with "maximum"; and $\lim_{x \to c^-}$ with $\lim_{x \to c^+}$ also hold, except that (2)(ii) becomes: "If there is a real number $b$ with $c < b$ such that the open interval $(c, b)$ is a subset of $S$, then $c$ is a cluster point of $S_{>c}$."
:::

## 직관

[[limit-of-a-function|함수의 극한]]은 $c$의 양쪽에서 다가가는 모든 점을 함께 봅니다. 한쪽 극한은 그 가운데 한쪽만 봅니다. 수직선 위에서 $c$를 향해 걸어가는 사람에 비유하면, 왼쪽 극한은 $c$의 왼쪽에서만 걸어오는 사람이 보는 함숫값이 어디로 모이는지를 묻습니다. 정의에서 이 "왼쪽에서만"이 하는 일을 제한 $f|_{S_{<c}}$가 합니다. 오른쪽에 있는 점은 정의역에서 아예 빼 버리고, 남은 함수에 보통의 극한을 씁니다. 비유가 맞지 않는 곳은, 사람이 끝내 $c$에 서지 않는다는 것입니다. $c$는 $S_{<c}$에 들지 않으므로 $f(c)$는 왼쪽 극한과 상관이 없습니다((6)의 (i)).

한쪽 극한이 제한의 극한이므로, 함수의 극한에 대해 이미 증명한 것들(유일성, 사칙연산, 부등식, 조임 정리)이 그대로 한쪽 극한으로 옮겨 옵니다. 이 항목의 번호 대부분은 그 옮김을 적은 것입니다. 정의의 조건 "$c$가 $S_{<c}$의 집적점"은 왼쪽에서 다가갈 점이 $c$에 얼마든지 가까이 있다는 뜻이고, 이것이 없으면 유일성 (3)이 깨집니다. 예컨대 $S = \mathbb{N}$, $c = 1$이면 $S_{<c}$는 공집합이어서 왼쪽에서 다가갈 점이 없습니다.

정의역의 모든 점이 $c$보다 작으면(예: 정의역이 $(0, 1)$이고 $c = 1$), $c$에서 왼쪽에서 수렴하는 것과 보통의 뜻으로 수렴하는 것은 같은 것입니다((6)의 (iv)).

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (8)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (8)"은 [[absolute-value]]의 번호, "집적점 (4)"는 [[cluster-point]]의 번호, "실함수 (6)"은 [[real-valued-function]]의 번호, "극한 (7)"은 [[limit-of-a-function]]의 번호, "사칙연산 (8)"은 [[limit-laws-for-functions]]의 번호, "부등식 (2)"는 [[limits-of-functions-and-inequalities]]의 번호, "이 항목의 (5)"는 위 진술의 번호이다.

**왼쪽과 오른쪽을 함께 다루는 법.** 아래에서 $D$는 $S_{<c}$이거나 $S_{>c}$이다. 실수 $x$와 양의 실수 $\delta$에 대하여, $C(x, \delta)$는 $D = S_{<c}$일 때 "$c - \delta < x < c$"를, $D = S_{>c}$일 때 "$c < x < c + \delta$"를 뜻한다. "$D$쪽"은 $D = S_{<c}$이면 왼쪽, $D = S_{>c}$이면 오른쪽이다. 그러면 (1)–(7)과 (8)이 바꾸어 말하는 것은 $D$와 $C$로 한 번에 적힌다. 예컨대 "$f$가 $c$에서 $D$쪽에서 $L$로 수렴한다"는 정의에 의해 "$c$가 $D$의 집적점이고 $f|_D$가 $c$에서 $L$로 수렴한다"이고, "$P(x)$가 $c$의 $D$쪽 가까이에서 성립한다"는 "어떤 양수 $\delta_0$이 있어 $x \in S$이고 $C(x, \delta_0)$인 모든 $x$에서 $P(x)$가 참이다"이다. $\mathbb{R}$의 부분집합 $A$에 대하여 $A_D$는 $D = S_{<c}$이면 $A_{<c}$, $D = S_{>c}$이면 $A_{>c}$이다. 아래 증명은 (2)의 (ii), (iii)을 빼고는 다음 (ㄱ)–(ㄹ)과 $D \subseteq S$만 쓰고, (ㄱ)–(ㄹ)은 두 경우를 모두 증명하므로, 왼쪽과 오른쪽에 함께 성립한다. (2)의 (ii), (iii)은 두 경우를 따로 쓴다.

- (ㄱ) 실수 $x$와 양의 실수 $\delta$에 대하여, "$x \in D$이고 $x \ne c$이며 $|x - c| < \delta$"인 것은 정확히 "$x \in S$이고 $C(x, \delta)$"일 때이다.
- (ㄴ) $\delta'$, $\delta$가 양수이고 $\delta' \le \delta$이면, $C(x, \delta')$인 실수 $x$는 $C(x, \delta)$이다.
- (ㄷ) $A \subseteq S$이면 $A_D = \{x \in A : x \in D\}$이고 $A_D \subseteq D$이며, $(f|_A)|_{A_D} = f|_{A_D} = (f|_D)|_{A_D}$이다.
- (ㄹ) $S$의 원소 $x$에 관한 열린 문장 $P(x)$가 $c$의 $D$쪽 가까이에서 성립하는 것은 정확히, $P(x)$를 $D$의 원소 $x$에 관한 열린 문장으로 보아 [[limit-of-a-function]]의 뜻으로 $c$ 가까이에서 성립할 때이다.

*(ㄱ)의 증명.* $D = S_{<c}$라 하자. $x \in D$이고 $x \ne c$이며 $|x - c| < \delta$이면, $x \in S$이고 $x < c$이며, 절댓값 (8)에 의해 $c - \delta < x < c + \delta$이므로 $c - \delta < x < c$이다. 거꾸로 $x \in S$이고 $c - \delta < x < c$이면 $x \in S_{<c}$이고, 순서 성질 (1)의 (i)에 의해 $x \ne c$이다. $0 < \delta$이므로 순서 성질 (2)의 (ii)와 (K4)에 의해 $c = c + 0 < c + \delta$이고, (W2)에 의해 $x < c + \delta$이다. 따라서 $c - \delta < x < c + \delta$이고 절댓값 (8)에 의해 $|x - c| < \delta$이다. $D = S_{>c}$이면, $x \in D$, $x \ne c$, $|x - c| < \delta$에서 $x \in S$, $c < x$이고 절댓값 (8)에 의해 $x < c + \delta$이다. 거꾸로 $x \in S$이고 $c < x < c + \delta$이면 $x \in S_{>c}$, $x \ne c$이고, 순서 성질 (3)의 (ii)와 (2)의 (ii)에 의해 $c - \delta < c$이므로 (W2)에 의해 $c - \delta < x$이며, 절댓값 (8)에 의해 $|x - c| < \delta$이다.

*(ㄴ)의 증명.* 순서 성질 (3)의 (iii)에 의해 $-\delta \le -\delta'$이고, 순서 성질 (2)의 (i)에 의해 $c - \delta \le c - \delta'$이며, 같은 (2)의 (i)에 의해 $c + \delta' \le c + \delta$이다. $c - \delta' < x$이면 순서 성질 (1)의 (v)에 의해 $c - \delta < x$이고, $x < c + \delta'$이면 같은 이유로 $x < c + \delta$이다. 나머지 부등식 $x < c$, $c < x$는 그대로이다.

*(ㄷ)의 증명.* $D = S_{<c}$일 때, $x \in A$이면 $A \subseteq S$이므로 "$x < c$"는 정확히 "$x \in S_{<c}$"일 때이다. 따라서 $A_{<c} = \{x \in A : x \in D\}$이고 $A_{<c} \subseteq D$이다. $D = S_{>c}$일 때도 같은 까닭으로 $A_{>c} = \{x \in A : x \in D\} \subseteq D$이다. 실함수 (6)에 의해 세 함수는 모두 $A_D$ 위의 실함수이고, $A_D$의 원소 $x$에서 값이 모두 $f(x)$이므로 실함수 (2)에 의해 같다.

*(ㄹ)의 증명.* 뒤의 것은 어떤 양수 $\delta_0$이 있어 "$x \in D$, $x \ne c$, $|x - c| < \delta_0$"인 모든 $x$에서 $P(x)$가 참이라는 것이고, (ㄱ)에 의해 그런 $x$는 정확히 "$x \in S$이고 $C(x, \delta_0)$"인 $x$이다.

**1의 증명.** $c$가 $D$의 집적점이므로 정의에 의해, $f$가 $c$에서 $D$쪽에서 $L$로 수렴하는 것은 정확히 $f|_D$가 $c$에서 $L$로 수렴할 때, 곧 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 "$x \in D$, $x \ne c$, $|x - c| < \delta$"인 모든 $x$에서 $|f|_D(x) - L| < \varepsilon$일 때이다. (ㄱ)에 의해 그런 $x$는 정확히 "$x \in S$이고 $C(x, \delta)$"인 $x$이고, 실함수 (6)에 의해 그런 $x$에서 $f|_D(x) = f(x)$이다. 따라서 두 조건은 모든 $\varepsilon$, $\delta$에서 같은 $x$들에 대해 같은 부등식을 요구한다. 둘째 문장은 "$c$의 $D$쪽 가까이에서"의 정의로 첫 문장을 다시 쓴 것이다.

**2의 증명.** (i) 집적점의 정의에 의해 $c$가 $D$의 집적점인 것은 정확히 모든 양수 $\delta$에 대하여 "$x \in D$, $x \ne c$, $|x - c| < \delta$"인 $x$가 있을 때이고, (ㄱ)에 의해 이것은 "$x \in S$이고 $C(x, \delta)$"인 $x$가 있다는 것과 같다.

(ii) 왼쪽: $a < c$이므로 $[a, c]$는 닫힌구간이고 [[interval]]의 (3)에 의해 $c \in [a, c]$이다. 집적점 (5)에 의해 $c$는 $(a, c)$의 집적점이다. $(a, c)$의 원소 $x$는 $(a, c) \subseteq S$이므로 $x \in S$이고 $x < c$이므로 $x \in S_{<c}$이다. 곧 $(a, c) \subseteq S_{<c}$이고, 집적점 (4)에 의해 $c$는 $S_{<c}$의 집적점이다. 오른쪽: $c < b$이고 $(c, b) \subseteq S$이면, 같은 까닭으로 $c \in [c, b]$, 집적점 (5)에 의해 $c$는 $(c, b)$의 집적점이고, $(c, b) \subseteq S_{>c}$이므로 집적점 (4)에 의해 $c$는 $S_{>c}$의 집적점이다.

(iii) 왼쪽: $c$가 $I_{<c}$의 집적점이면 집적점의 정의를 $\varepsilon = 1$로 쓰면 $I_{<c}$의 원소 $x$가 있고, 그 $x$는 $x \in I$, $x < c$이다. 거꾸로 $x \in I$이고 $x < c$이면, $I$가 구간이므로 [[interval]]의 (4)에 의해 $[x, c] \subseteq I$이고 같은 (3)에 의해 $(x, c) \subseteq [x, c]$이므로 $(x, c) \subseteq I$이다. (ii)를 $S = I$, $a = x$로 쓰면 $c$는 $I_{<c}$의 집적점이다. 끝으로 $c \in I$이므로, [[upper-bound-and-supremum]]의 정의에 의해 $c$가 $I$의 최솟값인 것은 정확히 $c$가 $I$의 하계, 곧 모든 $x \in I$에서 $c \le x$일 때이고, 순서 성질 (1)의 (iii)에 의해 이것은 정확히 $x < c$인 $x \in I$가 없을 때이다. 오른쪽: $c$가 $I_{>c}$의 집적점이면 집적점의 정의를 $\varepsilon = 1$로 쓰면 $I_{>c}$의 원소 $x$가 있고, 그 $x$는 $x \in I$, $c < x$이다. 거꾸로 $x \in I$이고 $c < x$이면, [[interval]]의 (4)에 의해 $[c, x] \subseteq I$이고 같은 (3)에 의해 $(c, x) \subseteq [c, x]$이므로 $(c, x) \subseteq I$이다. (ii)의 오른쪽을 $S = I$, $b = x$로 쓰면 $c$는 $I_{>c}$의 집적점이다. 끝으로 [[upper-bound-and-supremum]]의 정의에 의해 $c$가 $I$의 최댓값인 것은 정확히 $c$가 $I$의 상계, 곧 모든 $x \in I$에서 $x \le c$일 때이고, 순서 성질 (1)의 (iii)에 의해 이것은 정확히 $c < x$인 $x \in I$가 없을 때이다.

(iv) $D \subseteq S$이므로 집적점 (4)이다.

**3의 증명.** 정의에 의해 $c$는 $D$의 집적점이고 $f|_D$는 $c$에서 $L$과 $L'$으로 수렴한다. 극한 (3)을 $D$ 위의 함수 $f|_D$에 쓰면 $L = L'$이다. 기호 문단은 이 결과에 기댄다.

**4의 증명.** (ㄹ)에 의해 두 문장을 $D$ 위의 열린 문장에 관한 [[limit-of-a-function]]의 뜻으로 바꾸어 읽는다. (i)은 극한 (2)의 (i)을 $D$에 쓴 것이다. (ii)는 극한 (2)의 (ii)를 $D$에 쓴 것이다. 그 집합은 $\{x \in D : P(x)\}$이고, 둘째 문장은 그 집합에 원소가 있다는 것이며 그 원소는 $D$의 원소이다.

**5의 증명.** $f_0 = f|_D$, $g_0 = g|_D$, $h_0 = h|_D$로 둔다. 실함수 (6)에 의해 이것들은 $D$ 위의 실함수이고, (ii)–(vi)의 가정은 정의에 의해 $f_0$, $g_0$이 $c$에서 각각 $L_1$, $L_2$로 수렴한다는 것이다. $c$는 $D$의 집적점이다.

(i) $S$ 위의 값이 $k$인 상수함수 $u$를 $D$로 제한한 $u|_D$는 실함수 (6)에 의해 $D$의 모든 원소에서 값이 $k$이므로, 실함수 (2), (3)에 의해 $D$ 위의 값이 $k$인 상수함수이다. 같은 까닭으로 $i_S|_D$는 $D$의 모든 원소 $x$에서 값이 $x$이므로 $i_D$와 같다. 극한 (4)를 $D$에 쓰면 $u|_D$는 $c$에서 $k$로, $i_D$는 $c$로 수렴한다.

(ii) 실함수 (6)에 의해 $(f + g)|_D = f_0 + g_0$, $(f - g)|_D = f_0 - g_0$, $(fg)|_D = f_0 g_0$, $(kf)|_D = k f_0$이다. 또 $D$의 원소 $x$에서 실함수 (4), (6)에 의해 $(|f|)|_D(x) = |f(x)| = |f_0(x)| = |f_0|(x)$이므로 실함수 (2)에 의해 $(|f|)|_D = |f_0|$이다. 사칙연산 (3)–(7)을 $D$ 위의 $f_0$, $g_0$에 쓰면 오른쪽 함수들이 차례로 $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$로 수렴한다.

(iii) 사칙연산 (1)을 $D$ 위의 $f_0$에 쓰면 "$|f_0(x)| < |L_1| + 1$"이 $D$에서 $c$ 가까이에서 성립한다. $f_0(x) = f(x)$이므로 (ㄹ)에 의해 "$|f(x)| < |L_1| + 1$"이 $c$의 $D$쪽 가까이에서 성립한다.

(iv) 사칙연산 (2)를 $g_0$에 쓰고 (ㄹ)을 쓰면 "$g(x) \ne 0$"이 $c$의 $D$쪽 가까이에서 성립한다. $Z_0 = \{x \in D : g_0(x) \ne 0\}$으로 두면, $x \in Z_0$인 것은 정확히 $x \in D$이고 $g(x) \ne 0$일 때, 곧 $x \in Z$이고 $x \in D$일 때이므로 (ㄷ)에 의해 $Z_0 = Z_D$이다. 사칙연산 (8)을 $D$ 위의 $f_0$, $g_0$에 쓰면 $c$는 $Z_0$의 집적점이고, $1/g_0 : Z_0 \to \mathbb{R}$와 $f_0/g_0 : Z_0 \to \mathbb{R}$는 $c$에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴한다. $Z_D$의 원소 $x$에서 실함수 (5), (6)에 의해 $(1/g)|_{Z_D}(x) = g(x)^{-1} = g_0(x)^{-1} = (1/g_0)(x)$이고 $(f/g)|_{Z_D}(x) = f(x)/g(x) = (f_0/g_0)(x)$이므로, 실함수 (2)에 의해 $(1/g)|_{Z_D} = 1/g_0$, $(f/g)|_{Z_D} = f_0/g_0$이다. $1/g$와 $f/g$의 정의역은 $Z$이므로, 정의에 의해 둘은 $c$에서 $D$쪽에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴한다.

(v) 부등식 (1)을 $f_0$에 쓰고 (ㄹ)을 쓴다.

(vi) "$f(x) \le g(x)$"가 $c$의 $D$쪽 가까이에서 성립하면 (ㄹ)에 의해 "$f_0(x) \le g_0(x)$"가 $D$에서 $c$ 가까이에서 성립하고, 부등식 (2)에 의해 $L_1 \le L_2$이다. 나머지 두 문장은 같은 꼴로 부등식 (3)을 쓴다.

(vii) (ㄹ)에 의해 "$f_0(x) \le h_0(x) \le g_0(x)$"가 $D$에서 $c$ 가까이에서 성립하고, 부등식 (4)에 의해 $h_0$은 $c$에서 $L_1$로 수렴한다. 정의에 의해 $h$는 $c$에서 $D$쪽에서 $L_1$로 수렴한다.

**6의 증명.** (i) (ㄹ)에 의해 "$f|_D(x) = g|_D(x)$"가 $D$에서 $c$ 가까이에서 성립하고, 극한 (5)를 $D$ 위의 $f|_D$, $g|_D$에 쓰면 $f|_D$가 $c$에서 $L$로 수렴하는 것은 정확히 $g|_D$가 그럴 때이다. $c$가 $D$의 집적점이라는 조건은 두 정의에 똑같이 들어 있다. 둘째 문장: $D$의 모든 원소에서 $f(x) = g(x)$이면 (ㄹ)과 극한 (2)의 (iii)에 의해 "$f(x) = g(x)$"가 $c$의 $D$쪽 가까이에서 성립한다($D$는 $c$를 원소로 갖지 않으므로 $c$와 다른 $D$의 모든 원소는 $D$의 모든 원소이다). 셋째 문장: 왼쪽에 대하여 $f$와 $c \le x$인 점에서만 값이 다른 함수 $g$는 순서 성질 (1)의 (iii)에 의해 $S_{<c}$의 모든 원소에서 $f$와 값이 같으므로 둘째 문장의 가정을 만족한다. 오른쪽도 $x \le c$와 $S_{>c}$로 같다.

(ii) (ㄷ)에 의해 $A_D \subseteq D$이고 $(f|_A)|_{A_D} = (f|_D)|_{A_D}$이다. $f|_D$는 $c$에서 $L$로 수렴하고 $c$는 $A_D$의 집적점이므로, 극한 (7)을 $D$ 위의 $f|_D$와 $A_D \subseteq D$에 쓰면 $(f|_D)|_{A_D}$, 곧 $(f|_A)|_{A_D}$는 $c$에서 $L$로 수렴한다. $f|_A$의 정의역은 $A$이므로 정의에 의해 $f|_A$는 $c$에서 $D$쪽에서 $L$로 수렴한다.

(iii) 가정은 "$x \in S$이고 $C(x, \delta_0)$"인 모든 $x$가 $A$에 든다는 것이다. 먼저 집적점에 관해. (ㄷ)에 의해 $A_D \subseteq D$이므로, $c$가 $A_D$의 집적점이면 집적점 (4)에 의해 $D$의 집적점이다. 거꾸로 $c$가 $D$의 집적점이라 하고 양수 $\delta$를 잡는다. $\delta' = \min\{\delta, \delta_0\}$은 절댓값 (10)에 의해 양수이고 $\delta$ 이하이며 $\delta_0$ 이하이다. (2)의 (i)에 의해 $x \in S$이고 $C(x, \delta')$인 $x$가 있고, (ㄴ)에 의해 $C(x, \delta)$이고 $C(x, \delta_0)$이므로 $x \in A$이다. 곧 모든 양수 $\delta$에 대하여 $x \in A$이고 $C(x, \delta)$인 $x$가 있으므로, (2)의 (i)을 $S$ 대신 $A$에 쓰면 $c$는 $A_D$의 집적점이다.

다음은 수렴에 관해. $f$가 $c$에서 $D$쪽에서 $L$로 수렴하면 (ii)에 의해 $f|_A$도 그렇다. 거꾸로 $f|_A$가 $c$에서 $D$쪽에서 $L$로 수렴한다고 하자. 양수 $\varepsilon$에 대하여 (1)을 $A$ 위의 $f|_A$에 쓰면, $x \in A$이고 $C(x, \delta')$인 모든 $x$에서 $|f|_A(x) - L| < \varepsilon$인 양수 $\delta'$이 있다. $\delta = \min\{\delta', \delta_0\}$으로 두면 절댓값 (10)에 의해 $\delta$는 양수이다. $x \in S$이고 $C(x, \delta)$이면 (ㄴ)에 의해 $C(x, \delta_0)$이므로 $x \in A$이고, $C(x, \delta')$이므로 실함수 (6)에 의해 $|f(x) - L| = |f|_A(x) - L| < \varepsilon$이다. $c$는 $D$의 집적점이므로 (1)에 의해 $f$는 $c$에서 $D$쪽에서 $L$로 수렴한다.

(iv) 왼쪽: $S$의 모든 원소 $x$가 $x < c$이면 $S_{<c}$의 정의에 의해 $S_{<c}$와 $S$는 원소가 같으므로 $S_{<c} = S$이다. 실함수 (6)과 (2)에 의해 $f|_S$는 $S$의 모든 원소에서 $f$와 값이 같으므로 $f|_S = f$이다. 따라서 정의의 두 조건 "$c$가 $S_{<c}$의 집적점"과 "$f|_{S_{<c}}$가 $c$에서 $L$로 수렴한다"는 각각 "$c$가 $S$의 집적점"과 "$f$가 $c$에서 $L$로 수렴한다"이다. 두 극한은 같은 함수의 극한이므로 같다. 오른쪽: 모든 원소가 $c < x$이면 같은 까닭으로 $S_{>c} = S$, $f|_{S_{>c}} = f$이다.

**7의 증명.** $D$쪽의 가정은 모든 $n$에서 $x_n \in S$이고 왼쪽이면 $x_n < c$, 오른쪽이면 $c < x_n$이라는 것이므로 $x_n \in D$이고, 순서 성질 (1)의 (i)에 의해 $x_n \ne c$이다. $c$는 $D$의 집적점이고 $f|_D$는 $c$에서 $L$로 수렴하므로, [[sequences-and-continuity]]의 (1)을 $D$ 위의 $f|_D$에 쓰면 $n$번째 항이 $f|_D(x_n)$인 수열은 $L$로 수렴한다. 실함수 (6)에 의해 $f|_D(x_n) = f(x_n)$이므로, [[sequence]]의 진술의 수열의 같음에 의해 이 수열은 $(f(x_n))$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 식으로 정한 함수의 2 에서의 한쪽 극한]
$f(x) = x x + 3$ ($x < 2$일 때), $f(x) = 5x$ ($2 \le x$일 때)로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅니다. 아래에서 "이 항목의 (5)"처럼 쓴 것은 위 진술의 번호입니다.

$\mathbb{R}$은 [[interval|구간]]이고([[interval]]의 (2)) $0 \in \mathbb{R}$, $0 < 2$이므로, (2)의 (iii)에 의해 $2$는 $\mathbb{R}_{<2}$의 집적점입니다. $g(x) = x x + 3$으로 정한 $g : \mathbb{R} \to \mathbb{R}$는 $g = i_{\mathbb{R}} i_{\mathbb{R}} + u$($u$는 값이 $3$인 상수함수)이고, (5)의 (i)에 의해 $i_{\mathbb{R}}$은 $2$에서 왼쪽에서 $2$로, $u$는 $3$으로 수렴하므로 (5)의 (ii)에 의해 $g$는 $2$에서 왼쪽에서 $2 \cdot 2 + 3 = 7$로 수렴합니다. $\mathbb{R}_{<2}$의 모든 원소 $x$에서 $f(x) = g(x)$이므로 (6)의 (i)에 의해 $\lim_{x \to 2^-} f(x) = 7$입니다.

오른쪽도 같습니다. (8)이 바꾸어 말하는 (2)의 (iii)에 의해 $3 \in \mathbb{R}$, $2 < 3$이므로 $2$는 $\mathbb{R}_{>2}$의 집적점입니다. $h(x) = 5x$로 정한 $h = 5\,i_{\mathbb{R}}$은 (5)의 (i), (ii)의 오른쪽 판에 의해 $2$에서 오른쪽에서 $5 \cdot 2 = 10$으로 수렴하고, $\mathbb{R}_{>2}$에서 $f = h$이므로 $\lim_{x \to 2^+} f(x) = 10$입니다. $f(2) = 10$은 오른쪽 극한과 같지만, 오른쪽 극한의 정의에는 $f(2)$가 나오지 않습니다((8)이 바꾸어 말하는 (6)의 (i)). 두 한쪽 극한 $7$과 $10$은 서로 다릅니다.
:::

:::example[한쪽에만 정의된 함수]
$g(x) = 4x - 1$로 정한 $g : (-1, 1) \to \mathbb{R}$와 $c = 1$을 봅니다. $(-1, 1)$의 모든 원소는 $1$보다 작고 $1 \notin (-1, 1)$입니다. [[cluster-point]]의 (5)에 의해 $1$은 $(-1, 1)$의 집적점이고, $g = 4\,i_{(-1, 1)} - u$($u$는 값이 $1$인 상수함수)이므로 [[limit-of-a-function]]의 (4)와 [[limit-laws-for-functions]]의 (6), (4)에 의해 $g$는 $1$에서 $4 \cdot 1 - 1 = 3$으로 수렴합니다. (6)의 (iv)에 의해 $g$는 $1$에서 왼쪽에서 $3$으로 수렴하고 $\lim_{x \to 1^-} g(x) = \lim_{x \to 1} g(x) = 3$입니다. 오른쪽에 대해서는 $(-1, 1)_{>1}$이 공집합이어서 $1$이 그 집적점이 아니므로 오른쪽 극한을 말하지 않습니다.
:::

:::counterexample[0 의 오른쪽에서 수렴하지 않는 역수 함수]
$S = \{x \in \mathbb{R} : x \ne 0\}$ 위에서 $r(x) = x^{-1}$로 정한 $r : S \to \mathbb{R}$를 봅니다. 열린구간 $(0, 1)$은 $S$의 부분집합이므로 (8)이 바꾸어 말하는 (2)의 (ii)에 의해 $0$은 $S_{>0}$의 집적점입니다. $r$가 $0$에서 오른쪽에서 어떤 실수 $L$로 수렴한다고 하고 모순을 끌어냅니다. 아래 "순서 성질"은 [[order-properties-of-reals]], "절댓값"은 [[absolute-value]]의 번호입니다.

$B = |L| + 1$로 두면 절댓값 (2)와 순서 성질 (5)의 (ii), (2)의 (iv)에 의해 $0 < B$입니다. (5)의 (iii)의 오른쪽 판에 의해 $x \in S$이고 $0 < x < \delta_0$인 모든 $x$에서 $|r(x)| < B$인 양수 $\delta_0$이 있습니다. $t = 2^{-1} \min\{\delta_0, B^{-1}\}$로 두면, 순서 성질 (6)의 (i)에 의해 $B^{-1}$이 양수이므로 절댓값 (10)과 순서 성질 (8), (1)의 (v)에 의해 $0 < t < \delta_0$이고 $0 < t < B^{-1}$입니다. 순서 성질 (6)의 (ii)에 의해 $(B^{-1})^{-1} < t^{-1}$이고 (K1)과 (K8)의 (iii)에 의해 $(B^{-1})^{-1} = B$이므로 $B < t^{-1}$입니다. 그런데 $0 < t$이므로 순서 성질 (1)의 (i)에 의해 $t \ne 0$, 곧 $t \in S$이고, $0 < t < \delta_0$이므로 $|r(t)| < B$입니다. 순서 성질 (6)의 (i)에 의해 $0 < t^{-1}$이므로 절댓값 (1)에 의해 $|r(t)| = t^{-1}$이어서 $t^{-1} < B$입니다. 이것은 $B < t^{-1}$과 함께 성립할 수 없습니다([[real-order-axioms]]의 (W1)). 따라서 $r$는 $0$에서 오른쪽에서 수렴하지 않습니다. 오른쪽에서 $0$에 다가갈수록 $r(x)$가 어떤 수보다도 커지기 때문입니다.
:::

## 확인 질문

:::check[ℕ 위의 실함수의 1 에서의 한쪽 극한을 말할 수 있는가?]
말할 수 없습니다. 자연수는 양의 정수이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술) 자연수 $n$은 [[prime-number]]의 (Z1)에 의해 $1 \le n$이고([[order-properties-of-reals]]의 (10)), 따라서 $\mathbb{N}_{<1}$은 공집합입니다. 공집합은 집적점을 갖지 않습니다(집적점의 정의를 $\varepsilon = 1$로 쓰면 원소가 있어야 합니다). $\mathbb{N}_{>1}$의 원소 $n$은 $1 < n$인 정수이므로 (Z1)에 의해 $2 \le n$이고, 같은 (10)과 순서 성질 (2)의 (ii)에 의해 $1 \le n - 1$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|n - 1| = n - 1 \ge 1$입니다. 그래서 [[cluster-point]]의 (2)를 $\delta = 1$로 쓰면 $1$은 $\mathbb{N}_{>1}$의 집적점도 아닙니다. 따라서 어느 쪽에 대해서도 "수렴한다"는 말을 쓰지 않습니다.
:::

:::check[절댓값 함수의 0 에서의 왼쪽 극한은 무엇인가?]
$0$입니다. $s(x) = |x|$로 정한 $s : \mathbb{R} \to \mathbb{R}$에서, [[absolute-value|절댓값]]의 정의에 의해 $\mathbb{R}_{<0}$의 모든 원소 $x$에서 $s(x) = -x$입니다. $-1 \in \mathbb{R}$, $-1 < 0$이므로 (2)의 (iii)에 의해 $0$은 $\mathbb{R}_{<0}$의 집적점이고, (5)의 (i), (ii)에 의해 $(-1)\,i_{\mathbb{R}}$은 $0$에서 왼쪽에서 $(-1) \cdot 0 = 0$으로 수렴합니다. (6)의 (i)에 의해 $\lim_{x \to 0^-} |x| = 0$입니다.
:::
