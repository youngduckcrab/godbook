---
title: 양의 준정부호 커널
title_en: Positive Semidefinite Kernel
aliases: [양의 준정부호 커널 함수, 커널 행렬, positive semidefinite kernel, positive definite kernel, kernel matrix]
kind: definition
field: functional-analysis
msc: ["46E22", "68T05"]
level: undergrad
summary: 집합의 두 점마다 실수를 주는 대칭인 함수 가운데, 어떤 유한 개의 점에서 만든 행렬도 양의 준정부호인 것을 정의한다. 내적공간으로 가는 사상이 이런 함수를 주고, 두 점에서의 값은 코시–슈바르츠 부등식으로 묶인다.
requires: [finite-sum-of-reals, finite-sums-in-a-ring, double-sum-interchange, self-adjoint-map, quadratic-form, positive-definite-matrix, inner-product-space, standard-inner-product]
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.2절 Kernels: definition and examples, Definition 16 (p.110), Non-example (p.111), General principles for checking kernels (p.112); 4.3절 Theorem 19 와 증명 (p.114)"
    checked: original
    note: "출처는 유한 개의 점에서 만든 행렬이 양의 준정부호인 함수를 positive semidefinite kernel, 줄여서 kernel 이라 한다. 대칭은 행렬의 양의 준정부호에 들어 있는 것으로 읽는다. (3)은 Theorem 19 이고, 한 함수의 값 둘을 곱한 것은 p.112 의 첫 원리이다. 출처는 특징사상이 힐베르트 공간으로 간다고 적는다. 여기서는 내적공간이면 된다. Non-example 은 거리가 1 이하이면 1, 아니면 0 인 함수이고, 커널이 아님을 보이는 것은 연습문제로 둔다. 많은 문헌은 같은 것을 positive definite kernel 이라 부르지만, 이 사이트는 행렬에서 정부호와 준정부호를 나누므로 준정부호라 한다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Reproducing/Basic.lean:196–201 (norm_kernel_le, norm_kernel_sq_le), 342–380 (posSemidef_tfae, posSemidef_iff_re_sum_kernel)"
    checked: original
    note: "앞의 것은 재생핵 힐베르트 공간의 커널에서 (2)의 부등식이고, 뒤의 것은 유한한 이중합으로 쓴 양의 준정부호의 판정이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "4.3 The Kernel Trick, Theorem 4 (Mercer's Conditions) (pp.36–37)"
    checked: original
    note: "유한 개의 벡터에서 만든 행렬이 언제나 양의 준정부호인 함수를 출처는 positive definite kernel function 이라 한다. p.36 은 커널을 특징사상의 내적으로 계산되는 함수로 소개하며 이것이 (3)의 한쪽이다. Theorem 4 는 대칭인 연속함수에서 급수 꼴, 적분 조건, 행렬 조건이 동치라고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
실수의 유한 합의 기호는 [[finite-sum-of-reals|실수의 유한 합]], 벡터의 유한 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $n \times n$ 행렬의 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다.

$X$가 집합이고 $k : X \times X \to \mathbb{R}$가 함수라 하자. $n$이 자연수이고 $x_1, \dots, x_n$이 $X$의 원소의 열이면, $(i, j)$ 성분이 $k(x_i, x_j)$인 $n \times n$ 행렬을 $k$의 점 $x_1, \dots, x_n$에서의 **커널 행렬**(kernel matrix)이라 한다. 같은 점이 되풀이되어도 된다.

**정의.** $k$가 $X$ 위의 **양의 준정부호 커널**(positive semidefinite kernel)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) (대칭) 모든 $x, y \in X$에서 $k(x, y) = k(y, x)$이다.
- (ii) 모든 자연수 $n$, $X$의 원소의 열 $x_1, \dots, x_n$, 실수의 열 $c_1, \dots, c_n$에서
  $$
  0 \le \sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j)
  $$
  이다.

다음이 성립한다.

