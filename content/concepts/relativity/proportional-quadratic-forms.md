---
title: 같은 빛원뿔을 갖는 형식은 비례한다
title_en: Forms Vanishing on the Light Cone Are Proportional
aliases: [빛원뿔에서 영인 형식, 민코프스키 형식에 비례하는 형식, forms with the same null cone, proportional quadratic forms, light cone determines the metric up to scale]
kind: lemma
field: relativity
msc: ["15A63", "83A05"]
level: undergrad
summary: 모든 빛꼴 벡터에서 영이 되는 대칭 쌍선형 형식은 민코프스키 형식의 실수배이다. 따라서 빛꼴 벡터를 빛꼴이나 영벡터로 보내는 가역행렬은 q 를 영이 아닌 수만큼 곱한다. 공간의 차원이 2 이상이면 그 수는 양수이고 행렬은 로런츠 변환의 양수배이다.
requires: [minkowski-form, causal-vectors, lorentz-group, quadratic-form, sylvester-law-of-inertia, invertible-matrix, norm-in-inner-product-space, square-root-exists, diagonalizable]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.5절, Lemma 8 과 증명, p.14; 그 적용, p.15"
    checked: original
    note: "(1)은 Lemma 8 이다. 출처는 기저 벡터를 둘씩 골라 h 의 성분이 사라지는 것을 보이고 √2e₀+e_a+e_b 도 쓴다. 이 항목은 기저 대신 공간의 단위벡터를 아무거나 넣고 극화하므로 그 벡터가 필요 없다. (2)와 (3)은 p.15 의 적용에 해당한다. 출처는 비례 상수가 양수인 까닭으로 시간꼴 벡터가 시간꼴로 간다는 것을 든다. 이 항목은 (3)을 관성 법칙으로 보이고, 공간의 차원이 1 일 때 상수가 음수일 수 있음을 (4)에 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 행렬 $J = \operatorname{diag}(-1, 1, \dots, 1)$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. 빛꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 대칭 쌍선형 형식은 [[quadratic-form|쌍선형 형식과 이차형식]], $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]]의 것이다.

1. (빛꼴 벡터에서 영인 형식) $h$가 $\mathbb{R}^{1+n}$ 위의 대칭 쌍선형 형식이고 모든 빛꼴 벡터 $k$에서 $h(k, k) = 0$이면, 모든 $x$, $y$에서
   $$
   h(x, y) = \alpha\,\eta(x, y)
   $$
   인 실수 $\alpha$가 꼭 하나 있다. 그것은 $\alpha = -h(e_0, e_0)$이다.
2. (빛꼴 벡터를 보내는 행렬) $A$가 [[invertible-matrix|가역]]인 $(n+1) \times (n+1)$ 실행렬이고 모든 빛꼴 벡터 $k$에서 $q(Ak) = 0$이면, 모든 $x$, $y$에서
   $$
   \eta(Ax, Ay) = \alpha\,\eta(x, y)
   $$
   인 실수 $\alpha$가 꼭 하나 있고 $\alpha \ne 0$이다. 특히 모든 $x$에서 $q(Ax) = \alpha\,q(x)$이다.
3. ($n \ge 2$이면 양수) (2)에서 $n \ge 2$이면 $\alpha > 0$이고 $\alpha^{-1/2} A \in \operatorname{O}(1, n)$이다. 여기서 $\alpha^{-1/2}$은 $\sqrt{\alpha}$의 역수이다.
4. ($n = 1$이면 음수일 수 있다) $n = 1$이고 $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $A$는 (2)의 가정을 만족하고 $\alpha = -1$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ and $q$ on $\mathbb{R}^{1+n}$, the matrix $J = \operatorname{diag}(-1, 1, \dots, 1)$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. Lightlike vectors are those of timelike, lightlike and spacelike vectors, symmetric bilinear forms are those of the entry on bilinear and quadratic forms, and $\operatorname{O}(1, n)$ is the Lorentz group.

