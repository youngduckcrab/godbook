---
title: 고르게 연속인 함수의 끝점으로의 연장
title_en: Extension of a Uniformly Continuous Function to the Endpoints
aliases: [고르게 연속인 함수의 연장, 연속 연장, continuous extension]
kind: theorem
field: real-analysis
msc: ["26A15"]
level: undergrad
summary: 고르게 연속인 함수는 정의역의 실수 집적점에서 늘 수렴한다. 그래서 유계인 열린구간 위의 함수가 고르게 연속인 것은 정확히 두 끝에서 한쪽 극한이 있고 그 값으로 닫힌구간 위의 연속함수로 늘일 수 있을 때이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, interval, real-valued-function, cluster-point, limit-of-a-function, continuous-function, uniform-continuity, continuous-on-closed-interval-is-uniformly-continuous, one-sided-limit, limit-and-one-sided-limits, function-diverges-to-infinity, cauchy-criterion-for-limits-of-functions]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 3.4.1절 Example 3.4.2, 3.4.3 (p.138); 3.4.2절 Continuous extension, Lemma 3.4.5, Proposition 3.4.6 과 그 증명, 그 뒤 문단 (p.139–141); 3.4.4절 Exercise 3.4.1, 3.4.2 (p.143)
    checked: original
    note: "출처의 Proposition 3.4.6(p.140)은 f : (a, b) → ℝ 가 고르게 연속인 것은 정확히 L_a = lim_{x→a} f(x), L_b = lim_{x→b} f(x) 가 있고 양 끝에 그 값을 준 f̃ : [a, b] → ℝ 가 연속일 때라는 것이고, 이 항목의 (2)이다. 출처의 ⇐ 는 f̃ 가 연속이면 Theorem 3.4.4 로 고르게 연속이고 그 제한(Exercise 3.4.1)이라는 것으로, 이 항목과 같다. 출처의 ⇒ 는 a 로 가는 수열 {x_n} 을 잡아 Lemma 3.4.5(고르게 연속인 함수는 코시 수열을 코시 수열로 보낸다, p.139)로 f(x_n) 이 수렴함을 보이고, 다른 수열 {y_n} 에서도 극한이 같다는 것을 보인 뒤 '따라서 L_a 가 있다'고 결론짓는다. 출처는 이 마지막 단계의 근거를 적지 않는다. 이 단계에는 모든 수열에서 같은 극한이면 함수가 수렴한다는 수열 판정의 역방향(출처 Lemma 3.1.7)이 쓰인다. 이 항목은 그 길 대신 고른 연속에서 곧바로 나오는 코시 조건과 cauchy-criterion-for-limits-of-functions 로 (1)을 보였다. 오른쪽 끝 b 는 출처가 Exercise 3.4.2 로 둔다. 출처는 증명 뒤 문단(p.141)에서 (−1, 0) ∪ (0, 1) 위의 고르게 연속인 함수는 0 에서 극한을 갖는다고 적으며, 이것은 (1)을 c = 0 에 쓴 것이고, 확인 질문 '$S = \\{x : x \\ne 0\\}$ 위에서 고르게 연속인 $f$는 $0$에서 어떻게 되는가?'와 같은 발상이다. 예시 '$(0, 1)$ 위의 $x^2$'의 함수 x² 는 출처 Example 3.4.2(p.138)가 [0, 1] 위에서 고르게 연속임을 보이는 함수와 같은 대상이고, 반례 '$(0, 1)$ 위의 $x^{-1}$'은 출처 Example 3.4.3(p.138)이 (0, 1) 위의 1/x 가 고르게 연속이 아님을 보이는 것과 같은 대상, 같은 결론이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
고른 연속은 [[uniform-continuity]]의 것이고, 연속은 [[continuous-function]], 집적점은 [[cluster-point]], 구간과 그 기호는 [[interval]]의 것이다. 한쪽 극한과 집합 $S_{<c}$, $S_{>c}$는 [[one-sided-limit|한쪽 극한]]의 것이고, 극한의 자리와 자리에서 수렴한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

1. (실수 자리에서 수렴한다) $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 고르게 연속인 함수라 하자. 실수 $c$가 $S$의 집적점이면 $f$는 $c$에서 수렴하고, $c$가 $S_{<c}$($S_{>c}$)의 집적점이면 $f$는 $c$에서 왼쪽(오른쪽)에서 수렴한다. 곧 $S$의 자리 가운데 $c$, $c^-$, $c^+$ 꼴인 것 모두에서 $f$는 수렴한다.
2. (열린구간) $a < b$인 실수 $a$, $b$와 $f : (a, b) \to \mathbb{R}$에 대하여 다음 두 조건은 서로 동치이다.
   - (i) $f$는 고르게 연속이다.
   - (ii) $f$는 연속함수이고, $f$는 $a$에서 오른쪽에서, $b$에서 왼쪽에서 수렴한다.

   이것들이 성립하면, $L_a = \lim_{x \to a^+} f(x)$, $L_b = \lim_{x \to b^-} f(x)$로 두고 $(a, b)$에서는 $f$와 같고 $\tilde f(a) = L_a$, $\tilde f(b) = L_b$인 함수 $\tilde f : [a, b] \to \mathbb{R}$는 연속함수이다. 거꾸로 $f$가 연속함수 $g : [a, b] \to \mathbb{R}$의 제한이면 (i)이 성립하고 $g = \tilde f$이다.
