---
title: 조르당 가측 집합 위의 적분
title_en: Integral over a Jordan Measurable Set
aliases: [조르당 가측 집합 위의 리만 적분, 집합 위의 적분, 0 으로 늘인 함수, integral over a Jordan measurable set, Riemann integral over a set]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 조르당 가측 집합 S 위의 함수 f 를 S 밖에서 0 으로 늘이고, 그 함수가 S 를 품는 비퇴화 닫힌 상자 위에서 리만 적분가능하면 f 가 S 위에서 리만 적분가능하다고 하며 그 적분을 ∫_S f 로 정한다. 상자를 고르는 방법에 따르지 않고, S 가 비퇴화 상자이면 상자 위의 적분과 같으며, 상수함수의 적분은 상수와 부피의 곱이다. 부피가 0 인 집합 밖에서 연속인 유계함수는 적분가능하고, 적분가능한 함수는 조르당 가측인 부분집합 위에서도 적분가능하다."
requires: [set, subset, set-operations, function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, indicator-function, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, neighborhood, interior-and-closure, boundary, boundary-closure-and-cluster-points, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, closed-box-in-rn, darboux-sums-on-a-box, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, absolute-value-and-product-on-a-box, integral-over-subboxes, set-of-content-zero, continuous-except-on-content-zero-is-integrable, jordan-measurable-set, jordan-measurable-set-operations]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.5.2 소절, Definition 10.5.4 (p.124–125), 정의 뒤의 두 문단과 Proposition 10.5.5 (p.125); 10.1.6 소절, Exercise 10.1.8 (p.101)"
    checked: original
    note: "Lebl 의 Definition 10.5.4 는 유계인 조르당 가측 집합 S 위의 유계함수 f 에 대하여, S 밖에서 0 으로 늘인 함수 f̃ 가 S 를 품는 닫힌 직사각형 위에서 리만 적분가능하면 f 가 S 위에서 리만 적분가능하다고 하고 ∫_S f = ∫_R f̃ 로 정한다. 이 항목은 이 정의를 따르되 늘인 함수에 기호를 붙이지 않고, 유계를 가정에 넣는 대신 (1)에서 결론으로 얻는다. 정의 뒤의 문단은 상자에 따르지 않음을 Proposition 10.1.13 과 Exercise 10.1.7 로 보이고, 더 큰 집합 위의 함수는 제한으로 적분하며 'f|_S 는 곱 fχ_S 로 쓸 수 있고 적분가능한 함수의 곱은 적분가능하므로 저절로 적분가능하다'고 적고 ∫_S f = ∫_R fχ_S 를 든다. 이 항목의 (6)이 그것이고, 곱의 적분가능성은 '상자 위의 절댓값과 곱'의 (2)로 한다. Proposition 10.5.5 는 유계인 조르당 가측 집합 위의 유계 연속함수가 적분가능하다고 진술하고, 증명은 f̃ 가 ∂S 밖에서 연속이라는 것을 보이고 ∂S 가 measure zero 라는 것으로 끝맺는다(리만–르베그 판정 Theorem 10.4.3 을 쓰는 것으로 읽힌다). 이 항목의 (5)는 부피가 0 인 집합 E 밖에서 연속인 경우로 넓힌 것이고 리만–르베그 판정 대신 '부피가 0 인 집합 밖에서 연속인 함수의 적분가능성'의 (1)을 쓴다. Exercise 10.1.8(p.101)은 합집합이 직사각형이고 교집합이 한 변의 길이가 0 인 직사각형인 두 직사각형 위에서 적분이 더해진다는 것을 묻고, 예시 '맞댄 두 정사각형 위의 상수함수'는 같은 배치에서 적분을 더하는 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 'Integrals over More General Subsets of ℝⁿ', Definition 7.1.17, Theorem 7.1.19, trench_real_analysis.tex:32306–32363; 'Properties of Multiple Integrals', Lemma 7.1.29, trench_real_analysis.tex:32591–32635; 7.1절 연습문제 18(a), 19, 27, trench_real_analysis.tex:32902–32907, 32917–32920, 32950–32967; 7.3 Change of Variables in Multiple Integrals, Corollary 7.3.2, trench_real_analysis.tex:34504–34507"
    checked: original
    note: "Trench 의 Definition 7.1.17 은 유계 집합 S 위의 유계함수 f 를 S 밖에서 0 으로 늘인 f_S 가 S 를 품는 직사각형 위에서 적분가능하면 ∫_S f 를 정하고, S 가 Jordan measurable 일 것을 요구하지 않는다. 이 항목은 Lebl 의 정의를 따라 S 가 조르당 가측일 것을 요구하므로, Trench 의 뜻으로는 적분가능하지만 이 항목의 뜻으로는 적분가능하지 않은 경우(S 가 조르당 가측이 아니고 f 가 영함수인 경우)가 있다. 상자에 따르지 않음은 Trench 에서 연습문제 27 로 남겨져 있다. Theorem 7.1.19 는 유계 집합 S 위의 유계함수가 zero content 인 E ⊆ S 밖에서 연속이고 ∂S 가 zero content 이면 적분가능하다고 진술한다. 이 항목의 (5)가 그것이고, E ⊆ S 는 가정하지 않는다. Corollary 7.3.2 는 그 E = ∅ 인 경우이다. 연습문제 19 는 S 위에서 적분가능한 f 가 ∂S_0 이 zero content 인 부분집합 S_0 위에서 적분가능하다는 것을 묻는다. 이 항목의 (6)이 그것이다. Lemma 7.1.29 는 S ⊆ T 일 때 f_S 가 T 위에서 적분가능하고 적분이 같다는 것이다. Example 7.1.11(trench_real_analysis.tex:32695–32730)은 선분에서 만나는 두 영역 위의 적분을 더한다. 예시 '맞댄 두 정사각형 위의 상수함수'도 선분에서 만나는 두 집합의 합집합 위의 적분이다. 연습문제 18 의 (a)는 zero content 인 집합 밖에서 0 인 유계함수 h 에 대하여 모든 유계집합 S 에서 ∫_S h = 0 임을 보이라고 하고, 이 항목의 (3)은 S 자신이 부피가 0 인 경우의 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Trench Def 7.1.17 메모 원문 대조, 조르당 가측이 아닌 집합 위 영함수 경계 경우, 부분집합 위의 적분 (8) 추가). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이고, 함수와 제한 $h|_A$는 [[function|함수]]와 [[adding-or-removing-an-element]]의 것이다. $n$은 자연수이고, 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 상자 위의 리만 적분가능과 $\int_R h$, 적분 변수를 밝힌 표기 $\int_R h(x)\,dx$, "$h$가 $R$에서 리만 적분가능하다"(정의역이 $R$보다 큰 $h$의 제한 $h|_R$가 리만 적분가능하다는 뜻)는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측, 부피 $\operatorname{vol}(S)$, 지시함수 $\chi_S : \mathbb{R}^n \to \mathbb{R}$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, "$x$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $S$, $T$는 $\mathbb{R}^n$의 부분집합이다.

