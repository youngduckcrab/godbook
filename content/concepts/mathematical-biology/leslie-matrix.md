---
title: 레슬리 행렬과 오일러–로트카 방정식
title_en: The Leslie Matrix and the Euler–Lotka Equation
aliases: [레슬리 행렬, 레슬리 모형, 오일러–로트카 방정식, 오일러-로트카 방정식, Leslie matrix, Leslie model, Euler-Lotka equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "15B48"]
level: undergrad
summary: 나이마다의 출생 수와 생존율로 만든 레슬리 행렬을 정의한다. 이 행렬은 기약 비음행렬이고, 고윳값은 오일러–로트카 방정식의 근과 같다. 그 방정식의 양수인 근은 하나뿐이며 그것이 스펙트럼 반지름이다. 스펙트럼 반지름이 1 보다 큰지는 나이마다의 출생 수와 살아남는 비율을 곱해 더한 수가 1 보다 큰지와 같다. 원시인지는 번식하는 나이들의 공약수로 가려진다.
requires: [matrix, irreducible-nonnegative-matrix, perron-frobenius-theorem, spectral-radius, matrix-over-a-ring, complex-field, power-of-a-complex-number, order-properties-of-reals, finite-sum-of-reals, complex-finite-sum, eigenvalue-over-a-field, mathematical-induction, linearity-and-order-of-finite-sums, roots-of-unity, powers-of-a-primitive-matrix, order-of-an-element, modulus-of-complex-number]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "5절의 레슬리 모형을 다룬 문단과 식 (14), p.10; 2절의 Theorem 2.1, Theorem 2.3, pp.3–4; Theorem 3.3, p.6; Theorem 4.4, p.8"
    checked: original
    note: "출처는 T 를 대각선 바로 아래만 양수인 행렬(t_1, …, t_{n−1}), F 를 첫째 행에만 0 이 아닌 성분(f_1, …, f_n)이 있는 행렬로 두고 P = T + F 를 레슬리 행렬이라 한다. f_i 와 t_i 가 이 항목의 b_i 와 s_i 이고, 식 (14)의 q(s) 가 φ 이다. 출처는 P 가 기약이 아닌 경우도 함께 말하고, 이 항목은 b_n > 0 으로 두어 기약인 경우만 다룬다. 0 이 아닌 고윳값이 q(λ) = 1 을 만족한다는 것은 다른 책을 인용해 적고, q(r) = 1 은 더 일반적인 Theorem 4.4 에서 얻는다. 이 항목은 고유벡터를 차례로 푸는 계산으로 (2)를 증명한다. (4)는 출처의 Theorem 3.3 을 레슬리 행렬에 쓴 것에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 순재생산수의 등호 조건을 진술에 올리고 원시성 판정을 위수로 증명했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬 $I_n$, $O$는 [[matrix|행렬]]의 것이고, 기약 비음행렬과 원시 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], 페론 근과 페론 벡터는 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 것이다. $\operatorname{spr}$은 [[spectral-radius|스펙트럼 반지름]]이고, $\iota(L)$은 실행렬을 복소수로 옮긴 행렬([[matrix-over-a-ring|환 위의 행렬]]의 (8))이다. 복소수 자리의 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 읽고, 음의 지수의 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다.

**레슬리 행렬.** $n$이 자연수이고 $b_1, \dots, b_n$, $s_1, \dots, s_{n-1}$이 실수로서 모든 $k$에서 $b_k \ge 0$, $s_k > 0$이고 $b_n > 0$이라 하자. 첫째 행이 $(b_1, \dots, b_n)$이고, $1 \le k \le n - 1$인 모든 $k$에서 $(k + 1, k)$ 성분이 $s_k$이며, 나머지 성분이 모두 $0$인 $n \times n$ 행렬
$$
L = \begin{pmatrix}
b_1 & b_2 & \cdots & b_{n-1} & b_n \\
s_1 & 0 & \cdots & 0 & 0 \\
0 & s_2 & \cdots & 0 & 0 \\
\vdots & & \ddots & & \vdots \\
0 & 0 & \cdots & s_{n-1} & 0
\end{pmatrix}
$$
을 **레슬리 행렬**(Leslie matrix)이라 한다. $n = 1$이면 $s_k$는 없고 $L = \begin{pmatrix} b_1 \end{pmatrix}$이다. $l_1 = 1$, $l_{k+1} = s_kl_k$($1 \le k \le n - 1$)로 둔다. 곧 $l_k = s_1 \cdots s_{k-1}$이고 모두 양수이다. $0$이 아닌 복소수 $\lambda$에 대하여
$$
\varphi(\lambda) = \sum_{k=1}^{n} b_k\,l_k\,\lambda^{-k}
$$
로 쓴다. 방정식 $\varphi(\lambda) = 1$을 $L$의 **오일러–로트카 방정식**(Euler–Lotka equation)이라 한다.

