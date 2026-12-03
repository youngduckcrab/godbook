---
title: 상자 위의 적분의 예
title_en: Examples of Integrals on a Box
aliases: [한 좌표만의 함수의 다중적분, 상자 위의 일차식의 적분, 한 점에서만 값이 다른 함수의 다중적분, 두 상자의 지시함수, examples of multiple integrals on a box, integral of an affine function on a box]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 위에서 한 좌표만의 함수의 다르부 합·하적분·상적분과 적분이 그 좌표의 구간 위의 것에 나머지 변의 길이의 곱을 곱한 것임을 보이고, 일차식의 적분, 한 점에서만 값이 다른 함수의 적분, 다른 상자의 지시함수의 적분을 구한다."
requires: [set, subset, function, set-operations, finite-set, subset-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, supremum-and-arithmetic, maximum-of-finite-set, real-function-space, interval, bounded-function, finite-sum-of-reals, finite-product-of-reals, sum-over-a-finite-set, partition-of-an-interval, darboux-sums, lower-and-upper-integrals, riemann-integral, riemann-integral-examples, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box, linearity-and-monotonicity-on-a-box, integral-over-subboxes]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.6 소절, Exercise 10.1.5, Exercise 10.1.10 (p.101); 10.2 의 연습문제, Exercise 10.2.7 (p.107)"
    checked: original
    note: "(3)은 출처 Exercise 10.1.5(p.101, 원점에서만 1 이고 나머지에서 0 인 함수가 [−1, 1] × ⋯ × [−1, 1] 위에서 적분가능함을 정의로 보이고 적분을 구하라)를 상자의 아무 점과 아무 값으로 넓힌 것이다. (4)는 Exercise 10.1.10(p.101, 상자 R 의 지시함수의 S 위의 적분, 힌트 S ∩ R)이고, 이 항목은 교집합이 공집합이거나 비퇴화 상자인 경우만 진술한다. (1)의 n = 2, k = 1 인 경우의 적분가능성과 적분은 Exercise 10.2.7(p.107, f(x, y) = g(x) 이면 ∫_R f = (d − c)∫_a^b g)의 결론이다. 출처는 이 연습문제를 푸비니 정리의 절에 두고, 이 항목은 다르부 합을 직접 계산한다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.1, 7.1.2, trench_real_analysis.tex:31414–31770; 7.1절 연습문제 2, trench_real_analysis.tex:32754–32764; 7.1절 연습문제 30, trench_real_analysis.tex:32995–33006; 7.2 Iterated Integrals and Multiple Integrals, 연습문제 19, trench_real_analysis.tex:34305–34312"
    checked: original
    note: "(2)의 n = 2 이고 c_0 = 0, c_1 = c_2 = 1 인 경우는 Example 7.1.1–7.1.2(tex:31414–31770, [a, b] × [c, d] 위의 x + y 의 적분)이고, 연습문제 2 의 (a)(tex:32758, [0, 2] × [1, 3] 위의 3x + 2y)도 (2)의 n = 2 인 경우이다. 예시 '가운데 점에서의 값과 부피'는 같은 발상을 3차원에서 한 것이다. 7.2절 연습문제 19 의 (a)(tex:34309, 상자 위의 x_1 + x_2 + ⋯ + x_n 의 적분)는 (2)의 c_0 = 0, c_1 = ⋯ = c_n = 1 인 경우이다. (1)의 n = 2 인 경우의 적분가능성은 7.1절 연습문제 30 의 (a)(tex:32995–33006, ∫_a^b f 가 있으면 [a, b] × [c, d] 위의 f(x) 가 적분가능하다)와 같은 결론이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 연습문제 대조, 경계 경우 R₁∩R₂ = ∅). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할, 그 점 $t_{k,i}$와 $\ell_k$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이며, 상자 위의 다르부 합, 하적분, 상적분, 리만 적분가능과 $\int_R f$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]과 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 구간 위의 실함수의 다르부 합 $L(P, g)$, $U(P, g)$, 하적분 $\underline{\int_c^d} g$, 상적분 $\overline{\int_c^d} g$, 적분 $\int_c^d g$는 [[darboux-sums]], [[lower-and-upper-integrals]], [[riemann-integral]]의 것이다. 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이며, $k \in \{1, \dots, n\}$마다 $V_k = \operatorname{vol}(R)/(b_k - a_k)$로 둔다. $V_k$는 $R$의 변의 길이에서 $k$번째를 뺀 길이 $n - 1$인 열의 곱이다($n = 1$이면 $V_1 = 1$).

