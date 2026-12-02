---
title: 직사각형 위의 리만 적분
title_en: Riemann Integral on a Rectangle
aliases: [직사각형 위의 하적분, 직사각형 위의 상적분, 이중적분, 두 변수 함수의 리만 적분, Riemann integral on a rectangle, double integral, lower and upper integrals on a rectangle]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 유계함수의 하적분과 상적분을 하합의 상한과 상합의 하한으로 정의하고, 둘이 같을 때 리만 적분가능하다고 하고 그 공통값을 적분이라 한다. 두 값이 있다는 것, 다르부 합 사이에 든다는 것, 함숫값의 범위로 누르기, 가까운 분할, 차를 누르기, 상수함수, 함수의 크기 비교, 사이에 끼인 수를 함께 진술한다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, supremum-and-arithmetic, interval, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, refinement-and-darboux-sums-on-a-rectangle]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.2 소절, Definition 10.1.3 과 Proposition 10.1.6 (p.93–95); 10.1.3 소절, Definition 10.1.7, Proposition 10.1.8, Example 10.1.9 (p.95); 10.1.6 소절, Exercise 10.1.3 (p.101)"
    checked: original
    note: "하적분과 상적분은 출처 Definition 10.1.3(p.93)의 하합의 상한과 상합의 하한이고, 리만 적분가능과 적분은 Definition 10.1.7(p.95)과 같은 정의이다. 출처는 적분가능한 함수 전체를 R(R) 로 쓰는데 이 항목은 그 집합에 기호를 두지 않는다. 출처는 적분 변수를 밝힐 때 ∫_R f(x) dx, ∫_R f(x_1, …, x_n) dx_1 ⋯ dx_n, ∫_R f(x) dV, ℝ² 에서는 ∫_R f(x) dA 로 쓰고, 이 항목은 ∫_{I×J} f(x, y) d(x, y) 로 쓴다. (2)의 가운데 부등식과 (3)의 첫 줄은 출처 Proposition 10.1.6(p.94–95, (10.1))이고, 출처도 공통 세분으로 L(P, f) ≤ U(Q, f) 를 얻은 뒤 상한과 하한을 잡는다. (3)의 둘째 문장은 Proposition 10.1.8(p.95)이다. (6)은 출처 Example 10.1.9(p.95, 상수함수는 적분가능하고 적분은 cV(R))와 같은 내용이고, 확인 질문 '$[0, 3] \\times [1, 2]$ 위의 값이 $-2$인 상수함수의 적분은?'도 같은 계산이다. 출처의 직사각형은 한 변의 길이가 0 인 것도 허락하고 Exercise 10.1.3(p.101)은 그런 직사각형 위의 모든 유계함수가 적분가능하고 적분이 0 임을 보이라고 묻는다. 이 항목은 a < b, c < d 로만 둔다. 예시 '두 변수의 합의 다르부 합으로 누른 범위'의 f(x, y) = x + y 는 아래 Trench 메모의 Example 7.1.2 와 같은 함수이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.2 와 그 뒤 문단들, trench_real_analysis.tex:31357–31401; Theorem 7.1.3, trench_real_analysis.tex:31532–31535; Example 7.1.2, trench_real_analysis.tex:31692–31770; Theorem 7.1.8, Theorem 7.1.10, Theorem 7.1.11, trench_real_analysis.tex:31919–31993"
    checked: original
    note: "Trench 는 직사각형 위의 리만 적분을 Definition 7.1.2 에서 리만 합과 분할의 노름 ‖P‖ 로 정의하고, 하적분·상적분과의 관계는 Theorem 7.1.8, 7.1.10, 7.1.11 로 둔다. 앞의 두 정리의 증명은 연습문제 7.1.9, 7.1.11 로 남기고, Theorem 7.1.11 은 그 두 정리에서 나온다고 적는다. 이 항목은 다르부 합으로 정의하고 리만 합을 쓰지 않는다. Definition 7.1.2 뒤 문단(줄 31377–31383)은 퇴화한 직사각형 위의 적분은 0 이라고 적고(연습문제 7.1.1) 그 뒤로 직사각형은 퇴화하지 않은 것을 뜻한다고 정하는데, 이 항목의 a < b, c < d 와 같은 제한이다. 그다음 문단(줄 31385–31394)은 n = 2 일 때 적분을 ∫_R f(x, y) d(x, y) 로도 쓴다고 적고, 이 항목의 ∫_{I×J} f(x, y) d(x, y) 와 같은 꼴이다. Theorem 7.1.3 은 유계가 아닌 함수는 적분가능하지 않다는 것이고, 이 항목에서는 정의에 유계를 넣어 두었다. 반례 '유계가 아닌 함수'는 그 정리가 말하는 경우의 한 예이다. Example 7.1.2 는 [a, b] × [c, d] 위의 x + y 의 하적분과 상적분이 같은 수 I 임을 다르부 합으로 보인다. 예시 '두 변수의 합의 다르부 합으로 누른 범위'는 같은 함수를 [0, 1] × [0, 1] 에서 한 분할로 누른 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(최대·최소점 없는 연속함수 적분가능성, 퇴화 직사각형 배제의 메모). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할, 세분과 공통 세분은 [[partition-of-a-rectangle]]의 것이고, $I \times J$ 위의 함수와 그 유계, 직사각형 위의 다르부 합 $L(P, Q, f)$, $U(P, Q, f)$와 $m_{i,j}$, $M_{i,j}$는 [[darboux-sums-on-a-rectangle]]의 것이다. 상한 $\sup$, 하한 $\inf$는 [[upper-bound-and-supremum]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이다.

