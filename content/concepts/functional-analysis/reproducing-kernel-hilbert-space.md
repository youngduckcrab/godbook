---
title: 재생핵 힐베르트 공간
title_en: Reproducing Kernel Hilbert Space
aliases: [재생 커널, 재생 성질, RKHS, reproducing kernel Hilbert space, reproducing property]
kind: definition
field: functional-analysis
msc: ["46E22"]
level: undergrad
summary: 집합 위의 실숫값 함수로 된 힐베르트 공간에서 점에서의 값을 읽는 일이 모두 유계일 때 재생핵 힐베르트 공간이라 한다. 점에서의 값은 벡터 하나와의 내적이 되고, 그 벡터들이 주는 양의 준정부호 커널이 공간을 완전히 정한다.
requires: [positive-semidefinite-kernel, real-function-space, subspace, hilbert-space, normed-space, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, bounded-linear-operator, duals-of-lp-spaces, lp-space-on-a-set, riesz-representation-in-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, completion-of-an-inner-product-space, orthonormal-basis, orthonormal-basis-exists, square-integral-completion]
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.4절 Reproducing kernel Hilbert spaces (RKHS), Definition 19 (p.115), Definition 20, 21 과 Non-example (p.116), Theorem 21 (p.116)과 증명 (p.117), Theorem 22 (p.117), 점에서의 값의 유계성 (p.119)"
    checked: original
    note: "정의와 (1)은 출처의 Definition 21, Theorem 21 이다. 출처의 증명도 리스 표현 정리를 점에서의 값을 읽는 범함수에 쓴다. 출처는 정의를 'a Hilbert space over functions' 라고만 적는다. 여기서는 연산이 값마다의 연산이라는 것을 함께 적는다. 반례 '적분으로 잰 다항식'은 적분으로 잰 크기가 작으면서 한 점의 값이 1 인 연속함수를 쓰는 출처 p.116 의 Non-example 과 같은 발상이다. 참고 '적분 내적으로 완비화한 공간'은 출처 p.115 의 L²([0, 1])의 예와 같은 대상이다. (5)는 Theorem 22 의 유일성에 해당한다. (3)의 첫 부등식은 출처 p.119 의 유계성과 같은 계산이고, 출처의 마지막 식에는 k(x, x)에 제곱근이 없다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Reproducing/Basic.lean:65–92 (class RKHS), 161–178 (adjoint_kerFun, kerFun_inner, inner_kerFun, kernel_inner), 181–185 (norm_kernel_eq_norm_kerFun_sq, norm_kerFun_eq_sqrt_norm_kernel), 187–190 (norm_kerFun_sub_kerFun_sq), 236–238 (continuous_of_continuous_kernel), 245 (norm_apply_le), 251–262 (tendstoUniformlyOn_of_norm_kerFun_le), 273 (kerFun_dense), 320–326 (posSemidef_kernel), 537–553 (equiv, coe_equiv), 643 (sum_outerKernel)"
    checked: original
    note: "161–185줄과 320줄은 (1)에, 273줄은 (2)에, 187, 245, 251줄은 (3)에, 537–553줄은 (5)에, 643줄은 (6)에 해당한다. 236줄의 정리는 마지막 확인 질문과 같은 내용이다. 그 파일은 벡터값 함수를 다루므로 커널의 값이 작용소이다. (5)의 증명에서 두 공간이 같은 내적공간의 완비화라는 사실을 쓰는 것도 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이 항목의 스칼라는 실수이다. 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것을 $\mathbb{K} = \mathbb{R}$로 읽는다. $X$가 집합일 때 $\mathbb{R}^X$는 값마다의 연산을 준 [[real-function-space|실숫값 함수의 공간]]이다. 양의 준정부호 커널은 [[positive-semidefinite-kernel|양의 준정부호 커널]], 부분집합의 생성 $\operatorname{span}_{\mathbb{R}}$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다.

**함수의 힐베르트 공간.** $\mathbb{R}^X$의 [[subspace|부분공간]] $H$에 내적 $\langle \cdot, \cdot \rangle_H$가 주어져 $H$가 힐베르트 공간일 때, $H$를 $X$ 위의 함수의 힐베르트 공간이라 한다. 그 [[norm-in-inner-product-space|노름]]을 $\lVert f \rVert_H$로 쓴다.

