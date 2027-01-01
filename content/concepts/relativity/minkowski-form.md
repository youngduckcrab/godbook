---
title: 민코프스키 공간과 민코프스키 형식
title_en: Minkowski Space and the Minkowski Form
aliases: [민코프스키 공간, 민코프스키 형식, 민코프스키 계량, 시공간, 시간 성분, 공간 성분, Minkowski space, Minkowski form, Minkowski metric, spacetime]
kind: definition
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 시간 좌표 하나와 공간 좌표 n개로 이루어진 시공간에, 시간 성분의 곱에만 빼기 부호를 붙인 대칭 쌍선형 형식을 준 것이 민코프스키 공간이다. 이 형식은 표준내적에 대각행렬 J를 끼운 것이고, 비퇴화이지만 내적은 아니다. 극화 항등식, 행렬을 옮기는 규칙, 관성지수, 쌍곡면 모형의 로런츠 형식과의 관계를 정리한다.
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, finite-sum-of-vectors, matrix, matrix-vector-product, transpose, self-adjoint-map, diagonalizable, quadratic-form, inner-product-space, sylvester-law-of-inertia, hyperboloid-model, continuity-of-maps-into-rn]
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절 Definition of Minkowski space and Poincaré group, Definition 1, p.5; 식 (1), p.6"
    checked: original
    note: "출처는 민코프스키 공간을 n ≥ 2 차원 실아핀공간으로 정하고, 그 벡터공간 V 에 부호수가 (1, n−1) 인 비퇴화 대칭 쌍선형 형식 g 를 준다. 부호수는 g(e_a, e_b) 가 대각성분이 1, −1, …, −1 인 행렬이 되는 기저가 있다는 뜻으로 적는다. 이 항목은 아핀공간을 따로 두지 않고 좌표가 있는 ℝ^{1+n} 에서 시작하며, 부호가 반대인 η = −g 를 쓴다. 출처의 n 은 시간까지 센 차원이므로 이 항목의 n + 1 이다."
  - ref: zakamska-special-relativity
    loc: "6.2절 Four-vectors, 식 (6.5)–(6.6), p.49–51; 식 (6.7), p.52"
    checked: original
    note: "출처는 4-벡터의 곱을 A⁰B⁰ − A¹B¹ − A²B² − A³B³ 으로 정하고, (6.7)에서 대각성분이 1, −1, −1, −1 인 행렬을 끼운 꼴로 적는다. 이 항목의 η 와 J 는 부호가 반대이고 공간의 차원이 3 이 아니어도 된다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.2.2절 Invariance of the interval, 식 (1.4)–(1.5), p.6–7"
    checked: original
    note: "출처의 행렬 η 는 대각성분이 −1, 1, 1, 1 이고 이 항목의 n = 3 일 때의 J 와 같다. 이 항목은 그 행렬을 J, 형식을 η 로 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$은 [[real-function-space|실숫값 함수의 공간]]의 것이고, 둘 다 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$와 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다.

**시공간의 좌표.** $\mathbb{R}^{n+1}$의 원소 $x$의 좌표에는 $1$이 아니라 $0$부터 번호를 붙인다. 곧 $1$에서의 값을 $x_0$으로, $j \in \{1, \dots, n\}$일 때 $j + 1$에서의 값을 $x_j$로 쓴다. $x_0$을 $x$의 **시간 성분**, $\mathbf{x} = (x_1, \dots, x_n) \in \mathbb{R}^n$을 $x$의 **공간 성분**이라 하고 $x = (x_0, \mathbf{x})$로 쓴다. 좌표를 이렇게 나누어 볼 때 $\mathbb{R}^{n+1}$을 $\mathbb{R}^{1+n}$으로 쓴다. 같은 집합이고 같은 벡터공간이다. [[standard-basis|표준기저]]의 벡터도 차례로 $e_0, e_1, \dots, e_n$으로 쓴다. $\mathbb{R}^n$의 표준기저를 $\mathbf{e}_1, \dots, \mathbf{e}_n$으로 쓰면 $e_0 = (1, \mathbf{0})$이고 $e_j = (0, \mathbf{e}_j)$이다. $(n+1) \times (n+1)$ [[matrix|행렬]]의 행과 열에도 $0$부터 $n$까지 번호를 붙인다.

