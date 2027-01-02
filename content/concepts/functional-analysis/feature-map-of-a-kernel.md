---
title: 커널의 특징사상
title_en: Feature Maps of a Kernel
aliases: [표준 특징사상, 커널과 내적, canonical feature map, kernel trick]
kind: theorem
field: functional-analysis
msc: ["46E22", "68T05"]
level: undergrad
summary: 함수가 양의 준정부호 커널인 것은 정확히 힐베르트 공간으로 가는 사상으로 내적처럼 쓰일 때이다. 이런 사상이 있으면 커널의 재생핵 힐베르트 공간은 벡터 하나와의 내적으로 정한 함수 전체이고, 노름은 그런 벡터의 길이의 최솟값이다.
requires: [positive-semidefinite-kernel, reproducing-kernel-hilbert-space, moore-aronszajn-theorem, hilbert-space, orthogonal-decomposition-of-a-hilbert-space, orthogonal-complement, inner-product-space, standard-inner-product, matrix-vector-product, kernel-and-range, invertible-matrix, norms-on-finite-dimensional-spaces, lp-space-on-a-set, finitely-supported-and-null-functions]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.1절 Example 13 (p.109); 4.3절 Definition 18, Theorem 19, 20 (p.114), 유한집합의 경우의 증명 (p.115); 4.4절 (pp.117–119)"
    checked: original
    note: "(1)은 Theorem 19 와 20 을 합친 것이다. 출처는 Theorem 20 을 재생핵 힐베르트 공간을 만든 뒤에 거기서 얻는다(p.119). 예시 '평면의 이차형식'의 특징사상은 Example 13 의 것을 차원 2 에서 쓴 것이다. 출처 p.115 도 특징사상이 하나뿐이 아니라고 적고 직교행렬을 곱한 것을 예로 든다. 둘째 확인 질문은 이것과 같은 발상이다. 표준 특징사상은 출처 p.119 에서 점을 그 점의 재생원소로 보내는 사상이다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Reproducing/Basic.lean:141–156 (kerFun, kerFun_apply, kernel_apply)"
    checked: original
    note: "표준 특징사상에 해당한다."
  - ref: shashua-introduction-to-machine-learning
    loc: "4.3.1 The Homogeneous Polynomial Kernel (pp.37–38)"
    checked: original
    note: "예시 '평면의 이차형식'은 출처 p.38 의 k = d = 2 인 예와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. 특징사상과 커널 행렬은 [[positive-semidefinite-kernel|양의 준정부호 커널]], 재생 커널과 $k_x$는 [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]], $H_k$는 [[moore-aronszajn-theorem|무어–아론샤인 정리]]의 것이다. 행렬 $G$에 대하여 $Gc$는 [[matrix-vector-product|행렬과 벡터의 곱]]이고, $\operatorname{Ran} T_G$는 사상 $T_G$의 [[kernel-and-range|상]], 곧 $Gc$ 꼴의 벡터 전체의 집합이다.

$X$가 집합이고 $k : X \times X \to \mathbb{R}$가 함수라 하자.

1. (커널은 내적이다) $k$가 양의 준정부호 커널인 것은 정확히, 모든 $x, y \in X$에서 $k(x, y) = \langle \varphi(x), \varphi(y) \rangle$인 힐베르트 공간 $V$와 함수 $\varphi : X \to V$가 있을 때이다. $k$가 양의 준정부호 커널이면 $x$를 $k_x$로 보내는 $X \to H_k$가 특징사상이다. 이것을 $k$의 **표준 특징사상**(canonical feature map)이라 한다.
2. (특징사상으로 쓴 $H_k$) $V$가 힐베르트 공간이고 $\varphi : X \to V$가 $k$의 특징사상이라 하자. $v \in V$에 대하여 $x$에서의 값이 $\langle v, \varphi(x) \rangle$인 함수를 $f_v$라 하자. 그러면
   $$
   H_k = \{f_v : v \in V\}
   $$
   이다. $M$이 $\{\varphi(x) : x \in X\}$의 생성의 폐포이면, $f \in H_k$마다 $f = f_w$인 $w \in M$이 정확히 하나 있고
   $$
   \begin{aligned}
   \lVert f \rVert_{H_k} &= \lVert w \rVert \\
   &= \min\{\lVert v \rVert : v \in V, \\
   &\qquad\qquad f_v = f\}
   \end{aligned}
   $$
   이다. $f_v = f$이고 $\lVert v \rVert = \lVert f \rVert_{H_k}$인 $v$는 $w$뿐이다.