1. (Forms vanishing on lightlike vectors) If $h$ is a symmetric bilinear form on $\mathbb{R}^{1+n}$ with $h(k, k) = 0$ for every lightlike vector $k$, then there is exactly one real number $\alpha$ such that
   $$
   h(x, y) = \alpha\,\eta(x, y)
   $$
   for all $x$ and $y$. It is $\alpha = -h(e_0, e_0)$.
2. (Matrices acting on lightlike vectors) If $A$ is an invertible $(n+1) \times (n+1)$ real matrix with $q(Ak) = 0$ for every lightlike vector $k$, then there is exactly one real number $\alpha$ such that
   $$
   \eta(Ax, Ay) = \alpha\,\eta(x, y)
   $$
   for all $x$ and $y$, and $\alpha \ne 0$. In particular $q(Ax) = \alpha\,q(x)$ for all $x$.
3. (Positive if $n \ge 2$) In (2), if $n \ge 2$, then $\alpha > 0$ and $\alpha^{-1/2} A \in \operatorname{O}(1, n)$. Here $\alpha^{-1/2}$ is the reciprocal of $\sqrt{\alpha}$.
4. (Possibly negative if $n = 1$) If $n = 1$ and $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, then $A$ satisfies the hypothesis of (2) with $\alpha = -1$.
:::

## 직관

빛원뿔은 $q$의 값이 $0$인 곳입니다. 값이 $0$인 곳만 보고 식을 되찾을 수 있을까요? 일차식에서는 그렇습니다. 평면에서 $0$이 되는 직선을 알면 일차식은 배수를 빼고 정해집니다. 이차식에서는 늘 그렇지는 않습니다. 평면에서 $x^2 + y^2$과 $x^2 + 2y^2$은 둘 다 원점에서만 $0$이지만 비례하지 않습니다. $q$는 $0$이 되는 점이 넉넉히 많아서 되찾을 수 있습니다.

공간의 단위벡터 $\mathbf{e}$를 아무거나 고르면 $e_0 + (0, \mathbf{e})$와 $e_0 - (0, \mathbf{e})$는 빛꼴입니다. 이 둘에서 값이 $0$이라는 것을 더하고 빼면, 시간 쪽과 공간 쪽이 섞인 항이 없고 공간의 모든 방향에서 크기가 같다는 것이 나옵니다. 남는 자유는 전체에 곱한 수 하나입니다.

그 수의 부호는 차원이 정합니다. $-\eta$는 시간꼴 방향과 공간꼴 방향의 개수를 맞바꾼 형식입니다. 시간이 하나이고 공간이 둘 이상이면 좌표를 바꾸어서는 둘을 맞바꿀 수 없지만, 하나와 하나이면 맞바꿀 수 있습니다.

## 증명

:::idea
$h$에 $e_0 \pm (0, \mathbf{e})$를 넣어 $h(e_0, (0, \mathbf{e})) = 0$과 $h((0, \mathbf{e}), (0, \mathbf{e})) = -h(e_0, e_0)$을 얻는다. 모든 벡터는 $e_0$의 배수와 $(0, \mathbf{e})$ 꼴의 배수의 합이므로 $h(x, x)$가 정해지고, 극화하면 $h$가 정해진다. (2)는 $h(x, y) = \eta(Ax, Ay)$에 (1)을 쓴 것이고, (3)의 부호는 관성지수를 견주어 얻는다.
:::

:::hint
$\mathbf{e}$가 $\mathbb{R}^n$의 단위벡터일 때 $e_0 + (0, \mathbf{e})$와 $e_0 - (0, \mathbf{e})$를 $h(k, k) = 0$에 넣고 두 식을 더하고 빼 보세요.
:::

:::proof
**(1)의 증명.** $\alpha = -h(e_0, e_0)$으로 두자. $\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $f = (0, \mathbf{e})$라 하면 $q(e_0 \pm f) = -1 + 1 = 0$이고 $e_0 \pm f \ne 0$이므로 $e_0 + f$와 $e_0 - f$는 빛꼴이다. 가정에 의해
$$
\begin{aligned}
0 &= h(e_0, e_0) + 2h(e_0, f) + h(f, f), \\
0 &= h(e_0, e_0) - 2h(e_0, f) + h(f, f)
\end{aligned}
$$
이다. 두 식을 빼면 $h(e_0, f) = 0$이고 더하면 $h(f, f) = -h(e_0, e_0) = \alpha$이다.