3. (반열린구간) $f : [a, b) \to \mathbb{R}$가 고르게 연속인 것은 정확히 $f$가 연속함수이고 $b$에서 왼쪽에서 수렴할 때이며, 이때 $\tilde f(b) = \lim_{x \to b^-} f(x)$로 늘인 $\tilde f : [a, b] \to \mathbb{R}$는 연속함수이다. $f : (a, b] \to \mathbb{R}$와 $a$에 대해서도 같은 꼴이 성립한다.
:::

:::english
Uniform continuity, continuity, cluster points, intervals and their notation are as in their entries. One-sided limits and the sets $S_{<c}$, $S_{>c}$ are as in the entry on one-sided limits, and places of limits and convergence at a place as in the entry on functions diverging to infinity.

1. (Convergence at real places) Let $S$ be a subset of $\mathbb{R}$ and $f : S \to \mathbb{R}$ a uniformly continuous function. If a real number $c$ is a cluster point of $S$, then $f$ converges at $c$, and if $c$ is a cluster point of $S_{<c}$ ($S_{>c}$), then $f$ converges from the left (right) at $c$. That is, $f$ converges at every place of $S$ of the form $c$, $c^-$, $c^+$.
2. (Open intervals) For real numbers $a < b$ and $f : (a, b) \to \mathbb{R}$, the following two conditions are equivalent.
   - (i) $f$ is uniformly continuous.
   - (ii) $f$ is continuous, and $f$ converges from the right at $a$ and from the left at $b$.

   When these hold, with $L_a = \lim_{x \to a^+} f(x)$ and $L_b = \lim_{x \to b^-} f(x)$, the function $\tilde f : [a, b] \to \mathbb{R}$ equal to $f$ on $(a, b)$ with $\tilde f(a) = L_a$, $\tilde f(b) = L_b$ is continuous. Conversely, if $f$ is the restriction of a continuous function $g : [a, b] \to \mathbb{R}$, then (i) holds and $g = \tilde f$.
3. (Half-open intervals) $f : [a, b) \to \mathbb{R}$ is uniformly continuous exactly when $f$ is continuous and converges from the left at $b$, and then the extension $\tilde f : [a, b] \to \mathbb{R}$ with $\tilde f(b) = \lim_{x \to b^-} f(x)$ is continuous. The same holds for $f : (a, b] \to \mathbb{R}$ and $a$.
:::

## 직관

고르게 연속이라는 것은 "두 점이 $\delta$보다 가까우면 함숫값이 $\varepsilon$보다 가깝다"는 것을 어디서나 같은 $\delta$로 말할 수 있다는 것입니다. 그러면 집적점 $c$의 $\delta/2$ 안에 있는 두 점은 서로 $\delta$보다 가까우므로 함숫값도 서로 가깝습니다. 그것이 [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]]의 조건이어서 $f$는 $c$에서 수렴합니다. 극한값이 무엇인지 몰라도 됩니다.

그래서 유계인 열린구간 $(a, b)$ 위의 고르게 연속인 함수는 끝점에 극한값을 채워 닫힌구간 위의 연속함수로 늘일 수 있습니다. 거꾸로 닫힌구간 위의 연속함수는 고르게 연속이므로 그 제한도 그렇습니다. $(0, 1)$ 위의 $x^{-1}$처럼 끝으로 가며 한없이 커지는 함수는 이렇게 늘일 수 없고, (2)에 의해 고르게 연속도 아닙니다(아래 반례).

## 증명

:::idea
고른 연속의 $\delta$에 대하여, $c$에서 $\delta 2^{-1}$ 안의 두 점은 서로 $\delta$ 안에 있다. 이것이 코시 조건이다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)"은 [[order-properties-of-reals]], [[absolute-value]]의 번호이고, "코시 판정법 (n)"은 [[cauchy-criterion-for-limits-of-functions]]의 번호이다.

**1의 증명.** $\alpha$를 $c$, $c^-$, $c^+$ 가운데 $S$의 자리인 것이라 하고 양의 실수 $\varepsilon$을 잡는다. $f$가 고르게 연속이므로 양의 실수 $\delta$가 있어 $x, x' \in S$, $|x - x'| < \delta$이면 $|f(x) - f(x')| < \varepsilon$이다. 순서 성질 (8)에 의해 $0 < \delta 2^{-1}$이다. 코시 판정법의 조각 $N_\alpha(\delta 2^{-1})$의 원소 $x$, $x'$은 $|x - c| < \delta 2^{-1}$, $|x' - c| < \delta 2^{-1}$을 만족하므로(조각의 정의와 절댓값 (8)) [[triangle-inequality|삼각부등식]]과 절댓값 (3)에 의해 $|x - x'| \le |x - c| + |c - x'| < \delta 2^{-1} + \delta 2^{-1} = \delta$이고, $|f(x) - f(x')| < \varepsilon$이다. 따라서 $f$는 $\alpha$에서 코시 조건을 만족하고, 코시 판정법 (2)에 의해 $\alpha$에서 수렴한다.

