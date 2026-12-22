---
title: 일차부등식계에서 따라 나오는 부등식
title_en: Linear Inequalities Implied by a System (Affine Farkas Lemma)
aliases: [아핀 파르카스 보조정리, 따라 나오는 일차부등식, affine Farkas lemma, implied linear inequality, valid inequality]
kind: theorem
field: convex-geometry
msc: ["15A39", "52B11"]
level: undergrad
summary: 해가 있는 일차부등식계 Ax ≤ b 의 모든 해에서 ⟨c, x⟩ ≤ β 가 성립하는 것은 정확히 이 부등식을 주어진 부등식들에 0 이상인 수를 곱해 더하고 우변을 늘려 얻을 수 있을 때, 곧 y ≥ 0, Aᵀy = c, ⟨b, y⟩ ≤ β 인 y 가 있을 때이다. x ≥ 0 인 해에 대한 꼴과, ⟨c, x⟩ 가 해집합에서 위로 유계인 조건도 증명한다. 해가 없으면 성립하지 않을 수 있다.
requires: [real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, matrix, matrix-vector-product, transpose, system-of-linear-equations, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, farkas-lemma]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "3 The Lemma of Farkas and LP duality, Proposition 2 의 증명, p.8"
    checked: original
    note: "출처의 Proposition 2 는 파르카스 보조정리에서 선형계획법의 쌍대성을 얻는 것이다. 이 항목의 (1)은 그 증명의 논법, 곧 파르카스 보조정리가 주는 벡터의 마지막 성분 t 가 양수인 경우에는 그것으로 나누어 어긋나는 점을 만들고 t = 0 인 경우에는 한 점에서 끝없이 가며 값이 한없이 커지는 것을 보는 두 경우의 논법을, 부등식 하나 ⟨c, x⟩ ≤ β 에 대해 쓴 것이다."
  - ref: nathanson-polytopes-farkas
    loc: "4. Convex cones, Theorem 5 (Farkas lemma), pp.7–8"
    checked: original
    note: "출처의 Theorem 5 를 이 사이트의 파르카스 보조정리의 (2)의 꼴로 증명에 쓴다. b = 0, β = 0 인 경우의 (1)은 Aᵀy = c, y ≥ 0 인 y 가 있거나 Az ≤ 0, ⟨c, z⟩ > 0 인 z 가 있다는 것이 되어 출처의 Theorem 5 를 W = Aᵀ 에 쓴 것과 같은 말이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$, $\beta$가 실수라 하자. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이고 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $A^T$는 [[transpose|전치행렬]]이다. 상계와 "위로 유계"는 [[upper-bound-and-supremum]]의 것이다.
$$
\begin{aligned}
P &= \{x \in \mathbb{R}^n : Ax \le b\}, \\
P^+ &= \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}
\end{aligned}
$$
으로 둔다.

1. (따라 나오는 부등식) $P \ne \emptyset$이라 하자. 모든 $x \in P$에서 $\langle c, x \rangle \le \beta$인 것은 정확히
   $$
   \begin{gathered}
   y \ge 0, \quad A^T y = c, \\
   \langle b, y \rangle \le \beta
   \end{gathered}
   $$
   인 $y \in \mathbb{R}^m$이 있을 때이다.
2. ($x \ge 0$인 해에서) $P^+ \ne \emptyset$이라 하자. 모든 $x \in P^+$에서 $\langle c, x \rangle \le \beta$인 것은 정확히
   $$
   \begin{gathered}
   y \ge 0, \quad A^T y \ge c, \\
   \langle b, y \rangle \le \beta
   \end{gathered}
   $$
   인 $y \in \mathbb{R}^m$이 있을 때이다.
3. (위로 유계인 조건) $P \ne \emptyset$이라 하자. 집합 $\{\langle c, x \rangle : x \in P\}$가 위로 유계인 것은 정확히 $y \ge 0$이고 $A^T y = c$인 $y \in \mathbb{R}^m$이 있을 때이고, 위로 유계가 아닌 것은 정확히 $Az \le 0$이고 $\langle c, z \rangle > 0$인 $z \in \mathbb{R}^n$이 있을 때이다. $P^+ \ne \emptyset$이라 하자. 집합 $\{\langle c, x \rangle : x \in P^+\}$가 위로 유계인 것은 정확히 $y \ge 0$이고 $A^T y \ge c$인 $y \in \mathbb{R}^m$이 있을 때이다.