3. (유한집합) $k$가 양의 준정부호 커널이고 $X$가 서로 다른 원소 $x_1, \dots, x_n$($n$은 자연수)으로 이루어지며 $G$가 이 점들에서의 커널 행렬이라 하자. $f \in H_k$인 것은 정확히 $(f(x_1), \dots, f(x_n)) \in \operatorname{Ran} T_G$일 때이고, $c \in \mathbb{R}^n$이 $(f(x_1), \dots, f(x_n)) = Gc$를 만족하면
   $$
   \lVert f \rVert_{H_k}^2 = \langle Gc, c \rangle
   $$
   이다. $G$가 [[invertible-matrix|가역]]이면 $H_k = \mathbb{R}^X$이다.
:::

:::english
The scalars are real. Feature maps and kernel matrices are as in the entry on positive semidefinite kernels, reproducing kernels and $k_x$ as in the entry on reproducing kernel Hilbert spaces, and $H_k$ as in the entry on the Moore–Aronszajn theorem. For a matrix $G$, $Gc$ is the product of a matrix and a vector, and $\operatorname{Ran} T_G$ is the range of the map $T_G$, that is, the set of all vectors of the form $Gc$.

Let $X$ be a set and $k : X \times X \to \mathbb{R}$ a function.

1. (Kernels are inner products) $k$ is a positive semidefinite kernel if and only if there are a Hilbert space $V$ and a function $\varphi : X \to V$ with $k(x, y) = \langle \varphi(x), \varphi(y) \rangle$ for all $x, y \in X$. If $k$ is a positive semidefinite kernel, then $X \to H_k$ sending $x$ to $k_x$ is a feature map. It is called the **canonical feature map** of $k$.
2. ($H_k$ in terms of a feature map) Let $V$ be a Hilbert space and $\varphi : X \to V$ a feature map of $k$. For $v \in V$ let $f_v$ be the function whose value at $x$ is $\langle v, \varphi(x) \rangle$. Then
   $$
   H_k = \{f_v : v \in V\}.
   $$
   If $M$ is the closure of the span of $\{\varphi(x) : x \in X\}$, then for each $f \in H_k$ there is exactly one $w \in M$ with $f = f_w$, and
   $$
   \begin{aligned}
   \lVert f \rVert_{H_k} &= \lVert w \rVert \\
   &= \min\{\lVert v \rVert : v \in V, \\
   &\qquad\qquad f_v = f\}.
   \end{aligned}
   $$
   The only $v$ with $f_v = f$ and $\lVert v \rVert = \lVert f \rVert_{H_k}$ is $w$.
3. (Finite sets) Let $k$ be a positive semidefinite kernel, let $X$ consist of distinct elements $x_1, \dots, x_n$ ($n$ a natural number) and let $G$ be the kernel matrix at these points. Then $f \in H_k$ if and only if $(f(x_1), \dots, f(x_n)) \in \operatorname{Ran} T_G$, and if $c \in \mathbb{R}^n$ satisfies $(f(x_1), \dots, f(x_n)) = Gc$, then
   $$
   \lVert f \rVert_{H_k}^2 = \langle Gc, c \rangle.
   $$
   If $G$ is invertible, then $H_k = \mathbb{R}^X$.
:::

## 직관

직선으로 나눌 수 없는 자료도 점마다 특징을 더 적어 높은 차원으로 옮기면 평면으로 나뉠 때가 있습니다. 특징사상은 그렇게 옮기는 일입니다. 옮긴 뒤의 계산이 내적만 쓴다면 좌표를 적을 필요가 없습니다. 수 $k(x, y)$만 있으면 됩니다. (1)은 이런 지름길을 허락하는 함수가 정확히 양의 준정부호 커널이라고 말합니다.

(2)는 두 가지 그림을 잇습니다. 한쪽에는 옮긴 공간의 가중치 벡터 $v$가 있고, 다른 쪽에는 $X$ 위의 함수 $f_v$가 있습니다. 서로 다른 가중치가 같은 함수를 줄 수 있는데, 자료가 닿지 않는 방향의 성분은 함수에 나타나지 않기 때문입니다. $H_k$의 노름은 그런 군더더기를 모두 뺀 가중치의 길이입니다.

같은 커널의 특징사상은 여럿일 수 있지만, $H_k$는 어느 것으로 만들어도 같습니다.

## 증명

:::idea
$v$를 $f_v$로 보내는 사상의 핵은 $M$의 직교 여공간이다. 그래서 $M$으로 제한하면 단사이고, $M$의 내적을 함수의 공간으로 옮기면 재생 커널이 $k$인 공간이 된다.
:::

:::hint
$f_v$가 영벡터인 것은 $v$가 모든 $\varphi(x)$와 직교하는 것이다.
:::