1. (한 좌표만의 함수) $k \in \{1, \dots, n\}$이고 $g : [a_k, b_k] \to \mathbb{R}$가 유계이며 $f : R \to \mathbb{R}$가 $f(x) = g(x_k)$로 정한 함수이면, $f$는 유계이고 $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{gathered}
   L(\mathbf{P}, f) = V_k\,L(P_k, g), \\
   U(\mathbf{P}, f) = V_k\,U(P_k, g)
   \end{gathered}
   $$
   이며, $\underline{\int_R} f = V_k \underline{\int_{a_k}^{b_k}} g$이고 $\overline{\int_R} f = V_k \overline{\int_{a_k}^{b_k}} g$이다. 따라서 $f$가 리만 적분가능한 것은 정확히 $g$가 리만 적분가능할 때이고, 그때 $\int_R f = V_k \int_{a_k}^{b_k} g$이다.
2. (일차식) 실수 $c_0, c_1, \dots, c_n$에 대하여 $x$에서의 값이 $c_0 + \sum_{k=1}^{n} c_k x_k$인 함수 $f : R \to \mathbb{R}$는 리만 적분가능하고
   $$
   \begin{aligned}
   \int_R f &= \operatorname{vol}(R) \\
   &\qquad \cdot \Bigl(c_0 + \sum_{k=1}^{n} c_k\,\frac{a_k + b_k}{2}\Bigr)
   \end{aligned}
   $$
   이다. 곧 적분은 부피에 가운데 점 $\tfrac{1}{2}(a + b)$에서의 값을 곱한 것이다.