**유계.** 함수 $f : S \to \mathbb{R}$가 **유계**(bounded)인 것은 정확히 $S$의 모든 점 $x$에서 $|f(x)| \le \beta$인 실수 $\beta$가 있을 때이다. $S$가 비퇴화 닫힌 상자이면 이것은 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (1)의 (iv)에 의해 그 항목의 유계와 같은 말이다.

**$0$으로 늘인 함수.** 함수 $f : S \to \mathbb{R}$에 대하여, $x \in S$이면 값이 $f(x)$이고 $x \notin S$이면 값이 $0$인 함수 $\mathbb{R}^n \to \mathbb{R}$를 **$f$를 $0$으로 늘인 함수**라 한다.

**조르당 가측 집합 위의 적분.** 함수 $f : S \to \mathbb{R}$가 **$S$ 위에서 리만 적분가능**(Riemann integrable on $S$)인 것은 정확히 $S$가 조르당 가측이고, $S \subseteq R$이며 $f$를 $0$으로 늘인 함수가 $R$에서 리만 적분가능한 비퇴화 닫힌 상자 $R$가 있을 때이다. 이때 $f$를 $0$으로 늘인 함수의 $R$ 위의 적분을 $\int_S f$로 쓰고 **$f$의 $S$ 위의 적분**이라 한다. 이 값은 (1)에 의해 $R$를 고르는 방법에 따르지 않는다. 적분 변수를 밝혀 $\int_S f(x)\,dx$로도 쓴다. $S \subseteq D$이고 $h : D \to \mathbb{R}$일 때 "$h$가 $S$ 위에서 리만 적분가능하다"는 제한 $h|_S$가 $S$ 위에서 리만 적분가능하다는 뜻이고, 그때 $\int_S h = \int_S h|_S$로 쓴다.

