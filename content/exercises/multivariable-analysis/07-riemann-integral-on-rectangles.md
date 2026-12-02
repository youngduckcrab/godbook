---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.26, trench_real_analysis.tex:32559–32568; 연습문제 7.1.23, tex:32934–32935 — 문제 '절댓값 함수의 적분가능성'과 같은 내용(|f| 의 적분가능성과 |∫f| ≤ ∫|f|). 출처는 직사각형이 아닌 유계 집합 S 위에서 진술한다"
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.28, trench_real_analysis.tex:32577–32586; 연습문제 7.1.25, tex:32942–32943 — 문제 '직사각형 위의 적분의 평균값 정리'는 출처의 정리에서 v 를 값이 1 인 상수함수로 둔 경우이다"
  - ref: lebl-basic-analysis
    loc: "5.2절 5.2.5소절 Exercises, 연습문제 5.2.4, 5.2.5 (p.197), 5.2.15 (p.199) — 문제 '직사각형 위의 적분의 평균값 정리', '0 이상이고 적분이 0 인 함수', '절댓값 함수의 적분가능성'과 같은 발상. 출처는 닫힌구간 위의 한 변수 함수에 대한 것이다"
added: 2026-12-02
---

:::exercise[y ≤ x 인 곳에서 1 인 함수의 적분]
$I = J = [0, 1]$이고, $y \le x$이면 $f(x, y) = 1$, $x < y$이면 $f(x, y) = 0$으로 정한 $f : I \times J \to \mathbb{R}$를 생각한다. 자연수 $N$에 대하여 $I \times J$의 분할 ($[0, 1]$의 $P_N$, $[0, 1]$의 $P_N$)의 하합 $L_N$과 상합 $U_N$을 구하고, $f$가 적분가능하며 $\int_{I \times J} f = \tfrac{1}{2}$임을 보여라.
:::

:::solution
분할과 작은 직사각형은 [[partition-of-a-rectangle|직사각형의 분할]]의 것이고, 다르부 합과 그 번호는 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 것이다.

**분할.** [[uniform-partition|균등 분할]]의 (1)에 의해 $[0, 1]$의 $P_N$의 점은 $x_i = i/N$($0 \le i \le N$)이고 모든 작은 구간의 길이가 $1/N$이다. 직사각형의 분할의 (6)에 의해 ($P_N$, $P_N$)은 $I \times J$의 분할이고, $(i, j)$번째 작은 직사각형은 $R_{i,j} = [(i - 1)/N, i/N] \times [(j - 1)/N, j/N]$, 넓이는 $1/N^2$이다. 모든 점에서 $|f| \le 1$이므로 $f$는 유계이다(다르부 합의 (1)의 (iv)).

**$m_{i,j}$와 $M_{i,j}$.** $1 \le i, j \le N$인 정수 $i$, $j$는 다음 네 경우 가운데 하나에 든다.

- (가) $j \le i - 1$이면, $R_{i,j}$의 점 $(x, y)$에서 $y \le j/N \le (i - 1)/N \le x$이므로 $f(x, y) = 1$이다. $f(R_{i,j}) = \{1\}$이므로 $m_{i,j} = M_{i,j} = 1$이다([[upper-bound-and-supremum]]의 (2)).
- (나) $j = i$이면, $R_{i,j}$의 점 $(i/N, (i - 1)/N)$에서 $f = 1$이고 점 $((i - 1)/N, i/N)$에서 $f = 0$이다. $f$의 값은 $0$이나 $1$이므로 $f(R_{i,j}) = \{0, 1\}$이고 $m_{i,j} = 0$, $M_{i,j} = 1$이다([[absolute-value]]의 (11)).
- (다) $j = i + 1$이면, 점 $(i/N, i/N)$에서 $f = 1$이고 점 $((i - 1)/N, (i + 1)/N)$에서 $f = 0$이므로, 같은 까닭으로 $m_{i,j} = 0$, $M_{i,j} = 1$이다.
- (라) $j \ge i + 2$이면, $R_{i,j}$의 점 $(x, y)$에서 $y \ge (j - 1)/N \ge (i + 1)/N > i/N \ge x$이므로 $f(x, y) = 0$이고 $m_{i,j} = M_{i,j} = 0$이다.