**정의.** $X$ 위의 함수의 힐베르트 공간 $H$가 $X$ 위의 **재생핵 힐베르트 공간**(reproducing kernel Hilbert space)인 것은 정확히 $x \in X$마다 실수 $C \ge 0$이 있어 모든 $f \in H$에서
$$
|f(x)| \le C\, \lVert f \rVert_H
$$
일 때이다. 곧 모든 $x$에서, $f$를 $f(x)$로 보내는 선형사상 $H \to \mathbb{R}$가 [[bounded-linear-operator|유계]]라는 뜻이다.

다음이 성립한다. (1)–(3)에서 $H$는 $X$ 위의 재생핵 힐베르트 공간이다.

1. (재생 성질) $x \in X$마다, 모든 $f \in H$에서
   $$
   f(x) = \langle f, k_x \rangle_H
   $$
   인 $k_x \in H$가 정확히 하나 있다. $k(x, y) = \langle k_x, k_y \rangle_H$로 정한 함수 $k : X \times X \to \mathbb{R}$는 $X$ 위의 양의 준정부호 커널이고, 모든 $x, y \in X$에서 $k_y(x) = k(x, y)$이며 $\lVert k_x \rVert_H^2 = k(x, x)$이다. $k$를 $H$의 **재생 커널**(reproducing kernel)이라 한다.
