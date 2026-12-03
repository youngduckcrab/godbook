---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 연습문제 2 (p.442)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 연습문제 26 (p.445)"
added: 2026-11-26
---

:::exercise[세 상태 정칙 연쇄의 고정 확률벡터와 수렴의 어림]
$$
P = \begin{pmatrix} 0 & 1/3 & 2/3 \\ 1 & 0 & 0 \\ 0 & 1/2 & 1/2 \end{pmatrix}
$$
이라 하자.

1. $P^q > O$인 가장 작은 자연수 $q$를 구하고, $P$가 정칙 연쇄임을 보여라.
2. $P$의 극한 행렬의 행 $w$를 구하라.
3. $n \ge 30$인 모든 정수 $n$과 모든 상태 $i$, $j$에서 $|(P^n)_{i,j} - w_j| \le \frac{1}{1000}$임을 보여라.
:::

:::solution
**(1)** $P$의 $(1, 1)$ 성분은 $0$이다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면
$$
\begin{gathered}
P^2 = \begin{pmatrix} 1/3 & 1/3 & 1/3 \\ 0 & 1/3 & 2/3 \\ 1/2 & 1/4 & 1/4 \end{pmatrix}, \\
P^3 = P^2 P = \begin{pmatrix} 1/3 & 5/18 & 7/18 \\ 1/3 & 1/3 & 1/3 \\ 1/4 & 7/24 & 11/24 \end{pmatrix}
\end{gathered}
$$
이다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)). $P^2$의 $(2, 1)$ 성분은 $0$이고 $P^3$의 성분은 모두 양수이므로 $P^q > O$인 가장 작은 자연수는 $q = 3$이다. 따라서 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 $P$는 정칙 연쇄이다.

**(2)** $v = (1, a, b)$로 두고 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (6)의 (ii)를 쓴다. 행렬의 곱의 (2)에 의해 $(vP)_1 = a$, $(vP)_2 = \frac{1}{3} + \frac{1}{2} b$이므로 $(vP)_1 = v_1$, $(vP)_2 = v_2$는
$$
a = 1, \qquad \tfrac{1}{3} + \tfrac{1}{2} b = a
$$
이고, $a = 1$, $b = \frac{4}{3}$이다. $s = 1 + 1 + \frac{4}{3} = \frac{10}{3}$이므로
$$
w = \tfrac{1}{s} v = \left( \tfrac{3}{10}, \tfrac{3}{10}, \tfrac{2}{5} \right)
$$
이다. 확인하면 $wP$의 성분은 $\frac{3}{10}$, $\frac{1}{10} + \frac{1}{5} = \frac{3}{10}$, $\frac{1}{5} + \frac{1}{5} = \frac{2}{5}$이다.

**(3)** $r = 3 \ge 2$이고, (1)에 의해 $P^3$의 모든 성분은 $\frac{1}{4}$ 이상이므로 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]에서 $q = 3$, $d = \frac{1}{4}$로 잡을 수 있다. 그러면 $1 - 2d = \frac{1}{2}$이다. $n \ge 30 = 10 \cdot 3$이므로 극한 정리의 (6)을 $k = 10$으로 쓰면 모든 $i$, $j$에서
$$
|(P^n)_{i,j} - w_j| \le \left( \tfrac{1}{2} \right)^{10} = \tfrac{1}{1024} < \tfrac{1}{1000}
$$
이다. 여기서 $w$는 극한 정리의 (4)의 $w$이고, 고정 벡터의 (3)에 의해 그것은 (2)에서 구한 하나뿐인 고정 확률벡터이다.
:::

:::exercise[정칙 연쇄의 거듭제곱이 이루는 연쇄]
$r$이 자연수이고 $P$가 정칙 연쇄인 $r \times r$ 전이행렬이며 $W$가 그 극한 행렬, $w$가 그 행이라 하자. $k$가 자연수일 때 다음을 증명하라.

1. $P^k$는 정칙 연쇄이다.
2. $P^k$의 극한 행렬은 $W$이다.
:::

