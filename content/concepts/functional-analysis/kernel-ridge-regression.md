---
title: 커널 리지 회귀
title_en: Kernel Ridge Regression
aliases: [커널 능형회귀, 커널 릿지 회귀, 최소 노름 보간 함수, kernel ridge regression, regularized least squares, minimum norm interpolation]
kind: theorem
field: functional-analysis
msc: ["46E22", "62J07", "68T05"]
level: undergrad
summary: 재생핵 힐베르트 공간에서 제곱 오차의 평균에 노름의 제곱을 더한 목적함수는 최소점을 정확히 하나 갖고, 그 계수는 커널 행렬로 만든 일차연립방정식의 해이다. 값을 모두 맞추는 함수가 있으면 그 가운데 노름이 가장 작은 것도 커널 행렬로 구한다.
requires: [positive-semidefinite-kernel, reproducing-kernel-hilbert-space, moore-aronszajn-theorem, feature-map-of-a-kernel, representer-theorem, positive-definite-matrix, invertible-matrix, matrix-vector-product, kernel-and-range, standard-inner-product, norm-in-inner-product-space, lasso-and-ridge-regression]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.5절 Learning using kernels, Example 14 (Kernelized ridge regression) (pp.121–122)"
    checked: original
    note: "출처는 제곱 오차의 합의 절반과 노름의 제곱의 절반을 쓰므로 계수가 (K + λI) 의 역행렬로 나온다. 여기서는 평균을 쓰므로 λ 자리에 nλ 가 온다. 출처는 표현자 정리로 계수의 문제로 옮긴 뒤 미분한다. 여기서는 식을 만족하는 함수를 먼저 적고 목적함수의 차를 계산하여 최소점이 하나라는 것까지 얻는다. 출처 p.122 는 계수의 해가 하나가 아닐 수 있다고 적는다. 이것은 계수에 관한 말이고 함수에 관한 말이 아니다."
  - ref: ma-machine-learning-theory-notes
    loc: "9.1 Implicit regularization effect of zero initialization in over-parametrized linear regression, Lemma 9.1 (p.101), Corollary 9.2 (p.102)"
    checked: original
    note: "값을 모두 맞추는 계수 가운데 노름이 가장 작은 것을 선형회귀에서 구한다. (3)과 같은 발상이고, 출처는 자료행렬의 행이 일차독립인 경우만 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. 커널 행렬은 [[positive-semidefinite-kernel|양의 준정부호 커널]], 재생 커널과 $k_x$는 [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 것이다. $I$는 [[invertible-matrix|가역행렬과 역행렬]]에서 쓰는 $n \times n$ 단위행렬이고, $\mathbb{R}^n$의 내적은 [[standard-inner-product|표준내적]]이며, $\operatorname{Ran} T_G$는 $Gc$($c \in \mathbb{R}^n$) 꼴의 벡터 전체의 집합이다.

$H$가 집합 $X$ 위의 재생핵 힐베르트 공간이고 $k$가 그 재생 커널이라 하자. $n$이 자연수, $x_1, \dots, x_n \in X$이고 $y = (y_1, \dots, y_n) \in \mathbb{R}^n$이라 하자. 같은 점이 되풀이되어도 된다. $G$를 점 $x_1, \dots, x_n$에서의 커널 행렬이라 하자. $\lambda$가 양수일 때 $f \in H$에서
$$
J(f) = \frac{1}{n} \sum_{i=1}^{n} (f(x_i) - y_i)^2 + \lambda \lVert f \rVert_H^2
$$
이라 하자.

1. (커널 리지 회귀) $G + n\lambda I$는 가역이다. $c = (G + n\lambda I)^{-1} y$이고
   $$
   f_\lambda = \sum_{i=1}^{n} c_i k_{x_i}
   $$
   이면, 모든 $f \in H$에서
   $$
   \begin{aligned}
   J(f) &= J(f_\lambda) \\
   &\ + \lambda \lVert f - f_\lambda \rVert_H^2 \\
   &\ + \frac{1}{n} \sum_{i=1}^{n} \bigl(f(x_i) - f_\lambda(x_i)\bigr)^2
   \end{aligned}
   $$
   이다. 따라서 $f_\lambda$는 $J$의 하나뿐인 최소점이다. 또 모든 $i$에서 $y_i - f_\lambda(x_i) = n\lambda c_i$이고, $J(f_\lambda) = \lambda \langle y, c \rangle$이다.