2. (조밀성) $\operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$는 $H$에서 조밀하다.
3. (노름과 값) $f \in H$이고 $x, y \in X$이면
   $$
   \begin{aligned}
   &|f(x)| \le \sqrt{k(x, x)}\, \lVert f \rVert_H, \\
   &|f(x) - f(y)|^2 \\
   &\quad \le \lVert f \rVert_H^2 \bigl(k(x, x) - 2k(x, y) \\
   &\qquad\qquad + k(y, y)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $H$의 수열 $(f_n)$이 $f$로 수렴하면 모든 $x \in X$에서 $(f_n(x))$는 $f(x)$로 수렴한다.
4. (알아보기) $H$가 $X$ 위의 함수의 힐베르트 공간이고 $h : X \times X \to \mathbb{R}$가 함수라 하자. $y \in X$마다 $x$에서의 값이 $h(x, y)$인 함수 $h_y$가 $H$에 들고 모든 $f \in H$에서 $f(y) = \langle f, h_y \rangle_H$이면, $H$는 재생핵 힐베르트 공간이고 그 재생 커널은 $h$이다.
5. (커널이 공간을 정한다) $H$와 $H'$이 $X$ 위의 재생핵 힐베르트 공간이고 재생 커널이 같으면, $H$와 $H'$은 같은 집합이고 내적도 같다.
6. (유한차원) $E$가 $\mathbb{R}^X$의 유한차원 부분공간이고 내적 $\langle \cdot, \cdot \rangle_E$가 주어졌다고 하자. $E$는 재생핵 힐베르트 공간이고, $e_1, \dots, e_m$이 $E$의 [[orthonormal-basis|정규직교 기저]]이면 재생 커널은
   $$
   k(x, y) = \sum_{i=1}^{m} e_i(x)\, e_i(y)
   $$
   이다. $E$가 영공간이면 $m = 0$이고 $k$는 값이 늘 $0$인 함수이다.
:::

:::english
In this entry the scalars are real. Hilbert spaces are as in the entry on Hilbert spaces, read with $\mathbb{K} = \mathbb{R}$. For a set $X$, $\mathbb{R}^X$ is the space of real-valued functions with pointwise operations. Positive semidefinite kernels are as in the entry on them, and the span $\operatorname{span}_{\mathbb{R}}$ of a subset is as in the entry on the orthogonal decomposition of a Hilbert space.

**Hilbert spaces of functions.** When a subspace $H$ of $\mathbb{R}^X$ is given an inner product $\langle \cdot, \cdot \rangle_H$ with which $H$ is a Hilbert space, we call $H$ a Hilbert space of functions on $X$. Its norm is written $\lVert f \rVert_H$.

**Definition.** A Hilbert space $H$ of functions on $X$ is a **reproducing kernel Hilbert space** on $X$ if and only if for each $x \in X$ there is a real number $C \ge 0$ such that
$$
|f(x)| \le C\, \lVert f \rVert_H
$$
for all $f \in H$. That is, for every $x$ the linear map $H \to \mathbb{R}$ sending $f$ to $f(x)$ is bounded.

The following hold. In (1)–(3), $H$ is a reproducing kernel Hilbert space on $X$.

1. (Reproducing property) For each $x \in X$ there is exactly one $k_x \in H$ with
   $$
   f(x) = \langle f, k_x \rangle_H
   $$
   for all $f \in H$. The function $k : X \times X \to \mathbb{R}$ defined by $k(x, y) = \langle k_x, k_y \rangle_H$ is a positive semidefinite kernel on $X$, and $k_y(x) = k(x, y)$ for all $x, y \in X$, and $\lVert k_x \rVert_H^2 = k(x, x)$. We call $k$ the **reproducing kernel** of $H$.
2. (Density) $\operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$ is dense in $H$.
3. (Norm and values) If $f \in H$ and $x, y \in X$, then
   $$
   \begin{aligned}
   &|f(x)| \le \sqrt{k(x, x)}\, \lVert f \rVert_H, \\
   &|f(x) - f(y)|^2 \\
   &\quad \le \lVert f \rVert_H^2 \bigl(k(x, x) - 2k(x, y) \\
   &\qquad\qquad + k(y, y)\bigr).
   \end{aligned}
   $$
   Hence if a sequence $(f_n)$ in $H$ converges to $f$, then $(f_n(x))$ converges to $f(x)$ for every $x \in X$.
4. (Recognition) Let $H$ be a Hilbert space of functions on $X$ and $h : X \times X \to \mathbb{R}$ a function. If for each $y \in X$ the function $h_y$ whose value at $x$ is $h(x, y)$ belongs to $H$ and $f(y) = \langle f, h_y \rangle_H$ for all $f \in H$, then $H$ is a reproducing kernel Hilbert space and its reproducing kernel is $h$.
5. (The kernel determines the space) If $H$ and $H'$ are reproducing kernel Hilbert spaces on $X$ with the same reproducing kernel, then $H$ and $H'$ are the same set with the same inner product.
6. (Finite dimension) Let $E$ be a finite-dimensional subspace of $\mathbb{R}^X$ with an inner product $\langle \cdot, \cdot \rangle_E$. Then $E$ is a reproducing kernel Hilbert space, and if $e_1, \dots, e_m$ is an orthonormal basis of $E$, its reproducing kernel is
   $$
   k(x, y) = \sum_{i=1}^{m} e_i(x)\, e_i(y).
   $$
   If $E$ is the zero space, then $m = 0$ and $k$ is the function with constant value $0$.
:::

## 직관

학습에서 함수를 고르는 까닭은 새 점에서 값을 읽기 위해서입니다. 함수의 공간에 길이와 각도를 주었는데, 두 함수가 그 길이로는 아주 가까우면서 한 점에서의 값은 멀 수 있다면 쓰기 어렵습니다. 재생핵 힐베르트 공간은 그런 일이 없는 공간입니다. 노름이 작으면 점에서의 값도 작고, 얼마나 작은지는 $\sqrt{k(x, x)}$가 알려 줍니다.

재생 성질은 점 $x$에서 값을 읽는 일이 벡터 $k_x$와 내적을 하는 일이라고 말합니다. 점마다 자가 하나씩 공간 안에 들어 있는 셈입니다. 그 자들끼리의 내적을 모은 것이 커널 $k$이고, 자들의 일차결합은 공간을 조밀하게 채웁니다.

(5)는 커널이 공간의 설계도라는 뜻입니다. 함수의 모임만이 아니라 내적까지 커널 하나로 정해집니다.

## 증명

(1)–(6)을 증명합니다.

:::idea
점에서의 값을 읽는 유계 범함수를 리스 표현 정리로 내적으로 바꾼다. (5)는 두 공간이 모두 $k_x$들이 생성한 같은 내적공간의 완비화라는 것을 쓴다.
:::

:::hint
$f$가 모든 $k_x$와 직교하면 $f$의 값은 무엇인가?
:::

:::hint
(5)에서 완비화의 유일성이 주는 사상 $U$가 $f$를 $f$ 자신으로 보내는지 확인하려면, $(Uf)(x)$를 $H'$의 내적으로 써 보라.
:::

:::proof
**(1).** $x \in X$라 하자. $f$를 $f(x)$로 보내는 사상은 연산이 값마다의 연산이므로 선형이고, 가정에 의해 유계이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 $k_x$가 정확히 하나 있다. $x$를 $k_x$로 보내는 사상이 특징사상이므로 양의 준정부호 커널의 (3)에 의해 $k$는 양의 준정부호 커널이다. 재생 성질을 $f = k_y$에 쓰면 $k_y(x) = \langle k_y, k_x \rangle_H = k(x, y)$이고, $\lVert k_x \rVert_H^2 = \langle k_x, k_x \rangle_H = k(x, x)$이다.

**(2).** $f \in H$가 모든 $k_x$와 직교하면 모든 $x$에서 $f(x) = \langle f, k_x \rangle_H = 0$이므로 $f$는 영벡터이다. 힐베르트 공간의 직교분해의 (5)에 의해 생성은 조밀하다.

**(3).** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|f(x)| = |\langle f, k_x \rangle_H| \le \lVert f \rVert_H \lVert k_x \rVert_H$이고 $\lVert k_x \rVert_H = \sqrt{k(x, x)}$이다. 같은 부등식에 의해 $|f(x) - f(y)|^2 = \langle f, k_x - k_y \rangle_H^2 \le \lVert f \rVert_H^2 \lVert k_x - k_y \rVert_H^2$이고, [[norm-in-inner-product-space|내적공간의 노름]]의 (5)에 의해 $\lVert k_x - k_y \rVert_H^2 = k(x, x) - 2k(x, y) + k(y, y)$이다. 첫 부등식을 $f_n - f$에 쓰면 $|f_n(x) - f(x)| \le \sqrt{k(x, x)}\, \lVert f_n - f \rVert_H$이고 오른쪽은 $0$으로 수렴한다.

**(4).** $y \in X$이면 $|f(y)| \le \lVert h_y \rVert_H \lVert f \rVert_H$이므로 $H$는 재생핵 힐베르트 공간이다. (1)의 유일성에 의해 $k_y = h_y$이고, $k(x, y) = k_y(x) = h(x, y)$이다.

**(5).** 재생 커널을 $k$라 하자. (1)에 의해 두 공간의 $k_x$는 모두 $z$에서의 값이 $k(z, x)$인 함수이므로 같은 함수이다. $L = \operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$로 두면 $L \subseteq H$이고 $L \subseteq H'$이다. $L$의 두 원소 $\sum_{i=1}^{n} a_i k_{x_i}$, $\sum_{j=1}^{m} b_j k_{y_j}$의 내적은 어느 공간에서 재어도 $\sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j k(x_i, y_j)$이다. 그러므로 $L$은 $H$와 $H'$에서 같은 내적을 물려받는다.

(2)에 의해 $L$은 두 공간에서 조밀하므로, [[completion-of-an-inner-product-space|내적공간의 완비화]]의 (5)에 의해 $L$에서 $H$로, $L$에서 $H'$으로 가는 포함사상은 모두 내적공간 $L$의 완비화를 이룬다. 그 항목의 (2)에 의해 내적을 지키는 전단사 $U : H \to H'$이 있어 $L$의 모든 원소 $g$에서 $Ug = g$이다. $f \in H$이고 $x \in X$이면
$$
\begin{aligned}
(Uf)(x) &= \langle Uf, k_x \rangle_{H'} \\
&= \langle Uf, Uk_x \rangle_{H'} \\
&= \langle f, k_x \rangle_H = f(x)
\end{aligned}
$$
이므로 $Uf = f$이다. $U$가 전단사이므로 $H = H'$이고, $U$가 내적을 지키므로 두 내적이 같다.

**(6).** $E$는 [[hilbert-space|힐베르트 공간]]의 (3)에 의해 힐베르트 공간이다. 유한차원 내적공간에는 정규직교 기저가 있다([[orthonormal-basis-exists|정규직교 기저의 존재]]). $e_1, \dots, e_m$이 그 하나이고 $y \in X$라 하자. $x$에서의 값이 $\sum_{i=1}^{m} e_i(x) e_i(y)$인 함수 $h_y = \sum_{i=1}^{m} e_i(y) e_i$는 $E$에 든다. $f \in E$이면 정규직교 기저의 좌표의 식에 의해 $f = \sum_{i=1}^{m} \langle f, e_i \rangle_E\, e_i$이므로
$$
\begin{aligned}
\langle f, h_y \rangle_E &= \sum_{i=1}^{m} e_i(y) \langle f, e_i \rangle_E \\
&= f(y)
\end{aligned}
$$
이다. (4)를 쓴다.
:::

## 예시와 반례

:::example[제곱합가능한 함수의 공간]
$X$가 아무 집합이면 $\ell^2(X)$는 $\mathbb{R}^X$의 부분공간이고 내적 $\sum_{s \in X} f(s) g(s)$로 힐베르트 공간입니다([[hilbert-space|힐베르트 공간]]의 (4)). $y \in X$에서만 값이 $1$이고 다른 곳에서 $0$인 함수를 $e_y$라 하면 $f(y) = \langle f, e_y \rangle$입니다. (4)에 의해 이것은 재생핵 힐베르트 공간이고, 재생 커널은 $x = y$이면 $1$, $x \ne y$이면 $0$인 함수입니다. 서로 다른 점을 조금도 닮지 않은 것으로 보는 커널입니다.
:::

:::example[적분 내적을 준 일차 이하의 다항함수]
$X = [-1, 1]$이고 $E$가 $f(t) = a + bt$ 꼴의 함수 전체의 공간이라 합시다. 내적을 $\langle f, g \rangle_E = \int_{-1}^{1} f(t) g(t)\, dt$로 주면 $e_1(t) = 1/\sqrt{2}$, $e_2(t) = \sqrt{3/2}\, t$가 정규직교 기저입니다. (6)에 의해 재생 커널은
$$
k(s, t) = \frac{1}{2} + \frac{3}{2} st
$$
입니다. 확인해 보면 $\int_{-1}^{1} (a + bs)\bigl(\tfrac{1}{2} + \tfrac{3}{2} st\bigr) ds = a + bt$입니다.
:::

:::counterexample[적분으로 잰 다항식]
$[0, 1]$ 위의 다항함수 전체의 공간에 내적 $\int_0^1 f(t) g(t)\, dt$를 줍시다. $f_n(t) = t^n$이면 $f_n(1) = 1$인데 $\lVert f_n \rVert^2 = 1/(2n + 1)$은 $0$으로 갑니다. 그래서 $|f(1)| \le C \lVert f \rVert$가 모든 $f$에서 성립하는 $C$는 없습니다. 차수를 정해 놓으면 (6)에 의해 재생핵 힐베르트 공간이지만, 차수가 $n$ 이하인 공간의 재생 커널은 (3)에 의해 $k(1, 1) \ge 2n + 1$이어서 차수와 함께 끝없이 커집니다.
:::

:::remark[적분 내적으로 완비화한 공간]
구간 위의 연속함수의 공간에 적분 내적을 주고 완비화한 공간([[square-integral-completion]])은 힐베르트 공간이지만 재생핵 힐베르트 공간이라고 말할 수 없습니다. 그 원소는 점에서의 값이 정해진 함수가 아니기 때문입니다. 재생핵 힐베르트 공간의 정의는 공간의 원소가 정말로 $X$ 위의 함수일 것을 먼저 요구합니다.
:::

## 확인 질문

:::check[재생핵 힐베르트 공간 $H$의 재생 커널이 점 $x$에서 $k(x, x) = 0$이면 $H$의 함수들은 $x$에서 어떤 값을 갖는가?]
모두 $0$입니다. (3)에 의해 $|f(x)| \le 0 \cdot \lVert f \rVert_H$입니다. 거꾸로 $H$의 모든 함수가 $x$에서 $0$이면 $k_x(x) = k(x, x) = 0$입니다.
:::

:::check[$\mathbb{R}$ 위의 함수의 힐베르트 공간 $H$가 재생핵 힐베르트 공간이고 재생 커널이 연속함수이면, $H$의 함수는 모두 연속인가?]
그렇습니다. (3)에 의해 $|f(x) - f(y)|^2$은 $\lVert f \rVert_H^2\,(k(x, x) - 2k(x, y) + k(y, y))$ 이하이고, $y$가 $x$로 가면 괄호 안은 $k(x, x) - 2k(x, x) + k(x, x) = 0$으로 갑니다.
:::