**하합의 집합과 상합의 집합.** $f : I \times J \to \mathbb{R}$가 유계일 때, 실수 $t$ 가운데 "$t = L(P, Q, f)$인 $I \times J$의 분할 $(P, Q)$가 있다"를 만족하는 것 전체의 집합을 $\{L(P, Q, f) : (P, Q)\text{는 } I \times J\text{의 분할}\}$로 쓴다. $\{U(P, Q, f) : (P, Q)\text{는 } I \times J\text{의 분할}\}$도 같은 뜻이다.

**하적분과 상적분.** $f : I \times J \to \mathbb{R}$가 유계일 때
$$
\begin{aligned}
&\underline{\int_{I \times J}} f = \sup\{L(P, Q, f) : \\
&\qquad (P, Q)\text{는 } I \times J\text{의 분할}\}, \\
&\overline{\int_{I \times J}} f = \inf\{U(P, Q, f) : \\
&\qquad (P, Q)\text{는 } I \times J\text{의 분할}\}
\end{aligned}
$$
을 각각 $f$의 $I \times J$ 위의 **하적분**(lower integral)과 **상적분**(upper integral)이라 한다(아래 (1)에 의해 둘 다 있다). $f$가 유계가 아니면 정의하지 않는다.

**리만 적분.** $f : I \times J \to \mathbb{R}$가 **리만 적분가능**(Riemann integrable)인 것은 정확히 $f$가 유계이고 $\underline{\int_{I \times J}} f = \overline{\int_{I \times J}} f$일 때이다. 줄여서 **적분가능**이라고도 한다. 이때 그 공통값을 $f$의 $I \times J$ 위의 **리만 적분**(Riemann integral), 줄여서 **적분**이라 하고 $\int_{I \times J} f$로 쓴다. $f$가 적분가능하지 않으면 이 기호를 쓰지 않는다. 유계가 아닌 함수는 적분가능하지 않다.

**적분 변수.** $\int_{I \times J} f$를 $\int_{I \times J} f(x, y)\,d(x, y)$로도 쓴다. 글자 $x$, $y$와 $d(x, y)$는 이 기호 안에서만 쓰는 이름이다. $I \times J$의 각 점 $(x, y)$에서 정해지는 식을 써서 "$\int_{I \times J} (x, y\text{에 대한 식})\,d(x, y)$"라 쓰면, $(x, y)$에서의 값이 그 식이 되게 정한 함수 $I \times J \to \mathbb{R}$의 적분을 뜻한다. 이 기호는 아래첨자가 곱집합 $I \times J$이고 $d\mu$가 없으므로, 르베그 적분과 측도론 강의의 $\int_{[a, b]} g$, $\int_A f\,d\mu$와 다른 기호이다.

