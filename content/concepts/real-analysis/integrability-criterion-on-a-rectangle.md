---
title: 직사각형 위의 적분가능성 판정
title_en: Integrability Criterion on a Rectangle
aliases: [직사각형 위의 리만 판정, 이중적분의 적분가능성 판정, Riemann criterion on a rectangle, integrability criterion on a rectangle]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 유계함수가 리만 적분가능한 것은 정확히 모든 양수 ε 에 대하여 상합과 하합의 차가 ε 보다 작은 분할이 있을 때이다. 세분해도 유지된다는 것, 두 함수에 한 분할을 쓸 수 있다는 것, 값을 맞히는 판정, ε 이하의 꼴을 함께 진술한다."
requires: [rational-and-irrational-numbers, dirichlet-function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, sum-of-integers-and-squares, finite-sum-of-reals, linearity-and-order-of-finite-sums, uniform-partition, upper-bound-and-supremum, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, refinement-and-darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.3 소절, Proposition 10.1.12 와 그 증명 (p.96); 10.1.6 소절, Exercise 10.1.11 (p.102)"
    checked: original
    note: "(1)은 출처 Proposition 10.1.12(p.96)의 n = 2 판이다. 출처는 첫 방향을 'the infimum of U(P, f) − L(Q, f) is zero' 에서 공통 세분을 잡아 보이고, 둘째 방향을 상적분과 하적분의 차가 U(P, f) − L(P, f) 이하이고 이것이 ε 보다 작다는 것으로 보인다. 이 항목은 첫 방향을 riemann-integral-on-a-rectangle 의 (4)의 가까운 분할로 보인다. (2)–(5)는 리만 적분 강의의 integrability-criterion 의 (2)–(5)를 직사각형에 다시 진술한 것이다. 반례 '모든 분할에서 차가 넓이인 함수'는 출처 Exercise 10.1.11 b)(p.102, x ∈ ℚ 이거나 y ∈ ℚ 이면 1 인 함수가 적분가능하지 않음을 보이라)와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.12, trench_real_analysis.tex:31995–32004; Example 7.1.2, trench_real_analysis.tex:31692–31770; 연습문제 7.1.6, trench_real_analysis.tex:32821–32834"
    checked: original
    note: "Trench 의 Theorem 7.1.12 는 (1)과 같은 판정이고 증명은 연습문제 7.1.12 로 둔다. 예시 '두 변수의 합의 적분'은 Example 7.1.2(일반 [a, b] × [c, d] 위의 x + y 의 하적분과 상적분이 (d − c)(b² − a²)/2 + (b − a)(d² − c²)/2 라는 것)를 [0, 1] × [0, 1] 의 균등 분할로 계산한 것과 같은 발상이다. 확인 질문 '$[0, 1] \\times [0, 1]$ 위의 $f(x, y) = 3x - y$와 균등 분할의 쌍 ($P_N$, $P_N$)에서 상합과 하합의 차는?'도 한 변수씩의 함수의 합이라 모서리에서 최솟값과 최댓값이 나온다는 같은 발상을 쓴다. 연습문제 7.1.6 은 [a, b] × [c, d] 위에서 두 성분이 유리수인지 무리수인지에 따라 0, 1, 2, 3 을 갖는 함수의 상적분과 하적분을 묻는데, 반례 '모든 분할에서 차가 넓이인 함수'는 성분이 유리수인지로 값을 정해 작은 직사각형마다 상한과 하한이 벌어지게 하는 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(최대·최소점 없는 연속함수 적분가능성, 퇴화 직사각형 배제의 메모). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할과 세분은 [[partition-of-a-rectangle]]의 것이고, 직사각형 위의 다르부 합 $L(P, Q, f)$, $U(P, Q, f)$는 [[darboux-sums-on-a-rectangle]]의 것이며, 리만 적분가능과 $\int_{I \times J} f$는 [[riemann-integral-on-a-rectangle]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $f : I \times J \to \mathbb{R}$는 유계이다.

1. (판정) $f$가 리만 적분가능한 것은 정확히 모든 양수 $\varepsilon$에 대하여 $U(P, Q, f) - L(P, Q, f) < \varepsilon$인 $I \times J$의 분할 $(P, Q)$가 있을 때이다.
2. (세분해도 유지) 양수 $\varepsilon$과 $I \times J$의 분할 $(P, Q)$가 $U(P, Q, f) - L(P, Q, f) < \varepsilon$을 만족하면, $(P, Q)$의 모든 세분 $(P', Q')$에서도 $U(P', Q', f) - L(P', Q', f) < \varepsilon$이다.
3. (두 함수에 한 분할) $f$와 $g : I \times J \to \mathbb{R}$가 적분가능하면, 모든 양수 $\varepsilon$에 대하여 $U(P, Q, f) - L(P, Q, f) < \varepsilon$과 $U(P, Q, g) - L(P, Q, g) < \varepsilon$이 함께 성립하는 $I \times J$의 분할 $(P, Q)$가 있다. 그런 분할의 모든 세분에서도 두 부등식이 함께 성립한다.
4. (값을 맞히는 판정) 실수 $r$에 대하여, 모든 양수 $\varepsilon$마다
   $$
   \begin{gathered}
   L(P, Q, f) \le r \le U(P, Q, f), \\
   U(P, Q, f) - L(P, Q, f) < \varepsilon
   \end{gathered}
   $$
   을 만족하는 $I \times J$의 분할 $(P, Q)$가 있으면, $f$는 적분가능하고 $\int_{I \times J} f = r$이다. 여기서 $f$가 적분가능하다는 것은 가정하지 않는다.
5. ($\varepsilon$ 이하의 꼴) $f$가 적분가능한 것은 정확히 모든 양수 $\varepsilon$에 대하여 $U(P, Q, f) - L(P, Q, f) \le \varepsilon$인 $I \times J$의 분할 $(P, Q)$가 있을 때이다. (4)에서도 "$U(P, Q, f) - L(P, Q, f) < \varepsilon$"을 "$U(P, Q, f) - L(P, Q, f) \le \varepsilon$"으로 바꾸어도 결론이 같다.
:::

:::english
Partitions of $I \times J$ and refinements are those of the entry on partitions of a rectangle, the Darboux sums $L(P, Q, f)$, $U(P, Q, f)$ on a rectangle are those of the entry on them, and Riemann integrability and $\int_{I \times J} f$ are those of the entry on the Riemann integral on a rectangle. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $f : I \times J \to \mathbb{R}$ is bounded.

1. (Criterion) $f$ is Riemann integrable exactly when for every positive $\varepsilon$ there is a partition $(P, Q)$ of $I \times J$ with $U(P, Q, f) - L(P, Q, f) < \varepsilon$.
2. (Preserved under refinement) If a positive $\varepsilon$ and a partition $(P, Q)$ of $I \times J$ satisfy $U(P, Q, f) - L(P, Q, f) < \varepsilon$, then $U(P', Q', f) - L(P', Q', f) < \varepsilon$ for every refinement $(P', Q')$ of $(P, Q)$.
3. (One partition for two functions) If $f$ and $g : I \times J \to \mathbb{R}$ are integrable, then for every positive $\varepsilon$ there is a partition $(P, Q)$ of $I \times J$ for which $U(P, Q, f) - L(P, Q, f) < \varepsilon$ and $U(P, Q, g) - L(P, Q, g) < \varepsilon$ both hold. Both inequalities also hold for every refinement of such a partition.
4. (A criterion that also gives the value) If for a real number $r$ and every positive $\varepsilon$ there is a partition $(P, Q)$ of $I \times J$ with
   $$
   \begin{gathered}
   L(P, Q, f) \le r \le U(P, Q, f), \\
   U(P, Q, f) - L(P, Q, f) < \varepsilon ,
   \end{gathered}
   $$
   then $f$ is integrable and $\int_{I \times J} f = r$. Here it is not assumed that $f$ is integrable.
5. (The form with "at most $\varepsilon$") $f$ is integrable exactly when for every positive $\varepsilon$ there is a partition $(P, Q)$ of $I \times J$ with $U(P, Q, f) - L(P, Q, f) \le \varepsilon$. In (4), too, replacing "$U(P, Q, f) - L(P, Q, f) < \varepsilon$" by "$U(P, Q, f) - L(P, Q, f) \le \varepsilon$" gives the same conclusion.
:::

## 직관

하적분과 상적분이 같은지를 정의대로 따지려면 모든 분할의 하합과 상합을 다 보아야 합니다. (1)은 그 대신 "상합과 하합이 얼마든지 가까운 분할이 있는가"만 보면 된다고 말합니다. 하적분과 상적분은 언제나 한 분할의 하합과 상합 사이에 끼어 있으므로, 그 두 합이 가까우면 하적분과 상적분도 그만큼 가깝기 때문입니다.

과녁을 맞히는 비유로 보면, $L$과 $U$는 과녁을 둘러싼 고리의 안쪽과 바깥쪽 지름이고, 고리를 얼마든지 가늘게 만들 수 있으면 과녁의 중심이 한 점으로 정해집니다. (4)는 그 중심이 미리 짐작한 수 $r$이라는 것까지 한 번에 확인하는 꼴입니다. 비유와 정의가 맞는 곳은 "모든 $\varepsilon$마다" 고리가 있어야 한다는 것입니다. 어떤 한 $\varepsilon$에서만 가는 고리가 있으면 판정에 쓰이지 않습니다.

## 증명

:::idea
첫 방향은 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (4)의 가까운 분할로, 둘째 방향은 그 (5)의 차를 누르는 부등식으로 보인다. (2)와 (3)은 세분하면 차가 줄어든다는 것이고, (4)는 $r$과 적분이 같은 분할의 하합과 상합 사이에 있다는 것이다.
:::

:::hint
(1)의 첫 방향: 적분가능하면 하적분과 상적분이 같은 수 $T$이다. $\varepsilon/2$로 가까운 분할을 잡으면 $T - \varepsilon/2 < L$이고 $U < T + \varepsilon/2$이다.
:::

:::hint
(4): 적분가능성은 (1)에서 나온다. $r$과 $\int_{I \times J} f$가 둘 다 같은 분할의 $L$과 $U$ 사이에 있으므로 둘의 차의 절댓값은 $U - L$ 이하이다.
:::

:::proof
"적분 ($n$)", "직사각형 세분 ($n$)", "직사각형 분할 ($n$)"은 각각 [[riemann-integral-on-a-rectangle]], [[refinement-and-darboux-sums-on-a-rectangle]], [[partition-of-a-rectangle]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 하적분과 상적분을 $\underline{T}$, $\overline{T}$로 줄여 쓴다.

**1의 증명.** 첫 방향: $f$가 적분가능하면 $\underline{T} = \overline{T}$이고 이 수를 $T$라 하자. 양수 $\varepsilon$이 주어지면 순서 (8)에 의해 $\varepsilon/2$는 양수이다. 적분 (4)를 $\varepsilon/2$에 쓰면 $T - \varepsilon/2 < L(R, S, f)$와 $U(R, S, f) < T + \varepsilon/2$가 함께 성립하는 분할 $(R, S)$가 있다. 순서 (3)의 (iii)과 (2)의 (iv)에 의해
$$
\begin{aligned}
&U(R, S, f) - L(R, S, f) \\
&\quad < (T + \varepsilon/2) - (T - \varepsilon/2) = \varepsilon
\end{aligned}
$$
이다((K…)로 계산한다).

둘째 방향: 모든 양수 $\varepsilon$에 대하여 $U(P, Q, f) - L(P, Q, f) < \varepsilon$인 분할이 있다고 하자. 적분 (5)에 의해 $0 \le \overline{T} - \underline{T} \le U(P, Q, f) - L(P, Q, f) < \varepsilon$이므로, 모든 양수 $\varepsilon$에서 $\overline{T} - \underline{T} \le \varepsilon$이다. 순서 (9)에 의해 $\overline{T} - \underline{T} = 0$이고, (K12)의 (v)에 의해 $\overline{T} = \underline{T}$이다. $f$는 유계이므로 적분가능하다.

**2의 증명.** 직사각형 세분 (3)에 의해 $U(P', Q', f) - L(P', Q', f) \le U(P, Q, f) - L(P, Q, f) < \varepsilon$이고, 순서 (1)의 (v)에 의해 결론이 나온다.

**3의 증명.** (1)의 첫 방향을 $f$와 $g$에 각각 쓰면 $U(P_1, Q_1, f) - L(P_1, Q_1, f) < \varepsilon$인 분할 $(P_1, Q_1)$과 $U(P_2, Q_2, g) - L(P_2, Q_2, g) < \varepsilon$인 분할 $(P_2, Q_2)$가 있다. 직사각형 분할 (5)의 (ii)에 의해 $(P, Q) = (P_1 \cup P_2, Q_1 \cup Q_2)$는 두 분할의 공통 세분이고, (2)를 두 번 쓰면 두 부등식이 $(P, Q)$에서 성립한다. 그 세분에서는 직사각형 분할 (5)의 (i)(추이)과 (2)로 다시 성립한다.

**4의 증명.** 가정에 의해 모든 양수 $\varepsilon$마다 $U(P, Q, f) - L(P, Q, f) < \varepsilon$인 분할이 있으므로 (1)에 의해 $f$는 적분가능하다. $T = \int_{I \times J} f$라 하자. 양수 $\varepsilon$이 주어지면 가정의 분할 $(P, Q)$에서 $L(P, Q, f) \le r \le U(P, Q, f)$이고, 적분 (2)에 의해 $L(P, Q, f) \le T \le U(P, Q, f)$이다. 순서 (3)의 (iii)과 (2)의 (iii)에 의해 $r - T \le U(P, Q, f) - L(P, Q, f)$이고 $T - r \le U(P, Q, f) - L(P, Q, f)$이다. (K12)의 (iv), (K9)에 의해 $T - r = -(r - T)$이므로 [[absolute-value]]의 (7)에 의해 $|r - T| \le U(P, Q, f) - L(P, Q, f) < \varepsilon$이다. 모든 양수 $\varepsilon$에서 $|r - T| \le \varepsilon$이므로 순서 (9)에 의해 $|r - T| \le 0$이고, [[absolute-value]]의 (2)와 순서 (1)의 (ii)에 의해 $|r - T| = 0$, 곧 $r - T = 0$이다. (K12)의 (v)에 의해 $r = T$이다.

**5의 증명.** $U - L < \varepsilon$이면 $U - L \le \varepsilon$이므로 (1)의 첫 방향에서 "$\le \varepsilon$"인 분할이 나온다. 거꾸로 모든 양수 $\varepsilon$에 대하여 "$\le \varepsilon$"인 분할이 있다고 하자. 양수 $\varepsilon$이 주어지면 순서 (8)에 의해 $0 < \varepsilon/2 < \varepsilon$이고, $\varepsilon/2$에 대한 분할 $(P, Q)$는 $U(P, Q, f) - L(P, Q, f) \le \varepsilon/2 < \varepsilon$을 만족한다(순서 (1)의 (v)). 따라서 (1)의 둘째 방향의 가정이 성립하고 $f$는 적분가능하다. (4)의 바꾼 꼴도 같은 논법으로 $\varepsilon/2$에 대한 분할을 써서 (4)의 가정을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[두 변수의 합의 적분]
$I = J = [0, 1]$ 위의 $f(x, y) = x + y$와 자연수 $N$에 대하여 분할 ($[0, 1]$의 $P_N$, $[0, 1]$의 $P_N$)을 봅니다([[uniform-partition]]). 점은 $x_i = i/N$, $y_j = j/N$이고 넓이는 모두 $1/N^2$입니다. 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$에서 최솟값은 $x_{i-1} + y_{j-1} = (i + j - 2)/N$, 최댓값은 $x_i + y_j = (i + j)/N$이므로([[upper-bound-and-supremum]]의 (2)) $M_{i,j} - m_{i,j} = 2/N$이고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (7)과 [[finite-double-sum-of-reals|실수의 이중 합]]의 (5)에 의해
$$
U - L = N^2 \cdot \frac{2}{N} \cdot \frac{1}{N^2} = \frac{2}{N}
$$
입니다. 하합은 이중 합의 (2)와 (3)으로 나누어
$$
\begin{aligned}
L &= \frac{1}{N^3} \sum_{i=1}^{N} \sum_{j=1}^{N} \bigl((i - 1) + (j - 1)\bigr) \\
&= \frac{1}{N^3} \cdot 2N \cdot \frac{(N - 1)N}{2} = \frac{N - 1}{N}
\end{aligned}
$$
이고([[sum-of-integers-and-squares]]의 (3)), 같은 방식으로 같은 (1)에서 $U = (N + 1)/N$입니다. 그래서 모든 $N$에서 $L \le 1 \le U$입니다. 양수 $\varepsilon$이 주어지면 [[archimedean-property]]의 (3)에 의해 $1/N < \varepsilon/2$인 $N$이 있어 $U - L < \varepsilon$이므로, (4)에 의해 $f$는 적분가능하고 $\int_{I \times J} (x + y)\,d(x, y) = 1$입니다.
:::

:::counterexample[모든 분할에서 차가 넓이인 함수]
$[0, 1] \times [0, 1]$ 위에서 $x$가 유리수이면 $g(x, y) = 1$, 무리수이면 $g(x, y) = 0$인 함수는 유계이지만, 모든 분할에서 $U - L = 1$이어서 (1)의 조건이 $\varepsilon = 1$부터 성립하지 않습니다. 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$에는 첫 성분이 유리수인 점과 무리수인 점이 모두 있기 때문입니다([[dirichlet-function|디리클레 함수]]의 (2): $[x_{i-1}, x_i]$에 유리수와 무리수가 모두 있다). 그래서 모든 쌍에서 $m_{i,j} = 0$, $M_{i,j} = 1$이고, [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (7)과 [[partition-of-a-rectangle|직사각형의 분할]]의 (3)에 의해 $U - L = 1 \cdot 1 = 1$입니다. 따라서 $g$는 적분가능하지 않습니다.
:::

## 확인 질문

:::check[$[0, 1] \times [0, 1]$ 위의 $f(x, y) = 3x - y$와 균등 분할의 쌍 ($P_N$, $P_N$)에서 상합과 하합의 차는?]
$4/N$입니다. 작은 직사각형에서 $3x - y$의 최댓값은 오른쪽 아래 모서리의 $3x_i - y_{j-1}$, 최솟값은 왼쪽 위 모서리의 $3x_{i-1} - y_j$이므로 $M_{i,j} - m_{i,j} = 3/N + 1/N = 4/N$입니다. 작은 직사각형이 $N^2$개이고 넓이가 모두 $1/N^2$이므로 차는 $4/N$입니다. 그래서 (1)에 의해 이 함수는 적분가능합니다.
:::

:::check[(4)의 가정을 만족하는 실수 $r$이 둘일 수 있는가?]
없습니다. 그런 $r$은 (4)에 의해 모두 $\int_{I \times J} f$와 같으므로 하나뿐입니다.
:::
