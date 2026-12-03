---
title: 리만–르베그 판정의 따름
title_en: Consequences of the Riemann–Lebesgue Criterion in ℝⁿ
aliases: [조르당 가측과 경계의 영집합, 영집합 밖에서 같은 함수의 적분, 거의 어디서나 같은 함수의 적분, 적분이 0 인 0 이상의 함수, consequences of the Lebesgue criterion, Jordan measurable iff boundary null, integral of a.e. equal functions]
kind: theorem
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "ℝⁿ 의 부분집합이 조르당 가측인 것은 정확히 유계이고 경계가 ℝⁿ 의 영집합일 때이다. 상자나 조르당 가측 집합 위에서 리만 적분가능한 두 함수가 ℝⁿ 의 영집합 밖에서 부등식이나 등식을 만족하면 적분도 그렇다. 0 이상이고 적분가능한 함수의 적분이 0 이면 값이 양수인 점의 집합은 불연속점의 집합에 들어 영집합이고, 따라서 모든 점에서 양수인 적분가능한 함수의 적분은 양수이다."
requires: [set, subset, set-operations, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, sum-over-a-finite-set, indicator-function, euclidean-metric-on-rn, closed-set, interior-and-closure, boundary, boundary-closure-and-cluster-points, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, continuous-map, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, set-of-content-zero, continuous-except-on-content-zero-is-integrable, jordan-measurable-set, integral-over-a-jordan-measurable-set, null-set-in-rn, null-sets-and-content-zero, oscillation-in-rn, riemann-lebesgue-criterion-in-rn, properties-of-integral-over-jordan-sets]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.4.2 소절, Corollary 10.4.4 (p.121); 10.4.3 소절, Exercise 10.4.3, Exercise 10.4.4 (p.121), Exercise 10.4.13 (p.122); 10.5.1 소절, Proposition 10.5.1 과 그 증명 (p.123); 10.5.2 소절, almost everywhere 의 정의와 Proposition 10.5.6 (p.125); 10.5.4 소절, Exercise 10.5.8 (p.127); 10.1.6 소절, Exercise 10.1.5 (p.101)"
    checked: original
    note: "(1)은 출처 Proposition 10.5.1(p.123, 'A bounded set S ⊂ ℝⁿ is Jordan measurable if and only if the boundary ∂S is a measure zero set')이다. 출처의 증명은 χ_S 의 불연속점의 집합이 정확히 ∂S 라는 것을 보이고 'The proposition follows.'로 끝맺는다(리만–르베그 판정을 쓰는 것으로 읽힌다). 이 항목의 증명은 판정을 쓰지 않고, ∂S 가 콤팩트라는 것과 '영집합과 부피가 0 인 집합'의 (1), (2)로 '조르당 가측 집합과 부피'의 (5)(경계가 부피 0 인 판정)에 옮긴다. (2)는 출처의 'almost everywhere'(p.125, 영집합 E ⊂ S 밖의 모든 점에서 성립)를 쓰는 Proposition 10.5.6 의 (i) 'If f = 0 almost everywhere, then ∫_S f = 0', (ii) 'If f = g almost everywhere, then ∫_S f = ∫_S g', (v) 'If f(x) ≤ g(x) for almost every x, then ∫_S f ≤ ∫_S g' 이고, 출처는 그 증명을 Exercise 10.5.8(p.127)로 남긴다. 이 항목은 '거의 어디서나'라는 말을 두지 않고 '영집합 E 밖에서'로 적으며, 출처와 같이 f 와 g 가 둘 다 적분가능하다고 가정한다. 상자 위의 꼴 (2)의 (i)–(iii)을 먼저 증명하고 (iv)에서 조르당 가측 집합으로 옮긴다. (2)의 (ii)는 출처 Exercise 10.4.3(p.121, 닫힌 영집합 밖에서 0 인 유계함수의 적분을 구하라)과, (2)의 (iii)의 등식은 출처 Exercise 10.4.4(p.121, 닫힌 영집합 밖에서 같은 두 적분가능한 함수의 적분이 같다)와 같은 결론이다. 이 항목은 E 가 닫혀 있다고 가정하지 않는 대신 f 의 적분가능성을 가정한다. (3)은 출처 Exercise 10.4.13(p.122)이다. 출처는 '∫_R f = 0 이면 f(x) = 0 이 R ∖ E 의 모든 점에서 성립하는 영집합 E ⊂ R 가 있다'를 보이라 하고, 그 따름으로 'If f(x) > 0 for all x ∈ R, then ∫_R f > 0' 을 든다. 이 항목의 (3)의 (i)은 그 영집합을 양수인 점의 집합으로 정하고 그것이 불연속점의 집합에 든다는 것까지 진술한다. 출처 Corollary 10.4.4(p.121)의 (i)–(iii)(곱, 최대·최소, 절댓값의 적분가능성)도 리만–르베그 판정의 따름으로 진술되어 있고 증명은 연습문제로 남겨져 있다. 이 강의는 그것들을 3단원의 항목 '상자 위의 적분의 선형성과 단조성'과 '상자 위의 절댓값과 곱의 적분가능성'에서 판정 없이 증명했으므로 이 항목에 다시 싣지 않는다. 예시 '한 점에서만 1 인 함수'는 Exercise 10.1.5(p.101, [−1, 1]ⁿ 위에서 원점에서만 1 이고 나머지에서 0 인 함수의 적분가능성과 적분)와 같은 대상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl Ex 10.5.5 (c) 원문 대조, 영집합 밖 부등식의 하합 논법과 {f > 0} ⊆ D_f 를 경계 경우로 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 리만 적분가능과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 조르당 가측 집합 $S$ 위에서 리만 적분가능과 $\int_S f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $\mathbb{R}^n$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이고, 불연속점의 집합 $D_f$는 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 경계 $\partial S$는 [[boundary|경계]]의 것이며, 유계는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에서와 같이 거리공간의 유계이다.

