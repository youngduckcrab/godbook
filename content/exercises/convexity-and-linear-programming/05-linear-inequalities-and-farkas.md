---
written_by: Claude
status: reviewed
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5, Theorem 3 (p.10) — 문제 '모든 성분이 양수인 해'의 진술이 이 정리와 같다(출처의 증명은 행공간과 영공간을 쓰고, 풀이는 파르카스 보조정리를 쓴다)"
  - ref: gallier-convex-sets
    loc: "4장, Proposition 4.10 뒤의 문장 (p.51) — 문제 '두 다면체의 합'과 같은 발상(폴리토프의 민코프스키 합이 폴리토프라는 것을 독자에게 맡긴다)"
  - ref: nathanson-polytopes-farkas
    loc: "두 부분집합의 합의 정의가 있는 문단 (p.11) — 문제 '두 다면체의 합'과 같은 연산(출처는 유한생성 볼록 뿔과 폴리토프의 합이 다면체라고 예고한다)"
added: 2026-12-22
---

:::exercise[부등식 네 개에 해가 있을 우변]
$b \in \mathbb{R}^4$라 하자. $x \in \mathbb{R}^2$에 관한 일차부등식계
$$
\begin{aligned}
2x_1 + x_2 &\le b_1, \\
-x_1 + x_2 &\le b_2, \\
-x_1 - 2x_2 &\le b_3, \\
x_2 &\le b_4
\end{aligned}
$$
를 생각한다.

1. $x_1$을 없애고 이어 $x_2$를 없애, 해가 있을 조건을 $b$에 관한 부등식으로 구하라.
2. $b = (2, 1, -1, -1)$이면 해가 없다. [[farkas-lemma|파르카스 보조정리]]의 (1)의 (나)를 만족하는 $y$를 하나 찾아라.
3. $b = (2, 1, -3, 3)$일 때 해를 모두 구하라.
:::

:::solution
**1.** $x_2$를 정했을 때 $x_1$에 관한 조건은
$$
\begin{gathered}
x_1 \le \tfrac{1}{2}(b_1 - x_2), \\
x_1 \ge x_2 - b_2, \quad x_1 \ge -2x_2 - b_3
\end{gathered}
$$
이다. 그런 $x_1$이 있는 것은 정확히 두 하계가 모두 상계 이하일 때, 곧 $3x_2 \le b_1 + 2b_2$이고 $-3x_2 \le b_1 + 2b_3$일 때이다. 여기에 $x_2 \le b_4$를 더하면 $x_2$에 관한 조건은
$$
\begin{gathered}
x_2 \ge -\tfrac{1}{3}(b_1 + 2b_3), \\
x_2 \le \tfrac{1}{3}(b_1 + 2b_2), \quad x_2 \le b_4
\end{gathered}
$$
이다. 그런 $x_2$가 있는 것은 정확히 하계가 두 상계 이하일 때이다. 정리하면 해가 있는 것은 정확히
$$
\begin{aligned}
0 &\le b_1 + b_2 + b_3, \\
0 &\le b_1 + 2b_3 + 3b_4
\end{aligned}
$$
일 때이다. [[fourier-motzkin-elimination|푸리에–모츠킨 소거]]의 (1)을 두 번 쓴 것이다.

**2.** 둘째 조건의 값이 $2 - 2 - 3 = -3$이다. 이 조건의 계수를 그대로 모아 $y = (1, 0, 2, 3)$으로 둔다. 계를 $Ax \le b$로 쓰면 $A^T y$의 두 성분은 $2 - 2 = 0$과 $1 - 4 + 3 = 0$이고, $y \ge 0$, $\langle b, y \rangle = -3 < 0$이다.