다음이 성립한다.

1. (기약) $L$은 기약 비음행렬이다. $r = \operatorname{spr}(L)$이라 하면 $r$은 $L$의 페론 근이고 $r > 0$이다.
2. (고윳값) $0$은 $\iota(L)$의 고윳값이 아니다. $0$이 아닌 복소수 $\lambda$가 $\iota(L)$의 고윳값인 것은 정확히 $\varphi(\lambda) = 1$일 때이다. 이때 $\lambda$에 속하는 고유벡터는 $k$번째 성분이 $l_k\lambda^{-(k-1)}$인 벡터의 $0$이 아닌 상수배이다.
3. (양수인 근) 양의 실수 $\lambda$에 대하여, $\varphi(\lambda) > 1$인 것은 정확히 $\lambda < r$일 때이고, $\varphi(\lambda) = 1$인 것은 정확히 $\lambda = r$일 때이며, $\varphi(\lambda) < 1$인 것은 정확히 $\lambda > r$일 때이다. 따라서 $r$은 오일러–로트카 방정식의 하나뿐인 양수인 근이고, $k$번째 성분이
   $$
   w_k = l_k\,r^{-(k-1)}
   $$
   인 $w \in \mathbb{R}^n$은 $L$의 페론 벡터이다.
4. ($1$과의 비교) $R_0 = \varphi(1) = \sum_{k=1}^{n} b_kl_k$라 하면 $R_0 > 0$이다. $r > 1$, $r = 1$, $r < 1$인 것은 각각 정확히 $R_0 > 1$, $R_0 = 1$, $R_0 < 1$일 때이다.
5. (원시인 것의 판정) $L$이 원시인 것은 정확히, $b_k > 0$인 모든 $k$를 나누는 자연수가 $1$뿐일 때이다.
:::

:::english
The matrices $I_n$ and $O$, irreducible and primitive nonnegative matrices, Perron roots and Perron vectors, and the spectral radius $\operatorname{spr}$ are as in the corresponding items; $\iota(L)$ is the real matrix $L$ regarded as a complex matrix. A real number in the place of a complex number is read as the corresponding complex number, and powers with negative exponents are those of complex numbers.

**Leslie matrix.** Let $n$ be a natural number and let $b_1, \dots, b_n$ and $s_1, \dots, s_{n-1}$ be real numbers with $b_k \ge 0$ and $s_k > 0$ for all $k$, and with $b_n > 0$. The $n \times n$ matrix
$$
L = \begin{pmatrix}
b_1 & b_2 & \cdots & b_{n-1} & b_n \\
s_1 & 0 & \cdots & 0 & 0 \\
0 & s_2 & \cdots & 0 & 0 \\
\vdots & & \ddots & & \vdots \\
0 & 0 & \cdots & s_{n-1} & 0
\end{pmatrix}
$$
whose first row is $(b_1, \dots, b_n)$, whose $(k+1, k)$ entry is $s_k$ for $1 \le k \le n-1$, and whose other entries are all $0$, is called a **Leslie matrix**. If $n = 1$ there are no $s_k$ and $L = \begin{pmatrix} b_1 \end{pmatrix}$. Put $l_1 = 1$ and $l_{k+1} = s_kl_k$ for $1 \le k \le n-1$; that is, $l_k = s_1 \cdots s_{k-1}$, and all of these are positive. For a nonzero complex number $\lambda$ write
$$
\varphi(\lambda) = \sum_{k=1}^{n} b_k\,l_k\,\lambda^{-k}.
$$
The equation $\varphi(\lambda) = 1$ is called the **Euler–Lotka equation** of $L$.

The following hold.