다음이 성립한다.

1. (경계로 하는 판정) $S \subseteq \mathbb{R}^n$가 조르당 가측인 것은 정확히 $S$가 유계이고 $\partial S$가 $\mathbb{R}^n$의 영집합일 때이다. 또 $S$가 유계이면 $\partial S$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, $\partial S$가 $\mathbb{R}^n$의 영집합인 것은 정확히 $\partial S$가 부피가 $0$일 때이다.
2. (영집합 밖에서의 부등식과 등식) $E \subseteq \mathbb{R}^n$이 $\mathbb{R}^n$의 영집합이라 하자. (i)–(iii)에서 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.
   - (i) $h : R \to \mathbb{R}$가 리만 적분가능하고 $R - E$의 모든 점 $x$에서 $h(x) \le 0$이면 $\int_R h \le 0$이다.
   - (ii) $h : R \to \mathbb{R}$가 리만 적분가능하고 $R - E$의 모든 점 $x$에서 $h(x) = 0$이면 $\int_R h = 0$이다.
   - (iii) $f, g : R \to \mathbb{R}$가 리만 적분가능하고 $R - E$의 모든 점 $x$에서 $f(x) \le g(x)$이면 $\int_R f \le \int_R g$이다. $R - E$의 모든 점 $x$에서 $f(x) = g(x)$이면 $\int_R f = \int_R g$이다.
   - (iv) $S \subseteq \mathbb{R}^n$이 조르당 가측이고 $f, g : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하다고 하자. $S - E$의 모든 점 $x$에서 $f(x) \le g(x)$이면 $\int_S f \le \int_S g$이고, $S - E$의 모든 점 $x$에서 $f(x) = g(x)$이면 $\int_S f = \int_S g$이다. 특히 $S - E$의 모든 점 $x$에서 $f(x) = 0$이면 $\int_S f = 0$이다.