(1)과 (2)에서 "그런 $y$가 있으면 부등식이 성립한다"는 쪽은 $P$나 $P^+$가 공집합이어도 성립한다. 거꾸로의 쪽은 공집합일 때 성립하지 않을 수 있다.
:::

:::english
Let $m$, $n$ be natural numbers, $A$ an $m \times n$ matrix, $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$ and $\beta$ a real number. Between vectors $\le$ is the componentwise order, $\langle \cdot, \cdot \rangle$ is the standard inner product and $A^T$ the transpose. Put
$$
\begin{aligned}
P &= \{x \in \mathbb{R}^n : Ax \le b\}, \\
P^+ &= \{x \in \mathbb{R}^n : Ax \le b,\ x \ge 0\}.
\end{aligned}
$$

1. (Implied inequalities) Let $P \ne \emptyset$. Then $\langle c, x \rangle \le \beta$ for every $x \in P$ exactly when there is $y \in \mathbb{R}^m$ with
   $$
   \begin{gathered}
   y \ge 0, \quad A^T y = c, \\
   \langle b, y \rangle \le \beta.
   \end{gathered}
   $$
2. (On nonnegative solutions) Let $P^+ \ne \emptyset$. Then $\langle c, x \rangle \le \beta$ for every $x \in P^+$ exactly when there is $y \in \mathbb{R}^m$ with
   $$
   \begin{gathered}
   y \ge 0, \quad A^T y \ge c, \\
   \langle b, y \rangle \le \beta.
   \end{gathered}
   $$
3. (Boundedness) Let $P \ne \emptyset$. The set $\{\langle c, x \rangle : x \in P\}$ is bounded above exactly when there is $y \in \mathbb{R}^m$ with $y \ge 0$ and $A^T y = c$, and it is not bounded above exactly when there is $z \in \mathbb{R}^n$ with $Az \le 0$ and $\langle c, z \rangle > 0$. Let $P^+ \ne \emptyset$. The set $\{\langle c, x \rangle : x \in P^+\}$ is bounded above exactly when there is $y \in \mathbb{R}^m$ with $y \ge 0$ and $A^T y \ge c$.

In (1) and (2), the direction "if such a $y$ exists, then the inequality holds" is also true when $P$ or $P^+$ is empty. The other direction can fail for the empty set.
:::

## 직관

부등식 몇 개를 알고 있을 때 새 부등식을 끌어내는 가장 단순한 방법은 $0$ 이상인 수를 곱해 더하고, 마지막에 우변을 늘려 느슨하게 하는 것입니다. (1)은 해집합에서 참인 일차부등식이라면 모두 이 방법으로 나온다고 말합니다. 새 부등식을 찾는 데 다른 꾀는 필요 없습니다.

$x \ge 0$을 함께 알고 있으면 왼쪽의 계수도 줄여 느슨하게 할 수 있습니다. $A^T y \ge c$이면 $x \ge 0$에서 $\langle c, x \rangle \le \langle A^T y, x \rangle$이기 때문입니다. 그래서 (2)에서는 등식 $A^T y = c$가 부등식으로 바뀝니다.

$P \ne \emptyset$이라는 가정은 버릴 수 없습니다. $P$가 공집합이면 "모든 $x \in P$에서"로 시작하는 문장은 $c$와 $\beta$가 무엇이든 참인데, $A^T y$로 만들 수 있는 $c$는 한정될 수 있습니다. 증명에서 이 가정은 한 경우에만 쓰입니다. $P$의 점 하나에서 출발해 $Az \le 0$인 방향으로 끝없이 가며 $\langle c, \cdot \rangle$의 값을 한없이 키우는 곳입니다.