다음이 성립한다. (1)–(6)에서 $f : S \to \mathbb{R}$이다.

1. (상자를 고르는 방법에 따르지 않음) $f$가 $S$ 위에서 리만 적분가능하면, $S \subseteq R'$인 모든 비퇴화 닫힌 상자 $R'$에서 $f$를 $0$으로 늘인 함수는 $R'$에서 리만 적분가능하고 그 적분은 $\int_S f$이다. 또 $f$는 유계이다.
2. (상자 위의 적분과 같음) $S$가 비퇴화 닫힌 상자이면, $f$가 위의 뜻으로 $S$ 위에서 리만 적분가능한 것은 정확히 $f$가 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 뜻으로 리만 적분가능할 때이고, 그때 두 적분은 같다.
3. (부피가 $0$인 집합 위) $S$가 부피가 $0$이고 $f$가 유계이면, $f$는 $S$ 위에서 리만 적분가능하고 $\int_S f = 0$이다.
4. (상수함수) $S$가 조르당 가측이고 $f$가 값이 $c$인 상수함수이면, $f$는 $S$ 위에서 리만 적분가능하고 $\int_S f = c \operatorname{vol}(S)$이다.
5. (부피가 $0$인 집합 밖에서 연속) $S$가 조르당 가측이고 $E \subseteq \mathbb{R}^n$이 부피가 $0$이며, $f$가 유계이고 $S - E$의 모든 점 $x$에서 연속이면, $f$는 $S$ 위에서 리만 적분가능하다. 특히 $S$가 조르당 가측이고 $f$가 유계이며 연속이면 $f$는 $S$ 위에서 리만 적분가능하다.
6. (조르당 가측인 부분집합 위로) $f$가 $S$ 위에서 리만 적분가능하고 $T \subseteq S$가 조르당 가측이라 하자. 그러면 $f$는 $T$ 위에서 리만 적분가능하다. 또 $S \subseteq R$인 비퇴화 닫힌 상자 $R$에서, $f|_T$를 $0$으로 늘인 함수는 모든 점 $x$에서 값이 ($f$를 $0$으로 늘인 함수의 $x$에서의 값)$\cdot\chi_T(x)$인 함수이고, $\int_T f$는 이 함수의 $R$ 위의 적분이다. 특히 $R$가 비퇴화 닫힌 상자이고 $g : R \to \mathbb{R}$가 리만 적분가능하며 $T \subseteq R$가 조르당 가측이면, $g$는 $T$ 위에서 리만 적분가능하고 $\int_T g$는 $x$에서의 값이 $g(x)\chi_T(x)$인 함수 $R \to \mathbb{R}$의 적분이다.
:::

:::english
Sets, subsets, differences, functions and restrictions $h|_A$ are as in the corresponding entries. $n$ is a natural number; closed boxes, nondegeneracy and the volume $\operatorname{vol}$ are as in the entry on closed boxes. Riemann integrability on a box and $\int_R h$, the notation $\int_R h(x)\,dx$ naming the variable of integration, and "$h$ is Riemann integrable on $R$" (meaning that the restriction $h|_R$ of a function $h$ defined on a larger set is Riemann integrable) are as in the entry on the Riemann integral on a box. Sets of content zero are as in that entry, and Jordan measurability, the volume $\operatorname{vol}(S)$ and the indicator function $\chi_S : \mathbb{R}^n \to \mathbb{R}$ are as in the entry on Jordan measurable sets. $\mathbb{R}^n$ carries the euclidean metric, its subsets the subspace metric, $\mathbb{R}$ the standard metric, and "continuous at $x$" is as for maps between topological spaces. Below, $S$ and $T$ are subsets of $\mathbb{R}^n$.

