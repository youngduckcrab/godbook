---
title: 직사각형 위의 적분의 선형성과 단조성
title_en: Linearity and Monotonicity of the Integral on a Rectangle
aliases: [이중적분의 선형성, 이중적분의 단조성, 직사각형 위의 적분의 크기 비교, linearity of the integral on a rectangle, monotonicity of the integral on a rectangle]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위에서 상수배와 합의 다르부 합과 하적분·상적분의 관계를 진술하고, 리만 적분가능한 두 함수의 상수배, 합, 차가 적분가능하며 적분이 선형이라는 것, 함숫값이 작으면 적분도 작다는 것을 증명한다."
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, supremum-and-arithmetic, rational-and-irrational-numbers, dirichlet-function, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, refinement-and-darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle, continuous-function-on-a-rectangle, continuous-functions-on-a-rectangle-are-integrable]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.3 소절, Proposition 10.1.10, Proposition 10.1.11 (p.96); 10.1.6 소절, Exercise 10.1.2 (p.101), Exercise 10.1.11 (p.102)"
    checked: original
    note: "(3)은 출처 Proposition 10.1.10(p.96, 선형성: αf 와 f + g 가 적분가능하고 적분이 선형), (4)는 Proposition 10.1.11(p.96, 단조성)의 n = 2 판이다. 출처는 'The proofs of linearity and monotonicity are almost completely identical to the proofs from one variable' 라며 두 명제의 증명을 남기고 Proposition 10.1.10 의 증명을 Exercise 10.1.2(p.101)로 묻는다. 이 항목의 증명은 리만 적분 강의의 linearity-of-the-integral 과 monotonicity-of-the-integral 의 증명 길을 직사각형 위의 다르부 합으로 쓴 것이다. (1)–(2)의 다르부 합과 하적분·상적분의 관계는 두 명제의 진술에 적힌 것이 아니고 이 항목이 증명의 중간 단계를 진술로 올린 것이다. 반례 '두 하적분의 합이 합의 하적분보다 작은 경우'의 첫 성분이 유리수인지로 정한 함수는 Exercise 10.1.11 b)(p.102)와 같은 발상의 함수이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.23, Theorem 7.1.24, Theorem 7.1.25 와 그 앞 문단, trench_real_analysis.tex:32520–32557; 연습문제 7.1.20–7.1.22, trench_real_analysis.tex:32922–32932"
    checked: original
    note: "Trench 의 Theorem 7.1.23(합), 7.1.24(상수배), 7.1.25(크기 비교)는 일반 집합 S 위의 적분에 대해 진술하고, 증명은 연습문제 7.1.20–7.1.22 로 두며, 그 앞 문단(줄 32520–32523)은 증명이 3.3절의 것과 비슷하다고 적는다. 이 항목은 직사각형 위에서만 진술한다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(최대·최소점 없는 연속함수 적분가능성, 퇴화 직사각형 배제의 메모). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할과 공통 세분은 [[partition-of-a-rectangle]]의 것이고, $I \times J$ 위의 함수의 합 $f + g$, 차 $f - g$, 상수배 $kf$와 직사각형 위의 다르부 합은 [[darboux-sums-on-a-rectangle]]의 것이며, 하적분, 상적분, 리만 적분가능과 $\int_{I \times J} f$는 [[riemann-integral-on-a-rectangle]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $k$는 실수이다.

1. (상수배의 다르부 합과 하적분·상적분) $f : I \times J \to \mathbb{R}$가 유계이면 $kf$도 유계이고, $I \times J$의 모든 분할 $(P, Q)$에서 다음이 성립한다.
   - $0 < k$이면 $L(P, Q, kf) = k\,L(P, Q, f)$, $U(P, Q, kf) = k\,U(P, Q, f)$이고, $\underline{\int_{I \times J}} kf = k \underline{\int_{I \times J}} f$, $\overline{\int_{I \times J}} kf = k \overline{\int_{I \times J}} f$이다.
   - $k < 0$이면 $L(P, Q, kf) = k\,U(P, Q, f)$, $U(P, Q, kf) = k\,L(P, Q, f)$이고, $\underline{\int_{I \times J}} kf = k \overline{\int_{I \times J}} f$, $\overline{\int_{I \times J}} kf = k \underline{\int_{I \times J}} f$이다.
   - $k = 0$이면 다르부 합과 하적분, 상적분이 모두 $0$이다.