1. (Irreducibility) $L$ is an irreducible nonnegative matrix. If $r = \operatorname{spr}(L)$, then $r$ is the Perron root of $L$ and $r > 0$.
2. (Eigenvalues) The number $0$ is not an eigenvalue of $\iota(L)$. A nonzero complex number $\lambda$ is an eigenvalue of $\iota(L)$ if and only if $\varphi(\lambda) = 1$. In that case the eigenvectors belonging to $\lambda$ are the nonzero scalar multiples of the vector whose $k$th entry is $l_k\lambda^{-(k-1)}$.
3. (The positive root) For a positive real number $\lambda$, we have $\varphi(\lambda) > 1$ if and only if $\lambda < r$, $\varphi(\lambda) = 1$ if and only if $\lambda = r$, and $\varphi(\lambda) < 1$ if and only if $\lambda > r$. Hence $r$ is the only positive root of the Euler–Lotka equation, and the vector $w \in \mathbb{R}^n$ with $k$th entry
   $$
   w_k = l_k\,r^{-(k-1)}
   $$
   is a Perron vector of $L$.
4. (Comparison with $1$) Put $R_0 = \varphi(1) = \sum_{k=1}^{n} b_kl_k$. Then $R_0 > 0$, and $r > 1$, $r = 1$, $r < 1$ hold if and only if $R_0 > 1$, $R_0 = 1$, $R_0 < 1$, respectively.
5. (Criterion for primitivity) $L$ is primitive if and only if $1$ is the only natural number that divides every $k$ with $b_k > 0$.
:::

## 직관

개체를 나이 $1, 2, \dots, n$의 무리로 나누고 한 걸음마다 나이를 하나씩 먹인다고 합시다. $x_k$가 나이 $k$인 무리의 크기이면, 다음 걸음에 나이 $k + 1$인 무리는 $s_kx_k$이고 새로 들어오는 나이 $1$의 무리는 $b_1x_1 + \cdots + b_nx_n$입니다. 이 두 규칙을 한 번에 적은 것이 $Lx$입니다. 나이를 적지 않고 크기만 세면 다음 걸음의 수를 정할 수 없지만, 나이별로 적으면 행렬 하나로 정해집니다.

$l_k$는 나이 $1$에서 출발한 한 단위가 나이 $k$까지 남는 양이고, $b_kl_k$는 그 단위가 나이 $k$일 때 내놓는 새 단위입니다. 예금 통장에 견주어 봅시다. 지금 $1$을 맡기면 $k$걸음 뒤에 $b_kl_k$를 돌려받는 상품이 있을 때, 받을 돈을 배율 $\lambda$로 깎아 지금의 값으로 고치면 $b_kl_k\lambda^{-k}$입니다. 깎은 값의 합이 처음 맡긴 $1$과 꼭 같아지는 배율이 오일러–로트카 방정식의 근이고, 그 가운데 양수인 것이 성장률 $r$입니다. 깎지 않은 합 $R_0$가 $1$보다 크면 배율을 $1$보다 크게 잡아야 균형이 맞으므로 $r > 1$입니다. 이것이 (4)입니다.

$s_k$를 살아남는 비율로 읽으려면 $s_k \le 1$이어야 합니다. 그러나 (1)–(5)에는 $s_k > 0$만 쓰입니다.

$b_n > 0$이라는 가정은 나이를 마지막으로 번식하는 나이까지만 적는다는 뜻입니다. 그보다 많은 나이는 다음 세대에 아무것도 보태지 않으므로 행렬에서 떼어 내고, 필요하면 $x_{k+1}$의 다음 값이 $s_kx_k$라는 규칙으로 따로 계산하면 됩니다. 떼지 않고 그냥 두면 기약이 아니게 됩니다(아래 반례).

(5)는 세대가 섞이는지를 묻습니다. 나이 $3$과 $6$에서만 번식하면 태어난 시각을 $3$으로 나눈 나머지가 같은 무리끼리만 이어져 세 무리가 끝내 섞이지 않습니다. 번식하는 나이들의 공약수가 $1$뿐이면 이런 나눔이 없습니다.

## 증명

