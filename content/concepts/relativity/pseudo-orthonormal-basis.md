---
title: 유사정규직교 기저
title_en: Pseudo-Orthonormal Bases
aliases: [로런츠 기저, 민코프스키 정규직교 기저, 유사정규직교 열, pseudo-orthonormal basis, Lorentz basis, Lorentz frame]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 민코프스키 공간의 표준기저처럼 길이가 −1 인 벡터 하나와 1 인 벡터 n개가 서로 직교하는 열을 유사정규직교 기저라 한다. 이런 열은 저절로 기저이고, 좌표는 형식의 값으로 읽는다. 길이가 −1 인 어떤 벡터에서 시작해도, 서로 직교하는 길이 1 인 공간꼴 벡터들에서 시작해도 이런 기저로 늘릴 수 있다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, standard-inner-product, inner-product-space, orthonormal-list, orthonormal-basis, gram-schmidt-process, extension-to-a-basis, independent-and-spanning-bounds, basis]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절 Definition of Minkowski space and Poincaré group, Definition 1, p.5"
    checked: original
    note: "출처는 이런 기저가 있다는 것을 부호수 (1, n−1) 의 뜻으로 정의 안에 둔다. 이 항목은 표준기저가 있는 ℝ^{1+n} 에서 시작하므로 기저가 있다는 것은 분명하고, 주어진 벡터들을 이런 기저로 늘릴 수 있다는 것을 증명한다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.2.3절 Lorentz transformations, 식 (1.10) 뒤의 Remark, p.8"
    checked: original
    note: "출처는 이런 기저를 Lorentz basis 라 부르고, 로런츠 군의 행렬이라는 것이 그 행과 열이 로런츠 기저를 이루는 것과 같다고 증명 없이 적는다. 이 항목의 (2)는 그 가운데 열에 관한 것이다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, p.12"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 공간꼴 벡터 하나를 길이 1 로 맞추고 시간꼴 벡터에서 그 방향의 성분을 빼서 이런 기저를 만든다. 벡터를 차례로 직교하게 고치는 방법이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 행렬 $J$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 부분공간의 종류와 $W^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다.

$\mathbb{R}^{1+n}$의 벡터의 열 $f_0, f_1, \dots, f_n$이 **유사정규직교 기저**(pseudo-orthonormal basis)인 것은 정확히 다음 셋이 성립할 때이다.

- $\eta(f_0, f_0) = -1$이다.
- $j \in \{1, \dots, n\}$이면 $\eta(f_j, f_j) = 1$이다.
- $\mu, \nu \in \{0, \dots, n\}$이고 $\mu \ne \nu$이면 $\eta(f_\mu, f_\nu) = 0$이다.

곧 모든 $\mu$, $\nu$에서 $\eta(f_\mu, f_\nu) = \eta(e_\mu, e_\nu)$일 때이다. 표준기저는 유사정규직교 기저이다.

1. (기저와 좌표) 유사정규직교 기저 $f_0, \dots, f_n$은 $\mathbb{R}^{1+n}$의 [[basis|기저]]이다. 모든 $x, y \in \mathbb{R}^{1+n}$에서
   $$
   \begin{aligned}
   x &= -\eta(x, f_0) f_0 + \eta(x, f_1) f_1 \\
   &\quad + \cdots + \eta(x, f_n) f_n
   \end{aligned}
   $$
   이다. $x = a_0 f_0 + \cdots + a_n f_n$이고 $y = b_0 f_0 + \cdots + b_n f_n$이면
   $$
   \begin{aligned}
   \eta(x, y) &= -a_0 b_0 + a_1 b_1 \\
   &\quad + \cdots + a_n b_n
   \end{aligned}
   $$
   이다.
2. (행렬로 쓴 판정) $(n+1) \times (n+1)$ 실행렬 $A$의 열이 차례로 유사정규직교 기저인 것은 정확히 $A^T J A = J$일 때이다.
3. (시간꼴 벡터에서 늘리기) $q(f_0) = -1$이고, $0 \le r \le n$인 정수 $r$과 $i, j \in \{1, \dots, r\}$에 대하여 $\eta(f_0, g_j) = 0$, $\eta(g_j, g_j) = 1$, $i \ne j$이면 $\eta(g_i, g_j) = 0$이라 하자. 그러면 처음 $r + 1$개의 항이 $f_0, g_1, \dots, g_r$인 유사정규직교 기저가 있다. 특히 $q(u) = -1$인 모든 $u$에 대하여 첫 항이 $u$인 유사정규직교 기저가 있다.
4. (공간꼴 벡터에서 늘리기) $0 \le r \le n$이고 $g_1, \dots, g_r$이 (3)에서처럼 모든 $j$에서 $\eta(g_j, g_j) = 1$이고 $i \ne j$이면 $\eta(g_i, g_j) = 0$이라 하자. 그러면 $f_0, g_1, \dots, g_r$이 처음 $r + 1$개의 항인 유사정규직교 기저가 있고, $f_0$을 미래 벡터로 잡을 수 있다.
5. (부분공간에 맞춘 기저) $W$가 부분공간이고 $\dim W = m$이라 하자.
   - (i) $W$가 시간꼴이면 처음 $m$개의 항 $f_0, \dots, f_{m-1}$이 $W$의 기저인 유사정규직교 기저가 있다.
   - (ii) $W$가 공간꼴이면 $m \le n$이고, $f_1, \dots, f_m$이 $W$의 기저인 유사정규직교 기저가 있다.