3. (한 점에서만 값이 다른 함수) $p \in R$이고 $c$가 실수일 때, $f(p) = c$이고 $R$의 나머지 점에서 $f(x) = 0$인 함수 $f : R \to \mathbb{R}$는 리만 적분가능하고 $\int_R f = 0$이다.
4. (다른 상자의 지시함수) $R'$이 $\mathbb{R}^n$의 닫힌 상자이고, $f : R \to \mathbb{R}$가 $R'$의 점에서 $1$, 나머지 점에서 $0$인 함수라 하자. $R \cap R'$이 공집합이면 $f$는 리만 적분가능하고 $\int_R f = 0$이다. $R \cap R'$이 비퇴화 닫힌 상자이면 $f$는 리만 적분가능하고 $\int_R f = \operatorname{vol}(R \cap R')$이다.
:::

:::english
The closed boxes of $\mathbb{R}^n$ and the volume $\operatorname{vol}$, partitions of a box, their points $t_{k,i}$ and $\ell_k$, the set of index sequences $\Lambda(\mathbf{P})$, the subboxes $R_\alpha$, Darboux sums, lower and upper integrals, Riemann integrability and $\int_R f$ on a box, and the Darboux sums $L(P, g)$, $U(P, g)$, the lower integral $\underline{\int_c^d} g$, the upper integral $\overline{\int_c^d} g$ and the integral $\int_c^d g$ of a function on an interval are those of the earlier entries; $\sum_{k=1}^{n}$ is a finite sum. Below, $n$ is a natural number, $R$ is the nondegenerate closed box in $\mathbb{R}^n$ determined by $a$ and $b$, and for each $k \in \{1, \dots, n\}$ we put $V_k = \operatorname{vol}(R)/(b_k - a_k)$. This $V_k$ is the product of the sequence of length $n - 1$ obtained from the side lengths of $R$ by removing the $k$-th one ($V_1 = 1$ if $n = 1$).

1. (Functions of one coordinate) If $k \in \{1, \dots, n\}$, $g : [a_k, b_k] \to \mathbb{R}$ is bounded and $f : R \to \mathbb{R}$ is defined by $f(x) = g(x_k)$, then $f$ is bounded and for every partition $\mathbf{P}$ of $R$
   $$
   \begin{gathered}
   L(\mathbf{P}, f) = V_k\,L(P_k, g), \\
   U(\mathbf{P}, f) = V_k\,U(P_k, g),
   \end{gathered}
   $$
   and $\underline{\int_R} f = V_k \underline{\int_{a_k}^{b_k}} g$, $\overline{\int_R} f = V_k \overline{\int_{a_k}^{b_k}} g$. Hence $f$ is Riemann integrable exactly when $g$ is, and then $\int_R f = V_k \int_{a_k}^{b_k} g$.
2. (Affine functions) For real numbers $c_0, c_1, \dots, c_n$, the function $f : R \to \mathbb{R}$ with value $c_0 + \sum_{k=1}^{n} c_k x_k$ at $x$ is Riemann integrable and
   $$
   \begin{aligned}
   \int_R f &= \operatorname{vol}(R) \\
   &\qquad \cdot \Bigl(c_0 + \sum_{k=1}^{n} c_k\,\frac{a_k + b_k}{2}\Bigr).
   \end{aligned}
   $$
   That is, the integral is the volume times the value at the midpoint $\tfrac{1}{2}(a + b)$.
3. (A function that differs from $0$ at one point) If $p \in R$ and $c$ is a real number, the function $f : R \to \mathbb{R}$ with $f(p) = c$ and $f(x) = 0$ at the other points of $R$ is Riemann integrable and $\int_R f = 0$.
4. (Indicator of another box) Let $R'$ be a closed box in $\mathbb{R}^n$ and let $f : R \to \mathbb{R}$ be $1$ at the points of $R'$ and $0$ at the other points. If $R \cap R'$ is empty, then $f$ is Riemann integrable and $\int_R f = 0$. If $R \cap R'$ is a nondegenerate closed box, then $f$ is Riemann integrable and $\int_R f = \operatorname{vol}(R \cap R')$.
:::

## 직관

한 좌표 $x_k$에만 따라 값이 정해지는 함수는, 다른 축 방향으로는 값이 변하지 않는 "기둥" 모양입니다. 그래서 작은 상자 위의 천장과 바닥은 $k$번째 축의 작은 구간 위의 천장과 바닥이고, 다르부 합은 1차원의 다르부 합에 나머지 변의 길이의 곱 $V_k$를 곱한 것이 됩니다((1)). 일차식은 이런 함수와 상수의 합이므로 선형성으로 적분이 나오고, 값은 상자의 가운데 점에서의 값에 부피를 곱한 것입니다((2)).

한 점에서만 값이 다른 함수는, 그 점을 품는 작은 상자들이 축마다 많아야 두 줄이므로 그 부피의 합이 메시와 함께 작아집니다((3)). 두 상자가 겹치는 부분의 지시함수는 [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 지시함수로 바꾸어 읽습니다((4)).

$n = 2$이면 (1)은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)로 옮겨 읽어 직사각형 위의 [[integrals-on-a-rectangle-examples|직사각형 위의 적분의 예]]의 (1)과 같은 등식이 됩니다.

## 증명

:::idea
(1)은 작은 상자 $R_\alpha$ 위의 $f$의 값의 집합이 $k$번째 축의 작은 구간 위의 $g$의 값의 집합과 같다는 것과, 첨수 열 위의 곱의 합을 합의 곱으로 바꾸는 것입니다. 하적분은 하합의 집합이 $V_k$배가 된다는 것으로 나옵니다. (2)는 (1)과 선형성, (3)은 메시로 하는 판정, (4)는 교집합의 지시함수입니다.
:::

:::hint
(1)에서 $\mathbf{P}$가 $R$의 분할일 때 $P_k$는 $[a_k, b_k]$의 분할이고, 거꾸로 $[a_k, b_k]$의 분할 $P$는 $k$번째 값이 $P$이고 나머지 값이 $\{a_j, b_j\}$인 분할의 $P_k$입니다.
:::

:::hint
(3)에서 $p_k$를 품는 $k$번째 축의 작은 구간은 많아야 둘입니다. 첫째 축에서는 그 길이의 합이 $2 \operatorname{mesh} \mathbf{P}$ 이하이고, 나머지 축에서는 $b_j - a_j$ 이하입니다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "다르부 ($n$)", "적분 ($n$)", "메시 ($n$)", "선형 ($n$)", "합 ($n$)", "구간 분할 ($n$)", "곱 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[darboux-sums-and-mesh-on-a-box]], [[linearity-and-monotonicity-on-a-box]], [[sum-over-a-finite-set]], [[partition-of-an-interval]], [[finite-product-of-reals]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 곱 (6)에 의해 $\operatorname{vol}(R)$은 $V_k$와 $b_k - a_k$의 곱이고, 상자 (2)의 (i)에 의해 $0 < V_k$이다.

**1의 증명.** $\alpha \in \Lambda(\mathbf{P})$이고 $I_\alpha = [t_{k,\alpha(k)-1}, t_{k,\alpha(k)}]$라 하자. $f(R_\alpha) = g(I_\alpha)$이다: $x \in R_\alpha$이면 $x_k \in I_\alpha$이므로 $f(x) = g(x_k) \in g(I_\alpha)$이고, $t \in I_\alpha$이면 $k$에서의 값이 $t$이고 다른 자리 $j$에서의 값이 $t_{j,\alpha(j)}$인 점 $x$는 $R_\alpha$의 점이며 $f(x) = g(t)$이다. 같은 논법으로 $f(R) = g([a_k, b_k])$이므로 $f$는 유계이다([[bounded-function]], 다르부 합 항목의 유계). 그래서 [[darboux-sums]]의 $P_k$와 $g$의 $\alpha(k)$번째 하한·상한 $m_{\alpha(k)}(g)$, $M_{\alpha(k)}(g)$에 대하여 $m_\alpha(f) = m_{\alpha(k)}(g)$, $M_\alpha(f) = M_{\alpha(k)}(g)$이다.

상자 분할 (2)의 부피의 식과 (1)의 (iii)을, $k$번째 축에서는 $c_{k,i} = m_i(g)\Delta t_{k,i}$, 다른 축 $j$에서는 $c_{j,i} = \Delta t_{j,i}$로 두고 쓰면($k$번째 항을 $m_{\alpha(k)}(g)\Delta t_{k,\alpha(k)}$로 바꾼 열의 곱은 원래 곱에 $m_{\alpha(k)}(g)$를 곱한 것이다, 곱 (6)과 (K2)) $L(\mathbf{P}, f)$는 $k$번째 항이 $\sum_{i=1}^{\ell_k} m_i(g)\Delta t_{k,i} = L(P_k, g)$이고 $j$번째 항이 $\sum_{i=1}^{\ell_j} \Delta t_{j,i} = b_j - a_j$인 열의 곱이다(합 (2)의 (i), 구간 분할 (7)). 곱 (6)에 의해 이것은 $V_k\,L(P_k, g)$이다. 상합도 같다.

하적분: $\mathbf{P}$가 $R$의 분할이면 $P_k$는 $[a_k, b_k]$의 분할이고, $[a_k, b_k]$의 분할 $P$마다 $k$번째 값이 $P$이고 나머지 값 $j$에서 $\{a_j, b_j\}$인 함수는 $R$의 분할이다(구간 분할 (4)). 그래서 $R$의 하합의 집합은 $[a_k, b_k]$의 하합의 집합의 $V_k$배이고, $0 < V_k$이므로 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)에 의해 $\underline{\int_R} f = V_k \underline{\int_{a_k}^{b_k}} g$이다([[lower-and-upper-integrals]]의 정의). 상적분도 같다. $f$가 적분가능한 것은 정확히 하적분과 상적분이 같을 때이고, $V_k \ne 0$이므로 (K11)에 의해 그것은 $g$의 하적분과 상적분이 같을 때이다([[riemann-integral]]의 정의). 그때 $\int_R f = V_k \int_{a_k}^{b_k} g$이다.

**2의 증명.** [[riemann-integral-examples]]의 (1)에 의해 $g(t) = t$는 $[a_k, b_k]$ 위에서 적분가능하고 적분은 $(b_k^2 - a_k^2)/2$이다. (1)에 의해 $x$에서의 값이 $x_k$인 함수는 적분가능하고, (K3), (K12)로 $b_k^2 - a_k^2 = (b_k - a_k)(a_k + b_k)$이므로 그 적분은 $V_k(b_k - a_k)(a_k + b_k)/2 = \operatorname{vol}(R)(a_k + b_k)/2$이다. 값이 $c_0$인 상수함수의 적분은 적분 (6)에 의해 $c_0 \operatorname{vol}(R)$이다. $0 \le j \le n$인 $j$에 대하여 $x$에서의 값이 $c_0 + \sum_{k=1}^{j} c_k x_k$인 함수 $F_j$가 적분가능하고 적분이 $\operatorname{vol}(R)(c_0 + \sum_{k=1}^{j} c_k (a_k + b_k)/2)$라는 것을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 0$은 빈 합이 $0$이므로 상수함수이다. $F_{j+1} = F_j + c_{j+1}\cdot(x_{j+1}\text{의 함수})$이므로([[finite-sum-of-reals]]의 끝항 떼기) 선형 (3)에 의해 적분가능하고 적분은 두 적분의 합이다(합의 꼴은 (K3)). $j = n$이 진술이다.

**3의 증명.** 먼저 $c = 1$인 경우를 보인다. $f \ge 0$이다. $\mathbf{P}$가 $R$의 분할이면 각 작은 상자 $R_\alpha$는 서로 다른 두 점(그것을 정하는 두 점, 상자 분할 (2)에 의해 첫째 좌표가 다르다)을 원소로 가지므로 $f$의 값이 $0$인 점을 품고, $0$은 $f(R_\alpha)$의 최솟값이므로 $m_\alpha = 0$이다([[upper-bound-and-supremum]]의 (2)). 그래서 $L(\mathbf{P}, f) = 0$이다. $M_\alpha$는 $p \in R_\alpha$이면 $1$, 아니면 $0$이다.

$k$마다
$$
\begin{aligned}
A_k = \{&i \in \{1, \dots, \ell_k\} : \\
&t_{k,i-1} \le p_k \le t_{k,i}\}
\end{aligned}
$$
로 두자. 구간 분할 (3)의 (i)에 의해 $A_k$는 공집합이 아니고, [[maximum-of-finite-set]]의 (1)에 의해 가장 작은 원소 $i_0$이 있다. $j \in A_k$이고 $i_0 < j$이면 두 작은 구간이 $p_k$를 함께 품으므로 구간 분할 (3)의 (ii)에 의해 $j = i_0 + 1$이다. 그래서 $A_k \subseteq \{i_0, i_0 + 1\}$이고 [[subset-of-finite-set]]의 (1)에 의해 $|A_k| \le 2$이다. 상자 분할의 작은 상자의 정의에 의해 $p \in R_\alpha$인 것은 정확히 모든 $k$에서 $\alpha(k) \in A_k$일 때이다. 따라서 합 (5)의 (iii)과 상자 분할 (1)의 (iii)에 의해 $U(\mathbf{P}, f)$는 $k$번째 항이 $\sum_{i \in A_k} \Delta t_{k,i}$인 열의 곱이다. 첫째 항은 메시 (1)과 합 (4)의 (ii), (iv)에 의해 $2 \operatorname{mesh} \mathbf{P}$ 이하이고, $j \ne 1$인 항은 합 (5)의 (iii)과 구간 분할 (7)에 의해 $b_j - a_j$ 이하이며, 모든 항은 $0$ 이상이다. 상자 (2)의 (i)과 곱 (6)에 의해 $U(\mathbf{P}, f) \le 2 V_1 \operatorname{mesh} \mathbf{P}$이다.

$\varepsilon > 0$이면 $\delta = \varepsilon/(2V_1 + 1)$은 양수이고, $\operatorname{mesh} \mathbf{P} < \delta$인 모든 분할에서 $0 \le U(\mathbf{P}, f) \le 2V_1\delta < \varepsilon$이며 $L(\mathbf{P}, f) = 0$이다. 메시 (10)을 $I = 0$에 쓰면 $f$는 적분가능하고 $\int_R f = 0$이다. 일반의 $c$에서는 $f$가 $c = 1$인 함수의 $c$배이므로 선형 (3)에 의해 적분가능하고 적분은 $c \cdot 0 = 0$이다((K9)).

**4의 증명.** 상자 (10)에 의해 $R \cap R'$은 공집합이거나 닫힌 상자이다. 공집합이면 $f$는 값이 $0$인 상수함수이므로 적분 (6)에 의해 적분가능하고 적분은 $0$이다. $R'' = R \cap R'$이 비퇴화 닫힌 상자이면 $R'' \subseteq R$이고, $R$의 점 $x$에서 $x \in R'$인 것은 정확히 $x \in R''$일 때이므로 $f$는 $R''$의 점에서 $1$, $R - R''$의 점에서 $0$이다. [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (4)에 의해 $f$는 적분가능하고 $\int_R f = \operatorname{vol}(R'')$이다. $\blacksquare$
:::

## 예시와 반례

:::example[가운데 점에서의 값과 부피]
$\mathbb{R}^3$에서 $(0, 1, -1)$과 $(2, 3, 1)$이 정하는 상자 $R$ 위의 $f(x) = 1 + 2x_1 - x_2 + 4x_3$을 봅시다. 부피는 $2 \cdot 2 \cdot 2 = 8$이고 가운데 점은 $(1, 2, 0)$이며 거기서의 값은 $1 + 2 - 2 + 0 = 1$이므로, (2)에 의해 $\int_R f = 8$입니다. 항마다 나누어 보아도, (1)과 [[riemann-integral-examples|리만 적분의 예]]의 (1)에 의해 $\int_R x_1 = 8 \cdot 1$, $\int_R x_2 = 8 \cdot 2$, $\int_R x_3 = 8 \cdot 0$이고 상수 $1$의 적분이 $8$이므로 $8 + 2 \cdot 8 - 16 + 0 = 8$입니다.
:::

:::example[한 좌표의 제곱]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 3)$이 정하는 상자 $R$ 위의 $f(x) = x_2^2$을 봅시다. 둘째 좌표만의 함수이고 $V_2 = 1 - 0 = 1$입니다. [[riemann-integral-examples|리만 적분의 예]]의 (2)에 의해 $\int_0^3 t^2\,dt = 9$이므로 (1)에 의해 $f$는 적분가능하고 $\int_R f = 1 \cdot 9 = 9$입니다. 같은 상자에서 $x_1^2$의 적분은 $V_1 = 3$이고 $\int_0^1 t^2\,dt = \tfrac{1}{3}$이므로 $1$입니다.
:::

## 확인 질문

:::check[$(0, 0)$과 $(2, 2)$가 정하는 상자 $R$ 위에서, $(1, -1)$과 $(3, 1)$이 정하는 상자의 점에서 $1$, 나머지 점에서 $0$인 함수의 적분은 얼마인가?]
$1$입니다. 교집합은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (10)에 의해 $(1, 0)$과 $(2, 1)$이 정하는 비퇴화 닫힌 상자이고 부피는 $1$이므로 (4)에 의해 적분은 $1$입니다.
:::

:::check[(1)에서 $n = 1$이면 등식은 무엇이 되는가?]
$V_1 = 1$이므로 $L(\mathbf{P}, f) = L(P_1, g)$, $U(\mathbf{P}, f) = U(P_1, g)$이고 $\int_R f = \int_{a_1}^{b_1} g$입니다. $\mathbb{R}^1$의 상자는 $\{te_1 : a_1 \le t \le b_1\}$이고 $f(te_1) = g(t)$이므로, [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)과 같은 등식입니다.
:::