:::idea
(2)는 고윳값의 방정식을 둘째 줄부터 차례로 풀면 고유벡터가 첫째 성분만으로 정해지고, 첫째 줄이 오일러–로트카 방정식이 된다. (3)은 $r$이 그 방정식의 근이고 $\varphi$가 양수에서 순감소하기 때문이다. (5)는 원시인 것을 절댓값이 $r$인 고윳값이 $r$뿐인 것으로 바꾼 뒤, 합이 $1$인 양수들에 절댓값 $1$인 수를 곱해 더해도 $1$이면 곱한 수가 모두 $1$이라는 것을 쓴다.
:::

:::hint
$Lx = \lambda x$의 둘째 줄은 $s_1x_1 = \lambda x_2$입니다. $x_2$, $x_3$, …을 $x_1$로 나타내 보세요.
:::

:::hint
$\lambda$가 절댓값이 $r$인 고윳값일 때 $\omega = r/\lambda$로 두고 $\varphi(r) = 1$과 $\varphi(\lambda) = 1$의 실수부를 견주어 보세요.
:::

:::proof
실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고, $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]과 [[complex-finite-sum|복소수의 유한 합]]이다. "페론 (k)"는 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 번호이다. 음이 아닌 정수 지수의 거듭제곱과 그 역수의 계산은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)과 (5)에 의한다.