6. (첫 항의 시간 성분) $q(u) = -1$이면 $u_0^2 = 1 + \lVert \mathbf{u} \rVert^2$이다. 따라서 $|u_0| \ge 1$이고, 등호가 성립하는 것은 정확히 $u = e_0$이거나 $u = -e_0$일 때이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, the matrix $J$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. Types of subspaces and $W^{\perp}$ are as defined for subspaces of Minkowski space.

A sequence $f_0, f_1, \dots, f_n$ of vectors of $\mathbb{R}^{1+n}$ is a **pseudo-orthonormal basis** if and only if the following three conditions hold.

- $\eta(f_0, f_0) = -1$.
- $\eta(f_j, f_j) = 1$ for $j \in \{1, \dots, n\}$.
- $\eta(f_\mu, f_\nu) = 0$ for $\mu, \nu \in \{0, \dots, n\}$ with $\mu \ne \nu$.

In other words, $\eta(f_\mu, f_\nu) = \eta(e_\mu, e_\nu)$ for all $\mu$, $\nu$. The standard basis is a pseudo-orthonormal basis.

1. (Basis and coordinates) A pseudo-orthonormal basis $f_0, \dots, f_n$ is a basis of $\mathbb{R}^{1+n}$. For all $x, y \in \mathbb{R}^{1+n}$,
   $$
   \begin{aligned}
   x &= -\eta(x, f_0) f_0 + \eta(x, f_1) f_1 \\
   &\quad + \cdots + \eta(x, f_n) f_n .
   \end{aligned}
   $$
   If $x = a_0 f_0 + \cdots + a_n f_n$ and $y = b_0 f_0 + \cdots + b_n f_n$, then
   $$
   \begin{aligned}
   \eta(x, y) &= -a_0 b_0 + a_1 b_1 \\
   &\quad + \cdots + a_n b_n .
   \end{aligned}
   $$
2. (Matrix criterion) The columns of a real $(n+1) \times (n+1)$ matrix $A$, in order, form a pseudo-orthonormal basis if and only if $A^T J A = J$.
3. (Extending from a timelike vector) Let $q(f_0) = -1$, let $r$ be an integer with $0 \le r \le n$, and suppose that for $i, j \in \{1, \dots, r\}$ we have $\eta(f_0, g_j) = 0$, $\eta(g_j, g_j) = 1$, and $\eta(g_i, g_j) = 0$ if $i \ne j$. Then there is a pseudo-orthonormal basis whose first $r + 1$ terms are $f_0, g_1, \dots, g_r$. In particular, for every $u$ with $q(u) = -1$ there is a pseudo-orthonormal basis whose first term is $u$.
4. (Extending from spacelike vectors) Let $0 \le r \le n$ and suppose, as in (3), that $\eta(g_j, g_j) = 1$ for all $j$ and $\eta(g_i, g_j) = 0$ for $i \ne j$. Then there is a pseudo-orthonormal basis whose first $r + 1$ terms are $f_0, g_1, \dots, g_r$, and $f_0$ can be chosen to be a future vector.
5. (Bases adapted to a subspace) Let $W$ be a subspace with $\dim W = m$.
   - (i) If $W$ is timelike, there is a pseudo-orthonormal basis whose first $m$ terms $f_0, \dots, f_{m-1}$ form a basis of $W$.
   - (ii) If $W$ is spacelike, then $m \le n$ and there is a pseudo-orthonormal basis such that $f_1, \dots, f_m$ form a basis of $W$.
6. (Time component of the first term) If $q(u) = -1$, then $u_0^2 = 1 + \lVert \mathbf{u} \rVert^2$. Hence $|u_0| \ge 1$, with equality if and only if $u = e_0$ or $u = -e_0$.
:::

## 직관

내적공간에서 정규직교 기저를 잡으면 모든 계산이 좌표의 계산이 됩니다. 민코프스키 공간에서 같은 일을 하는 것이 유사정규직교 기저입니다. "유사"라는 말은 벡터 하나의 $q$가 $1$이 아니라 $-1$이라는 데서 옵니다. 그 벡터가 시간 축, 나머지가 공간 축 노릇을 합니다.