**하합.** $L_N = \sum_{i=1}^{N} \sum_{j=1}^{N} m_{i,j} \cdot N^{-2}$이고, [[finite-double-sum-of-reals|실수의 이중 합]]의 (2)에 의해 $L_N = N^{-2} \sum_{i=1}^{N} \sum_{j=1}^{N} m_{i,j}$이다. $i$를 정하면 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)을 $k = i - 1$에 쓰고 (가), (나), (다), (라)와 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (2)를 쓰면
$$
\begin{aligned}
\sum_{j=1}^{N} m_{i,j} &= \sum_{j=1}^{i-1} 1 + \sum_{j=i}^{N} 0 \\
&= i - 1
\end{aligned}
$$
이다. [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (3)에 의해 $\sum_{i=1}^{N} (i - 1) = (N - 1)N/2$이므로
$$
L_N = \frac{N - 1}{2N}
$$
이다.

**상합과 하합의 차.** $d_{i,j} = M_{i,j} - m_{i,j}$는 (나), (다)에서 $1$이고 (가), (라)에서 $0$이다. 다르부 합의 (7)과 이중 합의 (2)에 의해 $U_N - L_N = N^{-2} \sum_{i=1}^{N} \sum_{j=1}^{N} d_{i,j}$이다. $1 \le i \le N - 1$이면 유한 합의 쪼개기를 $k = i - 1$과 $k = i + 1$에서 두 번 쓰고 [[finite-sum-of-reals|실수의 유한 합]]의 (2), (3)을 쓰면
$$
\begin{aligned}
\sum_{j=1}^{N} d_{i,j} &= \sum_{j=1}^{i-1} 0 + (d_{i,i} + d_{i,i+1}) \\
&\qquad + \sum_{j=i+2}^{N} 0 = 2
\end{aligned}
$$
이다($i = N - 1$이면 마지막 합은 빈 합이다). $i = N$이면 실수의 유한 합의 (3)에 의해 $\sum_{j=1}^{N} d_{N,j} = \sum_{j=1}^{N-1} 0 + d_{N,N} = 1$이다. 다시 실수의 유한 합의 (3)과 유한 합의 선형성과 부등식의 (2)에 의해 $\sum_{i=1}^{N} \sum_{j=1}^{N} d_{i,j} = 2(N - 1) + 1 = 2N - 1$이므로
$$
\begin{aligned}
U_N - L_N &= \frac{2N - 1}{N^2}, \\
U_N &= \frac{N^2 + 3N - 2}{2N^2}
\end{aligned}
$$
이다.

**적분.** $L_N = \tfrac{1}{2} - \tfrac{1}{2N} \le \tfrac{1}{2}$이고 $U_N - \tfrac{1}{2} = \tfrac{3N - 2}{2N^2} > 0$이므로 $L_N \le \tfrac{1}{2} \le U_N$이다. 또 $U_N - L_N < 2N/N^2 = 2/N$이다. 양수 $\varepsilon$이 주어지면 [[archimedean-property]]의 (3)에 의해 $1/N < \varepsilon/2$인 자연수 $N$이 있고, 그 $N$에서 $U_N - L_N < \varepsilon$이다. [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (4)를 $r = \tfrac{1}{2}$에 쓰면 $f$는 적분가능하고 $\int_{I \times J} f = \tfrac{1}{2}$이다.
:::

:::exercise[절댓값 함수의 적분가능성]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이다. $f : I \times J \to \mathbb{R}$가 적분가능하면, $(x, y)$에서의 값이 $|f(x, y)|$인 함수 $|f| : I \times J \to \mathbb{R}$도 적분가능하고
$$
\left| \int_{I \times J} f \right| \le \int_{I \times J} |f|
$$
임을 보여라.
:::

:::solution
다르부 합과 그 번호는 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 것이다.

**유계.** [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 정의에 의해 $f$는 유계이고, 다르부 합의 (1)의 (iv)에 의해 모든 점 $p$에서 $|f(p)| \le \beta$인 실수 $\beta$가 있다. $\bigl||f(p)|\bigr| = |f(p)| \le \beta$이므로([[absolute-value]]의 (2), (1)) 같은 번호에 의해 $|f|$도 유계이다.

**작은 직사각형마다의 비교.** $(P, Q)$를 $I \times J$의 분할이라 하고 $D$를 그 $(i, j)$번째 작은 직사각형이라 하자. $D$는 공집합이 아니다([[partition-of-a-rectangle|직사각형의 분할]]의 (1)). $r = M_{i,j}(f) - m_{i,j}(f)$로 두면 다르부 합의 (3)의 (i)이 등호로 성립하므로, 같은 번호의 (iii)에 의해 $D$의 모든 점 $p$, $q$에서 $|f(p) - f(q)| \le r$이다. [[triangle-inequality]]의 (2)와 [[absolute-value]]의 (6)에 의해
$$
\begin{aligned}
|f(p)| - |f(q)| &\le \bigl||f(p)| - |f(q)|\bigr| \\
&\le |f(p) - f(q)| \le r
\end{aligned}
$$
이므로, 다르부 합의 (3)의 (ii)에서 (i)로 가는 방향을 $|f|$에 쓰면 $M_{i,j}(|f|) - m_{i,j}(|f|) \le M_{i,j}(f) - m_{i,j}(f)$이다. 넓이 $\Delta x_i \Delta y_j$는 양수이므로([[partition-of-a-rectangle|직사각형의 분할]]의 (1)) [[order-properties-of-reals]]의 (4)의 (iii)에 의해 양변에 곱해도 부등식이 유지된다. 다르부 합의 (7)과 [[finite-double-sum-of-reals|실수의 이중 합]]의 (2)의 항별 비교에 의해
$$
\begin{aligned}
&U(P, Q, |f|) - L(P, Q, |f|) \\
&\quad \le U(P, Q, f) - L(P, Q, f)
\end{aligned}
$$
이다.

**적분가능.** 양수 $\varepsilon$이 주어지면 [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (1)에 의해 $U(P, Q, f) - L(P, Q, f) < \varepsilon$인 분할 $(P, Q)$가 있고, 앞 문단에 의해 같은 분할에서 $U(P, Q, |f|) - L(P, Q, |f|) < \varepsilon$이다. 같은 판정의 (1)에 의해 $|f|$는 적분가능하다.

**부등식.** 모든 점에서 $-|f(p)| \le f(p) \le |f(p)|$이다([[absolute-value]]의 (6)). [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]의 (3)에 의해 $(-1)|f|$는 적분가능하고 그 적분은 $-\int_{I \times J} |f|$이며, 같은 항목의 (4)에 의해 $-\int_{I \times J} |f| \le \int_{I \times J} f \le \int_{I \times J} |f|$이다. [[absolute-value]]의 (7)에 의해 $\bigl|\int_{I \times J} f\bigr| \le \int_{I \times J} |f|$이다.
:::

:::exercise[0 이상이고 적분이 0 인 함수]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이다.

1. $f : I \times J \to \mathbb{R}$가 적분가능하고 모든 점에서 $0 \le f(p)$이며 $\int_{I \times J} f = 0$이면, $I \times J$의 모든 분할 $(P, Q)$와 모든 $(i, j)$에서 $m_{i,j} = 0$임을 보여라.
2. $F : I \times J \to \mathbb{R}$가 연속이고 모든 점에서 $0 \le F(p)$이며 $\int_{I \times J} F = 0$이면, 모든 점에서 $F(p) = 0$임을 보여라.
3. 2에서 연속이라는 가정을 뺄 수 없음을 예로 보여라.
:::

:::solution
분할과 그 번호는 [[partition-of-a-rectangle|직사각형의 분할]]의 것이고, 다르부 합은 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 것이다.

**1.** 분할 $(P, Q)$의 점을 $x_0, \dots, x_n$, $y_0, \dots, y_m$이라 하자. $(i, j)$번째 작은 직사각형의 모든 점에서 $0 \le f$이므로 다르부 합의 (1)의 (ii)에 의해 $0 \le m_{i,j}$이고, 넓이가 양수이므로 $0 \le m_{i,j} \Delta x_i \Delta y_j$이다([[order-properties-of-reals]]의 (4)의 (iv)). 어떤 $(k, l)$에서 $0 < m_{k,l}$이라 하자. 그러면 $0 < m_{k,l} \Delta x_k \Delta y_l$이므로([[order-properties-of-reals]]의 (4)의 (i)) [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)의 둘째 문장에 의해 $0 < \sum_{j=1}^{m} m_{k,j} \Delta x_k \Delta y_j$이고, 다른 $i$에서는 같은 (6)의 첫째 문장에 의해 $0 \le \sum_{j=1}^{m} m_{i,j} \Delta x_i \Delta y_j$이다. 다시 같은 (6)의 둘째 문장에 의해 $0 < L(P, Q, f)$이다. 그런데 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (2)에 의해 $L(P, Q, f) \le \int_{I \times J} f = 0$이므로 맞지 않는다. 따라서 모든 $m_{i,j}$는 $0$이다.

**2.** [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]의 (1)에 의해 $F$는 적분가능하므로 1을 쓸 수 있다. 어떤 점 $p = (p_1, p_2)$에서 $0 < F(p)$라 하자. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)에 의해 $I \times J$의 위상은 최대 거리의 부분공간 거리 $d'$의 거리위상이므로, [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)와 (1)에 의해 $d'(q, p) < \delta$인 모든 $q \in I \times J$에서 $|F(q) - F(p)| < F(p)/2$인 양수 $\delta$가 있다. 이런 $q$에서 [[absolute-value]]의 (8)에 의해 $F(p)/2 < F(q)$이다.

직사각형의 분할의 (6)에 의해 모든 작은 직사각형의 두 변의 길이가 $\delta$보다 작은 분할 ($[a, b]$의 $P_N$, $[c, d]$의 $P_N$)이 있고, 같은 항목의 (2)에 의해 $p$를 원소로 갖는 작은 직사각형, 곧 $(i, j)$번째 작은 직사각형이 있다. 그 작은 직사각형의 점 $q$에서는 같은 항목의 (7)에 의해 $|q_1 - p_1| \le \Delta x_i < \delta$, $|q_2 - p_2| \le \Delta y_j < \delta$이고, $d'(q, p) = \max\{|q_1 - p_1|, |q_2 - p_2|\}$는 둘 가운데 하나이므로([[metric-space-examples]]의 (5), (3)과 [[absolute-value]]의 (10)) $d'(q, p) < \delta$이다. 따라서 그 작은 직사각형의 모든 점에서 $F(p)/2 < F(q)$이고, 다르부 합의 (1)의 (ii)에 의해 $0 < F(p)/2 \le m_{i,j}$이다. 이것은 1과 맞지 않으므로 모든 점에서 $F(p) = 0$이다.

**3.** $a < x_0 < b$인 $x_0$와 $y_0 \in J$를 정하고, $(x_0, y_0)$에서 $1$, 그 밖의 점에서 $0$인 함수 $g$를 생각한다. 모든 점에서 $0 \le g$이고, [[integrals-on-a-rectangle-examples|직사각형 위의 적분의 예]]의 (4)에 의해 $g$는 적분가능하고 $\int_{I \times J} g = 0$이지만 $g(x_0, y_0) = 1 \ne 0$이다. 2에 의해 이 $g$는 연속이 아니다.
:::

:::exercise[직사각형 위의 적분의 평균값 정리]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이다. $F : I \times J \to \mathbb{R}$가 연속이면
$$
\int_{I \times J} F = F(p)\,(b - a)(d - c)
$$
인 점 $p \in I \times J$가 있음을 보여라.
:::

:::solution
$A = (b - a)(d - c)$로 두면 $0 < A$이다([[order-properties-of-reals]]의 (3)의 (i), (4)의 (i)).

**값의 범위.** [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]의 (1)에 의해 $F$는 적분가능하다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (3)에 의해 $F$가 최댓값을 갖는 점 $q$와 최솟값을 갖는 점 $q'$이 있고, 모든 점에서 $F(q') \le F(x, y) \le F(q)$이다. [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (3)을 $m = F(q')$, $M = F(q)$에 쓰면 $F(q')A \le \int_{I \times J} F \le F(q)A$이다. $\mu = A^{-1}\int_{I \times J} F$로 두면 양수 $A^{-1}$을 곱해([[order-properties-of-reals]]의 (6)의 (i), (iv))
$$
F(q') \le \mu \le F(q)
$$
이다.

**사잇값.** $\mu = F(q)$이면 $p = q$, $\mu = F(q')$이면 $p = q'$로 두면 된다. 그렇지 않으면 $F(q') < \mu < F(q)$이다. [[product-of-connected-spaces|두 연결공간의 곱]]의 (3)에 의해 $I \times J$는 보통 위상의 $\mathbb{R} \times \mathbb{R}$의 연결 부분집합이고, 그 위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (2)에 의해 $\mathcal{T}_d \otimes \mathcal{T}_d$이다. 닫힌 직사각형 위의 연속함수의 (1)에 의해 $I \times J$의 위상은 $(\mathcal{T}_d \otimes \mathcal{T}_d)|_{I \times J}$이므로, [[connected-space|연결공간]]의 연결 부분집합의 정의에 의해 $I \times J$는 이 위상으로 연결공간이다. $F$는 이 공간에서 보통 위상의 $\mathbb{R}$로의 연속함수이므로 [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]의 (1)에 의해 $F(p) = \mu$인 $p \in I \times J$가 있다.

어느 경우든 $F(p) = \mu$이고, $\int_{I \times J} F = \mu A = F(p)\,(b - a)(d - c)$이다.
:::

:::exercise[한 변수 함수 둘의 합의 적분가능성]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이다. $g : [a, b] \to \mathbb{R}$와 $h : [c, d] \to \mathbb{R}$가 유계이고, $f(x, y) = g(x) + h(y)$로 정한 $f : I \times J \to \mathbb{R}$를 생각한다.

1. $f$는 유계이고, $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{aligned}
   L(P, Q, f) &= (d - c)\,L(P, g) \\
   &\qquad + (b - a)\,L(Q, h), \\
   U(P, Q, f) &= (d - c)\,U(P, g) \\
   &\qquad + (b - a)\,U(Q, h)
   \end{aligned}
   $$
   임을 보여라.
2. $f$가 적분가능한 것은 정확히 $g$와 $h$가 모두 적분가능할 때이고, 그때 $\int_{I \times J} f = (d - c)\int_a^b g + (b - a)\int_c^d h$임을 보여라.
3. $[0, 1] \times [0, 1]$ 위에서 $x$가 유리수이면 $1 + y$, 무리수이면 $y$인 함수가 적분가능하지 않음을 보여라.
:::

:::solution
1차원의 다르부 합과 $m_i(g)$, $M_i(g)$는 [[darboux-sums|다르부 하합과 상합]]의 것이고, 직사각형 위의 다르부 합과 그 번호는 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 것이다. 집합 $x + A$는 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 것이다.

**1.** 모든 $x \in [a, b]$에서 $|g(x)| \le B$이고 모든 $y \in [c, d]$에서 $|h(y)| \le C$인 실수 $B$, $C$가 있으므로([[bounded-function|유계인 함수]]의 정의) [[triangle-inequality]]의 (1)에 의해 모든 점에서 $|f(x, y)| \le B + C$이고, $f$는 유계이다(직사각형 위의 다르부 합의 (1)의 (iv)).

$(P, Q)$의 점을 $x_0, \dots, x_n$과 $y_0, \dots, y_m$이라 하고, $(i, j)$를 정해 $A = [x_{i-1}, x_i]$, $B' = [y_{j-1}, y_j]$로 둔다. $x \in A$이면 $f(\{x\} \times B') = g(x) + h(B')$이고, $h(B')$는 공집합이 아니고 유계이므로 상한과 덧셈·곱셈의 (1)에 의해 $\inf f(\{x\} \times B') = g(x) + m_j(h)$이다. 그래서 직사각형 위의 다르부 합의 (4)의 함수 $\varphi$는 $\varphi(x) = g(x) + m_j(h)$이고, $\varphi(A) = m_j(h) + g(A)$이므로 다시 같은 (1)에 의해 $\inf \varphi(A) = m_j(h) + m_i(g)$이다. 직사각형 위의 다르부 합의 (4)에 의해 $\inf f(A \times B') = \inf \varphi(A)$이므로
$$
\begin{aligned}
m_{i,j}(f) &= m_i(g) + m_j(h), \\
M_{i,j}(f) &= M_i(g) + M_j(h)
\end{aligned}
$$
이다. 둘째 식은 같은 (4)의 $\Phi$와 상한으로 같은 방식으로 얻는다.

[[finite-double-sum-of-reals|실수의 이중 합]]의 (2)로 둘로 나누고 (3)을 쓰면
$$
\begin{aligned}
&L(P, Q, f) \\
&\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} m_i(g)\Delta x_i \cdot \Delta y_j \\
&\qquad + \sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \cdot m_j(h)\Delta y_j \\
&\quad = L(P, g) \sum_{j=1}^{m} \Delta y_j \\
&\qquad + \sum_{i=1}^{n} \Delta x_i \, L(Q, h)
\end{aligned}
$$
이고, [[partition-of-an-interval|구간의 분할]]의 (7)에 의해 $\sum_{j=1}^{m} \Delta y_j = d - c$, $\sum_{i=1}^{n} \Delta x_i = b - a$이다. $U$도 같다.

**2.** 1의 두 식을 빼면
$$
\begin{aligned}
&U(P, Q, f) - L(P, Q, f) \\
&\quad = (d - c)\bigl(U(P, g) - L(P, g)\bigr) \\
&\qquad + (b - a)\bigl(U(Q, h) - L(Q, h)\bigr)
\end{aligned}
$$
이고, 다르부 하합과 상합의 (3)에 의해 두 괄호는 $0$ 이상이다.

$f$가 적분가능하다고 하자. 양수 $\varepsilon$이 주어지면 [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (1)에 의해 $U(P, Q, f) - L(P, Q, f) < \varepsilon(d - c)$인 분할 $(P, Q)$가 있다. 위 식의 둘째 항은 $0$ 이상이므로 $(d - c)\bigl(U(P, g) - L(P, g)\bigr) < \varepsilon(d - c)$이고, 양수 $(d - c)^{-1}$을 곱하면 $U(P, g) - L(P, g) < \varepsilon$이다. [[integrability-criterion|리만 적분가능성의 판정]]의 (1)에 의해 $g$는 적분가능하다. $\varepsilon(b - a)$로 같은 일을 하면 $h$도 적분가능하다.

거꾸로 $g$와 $h$가 적분가능하다고 하자. $G(x, y) = g(x)$, $H(x, y) = h(y)$로 두면 [[integrals-on-a-rectangle-examples|직사각형 위의 적분의 예]]의 (1)에 의해 $G$, $H$는 적분가능하고 $\int_{I \times J} G = (d - c)\int_a^b g$, $\int_{I \times J} H = (b - a)\int_c^d h$이다. $f = G + H$이므로 [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]의 (3)에 의해 $f$는 적분가능하고 적분은 구하는 식이다. $f$가 적분가능할 때도 앞 문단에 의해 $g$, $h$가 적분가능하므로 같은 식이 성립한다.

**3.** 그 함수는 $g$를 $[0, 1]$ 위의 디리클레 함수, $h(y) = y$로 둔 $f$이다. $g$는 유계이지만 적분가능하지 않고([[riemann-integral]]의 (5)), $h$는 유계이다. 2에 의해 $f$는 적분가능하지 않다.
:::

:::exercise[연속이 아닐 때 평균값 정리가 깨지는 예]
1. 문제 1의 함수 $f$에 대하여 $\int_{I \times J} f = f(p) \cdot (1 - 0)(1 - 0)$인 점 $p \in [0, 1] \times [0, 1]$가 없음을 보여라. 곧 문제 4에서 $F$의 연속을 적분가능으로 바꿀 수 없다.
2. $a < b$, $c < d$이고 $g : [a, b] \times [c, d] \to \mathbb{R}$가 적분가능하며 값이 모두 $0$이나 $1$이라 하자. $0 < \int_{[a, b] \times [c, d]} g < (b - a)(d - c)$이면 $g$는 연속이 아님을 보여라.
:::

:::solution
**1.** 문제 1에 의해 $f$는 적분가능하고 $\int_{I \times J} f = \tfrac{1}{2}$이다. 모든 점 $p$에서 $f(p)$는 $0$이거나 $1$이므로 $f(p) \cdot 1 \cdot 1$은 $0$이거나 $1$이고, $\tfrac{1}{2}$과 같지 않다. 따라서 그런 점은 없다.

**2.** $g$가 연속이라 하자. 문제 4에 의해 $\int g = g(p)\,(b - a)(d - c)$인 점 $p$가 있다. $g(p) = 0$이면 적분은 $0$이고, $g(p) = 1$이면 적분은 $(b - a)(d - c)$이므로 어느 쪽이든 가정 $0 < \int g < (b - a)(d - c)$와 맞지 않는다. 따라서 $g$는 연속이 아니다. 특히 1의 함수 $f$는 $0 < \tfrac{1}{2} < 1$이므로 연속이 아니다.
:::