파르카스 보조정리의 (1)과는 짝을 이룹니다. 그쪽은 해가 없는 계에서 거짓인 $0 \le (\text{음수})$를 만들 수 있다는 것이고, 이쪽은 해가 있는 계에서 참인 부등식을 모두 만들 수 있다는 것입니다.

## 증명

:::idea
구하는 $y$에 여유 $s \ge 0$을 더해 $A^T y = c$, $\langle b, y \rangle + s = \beta$를 음이 아닌 해를 찾는 연립방정식 하나로 적고 파르카스 보조정리의 (2)를 쓴다. 해가 없으면 $z \in \mathbb{R}^n$과 $\tau \ge 0$이 나온다. $\tau > 0$이면 $-\tau^{-1}z$가 $P$의 점이면서 부등식을 어기고, $\tau = 0$이면 $P$의 점에서 $-z$ 방향으로 끝없이 가며 부등식을 어긴다.
:::

:::hint
$N = \begin{pmatrix} (A \mid b) \\ 0 \frown e_1 \end{pmatrix}$이라 하면 $N^T(y \frown se_1)$은 무엇입니까? [[polyhedron|다면체]]의 (1)의 (iv)와 (v)를 쓰세요.
:::

:::hint
$\tau > 0$일 때 $Az + \tau b \ge 0$을 $\tau$로 나누고 $x = -\tau^{-1}z$로 바꾸면 어떤 부등식이 됩니까?
:::

:::proof
[[componentwise-order-on-rn|성분별 순서]]의 번호를 "순서의 (4)"처럼, 다면체의 번호를 "다면체의 (1)의 (iv)"처럼 쓴다.

**그런 $y$가 있으면 부등식이 성립한다.** $y \ge 0$이고 $\langle b, y \rangle \le \beta$라 하자. $A^T y = c$이고 $x \in P$이면 표준내적의 (4)와 순서의 (4)에 의해
$$
\begin{aligned}
\langle c, x \rangle &= \langle A^T y, x \rangle = \langle y, Ax \rangle \\
&\le \langle y, b \rangle \le \beta
\end{aligned}
$$
이다. $A^T y \ge c$이고 $x \in P^+$이면 $x \ge 0$이므로 순서의 (4)에 의해 $\langle c, x \rangle \le \langle A^T y, x \rangle$이고, 나머지는 같다. 여기서 $P$나 $P^+$가 공집합이 아니라는 것은 쓰지 않았다.

**(1)의 증명.** 모든 $x \in P$에서 $\langle c, x \rangle \le \beta$라 하고, 진술의 조건을 만족하는 $y$가 없다고 가정하자. $0 \frown e_1$은 $\mathbb{R}^{n+1}$의 원소이고($0 \in \mathbb{R}^n$, $e_1 \in \mathbb{R}^1$)
$$
N = \begin{pmatrix} (A \mid b) \\ 0 \frown e_1 \end{pmatrix}
$$
은 $(m + 1) \times (n + 1)$ 행렬이다. $y \in \mathbb{R}^m$이고 $s$가 실수이면 다면체의 (1)의 (iv), (v)에 의해
$$
\begin{aligned}
&N^T(y \frown se_1) \\
&\quad = (A \mid b)^T y + s(0 \frown e_1) \\
&\quad = A^T y \frown (\langle b, y \rangle + s)e_1
\end{aligned}
$$
이다. 따라서 $u \ge 0$이고 $N^T u = c \frown \beta e_1$인 $u \in \mathbb{R}^{m+1}$이 있다면, $u = y \frown se_1$로 쓸 때 $y \ge 0$, $s \ge 0$, $A^T y = c$, $\langle b, y \rangle = \beta - s \le \beta$가 되어 가정에 어긋난다. 그러므로 그런 $u$는 없고, [[farkas-lemma|파르카스 보조정리]]의 (2)를 행렬 $N^T$에 쓰면($(N^T)^T = N$이다)
$$
\begin{gathered}
N(z \frown \tau e_1) \ge 0, \\
\langle c \frown \beta e_1, z \frown \tau e_1 \rangle < 0
\end{gathered}
$$
인 $z \in \mathbb{R}^n$과 실수 $\tau$가 있다. 다면체의 (1)의 (ii), (iii)에 의해 $N(z \frown \tau e_1) = (Az + \tau b) \frown \tau e_1$이다($0 \frown e_1$과 $z \frown \tau e_1$의 내적은 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (iii)에 의해 $\tau$이다). 같은 (iii)으로 둘째 조건도 풀어 쓰면
$$
\begin{gathered}
Az + \tau b \ge 0, \quad \tau \ge 0, \\
\langle c, z \rangle + \tau\beta < 0
\end{gathered}
$$
이다.