**민코프스키 형식.** $x, y \in \mathbb{R}^{1+n}$에 대하여
$$
\begin{aligned}
\eta(x, y) &= -x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle, \\
q(x) &= \eta(x, x) = -x_0^2 + \lVert \mathbf{x} \rVert^2
\end{aligned}
$$
으로 둔다. $\eta$를 **민코프스키 형식**(Minkowski form)이라 하고, $\eta$를 준 $\mathbb{R}^{1+n}$을 공간의 차원이 $n$인 **민코프스키 공간**(Minkowski space)이라 한다. $\mathbb{R}^{1+n}$의 원소를 **시공간의 점**이라고도 한다. $\eta(x, y) = 0$일 때 $x$와 $y$가 **$\eta$에 대해 직교한다**고 한다. $(n+1) \times (n+1)$ 대각행렬
$$
J = \operatorname{diag}(-1, 1, \dots, 1)
$$
을 쓴다([[diagonalizable|대각화 가능]]의 $\operatorname{diag}$).

다음이 성립한다. 아래에서 $x, y, z \in \mathbb{R}^{1+n}$이고 $c$는 실수이다.

1. (행렬로 쓴 꼴) $J^T = J$이고 $J^2 = I_{n+1}$이며
   $$
   \eta(x, y) = \langle Jx, y \rangle = \langle x, Jy \rangle
   $$
   이다. $\eta$는 대칭인 [[quadratic-form|쌍선형 형식]]이고 $q$는 $J$의 이차형식이다. 특히 $q(cx) = c^2 q(x)$이다. 또 $\eta(x, e_0) = -x_0$이고, $j \in \{1, \dots, n\}$이면 $\eta(x, e_j) = x_j$이다.
2. (비퇴화) 모든 $y$에서 $\eta(x, y) = 0$이면 $x = 0$이다. 따라서 모든 $y$에서 $\eta(x, y) = \eta(z, y)$이면 $x = z$이다.
3. (합과 극화) $q(x + y) = q(x) + 2\eta(x, y) + q(y)$이다. 따라서
   $$
   \begin{aligned}
   \eta(x, y) &= \tfrac{1}{2}\bigl(q(x + y) \\
   &\qquad - q(x) - q(y)\bigr)
   \end{aligned}
   $$
   이고 $\eta$는 $q$로 정해진다.
4. (행렬 옮기기) $A$, $B$가 $(n+1) \times (n+1)$ 실행렬이면 모든 $x$, $y$에서
   $$
   \eta(Ax, y) = \eta(x, J A^T J y)
   $$
   이다. 모든 $x$, $y$에서 $\eta(x, Ay) = \eta(x, By)$이면 $A = B$이다.
5. (관성지수) $J$의 [[sylvester-law-of-inertia|양의 관성지수와 음의 관성지수]]는 $n_+(J) = n$, $n_-(J) = 1$이다.
6. (쌍곡면 모형의 형식) $n = 2$이고 $x' = (x_1, x_2, x_0)$, $y' = (y_1, y_2, y_0)$이 시간 성분을 맨 뒤로 옮긴 $\mathbb{R}^3$의 원소이면 $\eta(x, y) = \operatorname{lor}(x', y')$이다. $\operatorname{lor}$는 [[hyperboloid-model|쌍곡면 모형]]의 로런츠 형식이다.
7. (연속) $a \in \mathbb{R}^{1+n}$이면 $x$에서의 값이 $\eta(a, x)$인 함수와 $q(x)$인 함수 $\mathbb{R}^{1+n} \to \mathbb{R}$는 연속이다.
:::

:::english
Let $n$ be a natural number. Equip $\mathbb{R}^n$ and $\mathbb{R}^{n+1}$ with the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$.