2. (합의 다르부 합과 하적분·상적분) $f, g : I \times J \to \mathbb{R}$가 유계이면 $f + g$도 유계이고, $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{aligned}
   &L(P, Q, f) + L(P, Q, g) \\
   &\quad \le L(P, Q, f + g) \\
   &\quad \le U(P, Q, f + g) \\
   &\quad \le U(P, Q, f) + U(P, Q, g)
   \end{aligned}
   $$
   이며
   $$
   \begin{aligned}
   &\underline{\int_{I \times J}} f + \underline{\int_{I \times J}} g \le \underline{\int_{I \times J}} (f + g), \\
   &\overline{\int_{I \times J}} (f + g) \le \overline{\int_{I \times J}} f + \overline{\int_{I \times J}} g
   \end{aligned}
   $$
   이다.
3. (적분의 선형성) $f, g : I \times J \to \mathbb{R}$가 리만 적분가능하면 $kf$, $f + g$, $f - g$도 리만 적분가능하고
   $$
   \begin{gathered}
   \int_{I \times J} kf = k \int_{I \times J} f, \\
   \int_{I \times J} (f + g) = \int_{I \times J} f + \int_{I \times J} g, \\
   \int_{I \times J} (f - g) = \int_{I \times J} f - \int_{I \times J} g
   \end{gathered}
   $$
   이다.
4. (적분의 크기 비교) $f, g : I \times J \to \mathbb{R}$가 리만 적분가능하고 $I \times J$의 모든 점 $p$에서 $f(p) \le g(p)$이면 $\int_{I \times J} f \le \int_{I \times J} g$이다. 특히 모든 점에서 $0 \le f(p)$이면 $0 \le \int_{I \times J} f$이다.
:::

:::english
Partitions of $I \times J$ and common refinements are those of the entry on partitions of a rectangle; the sum $f + g$, difference $f - g$ and constant multiple $kf$ of functions on $I \times J$ and the Darboux sums on a rectangle are those of the entry on Darboux sums on a rectangle; and lower and upper integrals, Riemann integrability and $\int_{I \times J} f$ are those of the entry on the Riemann integral on a rectangle. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $k$ is a real number.

1. (Darboux sums and lower and upper integrals of constant multiples) If $f : I \times J \to \mathbb{R}$ is bounded, then $kf$ is bounded and for every partition $(P, Q)$ of $I \times J$:
   - If $0 < k$, then $L(P, Q, kf) = k\,L(P, Q, f)$, $U(P, Q, kf) = k\,U(P, Q, f)$, and $\underline{\int_{I \times J}} kf = k \underline{\int_{I \times J}} f$, $\overline{\int_{I \times J}} kf = k \overline{\int_{I \times J}} f$.
   - If $k < 0$, then $L(P, Q, kf) = k\,U(P, Q, f)$, $U(P, Q, kf) = k\,L(P, Q, f)$, and $\underline{\int_{I \times J}} kf = k \overline{\int_{I \times J}} f$, $\overline{\int_{I \times J}} kf = k \underline{\int_{I \times J}} f$.
   - If $k = 0$, the Darboux sums and the lower and upper integrals are all $0$.
2. (Darboux sums and lower and upper integrals of sums) If $f, g : I \times J \to \mathbb{R}$ are bounded, then $f + g$ is bounded, for every partition $(P, Q)$ of $I \times J$
   $$
   \begin{aligned}
   &L(P, Q, f) + L(P, Q, g) \\
   &\quad \le L(P, Q, f + g) \\
   &\quad \le U(P, Q, f + g) \\
   &\quad \le U(P, Q, f) + U(P, Q, g) ,
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\underline{\int_{I \times J}} f + \underline{\int_{I \times J}} g \le \underline{\int_{I \times J}} (f + g), \\
   &\overline{\int_{I \times J}} (f + g) \le \overline{\int_{I \times J}} f + \overline{\int_{I \times J}} g .
   \end{aligned}
   $$
3. (Linearity of the integral) If $f, g : I \times J \to \mathbb{R}$ are Riemann integrable, then $kf$, $f + g$ and $f - g$ are Riemann integrable and
   $$
   \begin{gathered}
   \int_{I \times J} kf = k \int_{I \times J} f, \\
   \int_{I \times J} (f + g) = \int_{I \times J} f + \int_{I \times J} g, \\
   \int_{I \times J} (f - g) = \int_{I \times J} f - \int_{I \times J} g .
   \end{gathered}
   $$