1. (커널 행렬로 쓴 판정) $k$가 대칭이면 다음 셋은 서로 같은 말이다.
   - (a) $k$는 양의 준정부호 커널이다.
   - (b) $k$의 모든 커널 행렬은 양의 준정부호이다.
   - (c) 서로 다른 점으로 된 열에서 만든 $k$의 모든 커널 행렬은 양의 준정부호이다.
2. (두 점의 부등식) $k$가 양의 준정부호 커널이면 모든 $x, y \in X$에서
   $$
   \begin{aligned}
   &0 \le k(x, x), \\
   &k(x, y)^2 \le k(x, x)\, k(y, y)
   \end{aligned}
   $$
   이다. 특히 $k(x, x) = 0$이면 모든 $y \in X$에서 $k(x, y) = 0$이다.
3. (특징사상) $V$가 [[inner-product-space|내적공간]]이고 $\varphi : X \to V$가 함수이며 모든 $x, y \in X$에서 $k(x, y) = \langle \varphi(x), \varphi(y) \rangle$이면, $k$는 양의 준정부호 커널이다. 이때 $\varphi$를 $k$의 **특징사상**(feature map)이라 한다. 특히 $f : X \to \mathbb{R}$가 함수이면 $(x, y)$에서의 값이 $f(x) f(y)$인 함수는 $X$ 위의 양의 준정부호 커널이고, 내적공간 $V$의 내적은 $V$ 위의 양의 준정부호 커널이다.
4. (점 옮기기) $k$가 $X$ 위의 양의 준정부호 커널이고 $W$가 집합, $u : W \to X$가 함수이면, $(a, b)$에서의 값이 $k(u(a), u(b))$인 함수는 $W$ 위의 양의 준정부호 커널이다.
5. (유한집합) $n$이 자연수이고 $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이라 하자. $A$가 양의 준정부호인 것은 정확히 $(i, j)$에서의 값이 $a_{i,j}$인 함수가 $\{1, \dots, n\}$ 위의 양의 준정부호 커널일 때이다.
:::

:::english
The symbol for finite sums of reals is that of the entry on finite sums of real numbers, and the one for finite sums of vectors is that of the entry on finite sums in a ring. Positive semidefiniteness of an $n \times n$ matrix is as in the entry on positive definite matrices.

Let $X$ be a set and $k : X \times X \to \mathbb{R}$ a function. If $n$ is a natural number and $x_1, \dots, x_n$ is a list of elements of $X$, then the $n \times n$ matrix whose $(i, j)$ entry is $k(x_i, x_j)$ is called the **kernel matrix** of $k$ at the points $x_1, \dots, x_n$. Points may be repeated.

**Definition.** $k$ is a **positive semidefinite kernel** on $X$ if and only if the following two conditions hold.

- (i) (Symmetry) $k(x, y) = k(y, x)$ for all $x, y \in X$.
- (ii) For every natural number $n$, every list $x_1, \dots, x_n$ of elements of $X$ and every list $c_1, \dots, c_n$ of real numbers,
  $$
  0 \le \sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j).
  $$

The following hold.

1. (Criterion by kernel matrices) If $k$ is symmetric, the following three are equivalent.
   - (a) $k$ is a positive semidefinite kernel.
   - (b) Every kernel matrix of $k$ is positive semidefinite.
   - (c) Every kernel matrix of $k$ formed from a list of distinct points is positive semidefinite.
2. (Inequality for two points) If $k$ is a positive semidefinite kernel, then for all $x, y \in X$
   $$
   \begin{aligned}
   &0 \le k(x, x), \\
   &k(x, y)^2 \le k(x, x)\, k(y, y).
   \end{aligned}
   $$
   In particular, if $k(x, x) = 0$, then $k(x, y) = 0$ for all $y \in X$.