**3.** $2 + 1 - 3 = 0$, $2 - 6 + 9 = 5$이므로 1에 의해 해가 있다. $x$가 해라 하고 $w = (1, 1, 1, 0)$으로 두자. $A^T w = 0$이고 $\langle b, w \rangle = 0$이므로
$$
\begin{aligned}
\langle b - Ax, w \rangle &= \langle b, w \rangle - \langle x, A^T w \rangle \\
&= 0
\end{aligned}
$$
이다. $b - Ax \ge 0$, $w \ge 0$이므로 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (5)의 (i)에 의해 앞의 세 부등식은 등호로 성립한다. $2x_1 + x_2 = 2$, $-x_1 + x_2 = 1$에서 $x = (\frac{1}{3}, \frac{4}{3})$이다. 이 점에서 $-\frac{1}{3} - \frac{8}{3} = -3$이고 $\frac{4}{3} \le 3$이므로 실제로 해이다. 따라서 해는 $(\frac{1}{3}, \frac{4}{3})$ 하나이다.
:::

:::exercise[공간의 세 벡터가 생성하는 볼록 뿔]
$\mathbb{R}^3$에서 $w_1 = (1, 1, 0)$, $w_2 = (0, 1, 1)$, $w_3 = (1, 0, 1)$이고 $K = \operatorname{cone}(w_1, w_2, w_3)$이라 하자.

1. $K$를 일차부등식 세 개로 적어라.
2. $(1, 2, 4) \notin K$임을, 모든 $k$에서 $\langle w_k, v \rangle \ge 0$이고 $\langle (1, 2, 4), v \rangle < 0$인 $v$를 찾아 보여라.
3. $(1, 1, 1)$은 $K$의 원소이지만, $0$ 이상인 정수 $y_1, y_2, y_3$으로 $y_1w_1 + y_2w_2 + y_3w_3$으로 쓸 수는 없음을 보여라.
:::

:::solution
**1.** $x = y_1w_1 + y_2w_2 + y_3w_3$은 $x_1 = y_1 + y_3$, $x_2 = y_1 + y_2$, $x_3 = y_2 + y_3$이라는 말이고, 이것을 풀면
$$
\begin{aligned}
y_1 &= \tfrac{1}{2}(x_1 + x_2 - x_3), \\
y_2 &= \tfrac{1}{2}(-x_1 + x_2 + x_3), \\
y_3 &= \tfrac{1}{2}(x_1 - x_2 + x_3)
\end{aligned}
$$
하나뿐이다. [[finitely-generated-convex-cone|유한생성 볼록 뿔]]의 정의에 의해 $x \in K$인 것은 정확히 이 $y$가 $y \ge 0$일 때이다. 따라서
$$
\begin{aligned}
K = \{x \in \mathbb{R}^3 :\ & x_3 \le x_1 + x_2, \\
& x_1 \le x_2 + x_3, \\
& x_2 \le x_1 + x_3\}
\end{aligned}
$$
이다.

**2.** $v = (1, 1, -1)$로 둔다. $\langle w_1, v \rangle = 2$, $\langle w_2, v \rangle = 0$, $\langle w_3, v \rangle = 0$이고 $\langle (1, 2, 4), v \rangle = -1$이다. 유한생성 볼록 뿔의 (5)에 의해 $(1, 2, 4) \notin K$이다.

**3.** 1의 식에 $x = (1, 1, 1)$을 넣으면 $y = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2})$이다. $y \ge 0$이므로 $(1, 1, 1) \in K$이다. 이런 $y$는 하나뿐이고 정수가 아니므로 정수 계수로는 쓸 수 없다. 성분이 정수인 점이고 생성하는 벡터의 성분도 정수이지만 계수까지 정수로 잡을 수 있는 것은 아니다.
:::

:::exercise[두 다면체의 합]
$P$, $Q$가 $\mathbb{R}^n$의 [[polyhedron|다면체]]라 하고 $P + Q = \{p + q : p \in P,\ q \in Q\}$로 두자($n$은 자연수).