**Coordinates on spacetime.** The coordinates of $x \in \mathbb{R}^{n+1}$ are numbered from $0$ instead of $1$: the value at $1$ is written $x_0$, and for $j \in \{1, \dots, n\}$ the value at $j + 1$ is written $x_j$. We call $x_0$ the **time component** and $\mathbf{x} = (x_1, \dots, x_n) \in \mathbb{R}^n$ the **space component** of $x$, and write $x = (x_0, \mathbf{x})$. When the coordinates are split in this way we write $\mathbb{R}^{1+n}$ for $\mathbb{R}^{n+1}$; it is the same set and the same vector space. The standard basis is likewise written $e_0, e_1, \dots, e_n$. If $\mathbf{e}_1, \dots, \mathbf{e}_n$ is the standard basis of $\mathbb{R}^n$, then $e_0 = (1, \mathbf{0})$ and $e_j = (0, \mathbf{e}_j)$. Rows and columns of $(n+1) \times (n+1)$ matrices are also numbered from $0$ to $n$.

**The Minkowski form.** For $x, y \in \mathbb{R}^{1+n}$ put
$$
\begin{aligned}
\eta(x, y) &= -x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle, \\
q(x) &= \eta(x, x) = -x_0^2 + \lVert \mathbf{x} \rVert^2 .
\end{aligned}
$$
We call $\eta$ the **Minkowski form**, and $\mathbb{R}^{1+n}$ equipped with $\eta$ the **Minkowski space** of space dimension $n$. Elements of $\mathbb{R}^{1+n}$ are also called **points of spacetime**. If $\eta(x, y) = 0$ we say that $x$ and $y$ are **orthogonal with respect to $\eta$**. We use the $(n+1) \times (n+1)$ diagonal matrix
$$
J = \operatorname{diag}(-1, 1, \dots, 1).
$$

The following hold, where $x, y, z \in \mathbb{R}^{1+n}$ and $c$ is a real number.

1. (Matrix form) $J^T = J$, $J^2 = I_{n+1}$ and
   $$
   \eta(x, y) = \langle Jx, y \rangle = \langle x, Jy \rangle .
   $$
   The form $\eta$ is a symmetric bilinear form and $q$ is the quadratic form of $J$. In particular $q(cx) = c^2 q(x)$. Moreover $\eta(x, e_0) = -x_0$, and $\eta(x, e_j) = x_j$ for $j \in \{1, \dots, n\}$.
2. (Nondegeneracy) If $\eta(x, y) = 0$ for all $y$, then $x = 0$. Hence if $\eta(x, y) = \eta(z, y)$ for all $y$, then $x = z$.
3. (Sums and polarization) $q(x + y) = q(x) + 2\eta(x, y) + q(y)$. Hence
   $$
   \begin{aligned}
   \eta(x, y) &= \tfrac{1}{2}\bigl(q(x + y) \\
   &\qquad - q(x) - q(y)\bigr),
   \end{aligned}
   $$
   and $\eta$ is determined by $q$.
4. (Moving matrices) If $A$ and $B$ are real $(n+1) \times (n+1)$ matrices, then
   $$
   \eta(Ax, y) = \eta(x, J A^T J y)
   $$
   for all $x$, $y$. If $\eta(x, Ay) = \eta(x, By)$ for all $x$, $y$, then $A = B$.
5. (Indices of inertia) The positive and negative indices of inertia of $J$ are $n_+(J) = n$ and $n_-(J) = 1$.
6. (The form of the hyperboloid model) Let $n = 2$, and let $x' = (x_1, x_2, x_0)$ and $y' = (y_1, y_2, y_0)$ be the elements of $\mathbb{R}^3$ obtained by moving the time component to the end. Then $\eta(x, y) = \operatorname{lor}(x', y')$, where $\operatorname{lor}$ is the Lorentz form of the hyperboloid model.
7. (Continuity) For $a \in \mathbb{R}^{1+n}$ the functions $\mathbb{R}^{1+n} \to \mathbb{R}$ with values $\eta(a, x)$ and $q(x)$ at $x$ are continuous.
:::