다음이 성립한다. (1)–(5)에서 $f : I \times J \to \mathbb{R}$는 유계이다. $I \times J$의 넓이를 $(b - a)(d - c)$로 쓴다.

1. (존재) 두 집합 $\{L(P, Q, f) : (P, Q)\text{는 } I \times J\text{의 분할}\}$과 $\{U(P, Q, f) : (P, Q)\text{는 } I \times J\text{의 분할}\}$은 공집합이 아니고 유계이다. 따라서 하적분과 상적분이 있다.
2. (다르부 합 사이) $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{aligned}
   L(P, Q, f) &\le \underline{\int_{I \times J}} f \\
   &\le \overline{\int_{I \times J}} f \\
   &\le U(P, Q, f)
   \end{aligned}
   $$
   이다. $f$가 적분가능하면 모든 분할에서 $L(P, Q, f) \le \int_{I \times J} f \le U(P, Q, f)$이다.
3. (값의 범위로 누르기) 실수 $m$, $M$이 $I \times J$의 모든 점 $p$에서 $m \le f(p) \le M$을 만족하면
   $$
   \begin{aligned}
   &m(b - a)(d - c) \\
   &\quad \le \underline{\int_{I \times J}} f \le \overline{\int_{I \times J}} f \\
   &\quad \le M(b - a)(d - c)
   \end{aligned}
   $$
   이다. $f$가 적분가능하면 $m(b - a)(d - c) \le \int_{I \times J} f \le M(b - a)(d - c)$이고, 실수 $\beta$가 모든 점에서 $|f(p)| \le \beta$를 만족하면 $\bigl|\int_{I \times J} f\bigr| \le \beta(b - a)(d - c)$이다.
4. (가까운 분할) 모든 양수 $\varepsilon$에 대하여 $\underline{\int_{I \times J}} f - \varepsilon < L(P_1, Q_1, f)$인 $I \times J$의 분할 $(P_1, Q_1)$과 $U(P_2, Q_2, f) < \overline{\int_{I \times J}} f + \varepsilon$인 $I \times J$의 분할 $(P_2, Q_2)$가 있다. 또 $(R, S)$가 $(P_1 \cup P_2, Q_1 \cup Q_2)$의 세분이면 $(R, S)$ 하나에서 두 부등식 $\underline{\int_{I \times J}} f - \varepsilon < L(R, S, f)$와 $U(R, S, f) < \overline{\int_{I \times J}} f + \varepsilon$이 함께 성립한다. 특히 $(R, S) = (P_1 \cup P_2, Q_1 \cup Q_2)$로 둘 수 있다.
5. (차를 누르기) $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{aligned}
   0 &\le \overline{\int_{I \times J}} f - \underline{\int_{I \times J}} f \\
   &\le U(P, Q, f) - L(P, Q, f)
   \end{aligned}
   $$
   이다.
6. (상수함수) $f$가 값이 $k$인 상수함수이면 $f$는 적분가능하고 $\int_{I \times J} f = k(b - a)(d - c)$이다.
7. (함수의 크기 비교) $f, g : I \times J \to \mathbb{R}$가 유계이고 $I \times J$의 모든 점 $p$에서 $f(p) \le g(p)$이면, 모든 분할 $(P, Q)$에서 $L(P, Q, f) \le L(P, Q, g)$이고 $U(P, Q, f) \le U(P, Q, g)$이며
   $$
   \begin{gathered}
   \underline{\int_{I \times J}} f \le \underline{\int_{I \times J}} g, \\
   \overline{\int_{I \times J}} f \le \overline{\int_{I \times J}} g
   \end{gathered}
   $$
   이다.