**(1)의 증명.** $L$의 성분은 모두 $0$ 이상이고, $1 \le k \le n - 1$인 모든 $k$에서 $(k + 1, k)$ 성분 $s_k$가 양수이며 $(1, n)$ 성분 $b_n$이 양수이다($n = 1$이면 하나뿐인 성분 $b_1$이 양수이다). [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (5)에 의해 $L$은 기약이다. 나머지는 페론 (1)이다.

**(2)의 증명.** $x \in \mathbb{C}^n$과 복소수 $\lambda$에 대하여 $\iota(L)x = \lambda x$는 다음 식들이 모두 성립한다는 말이다.
$$
\begin{aligned}
\sum_{k=1}^{n} b_kx_k &= \lambda x_1, \\
s_kx_k &= \lambda x_{k+1} \quad (1 \le k \le n - 1).
\end{aligned}
$$
$\lambda = 0$이라 하자. 둘째 줄의 식에서 $s_k \ne 0$이므로 $x_1 = \cdots = x_{n-1} = 0$이고, 첫째 줄은 $b_nx_n = 0$이 되어 $x_n = 0$이다. 곧 $x = 0$이므로 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $0$은 고윳값이 아니다.

$\lambda \ne 0$이라 하고 $w_k(\lambda) = l_k\lambda^{-(k-1)}$로 쓰자. $w_1(\lambda) = 1$이고 $w_{k+1}(\lambda) = s_kw_k(\lambda)\lambda^{-1}$이다. 둘째 줄의 식들은 $x_{k+1} = s_kx_k\lambda^{-1}$과 같으므로, $k$에 관한 [[mathematical-induction|수학적 귀납법]]에 의해 이 식들이 모두 성립하는 것은 정확히 모든 $k$에서 $x_k = x_1w_k(\lambda)$일 때이다. 이때
$$
\begin{aligned}
\sum_{k=1}^{n} b_kx_k &= x_1\lambda \sum_{k=1}^{n} b_kl_k\lambda^{-k} \\
&= x_1\lambda\,\varphi(\lambda)
\end{aligned}
$$
이므로 첫째 줄은 $x_1\lambda(\varphi(\lambda) - 1) = 0$과 같다. $x \ne 0$이면 $x_1 \ne 0$이므로, $x \ne 0$인 해가 있으면 $\varphi(\lambda) = 1$이다. 거꾸로 $\varphi(\lambda) = 1$이면 해는 정확히 $k$번째 성분이 $w_k(\lambda)$인 벡터의 상수배이고, 그 첫째 성분이 $1$이므로 영벡터가 아닌 해가 있다.

**(3)의 증명.** 페론 (1)에 의해 $Lv = rv$, $v > 0$인 $v$가 있으므로 $r$은 $\iota(L)$의 고윳값이고, $r > 0$과 (2)에 의해 $\varphi(r) = 1$이다. 양의 실수 $\lambda < \mu$와 $1 \le k \le n$인 정수 $k$에서 $0 < \mu^{-k} < \lambda^{-k}$이다. $b_kl_k \ge 0$이고 $b_nl_n > 0$이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (7)에 의해 $\varphi(\mu) < \varphi(\lambda)$이다. 따라서 $\lambda < r$이면 $\varphi(\lambda) > 1$이고 $\lambda > r$이면 $\varphi(\lambda) < 1$이다. 세 경우 $\lambda < r$, $\lambda = r$, $\lambda > r$ 가운데 꼭 하나가 성립하고 결론도 서로 겹치지 않으므로 세 판정이 모두 나온다. $w$는 (2)에 의해 $r$에 속하는 고유벡터이고 모든 성분이 양수이므로 페론 벡터이다.

**(4)의 증명.** $b_nl_n > 0$이고 나머지 항이 $0$ 이상이므로 $R_0 > 0$이다. (3)에 $\lambda = 1$을 넣으면 $R_0 = \varphi(1) > 1$인 것은 정확히 $1 < r$일 때이고, 등호와 반대쪽 부등호도 (3)의 나머지 두 판정이다.

**(5)의 증명.** $a_k = b_kl_kr^{-k}$으로 둔다. $a_k \ge 0$이고, $a_k > 0$인 것은 정확히 $b_k > 0$일 때이며, $\sum_{k=1}^{n} a_k = \varphi(r) = 1$이다. 절댓값이 $1$인 복소수 $\omega$에 대하여 $\lambda = r\omega^{-1}$이면 $|\lambda| = r$이고
$$
\varphi(r\omega^{-1}) = \sum_{k=1}^{n} a_k\,\omega^k
$$
이다. 이 식을 회전의 식이라 부른다.

$L$이 원시이고 자연수 $d$가 $b_k > 0$인 모든 $k$를 나눈다고 하자. $\omega = \exp(2\pi i/d)$로 둔다. [[roots-of-unity|1 의 n제곱근]]의 (1)과 (2)에 의해 $|\omega| = 1$이고, $d \mid k$이면 $\omega^k = 1$이다. 그러므로 회전의 식에서 $a_k > 0$인 항은 모두 $a_k$이고 $\varphi(r\omega^{-1}) = \sum_{k=1}^{n} a_k = 1$이다. (2)에 의해 $r\omega^{-1}$은 $\iota(L)$의 고윳값이고 절댓값이 $r$이다. [[powers-of-a-primitive-matrix|원시 비음행렬의 거듭제곱]]의 (1)의 (나)에 의해 $r\omega^{-1} = r$, 곧 $\omega = 1$이다. 1 의 n제곱근의 (2)에 의해 $\omega$의 위수가 $d$이므로 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $d = 1$이다.

거꾸로 $b_k > 0$인 모든 $k$를 나누는 자연수가 $1$뿐이라 하자. 원시 비음행렬의 거듭제곱의 (1)에 의해, $\iota(L)$의 고윳값 $\lambda$가 $|\lambda| = r$을 만족하면 $\lambda = r$임을 보이면 된다(스펙트럼 반지름의 정의에 의해 모든 고윳값의 절댓값은 $r$ 이하이다). $r > 0$이므로 $\lambda \ne 0$이다. $\omega = r\lambda^{-1}$로 두면 [[modulus-of-complex-number|복소수의 절댓값]]의 (4)에 의해 $|\omega| = 1$이고, (2)와 회전의 식에 의해 $\sum_{k=1}^{n} a_k\omega^k = 1$이다. 양변의 실수부를 $\sum_{k=1}^{n} a_k = 1$에서 빼면
$$
\sum_{k=1}^{n} a_k\bigl(1 - \operatorname{Re}(\omega^k)\bigr) = 0
$$
이다. $|\omega^k| = 1$이므로 복소수의 절댓값의 (6)에 의해 $\operatorname{Re}(\omega^k) \le 1$이고 모든 항이 $0$ 이상이다. 유한 합의 선형성과 부등식의 (6)에 의해 양수인 항은 없으므로, $b_k > 0$인 모든 $k$에서 $\operatorname{Re}(\omega^k) = 1$이다. 이때 복소수의 절댓값의 (1)에 의해 $1 = 1 + (\operatorname{Im}(\omega^k))^2$이므로 $\omega^k = 1$이다.

특히 $b_n > 0$이므로 $\omega^n = 1$이고, $0$이 아닌 복소수의 곱셈군에서 $\omega$의 위수 $d$는 유한하다. 원소의 위수의 (2)에 의해 $b_k > 0$인 모든 $k$를 $d$가 나눈다. 가정에 의해 $d = 1$이고 그 (1)에 의해 $\omega = 1$, 곧 $\lambda = r$이다.
:::

## 예시와 반례

:::example[나이가 하나뿐인 경우]
$n = 1$이면 $L = \begin{pmatrix} b_1 \end{pmatrix}$이고 오일러–로트카 방정식은 $b_1/\lambda = 1$입니다. 그래서 $r = b_1 = R_0$입니다. 나누어야 할 수가 $1$ 하나뿐이므로 (5)의 조건이 성립하고, $b_1 > 0$인 $1 \times 1$ 행렬은 실제로 원시입니다.
:::

:::example[세 나이의 오일러–로트카 방정식]
$b = (0, 2, 3)$, $s = (1/2, 1/3)$이라 합시다(계산을 보이려고 만든 수입니다). $l = (1, 1/2, 1/6)$이므로 $b_kl_k$는 차례로 $0$, $1$, $1/2$이고 $R_0 = 3/2$입니다. (4)에 의해 $r > 1$입니다. 근을 구하지 않아도 $r$을 가둘 수 있습니다.
$$
\varphi(\lambda) = \frac{1}{\lambda^2} + \frac{1}{2\lambda^3}
$$
에서 $\varphi(1.1) \approx 1.202 > 1$이고 $\varphi(1.2) \approx 0.984 < 1$이므로 (3)에 의해 $1.1 < r < 1.2$입니다. $b_2$와 $b_3$이 양수이고 $2$와 $3$을 모두 나누는 자연수는 $1$뿐이므로 $L$은 원시입니다.
:::

:::counterexample[마지막 나이에만 번식하는 레슬리 행렬]
$b = (0, 0, 6)$, $s = (1/2, 1/3)$이면 $l_3 = 1/6$이고 오일러–로트카 방정식은 $\lambda^{-3} = 1$입니다. 근은 1 의 세제곱근 세 개이고 모두 절댓값이 $1$입니다. $r = 1$이지만 절댓값이 $r$인 고윳값이 둘 더 있으므로 $L$은 원시가 아닙니다. $b_k > 0$인 $k$가 $3$뿐이어서 (5)의 조건이 $3$ 때문에 깨집니다. 실제로 계산하면 $L^3 = I_3$입니다.
:::

:::counterexample[번식이 끝난 나이를 넣은 행렬]
$b_n > 0$을 빼고 $b = (2, 0)$, $s_1 = 1/2$로 만든 행렬 $\begin{pmatrix} 2 & 0 \\ 1/2 & 0 \end{pmatrix}$을 봅시다. 둘째 열이 영벡터이므로 모든 $k \ge 1$에서 $k$제곱의 $(1, 2)$ 성분이 $0$이고, 이 행렬은 기약이 아닙니다. $0$도 고윳값입니다. 나이 $2$를 떼어 내면 $\begin{pmatrix} 2 \end{pmatrix}$만 남고, 성장률 $2$는 바뀌지 않습니다.
:::

## 확인 질문

:::check[$b_n > 0$이고 $b_{n-1} > 0$이며 $n \ge 2$이면 $L$은 원시인가?]
그렇습니다. 자연수 $d$가 $n$과 $n - 1$을 모두 나누면 그 차 $1$도 나누므로 $d = 1$입니다. (5)의 조건이 성립합니다.
:::

:::check[모든 $b_k$를 똑같이 $c$배($c > 0$)하면 $R_0$와 $r$은 어떻게 바뀌는가?]
$R_0$는 $c$배가 됩니다. $n = 1$이면 $r = b_1$이므로 $r$도 $c$배가 됩니다. $n \ge 2$이고 $c > 1$이면 $r$은 커지지만 $c$배보다는 작습니다. 바꾼 뒤의 오일러–로트카 방정식의 왼쪽에 $cr$을 넣으면 $k$번째 항이 $b_kl_kr^{-k} \cdot c^{1-k}$이 되고, $k = n$인 항이 줄어들어 합이 $1$보다 작아지므로 (3)에 의해 새 근은 $cr$보다 작습니다. 예를 들어 $b = (0, 1)$, $s_1 = 1$이면 $\lambda^{-2} = 1$이어서 $r = 1$인데, $b = (0, 4)$로 바꾸면 $4\lambda^{-2} = 1$이어서 $r = 2$입니다.
:::