3. (Feature maps) If $V$ is an inner product space, $\varphi : X \to V$ is a function and $k(x, y) = \langle \varphi(x), \varphi(y) \rangle$ for all $x, y \in X$, then $k$ is a positive semidefinite kernel. In this case $\varphi$ is called a **feature map** of $k$. In particular, if $f : X \to \mathbb{R}$ is a function, then the function whose value at $(x, y)$ is $f(x) f(y)$ is a positive semidefinite kernel on $X$, and the inner product of an inner product space $V$ is a positive semidefinite kernel on $V$.
4. (Moving points) If $k$ is a positive semidefinite kernel on $X$, $W$ is a set and $u : W \to X$ is a function, then the function whose value at $(a, b)$ is $k(u(a), u(b))$ is a positive semidefinite kernel on $W$.
5. (Finite sets) Let $n$ be a natural number and $A$ an $n \times n$ symmetric matrix. $A$ is positive semidefinite if and only if the function whose value at $(i, j)$ is $a_{i,j}$ is a positive semidefinite kernel on $\{1, \dots, n\}$.
:::

## 직관

두 대상이 얼마나 닮았는지를 수 하나로 나타내는 함수를 생각합시다. 대상이 벡터라면 내적이 그런 수입니다. 대상이 문장이나 집합이면 내적이 바로 주어지지 않습니다. 양의 준정부호 커널은 대상이 무엇이든, 내적처럼 다룰 수 있는 닮음의 수를 뜻합니다.

조건 (ii)는 내적의 어떤 성질을 옮긴 것일까요? 내적공간의 벡터 $v_1, \dots, v_n$의 일차결합 $\sum_{i=1}^{n} c_i v_i$의 길이의 제곱은 $\sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j \langle v_i, v_j \rangle$이고 $0$ 이상입니다. 벡터 없이 수 $k(x_i, x_j)$만 가지고 이 부등식을 요구한 것이 (ii)입니다.

(3)은 점마다 벡터를 하나씩 대응시키면 커널이 생긴다는 쉬운 방향입니다. 거꾸로 모든 양의 준정부호 커널이 이렇게 나온다는 것은 이 정의만 보아서는 분명하지 않습니다.

(1)과 (5)에 의해 점이 유한 개이면 커널과 양의 준정부호 행렬은 같은 것입니다. 성분이 모두 양수라는 말과는 다릅니다.

## 증명

(1)–(5)를 증명합니다.

:::idea
모두 정의의 이중합을 읽는 일이다. 되풀이된 점은 계수를 모아 한 점으로 합칠 수 있고, 점이 둘인 경우는 $2 \times 2$ 행렬의 코시–슈바르츠 부등식이다.
:::

:::hint
커널 행렬 $G$와 $c = (c_1, \dots, c_n)$에 대하여 $\langle Gc, c \rangle$을 성분으로 써 보라.
:::

:::hint
(c)에서 (b)를 얻으려면, 열에 나타나는 서로 다른 점을 늘어놓고 각 점에 그 점의 자리에 있는 계수들의 합을 주라.
:::

:::proof
이 증명에서 이중합의 차례를 바꿀 때는 [[double-sum-interchange|이중 합의 순서 바꾸기]]를 쓴다.

**(1).** $x_1, \dots, x_n$이 $X$의 원소의 열이고 $G$가 그 커널 행렬이라 하자. $k$가 대칭이므로 $G$는 대칭행렬이다. $c = (c_1, \dots, c_n) \in \mathbb{R}^n$이면 [[quadratic-form|쌍선형 형식과 이차형식]]의 (1)에 의해
$$
q_G(c) = \sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j)
$$
이다. 양의 준정부호 행렬은 이 값이 모든 $c$에서 $0$ 이상인 대칭행렬이므로 (a)와 (b)는 같은 말이다. (b)이면 (c)인 것은 분명하다.

