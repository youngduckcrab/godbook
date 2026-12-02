---
title: 직사각형 위의 연속함수의 적분가능성
title_en: Continuous Functions on a Rectangle Are Integrable
aliases: [연속함수는 이중적분 가능하다, 닫힌 직사각형 위의 연속함수는 적분가능하다, continuous functions on a rectangle are Riemann integrable]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 연속함수는 리만 적분가능하다. 더 자세히, 모든 양수 ε 에 대하여 양수 δ 가 있어 모든 작은 직사각형의 두 변이 δ 보다 짧은 분할에서는 상합과 하합의 차가 ε 이하이다. 증명은 고른 연속과 진동의 동치로 하고 작은 직사각형마다 최대점·최소점을 고르지 않는다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, real-valued-function, bounded-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, integrability-criterion, monotone-implies-integrable, derivative-and-monotonicity, uniform-partition, metric-space, metric-space-examples, compact-metric-space-sequences, continuity-in-metric-spaces, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, continuous-function-on-a-rectangle, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, integrability-criterion-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.4 소절, 'longest side at most α' 의 정의, Proposition 10.1.14, Theorem 10.1.15 와 그 증명 (p.97–98); 10.1.6 소절, Exercise 10.1.3, Exercise 10.1.10 (p.101)"
    checked: original
    note: "(1)은 출처 Theorem 10.1.15(p.98)의 n = 2 판이다. 출처는 R 이 닫힌 유계 집합이라 콤팩트이므로 f 가 고르게 연속이라는 것(1권 Theorem 7.5.11)에서 ‖x − y‖ < δ 이면 |f(x) − f(y)| < ε/V(R) 인 δ 를 잡고, 가장 긴 변이 δ/√n 보다 짧은 분할을 잡은 뒤, 작은 직사각형마다 f 가 최댓값과 최솟값을 갖는 점 x, y 를 잡아 M_k − m_k = f(x) − f(y) < ε/V(R) 로 마친다. 이 항목은 유클리드 노름 대신 최대 거리 d′ 으로 고른 연속을 쓰므로 √n 이 나오지 않고, 최대점·최소점을 잡는 대신 진동의 동치(darboux-sums-on-a-rectangle 의 (3))로 M_{i,j} − m_{i,j} ≤ ε/((b − a)(d − c)) 를 얻는다. 그래서 결론이 '< ε' 가 아니라 '≤ ε' 이다. 출처는 한 변의 길이가 0 인 직사각형도 허락하는데 그때는 V(R) = 0 이어서 ε/V(R) 가 정해지지 않고, 그 경우의 적분가능성은 Exercise 10.1.3(p.101)이 따로 묻는다. 이 항목은 a < b, c < d 로 둔다. (2)의 '작은 직사각형의 두 변이 모두 δ 보다 짧다'는 출처 증명의 'the longest side of every subrectangle is strictly less than δ/√n'(p.98)과 같은 꼴의 조건이고, 'longest side at most α' 는 출처가 그 앞(p.97)에서 정한 말이다. 반례 '연속이 아니어도 적분가능한 함수'의 함수는 [1, 2] × [0, 1] 에서 1, 나머지에서 0 인 함수여서, 출처 Exercise 10.1.10(p.101: 닫힌 직사각형 R 위에서 1, 밖에서 0 인 함수가 닫힌 직사각형 S 위에서 적분가능함을 보이고 적분을 구하라)의 R = [1, 2] × [0, 1], S = [0, 2] × [0, 1] 인 경우와 같은 함수이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.13 과 그 증명, trench_real_analysis.tex:32012–32050; Theorem 7.1.16, trench_real_analysis.tex:32180–32187; Example 7.1.6, trench_real_analysis.tex:32285–32297; 연습문제 7.1.2, trench_real_analysis.tex:32754–32765"
    checked: original
    note: "Trench 의 Theorem 7.1.13 도 같은 정리이고, 증명은 고른 연속에서 δ 를 잡고 ‖P‖ < δ/√n 인 분할의 작은 직사각형 R_j 마다 f(X_j) = M_j, f(X′_j) = m_j 인 점을 잡는다(Theorem 5.2.12). 그 증명의 S(P) − s(P) = Σ_{j=1}^n (f(X_j) − f(X′_j))V(R_j) 는 분할이 {R_1, …, R_k} 이므로 위끝이 k 여야 하고, 다음 줄은 Σ_{j=1}^k 로 적는다. Theorem 7.1.16 은 zero content 인 집합 밖에서 연속인 유계함수가 적분가능하다는 정리이고, Example 7.1.6 은 [0, 1] × [0, 1] 위에서 선분 y = x 밖에서만 연속인 함수가 그 정리로 적분가능하다고 보인다. 반례 '연속이 아니어도 적분가능한 함수'는 선분 하나 위에서만 연속이 아닌 함수가 적분가능하다는 같은 발상이다. 확인 질문 '$[0, 1] \\times [0, 1]$ 위의 $F(x, y) = xy$는 적분가능한가?'의 함수는 연습문제 7.1.2 b)([0, 1] × [0, 1] 위의 xy 의 적분을 정의로 구하라)와 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(최대·최소점 없는 연속함수 적분가능성, 퇴화 직사각형 배제의 메모). 독립 검토 없음"