:::solution
**(1)** $q$를 $P^q > O$인 자연수로 둔다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $(P^k)^q = P^{kq}$이고, $k \ge 1$이므로 $kq \ge q$이다. [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (2)에 의해 $P^{kq} > O$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $P^k$는 전이행렬이므로, $P^k$는 지수 $q$로 정칙 연쇄이다.

**(2)** [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)에 의해 $wP = w$이다. $m$에 대한 귀납법으로 모든 자연수 $m$에서 $wP^m = w$임을 보인다. $m = 1$이면 $P^1 = P$이므로 맞다. $wP^m = w$이면 거듭제곱의 (5)의 (ii)와 [[matrix-product-properties|행렬 곱의 성질]]의 (1)에 의해 $wP^{m+1} = w(P^m P) = (wP^m)P = wP = w$이다. 따라서 $w(P^k) = w$이고, $w$는 확률벡터이므로 $w$는 $P^k$의 고정 확률벡터이다.

(1)에 의해 $P^k$는 정칙 연쇄이므로, 고정 벡터의 (3)을 $P^k$에 쓰면 $P^k$의 고정 확률벡터는 $P^k$의 극한 행렬의 행 하나뿐이다. 따라서 그 행은 $w$이고, [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)를 $P^k$에 쓰면 $P^k$의 극한 행렬은 모든 행이 $w$인 행렬 $c_r w = W$이다.
:::

:::exercise[처음 분포에서 본 수렴의 빠르기]
$r \ge 2$이고 $P$가 정칙 연쇄인 $r \times r$ 전이행렬이며, $q$가 $P^q > O$인 자연수, $d$가 $d > 0$이고 $P^q$의 모든 성분이 $d$ 이상인 실수라 하자. $w$는 $P$의 극한 행렬의 행이다. $v$가 $1 \times r$ 확률벡터이고 $k$가 $0$ 이상인 정수, $n$이 $n \ge kq$인 정수이면 모든 상태 $j$에서
$$
|(vP^n)_j - w_j| \le (1 - 2d)^k
$$
임을 증명하라.
:::

:::solution
[[matrix-product|행렬의 곱]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해
$$
(vP^n)_j = \sum_{i \in \{1, \dots, r\}} v_i (P^n)_{i,j}
$$
이다. $v$는 확률벡터이므로 $v_1 + \cdots + v_r = 1$이고, 유한집합 위의 합의 (2)의 (ii)와 (4)의 (i)에 의해 $w_j = \sum_{i \in \{1, \dots, r\}} v_i w_j$이다. 같은 (4)의 (i)로 빼면
$$
\begin{aligned}
&(vP^n)_j - w_j \\
&\quad = \sum_{i \in \{1, \dots, r\}} v_i \bigl( (P^n)_{i,j} - w_j \bigr)
\end{aligned}
$$
이다. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (6)에 의해 모든 $i$에서 $|(P^n)_{i,j} - w_j| \le (1 - 2d)^k$이고, $v_i \ge 0$이므로 $|v_i((P^n)_{i,j} - w_j)| = v_i |(P^n)_{i,j} - w_j| \le v_i (1 - 2d)^k$이다. 유한집합 위의 합의 (4)의 (iii), (ii), (i)에 의해
$$
\begin{aligned}
&|(vP^n)_j - w_j| \\
&\quad \le \sum_{i \in \{1, \dots, r\}} v_i (1 - 2d)^k \\
&\quad = (1 - 2d)^k \sum_{i \in \{1, \dots, r\}} v_i \\
&\quad = (1 - 2d)^k
\end{aligned}
$$
이다.
:::

:::exercise[정칙 연쇄와 교환하는 전이행렬]
$r$이 자연수이고 $P$가 정칙 연쇄인 $r \times r$ 전이행렬이며 $W$가 그 극한 행렬, $w$가 그 행이라 하자. $Q$가 $PQ = QP$인 $r \times r$ 전이행렬이면 다음이 성립함을 증명하라.

1. $wQ = w$이다.
2. $QW = WQ = W$이다.
:::

:::solution
**(1)** [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)에 의해 $wP = w$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1)과 $PQ = QP$에 의해
$$
\begin{aligned}
(wQ)P &= w(QP) = w(PQ) \\
&= (wP)Q = wQ
\end{aligned}
$$
이므로 $wQ$는 $P$의 고정 행벡터이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (3)에 의해 $wQ$는 확률벡터이므로, 고정 벡터의 (3)에 의해 $wQ$는 하나뿐인 고정 확률벡터 $w$와 같다.

**(2)** [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)에 의해 $W = c_r w$이다. 확률벡터와 전이행렬의 (1)의 (i)에 의해 $Qc_r = c_r$이므로 행렬 곱의 성질의 (1)에 의해 $QW = (Qc_r)w = c_r w = W$이다. 또 (1)에 의해 $WQ = c_r(wQ) = c_r w = W$이다.
:::

:::exercise[대각성분 하나가 양수인 에르고딕 연쇄]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며, 어떤 상태 $a$에서 $p_{a,a} > 0$이라 하자. $P^{2r-1} > O$임을 증명하라. 따라서 $P$는 정칙 연쇄이다.
:::

:::solution
**걸음 수.** $P$는 에르고딕 연쇄이므로 모든 상태 $i$에서 $i$에서 $a$로 갈 수 있고, $a$에서 $i$로 갈 수 있다. [[accessible-states|갈 수 있는 상태]]의 (3)의 (ii)에 의해 상태 $i$마다 $0 \le n \le r - 1$이고 $(P^n)_{i,a} > 0$인 정수 $n$이 있다. 그런 정수는 $\{0, \dots, r - 1\}$의 원소이므로 그 가운데 가장 작은 것을 $n_i$로 둔다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 같은 방법으로 상태 $j$마다 $0 \le m \le r - 1$이고 $(P^m)_{a,j} > 0$인 정수 가운데 가장 작은 것을 $m_j$로 둔다.

**제자리에 머무는 걸음.** $0$ 이상인 모든 정수 $s$에서 $(P^s)_{a,a} \ge p_{a,a}^s$임을 $s$에 대한 귀납법으로 보인다. $s = 0$이면 $(P^0)_{a,a} = (I_r)_{a,a} = 1 = p_{a,a}^0$이다. $(P^s)_{a,a} \ge p_{a,a}^s$이면 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (iii)(전이행렬은 $O$ 이상이다)과 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
(P^{s+1})_{a,a} &\ge (P^s)_{a,a}\, p_{a,a} \\
&\ge p_{a,a}^{s}\, p_{a,a} = p_{a,a}^{s+1}
\end{aligned}
$$
이다(두 번째 부등식은 $p_{a,a} \ge 0$으로 양변에 곱한 것이고, 마지막 등식은 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). 실수의 거듭제곱의 (6)의 (i)에 의해 $p_{a,a}^s > 0$이므로 $(P^s)_{a,a} > 0$이다.

**결론.** 상태 $i$, $j$를 잡고 $s = (2r - 1) - n_i - m_j$로 두면 $n_i + m_j \le 2r - 2$이므로 $s \ge 1$이다. 경로의 합의 (4)의 (iii)을 두 번 쓰면
$$
\begin{aligned}
(P^{2r-1})_{i,j} &\ge (P^{n_i + s})_{i,a}\, (P^{m_j})_{a,j} \\
&\ge (P^{n_i})_{i,a}\, (P^{s})_{a,a}\, (P^{m_j})_{a,j}
\end{aligned}
$$
이고, 오른쪽의 세 인수는 모두 양수이다. 따라서 모든 $i$, $j$에서 $(P^{2r-1})_{i,j} > 0$, 곧 $P^{2r-1} > O$이다. $2r - 1$은 자연수이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 $P$는 정칙 연쇄이다.
:::

:::exercise[두 정칙 연쇄의 곱]
$$
\begin{gathered}
P = \begin{pmatrix} 1/2 & 1/2 \\ 1 & 0 \end{pmatrix}, \\
Q = \begin{pmatrix} 0 & 1 \\ 1/2 & 1/2 \end{pmatrix}
\end{gathered}
$$
이라 하자.

1. $P$와 $Q$가 둘 다 정칙 연쇄임을 보여라.
2. $PQ$와 $QP$는 전이행렬이지만 둘 다 정칙 연쇄가 아님을 보여라.
:::

:::solution
**(1)** [[examples-of-regular-chains|정칙 연쇄의 예]]의 (2)의 꼴 $\begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$에서 $P$는 $a = \frac{1}{2}$, $b = 1$이고 $Q$는 $a = 1$, $b = \frac{1}{2}$이다. 두 경우 모두 $a > 0$, $b > 0$이고 $a + b = \frac{3}{2} < 2$이므로 같은 (2)의 (ii)에 의해 $P$와 $Q$는 정칙 연쇄이다.

**(2)** [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $PQ$와 $QP$는 전이행렬이다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면
$$
\begin{gathered}
PQ = \begin{pmatrix} 1/4 & 3/4 \\ 0 & 1 \end{pmatrix}, \\
QP = \begin{pmatrix} 1 & 0 \\ 3/4 & 1/4 \end{pmatrix}
\end{gathered}
$$
이다. $r = 2$이고 $PQ$의 $(2, 2)$ 성분과 $QP$의 $(1, 1)$ 성분이 $1$이므로, [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 $PQ$와 $QP$는 정칙 연쇄가 아니다.
:::