:::hint
$\varphi(y)$가 주는 함수 $f_{\varphi(y)}$의 $x$에서의 값은 무엇인가?
:::

:::proof
**(1).** 이런 $V$와 $\varphi$가 있으면 양의 준정부호 커널의 (3)에 의해 $k$는 양의 준정부호 커널이다. 거꾸로 $k$가 양의 준정부호 커널이면 무어–아론샤인 정리의 (1)의 $H_k$가 힐베르트 공간이고, 재생핵 힐베르트 공간의 (1)에 의해 $\langle k_x, k_y \rangle_{H_k} = k(x, y)$이다.

**(2).** $T : V \to \mathbb{R}^X$를 $Tv = f_v$로 정하면 내적의 선형성에 의해 $T$는 선형이다. $Tv$가 영벡터인 것은 정확히 $v$가 모든 $\varphi(x)$와 직교할 때이고, [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (1)의 (ii)에 의해 그것은 정확히 $v \in M^\perp$일 때이다. $M$은 $V$의 닫힌 부분공간이므로 그 항목의 (2)에 의해 모든 $v \in V$는 $v = w + z$, $w = \operatorname{proj}_M v \in M$, $z \in M^\perp$으로 쓰이고
$$
Tv = Tw
$$
이다. 그러므로 $T(V) = T(M)$이다. $M \cap M^\perp$의 원소는 영벡터뿐이므로 $T$를 $M$으로 제한한 사상은 단사이다.

$H = T(V)$로 두고, $w, w' \in M$에 대하여 $\langle Tw, Tw' \rangle_H = \langle w, w' \rangle$으로 $H$ 위의 내적을 정한다. $M$은 [[hilbert-space|힐베르트 공간]]의 (2)에 의해 힐베르트 공간이고, $T : M \to H$는 노름을 지키는 전단사 선형사상이므로 그 항목의 (8)에 의해 $H$는 힐베르트 공간이다. $y \in X$이면 $\varphi(y) \in M$이고
$$
(T\varphi(y))(x) = \langle \varphi(y), \varphi(x) \rangle = k(x, y)
$$
이다. $f = Tw \in H$($w \in M$)이면
$$
\begin{aligned}
\langle f, T\varphi(y) \rangle_H &= \langle w, \varphi(y) \rangle \\
&= f(y)
\end{aligned}
$$
이다. 재생핵 힐베르트 공간의 (4)에 의해 $H$는 재생 커널이 $k$인 재생핵 힐베르트 공간이고, 무어–아론샤인 정리의 (1)에 의해 $H = H_k$이며 내적도 같다.

따라서 $f \in H_k$마다 $f = f_w$인 $w \in M$이 정확히 하나 있고 $\lVert f \rVert_{H_k} = \lVert w \rVert$이다. $f_v = f$인 $v \in V$는 $v - w \in M^\perp$을 만족하므로 피타고라스 정리에 의해 $\lVert v \rVert^2 = \lVert w \rVert^2 + \lVert v - w \rVert^2$이다. 그래서 $\lVert w \rVert \le \lVert v \rVert$이고, 등호는 $v = w$일 때만 성립한다.

**(3).** 무어–아론샤인 정리의 (2)에 의해 $k_{x_1}, \dots, k_{x_n}$의 생성 $S$는 $H_k$에서 조밀하다. $S$는 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 닫혀 있고, 따라서 $S = H_k$이다. $c \in \mathbb{R}^n$이고 $g = \sum_{j=1}^{n} c_j k_{x_j}$이면 모든 $i$에서
$$
g(x_i) = \sum_{j=1}^{n} k(x_i, x_j) c_j = (Gc)_i
$$
이고, $X$의 원소는 $x_1, \dots, x_n$뿐이므로 $g$는 이 값으로 정해진다. 곧 $(f(x_1), \dots, f(x_n)) = Gc$인 것은 정확히 $f = \sum_{j=1}^{n} c_j k_{x_j}$일 때이다. 첫 주장은 여기서 나오고, 노름의 식은 무어–아론샤인 정리의 (2)에서 $\lVert f \rVert_{H_k}^2 = \sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j) = \langle Gc, c \rangle$이다. $G$가 가역이면 $\operatorname{Ran} T_G = \mathbb{R}^n$이다.
:::

## 예시와 반례