(c)를 가정하자. $x_1, \dots, x_n$이 $X$의 원소의 열, $c_1, \dots, c_n$이 실수의 열이라 하고, 이 열에 나타나는 서로 다른 점을 처음 나타나는 차례로 $z_1, \dots, z_m$이라 하자. $p \in \{1, \dots, m\}$마다 $x_i = z_p$인 $i$에서의 $c_i$를 모두 더한 수를 $d_p$라 하자. 각 $i$는 정확히 한 $p$에 들므로, 합을 $p$에 따라 모으면
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j) \\
&\quad = \sum_{p=1}^{m} \sum_{q=1}^{m} d_p d_q k(z_p, z_q)
\end{aligned}
$$
이다. 오른쪽은 $z_1, \dots, z_m$의 커널 행렬의 이차형식의 값이므로 (c)에 의해 $0$ 이상이다. 따라서 (a)이다.

**(2).** 점 $x$ 하나와 $c_1 = 1$을 (ii)에 넣으면 $0 \le k(x, x)$이다. 점 $x, y$의 커널 행렬 $G$는 (1)에 의해 양의 준정부호이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (i)을 표준기저의 $e_1$, $e_2$에 쓰면
$$
\langle Ge_1, e_2 \rangle^2 \le q_G(e_1)\, q_G(e_2)
$$
이다. $\langle Ge_1, e_2 \rangle = k(y, x) = k(x, y)$이고 $q_G(e_1) = k(x, x)$, $q_G(e_2) = k(y, y)$이다. $k(x, x) = 0$이면 $k(x, y)^2 \le 0$이므로 $k(x, y) = 0$이다.