2. (선형 커널) $d$가 자연수이고 $X = \mathbb{R}^d$, $k(x, x') = \langle x, x' \rangle$이라 하자. $A$가 $i$번째 행이 $x_i$인 $n \times d$ 행렬이면, $f_\lambda(x) = \langle w, x \rangle$이고
   $$
   w = (A^T A + n\lambda I)^{-1} A^T y
   $$
   이다. 여기서 $I$는 $d \times d$ 단위행렬이다.
3. (최소 노름 보간) 모든 $i$에서 $f(x_i) = y_i$인 $f \in H$가 있는 것은 정확히 $y \in \operatorname{Ran} T_G$일 때이다. 이때 $y = Gb$인 $b \in \mathbb{R}^n$에 대하여 $f_0 = \sum_{i=1}^{n} b_i k_{x_i}$는 그런 $f$ 가운데 노름이 가장 작은 하나뿐인 함수이고, $\lVert f_0 \rVert_H^2 = \langle y, b \rangle$이다. 또 모든 $\lambda > 0$에서
   $$
   \begin{aligned}
   &\lVert f_\lambda \rVert_H \le \lVert f_0 \rVert_H, \\
   &\frac{1}{n} \sum_{i=1}^{n} (f_\lambda(x_i) - y_i)^2 \le \lambda \lVert f_0 \rVert_H^2
   \end{aligned}
   $$
   이다.
:::

:::english
The scalars are real. Kernel matrices are as in the entry on positive semidefinite kernels, reproducing kernels and $k_x$ as in the entry on reproducing kernel Hilbert spaces. $I$ is the $n \times n$ identity matrix, the inner product of $\mathbb{R}^n$ is the standard one, and $\operatorname{Ran} T_G$ is the set of all vectors of the form $Gc$ ($c \in \mathbb{R}^n$).

Let $H$ be a reproducing kernel Hilbert space on a set $X$ with reproducing kernel $k$. Let $n$ be a natural number, $x_1, \dots, x_n \in X$ and $y = (y_1, \dots, y_n) \in \mathbb{R}^n$. Points may be repeated. Let $G$ be the kernel matrix at the points $x_1, \dots, x_n$. For positive $\lambda$ and $f \in H$ put
$$
J(f) = \frac{1}{n} \sum_{i=1}^{n} (f(x_i) - y_i)^2 + \lambda \lVert f \rVert_H^2.
$$

1. (Kernel ridge regression) $G + n\lambda I$ is invertible. If $c = (G + n\lambda I)^{-1} y$ and
   $$
   f_\lambda = \sum_{i=1}^{n} c_i k_{x_i},
   $$
   then for all $f \in H$
   $$
   \begin{aligned}
   J(f) &= J(f_\lambda) \\
   &\ + \lambda \lVert f - f_\lambda \rVert_H^2 \\
   &\ + \frac{1}{n} \sum_{i=1}^{n} \bigl(f(x_i) - f_\lambda(x_i)\bigr)^2.
   \end{aligned}
   $$
   Hence $f_\lambda$ is the only minimum point of $J$. Moreover $y_i - f_\lambda(x_i) = n\lambda c_i$ for all $i$, and $J(f_\lambda) = \lambda \langle y, c \rangle$.
2. (Linear kernel) Let $d$ be a natural number, $X = \mathbb{R}^d$ and $k(x, x') = \langle x, x' \rangle$. If $A$ is the $n \times d$ matrix whose $i$th row is $x_i$, then $f_\lambda(x) = \langle w, x \rangle$ with
   $$
   w = (A^T A + n\lambda I)^{-1} A^T y.
   $$
   Here $I$ is the $d \times d$ identity matrix.
3. (Minimum norm interpolation) There is $f \in H$ with $f(x_i) = y_i$ for all $i$ if and only if $y \in \operatorname{Ran} T_G$. In that case, for $b \in \mathbb{R}^n$ with $y = Gb$, the function $f_0 = \sum_{i=1}^{n} b_i k_{x_i}$ is the only one of least norm among such $f$, and $\lVert f_0 \rVert_H^2 = \langle y, b \rangle$. Moreover, for all $\lambda > 0$,
   $$
   \begin{aligned}
   &\lVert f_\lambda \rVert_H \le \lVert f_0 \rVert_H, \\
   &\frac{1}{n} \sum_{i=1}^{n} (f_\lambda(x_i) - y_i)^2 \le \lambda \lVert f_0 \rVert_H^2.
   \end{aligned}
   $$
:::

## 직관

점 $x_i$에서 값 $y_i$를 보았을 때, 그 값에 가까우면서 노름이 크지 않은 함수를 찾는 문제입니다. 노름은 (재생핵 힐베르트 공간의 (3)에서 보듯이) 함수가 점 사이에서 얼마나 달라질 수 있는지를 묶으므로, $\lambda$는 자료에 맞추는 일과 잔잔한 함수를 고르는 일 사이의 눈금입니다.

답은 놀랄 만큼 간단합니다. 함수의 공간이 무한차원이어도, 미지수가 $n$개인 일차연립방정식 $(G + n\lambda I)c = y$를 풀면 됩니다. 새 점 $x$에서의 값은 $\sum_{i=1}^{n} c_i k(x, x_i)$이므로 커널의 값만 있으면 계산됩니다.

(2)는 선형 커널에서 이것이 보통의 리지 회귀라는 것을 확인합니다. 한쪽은 $n \times n$ 행렬, 다른 쪽은 $d \times d$ 행렬을 다룹니다. 자료보다 특징이 훨씬 많으면 앞의 것이 작습니다.

(3)은 $\lambda$를 아예 없애고 값을 정확히 맞출 때의 이야기입니다. 값을 맞추는 함수는 여럿일 수 있지만 노름이 가장 작은 것은 하나입니다.

## 증명

:::idea
계수의 식 $(G + n\lambda I)c = y$는 잔차가 $n\lambda c_i$라는 말이다. $J(f) - J(f_\lambda)$를 펼치면 일차항이 이 식과 재생 성질에 의해 서로 지워진다.
:::

:::hint
$h = f - f_\lambda$로 두고 $\langle f_\lambda, h \rangle_H$를 $c_i$와 $h(x_i)$로 써 보라.
:::

:::hint
(3)의 두 부등식은 $J(f_\lambda) \le J(f_0)$ 하나에서 나온다.
:::

:::proof
**(1).** $G$는 양의 준정부호이고 $n\lambda > 0$이므로, 영벡터가 아닌 $v \in \mathbb{R}^n$에서 $\langle (G + n\lambda I)v, v \rangle = \langle Gv, v \rangle + n\lambda \lVert v \rVert^2 > 0$이다. $G + n\lambda I$는 대칭이므로 양의 정부호이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 가역이다.

[[representer-theorem|표현자 정리]]의 (4)에 의해 $f_\lambda(x_i) = (Gc)_i$이고, $Gc + n\lambda c = y$이므로
$$
y_i - f_\lambda(x_i) = n\lambda c_i
$$
이다. $f \in H$이고 $h = f - f_\lambda$라 하자. $f(x_i) - y_i = h(x_i) - n\lambda c_i$이므로
$$
\begin{aligned}
&\frac{1}{n} \sum_{i=1}^{n} (f(x_i) - y_i)^2 \\
&\quad = \frac{1}{n} \sum_{i=1}^{n} h(x_i)^2 - 2\lambda \sum_{i=1}^{n} c_i h(x_i) \\
&\qquad + \frac{1}{n} \sum_{i=1}^{n} (f_\lambda(x_i) - y_i)^2
\end{aligned}
$$
이다. 재생 성질에 의해 $\langle f_\lambda, h \rangle_H = \sum_{i=1}^{n} c_i h(x_i)$이므로 [[norm-in-inner-product-space|내적공간의 노름]]의 (5)에 의해
$$
\begin{aligned}
\lambda \lVert f \rVert_H^2 &= \lambda \lVert f_\lambda \rVert_H^2 + 2\lambda \sum_{i=1}^{n} c_i h(x_i) \\
&\quad + \lambda \lVert h \rVert_H^2
\end{aligned}
$$
이다. 두 식을 더하면 가운데 항이 지워지고 주장의 등식이 된다. 등식의 마지막 두 항은 $0$ 이상이고, $f \ne f_\lambda$이면 $\lambda \lVert f - f_\lambda \rVert_H^2 > 0$이다. 그러므로 $f_\lambda$는 하나뿐인 최소점이다.

끝으로 표현자 정리의 (4)에 의해 $\lVert f_\lambda \rVert_H^2 = \langle Gc, c \rangle$이므로
$$
\begin{aligned}
J(f_\lambda) &= \frac{1}{n} \sum_{i=1}^{n} (n\lambda c_i)^2 + \lambda \langle Gc, c \rangle \\
&= \lambda \langle n\lambda c + Gc, c \rangle = \lambda \langle y, c \rangle
\end{aligned}
$$
이다.

**(2).** 항등함수 $\mathbb{R}^d \to \mathbb{R}^d$는 $k$의 특징사상이고 그 값의 생성은 $\mathbb{R}^d$이므로, [[feature-map-of-a-kernel|커널의 특징사상]]의 (2)에 의해 $H$는 $f_u(x) = \langle u, x \rangle$($u \in \mathbb{R}^d$) 꼴의 함수 전체이고 $\lVert f_u \rVert_H = \lVert u \rVert$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $f_u(x_i) = (Au)_i$이므로
$$
\begin{aligned}
&J(f_u) \\
&\ = \frac{1}{n} \lVert Au - y \rVert^2 + \lambda \lVert u \rVert^2 \\
&\ = \frac{2}{n} \Bigl(\frac{1}{2} \lVert Au - y \rVert^2 + \frac{n\lambda}{2} \lVert u \rVert^2\Bigr)
\end{aligned}
$$
이다. [[lasso-and-ridge-regression|리지와 라쏘]]의 (1)의 (i)을 $b = y$, $\gamma = n\lambda$로 쓰면 괄호 안의 하나뿐인 최소점은 $w = (A^T A + n\lambda I)^{-1} A^T y$이다. (1)에 의해 $J$의 최소점은 $f_\lambda$ 하나이므로 $f_\lambda = f_w$이다.

**(3).** $S$와 $P$를 표현자 정리의 것이라 하자. 모든 $i$에서 $f(x_i) = y_i$인 $f \in H$가 있으면, 표현자 정리의 (1)에 의해 $Pf$도 그러하고 $Pf \in S$이므로 (4)에 의해 $y = Gb$인 $b$가 있다. 거꾸로 $y = Gb$이면 표현자 정리의 (4)에 의해 $f_0$의 $x_i$에서의 값은 $y_i$이고, $\lVert f_0 \rVert_H^2 = \langle Gb, b \rangle = \langle y, b \rangle$이다.

$f \in H$가 모든 $i$에서 $f(x_i) = y_i$라 하자. $f - f_0$은 모든 $x_i$에서 $0$이므로 모든 $k_{x_i}$와 직교하고, 따라서 $f_0 \in S$와 직교한다. 피타고라스 정리에 의해 $\lVert f \rVert_H^2 = \lVert f_0 \rVert_H^2 + \lVert f - f_0 \rVert_H^2$이므로 $\lVert f_0 \rVert_H \le \lVert f \rVert_H$이고, 등호는 $f = f_0$일 때만 성립한다.

$\lambda > 0$이면 $J(f_\lambda) \le J(f_0) = \lambda \lVert f_0 \rVert_H^2$이다. $J(f_\lambda)$는 $0$ 이상인 두 항 $\frac{1}{n} \sum_{i=1}^{n} (f_\lambda(x_i) - y_i)^2$과 $\lambda \lVert f_\lambda \rVert_H^2$의 합이므로 두 항이 각각 $\lambda \lVert f_0 \rVert_H^2$ 이하이다.
:::

## 예시와 반례

:::example[두 점에서 본 수열]
$X = \mathbb{N}$, $k(m, n) = \min\{m, n\}$이고 점이 $1$, $3$, 값이 $y = (1, 2)$라 합시다. 커널 행렬은 $G = \begin{pmatrix} 1 & 1 \\ 1 & 3 \end{pmatrix}$입니다. $n\lambda = 1$, 곧 $\lambda = \frac{1}{2}$이면 풀 방정식은
$$
\begin{pmatrix} 2 & 1 \\ 1 & 4 \end{pmatrix} c = \begin{pmatrix} 1 \\ 2 \end{pmatrix}
$$
이고 $c = \bigl(\frac{2}{7}, \frac{3}{7}\bigr)$입니다. $f_\lambda(1) = \frac{5}{7}$, $f_\lambda(2) = \frac{8}{7}$이고 $m \ge 3$이면 $f_\lambda(m) = \frac{11}{7}$입니다. 잔차는 $1 - \frac{5}{7} = \frac{2}{7}$, $2 - \frac{11}{7} = \frac{3}{7}$으로 $n\lambda c_i = c_i$와 같습니다.

값을 정확히 맞추면 $Gb = y$에서 $b = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이고 $f_0$의 값은 $1, \frac{3}{2}, 2, 2, \dots$입니다. $\lVert f_0 \rVert^2 = \langle y, b \rangle = \frac{3}{2}$이고, $\lVert f_\lambda \rVert^2 = \langle Gc, c \rangle = \frac{43}{49}$이므로 더 작습니다.
:::

:::example[상수함수로 맞추기]
$k$의 값이 늘 $1$이면 $H$는 상수함수 전체이고 값이 $a$인 상수함수의 노름은 $|a|$입니다. $G$는 성분이 모두 $1$인 행렬입니다. $y_1, \dots, y_n$의 평균을 $\bar{y}$라 하면 $J$는 $a$의 이차함수이고 최소점은
$$
f_\lambda = \frac{\bar{y}}{1 + \lambda}
$$
입니다. $\lambda$가 $0$에 가까우면 평균이고, 클수록 $0$ 쪽으로 당겨집니다.
:::

:::counterexample[벌을 없앤 목적함수]
$\lambda = 0$으로 두면 최소점이 하나뿐이라는 (1)의 결론이 깨질 수 있습니다. $X = \{p, q\}$이고 $k$의 값이 $p$, $q$에서 만든 커널 행렬로 $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$이라 합시다. $H = \mathbb{R}^X$입니다. 점 $x_1 = p$ 하나와 $y_1 = 1$만 보면 $f(p) = 1$인 모든 $f$가 $(f(p) - y_1)^2$을 $0$으로 만들므로 최소점이 무한히 많습니다. 그 가운데 (3)이 고르는 것은 $f(q) = 0$인 함수입니다.
:::

:::counterexample[맞출 수 없는 값]
$x_1 = x_2$인데 $y_1 \ne y_2$이면 두 값을 모두 맞추는 함수는 없습니다. $G$의 두 행이 같으므로 $\operatorname{Ran} T_G$의 벡터는 첫째와 둘째 성분이 같고, $y \notin \operatorname{Ran} T_G$입니다. 이때도 (1)의 $f_\lambda$는 정확히 하나 있습니다.
:::

## 확인 질문

:::check[점이 하나이고 $\kappa = k(x_1, x_1)$이면 $f_\lambda$는 무엇인가?]
$G$는 성분이 $\kappa$ 하나인 행렬이므로 $c_1 = y_1/(\kappa + \lambda)$이고 $f_\lambda = \frac{y_1}{\kappa + \lambda} k_{x_1}$입니다. $f_\lambda(x_1) = \frac{\kappa}{\kappa + \lambda} y_1$이므로 본 값보다 $0$에 가깝습니다. $\kappa = 0$이면 $k_{x_1}$이 영벡터이므로 $f_\lambda$도 영벡터입니다.
:::

:::check[$G$가 가역이면 $y$가 무엇이든 값을 모두 맞추는 함수가 있는가? 점이 서로 다르기만 하면 $G$가 가역인가?]
앞의 물음에는 그렇다고 답합니다. $\operatorname{Ran} T_G = \mathbb{R}^n$이므로 (3)을 쓰면 됩니다. 뒤의 물음에는 아니라고 답합니다. $\mathbb{R}$에서 $k(x, y) = xy$이고 점이 $1$, $2$이면 $G = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$는 가역이 아닙니다. 이 커널의 함수는 $f(x) = ax$ 꼴뿐이므로 $f(1) = f(2) = 1$을 맞출 수 없습니다.
:::