:::example[평면의 이차형식]
$X = \mathbb{R}^2$이고 $k(x, y) = \langle x, y \rangle^2$이라 합시다. 펼치면 $x_1^2 y_1^2 + 2x_1 x_2 y_1 y_2 + x_2^2 y_2^2$이므로
$$
\varphi(x) = (x_1^2,\ \sqrt{2}\,x_1 x_2,\ x_2^2) \in \mathbb{R}^3
$$
이 특징사상입니다. $\varphi(1, 0) = (1, 0, 0)$, $\varphi(0, 1) = (0, 0, 1)$, $\varphi(1, 1) = (1, \sqrt{2}, 1)$이 $\mathbb{R}^3$을 생성하므로 $M = \mathbb{R}^3$입니다. (2)에 의해 $H_k$는 $f(x) = a x_1^2 + b x_1 x_2 + c x_2^2$ 꼴의 함수 전체이고, $f = f_v$인 $v$는 $(a, b/\sqrt{2}, c)$이므로
$$
\lVert f \rVert_{H_k}^2 = a^2 + \frac{b^2}{2} + c^2
$$
입니다.
:::

:::example[같은 커널의 다른 특징사상]
같은 $k$에 대하여 $\psi(x) = (x_1^2, x_1 x_2, x_1 x_2, x_2^2) \in \mathbb{R}^4$도 특징사상입니다. 이번에는 $f(x) = x_1 x_2$를 주는 벡터가 여럿입니다. $s$가 실수이면 $v = (0, s, 1 - s, 0)$이 모두 $f_v = f$를 만족합니다. 길이의 제곱 $s^2 + (1 - s)^2$은 $s = \frac{1}{2}$에서 가장 작은 값 $\frac{1}{2}$을 갖고, 이것이 앞의 예에서 얻은 $\lVert f \rVert_{H_k}^2$입니다.
:::

:::example[둘 가운데 작은 수의 커널]
$X = \mathbb{N}$이고 $k(m, n) = \min\{m, n\}$이라 합시다. $1, \dots, m$에서 $1$이고 나머지에서 $0$인 수열을 $\varphi(m) \in \ell^2(\mathbb{N})$이라 하면 $\langle \varphi(m), \varphi(n) \rangle = \min\{m, n\}$이므로 $\varphi$는 특징사상입니다. $f_v(m) = v(1) + \cdots + v(m)$이므로, $f(0) = 0$으로 약속하면 $v(m) = f(m) - f(m - 1)$입니다. 곧 $f$를 주는 $v$는 하나뿐이고, $H_k$는 제곱의 합
$$
\lVert f \rVert_{H_k}^2 = \sum_{m=1}^{\infty} \bigl(f(m) - f(m - 1)\bigr)^2
$$
이 유한한 수열 전체입니다. 이 노름은 수열이 얼마나 급하게 변하는지를 잽니다.
:::

:::counterexample[힐베르트 공간이 아닌 곳으로 가는 특징사상]
앞의 예에서 $\varphi(m)$은 모두 유한 개의 자리에서만 $0$이 아닌 수열이므로, $\varphi$를 그런 수열의 공간 $V = \mathrm{c}_{00}(\mathbb{N})$으로 가는 사상으로 볼 수 있습니다. $V$는 내적공간이지만 힐베르트 공간이 아닙니다. $v \in V$이면 $f_v$는 어느 번호부터 상수입니다. 그런데 $f(m) = 1 + \frac{1}{2} + \cdots + \frac{1}{m}$은 차의 제곱의 합이 유한하므로 $H_k$에 들지만 어느 번호부터 상수가 되지 않습니다. $\{f_v : v \in V\}$가 $H_k$보다 작습니다.
:::

## 확인 질문

:::check[$X = \{1, 2\}$이고 커널의 값이 모두 $1$이면 $H_k$는 무엇인가? (3)으로 답하라.]
상수함수 전체입니다. $Gc = (c_1 + c_2, c_1 + c_2)$이므로 $\operatorname{Ran} T_G$는 두 성분이 같은 벡터 전체입니다. 값이 $a$인 상수함수는 $c = (a, 0)$으로 쓰이고 $\langle Gc, c \rangle = a^2$이므로 노름은 $|a|$입니다. $c = (0, a)$로 써도 같은 값입니다.
:::

:::check[$\varphi : X \to V$가 $k$의 특징사상이고 $U : V \to V'$이 내적을 지키는 선형사상이면 $U \circ \varphi$도 $k$의 특징사상인가?]
그렇습니다. $\langle U\varphi(x), U\varphi(y) \rangle = \langle \varphi(x), \varphi(y) \rangle = k(x, y)$입니다. $U$가 전사가 아니면 $V'$에는 어떤 $U\varphi(x)$도 닿지 않는 방향이 생길 수 있지만, (2)에 의해 얻는 함수의 공간은 여전히 $H_k$입니다.
:::