3. (적분이 $0$인 $0$ 이상의 함수) $R$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $f : R \to \mathbb{R}$가 리만 적분가능하며 $R$의 모든 점 $x$에서 $0 \le f(x)$라 하자. $T = \{x \in R : 0 < f(x)\}$로 둔다.
   - (i) $\int_R f = 0$이면 $T \subseteq D_f$이고, 따라서 $T$는 $\mathbb{R}^n$의 영집합이다.
   - (ii) $T$가 $\mathbb{R}^n$의 영집합이 아니면 $0 < \int_R f$이다. 특히 $R$의 모든 점 $x$에서 $0 < f(x)$이면 $0 < \int_R f$이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, closed boxes, nondegeneracy and the volume $\operatorname{vol}$ are as in the entry on closed boxes in $\mathbb{R}^n$, and Riemann integrability and $\int_R f$ are as in the entry on the Riemann integral on a box. Sets of content zero, Jordan measurability, Riemann integrability on a Jordan measurable set $S$ and $\int_S f$ are as in the corresponding entries. Null sets in $\mathbb{R}^n$ are as in that entry, and the set $D_f$ of discontinuities is as in the entry on the Riemann–Lebesgue criterion on a box in $\mathbb{R}^n$. $\mathbb{R}^n$ carries the euclidean metric and its metric topology, the boundary $\partial S$ is as in the entry on boundaries, and boundedness is boundedness in the metric space.

The following hold.

1. (Criterion by the boundary) $S \subseteq \mathbb{R}^n$ is Jordan measurable exactly when $S$ is bounded and $\partial S$ is a null set in $\mathbb{R}^n$. Moreover, if $S$ is bounded, then $\partial S$ is a compact subset of $\mathbb{R}^n$, and $\partial S$ is a null set in $\mathbb{R}^n$ exactly when $\partial S$ has content zero.
2. (Inequalities and equalities outside a null set) Let $E \subseteq \mathbb{R}^n$ be a null set in $\mathbb{R}^n$. In (i)–(iii), $R$ is a nondegenerate closed box in $\mathbb{R}^n$.
   - (i) If $h : R \to \mathbb{R}$ is Riemann integrable and $h(x) \le 0$ for every point $x$ of $R - E$, then $\int_R h \le 0$.
   - (ii) If $h : R \to \mathbb{R}$ is Riemann integrable and $h(x) = 0$ for every point $x$ of $R - E$, then $\int_R h = 0$.
   - (iii) If $f, g : R \to \mathbb{R}$ are Riemann integrable and $f(x) \le g(x)$ for every point $x$ of $R - E$, then $\int_R f \le \int_R g$. If $f(x) = g(x)$ for every point $x$ of $R - E$, then $\int_R f = \int_R g$.
   - (iv) Let $S \subseteq \mathbb{R}^n$ be Jordan measurable and let $f, g : S \to \mathbb{R}$ be Riemann integrable on $S$. If $f(x) \le g(x)$ for every point $x$ of $S - E$, then $\int_S f \le \int_S g$, and if $f(x) = g(x)$ for every point $x$ of $S - E$, then $\int_S f = \int_S g$. In particular, if $f(x) = 0$ for every point $x$ of $S - E$, then $\int_S f = 0$.
3. (Nonnegative functions with integral $0$) Let $R$ be a nondegenerate closed box in $\mathbb{R}^n$, and let $f : R \to \mathbb{R}$ be Riemann integrable with $0 \le f(x)$ for every point $x$ of $R$. Put $T = \{x \in R : 0 < f(x)\}$.
   - (i) If $\int_R f = 0$, then $T \subseteq D_f$, and hence $T$ is a null set in $\mathbb{R}^n$.
   - (ii) If $T$ is not a null set in $\mathbb{R}^n$, then $0 < \int_R f$. In particular, if $0 < f(x)$ for every point $x$ of $R$, then $0 < \int_R f$.
:::

## 직관

(1)은 5단원의 경계 판정 "조르당 가측 ⇔ 유계이고 경계가 부피 $0$"에서 "부피 $0$"을 "영집합"으로 바꿔 말한 것입니다. 유계인 집합의 경계는 닫혀 있고 유계이므로 콤팩트이고, 콤팩트 집합에서는 영집합인 것과 부피가 $0$인 것이 같은 말이기 때문입니다. 경계가 콤팩트가 아니면 이 바꿔 말하기가 통하지 않지만, 조르당 가측인 집합은 유계이므로 그런 경우는 처음부터 없습니다.