(1)의 전개식에는 $f_0$의 계수에만 빼기 부호가 붙습니다. $x = a_0 f_0 + \cdots$에서 $\eta(x, f_0) = -a_0$이기 때문입니다. 이 부호만 기억하면 내적공간의 전개식과 똑같이 씁니다.

(3)은 길이가 $-1$인 벡터라면 어느 것이든 시간 축이 될 수 있다는 말입니다. 표준기저의 $e_0$이 특별해 보이는 것은 좌표를 그렇게 적었기 때문일 뿐입니다. $u$를 시간 축으로 고르면 $u^{\perp}$은 공간꼴이고, 거기에서는 $\eta$가 진짜 내적이므로 그람–슈미트 과정을 쓸 수 있습니다.

## 증명

:::idea
일차결합에 $\eta(\cdot, f_\mu)$를 쓰면 계수가 나오므로 일차독립이다. 늘리는 일은 $f_0^{\perp}$에서 한다. 이 부분공간은 공간꼴이어서 $\eta$가 그 위의 내적이고, 내적공간의 정규직교 열은 정규직교 기저로 늘어난다.
:::

:::hint
시간꼴 벡터 $f_0$의 직교 여공간 $f_0^{\perp}$은 차원이 $n$이고 공간꼴입니다. 그 위에서 $\eta$는 내적의 세 조건을 모두 만족합니다.
:::

:::proof
"부분의 ($k$)"는 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 번호이다.

**(1)의 증명.** $x = a_0 f_0 + \cdots + a_n f_n$이면 $\eta$가 쌍선형이므로 $\eta(x, f_0) = -a_0$이고 $j \ge 1$이면 $\eta(x, f_j) = a_j$이다. 특히 $x = 0$이면 모든 계수가 $0$이므로 이 열은 일차독립이고, 길이가 $n + 1 = \dim \mathbb{R}^{1+n}$이므로 [[independent-and-spanning-bounds|일차독립인 열의 길이]]의 (3)에 의해 기저이다. 따라서 모든 $x$가 일차결합으로 쓰이고 그 계수는 방금 구한 것이다. $y = b_0 f_0 + \cdots + b_n f_n$이면 $\eta(x, y)$는 $b_\mu \eta(x, f_\mu)$를 모두 더한 것이므로 마지막 등식이 나온다.

**(2)의 증명.** $A$의 열을 $f_0, \dots, f_n$이라 하면 $JA$의 열은 $Jf_0, \dots, Jf_n$이다. [[standard-inner-product|표준내적]]의 (5)에 의해 $A^T (JA)$의 $(\mu, \nu)$ 성분은 $\langle f_\mu, Jf_\nu \rangle = \eta(f_\mu, f_\nu)$이다. 같은 식을 $A = I_{n+1}$에 쓰면 $J$의 $(\mu, \nu)$ 성분은 $\eta(e_\mu, e_\nu)$이다.

**(3)의 증명.** $f_0$은 시간꼴이므로 부분의 (4)에 의해 $E = f_0^{\perp}$은 차원이 $n$인 공간꼴 부분공간이다. 따라서 $x \in E$가 영벡터가 아니면 $\eta(x, x) > 0$이고, $\eta$를 $E$로 제한한 것은 대칭이고 쌍선형이므로 벡터공간 $E$ 위의 [[inner-product-space|내적]]이다. $g_1, \dots, g_r$은 내적공간 $E$의 정규직교 열이므로 [[orthonormal-list|정규직교 열]]의 (2)에 의해 일차독립이고, [[extension-to-a-basis|기저로 늘리기]]의 (2)에 의해 $E$의 기저 $g_1, \dots, g_r, x_1, \dots, x_{n-r}$로 늘어난다. 이 기저에 [[gram-schmidt-process|그람–슈미트 과정]]을 쓰면 그 항목의 (2)와 (4)에 의해 처음 $r$개가 $g_1, \dots, g_r$인 길이 $n$의 정규직교 열 $f_1, \dots, f_n$을 얻는다. 이 열의 항은 $E$에 들므로 $f_0$과 직교하고, $f_0, f_1, \dots, f_n$은 유사정규직교 기저이다. 마지막 문장은 $f_0 = u$, $r = 0$인 경우이다.

**(4)의 증명.** $g_1, \dots, g_r$이 생성하는 부분공간을 $W$라 하자. $w = c_1 g_1 + \cdots + c_r g_r$이면 $q(w) = c_1^2 + \cdots + c_r^2$이므로 $w \ne 0$일 때 $q(w) > 0$이다. 곧 $W$는 공간꼴이고, 부분의 (2)에 의해 $W^{\perp}$에 시간꼴 벡터 $y$가 있다. $f_0 = (-q(y))^{-1/2}\, y$나 그 $-1$배를 잡으면 $f_0$은 미래 벡터이고 $q(f_0) = -1$이며 $g_1, \dots, g_r$과 직교한다. 여기서 $(-q(y))^{-1/2}$은 $\sqrt{-q(y)}$의 역수이다. 이제 (3)을 쓴다.