**Boundedness.** A function $f : S \to \mathbb{R}$ is **bounded** exactly when there is a real number $\beta$ with $|f(x)| \le \beta$ for every point $x$ of $S$. If $S$ is a nondegenerate closed box, this agrees with boundedness in the entry on Darboux sums on a box.

**Extension by zero.** For a function $f : S \to \mathbb{R}$, the function $\mathbb{R}^n \to \mathbb{R}$ whose value is $f(x)$ for $x \in S$ and $0$ for $x \notin S$ is called the **extension of $f$ by zero**.

**Integral over a Jordan measurable set.** A function $f : S \to \mathbb{R}$ is **Riemann integrable on $S$** exactly when $S$ is Jordan measurable and there is a nondegenerate closed box $R$ with $S \subseteq R$ such that the extension of $f$ by zero is Riemann integrable on $R$. In that case the integral over $R$ of the extension of $f$ by zero is written $\int_S f$ and called the **integral of $f$ over $S$**. By (1) this value does not depend on the choice of $R$. Naming the variable we also write $\int_S f(x)\,dx$. If $S \subseteq D$ and $h : D \to \mathbb{R}$, "$h$ is Riemann integrable on $S$" means that the restriction $h|_S$ is Riemann integrable on $S$, and then we write $\int_S h = \int_S h|_S$.

The following hold. In (1)–(6), $f : S \to \mathbb{R}$.

1. (Independence of the box) If $f$ is Riemann integrable on $S$, then for every nondegenerate closed box $R'$ with $S \subseteq R'$, the extension of $f$ by zero is Riemann integrable on $R'$ with integral $\int_S f$. Moreover $f$ is bounded.
2. (Agreement with the integral on a box) If $S$ is a nondegenerate closed box, then $f$ is Riemann integrable on $S$ in the sense above exactly when $f$ is Riemann integrable in the sense of the entry on the Riemann integral on a box, and then the two integrals agree.
3. (On a set of content zero) If $S$ has content zero and $f$ is bounded, then $f$ is Riemann integrable on $S$ and $\int_S f = 0$.
4. (Constant functions) If $S$ is Jordan measurable and $f$ is the constant function with value $c$, then $f$ is Riemann integrable on $S$ and $\int_S f = c \operatorname{vol}(S)$.
5. (Continuous off a set of content zero) If $S$ is Jordan measurable, $E \subseteq \mathbb{R}^n$ has content zero, and $f$ is bounded and continuous at every point $x$ of $S - E$, then $f$ is Riemann integrable on $S$. In particular, if $S$ is Jordan measurable and $f$ is bounded and continuous, then $f$ is Riemann integrable on $S$.
6. (On Jordan measurable subsets) Let $f$ be Riemann integrable on $S$ and let $T \subseteq S$ be Jordan measurable. Then $f$ is Riemann integrable on $T$. Moreover, for a nondegenerate closed box $R$ with $S \subseteq R$, the extension of $f|_T$ by zero is the function whose value at each point $x$ is (the value at $x$ of the extension of $f$ by zero)$\cdot\chi_T(x)$, and $\int_T f$ is the integral of this function over $R$. In particular, if $R$ is a nondegenerate closed box, $g : R \to \mathbb{R}$ is Riemann integrable and $T \subseteq R$ is Jordan measurable, then $g$ is Riemann integrable on $T$ and $\int_T g$ is the integral of the function $R \to \mathbb{R}$ with value $g(x)\chi_T(x)$ at $x$.
:::

## 직관

상자가 아닌 집합 $S$ 위에서 적분하려면, $S$를 큰 상자 안에 넣고 $S$ 밖에서는 함수의 값을 $0$으로 두면 됩니다. 그러면 상자 위의 적분을 그대로 쓸 수 있고, $S$ 밖은 적분에 아무것도 보태지 않습니다. 함수가 $1$이면 이 적분이 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 부피입니다.