$x \in \mathbb{R}^{1+n}$이라 하자. $r = \lVert \mathbf{x} \rVert$로 두면 $\mathbf{x} = r\mathbf{e}$인 단위벡터 $\mathbf{e}$가 있다. $\mathbf{x} \ne \mathbf{0}$이면 [[norm-in-inner-product-space|내적공간의 노름]]의 (4)에 의해 그렇고, $\mathbf{x} = \mathbf{0}$이면 $\mathbf{e} = \mathbf{e}_1$로 둔다. $f = (0, \mathbf{e})$라 하면 $x = x_0 e_0 + rf$이므로
$$
\begin{aligned}
h(x, x) &= x_0^2\,h(e_0, e_0) \\
&\quad + 2x_0 r\,h(e_0, f) \\
&\quad + r^2\,h(f, f) \\
&= \alpha(-x_0^2 + r^2) \\
&= \alpha\,q(x)
\end{aligned}
$$
이다. $h$는 대칭이고 쌍선형이므로
$$
\begin{aligned}
2h(x, y) &= h(x + y, x + y) \\
&\quad - h(x, x) - h(y, y) \\
&= \alpha\bigl(q(x + y) \\
&\qquad - q(x) - q(y)\bigr)
\end{aligned}
$$
이고, 민코프스키 공간의 (3)에 의해 오른쪽은 $2\alpha\,\eta(x, y)$이다. $\alpha$가 하나뿐인 것은 $x = y = e_0$을 넣으면 $h(e_0, e_0) = -\alpha$이기 때문이다.

**(2)의 증명.** $h(x, y) = \eta(Ax, Ay)$로 두면 $h$는 대칭 쌍선형 형식이고 모든 빛꼴 벡터 $k$에서 $h(k, k) = q(Ak) = 0$이다. (1)에 의해 $h = \alpha\eta$인 실수 $\alpha$가 꼭 하나 있다. $\alpha = 0$이라면 모든 $x$, $y$에서 $\eta(Ax, Ay) = 0$이다. $A$가 가역이므로 모든 $z \in \mathbb{R}^{1+n}$은 $z = Ay$ 꼴이고, 따라서 모든 $x$, $z$에서 $\eta(Ax, z) = 0$이다. 민코프스키 공간의 (2)에 의해 모든 $x$에서 $Ax = 0$이 되어 $A$가 가역이라는 것에 어긋난다. 따라서 $\alpha \ne 0$이다. $y = x$로 두면 마지막 문장을 얻는다.

**(3)의 증명.** $n \ge 2$라 하자. $q$는 $J$의 이차형식이므로 쌍선형 형식과 이차형식의 (5)에 의해 $x$에서의 값이 $q(Ax)$인 함수는 $A^T J A$의 이차형식이고, $\alpha q$는 $\alpha J$의 이차형식이다. $A^T J A$와 $\alpha J$는 대칭행렬이고 이차형식이 같으므로 같은 항목의 (4)의 (ii)에 의해 $A^T J A = \alpha J$이다. $A$가 가역이므로 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (3)과 민코프스키 공간의 (5)에 의해
$$
n_-(\alpha J) = n_-(A^T J A) = n_-(J) = 1
$$
이다. 만일 $\alpha < 0$이면 $\alpha J = \operatorname{diag}(-\alpha, \alpha, \dots, \alpha)$에서 음수인 대각성분은 $n$개이므로 관성 법칙의 (2)에 의해 $n_-(\alpha J) = n \ge 2$가 되어 어긋난다. $\alpha \ne 0$이므로 $\alpha > 0$이다.

[[square-root-exists|제곱근]] $\lambda = \sqrt{\alpha} > 0$을 잡고 $\Lambda = \lambda^{-1}A$로 두면 모든 $x$에서 $q(\Lambda x) = \lambda^{-2} q(Ax) = q(x)$이다. 로런츠 군의 (1)에 의해 $\Lambda \in \operatorname{O}(1, n)$이다.