(2)는 "적분은 영집합 위의 값을 보지 못한다"는 것입니다. 비퇴화 상자는 영집합이 아니므로, 분할의 어느 작은 상자에도 영집합 밖의 점이 있습니다. 그 점에서 $h \le 0$이므로 작은 상자 위의 하한이 $0$ 이하이고, 하합이 모두 $0$ 이하가 되어 적분도 $0$ 이하입니다. 이 논법은 리만–르베그 판정을 쓰지 않습니다. 그 대신 두 함수가 모두 적분가능하다고 가정해야 합니다. 영집합 밖에서 적분가능한 함수와 같다고 해서 적분가능하지는 않기 때문입니다(아래 확인 질문).

(3)에서는 판정이 쓰입니다. $0$ 이상인 $f$의 적분이 $0$인데 $f$가 연속인 점 $x$에서 $f(x) > 0$이라면, $x$ 근처의 작은 상자 위에서 $f$가 $f(x)/2$보다 크므로 적분이 그 상자의 부피의 $f(x)/2$배 이상이 되어 어긋납니다. 그래서 $f$가 양수인 점은 모두 불연속점이고, 판정에 의해 불연속점은 영집합입니다. 모든 점에서 양수인 함수의 적분이 양수라는 것은 당연해 보이지만, 판정 없이 다르부 합만으로 보이려면 작은 상자 위의 하한이 모두 $0$일 수 있다는 것을 넘어서야 합니다.

## 증명