$0$으로 늘인 함수는 $S$의 경계에서 값이 뛸 수 있습니다. 예를 들어 $S$ 위에서 값이 $1$인 함수를 늘이면 $S$의 가장자리에서 $1$에서 $0$으로 떨어집니다. 그래서 값이 $1$인 함수를 늘인 것이 적분가능하려면 경계가 얇아야 하고([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)), 이 정의는 처음부터 $S$가 조르당 가측일 것을 요구합니다. 그러면 $S$ 위의 유계 연속함수를 늘인 함수는 경계(부피 $0$) 밖에서 연속이어서 적분가능합니다((5)).

## 증명

:::idea
(1)은 [[integral-over-subboxes|작은 상자 위의 적분]]의 (6)을 $0$으로 늘인 함수에 쓴 것입니다. (3)–(5)는 $0$으로 늘인 함수가 어디서 연속인지, 어디서 $0$인지를 보고 4단원의 판정을 씁니다. (5)에서 경계 밖의 점은 $S$의 내부에 있거나 $S$의 폐포 밖에 있다는 것이 열쇠입니다. (6)은 늘인 함수와 지시함수의 곱입니다.
:::

:::hint
(5)에서 $x$가 $S$의 내부에 있으면 $x$의 근처에서 $0$으로 늘인 함수는 $f$와 같고, $x$가 $S$의 폐포 밖에 있으면 $x$의 근처에서 $0$입니다.
:::

:::proof
"조르당 ($n$)", "연산 ($n$)", "부피 0 ($n$)", "부피 0 밖 ($n$)", "적분 ($n$)", "단조 ($n$)", "곱 ($n$)", "지시 ($n$)"은 각각 [[jordan-measurable-set]], [[jordan-measurable-set-operations]], [[set-of-content-zero]], [[continuous-except-on-content-zero-is-integrable]], [[riemann-integral-on-a-box]], [[linearity-and-monotonicity-on-a-box]], [[absolute-value-and-product-on-a-box]], [[indicator-function]]의 번호이다. "내부·폐포 ($n$)", "경계·폐포 ($n$)", "근방 ($n$)"은 [[interior-and-closure]], [[boundary-closure-and-cluster-points|경계와 폐포]], [[neighborhood]]의 번호이다. 이 증명에서 $f$를 $0$으로 늘인 함수를 $F$로 쓴다.

**1의 증명.** 정의에 의해 $S \subseteq R$이고 $F$가 $R$에서 리만 적분가능한 비퇴화 닫힌 상자 $R$가 있다. $R'$이 $S \subseteq R'$인 비퇴화 닫힌 상자이면, [[integral-over-subboxes]]의 (6)을 $R_1 = R$, $R_2 = R'$, $D = \mathbb{R}^n$, $h = F$에 쓴다. 그 $R_3$의 점 가운데 $R \cap R'$에 들지 않는 점은 $S$에 들지 않으므로 $F$의 값이 $0$이다. 그래서 $F$는 $R'$에서 리만 적분가능하고 $\int_{R'} F = \int_R F$이다.

$F|_R$는 리만 적분가능하므로 유계이고([[riemann-integral-on-a-box]]의 정의), [[darboux-sums-on-a-box]]의 (1)의 (iv)에 의해 $R$의 모든 점 $p$에서 $|F(p)| \le \beta$인 실수 $\beta$가 있다. $S \subseteq R$이고 $S$ 위에서 $F = f$이므로 $f$는 유계이다.

**2의 증명.** 조르당 (4)에 의해 $S$는 조르당 가측이다. $F|_S = f$이므로, $f$가 상자 위의 뜻으로 리만 적분가능하면 $R = S$로 잡아 $f$는 위의 뜻으로도 리만 적분가능하고 두 적분이 같다. 거꾸로 $f$가 위의 뜻으로 리만 적분가능하면 (1)을 $R' = S$에 써서 $F|_S = f$가 리만 적분가능하고 $\int_S F|_S = \int_S f$(위의 뜻)이다.