added: 2026-12-01
---

:::statement
닫힌 직사각형 $I \times J$ 위의 연속함수와 $I \times J$ 위의 최대 거리 $d'$은 [[continuous-function-on-a-rectangle]]의 것이다. $I \times J$의 분할, 작은 직사각형과 그 변의 길이 $\Delta x_i$, $\Delta y_j$는 [[partition-of-a-rectangle]]의 것이고, 직사각형 위의 다르부 합은 [[darboux-sums-on-a-rectangle]]의 것이며, 리만 적분가능은 [[riemann-integral-on-a-rectangle]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $F : I \times J \to \mathbb{R}$는 연속함수이다.

1. (적분가능) $F$는 유계이고 리만 적분가능하다.
2. (작은 직사각형이 모두 작은 분할) 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 양수 $\delta$가 있다: $I \times J$의 분할 $(P, Q)$의 모든 작은 직사각형에서 $\Delta x_i < \delta$이고 $\Delta y_j < \delta$이면 $U(P, Q, F) - L(P, Q, F) \le \varepsilon$이다.
3. (균등 분할의 쌍) 모든 양수 $\varepsilon$에 대하여 다음을 만족하는 자연수 $N$이 있다: $N \le k$인 모든 자연수 $k$에서, 분할 ($[a, b]$의 $P_k$, $[c, d]$의 $P_k$)의 $F$에 대한 상합과 하합의 차가 $\varepsilon$ 이하이다.
:::

:::english
Continuous functions on the closed rectangle $I \times J$ and the max metric $d'$ on $I \times J$ are those of the entry on continuous functions on a closed rectangle. Partitions of $I \times J$, subrectangles and their side lengths $\Delta x_i$, $\Delta y_j$ are those of the entry on partitions of a rectangle, the Darboux sums on a rectangle are those of the entry on them, and Riemann integrability is that of the entry on the Riemann integral on a rectangle. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $F : I \times J \to \mathbb{R}$ is a continuous function.

1. (Integrability) $F$ is bounded and Riemann integrable.
2. (Partitions with all subrectangles small) For every positive $\varepsilon$ there is a positive $\delta$ with the following property: if every subrectangle of a partition $(P, Q)$ of $I \times J$ has $\Delta x_i < \delta$ and $\Delta y_j < \delta$, then $U(P, Q, F) - L(P, Q, F) \le \varepsilon$.
3. (Pairs of uniform partitions) For every positive $\varepsilon$ there is a natural number $N$ such that for every natural number $k$ with $N \le k$, the difference of the upper and lower sums of $F$ for the partition ($P_k$ of $[a, b]$, $P_k$ of $[c, d]$) is at most $\varepsilon$.
:::

## 직관

연속함수는 가까운 두 점에서 값이 가깝습니다. 닫힌 직사각형 위에서는 "얼마나 가까우면 되는가"가 점에 따라 달라지지 않고 한 $\delta$로 정해지는데, 이것이 고른 연속입니다. 그러면 두 변이 모두 $\delta$보다 짧은 작은 직사각형 안의 두 점은 서로 $\delta$보다 가까우므로 값의 차가 작고, 그 작은 직사각형 위에서 천장과 바닥의 차도 작습니다. 천장과 바닥의 차에 넓이를 곱해 더한 것이 상합과 하합의 차이므로 그것도 작아집니다.