**2의 증명.** (i)이면 (ii): [[uniform-continuity]]의 (2)에 의해 $f$는 연속함수이다. $(a, b)_{>a} = (a, b)$이고 [[cluster-point]]의 (5)에 의해 $a$는 $(a, b)$의 집적점이므로 $a^+$는 $(a, b)$의 자리이고, (1)에 의해 $f$는 $a$에서 오른쪽에서 수렴한다. $b$에서 왼쪽도 같다.

(ii)이면 $\tilde f$가 연속이다. $c \in (a, b)$이면 $\delta_0 = \min\{c - a, b - c\}$로 두면 $|x - c| < \delta_0$인 $[a, b]$의 원소는 $(a, b)$에 있고 거기서 $\tilde f = f$이다. $f$가 $c$에서 연속이므로 [[continuous-function]]의 (6)(국소성)을 $f$와 $\tilde f$에 써서 $\tilde f$도 $c$에서 연속이다. $c = a$이면 $[a, b]_{>a} = (a, b]$이고, $(a, b]$의 원소 $x$ 가운데 $x < b$인 것에서 $\tilde f(x) = f(x)$이다. [[one-sided-limit|한쪽 극한]]의 (6)의 (iii)과 (8)을 $\delta_0 = b - a$로 쓰면 $\tilde f$는 $a$에서 오른쪽에서 $L_a = \tilde f(a)$로 수렴하고, $a$는 $[a, b]_{<a} = \emptyset$의 집적점이 아니므로 [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (5)에 의해 $\tilde f$는 $a$에서 연속이다. $c = b$도 같다. 따라서 $\tilde f$는 연속함수이다.

(ii)이면 (i): $\tilde f$가 연속함수이므로 [[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속]]에 의해 고르게 연속이고, $f = \tilde f|_{(a, b)}$이므로 [[uniform-continuity]]의 (3)에 의해 $f$도 고르게 연속이다.

끝 문장: $g$가 연속이면 같은 까닭으로 $f = g|_{(a, b)}$는 고르게 연속이다. $g$는 $a$에서 연속이고 $a$는 $[a, b]$의 집적점이므로 $g$는 $a$에서 $g(a)$로 수렴하고([[continuous-function]]의 (3)), [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (2)에 의해 오른쪽에서도 $g(a)$로 수렴한다. 위와 같이 한쪽 극한 (6)의 (iii)으로 $f$도 $a$에서 오른쪽에서 $g(a)$로 수렴하므로 $L_a = g(a)$이다. $b$도 같고, $(a, b)$에서는 $g = f = \tilde f$이므로 $g = \tilde f$이다.

**3의 증명.** (2)의 증명에서 $b$ 쪽만 쓴 것이다. $f : [a, b) \to \mathbb{R}$가 고르게 연속이면 연속이고 (1)에 의해 $b$에서 왼쪽에서 수렴한다. 거꾸로 그러면 위와 같이 $\tilde f$는 $[a, b)$의 점에서는 $f$의 연속과 국소성으로, $b$에서는 왼쪽 극한으로 연속이고, 닫힌구간 위의 연속함수의 제한으로 $f$가 고르게 연속이다. $(a, b]$도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$(0, 1)$ 위의 $x^2$]
$f(x) = x^2$으로 정한 $f : (0, 1) \to \mathbb{R}$는 $[0, 1]$ 위의 연속함수 $x^2$의 제한이므로 (2)의 끝 문장에 의해 고르게 연속이고, $\tilde f(0) = 0$, $\tilde f(1) = 1$입니다. 거꾸로 (1)만 써도 $f$가 $0$에서 오른쪽에서 수렴한다는 것은 극한값을 계산하지 않고 알 수 있습니다.
:::

:::counterexample[$(0, 1)$ 위의 $x^{-1}$]
$f(x) = x^{-1}$로 정한 $f : (0, 1) \to \mathbb{R}$는 연속이지만 고르게 연속이 아닙니다. [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (ii)에 의해 $f$는 $0^+$에서 $\infty$로 발산하고, 그 (5)에 의해 $0$에서 오른쪽에서 수렴하지 않으므로, (2)의 (ii)가 깨지고 따라서 (i)도 깨집니다. 연속이라는 것만으로는 끝점으로 늘일 수 없습니다.
:::

## 확인 질문

:::check[$S = \{x : x \ne 0\}$ 위에서 고르게 연속인 $f$는 $0$에서 어떻게 되는가?]
수렴합니다. $0$은 $S$의 집적점이므로 (1)에 의해 $f$는 $0$에서 수렴하고, 따라서 $0$에서의 값을 그 극한으로 정해 $\mathbb{R}$ 위의 함수로 늘이면 $0$에서 연속입니다([[continuous-function]]의 (3)과 [[limit-of-a-function]]의 (6)).
:::