8. (사이에 끼인 수) $f : I \times J \to \mathbb{R}$가 적분가능하고 실수 $r$이 $I \times J$의 모든 분할 $(P, Q)$에서 $L(P, Q, f) \le r \le U(P, Q, f)$를 만족하면 $r = \int_{I \times J} f$이다.
:::

:::english
Partitions of $I \times J$, refinements and common refinements are those of the entry on partitions of a rectangle; functions on $I \times J$ and their boundedness, the Darboux sums $L(P, Q, f)$, $U(P, Q, f)$ on a rectangle and $m_{i,j}$, $M_{i,j}$ are those of the entry on Darboux sums on a rectangle. The supremum $\sup$ and infimum $\inf$ are those of the entry on upper bounds and suprema. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, and $I = [a, b]$, $J = [c, d]$.

**The set of lower sums and the set of upper sums.** For a bounded $f : I \times J \to \mathbb{R}$, the set of all real numbers $t$ such that "there is a partition $(P, Q)$ of $I \times J$ with $t = L(P, Q, f)$" is written $\{L(P, Q, f) : (P, Q) \text{ a partition of } I \times J\}$. The set $\{U(P, Q, f) : (P, Q) \text{ a partition of } I \times J\}$ has the same meaning.

**Lower and upper integrals.** For a bounded $f : I \times J \to \mathbb{R}$, the numbers
$$
\begin{aligned}
&\underline{\int_{I \times J}} f = \sup\{L(P, Q, f) : \\
&\qquad (P, Q) \text{ a partition of } I \times J\}, \\
&\overline{\int_{I \times J}} f = \inf\{U(P, Q, f) : \\
&\qquad (P, Q) \text{ a partition of } I \times J\}
\end{aligned}
$$
are called the **lower integral** and the **upper integral** of $f$ over $I \times J$ (both exist by item (1) below). If $f$ is not bounded they are not defined.

**The Riemann integral.** A function $f : I \times J \to \mathbb{R}$ is **Riemann integrable** exactly when $f$ is bounded and $\underline{\int_{I \times J}} f = \overline{\int_{I \times J}} f$; for short, **integrable**. The common value is then called the **Riemann integral**, or **integral**, of $f$ over $I \times J$ and is written $\int_{I \times J} f$. If $f$ is not integrable, this symbol is not used. A function that is not bounded is not integrable.

**Variables of integration.** $\int_{I \times J} f$ is also written $\int_{I \times J} f(x, y)\,d(x, y)$. The letters $x$, $y$ and $d(x, y)$ are names used only inside the symbol. Writing "$\int_{I \times J} (\text{an expression in } x, y)\,d(x, y)$" with an expression defined at each point $(x, y)$ of $I \times J$ means the integral of the function $I \times J \to \mathbb{R}$ whose value at $(x, y)$ is that expression. Since its subscript is the Cartesian product $I \times J$ and it has no $d\mu$, this symbol is different from the symbols $\int_{[a, b]} g$ and $\int_A f\,d\mu$ of the course on Lebesgue integration and measure theory.

The following hold. In (1)–(5), $f : I \times J \to \mathbb{R}$ is bounded. The area of $I \times J$ is written $(b - a)(d - c)$.

1. (Existence) The two sets $\{L(P, Q, f) : (P, Q) \text{ a partition of } I \times J\}$ and $\{U(P, Q, f) : (P, Q) \text{ a partition of } I \times J\}$ are nonempty and bounded. Hence the lower and upper integrals exist.
2. (Between Darboux sums) For every partition $(P, Q)$ of $I \times J$,
   $$
   \begin{aligned}
   L(P, Q, f) &\le \underline{\int_{I \times J}} f \\
   &\le \overline{\int_{I \times J}} f \\
   &\le U(P, Q, f) .
   \end{aligned}
   $$
   If $f$ is integrable, then $L(P, Q, f) \le \int_{I \times J} f \le U(P, Q, f)$ for every partition.
