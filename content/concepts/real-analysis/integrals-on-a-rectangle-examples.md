---
title: 직사각형 위의 적분의 예
title_en: Examples of Integrals on a Rectangle
aliases: [한 변수만의 함수의 이중적분, 일차식의 이중적분, 한 점에서만 값이 다른 함수의 이중적분, examples of double integrals, integral of a function of one variable on a rectangle]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위에서 한 변수만의 함수 g(x) 의 다르부 합, 하적분, 상적분은 g 의 것에 (d − c) 를 곱한 것이고, 적분가능한 것은 정확히 g 가 적분가능할 때이다. 이것으로 일차식 px + qy + r 의 적분을 구하고, 첫 성분이 유리수인지에 따라 1 과 0 을 갖는 함수가 적분가능하지 않다는 것과 한 점에서만 값이 다른 함수의 적분이 0 이라는 것을 보인다."
requires: [set, subset, function, cartesian-product, recursion-theorem, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, supremum-and-arithmetic, rational-and-irrational-numbers, real-valued-function, bounded-function, interval, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, lower-and-upper-integrals, riemann-integral, dirichlet-function, riemann-integral-examples, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle, integrability-criterion-on-a-rectangle, linearity-and-monotonicity-of-the-integral-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.6 소절, Exercise 10.1.5 (p.101), Exercise 10.1.11 (p.102); 10.2.1 소절의 연습문제, Exercise 10.2.7 (p.107)"
    checked: original
    note: "(1)의 적분가능성과 ∫_{I×J} f = (d − c)∫_a^b g 는 출처 Exercise 10.2.7(p.107, f(x, y) = g(x) 이고 g 가 적분가능하면 f 는 적분가능하고 적분은 (d − c)∫_a^b g)의 결론이다. 출처는 그 연습문제를 푸비니 정리의 절에 둔다. 이 항목은 푸비니 정리 없이, 직사각형 위의 다르부 합을 한 변수의 다르부 합으로 쓰는 식(darboux-sums-on-a-rectangle 의 (8))으로 보이고, g 가 유계이기만 하면 다르부 합과 하적분·상적분이 (d − c) 배라는 것까지 진술한다. (3)의 함수는 출처 Exercise 10.1.11 b)(p.102, [0, 1] × [0, 1] 위에서 x ∈ ℚ 이거나 y ∈ ℚ 이면 1, 아니면 0 인 함수가 적분가능하지 않음을 보이라)와 같은 발상이다(출처는 두 성분 가운데 하나가 유리수이면 1 로 둔다). (4)는 출처 Exercise 10.1.5(p.101, [−1, 1]ⁿ 위에서 원점에서만 1 이고 나머지에서 0 인 함수가 적분가능함을 정의로 보이고 적분을 구하라)와 같은 발상이고, 이 항목은 한 점의 첫 성분이 [a, b] 의 안쪽에 있을 때만 진술한다. 예시 '한 점에서만 값이 큰 함수'도 같은 발상이다. 확인 질문 '(3)의 함수에 값이 $2$인 상수함수를 더한 함수는 적분가능한가?'의 (3)의 함수는 Exercise 10.1.11 b) 와 같은 발상의 함수이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.1–7.1.2, trench_real_analysis.tex:31414–31770; 연습문제 7.1.2, 7.1.6, trench_real_analysis.tex:32754–32765, 32821–32834; 연습문제 7.1.30, trench_real_analysis.tex:32995–33018"
    checked: original
    note: "Trench 의 Example 7.1.1–7.1.2 는 [a, b] × [c, d] 위의 x + y 의 적분이 ((d − c)(b² − a²) + (b − a)(d² − c²))/2 라는 것을 리만 합과 다르부 합으로 구하고, 연습문제 7.1.2 a) 는 [0, 2] × [1, 3] 위의 3x + 2y 의 적분을 정의로 구하라고 묻는다. (2)의 일차식의 공식은 이 두 계산의 일반형이다. 예시 '일차식의 적분 하나'는 같은 발상의 계산이다. 연습문제 7.1.6 은 두 성분이 유리수인지 무리수인지에 따라 0, 1, 2, 3 을 갖는 함수의 상적분과 하적분을 묻고, (3)은 첫 성분만 보는 같은 발상의 함수이다. 연습문제 7.1.30 a) 는 ∫_a^b f(x) dx 가 있으면 R = [a, b] × [c, d] 위에서 ∫_R f(x) d(x, y) 가 있음을 보이라고 묻는데, 이것은 (1)의 적분가능성의 한 방향이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(최대·최소점 없는 연속함수 적분가능성, 퇴화 직사각형 배제의 메모). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할은 [[partition-of-a-rectangle]]의 것이고, 직사각형 위의 다르부 합은 [[darboux-sums-on-a-rectangle]]의 것이며, 하적분, 상적분, 리만 적분가능과 $\int_{I \times J} f$는 [[riemann-integral-on-a-rectangle]]의 것이다. 구간 위의 실함수의 다르부 합, 하적분 $\underline{\int_a^b} g$, 상적분 $\overline{\int_a^b} g$, 적분 $\int_a^b g$는 [[darboux-sums]], [[lower-and-upper-integrals]], [[riemann-integral]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이다.

1. (한 변수만의 함수) $g : [a, b] \to \mathbb{R}$가 유계이고 $f : I \times J \to \mathbb{R}$가 $f(x, y) = g(x)$로 정한 함수이면, $f$는 유계이고 $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{gathered}
   L(P, Q, f) = (d - c)\,L(P, g), \\
   U(P, Q, f) = (d - c)\,U(P, g)
   \end{gathered}
   $$
   이며, $\underline{\int_{I \times J}} f = (d - c) \underline{\int_a^b} g$이고 $\overline{\int_{I \times J}} f = (d - c) \overline{\int_a^b} g$이다. 따라서 $f$가 적분가능한 것은 정확히 $g$가 적분가능할 때이고, 그때 $\int_{I \times J} f = (d - c) \int_a^b g$이다. 같은 방식으로 $h : [c, d] \to \mathbb{R}$가 유계이고 $f(x, y) = h(y)$이면 $L(P, Q, f) = (b - a)\,L(Q, h)$, $U(P, Q, f) = (b - a)\,U(Q, h)$이고, $f$가 적분가능한 것은 정확히 $h$가 적분가능할 때이며, 그때 $\int_{I \times J} f = (b - a) \int_c^d h$이다.
2. (일차식) 실수 $p$, $q$, $r$에 대하여
   $$
   \begin{aligned}
   &\int_{I \times J} (px + qy + r)\,d(x, y) \\
   &\quad = \frac{p\,(b^2 - a^2)(d - c)}{2} \\
   &\qquad + \frac{q\,(d^2 - c^2)(b - a)}{2} \\
   &\qquad + r\,(b - a)(d - c)
   \end{aligned}
   $$
   이다. 왼쪽의 함수는 적분가능하다.
3. (첫 성분이 유리수인지로 정한 함수) $x$가 유리수이면 $f(x, y) = 1$, 무리수이면 $f(x, y) = 0$으로 정한 $f : I \times J \to \mathbb{R}$는 유계이고, 모든 분할에서 $L(P, Q, f) = 0$, $U(P, Q, f) = (b - a)(d - c)$이며, $\underline{\int_{I \times J}} f = 0 < (b - a)(d - c) = \overline{\int_{I \times J}} f$이다. 따라서 $f$는 적분가능하지 않다.
4. (한 점에서만 값이 다른 함수) $a < x_0 < b$, $y_0 \in J$이고 $k$가 실수일 때, $f(x_0, y_0) = k$이고 그 밖의 점에서 $f(x, y) = 0$으로 정한 $f : I \times J \to \mathbb{R}$는 적분가능하고 $\int_{I \times J} f = 0$이다.
:::

:::english
Partitions of $I \times J$ are those of the entry on partitions of a rectangle, Darboux sums on a rectangle are those of the entry on them, and lower and upper integrals, Riemann integrability and $\int_{I \times J} f$ are those of the entry on the Riemann integral on a rectangle. Darboux sums, the lower integral $\underline{\int_a^b} g$, the upper integral $\overline{\int_a^b} g$ and the integral $\int_a^b g$ of a real-valued function on an interval are those of the entries on Darboux sums, lower and upper integrals and the Riemann integral. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, and $I = [a, b]$, $J = [c, d]$.

1. (Functions of one variable) If $g : [a, b] \to \mathbb{R}$ is bounded and $f : I \times J \to \mathbb{R}$ is defined by $f(x, y) = g(x)$, then $f$ is bounded, for every partition $(P, Q)$ of $I \times J$
   $$
   \begin{gathered}
   L(P, Q, f) = (d - c)\,L(P, g), \\
   U(P, Q, f) = (d - c)\,U(P, g),
   \end{gathered}
   $$
   and $\underline{\int_{I \times J}} f = (d - c) \underline{\int_a^b} g$, $\overline{\int_{I \times J}} f = (d - c) \overline{\int_a^b} g$. Hence $f$ is integrable exactly when $g$ is integrable, and then $\int_{I \times J} f = (d - c) \int_a^b g$. In the same way, if $h : [c, d] \to \mathbb{R}$ is bounded and $f(x, y) = h(y)$, then $L(P, Q, f) = (b - a)\,L(Q, h)$, $U(P, Q, f) = (b - a)\,U(Q, h)$, $f$ is integrable exactly when $h$ is integrable, and then $\int_{I \times J} f = (b - a) \int_c^d h$.
2. (Linear expressions) For real numbers $p$, $q$, $r$,
   $$
   \begin{aligned}
   &\int_{I \times J} (px + qy + r)\,d(x, y) \\
   &\quad = \frac{p\,(b^2 - a^2)(d - c)}{2} \\
   &\qquad + \frac{q\,(d^2 - c^2)(b - a)}{2} \\
   &\qquad + r\,(b - a)(d - c) .
   \end{aligned}
   $$
   The function on the left is integrable.
3. (A function determined by whether the first coordinate is rational) The function $f : I \times J \to \mathbb{R}$ defined by $f(x, y) = 1$ if $x$ is rational and $f(x, y) = 0$ if $x$ is irrational is bounded, $L(P, Q, f) = 0$ and $U(P, Q, f) = (b - a)(d - c)$ for every partition, and $\underline{\int_{I \times J}} f = 0 < (b - a)(d - c) = \overline{\int_{I \times J}} f$. Hence $f$ is not integrable.
4. (A function differing from $0$ at one point) If $a < x_0 < b$, $y_0 \in J$ and $k$ is a real number, then the function $f : I \times J \to \mathbb{R}$ defined by $f(x_0, y_0) = k$ and $f(x, y) = 0$ at the other points is integrable and $\int_{I \times J} f = 0$.
:::

## 직관

$f(x, y) = g(x)$이면 $f$의 그래프는 $g$의 그래프를 $y$ 방향으로 $d - c$만큼 끌어 만든 판입니다. 그 아래의 부피는 $g$의 그래프 아래의 넓이에 폭 $d - c$를 곱한 것일 것이고, (1)이 그것을 다르부 합의 수준에서 말합니다. 세로 선분 $\{x\} \times [y_{j-1}, y_j]$ 위에서 $f$는 값이 $g(x)$ 하나뿐이므로, 가로 띠마다 1차원의 다르부 합 $L(P, g)$가 그대로 나오고 띠의 폭을 곱해 더하면 $(d - c)L(P, g)$가 됩니다.

(3)과 (4)는 한 점이나 한 선분 위의 값이 적분에 미치는 정도가 다르다는 것을 보여 줍니다. 값이 $0$인 함수를 첫 성분이 $[a, b]$의 안쪽인 한 점에서만 바꾸면, 상적분과 하적분이 모두 $0$에 머물러 적분이 $0$ 그대로입니다((4)). 반면 (3)의 함수는 어느 작은 직사각형에서도 $0$과 $1$을 모두 가지므로 하합과 상합이 늘 멀리 떨어져 있습니다.

## 증명

:::idea
(1)은 $\{x\} \times [y_{j-1}, y_j]$ 위의 $f$의 값이 $g(x)$ 하나뿐이어서 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (8)의 $\varphi_j$, $\Phi_j$가 모두 $g$라는 것에서 나온다. (2)는 (1)과 적분의 선형성, (3)은 (1)과 디리클레 함수이다. (4)는 $f$를 한 점에서만 값이 $|k|$인 한 변수만의 함수와 그 $-1$배 사이에 끼운다.
:::

:::hint
(1)의 하적분: 하합의 집합 $\{L(P, Q, f)\}$는 1차원 하합의 집합 $\{L(P, g)\}$를 $d - c$배 한 것이다. $Q$는 아무것이나 써도 같은 값이 나온다.
:::

:::hint
(4): $x = x_0$이면 $\theta(x) = 1$, 아니면 $0$인 $\theta$로 $\Theta(x, y) = \theta(x)$를 두면 모든 점에서 $-|k|\Theta \le f \le |k|\Theta$이다. $|k|\Theta$는 적분가능하고 적분이 $0$이다.
:::

:::proof
"직사각형 다르부 ($n$)", "적분 ($n$)", "직사각형 판정 ($n$)", "선형 단조 ($n$)"은 각각 [[darboux-sums-on-a-rectangle]], [[riemann-integral-on-a-rectangle]], [[integrability-criterion-on-a-rectangle]], [[linearity-and-monotonicity-of-the-integral-on-a-rectangle]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 함수 $h$의 2차원 하합·상합의 집합을 $\mathcal{L}_h$, $\mathcal{U}_h$로, $[a, b]$ 위의 함수 $g$의 1차원 하합·상합의 집합 $\{L(P, g) : P\text{는 } [a, b]\text{의 분할}\}$, $\{U(P, g) : \dots\}$를 $\mathcal{L}^1_g$, $\mathcal{U}^1_g$로 줄여 쓴다.

**1의 증명.** $f$는 [[recursion-theorem|재귀 정리]]의 (1)로 정한 함수이다(곱집합의 각 점 $(x, y)$에서 실수 $g(x)$가 정해진다). [[bounded-function]]의 정의에 의해 모든 $x$에서 $|g(x)| \le \beta$인 실수 $\beta$가 있고, 그러면 모든 점에서 $|f(x, y)| \le \beta$이므로 직사각형 다르부 (1)의 (iv)에 의해 $f$는 유계이다.

$(P, Q)$를 분할이라 하고 $Q$의 점을 $y_0, \dots, y_m$이라 하자. $x \in [a, b]$이고 $1 \le j \le m$이면, $[y_{j-1}, y_j]$는 공집합이 아니므로 $f(\{x\} \times [y_{j-1}, y_j]) = \{g(x)\}$이고, 이 집합의 하한과 상한은 $g(x)$이다([[upper-bound-and-supremum]]의 (2)). 곧 직사각형 다르부 (8)의 $\varphi_j$, $\Phi_j$는 모든 점에서 $g$와 같은 값을 가지므로 $g$와 같은 함수이다([[real-valued-function]]의 (2)). 직사각형 다르부 (8)에 의해
$$
\begin{aligned}
L(P, Q, f) &= \sum_{j=1}^{m} L(P, g)\,\Delta y_j \\
&= L(P, g) \sum_{j=1}^{m} \Delta y_j \\
&= (d - c)\,L(P, g)
\end{aligned}
$$
이다([[linearity-and-order-of-finite-sums]]의 (1), [[partition-of-an-interval]]의 (7), (K1)). $U$도 같다.

하적분: 실수 $t$에 대하여, $t \in \mathcal{L}_f$이면 어떤 분할 $(P, Q)$에서 $t = (d - c)L(P, g)$이므로 $t \in (d - c)\mathcal{L}^1_g$이다. 거꾸로 $t = (d - c)L(P, g)$이면 분할 $(P, \{c, d\})$에서 $t = L(P, \{c, d\}, f) \in \mathcal{L}_f$이다. 따라서 $\mathcal{L}_f = (d - c)\mathcal{L}^1_g$이다. [[lower-and-upper-integrals]]의 (1)에 의해 $\mathcal{L}^1_g$는 공집합이 아니고 유계이며 $0 < d - c$이므로, [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)에 의해 $\underline{\int_{I \times J}} f = \sup \mathcal{L}_f = (d - c) \sup \mathcal{L}^1_g = (d - c)\underline{\int_a^b} g$이다. 상적분도 같은 (2)의 하한 쪽으로 같다.

적분가능: $f$와 $g$는 둘 다 유계이므로, $f$가 적분가능한 것은 정확히 $(d - c)\underline{\int_a^b} g = (d - c)\overline{\int_a^b} g$일 때이다. $d - c \ne 0$이므로 (K11)에 의해 이것은 정확히 $\underline{\int_a^b} g = \overline{\int_a^b} g$, 곧 $g$가 적분가능할 때이다([[riemann-integral]]의 정의). 그때 $\int_{I \times J} f = (d - c)\int_a^b g$이다.

$h(y)$의 경우: $P$의 점을 $x_0, \dots, x_n$이라 하면 $f([x_{i-1}, x_i] \times \{y\}) = \{h(y)\}$이므로 직사각형 다르부 (8)의 $\psi_i$, $\Psi_i$가 모두 $h$이고, 같은 (8)에 의해 $L(P, Q, f) = \sum_{i=1}^{n} L(Q, h)\Delta x_i = (b - a)L(Q, h)$이다. 나머지는 $P$와 $Q$, $[a, b]$와 $[c, d]$의 자리를 바꾸어 같은 논법을 쓴다(하적분에서는 분할 $(\{a, b\}, Q)$를 쓴다).

**2의 증명.** $u(x, y) = x$, $v(x, y) = y$로 정한 함수와 값이 $r$인 상수함수를 생각하자. [[riemann-integral-examples]]의 (1)에 의해 $[a, b]$ 위의 값이 $x$인 함수는 적분가능하고 적분은 $(b^2 - a^2)/2$이며, $[c, d]$ 위의 값이 $y$인 함수도 그렇고 적분은 $(d^2 - c^2)/2$이다. (1)에 의해 $u$, $v$는 적분가능하고 $\int_{I \times J} u = (d - c)(b^2 - a^2)/2$, $\int_{I \times J} v = (b - a)(d^2 - c^2)/2$이며, 적분 (6)에 의해 상수함수의 적분은 $r(b - a)(d - c)$이다. 모든 점에서 $px + qy + r = \bigl(p\,u(x, y) + q\,v(x, y)\bigr) + r$이므로, 선형 단조 (3)을 거듭 쓰면 왼쪽의 함수는 적분가능하고 적분은 $p\int_{I \times J} u + q\int_{I \times J} v + r(b - a)(d - c)$이다. (K…)로 정리하면 진술의 식이다.

**3의 증명.** $D$를 $[a, b]$ 위의 디리클레 함수([[dirichlet-function]])라 하면 $f(x, y) = D(x)$이다. 같은 항목의 (2)에 의해 $D$는 유계이고 (3)에 의해 $[a, b]$의 모든 분할에서 $L(P, D) = 0$, $U(P, D) = b - a$이다. (1)에 의해 $f$는 유계이고 $L(P, Q, f) = (d - c) \cdot 0 = 0$, $U(P, Q, f) = (d - c)(b - a)$이다. 같은 항목의 (4)와 (1)에 의해 $\underline{\int_{I \times J}} f = (d - c) \cdot 0 = 0$이고 $\overline{\int_{I \times J}} f = (d - c)(b - a)$이며, 이 값은 순서 (4)의 (i)에 의해 양수이다. 하적분과 상적분이 다르므로 $f$는 적분가능하지 않다.

**4의 증명.** $k = 0$이면 $f$는 값이 $0$인 상수함수이고 적분 (6)에 의해 적분가능하며 적분은 $0$이다. $k \ne 0$이라 하고 $\beta = |k|$로 두면 [[absolute-value]]의 (2)에 의해 $0 < \beta$이다. $x = x_0$이면 $\theta(x) = 1$, 아니면 $\theta(x) = 0$으로 정한 $\theta : [a, b] \to \mathbb{R}$는 [[riemann-integral-examples]]의 (4)(그 항목의 실수 $c$, $d$의 자리에 $x_0$과 $1$을 넣는다)에 의해 적분가능하고 $\int_a^b \theta = 0$이다. $\Theta(x, y) = \theta(x)$로 두면 (1)에 의해 $\Theta$는 적분가능하고 $\int_{I \times J} \Theta = (d - c) \cdot 0 = 0$이며, 선형 단조 (3)에 의해 $\beta \Theta$와 $(-\beta)\Theta$는 적분가능하고 적분이 $0$이다.

모든 점에서 $(-\beta)\Theta(x, y) \le f(x, y) \le \beta \Theta(x, y)$이다. $(x, y) = (x_0, y_0)$이면 [[absolute-value]]의 (6)에 의해 $-\beta \le k \le \beta$이고, $x = x_0$이고 $y \ne y_0$이면 $-\beta \le 0 \le \beta$이며, $x \ne x_0$이면 세 값이 모두 $0$이다. 그래서 적분 (7)과 (2)에 의해 모든 분할에서
$$
\begin{aligned}
L(P, Q, f) &\le L(P, Q, \beta \Theta) \\
&\le \int_{I \times J} \beta \Theta = 0, \\
0 = \int_{I \times J} (-\beta)\Theta &\le U(P, Q, (-\beta)\Theta) \\
&\le U(P, Q, f)
\end{aligned}
$$
이다. 양수 $\varepsilon$이 주어지면 적분 (4)를 $\beta \Theta$와 $\varepsilon/2$에 써서 $U(R, S, \beta \Theta) < \varepsilon/2$인 분할 $(R, S)$를 얻는다. 선형 단조 (1)을 $k = -1$에 쓰면 $(-1)(\beta \Theta) = (-\beta)\Theta$의 하합은 $L(R, S, (-\beta)\Theta) = -U(R, S, \beta \Theta) > -\varepsilon/2$이다((K9), 순서 (3)의 (iii)). 적분 (7)에 의해 $L(R, S, (-\beta)\Theta) \le L(R, S, f)$이고 $U(R, S, f) \le U(R, S, \beta \Theta)$이므로
$$
\begin{aligned}
&U(R, S, f) - L(R, S, f) \\
&\quad < \varepsilon/2 - (-\varepsilon/2) = \varepsilon
\end{aligned}
$$
이다(순서 (2)의 (iv), (3)의 (iii)). 또 앞의 부등식에 의해 $L(R, S, f) \le 0 \le U(R, S, f)$이다. 직사각형 판정 (4)를 $r = 0$에 쓰면 $f$는 적분가능하고 $\int_{I \times J} f = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[일차식의 적분 하나]
$I = [1, 2]$, $J = [0, 3]$에서 (2)를 $p = 2$, $q = -1$, $r = 0$에 쓰면
$$
\begin{aligned}
&\int_{I \times J} (2x - y)\,d(x, y) \\
&\quad = \frac{2 \cdot (4 - 1) \cdot 3}{2} \\
&\qquad - \frac{(9 - 0)(2 - 1)}{2} \\
&\quad = 9 - \frac{9}{2} = \frac{9}{2}
\end{aligned}
$$
입니다. 넓이가 $3$이고 $I \times J$에서 $2x - y$의 값은 $-1$부터 $4$까지이므로 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (3)의 범위 $-3 \le \tfrac{9}{2} \le 12$에 맞습니다.
:::

:::example[한 점에서만 값이 큰 함수]
$[0, 2] \times [0, 2]$에서 점 $(1, 2)$에서만 값이 $100$이고 다른 점에서 $0$인 함수는 (4)에 의해 적분가능하고 적분이 $0$입니다. $x_0 = 1$은 $0 < 1 < 2$이고, $y_0 = 2$는 $J$의 끝점이어도 됩니다. 분할 $(\{0, 2\}, \{0, 2\})$ 하나만 보면 상합은 $100 \cdot 4 = 400$이지만, 상적분이 $0$이므로 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (4)에 의해 상합이 $0$에 얼마든지 가까운 분할이 있습니다.
:::

## 확인 질문

:::check[$[0, 1] \times [0, 2]$ 위의 $f(x, y) = y$의 적분은?]
$2$입니다. (1)의 $h(y)$ 꼴을 $h(y) = y$에 쓰면 $\int_{I \times J} f = (1 - 0)\int_0^2 y\,dy = 2$이고, (2)를 $p = 0$, $q = 1$, $r = 0$에 써도 $(4 - 0)(1 - 0)/2 = 2$입니다.
:::

:::check[(3)의 함수에 값이 $2$인 상수함수를 더한 함수는 적분가능한가?]
아닙니다. 더한 함수 $F$가 적분가능하다면 [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]의 (3)에 의해 $F$에서 상수함수를 뺀 (3)의 함수도 적분가능해야 하는데, (3)에 의해 그렇지 않습니다.
:::
