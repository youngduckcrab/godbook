---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 연습문제 7.1.2, trench_real_analysis.tex:32754–32765 — 문제 'x₁x₂² 의 적분을 다르부 합으로'와 같은 종류(직사각형 위의 다항식의 적분을 정의에서 구하기). 출처의 함수는 (a)의 3x + 2y 와 (b)의 xy 이다"
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 연습문제 7.1.30, trench_real_analysis.tex:32995–33017 — 문제 'x₁x₂² 의 적분을 다르부 합으로'와 같은 발상(두 변수의 곱 꼴인 함수의 적분이 한 변수 적분의 곱이 됨을 다르부 합으로 보이기). 출처는 적분가능한 f(x), g(y) 의 곱을 앞의 정리들로 다룬다"
  - ref: lebl-basic-analysis-2
    loc: "10.2절 10.2.1소절 Exercises, 연습문제 10.2.5 (p.107) — 문제 'x₁x₂² 의 적분을 다르부 합으로'와 같은 결론(곱 꼴 g(x)h(y) 의 적분이 두 적분의 곱). 출처는 연속인 g, h 에 대해 묻고 푸비니 정리를 쓸 수 있다"
added: 2026-12-03
---

:::exercise[두 좌표의 최댓값의 다르부 합]
$(0, 0)$과 $(2, 3)$이 정하는 $\mathbb{R}^2$의 닫힌 상자 $R$ 위에서 $f(x) = \max\{x_1, x_2\}$로 정한 $f : R \to \mathbb{R}$를 생각한다.