3. (Bounding by the range of values) If real numbers $m$, $M$ satisfy $m \le f(p) \le M$ at every point $p$ of $I \times J$, then
   $$
   \begin{aligned}
   &m(b - a)(d - c) \\
   &\quad \le \underline{\int_{I \times J}} f \le \overline{\int_{I \times J}} f \\
   &\quad \le M(b - a)(d - c) .
   \end{aligned}
   $$
   If $f$ is integrable, then $m(b - a)(d - c) \le \int_{I \times J} f \le M(b - a)(d - c)$, and if a real number $\beta$ satisfies $|f(p)| \le \beta$ at every point, then $\bigl|\int_{I \times J} f\bigr| \le \beta(b - a)(d - c)$.
4. (Nearby partitions) For every positive $\varepsilon$ there are a partition $(P_1, Q_1)$ of $I \times J$ with $\underline{\int_{I \times J}} f - \varepsilon < L(P_1, Q_1, f)$ and a partition $(P_2, Q_2)$ of $I \times J$ with $U(P_2, Q_2, f) < \overline{\int_{I \times J}} f + \varepsilon$. Moreover, if $(R, S)$ is a refinement of $(P_1 \cup P_2, Q_1 \cup Q_2)$, then both inequalities $\underline{\int_{I \times J}} f - \varepsilon < L(R, S, f)$ and $U(R, S, f) < \overline{\int_{I \times J}} f + \varepsilon$ hold for the single partition $(R, S)$. In particular one may take $(R, S) = (P_1 \cup P_2, Q_1 \cup Q_2)$.
5. (Bounding the difference) For every partition $(P, Q)$ of $I \times J$,
   $$
   \begin{aligned}
   0 &\le \overline{\int_{I \times J}} f - \underline{\int_{I \times J}} f \\
   &\le U(P, Q, f) - L(P, Q, f) .
   \end{aligned}
   $$
6. (Constant functions) If $f$ is the constant function with value $k$, then $f$ is integrable and $\int_{I \times J} f = k(b - a)(d - c)$.
7. (Comparing functions) If $f, g : I \times J \to \mathbb{R}$ are bounded and $f(p) \le g(p)$ at every point $p$ of $I \times J$, then $L(P, Q, f) \le L(P, Q, g)$ and $U(P, Q, f) \le U(P, Q, g)$ for every partition $(P, Q)$, and
   $$
   \begin{gathered}
   \underline{\int_{I \times J}} f \le \underline{\int_{I \times J}} g, \\
   \overline{\int_{I \times J}} f \le \overline{\int_{I \times J}} g .
   \end{gathered}
   $$
8. (A number squeezed between) If $f : I \times J \to \mathbb{R}$ is integrable and a real number $r$ satisfies $L(P, Q, f) \le r \le U(P, Q, f)$ for every partition $(P, Q)$ of $I \times J$, then $r = \int_{I \times J} f$.
:::

## 직관

하합은 그래프 아래로 들어가는 상자들의 부피의 합이고 상합은 그래프를 덮는 상자들의 부피의 합이었습니다. 분할을 바꾸어 가며 하합을 모은 집합의 상한, 곧 "아래에서 다가갈 수 있는 가장 큰 값"이 하적분이고, 상합의 하한이 상적분입니다. 두 값이 같으면 아래에서 다가가는 값과 위에서 다가가는 값이 한 수로 모이므로 그 수를 적분이라 부릅니다. 리만 적분 강의가 닫힌구간 위에서 한 일과 순서가 같고, 크게 다른 것은 분할이 두 구간의 분할의 순서쌍이라는 점입니다.

(4)는 상한과 하한의 정의를 분할에 대한 말로 옮긴 것입니다. 하적분보다 조금 작은 수를 넘는 하합을 주는 분할이 있고, 상적분보다 조금 큰 수보다 작은 상합을 주는 분할이 있으며, 두 분할을 함께 세분하면 한 분할에서 두 가지가 함께 성립합니다. 다음 항목의 적분가능성 판정과 뒤 단원의 반복 적분이 이 꼴을 씁니다.

## 증명