**(3).** 내적이 대칭이므로 $k$는 대칭이다. $x_1, \dots, x_n \in X$이고 $c_1, \dots, c_n$이 실수이면 [[inner-product-space|내적과 내적공간]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j \langle \varphi(x_i), \varphi(x_j) \rangle \\
&\quad = \Bigl\langle \sum_{i=1}^{n} c_i \varphi(x_i),\ \sum_{j=1}^{n} c_j \varphi(x_j) \Bigr\rangle
\end{aligned}
$$
이고, 내적의 조건 (iii)에 의해 이 값은 $0$ 이상이다. $f(x) f(y)$는 $V = \mathbb{R}$에 곱을 내적으로 준 경우([[standard-inner-product|ℝⁿ 의 표준내적]]의 (6))이고, $V$의 내적은 $X = V$이고 $\varphi$가 항등함수인 경우이다.

**(4).** 새 함수는 대칭이다. $a_1, \dots, a_n \in W$와 실수 $c_1, \dots, c_n$에 대한 이중합은 점 $u(a_1), \dots, u(a_n)$에 대한 $k$의 이중합이므로 $0$ 이상이다.

**(5).** 점 $1, \dots, n$에서의 커널 행렬이 $A$이므로, 커널이면 $A$는 (1)에 의해 양의 준정부호이다. 거꾸로 $A$가 양의 준정부호라 하자. $\{1, \dots, n\}$의 서로 다른 원소의 열 $z_1, \dots, z_m$과 $d \in \mathbb{R}^m$이 주어지면, $z_p$번째 성분이 $d_p$이고 나머지 성분이 $0$인 $x \in \mathbb{R}^n$에 대하여
$$
\sum_{p=1}^{m} \sum_{q=1}^{m} d_p d_q a_{z_p, z_q} = q_A(x)
$$
이고 이것은 $0$ 이상이다. (1)의 (c)에 의해 커널이다.
:::

## 예시와 반례

:::example[두 유한집합의 교집합의 크기]
$S = \{1, \dots, N\}$이고 $X$가 $S$의 부분집합 전체의 집합이라 합시다. $k(A, B)$를 $A \cap B$의 원소의 개수로 둡니다. $A$에 $i \in A$이면 $i$번째 성분이 $1$, 아니면 $0$인 벡터 $\varphi(A) \in \mathbb{R}^N$을 대응시키면 $\langle \varphi(A), \varphi(B) \rangle$은 두 성분이 모두 $1$인 번호의 개수, 곧 $k(A, B)$입니다. (3)에 의해 $k$는 양의 준정부호 커널입니다. (2)는 $A \cap B$의 크기의 제곱이 $A$의 크기와 $B$의 크기의 곱을 넘지 않는다는 말이 됩니다.
:::

:::example[자연수의 둘 가운데 작은 수]
자연수 $m$, $n$에 대하여 $k(m, n) = \min\{m, n\}$이라 합시다. 점 $x_1, \dots, x_r$이 주어지면 그 가운데 가장 큰 수를 $N$이라 하고, 앞의 $m$개의 성분이 $1$이고 나머지가 $0$인 벡터 $\varphi(m) \in \mathbb{R}^N$($m \le N$)을 생각합니다. $\langle \varphi(m), \varphi(n) \rangle$은 두 벡터가 함께 $1$인 자리의 개수인 $\min\{m, n\}$입니다. $\{1, \dots, N\}$ 위에서 (3)을 쓰면 이 점들의 커널 행렬이 양의 준정부호입니다. 점은 아무렇게나 잡았으므로 (1)에 의해 $k$는 $\mathbb{N}$ 위의 양의 준정부호 커널입니다.
:::

:::counterexample[성분이 모두 양수인 행렬]
$X = \{1, 2\}$에서 $k(1, 1) = k(2, 2) = 1$, $k(1, 2) = k(2, 1) = 2$라 합시다. 값이 모두 양수이고 대칭이지만 $c_1 = 1$, $c_2 = -1$이면 이중합은 $1 - 2 - 2 + 1 = -2$입니다. 양의 준정부호 커널이 아닙니다. $k(1, 2)^2 = 4$가 $k(1, 1)k(2, 2) = 1$보다 크므로 (2)도 깨집니다.
:::

:::counterexample[실수 사이의 거리]
$X = \mathbb{R}$에서 $k(x, y) = |x - y|$는 대칭이고 값이 $0$ 이상입니다. 그러나 $k(0, 0) = 0$인데 $k(0, 1) = 1$이므로 (2)에 의해 양의 준정부호 커널이 아닙니다. 거리처럼 같은 점끼리의 값이 모두 $0$인 함수는, 값이 모두 $0$인 함수가 아니면 커널이 될 수 없습니다.
:::

## 확인 질문

:::check[원소가 셋인 집합에서 $k(x, x) = 1$이고, $x \ne y$이면 $k(x, y) = c$라 하자. $c$가 어떤 실수일 때 $k$는 양의 준정부호 커널인가?]
$-\frac{1}{2} \le c \le 1$일 때입니다. 세 점에 계수 $c_1, c_2, c_3$을 주고 $s = c_1 + c_2 + c_3$, $t = c_1^2 + c_2^2 + c_3^2$으로 두면 이중합은 $(1 - c)t + c s^2$입니다. 계수가 $1, -1, 0$이면 $2(1 - c)$이므로 $c \le 1$이 필요하고, $1, 1, 1$이면 $3 + 6c$이므로 $-\frac{1}{2} \le c$가 필요합니다. 거꾸로 $0 \le c \le 1$이면 두 항이 모두 $0$ 이상입니다. $-\frac{1}{2} \le c < 0$이면 코시–슈바르츠 부등식의 $s^2 \le 3t$에서 이중합이 $(1 - c)t + 3ct = (1 + 2c)t$ 이상이므로 $0$ 이상입니다. 서로 다른 점만 보면 되는 까닭은 (1)입니다. 점을 덜 쓰는 경우는 남은 계수를 $0$으로 둔 것입니다.
:::

:::check[$k$와 $-k$가 모두 양의 준정부호 커널이면 $k$는 어떤 함수인가?]
값이 모두 $0$인 함수입니다. (2)에 의해 모든 $x$에서 $0 \le k(x, x)$이고 $0 \le -k(x, x)$이므로 $k(x, x) = 0$입니다. 다시 (2)에 의해 모든 $y$에서 $k(x, y) = 0$입니다.
:::