**3의 증명.** 조르당 (3)에 의해 $S$는 조르당 가측이고, 부피 0 (3)의 (i)에 의해 $S$는 어떤 비퇴화 닫힌 상자 $R$에 포함된다. $S$의 모든 점에서 $|f(x)| \le \beta$라 하면, $R$의 모든 점에서 $|F(p)| \le |\beta|$이다(점이 $S$에 들면 $|f(p)| \le \beta \le |\beta|$이고, 아니면 $|F(p)| = 0 \le |\beta|$, [[absolute-value]]의 (2), (6)). $R - S$의 점에서 $F$의 값은 $0$이므로 부피 0 밖 (2)를 $E = S$, $h = F|_R$에 쓰면 $F|_R$는 리만 적분가능하고 적분이 $0$이다.

**4의 증명.** 모든 점에서 $F(x) = c\,\chi_S(x)$이다(지시 (1)). 조르당 가측의 정의의 상자 $R$에서 $\chi_S|_R$는 리만 적분가능하고 적분이 $\operatorname{vol}(S)$이므로, 단조 (3)에 의해 $F|_R = c\,\chi_S|_R$도 리만 적분가능하고 적분이 $c \operatorname{vol}(S)$이다.

**5의 증명.** 조르당 가측의 정의의 상자 $R$를 잡자. 조르당 (5)에 의해 $\partial S$는 부피가 $0$이고, 부피 0 (2)의 (i)에 의해 $E \cup \partial S$도 부피가 $0$이다. $f$가 유계이므로 3의 증명처럼 $F|_R$도 유계이다. 그래서 부피 0 밖 (1)에 의해, $R - (E \cup \partial S)$의 모든 점에서 $F|_R$가 연속임을 보이면 된다.

$x \in R - (E \cup \partial S)$라 하고 $\varepsilon > 0$이라 하자. 경계·폐포 (5)에 의해 $\overline{S} = \operatorname{Int} S \cup \partial S$이므로, $x \in \operatorname{Int} S$이거나 $x \notin \overline{S}$이다.
- $x \notin \overline{S}$이면: 내부·폐포 (1)에 의해 $\mathbb{R}^n - \overline{S}$는 열린집합이고 $x$의 근방이므로, 근방 (4)의 (b)에 의해 $B(x, \delta) \subseteq \mathbb{R}^n - \overline{S}$인 $\delta > 0$이 있다. $S \subseteq \overline{S}$이므로 $B(x, \delta)$의 점은 $S$에 들지 않고 그 점에서 $F$의 값은 $0$이다. 그래서 $d(x, y) < \delta$인 $y \in R$에서 $|F(y) - F(x)| = 0 < \varepsilon$이다.
- $x \in \operatorname{Int} S$이면: $\operatorname{Int} S \subseteq S$이고 $x \notin E$이므로 $x \in S - E$이고, 가정에 의해 $f$는 $x$에서 연속이다. [[continuity-in-metric-spaces]]의 (1)에 의해 $d(x, y) < \delta_1$인 모든 $y \in S$에서 $|f(y) - f(x)| < \varepsilon$인 $\delta_1 > 0$이 있다. 내부·폐포 (1)에 의해 $\operatorname{Int} S$는 $x$의 근방이므로 근방 (4)의 (b)에 의해 $B(x, \delta_2) \subseteq \operatorname{Int} S \subseteq S$인 $\delta_2 > 0$이 있다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 $\delta > 0$이고, $d(x, y) < \delta$인 $y \in R$는 $S$에 들어 $F(y) = f(y)$이므로 $|F(y) - F(x)| = |f(y) - f(x)| < \varepsilon$이다.

어느 경우에나 [[continuity-in-metric-spaces]]의 (1)에 의해 $F|_R$는 $x$에서 연속이다. 따라서 $F|_R$는 리만 적분가능하고, $S$는 조르당 가측이므로 $f$는 $S$ 위에서 리만 적분가능하다. 마지막 문장은 $E = \emptyset$인 경우이다(부피 0 (1)의 (ii)).