1. $c_1 \le d_1$, $c_2 \le d_2$이고 $(c_1, c_2)$와 $(d_1, d_2)$가 정하는 닫힌 상자 $Q$가 $R$에 포함되면 $\inf f(Q) = \max\{c_1, c_2\}$, $\sup f(Q) = \max\{d_1, d_2\}$임을 보여라.
2. $P_1 = \{0, 1, 2\}$, $P_2 = \{0, 1, 3\}$인 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f)$와 $U(\mathbf{P}, f)$를 구하라.
3. $P'_1 = \{0, 1, 2\}$, $P'_2 = \{0, 1, 2, 3\}$인 분할 $\mathbf{P}'$에서 $L(\mathbf{P}', f)$와 $U(\mathbf{P}', f)$를 구하고, 2의 값과의 크기 관계가 어느 정리와 맞는지 밝혀라.
:::

:::solution
$f$는 유계이다. $R$의 모든 점에서 $0 \le f(x) \le 3$이기 때문이다([[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (1)의 (iv)).

**1.** $x \in Q$이면 $c_1 \le x_1$, $c_2 \le x_2$이므로 $c_1 \le \max\{x_1, x_2\}$, $c_2 \le \max\{x_1, x_2\}$이고 따라서 $\max\{c_1, c_2\} \le f(x)$이다. 같은 방식으로 $f(x) \le \max\{d_1, d_2\}$이다. 상자 위의 다르부 합의 (1)의 (ii)에 의해 $\max\{c_1, c_2\} \le \inf f(Q)$, $\sup f(Q) \le \max\{d_1, d_2\}$이다. 한편 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (1)에 의해 $(c_1, c_2) \in Q$, $(d_1, d_2) \in Q$이므로, 같은 (1)의 (i)에 의해 $\inf f(Q) \le f(c_1, c_2) = \max\{c_1, c_2\}$이고 $\max\{d_1, d_2\} = f(d_1, d_2) \le \sup f(Q)$이다. [[order-properties-of-reals]]의 (1)의 (ii)에 의해 두 등식이 성립한다.

**2.** [[partition-of-a-box|상자의 분할]]의 정의에 의해 $\mathbf{P}$의 작은 상자는 넷이고, (2)에 의해 그 부피는 두 변의 길이의 곱이다. 1로 하한 $m_\alpha$와 상한 $M_\alpha$를 구하면 다음과 같다.

| 작은 상자 | 부피 | $m_\alpha$ | $M_\alpha$ |
|---|---|---|---|
| $[0, 1]$, $[0, 1]$ | $1$ | $0$ | $1$ |
| $[0, 1]$, $[1, 3]$ | $2$ | $1$ | $3$ |
| $[1, 2]$, $[0, 1]$ | $1$ | $1$ | $2$ |
| $[1, 2]$, $[1, 3]$ | $2$ | $1$ | $3$ |

표의 첫 열은 첫째 좌표와 둘째 좌표의 범위이다. 다르부 합의 정의에 의해
$$
\begin{aligned}
L(\mathbf{P}, f) &= 0 + 2 + 1 + 2 = 5, \\
U(\mathbf{P}, f) &= 1 + 6 + 2 + 6 = 15
\end{aligned}
$$
이다.

**3.** $\mathbf{P}'$의 작은 상자는 여섯이고 모두 부피가 $1$이다. 1로 구하면

| 작은 상자 | $m_\alpha$ | $M_\alpha$ |
|---|---|---|
| $[0, 1]$, $[0, 1]$ | $0$ | $1$ |
| $[0, 1]$, $[1, 2]$ | $1$ | $2$ |
| $[0, 1]$, $[2, 3]$ | $2$ | $3$ |
| $[1, 2]$, $[0, 1]$ | $1$ | $2$ |
| $[1, 2]$, $[1, 2]$ | $1$ | $2$ |
| $[1, 2]$, $[2, 3]$ | $2$ | $3$ |

이므로 $L(\mathbf{P}', f) = 0 + 1 + 2 + 1 + 1 + 2 = 7$, $U(\mathbf{P}', f) = 1 + 2 + 3 + 2 + 2 + 3 = 13$이다. 모든 $k$에서 $P_k \subseteq P'_k$이므로 $\mathbf{P}'$은 $\mathbf{P}$의 세분이고([[refinement-of-a-box-partition|상자의 분할의 세분]]의 정의), $5 \le 7 \le 13 \le 15$는 [[refinement-and-darboux-sums-on-a-box|세분과 상자 위의 다르부 합]]의 (1)의 (ii)가 말하는 부등식이다. 상합과 하합의 차는 $10$에서 $6$으로 줄었다.
:::

:::exercise[두 상자의 합집합]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자를 $Q_1$, $(1, 0)$과 $(2, 1)$이 정하는 닫힌 상자를 $Q_2$, $(1, 1)$과 $(2, 2)$가 정하는 닫힌 상자를 $Q_3$이라 하자.

1. $Q_1 \cup Q_2$는 $(0, 0)$과 $(2, 1)$이 정하는 닫힌 상자임을 보여라.
2. $Q_1 \cup Q_3$은 닫힌 상자가 아님을 보여라.
:::

:::solution
**1.** $(0, 0)$과 $(2, 1)$이 정하는 닫힌 상자를 $Q$라 하자. $x \in Q_1$이면 $0 \le x_1 \le 1 \le 2$, $0 \le x_2 \le 1$이므로 $x \in Q$이고, $x \in Q_2$이면 $0 \le 1 \le x_1 \le 2$, $0 \le x_2 \le 1$이므로 $x \in Q$이다. 거꾸로 $x \in Q$라 하자. $x_1 \le 1$이면 $0 \le x_1 \le 1$이어서 $x \in Q_1$이고, $1 < x_1$이면 $1 \le x_1 \le 2$이어서 $x \in Q_2$이다([[order-properties-of-reals]]의 (1)의 (iv)로 두 경우가 전부이다). 따라서 $Q_1 \cup Q_2 = Q$이다.

**2.** $Q_1 \cup Q_3$이 $a$와 $b$가 정하는 닫힌 상자라 하자. $(0, 0) \in Q_1$이므로 $a_1 \le 0$, $a_2 \le 0$이고, $(2, 2) \in Q_3$이므로 $2 \le b_1$, $2 \le b_2$이다. 그러면 $a_1 \le 2 \le b_1$, $a_2 \le 0 \le b_2$이므로 $(2, 0)$은 그 상자의 원소이다. 그런데 $(2, 0)$은 첫째 좌표가 $1$보다 커서 $Q_1$에 들지 않고, 둘째 좌표가 $1$보다 작아서 $Q_3$에 들지 않는다. 모순이므로 $Q_1 \cup Q_3$은 닫힌 상자가 아니다. 두 상자가 점 $(1, 1)$에서만 만나도 합집합은 상자가 아닐 수 있다.
:::

:::exercise[상수를 더한 함수의 다르부 합과 적분]
$n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자, $f : R \to \mathbb{R}$는 유계, $c$는 실수이다. $x$에서의 값이 $f(x) + c$인 함수를 $f + c$로 쓴다.

1. $R$의 모든 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f + c) = L(\mathbf{P}, f) + c\operatorname{vol}(R)$, $U(\mathbf{P}, f + c) = U(\mathbf{P}, f) + c\operatorname{vol}(R)$임을 보여라.
2. $f$가 리만 적분가능하면 $f + c$도 리만 적분가능하고 $\int_R (f + c) = \int_R f + c\operatorname{vol}(R)$임을 보여라.
:::

:::solution
$f + c$는 값이 $c$인 상수함수와 $f$의 합이므로 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (2)에 의해 유계이다.

**1.** $D$가 $R$의 공집합이 아닌 부분집합이면 $\inf (f + c)(D) = \inf f(D) + c$이다. 실제로 $D$의 모든 점 $p$에서 $\inf f(D) \le f(p)$이므로 $\inf f(D) + c \le f(p) + c$이고, 상자 위의 다르부 합의 (1)의 (ii)에 의해 $\inf f(D) + c \le \inf (f + c)(D)$이다. 거꾸로 $D$의 모든 점에서 $\inf (f + c)(D) \le f(p) + c$이므로 $\inf (f + c)(D) - c \le f(p)$이고, 같은 (ii)에 의해 $\inf (f + c)(D) - c \le \inf f(D)$이다. 같은 방식으로 $\sup (f + c)(D) = \sup f(D) + c$이다.

$D = R_\alpha$로 두면 모든 $\alpha \in \Lambda(\mathbf{P})$에서 $m_\alpha(f + c) = m_\alpha(f) + c$이다. [[sum-over-a-finite-set]]의 (4)의 선형성과 [[partition-of-a-box|상자의 분할]]의 (4)에 의해
$$
\begin{aligned}
L(\mathbf{P}, f + c) \\
&= \sum_{\alpha} \bigl(m_\alpha(f) + c\bigr) \\
&\qquad \cdot \operatorname{vol}(R_\alpha) \\
&= L(\mathbf{P}, f) \\
&\qquad + c \sum_{\alpha} \operatorname{vol}(R_\alpha) \\
&= L(\mathbf{P}, f) + c\operatorname{vol}(R)
\end{aligned}
$$
이다($\alpha$는 $\Lambda(\mathbf{P})$를 지난다). $U$도 같다.

**2.** $I = \int_R f$로 두고 양수 $\varepsilon$을 정한다. [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)의 (ii)에 의해 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$인 분할 $\mathbf{P}$가 있고, 같은 항목의 (2)에 의해 $L(\mathbf{P}, f) \le I \le U(\mathbf{P}, f)$이다. 1에 의해
$$
\begin{aligned}
L(\mathbf{P}, f + c) &\le I + c\operatorname{vol}(R) \\
&\le U(\mathbf{P}, f + c)
\end{aligned}
$$
이고 $U(\mathbf{P}, f + c) - L(\mathbf{P}, f + c) = U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$이다. $\varepsilon$은 아무 양수였으므로 같은 항목의 (10)에 의해 $f + c$는 리만 적분가능하고 $\int_R (f + c) = I + c\operatorname{vol}(R)$이다.
:::

:::exercise[x₁x₂² 의 적분을 다르부 합으로]
$(0, 0)$과 $(1, 2)$가 정하는 $\mathbb{R}^2$의 닫힌 상자 $R$ 위에서 $f(x) = x_1 x_2^2$으로 정한 $f : R \to \mathbb{R}$를 생각한다. $u(s) = s$로 정한 $u : [0, 1] \to \mathbb{R}$와 $v(s) = s^2$으로 정한 $v : [0, 2] \to \mathbb{R}$를 쓴다.

1. $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   L(\mathbf{P}, f) &= L(P_1, u)\,L(P_2, v), \\
   U(\mathbf{P}, f) &= U(P_1, u)\,U(P_2, v)
   \end{aligned}
   $$
   임을 보여라. 오른쪽은 구간 위의 함수의 다르부 합이다.
2. $f$가 리만 적분가능하고 $\int_R f = \tfrac{4}{3}$임을 보여라.
:::

:::solution
$\mathbf{P}$의 $k$번째 축의 점을 $t_{k,0}, \dots, t_{k,\ell_k}$로 쓴다([[partition-of-a-box|상자의 분할]]). $P_1$은 $[0, 1]$의 분할이고 $P_2$는 $[0, 2]$의 분할이다.

**1.** $\alpha \in \Lambda(\mathbf{P})$이고 $i = \alpha(1)$, $j = \alpha(2)$라 하자. $x \in R_\alpha$이면 $0 \le t_{1,i-1} \le x_1 \le t_{1,i}$이고 $0 \le t_{2,j-1} \le x_2 \le t_{2,j}$이다. [[order-properties-of-reals]]의 (7)의 (ii)에 의해 $t_{2,j-1}^2 \le x_2^2 \le t_{2,j}^2$이고, 같은 항목의 (11)의 (i)에 의해
$$
t_{1,i-1}\, t_{2,j-1}^2 \le f(x) \le t_{1,i}\, t_{2,j}^2
$$
이다. 두 꼭짓점 $(t_{1,i-1}, t_{2,j-1})$, $(t_{1,i}, t_{2,j})$는 $R_\alpha$의 원소이고([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (1)) 그 값이 양 끝이므로, 문제 1의 해의 1과 같은 논법으로 $m_\alpha = t_{1,i-1}\, t_{2,j-1}^2$, $M_\alpha = t_{1,i}\, t_{2,j}^2$이다.

한편 $u$와 $v$는 단조증가이므로(뒤의 것은 순서 성질의 (7)의 (ii)) [[monotone-implies-integrable|단조함수의 적분가능성]]의 (2)에 의해 $P_1$의 $i$번째 작은 구간에서 $u$의 하한은 $t_{1,i-1}$이고, $P_2$의 $j$번째 작은 구간에서 $v$의 하한은 $t_{2,j-1}^2$이다. 상한은 오른쪽 끝의 값이다. 상자의 분할의 (2)에 의해 $\operatorname{vol}(R_\alpha) = \Delta t_{1,i}\,\Delta t_{2,j}$이므로
$$
\begin{aligned}
m_\alpha \operatorname{vol}(R_\alpha) &= \bigl(t_{1,i-1}\,\Delta t_{1,i}\bigr) \\
&\qquad \cdot \bigl(t_{2,j-1}^2\,\Delta t_{2,j}\bigr)
\end{aligned}
$$
이다. 상자의 분할의 (1)의 (iii)을 $c_{1,i} = t_{1,i-1}\Delta t_{1,i}$, $c_{2,j} = t_{2,j-1}^2 \Delta t_{2,j}$에 쓰고 [[sum-over-a-finite-set]]의 (2)로 유한집합 위의 합을 $\sum_{i=1}^{\ell_1}$ 꼴로 읽으면
$$
\begin{aligned}
L(\mathbf{P}, f) &= \Bigl(\sum_{i=1}^{\ell_1} t_{1,i-1}\Delta t_{1,i}\Bigr) \\
&\qquad \cdot \Bigl(\sum_{j=1}^{\ell_2} t_{2,j-1}^2 \Delta t_{2,j}\Bigr)
\end{aligned}
$$
이고, 두 인수는 [[darboux-sums]]의 정의에 의해 $L(P_1, u)$와 $L(P_2, v)$이다. $U$도 같다.

**2.** [[riemann-integral-examples|리만 적분의 예]]의 (1), (2)에 의해 $u$, $v$는 적분가능하고 $\int_0^1 u = \tfrac{1}{2}$, $\int_0^2 v = \tfrac{8}{3}$이며, 같은 항목의 (3)에 의해 모든 분할에서
$$
\begin{gathered}
L(P_1, u) \le \tfrac{1}{2} \le U(P_1, u), \\
L(P_2, v) \le \tfrac{8}{3} \le U(P_2, v)
\end{gathered}
$$
이다. 1에서 본 하한은 모두 $0$ 이상이므로 네 다르부 합은 $0$ 이상이고, 순서 성질의 (11)의 (i)과 1에 의해
$$
L(\mathbf{P}, f) \le \tfrac{1}{2} \cdot \tfrac{8}{3} = \tfrac{4}{3} \le U(\mathbf{P}, f)
$$
이다. 또 [[darboux-sums]]의 (2)에 의해 $U(P_1, u) \le 1 \cdot 1 = 1$, $L(P_2, v) \le 4 \cdot 2 = 8$이므로
$$
\begin{aligned}
&U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
&= U(P_1, u)\bigl(U(P_2, v) - L(P_2, v)\bigr) \\
&\quad + L(P_2, v)\bigl(U(P_1, u) - L(P_1, u)\bigr) \\
&\le \bigl(U(P_2, v) - L(P_2, v)\bigr) \\
&\quad + 8\bigl(U(P_1, u) - L(P_1, u)\bigr)
\end{aligned}
$$
이다. 양수 $\varepsilon$이 주어지면 [[integrability-criterion|리만 적분가능성의 판정]]의 (1)에 의해 $U(P_1, u) - L(P_1, u) < \tfrac{\varepsilon}{16}$인 $[0, 1]$의 분할 $P_1$과 $U(P_2, v) - L(P_2, v) < \tfrac{\varepsilon}{2}$인 $[0, 2]$의 분할 $P_2$가 있다. 이 둘로 만든 $R$의 분할 $\mathbf{P}$에서 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이고 $L(\mathbf{P}, f) \le \tfrac{4}{3} \le U(\mathbf{P}, f)$이다. [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $f$는 리만 적분가능하고 $\int_R f = \tfrac{4}{3}$이다.
:::

:::exercise[하합이 하적분에 닿지 않는 함수]
$(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자 $R$ 위에서 $f(x) = x_1$로 정한 $f : R \to \mathbb{R}$를 생각한다.

1. $R$의 모든 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f) < \tfrac{1}{2} < U(\mathbf{P}, f)$임을 보여라.
2. $f$가 리만 적분가능하고 $\int_R f = \tfrac{1}{2}$임을 보이고, 하합의 집합 $\{L(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$이 최댓값을 갖지 않음을 보여라.
:::

:::solution
$u(s) = s$로 정한 $u : [0, 1] \to \mathbb{R}$와 값이 $1$인 상수함수 $w : [0, 1] \to \mathbb{R}$를 쓰면 $f(x) = u(x_1)\,w(x_2)$이다.

**1.** 문제 4의 해의 1과 같은 논법으로, $\alpha(1) = i$, $\alpha(2) = j$이면 $m_\alpha = t_{1,i-1} \cdot 1$이고 $M_\alpha = t_{1,i} \cdot 1$이며
$$
\begin{aligned}
L(\mathbf{P}, f) &= L(P_1, u)\,L(P_2, w), \\
U(\mathbf{P}, f) &= U(P_1, u)\,U(P_2, w)
\end{aligned}
$$
이다. [[darboux-sums]]의 (5)에 의해 $L(P_2, w) = U(P_2, w) = 1$이므로 $L(\mathbf{P}, f) = L(P_1, u)$, $U(\mathbf{P}, f) = U(P_1, u)$이다.

$P_1$의 점을 $s_0, \dots, s_\ell$로 쓰자($s_0 = 0$, $s_\ell = 1$). [[telescoping-sum|망원 합]]의 (1)에 의해 $\sum_{i=1}^{\ell} (s_i^2 - s_{i-1}^2) = 1$이므로
$$
\begin{aligned}
&\tfrac{1}{2} - L(P_1, u) \\
&= \sum_{i=1}^{\ell} \Bigl(\tfrac{s_i^2 - s_{i-1}^2}{2} - s_{i-1}(s_i - s_{i-1})\Bigr) \\
&= \sum_{i=1}^{\ell} \tfrac{1}{2}(s_i - s_{i-1})^2
\end{aligned}
$$
이다. [[partition-of-an-interval]]의 (2)에 의해 $s_i - s_{i-1} > 0$이므로 각 항이 양수이고 $\ell \ge 1$이어서 합도 양수이다. 곧 $L(\mathbf{P}, f) < \tfrac{1}{2}$이다. 같은 계산으로 $U(P_1, u) - \tfrac{1}{2} = \sum_{i=1}^{\ell} \tfrac{1}{2}(s_i - s_{i-1})^2 > 0$이다.

**2.** [[riemann-integral-examples|리만 적분의 예]]의 (1)에 의해 $u$는 적분가능하고 $\int_0^1 u = \tfrac{1}{2}$이다. 양수 $\varepsilon$이 주어지면 [[integrability-criterion|리만 적분가능성의 판정]]의 (1)에 의해 $U(P_1, u) - L(P_1, u) < \varepsilon$인 $[0, 1]$의 분할 $P_1$이 있고, 이것과 아무 $P_2$로 만든 분할 $\mathbf{P}$에서 1에 의해 $L(\mathbf{P}, f) < \tfrac{1}{2} < U(\mathbf{P}, f)$, $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이다. [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $f$는 적분가능하고 $\int_R f = \tfrac{1}{2}$이다.

따라서 하적분은 $\tfrac{1}{2}$이고, 이것은 하합의 집합의 상한이다. 그 집합에 최댓값 $L(\mathbf{Q}, f)$가 있다면 상한과 같아 $L(\mathbf{Q}, f) = \tfrac{1}{2}$이어야 하는데([[upper-bound-and-supremum]]), 1에 의해 그런 분할은 없다. 적분가능한 함수에서도 하적분과 상적분은 다르부 합으로 실제로 닿는 값이 아니라 한없이 가까워지는 값일 수 있다.
:::
