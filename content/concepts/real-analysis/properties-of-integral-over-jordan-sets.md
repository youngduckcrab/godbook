---
title: 조르당 가측 집합 위의 적분의 성질
title_en: Properties of the Integral over Jordan Measurable Sets
aliases: [조르당 가측 집합 위의 적분의 선형성, 조르당 가측 집합 위의 적분의 가법성, 적분의 가법성, 덮개 어림, additivity of the integral over Jordan measurable sets]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 조르당 가측 집합 위의 리만 적분은 선형이고 단조이며, 절댓값과 곱도 적분가능하다. 교집합이 부피 0 인 조르당 가측 집합들 위에서 적분가능한 함수는 그 합집합 위에서 적분가능하고 적분이 더해지며, 부피가 0 인 집합 위에서 값을 바꾸거나 그 집합을 빼도 적분은 그대로이다. 조르당 가측 집합들로 덮고 조각마다 함수의 상계 c_j ≥ 0 을 알면 적분은 Σ c_j vol(T_j) 이하이고, 0 이상인 함수의 조르당 가측인 부분집합 위의 적분은 전체 위의 적분 이하이다."
requires: [set, subset, set-operations, function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, mathematical-induction, finite-sum-of-reals, sum-over-a-finite-set, indicator-function, closed-box-in-rn, darboux-sums-on-a-box, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, absolute-value-and-product-on-a-box, set-of-content-zero, continuous-except-on-content-zero-is-integrable, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.6 소절, Exercise 10.1.5, Exercise 10.1.8 (p.101); 10.5.2 소절, 'almost every' 의 정의, Proposition 10.5.6, Proposition 10.5.7 (p.125); 10.5.4 소절, Exercise 10.5.8, Exercise 10.5.9 (p.127)"
    checked: original
    note: "Lebl 의 Proposition 10.5.6 은 유계인 조르당 가측 집합 S 위에서 적분가능한 f, g 에 대하여 (i) f 가 거의 어디서나 0 이면 ∫_S f = 0, (ii) f = g 가 거의 어디서나이면 적분이 같다, (iii) 합, (iv) 상수배, (v) 거의 모든 x 에서 f ≤ g 이면 ∫_S f ≤ ∫_S g 를 진술하고, 증명은 Exercise 10.5.8 로 남긴다. '거의 어디서나'는 measure zero 인 집합 밖이라는 뜻이다. 이 항목의 (1), (2)는 (iii)–(v)를 모든 점의 부등식으로 진술한 것이고, (6)은 (i), (ii)의 measure zero 를 부피가 0 인 집합으로 바꾸고 g 의 적분가능성을 가정하는 대신 결론으로 얻은 것이다. Proposition 10.5.7 은 서로소인 유계 조르당 가측 집합 A, B 에서 f|_A, f|_B 가 적분가능하면 f 가 A ∪ B 위에서 적분가능하고 적분이 더해진다고 진술하고, 증명은 Exercise 10.5.9 로 남긴다. 이 항목의 (4)는 서로소 대신 교집합이 부피 0 인 경우로 넓힌 것이고, 교집합 위의 적분을 더한 등식도 진술한다. 확인 질문 '$S$ 위에서 $0 \\le f$이고 $\\int_S f = 0$이면 $S$의 모든 점에서 $f(x) = 0$인가?'의 답에 쓴 함수(원점에서만 1 인 함수)는 Exercise 10.1.5(원점에서만 1 이고 나머지에서 0 인 함수의 적분)와 같은 대상이다. Exercise 10.1.8(p.101)은 합집합이 직사각형이고 교집합이 한 변의 길이가 0 인 직사각형인 두 직사각형 위에서 적분이 더해진다는 것을 묻고, 예시 '맞댄 두 정사각형 위의 계단 모양 함수'는 같은 배치에서 (4)로 적분을 더하는 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 'Properties of Multiple Integrals', Theorem 7.1.23–7.1.27, trench_real_analysis.tex:32530–32575; Theorem 7.1.30, Corollary 7.1.31, Example 7.1.11, trench_real_analysis.tex:32637–32730; 7.1절 연습문제 18, 20–24, 31, trench_real_analysis.tex:32902–32940, 33019–33028"
    checked: original
    note: "Trench 의 Theorem 7.1.23–7.1.27 은 집합 S 위의 적분의 합, 상수배, 크기 비교, 절댓값, 곱을 진술하고 증명은 연습문제 20–24 로 남긴다. 이 항목의 (1)–(3)이 그것이다. Trench 의 S 는 조르당 가측이 아니어도 되지만(Definition 7.1.17), 이 항목에서는 S 가 조르당 가측이다. Theorem 7.1.30 은 서로소인 두 집합 위의 가법성을 Lemma 7.1.29 로 증명하고, Corollary 7.1.31 은 교집합이 zero content 인 두 집합 위의 가법성을 진술하며 증명은 연습문제 31 의 (b)로 남긴다. 이 항목의 (4)가 그것이다. Example 7.1.11 은 선분 {(0, y) : 0 ≤ y ≤ 1} 에서 만나는 두 영역에 Corollary 7.1.31 을 쓴다. 예시 '맞댄 두 정사각형 위의 계단 모양 함수'도 선분에서 만나는 두 집합에 (4)를 쓰는 같은 발상이다. 연습문제 18 의 (b)는 적분가능한 f 와 zero content 인 집합 밖에서 같은 유계함수 g 가 적분가능하고 적분이 같다는 것을, 연습문제 31 의 (a)는 S 에서 zero content 인 집합을 뺀 S_0 위에서 f 가 적분가능하고 적분이 같다는 것을 묻는다. 이 항목의 (6)이 그것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Trench Def 7.1.17 메모 원문 대조, 조르당 가측이 아닌 집합 위 영함수 경계 경우, 부분집합 위의 적분 (8) 추가). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 합집합, 교집합, 차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이다. $n$은 자연수이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 유한 개의 합집합 $S_1 \cup \dots \cup S_N$은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)의 것이다. 함수의 유계, $S$ 위에서 리만 적분가능, $\int_S f$, 정의역이 더 큰 함수에 대한 "$S$ 위에서 리만 적분가능"과 $\int_S h$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 함수 $f, g : S \to \mathbb{R}$와 실수 $k$에 대하여 $kf$, $f + g$, $f - g$, $|f|$, $fg$는 $x \in S$에서의 값이 각각 $k\,f(x)$, $f(x) + g(x)$, $f(x) - g(x)$, $|f(x)|$, $f(x)g(x)$인 함수 $S \to \mathbb{R}$이다. 유한 합 $\sum_{j=1}^{N}$은 [[finite-sum-of-reals]]의 것이다.

(1)–(3)에서 $S \subseteq \mathbb{R}^n$이 조르당 가측이고 $f, g : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하며 $k$가 실수이다.

1. (선형성) $kf$, $f + g$, $f - g$는 $S$ 위에서 리만 적분가능하고
   $$
   \begin{gathered}
   \int_S kf = k \int_S f, \\
   \int_S (f + g) = \int_S f + \int_S g, \\
   \int_S (f - g) = \int_S f - \int_S g
   \end{gathered}
   $$
   이다.
2. (단조성과 어림) $S$의 모든 점 $x$에서 $f(x) \le g(x)$이면 $\int_S f \le \int_S g$이고, 특히 모든 점에서 $0 \le f(x)$이면 $0 \le \int_S f$이다. 실수 $m$, $M$이 $S$의 모든 점 $x$에서 $m \le f(x) \le M$을 만족하면
   $$
   m \operatorname{vol}(S) \le \int_S f \le M \operatorname{vol}(S)
   $$
   이다. 특히 $\operatorname{vol}(S) = 0$이면 $\int_S f = 0$이다.
3. (절댓값과 곱) $|f|$와 $fg$는 $S$ 위에서 리만 적분가능하고 $\bigl|\int_S f\bigr| \le \int_S |f|$이다.
4. (두 집합 위의 가법성) $S, T \subseteq \mathbb{R}^n$이 조르당 가측이고, $f : S \cup T \to \mathbb{R}$가 $S$ 위에서와 $T$ 위에서 리만 적분가능하다고 하자. 그러면 $f$는 $S \cup T$ 위에서와 $S \cap T$ 위에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\int_{S \cup T} f + \int_{S \cap T} f \\
   &\quad = \int_S f + \int_T f
   \end{aligned}
   $$
   이다. $S \cap T$가 부피가 $0$이면 $\int_{S \cup T} f = \int_S f + \int_T f$이다.
5. (유한 개의 집합 위의 가법성) $N$이 자연수이고 $S_1, \dots, S_N \subseteq \mathbb{R}^n$이 조르당 가측이며, $i \ne j$인 $\{1, \dots, N\}$의 모든 원소 $i$, $j$에서 $S_i \cap S_j$가 부피가 $0$이라 하자. $f : S_1 \cup \dots \cup S_N \to \mathbb{R}$가 모든 $S_i$ 위에서 리만 적분가능하면, $f$는 $S_1 \cup \dots \cup S_N$ 위에서 리만 적분가능하고
   $$
   \int_{S_1 \cup \dots \cup S_N} f = \sum_{i=1}^{N} \int_{S_i} f
   $$
   이다.
6. (부피가 $0$인 집합 위에서 바꾸거나 빼기) $S \subseteq \mathbb{R}^n$이 조르당 가측이고 $f : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하며, $E \subseteq \mathbb{R}^n$이 부피가 $0$이라 하자.
   - (i) $g : S \to \mathbb{R}$가 유계이고 $S - E$의 모든 점 $x$에서 $f(x) = g(x)$이면, $g$는 $S$ 위에서 리만 적분가능하고 $\int_S g = \int_S f$이다.
   - (ii) $f$는 $S - E$ 위에서 리만 적분가능하고 $\int_{S - E} f = \int_S f$이다.
7. (덮개 어림) $N$이 자연수이고 $T, T_1, \dots, T_N \subseteq \mathbb{R}^n$이 조르당 가측이며 $T \subseteq T_1 \cup \dots \cup T_N$이라 하자. $f : T \to \mathbb{R}$가 $T$ 위에서 리만 적분가능하고, $0$ 이상인 실수 $c_1, \dots, c_N$이 모든 $j$와 $T \cap T_j$의 모든 점 $x$에서 $f(x) \le c_j$를 만족하면
   $$
   \int_T f \le \sum_{j=1}^{N} c_j \operatorname{vol}(T_j)
   $$
   이다.
8. (부분집합 위의 적분) $S \subseteq \mathbb{R}^n$이 조르당 가측이고 $f : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하며 $S$의 모든 점 $x$에서 $0 \le f(x)$라 하자. $T \subseteq S$가 조르당 가측이면 $f$는 $T$ 위에서 리만 적분가능하고 $\int_T f \le \int_S f$이다.
:::

:::english
Sets, subsets, unions, intersections and differences are as in the corresponding entries. $n$ is a natural number. Sets of content zero, Jordan measurability, the volume $\operatorname{vol}$ and the finite union $S_1 \cup \dots \cup S_N$ are as in the corresponding entries, and boundedness of functions, Riemann integrability on $S$, $\int_S f$, and "Riemann integrable on $S$" and $\int_S h$ for functions on a larger domain are as in the entry on the integral over a Jordan measurable set. For functions $f, g : S \to \mathbb{R}$ and a real number $k$, the functions $kf$, $f + g$, $f - g$, $|f|$, $fg : S \to \mathbb{R}$ have values $k\,f(x)$, $f(x) + g(x)$, $f(x) - g(x)$, $|f(x)|$, $f(x)g(x)$ at $x \in S$. The finite sum $\sum_{j=1}^{N}$ is as in the entry on finite sums of reals.

In (1)–(3), $S \subseteq \mathbb{R}^n$ is Jordan measurable, $f, g : S \to \mathbb{R}$ are Riemann integrable on $S$, and $k$ is a real number.

1. (Linearity) $kf$, $f + g$ and $f - g$ are Riemann integrable on $S$, and
   $$
   \begin{gathered}
   \int_S kf = k \int_S f, \\
   \int_S (f + g) = \int_S f + \int_S g, \\
   \int_S (f - g) = \int_S f - \int_S g.
   \end{gathered}
   $$
2. (Monotonicity and bounds) If $f(x) \le g(x)$ at every point $x$ of $S$, then $\int_S f \le \int_S g$; in particular, if $0 \le f(x)$ at every point, then $0 \le \int_S f$. If real numbers $m$, $M$ satisfy $m \le f(x) \le M$ at every point $x$ of $S$, then
   $$
   m \operatorname{vol}(S) \le \int_S f \le M \operatorname{vol}(S).
   $$
   In particular, if $\operatorname{vol}(S) = 0$, then $\int_S f = 0$.
3. (Absolute value and product) $|f|$ and $fg$ are Riemann integrable on $S$, and $\bigl|\int_S f\bigr| \le \int_S |f|$.
4. (Additivity over two sets) Let $S, T \subseteq \mathbb{R}^n$ be Jordan measurable and let $f : S \cup T \to \mathbb{R}$ be Riemann integrable on $S$ and on $T$. Then $f$ is Riemann integrable on $S \cup T$ and on $S \cap T$, and
   $$
   \begin{aligned}
   &\int_{S \cup T} f + \int_{S \cap T} f \\
   &\quad = \int_S f + \int_T f.
   \end{aligned}
   $$
   If $S \cap T$ has content zero, then $\int_{S \cup T} f = \int_S f + \int_T f$.
5. (Additivity over finitely many sets) Let $N$ be a natural number and $S_1, \dots, S_N \subseteq \mathbb{R}^n$ Jordan measurable with $S_i \cap S_j$ of content zero for all elements $i \ne j$ of $\{1, \dots, N\}$. If $f : S_1 \cup \dots \cup S_N \to \mathbb{R}$ is Riemann integrable on every $S_i$, then $f$ is Riemann integrable on $S_1 \cup \dots \cup S_N$ and
   $$
   \int_{S_1 \cup \dots \cup S_N} f = \sum_{i=1}^{N} \int_{S_i} f.
   $$
6. (Changing values on or removing a set of content zero) Let $S \subseteq \mathbb{R}^n$ be Jordan measurable, $f : S \to \mathbb{R}$ Riemann integrable on $S$, and $E \subseteq \mathbb{R}^n$ of content zero.
   - (i) If $g : S \to \mathbb{R}$ is bounded and $f(x) = g(x)$ at every point $x$ of $S - E$, then $g$ is Riemann integrable on $S$ and $\int_S g = \int_S f$.
   - (ii) $f$ is Riemann integrable on $S - E$ and $\int_{S - E} f = \int_S f$.
7. (Estimate by a cover) Let $N$ be a natural number, $T, T_1, \dots, T_N \subseteq \mathbb{R}^n$ Jordan measurable with $T \subseteq T_1 \cup \dots \cup T_N$. If $f : T \to \mathbb{R}$ is Riemann integrable on $T$ and nonnegative real numbers $c_1, \dots, c_N$ satisfy $f(x) \le c_j$ for every $j$ and every point $x$ of $T \cap T_j$, then
   $$
   \int_T f \le \sum_{j=1}^{N} c_j \operatorname{vol}(T_j).
   $$
8. (Integral over a subset) Let $S \subseteq \mathbb{R}^n$ be Jordan measurable and $f : S \to \mathbb{R}$ Riemann integrable on $S$ with $0 \le f(x)$ at every point $x$ of $S$. If $T \subseteq S$ is Jordan measurable, then $f$ is Riemann integrable on $T$ and $\int_T f \le \int_S f$.
:::

## 직관

조르당 가측 집합 위의 적분은 $0$으로 늘인 함수의 상자 위의 적분이므로, 상자 위의 적분의 성질이 대부분 그대로 옮겨 옵니다. 두 함수를 더한 함수를 $0$으로 늘인 것은 두 함수를 각각 $0$으로 늘여 더한 것과 같기 때문입니다((1)–(3)).

가법성 (4)는 부피의 식 $\operatorname{vol}(S \cup T) + \operatorname{vol}(S \cap T) = \operatorname{vol}(S) + \operatorname{vol}(T)$를 함수로 넓힌 것입니다. 겹친 부분은 오른쪽에서 두 번 세어지므로 왼쪽에 한 번 더 더합니다. 겹친 부분의 부피가 $0$이면 그 위의 적분이 $0$이어서 적분이 그대로 더해집니다. 그래서 영역을 경계에서 맞닿는 조각들로 잘라 조각마다 적분해 더할 수 있습니다.

덮개 어림 (7)은 "조각마다 함수가 $c_j$를 넘지 않으면 적분은 높이 $c_j$, 바닥 $T_j$인 기둥들의 부피의 합을 넘지 않는다"는 것입니다. 조각들이 겹쳐도 됩니다. 겹친 곳에서는 기둥들이 쌓여 더 높아질 뿐이기 때문입니다. 다만 높이 $c_j$가 음수이면 겹친 곳이나 $T$ 밖으로 나간 $T_j$의 부분에서 음수 높이의 기둥이 합을 깎아 내리므로 $c_j \ge 0$이 필요합니다.

## 증명

:::idea
모든 집합을 품는 상자 $R$ 하나를 잡고, 각 함수를 $0$으로 늘인 함수들 사이의 등식과 부등식을 점마다 확인한 뒤 상자 위의 적분의 성질을 씁니다. (4)에서는 $S \cap T$ 위로 늘인 함수가 $S$ 위로 늘인 함수와 $\chi_T$의 곱이라는 것을 씁니다.
:::

:::hint
(4)에서 $f|_S$, $f|_T$, $f|_{S \cup T}$, $f|_{S \cap T}$를 $0$으로 늘인 함수를 $F_S$, $F_T$, $F_{S \cup T}$, $F_{S \cap T}$라 하면, 점이 $S \cap T$, $S - T$, $T - S$, 그 밖의 어디에 있느냐로 나누어 $F_{S \cup T} + F_{S \cap T} = F_S + F_T$를 확인할 수 있습니다.
:::

:::proof
"조르당 ($n$)", "연산 ($n$)", "집합 적분 ($n$)", "부피 0 ($n$)", "부피 0 밖 ($n$)", "단조 ($n$)", "곱 ($n$)", "지시 ($n$)", "합 ($n$)", "유한 합 ($n$)"은 각각 [[jordan-measurable-set]], [[jordan-measurable-set-operations]], [[integral-over-a-jordan-measurable-set]], [[set-of-content-zero]], [[continuous-except-on-content-zero-is-integrable]], [[linearity-and-monotonicity-on-a-box]], [[absolute-value-and-product-on-a-box]], [[indicator-function]], [[sum-over-a-finite-set]], [[finite-sum-of-reals]]의 번호이다. 집합 $A$ 위의 함수 $h$를 $0$으로 늘인 함수를 이 증명에서 $h^{\circ}$로 쓴다. 조르당 가측 집합 $A$를 포함하는 비퇴화 닫힌 상자 $R$가 있으면, $A$ 위의 함수 $h$가 $A$ 위에서 리만 적분가능한 것은 정확히 $h^{\circ}$가 $R$에서 리만 적분가능할 때이고 그때 $\int_A h = \int_R h^{\circ}$이다(정의와 집합 적분 (1)). 아래에서 상자 $R$는 늘 조르당 (1)의 (ii), (iii)으로 잡는다. 곧 $A$가 조르당 가측이면 $A$는 유계이고 $\overline{A} \subseteq \operatorname{Int} R$인 비퇴화 닫힌 상자 $R$가 있으며, 그러면 $A \subseteq R$이다.

**1의 증명.** $S \subseteq R$인 비퇴화 닫힌 상자 $R$를 잡는다. 모든 점 $x$에서 $(kf)^{\circ}(x) = k\,f^{\circ}(x)$, $(f + g)^{\circ}(x) = f^{\circ}(x) + g^{\circ}(x)$, $(f - g)^{\circ}(x) = f^{\circ}(x) - g^{\circ}(x)$이다($x \in S$이면 정의 그대로이고, $x \notin S$이면 양쪽이 $0$이다). $f^{\circ}|_R$와 $g^{\circ}|_R$는 리만 적분가능하므로 단조 (3)에 의해 세 함수의 $R$로의 제한도 리만 적분가능하고 적분의 등식이 성립한다.

**2의 증명.** 같은 $R$에서 모든 점 $x$에서 $f^{\circ}(x) \le g^{\circ}(x)$이다($x \notin S$이면 $0 \le 0$). 단조 (4)에 의해 $\int_S f \le \int_S g$이다. $0 \le f$이면 영함수(적분 $0$, 집합 적분 (4))와 비교한다. $m \le f(x) \le M$이면 집합 적분 (4)에 의해 값이 $m$, $M$인 상수함수의 $S$ 위의 적분은 $m \operatorname{vol}(S)$, $M \operatorname{vol}(S)$이므로 방금 보인 것에 의해 부등식을 얻는다. $\operatorname{vol}(S) = 0$이면 집합 적분 (1)에 의해 $S$의 모든 점에서 $|f(x)| \le \beta$인 실수 $\beta$가 있고, [[absolute-value]]의 (7)에 의해 $-\beta \le f(x) \le \beta$이므로 $-\beta \cdot 0 \le \int_S f \le \beta \cdot 0$이다.

**3의 증명.** 같은 $R$에서 모든 점에서 $|f|^{\circ} = |f^{\circ}|$이고 $(fg)^{\circ} = f^{\circ}g^{\circ}$이다($x \notin S$이면 $|0| = 0$, $0 \cdot 0 = 0$). $f^{\circ}|_R$와 $g^{\circ}|_R$는 리만 적분가능하므로 유계이고([[riemann-integral-on-a-box]]의 정의와 [[darboux-sums-on-a-box]]의 (1)의 (iv)), 곱 (1), (2)에 의해 $|f^{\circ}|_R|$와 $f^{\circ}|_R\,g^{\circ}|_R$는 리만 적분가능하며 $\bigl|\int_R f^{\circ}\bigr| \le \int_R |f^{\circ}|$이다.

**4의 증명.** 연산 (2)에 의해 $S \cup T$와 $S \cap T$는 조르당 가측이다. $S \cup T \subseteq R$인 비퇴화 닫힌 상자 $R$를 잡는다. $F_S = (f|_S)^{\circ}$, $F_T = (f|_T)^{\circ}$, $F_{S \cup T} = f^{\circ}$, $F_{S \cap T} = (f|_{S \cap T})^{\circ}$로 둔다. 가정과 집합 적분 (1)에 의해 $F_S|_R$와 $F_T|_R$는 리만 적분가능하다. $S \cap T \subseteq S$는 조르당 가측이므로 집합 적분 (6)에 의해 $f|_S$는 $S \cap T$ 위에서 리만 적분가능하다. 곧 $f$는 $S \cap T$ 위에서 리만 적분가능하고 $F_{S \cap T}|_R$가 리만 적분가능하다. 점 $x$를 넷으로 나누어 보면
- $x \in S \cap T$이면 $F_{S \cup T}(x) + F_{S \cap T}(x) = f(x) + f(x) = F_S(x) + F_T(x)$이고,
- $x \in S - T$이면 양쪽이 $f(x) + 0$이며, $x \in T - S$이면 양쪽이 $f(x)$이고,
- $x \notin S \cup T$이면 양쪽이 $0$이다.

그래서 모든 점에서 $F_{S \cup T} = F_S + F_T - F_{S \cap T}$이고, 단조 (3)에 의해 $F_{S \cup T}|_R$는 리만 적분가능하며 $\int_R F_{S \cup T} + \int_R F_{S \cap T} = \int_R F_S + \int_R F_T$이다. $S \cup T$는 조르당 가측이므로 $f$는 $S \cup T$ 위에서 리만 적분가능하고 등식을 얻는다. $S \cap T$가 부피가 $0$이면, $f|_{S \cap T}$는 집합 적분 (1)에 의해 유계이고 집합 적분 (3)에 의해 $\int_{S \cap T} f = 0$이다.

**5의 증명.** $N$에 대한 귀납이다([[mathematical-induction]]). $N = 1$이면 $S_1 \cup \dots \cup S_N = S_1$이고 오른쪽은 유한 합 (2)에 의해 $\int_{S_1} f$이다. $N$에서 성립한다 하고 $S_1, \dots, S_{N+1}$과 $f$가 가정을 만족한다고 하자. $U = S_1 \cup \dots \cup S_N$으로 두면 [[jordan-measurable-set-operations]]의 4의 증명에서와 같이 $S_1 \cup \dots \cup S_{N+1} = U \cup S_{N+1}$이고, $U$는 연산 (4)에 의해 조르당 가측이며, $U \cap S_{N+1}$은 부피 0 (2)의 (ii)에 의해 부피가 $0$이다. $S_1, \dots, S_N$과 $f|_U$에 귀납 가정을 쓰면 $f$는 $U$ 위에서 리만 적분가능하고 $\int_U f = \sum_{i=1}^{N} \int_{S_i} f$이다. (4)를 $U$, $S_{N+1}$에 쓰고 유한 합 (3)을 쓰면
$$
\begin{aligned}
\int_{U \cup S_{N+1}} f &= \int_U f + \int_{S_{N+1}} f \\
&= \sum_{i=1}^{N+1} \int_{S_i} f
\end{aligned}
$$
이다.

**6의 증명.** (i): $S \subseteq R$인 비퇴화 닫힌 상자 $R$를 잡는다. $g$의 유계에 의해 $S$의 모든 점에서 $|g(x)| \le \beta$이면 $R$의 모든 점에서 $|g^{\circ}(p)| \le |\beta|$이므로 $g^{\circ}|_R$는 유계이다([[darboux-sums-on-a-box]]의 (1)의 (iv)). $R - E$의 점 $p$에서 $f^{\circ}(p) = g^{\circ}(p)$이다($p \in S$이면 $p \in S - E$이고, 아니면 둘 다 $0$이다). $f^{\circ}|_R$는 리만 적분가능하므로 부피 0 밖 (3)에 의해 $g^{\circ}|_R$도 리만 적분가능하고 적분이 같다. $S$는 조르당 가측이므로 결론을 얻는다.

(ii): 연산 (6)에 의해 $S - E$는 조르당 가측이고, $S - E \subseteq S$이므로 집합 적분 (6)에 의해 $f$는 $S - E$ 위에서 리만 적분가능하다. $S \cap E$는 부피 0 (1)의 (i)에 의해 부피가 $0$이고 조르당 (3)에 의해 조르당 가측이며, $f$는 같은 까닭으로 $S \cap E$ 위에서 리만 적분가능하다. $S = (S - E) \cup (S \cap E)$이고 $(S - E) \cap (S \cap E) = \emptyset$은 부피가 $0$이므로, (4)와 (2)의 마지막 문장에 의해 $\int_S f = \int_{S - E} f + 0$이다.

**7의 증명.** 연산 (4)에 의해 $T_1 \cup \dots \cup T_N$은 조르당 가측이므로 이것을 포함하는 비퇴화 닫힌 상자 $R$를 잡는다. $T \subseteq R$이므로 $f^{\circ}|_R$는 리만 적분가능하고 적분이 $\int_T f$이다. $G(x) = \sum_{j=1}^{N} c_j\,\chi_{T_j}(x)$로 정한 함수 $G : \mathbb{R}^n \to \mathbb{R}$를 생각하자. $T_j \subseteq R$이므로 조르당 (1)의 (i)에 의해 $\chi_{T_j}|_R$는 리만 적분가능하고 적분이 $\operatorname{vol}(T_j)$이다. $N$에 대한 귀납과 유한 합 (3), 단조 (3)에 의해 $G|_R$는 리만 적분가능하고 $\int_R G = \sum_{j=1}^{N} c_j \operatorname{vol}(T_j)$이다.

모든 점 $x$에서 $f^{\circ}(x) \le G(x)$임을 보인다. 모든 $j$에서 $0 \le c_j$이고 $0 \le \chi_{T_j}(x)$이므로(지시 (1)) 항이 모두 $0$ 이상이다. $x \notin T$이면 $f^{\circ}(x) = 0$이고, 합 (2)의 (i)로 $G(x)$를 $\{1, \dots, N\}$ 위의 합으로 읽으면, 합 (1)의 (ii)(빈 합은 $0$)와 합 (5)의 (iii)을 $E = \emptyset$에 써서 $0 \le G(x)$이다. $x \in T$이면 $x \in T_i$인 $i$가 있고, 가정에 의해 $f^{\circ}(x) = f(x) \le c_i = c_i\,\chi_{T_i}(x)$이다. 합 (1)의 (iii)과 합 (5)의 (iii)을 $E = \{i\}$에 쓰면 $c_i\,\chi_{T_i}(x) \le G(x)$이다. 단조 (4)에 의해 $\int_T f = \int_R f^{\circ} \le \int_R G$이다.

**8의 증명.** 연산 (2)에 의해 $S - T$는 조르당 가측이다. $T \subseteq S$와 $S - T \subseteq S$이므로 집합 적분 (6)에 의해 $f$는 $T$ 위에서와 $S - T$ 위에서 리만 적분가능하다. $T \cup (S - T) = S$이고 $T \cap (S - T) = \emptyset$은 조르당 (3)에 의해 부피가 $0$이므로, (4)를 $T$, $S - T$에 쓰면 $\int_S f = \int_T f + \int_{S - T} f$이다. $S - T$의 모든 점에서 $0 \le f(x)$이므로 (2)를 $f|_{S - T}$에 쓰면 $0 \le \int_{S - T} f$이고, 따라서 $\int_T f \le \int_S f$이다.
:::

## 예시와 반례

:::example[맞댄 두 정사각형 위의 계단 모양 함수]
$(0, 0)$과 $(1, 1)$이 정하는 상자 $B_1$, $(1, 0)$과 $(2, 1)$이 정하는 상자 $B_2$, $S = B_1 \cup B_2$를 보고, $S$ 위에서 $x_1 \le 1$이면 $f(x) = 1$, $x_1 > 1$이면 $f(x) = 2$로 둡시다. $f|_{B_1}$은 값이 $1$인 상수함수이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\int_{B_1} f = 1$입니다. $f|_{B_2}$는 $(1, 0)$과 $(1, 1)$이 정하는 퇴화 상자 $E$ 밖에서 값이 $2$인 상수함수와 같고, $E$는 부피가 $0$이므로 (6)의 (i)에 의해 $\int_{B_2} f = 2$입니다. $B_1 \cap B_2 = E$이므로 (4)에 의해
$$
\int_S f = 1 + 2 = 3
$$
입니다.
:::

:::example[두 조각으로 하는 어림]
$(0, 0)$과 $(1, 1)$이 정하는 상자를 $T$, $(0, 0)$과 $(\tfrac{1}{2}, 1)$이 정하는 상자를 $T_1$, $(\tfrac{1}{2}, 0)$과 $(1, 1)$이 정하는 상자를 $T_2$라 하고, $T$ 위에서 $f(x) = x_1$로 둡시다. $T \cap T_1$에서 $f \le \tfrac{1}{2}$, $T \cap T_2$에서 $f \le 1$이므로 (7)에 의해
$$
\int_T f \le \tfrac{1}{2} \cdot \tfrac{1}{2} + 1 \cdot \tfrac{1}{2} = \tfrac{3}{4}
$$
입니다. 같은 상자를 첫째 좌표로 폭 $\tfrac{1}{m}$인 띠 $m$개로 나누고 $j$번째 띠에서 $c_j = \tfrac{j}{m}$로 잡으면 오른쪽은 $\tfrac{m + 1}{2m}$이 되어, $m$을 키우면 $\tfrac{1}{2}$에 가까워집니다.
:::

:::counterexample[음수 높이의 기둥]
(7)에서 "$c_j \ge 0$"을 뺄 수 없습니다. $T = T_1$을 $(0, 0)$과 $(1, 1)$이 정하는 상자, $T_2$를 $(0, 0)$과 $(2, 1)$이 정하는 상자라 하고 $T$ 위에서 $f = -1$로 둡시다. $c_1 = c_2 = -1$은 $T \cap T_1$과 $T \cap T_2$에서 $f \le c_j$를 만족하지만, $\int_T f = -1$인 반면 $c_1 \operatorname{vol}(T_1) + c_2 \operatorname{vol}(T_2) = -1 - 2 = -3$입니다. $T_1$과 $T_2$가 겹친 곳과 $T$ 밖으로 나간 $T_2$의 부분에서 음수 높이가 더해져 오른쪽이 너무 작아집니다.
:::

## 확인 질문

:::check[$S$가 조르당 가측이고 $\operatorname{vol}(S) = 2$이며 $S$ 위에서 리만 적분가능한 $f$가 모든 점에서 $|f(x)| \le 3$을 만족하면 $\bigl|\int_S f\bigr|$는 얼마 이하인가?]
$6$ 이하입니다. [[absolute-value]]의 (7)에 의해 $-3 \le f(x) \le 3$이므로 (2)에 의해 $-6 \le \int_S f \le 6$입니다.
:::

:::check[$S$ 위에서 $0 \le f$이고 $\int_S f = 0$이면 $S$의 모든 점에서 $f(x) = 0$인가?]
아닙니다. $(0, 0)$과 $(1, 1)$이 정하는 상자 $S$ 위에서 원점에서만 $1$이고 나머지에서 $0$인 함수는 값이 $0$인 상수함수와 부피가 $0$인 집합 $\{(0, 0)\}$ 밖에서 같으므로, (6)의 (i)에 의해 적분이 $0$입니다.
:::