$\tau > 0$이라 하자. $x = -\tau^{-1}z$로 두면 $Ax = -\tau^{-1}Az \le b$이다($Az \ge -\tau b$에 $-\tau^{-1} < 0$을 곱한다. 순서의 (2)의 (ii)). 곧 $x \in P$이다. 그런데 $\langle c, x \rangle = -\tau^{-1}\langle c, z \rangle > \beta$이므로($\langle c, z \rangle < -\tau\beta$에 $-\tau^{-1}$을 곱한다) 가정에 어긋난다.

$\tau = 0$이라 하자. 그러면 $Az \ge 0$이고 $\langle c, z \rangle < 0$이다. $P \ne \emptyset$이므로 $x_0 \in P$가 있다. $A(-z) \le 0$이므로 다면체의 (6)에 의해 모든 $s \ge 0$에서 $x_0 - sz \in P$이다. 그런데 $\gamma = -\langle c, z \rangle > 0$이라 하면 $\langle c, x_0 - sz \rangle = \langle c, x_0 \rangle + s\gamma$이고, $x_0 \in P$이므로 $\langle c, x_0 \rangle \le \beta$이다. $s = \gamma^{-1}(\beta - \langle c, x_0 \rangle) + 1 > 0$에서 이 값은 $\beta + \gamma > \beta$이므로 가정에 어긋난다.

두 경우 모두 모순이므로 진술의 $y$가 있다.

**(2)의 증명.** 다면체의 (2)의 (ii), (iii)에 의해
$$
P^+ = \left\{x : \begin{pmatrix} A \\ -I_n \end{pmatrix} x \le b \frown 0 \right\}
$$
이다. $P^+ \ne \emptyset$이고 모든 $x \in P^+$에서 $\langle c, x \rangle \le \beta$이면, (1)과 순서의 (7), 다면체의 (1)의 (iv)에 의해 $y \ge 0$, $w \ge 0$, $A^T y - w = c$이고 $\langle b, y \rangle + \langle 0, w \rangle \le \beta$인 $y \in \mathbb{R}^m$, $w \in \mathbb{R}^n$이 있다. $A^T y = c + w \ge c$이고 $\langle b, y \rangle \le \beta$이므로 $y$가 구하는 벡터이다.

**(3)의 증명.** $P \ne \emptyset$이라 하자. $\{\langle c, x \rangle : x \in P\}$가 위로 유계이면 상계 $\beta$에 대하여 (1)을 써서 $y \ge 0$, $A^T y = c$인 $y$를 얻는다. 거꾸로 그런 $y$가 있으면 맨 앞 문단에서 $\beta = \langle b, y \rangle$로 두어 $\langle b, y \rangle$가 상계임을 안다. $P^+$에 대해서도 (1) 대신 (2)를 써서 같은 방법으로 보인다.

$P$에서 위로 유계가 아니라는 것은 $y \ge 0$, $A^T y = c$인 $y$가 없다는 것이다. 파르카스 보조정리의 (2)를 행렬 $A^T$와 우변 $c$에 쓰면, 이것은 $Aw \ge 0$이고 $\langle c, w \rangle < 0$인 $w \in \mathbb{R}^n$이 있다는 것과 같은 말이다. $z = -w$로 두면 $Az \le 0$이고 $\langle c, z \rangle > 0$이며, 거꾸로 그런 $z$에서 $w = -z$를 얻는다.
:::

## 예시와 반례