4. (Comparing integrals) If $f, g : I \times J \to \mathbb{R}$ are Riemann integrable and $f(p) \le g(p)$ at every point $p$ of $I \times J$, then $\int_{I \times J} f \le \int_{I \times J} g$. In particular, if $0 \le f(p)$ at every point, then $0 \le \int_{I \times J} f$.
:::

## 직관

함수에 양수 $k$를 곱하면 작은 직사각형마다 바닥과 천장이 모두 $k$배가 되므로 다르부 합도 $k$배입니다. 음수를 곱하면 그래프가 뒤집혀 바닥이 천장이 되고 천장이 바닥이 되므로, 하합과 상합이 자리를 바꿉니다.

두 함수를 더할 때는 조금 다릅니다. 작은 직사각형에서 $f$가 가장 낮은 곳과 $g$가 가장 낮은 곳이 같은 점이 아닐 수 있으므로, $f + g$의 바닥은 두 바닥의 합보다 높을 수 있습니다. 그래서 (2)는 등식이 아니라 부등식이고, 실제로 진짜 부등식인 경우가 있습니다(아래 반례). 두 함수가 적분가능하면 이 부등식의 양 끝이 같은 수로 모이므로 (3)의 등식이 나옵니다.

## 증명

:::idea
(1)과 (2)는 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (2)를 작은 직사각형마다 쓰고 이중 합으로 모은 것이다. 하적분의 부등식은 두 분할의 공통 세분을 거쳐 상한을 두 번 넘겨 받는다. (3)과 (4)는 적분가능할 때 하적분과 상적분이 같다는 것으로 마친다.
:::