**(4)의 증명.** $A(x_0, x_1) = (x_1, x_0)$이므로 $A$는 자신의 역행렬이고 $q(Ax) = -x_1^2 + x_0^2 = -q(x)$이다. 빛꼴 벡터 $k$에서는 $q(Ak) = -q(k) = 0$이고, $q(Ax) = \alpha\,q(x)$에 $x = e_0$을 넣으면 $\alpha = -1$이다.
:::

## 예시와 반례

:::example[비례 상수 읽기]
$n = 2$이고
$$
A = \begin{pmatrix} 5 & 3 & 0 \\ 3 & 5 & 0 \\ 0 & 0 & 4 \end{pmatrix}
$$
이면 $q(Ax) = -(5x_0 + 3x_1)^2 + (3x_0 + 5x_1)^2 + 16x_2^2$이고, 이것은 $16(-x_0^2 + x_1^2 + x_2^2) = 16\,q(x)$입니다. 따라서 $\alpha = 16$이고 $\frac{1}{4}A$는 로런츠 변환입니다. $\alpha$는 $-q(Ae_0) = 25 - 9$로 한 번에 읽을 수 있습니다.
:::

:::example[단위벡터 몇 개로는 모자란다]
$n = 2$에서 $h(x, x) = x_1 x_2$인 대칭 쌍선형 형식은 빛꼴 벡터 $e_0 + e_1$, $e_0 - e_1$, $e_0 + e_2$, $e_0 - e_2$에서 모두 $0$이지만 $\eta$의 배수가 아닙니다. 다른 빛꼴 벡터 $(5, 3, 4)$에서는 값이 $12$입니다. 그래서 (1)은 모든 빛꼴 벡터에서 $0$이라고 가정하고, 증명은 좌표축이 아닌 단위벡터까지 모두 씁니다.
:::

:::counterexample[정부호 형식에서는 영이 되는 점이 식을 정하지 못한다]
$\mathbb{R}^2$에서 표준내적의 $x_1^2 + x_2^2$이 $0$인 영이 아닌 벡터는 없습니다. 그러므로 "그런 벡터에서 모두 $0$"이라는 조건은 어느 형식이나 만족하고, $x_1^2 + 2x_2^2$은 $x_1^2 + x_2^2$의 배수가 아닙니다. (1)은 빛꼴 벡터가 넉넉히 있는 민코프스키 형식의 성질입니다.
:::

:::counterexample[가역이 아닌 행렬]
$A$의 첫 행과 둘째 행이 모두 $(1, 0, \dots, 0)$이고 나머지 행이 $0$이면 $Ax = x_0(e_0 + e_1)$이므로 모든 $x$에서 $q(Ax) = 0$입니다. 이때 $\alpha = 0$입니다. (2)에서 $\alpha \ne 0$을 얻으려면 $A$가 가역이어야 합니다.
:::

## 확인 질문

:::check[$n \ge 2$이고 가역행렬 $A$가 모든 빛꼴 벡터를 빛꼴 벡터로 보내면, 시간꼴 벡터는 어디로 갈까?]
시간꼴 벡터로 갑니다. (3)에 의해 $q(Ax) = \alpha\,q(x)$이고 $\alpha > 0$이므로 $q(x)$와 $q(Ax)$의 부호가 같습니다. 미래가 미래로 가는지는 이것만으로 알 수 없습니다. $A = -I_{n+1}$은 미래를 과거로 보냅니다.
:::

:::check[$n = 1$에서 $\alpha < 0$인 행렬은 (4)의 것과 어떤 관계가 있을까?]
(4)의 행렬을 $P$라 하고 $A$의 비례 상수가 $\alpha < 0$이라 합시다. $q(PAx) = -q(Ax) = -\alpha\,q(x)$이므로 $PA$의 비례 상수는 양수이고, (3)의 증명의 뒷부분과 같이 $PA = \lambda\Lambda$인 $\lambda > 0$과 로런츠 변환 $\Lambda$가 있습니다. $P$는 자신의 역행렬이므로 $A = \lambda P\Lambda$입니다.
:::