1. $P + Q$가 다면체임을 보여라.
2. $\mathbb{R}^2$에서 $P = \{x : 0 \le x_1 \le 1,\ x_2 = 0\}$, $Q = \{x : x_1 \le x_2,\ -x_1 \le x_2\}$일 때 $P + Q$를 일차부등식 세 개로 적어라.
:::

:::solution
**1.** $\mathbb{R}^{2n}$의 원소는 $x, y \in \mathbb{R}^n$을 이어 붙인 $x \frown y$로 하나씩만 쓰인다. $x \frown y$를 $x$로, $y$로, $x + y$로 보내는 함수를 차례로 $T_1$, $T_2$, $S$라 하면 셋은 모두 선형사상 $\mathbb{R}^{2n} \to \mathbb{R}^n$이다. 다면체의 (4)의 (iii)에 의해 $\{z : T_1z \in P\}$와 $\{z : T_2z \in Q\}$는 $\mathbb{R}^{2n}$의 다면체이고, (4)의 (i)에 의해 그 교집합
$$
R = \{x \frown y : x \in P,\ y \in Q\}
$$
도 다면체이다. $P + Q = S(R)$이므로 [[fourier-motzkin-elimination|푸리에–모츠킨 소거]]의 (4)의 (ii)에 의해 $P + Q$는 다면체이다. $P$나 $Q$가 공집합이면 $R = \emptyset$이고 $P + Q = \emptyset$이며, 이 경우도 위의 논법에 들어 있다.

**2.** $z \in P + Q$인 것은 정확히 $0 \le s \le 1$이고 $z - (s, 0) \in Q$인 실수 $s$가 있을 때이다. 뒤의 조건은 $z_1 - s \le z_2$, $-(z_1 - s) \le z_2$, 곧 $z_1 - z_2 \le s \le z_1 + z_2$이다. 따라서 $s$의 하계는 $0$과 $z_1 - z_2$, 상계는 $1$과 $z_1 + z_2$이다. 그런 $s$가 있는 것은 정확히 하계마다 상계 이하일 때이므로 조건은 $0 \le 1$, $0 \le z_1 + z_2$, $z_1 - z_2 \le 1$, $z_1 - z_2 \le z_1 + z_2$이다. 첫째는 늘 참이고 마지막은 $z_2 \ge 0$이다. 그러므로
$$
\begin{aligned}
P + Q = \{z \in \mathbb{R}^2 :\ & z_2 \ge 0, \\
& z_1 + z_2 \ge 0, \\
& z_1 - z_2 \le 1\}
\end{aligned}
$$
이다.
:::

:::exercise[전이행렬이 옮기지 않는 확률벡터]
$r$이 자연수이고 $P$가 $r \times r$ [[stochastic-matrix|전이행렬]]이라 하자. $x \ge 0$, $x_1 + \cdots + x_r = 1$, $P^T x = x$인 $x \in \mathbb{R}^r$이 있음을 [[gordan-theorem|고르당 정리]]로 증명하라.
:::

:::solution
$A = P^T - I_r$로 두자. $A^T = P - I_r$이다. 고르당 정리의 (1)의 (나)가 성립한다고 하자. 곧 $A^T y > 0$인 $y \in \mathbb{R}^r$이 있다고 하자. 그러면 모든 $i \in \{1, \dots, r\}$에서
$$
(Py)_i > y_i
$$
이다. $M = \max\{y_1, \dots, y_r\}$이라 하고 $y_i = M$인 $i$를 잡자. $y$를 $r \times 1$ 행렬로 보면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (5)에 의해 $(Py)_i \le M = y_i$이므로 모순이다.

따라서 고르당 정리의 (1)의 (가)가 성립하고, (3)의 (i)에 의해 $Ax = 0$, $x \ge 0$이면서 $x_1 + \cdots + x_r = 1$인 $x$가 있다. $Ax = 0$은 $P^T x = x$라는 말이다.