## 직관

언제 어디서 일어났는지를 함께 적으면 수 $n + 1$개가 됩니다. 시각 하나와 위치의 좌표 $n$개입니다. 물리에서는 이렇게 시각과 위치가 정해진 것을 사건이라 하는데, 이 강의에서는 확률론의 사건과 헷갈리지 않도록 시공간의 점이라고 부릅니다. 우리가 사는 공간을 생각하면 $n = 3$이지만, 그림을 그릴 때는 $n = 1$이나 $n = 2$가 편합니다.

두 점의 차 $x = (x_0, \mathbf{x})$에서 $|x_0|$은 걸린 시간이고 $\lVert \mathbf{x} \rVert$는 떨어진 거리입니다. 이 강의에서는 빛의 빠르기가 $1$이 되도록 단위를 잡습니다. 시간을 초로 재면 길이는 빛이 1초 동안 가는 거리를 단위로 잽니다. 그러면 $q(x) = 0$은 거리와 시간이 같다는 말, 곧 빛이 꼭 그 시간에 그 거리를 간다는 말입니다. $q(x) < 0$이면 빛보다 느리게도 갈 수 있고, $q(x) > 0$이면 빛으로도 시간이 모자랍니다. 보통의 단위로 돌아가려면 시각 $t$ 대신 빛의 빠르기를 곱한 $ct$를 $x_0$에 넣습니다.

내적에서는 $\langle x, x \rangle$가 벡터의 길이를 재지만, 여기서는 $q(x)$가 음수일 수도 있습니다. 그래도 대칭이고 쌍선형이라는 점은 내적과 같아서 직교, 전치, 극화 같은 계산은 그대로 할 수 있습니다. 표준내적과 다른 것은 행렬 $J$ 하나가 끼어든다는 것뿐입니다. 부호를 모두 반대로 잡아 시간 쪽을 더하기로 쓰는 책도 많으므로, 다른 글과 견줄 때에는 부호부터 봅니다.

## 성질의 증명

:::proof
"내적의 ($k$)"는 [[standard-inner-product|표준내적]], "이차의 ($k$)"는 [[quadratic-form|쌍선형 형식과 이차형식]]의 번호이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)로 첫 항을 떼면 $\mathbb{R}^{n+1}$의 표준내적은 $\langle x, y \rangle = x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle$이다.

**(1)의 증명.** $J$는 대각행렬이므로 $J^T = J$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Jx = (-x_0, \mathbf{x})$이므로 모든 $x$에서 $J(Jx) = x$이고, 같은 항목의 (5)에 의해 $J^2 = I_{n+1}$이다. 또 $\langle Jx, y \rangle = -x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle = \eta(x, y)$이고, 내적의 (4)와 $J^T = J$에 의해 $\langle Jx, y \rangle = \langle x, Jy \rangle$이다. 곧 $\eta$는 이차의 $L_J$이고 $q$는 $q_J$이다. $J$는 [[self-adjoint-map|대칭행렬]]이므로 이차의 (1)과 (2)에 의해 $\eta$는 대칭인 쌍선형 형식이고, 이차의 (3)에 의해 $q(cx) = c^2 q(x)$이다. 마지막 두 등식은 $e_0 = (1, \mathbf{0})$, $e_j = (0, \mathbf{e}_j)$를 정의에 넣고 내적의 (2)를 쓴 것이다.

**(2)의 증명.** $y = Jx$를 넣으면 (1)에 의해 $0 = \eta(x, Jx) = \langle Jx, Jx \rangle$이다. 내적의 (1)에 의해 $Jx = 0$이고 $x = J(Jx) = 0$이다. 둘째 문장은 $\eta(x - z, y) = 0$에 첫째 문장을 쓴 것이다.

**(3)의 증명.** $\eta$가 쌍선형이고 대칭이므로 $\eta(x + y, x + y) = \eta(x, x) + 2\eta(x, y) + \eta(y, y)$이다. 이것을 $\eta(x, y)$에 대해 푼다.