:::idea
(1)은 ∂S의 콤팩트성으로 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1), (2)를 써서 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 옮깁니다. (2)는 영집합이 비퇴화 상자를 품지 않는다는 것(같은 항목의 (3)의 (ii))으로 작은 상자마다 영집합 밖의 점을 잡아 하합을 누릅니다. (3)은 연속인 점 둘레의 비퇴화 상자의 지시함수로 $f$를 아래에서 누르고, 리만–르베그 판정으로 끝맺습니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "다르부 ($n$)", "적분 ($n$)", "선형 ($n$)"은 각각 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], [[partition-of-a-box|상자의 분할]], [[darboux-sums-on-a-box|상자 위의 다르부 합]], [[riemann-integral-on-a-box|상자 위의 리만 적분]], [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 번호이다. "조르당 ($n$)", "조르당 적분 ($n$)", "영집합 ($n$)", "영과 부피 ($n$)", "진동 ($n$)", "판정 ($n$)"은 각각 [[jordan-measurable-set|조르당 가측 집합과 부피]], [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], [[null-set-in-rn|ℝⁿ 의 영집합]], [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]], [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]], [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 번호이다.

**1의 증명.** 먼저 $S$가 유계라 하자. 조르당 (1)의 (iii)에 의해 $\overline{S} \subseteq \operatorname{Int} R$인 비퇴화 닫힌 상자 $R$가 있다. [[boundary-closure-and-cluster-points|경계와 폐포]]의 (5)에 의해 $\partial S \subseteq \overline{S}$이고, [[interior-and-closure]]의 (1)에 의해 $\operatorname{Int} R \subseteq R$이므로 $\partial S \subseteq R$이다. 상자 (3)에 의해 $R$는 콤팩트이고 [[heine-borel-in-rn]]의 (3)에 의해 유계이므로, [[compact-metric-closed-and-bounded|거리공간의 유계]]의 (1)의 (i)에 의해 그 부분집합 $\partial S$도 유계이다. 또 [[boundary-closure-and-cluster-points|경계와 폐포]]의 (4)에 의해 $\partial S$는 거리위상의 닫힌집합이고, [[closed-set]]의 (6)에 의해 거리공간 $\mathbb{R}^n$의 닫힌집합이다. 그래서 [[heine-borel-in-rn]]의 (3)에 의해 $\partial S$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, 영과 부피 (2)의 마지막 문장에 의해 $\partial S$가 $\mathbb{R}^n$의 영집합인 것은 정확히 $\partial S$가 부피가 $0$일 때이다. 이것으로 둘째 문장을 보였다.

첫째 문장. $S$가 조르당 가측이면 조르당 (5)에 의해 $S$는 유계이고 $\partial S$는 부피가 $0$이며, 영과 부피 (1)에 의해 $\partial S$는 $\mathbb{R}^n$의 영집합이다. 거꾸로 $S$가 유계이고 $\partial S$가 $\mathbb{R}^n$의 영집합이면, 둘째 문장에 의해 $\partial S$는 부피가 $0$이고, 조르당 (5)에 의해 $S$는 조르당 가측이다.

**2의 증명.** (i): $\mathbf{P}$가 $R$의 분할이고 $\alpha \in \Lambda(\mathbf{P})$라 하자. 상자 분할 (2)에 의해 작은 상자 $R_\alpha$는 비퇴화 닫힌 상자이므로, 영과 부피 (3)의 (ii)에 의해 $R_\alpha \subseteq E$가 아니다. 곧 $y \in R_\alpha$이고 $y \notin E$인 점 $y$가 있다. $R_\alpha \subseteq R$이므로 $y \in R - E$이고 $h(y) \le 0$이다. 다르부 (4)에 의해 $m_\alpha \le h(y) \le 0$이다. 상자 분할 (2)에 의해 $0 < \operatorname{vol}(R_\alpha)$이므로 $m_\alpha \operatorname{vol}(R_\alpha) \le 0$이고, 모든 $\alpha$에서 이러하므로 [[sum-over-a-finite-set]]의 (4)의 (ii)에 의해
$$
L(\mathbf{P}, h) = \sum_{\alpha \in \Lambda(\mathbf{P})} m_\alpha \operatorname{vol}(R_\alpha) \le 0
$$
이다. 곧 $0$은 집합 $\{L(\mathbf{P}, h) : \mathbf{P}\text{는 } R\text{의 분할}\}$의 상계이다. $h$는 리만 적분가능하므로 $\int_R h$는 이 집합의 상한인 하적분과 같고, 상한은 가장 작은 상계이므로([[upper-bound-and-supremum]]) $\int_R h \le 0$이다.

(ii): $R - E$의 모든 점에서 $h(x) \le 0$이므로 (i)에 의해 $\int_R h \le 0$이다. 선형 (3)에 의해 $-h = (-1)h$도 리만 적분가능하고 $\int_R (-h) = -\int_R h$이며, $R - E$의 모든 점에서 $-h(x) = 0 \le 0$이므로 (i)에 의해 $-\int_R h \le 0$이다. 따라서 $\int_R h = 0$이다.

(iii): 선형 (3)에 의해 $f - g$는 리만 적분가능하고 $\int_R (f - g) = \int_R f - \int_R g$이다. $R - E$의 모든 점에서 $(f - g)(x) = f(x) - g(x) \le 0$이므로 (i)에 의해 $\int_R f - \int_R g \le 0$이다. $R - E$의 모든 점에서 $f(x) = g(x)$이면 $f(x) \le g(x)$이고 $g(x) \le f(x)$이므로 방금 보인 것을 두 번 써서 $\int_R f = \int_R g$이다.

(iv): $S$는 조르당 가측이므로 조르당 (1)의 (ii)에 의해 유계이고, 조르당 (1)의 (iii)에 의해 $S \subseteq R$인 비퇴화 닫힌 상자 $R$가 있다. $f$와 $g$를 $0$으로 늘인 함수를 $\tilde f$, $\tilde g$라 하면, 조르당 적분 (1)에 의해 $\tilde f$, $\tilde g$는 $R$에서 리만 적분가능하고 $\int_R \tilde f = \int_S f$, $\int_R \tilde g = \int_S g$이다. $x \in R - E$라 하자. $x \in S$이면 $x \in S - E$이므로 $\tilde f(x) = f(x) \le g(x) = \tilde g(x)$이고, $x \notin S$이면 $\tilde f(x) = 0 = \tilde g(x)$이다. 그래서 (iii)을 $\tilde f|_R$, $\tilde g|_R$에 쓰면 $\int_S f \le \int_S g$이다. 등식의 경우도 같은 대조로 $R - E$의 모든 점에서 $\tilde f(x) = \tilde g(x)$이므로 (iii)에 의해 $\int_S f = \int_S g$이다. 마지막 문장은 $g$를 값이 $0$인 상수함수로 둔 경우이다. 조르당 적분 (4)에 의해 $g$는 $S$ 위에서 리만 적분가능하고 $\int_S g = 0 \cdot \operatorname{vol}(S) = 0$이다.

**3의 증명.** (i): $R$가 $a$와 $b$가 정하는 상자라 하자. $x \in T$라 하고, $f$가 $x$에서 연속이라고 하여 모순을 끌어낸다. $c = f(x)$로 두면 $0 < c$이다. 진동 (2)에 의해 $o(f, x) = 0 < c/2$이므로, 진동 (4)의 (ii)에 의해 양수 $s$가 있어
$$
\begin{aligned}
D = \{&y \in R : \text{모든 } k \text{에서} \\
&|y_k - x_k| \le s\}
\end{aligned}
$$
가 $\sup f(D) - \inf f(D) < c/2$를 만족한다.

$D$가 비퇴화 닫힌 상자임을 보이자. 모든 $k$에서 값이 $x_k - s$인 점과 $x_k + s$인 점이 정하는 닫힌 상자를 $Q$라 하면, [[absolute-value]]의 (7)에 의해 $|y_k - x_k| \le s$는 $x_k - s \le y_k \le x_k + s$와 같으므로 $D = R \cap Q$이다. 상자 (10)의 $p$, $q$는 $p_k = \max\{a_k, x_k - s\}$, $q_k = \min\{b_k, x_k + s\}$이다. 상자 (1)에 의해 $a_k \le x_k \le b_k$이고, $R$가 비퇴화이므로 $a_k < b_k$이다. 그래서 $a_k < b_k$, $a_k \le x_k < x_k + s$, $x_k - s < x_k \le b_k$, $x_k - s < x_k + s$의 네 부등식에 의해 $p_k$와 $q_k$가 어느 값이든 $p_k < q_k$이다. 상자 (10)에 의해 $D$는 $p$와 $q$가 정하는 닫힌 상자이고, 모든 $k$에서 $p_k < q_k$이므로 비퇴화이며, 상자 (2)의 (ii)에 의해 $0 < \operatorname{vol}(D)$이다.

$y \in D$이면 $x \in D$(모든 $k$에서 $|x_k - x_k| = 0 \le s$)이므로 $f(x) - f(y) \le \sup f(D) - \inf f(D) < c/2$이고, $f(y) > c - c/2 = c/2$이다. 이제 $R$ 위의 함수 $u$를 $u(y) = (c/2)\chi_D(y)$로 정하자. $y \in D$이면 [[indicator-function|지시함수]]의 (1)에 의해 $u(y) = c/2 < f(y)$이고, $y \notin D$이면 $u(y) = 0 \le f(y)$이다. 조르당 (4)에 의해 $D$는 조르당 가측이고 그 부피는 상자의 부피 $\operatorname{vol}(D)$이며, $D \subseteq R$이므로 조르당 (1)의 (i)에 의해 $\chi_D$는 $R$에서 리만 적분가능하고 $\int_R \chi_D = \operatorname{vol}(D)$이다. 선형 (3)에 의해 $u$는 리만 적분가능하고 $\int_R u = (c/2)\operatorname{vol}(D)$이며, 선형 (4)에 의해
$$
0 < \frac{c}{2}\operatorname{vol}(D) = \int_R u \le \int_R f = 0
$$
이다. 이것은 모순이다. 그래서 $f$는 $x$에서 불연속이고 $x \in D_f$이다. 따라서 $T \subseteq D_f$이다. $f$는 리만 적분가능하므로 판정 (1)에 의해 $D_f$는 $\mathbb{R}^n$의 영집합이고, 영집합 (2)에 의해 그 부분집합 $T$도 영집합이다.

(ii): 선형 (4)에 의해 $0 \le \int_R f$이다. $\int_R f = 0$이라면 (i)에 의해 $T$가 영집합이 되어 가정에 어긋나므로 $0 < \int_R f$이다. $R$의 모든 점에서 $0 < f(x)$이면 $T = R$이고, $R$는 비퇴화 닫힌 상자이므로 영과 부피 (3)에 의해 영집합이 아니다. 그래서 방금 보인 것에 의해 $0 < \int_R f$이다.
:::

## 예시와 반례

:::example[한 점에서만 1 인 함수]
$R$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $c \in R$라 하자. $f(c) = 1$이고 $R$의 다른 모든 점에서 $f(x) = 0$인 함수 $f : R \to \mathbb{R}$를 봅시다. $f$는 유계이고 $R - \{c\}$의 모든 점에서 연속입니다(그런 점 $x$에서 $\delta = \lVert x - c \rVert$로 잡으면 $B_R(x, \delta)$ 위에서 $f$가 $0$입니다). $\{c\}$는 부피가 $0$이므로([[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)) [[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수]]의 (1)에 의해 $f$는 리만 적분가능합니다. $\{c\}$는 $\mathbb{R}^n$의 영집합이고([[null-set-in-rn|ℝⁿ 의 영집합]]의 (3)의 (ii)) $R - \{c\}$에서 $f = 0$이므로, (2)의 (ii)에 의해 $\int_R f = 0$입니다.

$f$는 $0$ 이상이고 적분이 $0$이지만 영함수가 아닙니다. (3)의 (i)이 말하는 것은 $T = \{c\}$가 영집합이라는 것까지이고, 실제로 $T = \{c\} = D_f$입니다. 거꾸로 $0$ 이상인 $f$가 $R$의 모든 점에서 연속이고 적분이 $0$이면 $D_f = \emptyset$이므로 (3)의 (i)에 의해 $T = \emptyset$, 곧 $f$는 영함수입니다.
:::

:::counterexample[반씩 1 과 −1 인 함수]
$R$가 모든 자리의 값이 $0$인 점과 $1$인 점이 정하는 $\mathbb{R}^n$의 닫힌 상자이고, $K_1 = \{x \in R : x_1 \le 1/2\}$, $K_2 = \{x \in R : 1/2 \le x_1\}$이라 합시다. 둘은 첫째 성분의 범위만 $[0, 1/2]$, $[1/2, 1]$로 바꾼 비퇴화 닫힌 상자이고 부피가 둘 다 $1/2$입니다. $f = \chi_{K_1}|_R - \chi_{K_2}|_R$로 두면 $f$의 값은 $x_1 < 1/2$에서 $1$, $x_1 = 1/2$에서 $0$, $x_1 > 1/2$에서 $-1$입니다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)와 (1)의 (i)에 의해 두 지시함수는 $R$에서 리만 적분가능하고, [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $f$도 리만 적분가능하며 $\int_R f = 1/2 - 1/2 = 0$입니다.

그런데 $\{x \in R : 0 < f(x)\} = \{x \in R : x_1 < 1/2\}$는 첫째 성분의 범위가 $[0, 1/4]$인 비퇴화 닫힌 상자를 품으므로 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (3)의 (ii)에 의해 영집합이 아닙니다. 그러므로 (3)의 "모든 점에서 $0 \le f(x)$" 가정은 빠질 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 "유계" 조건을 빼면 어떻게 되는가?]
"$\partial S$가 영집합이면 조르당 가측"이 거짓이 됩니다. $S = \mathbb{R}^n$이면 [[boundary|경계]]의 (3)에 의해 $\partial S = \emptyset$이고 이것은 영집합이지만, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (1)의 (ii)에 의해 조르당 가측인 집합은 유계이므로 $\mathbb{R}^n$은 조르당 가측이 아닙니다($\mathbb{R}^n$은 $\mathbb{R}^n$에서 닫힌집합이고 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트가 아니므로, 같은 (3)에 의해 유계가 아닙니다).
:::

:::check[(2)의 (iii)에서 $g$가 리만 적분가능하다는 가정을 "$g$가 유계"로 바꿔도 되는가?]
안 됩니다. $R$가 $(0, 0)$과 $(1, 1)$이 정하는 상자이고 $f$가 영함수, $g$가 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 반례 '첫째 성분이 유리수인 점에서만 1 인 함수'라 합시다. $g$는 유계이고, $g$가 $0$이 아닌 점의 집합 $E = \{y \in R : y_1 \text{은 유리수}\}$는 영집합이며 $R - E$에서 $f = g$입니다. 그러나 그 반례에서 본 것처럼 $g$는 리만 적분가능하지 않으므로 $\int_R g$가 없습니다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (i)처럼 $E$가 부피가 $0$이면 $g$의 적분가능성이 따라 나오지만, 영집합으로 넓히면 따라 나오지 않습니다.
:::