천장과 바닥의 차를 재려고 천장에 닿는 점과 바닥에 닿는 점을 찾을 필요는 없습니다. "모든 두 점에서 값의 차가 $r$ 이하"이면 "천장 − 바닥 ≤ $r$"이라는 동치([[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (3))가 그 일을 대신합니다. 다만 두 점의 값의 차가 $r$보다 작다는 것에서는 천장 − 바닥이 $r$ 이하라는 것만 나오므로, (2)의 결론은 등호를 품은 "$\varepsilon$ 이하"입니다.

## 증명

:::idea
$(I \times J, d')$이 콤팩트 거리공간이므로 $F$는 고르게 연속이다. $\varepsilon$을 넓이로 나눈 수에 대한 $\delta$를 잡으면, 두 변이 $\delta$보다 짧은 작은 직사각형의 두 점은 $d'$으로 $\delta$보다 가까우므로 진동의 동치로 천장 − 바닥이 그 수 이하이고, 이중 합으로 $U - L \le \varepsilon$이다.
:::

:::hint
같은 작은 직사각형의 두 점 $(x, y)$, $(x', y')$은 $|x - x'| \le \Delta x_i$, $|y - y'| \le \Delta y_j$를 만족한다([[partition-of-a-rectangle|직사각형의 분할]]의 (7)). $d'$은 두 좌표의 차의 절댓값 가운데 큰 쪽이다.
:::

:::hint
(1)은 (2)와 [[partition-of-a-rectangle|직사각형의 분할]]의 (6)으로 두 변이 짧은 분할을 하나 얻고 [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (5)를 쓴다.
:::

:::proof
"직사각형 분할 ($n$)", "직사각형 다르부 ($n$)", "이중 ($n$)", "직사각형 판정 ($n$)", "직사각형 연속 ($n$)"은 각각 [[partition-of-a-rectangle]], [[darboux-sums-on-a-rectangle]], [[finite-double-sum-of-reals]], [[integrability-criterion-on-a-rectangle]], [[continuous-function-on-a-rectangle]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. 넓이 $(b - a)(d - c)$를 $A$로 쓴다. $0 < b - a$, $0 < d - c$이므로 [[order-properties-of-reals]]의 (4)의 (i)과 (K9)에 의해 $0 < A$이다. (K…)는 [[real-number-arithmetic]]의 진술이다.

**유계.** 직사각형 연속 (3)에 의해 모든 점에서 $|F(p)| \le \beta$인 실수 $\beta$가 있으므로 직사각형 다르부 (1)의 (iv)에 의해 $F$는 유계이다.

**고른 연속.** [[metric-space-examples]]의 (5)와 (3)에 의해 $d'$은 $I \times J$의 점 $p = (x, y)$, $q = (x', y')$에서 $d'(p, q) = \max\{|x - x'|, |y - y'|\}$인 거리이다. 직사각형 연속 (1)에 의해 $I \times J$의 위상은 $(I \times J, d')$의 거리위상이고, 직사각형 연속 (3)에 의해 그 위상으로 콤팩트 공간이므로 [[compact-metric-space-sequences]]의 머리의 뜻으로 거리공간 $(I \times J, d')$은 콤팩트이다. $F$는 그 위상에서 $\mathbb{R}$의 보통 위상으로 가는 연속함수이므로, [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 고른 연속]]의 (1)에 의해 $F : (I \times J, d') \to (\mathbb{R}, d)$는 [[uniformly-continuous-map]]의 뜻으로 고르게 연속이다.

**2의 증명.** 양수 $\varepsilon$이 주어지면 [[order-properties-of-reals]]의 (6)의 (i)과 (4)의 (i)에 의해 $\eta = \varepsilon A^{-1}$은 양수이다. 고른 연속에 의해 $d'(p, q) < \delta$인 $I \times J$의 모든 점 $p$, $q$에서 $|F(p) - F(q)| < \eta$인 양수 $\delta$가 있다. $(P, Q)$가 모든 작은 직사각형에서 $\Delta x_i < \delta$, $\Delta y_j < \delta$인 분할이라 하고, $(i, j)$번째 작은 직사각형을 $R_{i,j}$라 하자. $p = (x, y)$와 $q = (x', y')$이 $R_{i,j}$의 점이면 직사각형 분할 (7)과 순서 (1)의 (v)에 의해 $|x - x'| \le \Delta x_i < \delta$이고 $|y - y'| \le \Delta y_j < \delta$이다. [[absolute-value]]의 (10)에 의해 $d'(p, q)$는 이 둘 가운데 하나이므로 $d'(p, q) < \delta$이고, $|F(p) - F(q)| < \eta$이다. 따라서 $R_{i,j}$의 모든 두 점에서 $|F(p) - F(q)| \le \eta$이고, 직사각형 다르부 (3)을 $D = R_{i,j}$에 쓰면 $M_{i,j} - m_{i,j} \le \eta$이다. 넓이가 양수이므로(직사각형 분할 (1)) 순서 (4)의 (iii)에 의해 $(M_{i,j} - m_{i,j})\Delta x_i \Delta y_j \le \eta\,\Delta x_i \Delta y_j$이고, 직사각형 다르부 (7), 이중 (2)의 항별 비교와 선형성, 직사각형 분할 (3)에 의해
$$
\begin{aligned}
&U(P, Q, F) - L(P, Q, F) \\
&\quad \le \eta \sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \Delta y_j \\
&\quad = \eta A = \varepsilon
\end{aligned}
$$
이다(마지막 등식은 $A^{-1}$의 정의((K8)의 (iii))와 (K1), (K2), (K4)).

**3의 증명.** 양수 $\varepsilon$에 대한 (2)의 $\delta$를 잡고, 직사각형 분할 (6)을 이 $\delta$에 쓰면 $N \le k$인 모든 자연수 $k$에서 분할 ($[a, b]$의 $P_k$, $[c, d]$의 $P_k$)의 모든 작은 직사각형의 두 변이 $\delta$보다 짧은 자연수 $N$이 있다. (2)에 의해 그런 $k$에서 $U - L \le \varepsilon$이다.

**1의 증명.** $F$가 유계라는 것은 위에서 보였다. 양수 $\varepsilon$이 주어지면 (3)에 의해 $U - L \le \varepsilon$인 분할이 있으므로, 직사각형 판정 (5)에 의해 $F$는 적분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[일차식의 δ]
$I = J = [0, 1]$ 위의 $F(x, y) = x + 2y$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)과 (ii)에 의해 연속이고, 넓이는 $1$입니다. 이 함수에서는 (2)의 $\delta$를 직접 적을 수 있습니다. 같은 작은 직사각형의 두 점에서 [[triangle-inequality]]의 (1)과 [[absolute-value]]의 (4)에 의해
$$
\begin{aligned}
&|F(x, y) - F(x', y')| \\
&\quad \le |x - x'| + 2|y - y'| \\
&\quad \le \Delta x_i + 2\Delta y_j
\end{aligned}
$$
이므로, 모든 변이 $\varepsilon/3$보다 짧으면 이 값은 $\varepsilon$보다 작고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (3)에 의해 모든 작은 직사각형에서 $M_{i,j} - m_{i,j} \le \varepsilon$입니다. 넓이의 합이 $1$이므로 $U - L \le \varepsilon$입니다. 곧 $\delta = \varepsilon/3$으로 (2)가 성립합니다.
:::

:::counterexample[연속이 아니어도 적분가능한 함수]
(1)의 거꾸로는 성립하지 않을 수 있습니다. $[0, 2] \times [0, 1]$ 위에서 $1 \le x$이면 $f(x, y) = 1$, $x < 1$이면 $f(x, y) = 0$인 함수를 봅니다.

연속이 아니라는 것: [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)에 의해 $[0, 2] \times [0, 1]$의 위상은 최대 거리 $d'$의 거리위상입니다. 점 $p = (1, 0)$과 $\varepsilon = 1/2$을 생각합니다. 양수 $\delta$가 주어지면 $t = \min\{\delta/2, 1/2\}$에 대해 점 $q = (1 - t, 0)$은 $[0, 2] \times [0, 1]$에 있고, 최대 거리로 $d'(p, q) = t < \delta$이지만 $|f(p) - f(q)| = 1$입니다. [[continuity-in-metric-spaces]]의 (1)과 (2)에 의해 $f$는 $p$에서 연속이 아니고, 따라서 연속함수가 아닙니다.

적분가능하다는 것: $[0, 2]$ 위에서 $1 \le x$이면 $g(x) = 1$, 아니면 $g(x) = 0$인 $g$는 단조증가이므로($x \le x'$이면 $x' < 1$일 때 $g(x) = g(x') = 0$, $1 \le x$일 때 $g(x) = g(x') = 1$, $x < 1 \le x'$일 때 $0 \le 1$입니다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 정의) [[monotone-implies-integrable]]의 (4)에 의해 적분가능하고, [[integrability-criterion|적분가능성 판정]]의 (1)에 의해 모든 양수 $\varepsilon$에 대하여 $U(P, g) - L(P, g) < \varepsilon$인 $[0, 2]$의 분할 $P$가 있습니다. $f(x, y) = g(x)$이므로 $x$를 고정하면 $f(\{x\} \times [y_{j-1}, y_j]) = \{g(x)\}$이고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (8)의 $\varphi_j$, $\Phi_j$는 모두 $g$입니다. 그래서 분할 $(P, \{0, 1\})$에서 $L = L(P, g) \cdot 1$, $U = U(P, g) \cdot 1$이고 $U - L < \varepsilon$이므로, [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (1)에 의해 $f$는 적분가능합니다.
:::

## 확인 질문

:::check[연속함수 $F$와 양수 $\varepsilon$에 대해 (2)의 $\delta$가 하나 있으면, 그보다 작은 양수 $\delta'$도 (2)를 만족하는가?]
그렇습니다. 모든 작은 직사각형에서 $\Delta x_i < \delta'$, $\Delta y_j < \delta'$인 분할은 $\delta' < \delta$이므로 두 변이 $\delta$보다도 짧고, (2)의 결론 $U - L \le \varepsilon$이 그대로 성립합니다.
:::

:::check[$[0, 1] \times [0, 1]$ 위의 $F(x, y) = xy$는 적분가능한가?]
그렇습니다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)에 의해 값이 $x$인 함수와 $y$인 함수가 연속이고, (ii)에 의해 그 곱 $xy$가 연속이므로 (1)에 의해 적분가능합니다. 적분의 값은 이 항목만으로는 나오지 않습니다.
:::