$x$를 $1 \times r$ 행렬 $u$로 적으면 $u$는 확률벡터이고 $uP = u$이다. 이 논법은 $P$의 성분이 양수라는 것을 쓰지 않으며, 그런 $x$가 하나뿐인지는 말하지 않는다. $P = I_r$이면 모든 확률벡터가 그런 $x$이다.
:::

:::exercise[만나지 않는 두 다면체 사이의 틈]
$P = \{x \in \mathbb{R}^n : Ax \le b\}$와 $Q = \{x \in \mathbb{R}^n : Bx \le d\}$가 공집합이 아니고 $P \cap Q = \emptyset$이라 하자. $A$는 $m \times n$ 행렬, $B$는 $p \times n$ 행렬이고 $b \in \mathbb{R}^m$, $d \in \mathbb{R}^p$이다. 어떤 $c \in \mathbb{R}^n$과 실수 $\beta_1 < \beta_2$가 있어 모든 $x \in P$에서 $\langle c, x \rangle \le \beta_1$이고 모든 $x \in Q$에서 $\langle c, x \rangle \ge \beta_2$임을 증명하라. 또 $c \ne 0$임을 보여라.
:::

:::solution
[[polyhedron|다면체]]의 (2)의 (ii)에 의해 $P \cap Q$는 $\begin{pmatrix} A \\ B \end{pmatrix} x \le b \frown d$의 해집합이고, 이것이 공집합이다. [[farkas-lemma|파르카스 보조정리]]의 (1)에 의해 이 계의 (나)를 만족하는 벡터가 있다. 그 벡터를 $y \frown z$ ($y \in \mathbb{R}^m$, $z \in \mathbb{R}^p$)로 쓰면 다면체의 (1)의 (iv)에 의해
$$
\begin{gathered}
y \ge 0, \quad z \ge 0, \\
A^T y + B^T z = 0, \\
\langle b, y \rangle + \langle d, z \rangle < 0
\end{gathered}
$$
이다. $c = A^T y = -B^T z$, $\beta_1 = \langle b, y \rangle$, $\beta_2 = -\langle d, z \rangle$로 두면 $\beta_1 < \beta_2$이다. [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (4)에 의해 $x \in P$이면
$$
\begin{aligned}
\langle c, x \rangle &= \langle y, Ax \rangle \\
&\le \langle y, b \rangle = \beta_1
\end{aligned}
$$
이고, $x \in Q$이면
$$
\begin{aligned}
\langle c, x \rangle &= -\langle z, Bx \rangle \\
&\ge -\langle z, d \rangle = \beta_2
\end{aligned}
$$
이다.

$c = 0$이라 하자. $P$의 점에서 $0 \le \beta_1$이고 $Q$의 점에서 $0 \ge \beta_2$이므로 $\beta_2 \le 0 \le \beta_1$이 되어 $\beta_1 < \beta_2$에 어긋난다. 따라서 $c \ne 0$이다. $P$와 $Q$가 공집합이 아니라는 가정은 여기에만 쓰였다.
:::

:::exercise[모든 성분이 양수인 해]
$A$가 $m \times n$ 행렬이라 하자. 다음 둘 가운데 정확히 하나가 성립함을 증명하라.

- (가) $Ax = 0$, $x > 0$인 $x \in \mathbb{R}^n$이 있다.
- (나) $A^T y \ge 0$, $A^T y \ne 0$인 $y \in \mathbb{R}^m$이 있다.
:::

:::solution
**함께 성립하지 않는다.** (가)의 $x$와 (나)의 $y$가 있다고 하자. [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (5)의 (ii)에 의해 $\langle x, A^T y \rangle > 0$이다. 그런데 $\langle x, A^T y \rangle = \langle Ax, y \rangle = 0$이므로 모순이다.

**적어도 하나가 성립한다.** (가)가 성립하지 않는다고 하자. $u \in \mathbb{R}^n$을 모든 성분이 $1$인 벡터라 하자. $z \ge 0$이고 $Az = -Au$인 $z$가 있다면 $x = u + z$는 $Ax = 0$이고 $x \ge u > 0$이므로 (가)가 성립한다. 따라서 그런 $z$는 없고, $A$와 우변 $-Au$에 대한 [[farkas-lemma|파르카스 보조정리]]의 (2)에 의해
$$
A^T y \ge 0, \qquad \langle -Au, y \rangle < 0
$$
인 $y \in \mathbb{R}^m$이 있다. 둘째 식은 $\langle u, A^T y \rangle > 0$이라는 말이므로 $A^T y \ne 0$이다. 곧 (나)가 성립한다.

고르당 정리의 (1)과 견주면 엄격한 부등식이 놓인 쪽이 서로 바뀌었다. 거기서는 $x \ge 0$, $x \ne 0$의 맞은편이 $A^T y > 0$이고, 여기서는 $x > 0$의 맞은편이 $A^T y \ge 0$, $A^T y \ne 0$이다.
:::

:::exercise[증거에 엄격한 부등식을 요구하면]
$A$가 $m \times n$ 행렬이고 $b \in \mathbb{R}^m$이라 하자. 다음 두 조건을 생각한다.

- (가) $Ax = b$, $x \ge 0$인 $x \in \mathbb{R}^n$이 있다.
- (나′) $A^T y > 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있다.

1. (가)와 (나′)이 함께 성립하지 않음을 보여라.
2. $A = \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$, $b = (0, 1)$이면 둘 다 성립하지 않음을 보여라.
3. $Ax = 0$, $x \ge 0$인 $x$가 $0$뿐이면 (가)와 (나′) 가운데 정확히 하나가 성립함을 보여라.
:::

:::solution
**1.** (나′)의 $y$는 $A^T y \ge 0$, $\langle b, y \rangle < 0$을 만족하므로 [[farkas-lemma|파르카스 보조정리]]의 (2)의 (나)가 성립한다. 따라서 (가)는 성립하지 않는다.

**2.** $Ax = (x_1 - x_2, 0)$의 둘째 성분은 $1$이 될 수 없으므로 (가)는 성립하지 않는다. $A^T y = (y_1, -y_1)$의 두 성분이 모두 양수일 수 없으므로 (나′)도 성립하지 않는다. 파르카스 보조정리의 (2)의 (나)는 $y = (0, -1)$로 성립한다.

**3.** 1에 의해 (가)가 성립하지 않을 때 (나′)이 성립함을 보이면 된다. 파르카스 보조정리의 (2)에 의해 $A^T y \ge 0$, $\langle b, y \rangle < 0$인 $y$가 있다. 가정에 의해 [[gordan-theorem|고르당 정리]]의 (1)의 (가)가 성립하지 않으므로 $A^T w > 0$인 $w \in \mathbb{R}^m$이 있다. 양수
$$
\varepsilon = \frac{-\langle b, y \rangle}{2(|\langle b, w \rangle| + 1)}
$$
로 $y' = y + \varepsilon w$를 만들자. [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (2)의 (iv)에 의해 $A^T y' = A^T y + \varepsilon A^T w > 0$이다. 또 $\varepsilon\langle b, w \rangle \le \varepsilon|\langle b, w \rangle| \le -\frac{1}{2}\langle b, y \rangle$이므로
$$
\begin{aligned}
\langle b, y' \rangle &= \langle b, y \rangle + \varepsilon\langle b, w \rangle \\
&\le \tfrac{1}{2}\langle b, y \rangle < 0
\end{aligned}
$$
이다. 따라서 $y'$이 (나′)을 만족한다. 2의 행렬에서는 $x = (1, 1)$이 $Ax = 0$, $x \ge 0$이고 $0$이 아니므로 이 가정이 깨져 있다.
:::