:::idea
(1)과 (2)는 [[refinement-and-darboux-sums-on-a-rectangle|직사각형의 세분과 다르부 합]]의 (2), 곧 아무 두 분할에서 한쪽의 하합이 다른 쪽의 상합 이하라는 것을 집합의 상한·하한에 쓴 것이다. 나머지는 상한·하한의 정의와 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 성질로 나온다.
:::

:::hint
(2)의 가운데 부등식: 하합의 집합의 모든 원소가 상합의 집합의 모든 원소 이하이다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (5)를 쓴다.
:::

:::hint
(7)의 하적분: $L(P, Q, f) \le L(P, Q, g) \le \underline{\int_{I \times J}} g$이므로 $\underline{\int_{I \times J}} g$는 $f$의 하합의 집합의 상계이다.
:::

:::proof
"직사각형 분할 ($n$)", "직사각형 다르부 ($n$)", "직사각형 세분 ($n$)", "이중 ($n$)"은 각각 [[partition-of-a-rectangle]], [[darboux-sums-on-a-rectangle]], [[refinement-and-darboux-sums-on-a-rectangle]], [[finite-double-sum-of-reals]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 하합의 집합을 $\mathcal{L}_f$, 상합의 집합을 $\mathcal{U}_f$로 줄여 쓰고, 넓이 $(b - a)(d - c)$를 $A$로 쓴다. 상한과 하한의 정의는 [[upper-bound-and-supremum]]의 것이다.

**1의 증명.** 직사각형 분할 (4)에 의해 $(\{a, b\}, \{c, d\})$는 $I \times J$의 분할이므로 $L(\{a, b\}, \{c, d\}, f) \in \mathcal{L}_f$이고 $\mathcal{L}_f$는 공집합이 아니다. $\mathcal{U}_f$도 같다. 직사각형 다르부 (1)의 (i)을 $D = I \times J$에 쓰면 $m = \inf f(I \times J)$, $M = \sup f(I \times J)$가 있고 모든 점에서 $m \le f(p) \le M$이다. 직사각형 다르부 (6)에 의해 모든 분할에서 $mA \le L(P, Q, f) \le U(P, Q, f) \le MA$이므로, $mA$와 $MA$는 두 집합의 하계와 상계이다. [[least-upper-bound-property]]의 (U)에 의해 $\sup \mathcal{L}_f$가 있고, [[infimum-exists]]의 (4)에 의해 $\inf \mathcal{U}_f$가 있다.

**2의 증명.** 직사각형 세분 (2)에 의해 $\mathcal{L}_f$의 모든 원소는 $\mathcal{U}_f$의 모든 원소 이하이다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (5)에 의해 $\sup \mathcal{L}_f \le \inf \mathcal{U}_f$이다. $L(P, Q, f) \in \mathcal{L}_f$이므로 $L(P, Q, f) \le \sup \mathcal{L}_f$이고, $U(P, Q, f) \in \mathcal{U}_f$이므로 $\inf \mathcal{U}_f \le U(P, Q, f)$이다. 순서 (1)의 (v)로 이으면 사슬이 나온다. $f$가 적분가능하면 $\int_{I \times J} f$는 하적분이자 상적분이므로 둘째 문장이 나온다.

**3의 증명.** 직사각형 다르부 (6)에 의해 모든 분할에서 $mA \le L(P, Q, f)$이고 $U(P, Q, f) \le MA$이다. 분할 $(\{a, b\}, \{c, d\})$에서 $mA \le L(\{a, b\}, \{c, d\}, f) \le \underline{\int_{I \times J}} f$이다((2)). 또 $MA$는 $\mathcal{L}_f$의 상계이므로 상한의 정의에 의해 $\underline{\int_{I \times J}} f \le MA$이고, 같은 방식으로 $mA$는 $\mathcal{U}_f$의 하계이므로 $mA \le \overline{\int_{I \times J}} f$이다. 이것과 $\overline{\int_{I \times J}} f \le U(\{a, b\}, \{c, d\}, f) \le MA$, (2)의 가운데 부등식을 이으면 첫 사슬이 나온다. $f$가 적분가능하면 적분은 하적분이자 상적분이므로 둘째 문장의 첫 부분이 나온다. 모든 점에서 $|f(p)| \le \beta$이면 [[absolute-value]]의 (7)에 의해 $-\beta \le f(p) \le \beta$이므로, 방금 보인 것을 $m = -\beta$, $M = \beta$에 쓰면 (K9)에 의해 $-(\beta A) = (-\beta)A \le \int_{I \times J} f \le \beta A$이고, 같은 (7)에 의해 $\bigl|\int_{I \times J} f\bigr| \le \beta A$이다.

**4의 증명.** [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (6)에 의해 $\underline{\int_{I \times J}} f - \varepsilon < t$인 $t \in \mathcal{L}_f$가 있고, $\mathcal{L}_f$의 정의에 의해 $t = L(P_1, Q_1, f)$인 분할 $(P_1, Q_1)$이 있다. 같은 (6)의 하한 쪽에 의해 $U(P_2, Q_2, f) < \overline{\int_{I \times J}} f + \varepsilon$인 분할 $(P_2, Q_2)$가 있다. 직사각형 분할 (5)의 (ii)에 의해 $(P_1 \cup P_2, Q_1 \cup Q_2)$는 $(P_1, Q_1)$과 $(P_2, Q_2)$의 공통 세분이고, $(R, S)$가 그 세분이면 직사각형 분할 (5)의 (i)(추이)에 의해 $(R, S)$는 $(P_1, Q_1)$과 $(P_2, Q_2)$의 세분이다. 직사각형 세분 (1)에 의해 $L(P_1, Q_1, f) \le L(R, S, f)$이고 $U(R, S, f) \le U(P_2, Q_2, f)$이므로, 순서 (1)의 (v)에 의해 두 부등식이 $(R, S)$에서 성립한다. 같은 (5)의 (i)에 의해 $(P_1 \cup P_2, Q_1 \cup Q_2)$는 자기 자신의 세분이다.

**5의 증명.** (2)의 가운데 부등식과 순서 (3)의 (i)에 의해 $0 \le \overline{\int_{I \times J}} f - \underline{\int_{I \times J}} f$이다. (2)에 의해 $\overline{\int_{I \times J}} f \le U(P, Q, f)$이고 $L(P, Q, f) \le \underline{\int_{I \times J}} f$이므로, 순서 (3)의 (iii)과 (2)의 (iii)에 의해 둘째 부등식이 나온다.

**6의 증명.** 상수함수 $f$는 $f(I \times J) = \{k\}$이므로 $k$를 상계로, $k$를 하계로 가져 유계이다. 직사각형 다르부 (9)에 의해 모든 분할에서 $L(P, Q, f) = U(P, Q, f) = kA$이므로 $\mathcal{L}_f = \mathcal{U}_f = \{kA\}$이고, [[upper-bound-and-supremum]]의 (2)에 의해 $\sup \mathcal{L}_f = \inf \mathcal{U}_f = kA$이다.

**7의 증명.** 분할의 $(i, j)$번째 작은 직사각형을 $D$로 두고 직사각형 다르부 (2)의 (iii)을 쓰면 $m_{i,j}(f) \le m_{i,j}(g)$이고 $M_{i,j}(f) \le M_{i,j}(g)$이다. 직사각형 분할 (1)에 의해 넓이가 양수이므로 순서 (4)의 (iii)에 의해 $m_{i,j}(f)\Delta x_i \Delta y_j \le m_{i,j}(g)\Delta x_i \Delta y_j$이고, 이중 (2)의 항별 비교에 의해 $L(P, Q, f) \le L(P, Q, g)$이다. $U$도 같다. 이어서 모든 분할에서 (2)에 의해 $L(P, Q, f) \le L(P, Q, g) \le \underline{\int_{I \times J}} g$이므로 $\underline{\int_{I \times J}} g$는 $\mathcal{L}_f$의 상계이고, 상한의 정의에 의해 $\underline{\int_{I \times J}} f \le \underline{\int_{I \times J}} g$이다. 또 $\overline{\int_{I \times J}} f \le U(P, Q, f) \le U(P, Q, g)$이므로 $\overline{\int_{I \times J}} f$는 $\mathcal{U}_g$의 하계이고, 하한의 정의에 의해 $\overline{\int_{I \times J}} f \le \overline{\int_{I \times J}} g$이다.

**8의 증명.** $r$은 $\mathcal{L}_f$의 상계이므로 $\underline{\int_{I \times J}} f \le r$이고, $\mathcal{U}_f$의 하계이므로 $r \le \overline{\int_{I \times J}} f$이다. $f$가 적분가능하므로 양 끝이 $\int_{I \times J} f$이고, 순서 (1)의 (ii)에 의해 $r = \int_{I \times J} f$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 변수의 합의 다르부 합으로 누른 범위]
$I = J = [0, 1]$ 위의 $f(x, y) = x + y$를 봅니다. 모든 점에서 $0 \le f(x, y) \le 2$이므로 (3)에 의해 하적분과 상적분은 $0$ 이상 $2$ 이하입니다. 분할 $(\{0, 1/2, 1\}, \{0, 1/2, 1\})$을 쓰면 더 좁힐 수 있습니다. 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$의 점에서 $x_{i-1} + y_{j-1} \le x + y \le x_i + y_j$이고 양 끝 값이 왼쪽 아래와 오른쪽 위 모서리에서 나오므로 이것이 최솟값과 최댓값입니다([[upper-bound-and-supremum]]의 (2)). 넷의 최솟값은 $0, 1/2, 1/2, 1$, 최댓값은 $1, 3/2, 3/2, 2$이고 넓이는 모두 $1/4$이므로
$$
\begin{gathered}
L = (0 + \tfrac{1}{2} + \tfrac{1}{2} + 1) \cdot \tfrac{1}{4} = \tfrac{1}{2}, \\
U = (1 + \tfrac{3}{2} + \tfrac{3}{2} + 2) \cdot \tfrac{1}{4} = \tfrac{3}{2}
\end{gathered}
$$
입니다. (2)에 의해 $\tfrac{1}{2} \le \underline{\int_{I \times J}} f \le \overline{\int_{I \times J}} f \le \tfrac{3}{2}$입니다. 두 값이 같은지는 이 분할 하나로는 알 수 없습니다. (5)에 의해 둘의 차는 $U - L = 1$ 이하라는 것까지만 나옵니다.
:::

:::counterexample[유계가 아닌 함수]
$[0, 1] \times [0, 1]$ 위에서 $x = 0$이면 $h(x, y) = 0$, $0 < x$이면 $h(x, y) = 1/x$인 함수는 유계가 아니므로 적분가능하지 않습니다. 실수 $\beta$가 주어지면 [[archimedean-property]]의 (1)에 의해 $\max\{\beta, 1\} < N$인 자연수 $N$이 있고, 점 $(1/N, 0)$에서 $h = N > \beta$이기 때문입니다. 그래서 어떤 $\beta$도 모든 점에서 $|h| \le \beta$를 만족하지 못하고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (1)의 (iv)에 의해 $h$는 유계가 아닙니다. 하합, 상합, 하적분, 상적분이 모두 정의되지 않습니다.
:::

## 확인 질문

:::check[$[0, 3] \times [1, 2]$ 위의 값이 $-2$인 상수함수의 적분은?]
$-6$입니다. (6)에 의해 적분은 $(-2)(3 - 0)(2 - 1) = -6$입니다. 값이 음수여도 같은 식입니다.
:::

:::check[유계인 $f$와 $I \times J$의 두 분할에서 $L(P, Q, f) = 5$이고 $U(P', Q', f) = 4$일 수 있는가?]
없습니다. (2)에 의해 $L(P, Q, f) \le \underline{\int_{I \times J}} f \le \overline{\int_{I \times J}} f \le U(P', Q', f)$이므로 $5 \le 4$가 되어 맞지 않습니다. 두 분할이 서로의 세분이 아니어도 그렇습니다.
:::