:::hint
(1)에서 $k < 0$이면 작은 직사각형마다 $m_{i,j}(kf) = k\,M_{i,j}(f)$이다. 하합의 집합은 상합의 집합의 $k$배이고, [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (3)을 쓴다.
:::

:::hint
(2)의 하적분: 두 분할 $(P_1, Q_1)$, $(P_2, Q_2)$의 공통 세분 $(R, S)$에서 $L(P_1, Q_1, f) + L(P_2, Q_2, g) \le L(R, S, f + g)$이다. $(P_2, Q_2)$를 고정하고 $(P_1, Q_1)$에 대해 상한을 잡은 뒤, $(P_2, Q_2)$에 대해 상한을 잡는다.
:::

:::proof
"직사각형 분할 ($n$)", "직사각형 다르부 ($n$)", "직사각형 세분 ($n$)", "이중 ($n$)", "적분 ($n$)"은 각각 [[partition-of-a-rectangle]], [[darboux-sums-on-a-rectangle]], [[refinement-and-darboux-sums-on-a-rectangle]], [[finite-double-sum-of-reals]], [[riemann-integral-on-a-rectangle]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 함수 $h$의 하합의 집합을 $\mathcal{L}_h$, 상합의 집합을 $\mathcal{U}_h$로 줄여 쓰고, $(i, j)$번째 작은 직사각형을 $R_{i,j}$, 그 넓이를 $w_{i,j} = \Delta x_i \Delta y_j$로 쓴다. 직사각형 분할 (1)에 의해 $0 < w_{i,j}$이다.

**1의 증명.** 직사각형 다르부 (2)에 의해 $kf$는 유계이다. $0 < k$이면 직사각형 다르부 (2)의 (ii)를 $D = R_{i,j}$에 써서 $m_{i,j}(kf) = k\,m_{i,j}(f)$이고 $M_{i,j}(kf) = k\,M_{i,j}(f)$이다. $k < 0$이면 같은 (ii)에 의해 $m_{i,j}(kf) = k\,M_{i,j}(f)$이고 $M_{i,j}(kf) = k\,m_{i,j}(f)$이다. 이중 (2)를 $c = k$와 모든 항이 $0$인 $t_{i,j}$에 쓰고 이중 (5)로 $\sum_{i=1}^{n}\sum_{j=1}^{m} 0 = 0$을 쓰면(항은 (K2)로 묶는다) $0 < k$일 때 $L(P, Q, kf) = \sum_{i=1}^{n}\sum_{j=1}^{m} k\,m_{i,j}(f)\,w_{i,j} = k\,L(P, Q, f)$이고, 나머지 세 등식도 같다.

하적분과 상적분: $0 < k$이면, 실수 $t$에 대하여 $t \in \mathcal{L}_{kf}$인 것은 정확히 $t = L(P, Q, kf) = k\,L(P, Q, f)$인 분할이 있을 때이므로 $\mathcal{L}_{kf} = k\,\mathcal{L}_f$이다([[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 집합 $kA$). 적분 (1)에 의해 $\mathcal{L}_f$는 공집합이 아니고 유계이므로 같은 항목의 (2)에 의해 $\sup \mathcal{L}_{kf} = k \sup \mathcal{L}_f$이다. 같은 방식으로 $\mathcal{U}_{kf} = k\,\mathcal{U}_f$이고 $\inf \mathcal{U}_{kf} = k \inf \mathcal{U}_f$이다. $k < 0$이면 같은 논법으로 $\mathcal{L}_{kf} = k\,\mathcal{U}_f$, $\mathcal{U}_{kf} = k\,\mathcal{L}_f$이고, 같은 항목의 (3)에 의해 $\sup \mathcal{L}_{kf} = k \inf \mathcal{U}_f$, $\inf \mathcal{U}_{kf} = k \sup \mathcal{L}_f$이다.

$k = 0$이면 (K9)에 의해 모든 점에서 $(kf)(p) = 0 \cdot f(p) = 0$이므로 $kf$는 값이 $0$인 상수함수이고, 직사각형 다르부 (9)와 적분 (6)에 의해 다르부 합과 하적분, 상적분이 모두 $0 \cdot (b - a)(d - c) = 0$이다.

**2의 증명.** 직사각형 다르부 (2)에 의해 $f + g$는 유계이다. 분할 $(P, Q)$와 쌍 $(i, j)$마다 직사각형 다르부 (2)의 (i)을 $D = R_{i,j}$에 쓰면 $m_{i,j}(f) + m_{i,j}(g) \le m_{i,j}(f + g)$이고 $M_{i,j}(f + g) \le M_{i,j}(f) + M_{i,j}(g)$이다. 양변에 $w_{i,j} > 0$을 곱하고(순서 (4)의 (iii), (K3)) 이중 (2)의 항별 비교와 선형성을 쓰면 첫째와 셋째 부등식이 나오고, 가운데 부등식은 직사각형 다르부 (6)이다.

하적분의 부등식: $(P_1, Q_1)$, $(P_2, Q_2)$를 $I \times J$의 분할이라 하고, 직사각형 분할 (5)의 (ii)의 공통 세분 $(R, S) = (P_1 \cup P_2, Q_1 \cup Q_2)$를 잡자. 직사각형 세분 (1), 방금 보인 부등식, 적분 (2)에 의해
$$
\begin{aligned}
&L(P_1, Q_1, f) + L(P_2, Q_2, g) \\
&\quad \le L(R, S, f) + L(R, S, g) \\
&\quad \le L(R, S, f + g) \le \underline{\int_{I \times J}} (f + g)
\end{aligned}
$$
이다(순서 (2)의 (iii)과 (1)의 (v)). $T = \underline{\int_{I \times J}} (f + g)$로 두자. $(P_2, Q_2)$를 고정하면 순서 (2)의 (ii)에 의해 모든 $(P_1, Q_1)$에서 $L(P_1, Q_1, f) \le T - L(P_2, Q_2, g)$이므로, 이 수는 $\mathcal{L}_f$의 상계이고 상한의 정의에 의해 $\underline{\int_{I \times J}} f \le T - L(P_2, Q_2, g)$, 곧 $L(P_2, Q_2, g) \le T - \underline{\int_{I \times J}} f$이다. 이것이 모든 $(P_2, Q_2)$에서 성립하므로 같은 방식으로 $\underline{\int_{I \times J}} g \le T - \underline{\int_{I \times J}} f$이고, 순서 (2)의 (ii)에 의해 첫 부등식이 나온다. 상적분의 부등식은 부등호를 뒤집어 같은 논법을 쓴다: 공통 세분에서 $\overline{\int_{I \times J}} (f + g) \le U(R, S, f + g) \le U(P_1, Q_1, f) + U(P_2, Q_2, g)$이고, 하한의 정의를 두 번 쓴다.

**3의 증명.** $f$, $g$가 적분가능하면 하적분과 상적분이 같고 그 값이 적분이다. $kf$: $0 < k$이면 (1)에 의해 $\underline{\int_{I \times J}} kf = k \int_{I \times J} f = \overline{\int_{I \times J}} kf$이고, $k < 0$이면 (1)에 의해 두 값이 모두 $k \int_{I \times J} f$이며, $k = 0$이면 두 값이 모두 $0 = 0 \cdot \int_{I \times J} f$이다((K9)). $kf$는 유계이므로 적분가능하고 $\int_{I \times J} kf = k \int_{I \times J} f$이다. $f + g$: (2)와 적분 (2)의 가운데 부등식에 의해
$$
\begin{aligned}
\int_{I \times J} f + \int_{I \times J} g &\le \underline{\int_{I \times J}} (f + g) \\
&\le \overline{\int_{I \times J}} (f + g) \\
&\le \int_{I \times J} f + \int_{I \times J} g
\end{aligned}
$$
이므로 순서 (1)의 (ii)에 의해 세 수가 같고, $f + g$는 적분가능하며 적분은 두 적분의 합이다. $f - g$: (K9)와 뺄셈의 정의에 의해 모든 점에서 $(f - g)(p) = f(p) + (-1)g(p)$이므로 [[function]]의 함수의 같음에 의해 $f - g = f + (-1)g$이다. 방금 보인 것을 $(-1)g$와 $f$에 쓰면 $f - g$는 적분가능하고 $\int_{I \times J} (f - g) = \int_{I \times J} f + (-1)\int_{I \times J} g = \int_{I \times J} f - \int_{I \times J} g$이다.

**4의 증명.** 적분 (7)에 의해 $\underline{\int_{I \times J}} f \le \underline{\int_{I \times J}} g$이고, 두 함수가 적분가능하므로 이것은 $\int_{I \times J} f \le \int_{I \times J} g$이다. "특히"는 $f$ 대신 값이 $0$인 상수함수, $g$ 대신 $f$를 쓰고 적분 (6)을 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[일차식의 적분의 비교]
$I = J = [0, 1]$에서 $F(x, y) = x$와 $G(x, y) = x + 2y$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)과 (ii)에 의해 연속이므로 [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]의 (1)에 의해 적분가능합니다. 모든 점에서 $0 \le y$이므로 $F \le G$이고, (4)에 의해 $\int_{I \times J} x\,d(x, y) \le \int_{I \times J} (x + 2y)\,d(x, y)$입니다. (3)으로 보면 둘의 차는 $\int_{I \times J} 2y\,d(x, y) = 2 \int_{I \times J} y\,d(x, y)$이고, 이 값은 (4)에 의해 $0$ 이상입니다. 적분의 값 자체는 이 항목만으로 구하지 않았지만, 크기의 순서와 차의 꼴은 값을 몰라도 나옵니다.
:::

:::counterexample[두 하적분의 합이 합의 하적분보다 작은 경우]
$[0, 1] \times [0, 1]$ 위에서 $x$가 유리수이면 $f(x, y) = 1$, 무리수이면 $0$으로 두고 $g = (-1)f$로 둡니다. $f + g$는 값이 $0$인 상수함수이므로 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (6)에 의해 $\underline{\int_{I \times J}} (f + g) = 0$입니다. 한편 작은 직사각형 $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$마다 첫 성분이 유리수인 점과 무리수인 점이 있으므로([[dirichlet-function|디리클레 함수]]의 (2)) $m_{i,j}(f) = 0$, $M_{i,j}(f) = 1$이고, (1)에 의해 $m_{i,j}(g) = -1$입니다. 그래서 모든 분할에서 $L(P, Q, f) = 0$, $L(P, Q, g) = -1$이고 하적분은 $0$과 $-1$입니다.
$$
\begin{aligned}
&\underline{\int_{I \times J}} f + \underline{\int_{I \times J}} g = -1 \\
&\quad < 0 = \underline{\int_{I \times J}} (f + g)
\end{aligned}
$$
이므로 (2)의 하적분의 부등식은 등식이 아닐 수 있습니다. 이때 $f$와 $g$는 적분가능하지 않고 $f + g$는 적분가능합니다.
:::

## 확인 질문

:::check[적분가능한 $f$에서 $\int_{I \times J} (3f - 2f)$와 $\int_{I \times J} f$는 같은가?]
같습니다. (3)에 의해 $3f$와 $2f$가 적분가능하고, $3f - 2f$도 적분가능하며 그 적분은 $3\int_{I \times J} f - 2\int_{I \times J} f = \int_{I \times J} f$입니다.
:::

:::check[적분가능한 $f$가 모든 점에서 $-1 \le f(p)$를 만족하면 $\int_{I \times J} f$에 대해 무엇을 말할 수 있는가?]
$-(b - a)(d - c)$ 이상입니다. 값이 $-1$인 상수함수의 적분은 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (6)에 의해 $-(b - a)(d - c)$이고, (4)에 의해 $\int_{I \times J} f$는 그 이상입니다.
:::