**(4)의 증명.** (1)과 내적의 (4)에 의해
$$
\begin{aligned}
\eta(Ax, y) &= \langle Ax, Jy \rangle = \langle x, A^T J y \rangle \\
&= \langle x, J(J A^T J y) \rangle \\
&= \eta(x, J A^T J y)
\end{aligned}
$$
이다. 셋째 등호는 $J^2 = I_{n+1}$이다. 모든 $x$, $y$에서 $\eta(x, Ay) = \eta(x, By)$이면 $\eta$가 대칭이므로 (2)에 의해 모든 $y$에서 $Ay = By$이고, 행렬과 벡터의 곱의 (5)에 의해 $A = B$이다.

**(5)의 증명.** $J$의 대각성분 가운데 양수는 $n$개, 음수는 $1$개이다. [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (2)를 쓴다.

**(6)의 증명.** $\operatorname{lor}(x', y') = x_1 y_1 + x_2 y_2 - x_0 y_0$이고 이것은 $n = 2$일 때의 $\eta(x, y)$이다.

**(7)의 증명.** (1)에 의해 $\eta(a, x) = \langle Ja, x \rangle$이고 $q(x) = \langle Jx, x \rangle$이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)에 의해 $x$에서의 값이 $Jx$인 함수는 연속이고, 같은 항목의 (3)에 의해 상수함수와 두 연속함수의 내적은 연속이다.
:::

## 예시와 반례

:::example[공간의 차원이 1일 때 q를 인수로 나누기]
$n = 1$이면 $q(x) = -x_0^2 + x_1^2 = -(x_0 - x_1)(x_0 + x_1)$입니다. 따라서 $q(x) = 0$인 점은 두 직선 $x_1 = x_0$과 $x_1 = -x_0$ 위에 있습니다. 직선 하나는 오른쪽으로, 다른 하나는 왼쪽으로 가는 빛입니다. $x = (5, 3)$이면 $q(x) = -25 + 9 = -16$이고, $y = (3, 5)$이면 $q(y) = 16$입니다. 두 벡터에서 $\eta(x, y) = -15 + 15 = 0$이므로 둘은 $\eta$에 대해 직교합니다. 표준내적으로는 $\langle x, y \rangle = 30$이어서 직교하지 않습니다.
:::

:::counterexample[민코프스키 형식은 내적이 아니다]
$\eta$는 [[inner-product-space|내적]]의 조건 가운데 양의 정부호인 것만 어깁니다. $q(e_0) = -1$은 음수이고, $q(e_0 + e_1) = -1 + 1 = 0$이지만 $e_0 + e_1$은 영벡터가 아닙니다. 자기 자신과 직교하는 영 아닌 벡터가 있는 것입니다. 그래서 내적공간의 정리를 $\eta$에 그대로 옮겨 쓸 수는 없습니다.
:::

## 확인 질문

:::check[$n = 2$일 때 $x = (3, 1, 2)$와 $\eta$에 대해 직교하고 시간 성분이 $1$인 벡터를 하나 찾을 수 있는가?]
$y = (1, y_1, y_2)$로 두면 $\eta(x, y) = -3 + y_1 + 2y_2$입니다. 예컨대 $y_1 = 1$, $y_2 = 1$이면 $0$이 됩니다. 곧 $y = (1, 1, 1)$입니다. $y_1 + 2y_2 = 3$인 다른 벡터도 됩니다.
:::

:::check[(2)의 비퇴화와 영 아닌 벡터 $x$에서 $q(x) = 0$일 수 있다는 것은 서로 어긋나지 않는가?]
어긋나지 않습니다. 비퇴화는 $x$가 **모든** $y$와 직교하면 영벡터라는 뜻입니다. $x = e_0 + e_1$은 자기 자신과는 직교하지만 $e_0$과는 $\eta(x, e_0) = -1$이어서 직교하지 않습니다.
:::