**(5)의 증명.** (i) $W$의 시간꼴 벡터를 양수배하여 $q(f_0) = -1$인 $f_0 \in W$를 얻는다. $E = W \cap f_0^{\perp}$은 공간꼴이고 $\eta$의 제한은 $E$ 위의 내적이다. $w \in W$이면 $w + \eta(w, f_0) f_0 \in E$이므로 $W$의 모든 원소는 $f_0$의 실수배와 $E$의 원소의 합이다. $E$의 [[orthonormal-basis|정규직교 기저]] $g_1, \dots, g_r$을 잡으면($E$의 기저에 그람–슈미트 과정을 쓴다. $E = \{0\}$이면 $r = 0$이다) $f_0, g_1, \dots, g_r$은 $W$를 생성하고, (3)에 의해 유사정규직교 기저의 처음 $r + 1$개 항이므로 (1)에 의해 일차독립이다. 따라서 $W$의 기저이고 $r + 1 = m$이다.

(ii) $W$가 공간꼴이면 $W$는 $e_0$을 포함하지 않으므로 $m \le n$이다. $\eta$의 제한은 $W$ 위의 내적이므로 $W$의 정규직교 기저 $g_1, \dots, g_m$이 있고, (4)를 쓴다.

**(6)의 증명.** $-1 = q(u) = -u_0^2 + \lVert \mathbf{u} \rVert^2$이다. 따라서 $u_0^2 \ge 1$이고 $|u_0| \ge 1$이다. 등호가 성립하는 것은 정확히 $\mathbf{u} = \mathbf{0}$일 때이고, 이때 $u_0$은 $1$이거나 $-1$이다.
:::

## 예시와 반례

:::example[기울어진 시간 축을 가진 기저]
$n = 2$에서 $f_0 = \frac{1}{4}(5, 3, 0)$, $f_1 = \frac{1}{4}(3, 5, 0)$, $f_2 = (0, 0, 1)$이라 합시다. $q(f_0) = \frac{1}{16}(-25 + 9) = -1$, $q(f_1) = \frac{1}{16}(-9 + 25) = 1$이고 $\eta(f_0, f_1) = \frac{1}{16}(-15 + 15) = 0$이므로 유사정규직교 기저입니다. $x = (1, 0, 0)$의 좌표는 $-\eta(x, f_0) = \frac{5}{4}$, $\eta(x, f_1) = -\frac{3}{4}$, $\eta(x, f_2) = 0$입니다. 실제로 $\frac{5}{4}f_0 - \frac{3}{4}f_1 = \frac{1}{16}(25 - 9,\ 15 - 15,\ 0) = (1, 0, 0)$입니다.
:::

:::counterexample[빛꼴 벡터는 유사정규직교 기저의 항이 될 수 없다]
$k = e_0 + e_1$은 $q(k) = 0$이므로 어떤 실수배를 해도 $q$가 $1$이나 $-1$이 되지 않습니다. 빛꼴 벡터는 정규화할 수 없습니다. 그래서 빛꼴 부분공간에는 (5)와 같은 기저가 없습니다.
:::

:::counterexample[길이를 맞추어도 직교하지 않으면 안 된다]
$n = 1$에서 $f_0 = (1, 0)$과 $f_1 = \frac{1}{4}(3, 5)$는 $q(f_0) = -1$, $q(f_1) = 1$이지만 $\eta(f_0, f_1) = -\frac{3}{4}$이므로 유사정규직교 기저가 아닙니다. $\mathbb{R}^{1+1}$의 기저이기는 합니다.
:::

## 확인 질문

:::check[유사정규직교 기저에서 $q$의 값이 $-1$인 벡터가 둘일 수는 없는가?]
없습니다. 둘 다 시간꼴이고 서로 직교하게 되는데, 시간꼴 벡터와 직교하는 영 아닌 벡터는 공간꼴입니다. 그래서 정의에서 $-1$을 하나만 둡니다.
:::

:::check[$n = 1$일 때 $f_0 = (a, b)$가 $q(f_0) = -1$이면 $f_1$은 몇 가지인가?]
두 가지입니다. $f_0$과 직교하는 벡터는 $-a x_0 + b x_1 = 0$의 해, 곧 $(b, a)$의 실수배이고 $q(b, a) = -b^2 + a^2 = 1$입니다. 따라서 $f_1 = (b, a)$이거나 $f_1 = -(b, a)$입니다.
:::