:::example[$x_1 + x_2 \le 4$와 $x_1 - x_2 \le 2$에서 나오는 부등식]
두 부등식을 모두 만족하는 $x \in \mathbb{R}^2$에서는 $3x_1 + x_2 \le 10$입니다. 첫째 부등식에 $2$, 둘째 부등식에 $1$을 곱해 더하면 왼쪽은 $2(x_1 + x_2) + (x_1 - x_2) = 3x_1 + x_2$, 오른쪽은 $8 + 2 = 10$입니다. (1)의 말로 $y = (2, 1)$입니다. $x = (3, 1)$이 두 부등식을 등호로 만족하고 $3 \cdot 3 + 1 = 10$이므로 $10$을 더 작은 수로 바꿀 수 없습니다.

$x_1 + 2x_2$에 대해서는 사정이 다릅니다. $A^T y = c$는 $y_1 + y_2 = 1$, $y_1 - y_2 = 2$이고 그 해는 $y = (\frac{3}{2}, -\frac{1}{2})$뿐이라 $y \ge 0$이 아닙니다. (3)에 의해 $x_1 + 2x_2$는 이 해집합에서 위로 유계가 아닙니다. 실제로 $z = (-1, 1)$은 $z_1 + z_2 = 0$, $z_1 - z_2 = -2$라 $Az \le 0$이고 $z_1 + 2z_2 = 1 > 0$입니다.
:::

:::example[위의 두 부등식에 $x \ge 0$을 더했을 때]
같은 두 부등식에 $x \ge 0$을 더하면 $x_1 + 2x_2$도 위로 유계입니다. $y = (2, 0)$이면 $A^T y = (2, 2) \ge (1, 2)$이고 $\langle b, y \rangle = 8$이므로 (2)에 의해 $x_1 + 2x_2 \le 8$입니다. $x = (0, 4)$에서 값이 $8$입니다. 여기서 $A^T y$의 첫째 성분 $2$는 $c$의 첫째 성분 $1$보다 크지만 $x_1 \ge 0$이므로 부등식이 유지됩니다.
:::

:::counterexample[해가 없는 계 $0 \cdot x_1 \le -1$]
$n = m = 1$, $A = \begin{pmatrix} 0 \end{pmatrix}$, $b = -e_1$이면 $P = \emptyset$입니다. $c = e_1$, $\beta = 0$으로 두면 "모든 $x \in P$에서 $x_1 \le 0$"은 $P$에 점이 없으므로 참입니다. 그런데 $A^T y$는 늘 $0$이라 $A^T y = c$인 $y$가 없습니다. (1)에서 $P \ne \emptyset$이라는 가정을 뺄 수 없다는 예입니다. 이 예에서는 $A^T y \ge c$인 $y$도 없으므로 (2)의 $P^+ \ne \emptyset$도 뺄 수 없습니다.
:::

## 확인 질문

:::check[$c = 0$이고 $\beta \ge 0$이면 (1)의 $y$로 무엇을 잡을 수 있습니까?]
$y = 0$이면 됩니다. $A^T 0 = 0 = c$이고 $\langle b, 0 \rangle = 0 \le \beta$입니다. $0 \le \beta$는 모든 $x$에서 참인 부등식이고, 아무 부등식도 쓰지 않고 우변만 늘려 얻은 것입니다. $c = 0$이고 $\beta < 0$이면 $P$의 점에서 $0 \le \beta$가 거짓이므로 (1)의 두 조건이 모두 성립하지 않습니다.
:::

:::check[(1)의 증명에서 $P \ne \emptyset$은 $\tau > 0$인 경우와 $\tau = 0$인 경우 가운데 어디에 쓰였습니까?]
$\tau = 0$인 경우입니다. $\tau > 0$이면 $-\tau^{-1}z$라는 $P$의 점이 식으로 만들어지므로 가정이 필요 없습니다. $\tau = 0$이면 $z$는 방향만 주므로 출발할 점 $x_0$이 있어야 합니다. 반례 $0 \cdot x_1 \le -1$에서는 $z = -e_1$, $\tau = 0$이 $Az + \tau b = 0 \ge 0$, $\langle c, z \rangle + \tau\beta = -1 < 0$을 만족하는데 출발할 점이 없습니다.
:::