**6의 증명.** $f|_T$를 $0$으로 늘인 함수를 $G$라 하자. $x \in T$이면 $x \in S$이므로 $G(x) = f(x) = F(x) \cdot 1 = F(x)\chi_T(x)$이고, $x \notin T$이면 $G(x) = 0 = F(x)\chi_T(x)$이다(지시 (1)). $S \subseteq R$이므로 (1)에 의해 $F|_R$는 리만 적분가능하고, $T \subseteq R$이고 $T$가 조르당 가측이므로 조르당 (1)의 (i)에 의해 $\chi_T|_R$도 리만 적분가능하다. 둘은 유계이므로([[riemann-integral-on-a-box]]의 정의와 [[darboux-sums-on-a-box]]의 (1)의 (iv)) 곱 (2)에 의해 곱 $G|_R$는 리만 적분가능하다. $T$는 조르당 가측이고 $T \subseteq R$이므로, 정의에 의해 $f|_T$는 $T$ 위에서 리만 적분가능하고 $\int_T f = \int_R G$이다.

마지막 문장: $R$는 조르당 (4)에 의해 조르당 가측이고, (2)에 의해 $g$는 위의 뜻으로 $R$ 위에서 리만 적분가능하며 $g$를 $0$으로 늘인 함수의 $R$로의 제한은 $g$이다. 방금 보인 것을 $S = R$에 쓰면 된다.
:::

## 예시와 반례

:::example[열린 정사각형 위의 첫째 좌표]
$(0, 0)$과 $(1, 1)$이 정하는 상자 $B$의 내부 $S = \operatorname{Int} B$는 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측입니다. $S$ 위에서 $f(x) = x_1$로 두면, $S$의 모든 점에서 $0 < x_1 < 1$이므로 $|f(x)| \le 1$이고 $f$는 유계입니다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|f(y) - f(x)| = |y_1 - x_1| \le d(x, y)$이므로, [[continuity-in-metric-spaces]]의 (1)에서 $\delta = \varepsilon$으로 잡으면 $f$는 모든 점에서 연속입니다. (5)에 의해 $f$는 $S$ 위에서 리만 적분가능합니다. $0$으로 늘인 함수는 $B$의 네 변 위에서 $0$이므로 $B$ 위의 함수 $x_1$과 네 변 가운데 $x_1 \ne 0$인 점에서만 다릅니다.
:::

:::example[맞댄 두 정사각형 위의 상수함수]
$(0, 0)$과 $(1, 1)$이 정하는 상자와 $(1, 0)$과 $(2, 1)$이 정하는 상자의 합집합 $S$는 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이고 같은 항목의 (4)에 의해 부피가 $2$입니다. $S$ 위에서 값이 $3$인 상수함수의 적분은 (4)에 의해 $3 \cdot 2 = 6$입니다.
:::

:::counterexample[열린 정사각형 위의 1/x₁]
(5)에서 "$f$가 유계"를 뺄 수 없습니다. 위의 $S = \operatorname{Int} B$ 위에서 $f(x) = 1/x_1$로 두면 $f$는 연속입니다. 그러나 실수 $\beta$가 주어지면 $\beta' = \max\{\beta, 1\}$로 두고, $x_1 = \tfrac{1}{2\beta'}$, $x_2 = \tfrac{1}{2}$인 점 $x$는 $S$에 들며 $f(x) = 2\beta' > \beta$이므로 $f$는 유계가 아닙니다. (1)에 의해 $S$ 위에서 리만 적분가능한 함수는 유계이므로, $f$는 $S$ 위에서 리만 적분가능하지 않습니다.
:::

## 확인 질문

:::check[$S = \emptyset$일 때 $S$에서 $\mathbb{R}$로 가는 함수는 $S$ 위에서 리만 적분가능한가? 적분은 얼마인가?]
그렇고 적분은 $0$입니다. $\emptyset$에서 가는 함수는 하나뿐이고, 모든 실수 $\beta$가 "$S$의 모든 점에서 $|f(x)| \le \beta$"를 만족하므로 유계입니다. $\emptyset$은 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (ii)에 의해 부피가 $0$이므로 (3)에 의해 적분가능하고 적분이 $0$입니다.
:::

:::check[$f$가 $S$ 위에서 리만 적분가능하면 $S$는 유계인가?]
그렇습니다. 정의에 의해 $S$는 조르당 가측이고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (1)의 (ii)에 의해 유계입니다.
:::
