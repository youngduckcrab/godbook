---
title: 이산 라플라스 행렬과 반복법
title_en: The Discrete Laplacian and Iterative Methods
aliases: [이산 라플라스 행렬, 삼중대각행렬의 야코비와 가우스–자이델, 반복법의 예, discrete Laplacian, tridiagonal matrix, eigenvalues of the discrete Laplacian, Jacobi versus Gauss-Seidel for tridiagonal matrices]
kind: proposition
field: numerical-analysis
msc: ["65F10", "15A18"]
level: undergrad
summary: 대각성분이 2 이고 그 옆이 -1 인 행렬의 고윳값과 고유벡터를 사인과 코사인으로 구하고, 앞의 반복법들의 어림이 이 행렬에서 어떤 수가 되는지 셈한다. 삼중대각행렬에서 가우스–자이델 방법의 스펙트럼 반지름은 야코비 방법의 것의 제곱이다. 걸음마다 오차가 줄어드는 비로 보장되는 수를 리처드슨, 야코비, 가우스–자이델, 켤레기울기 방법에서 견준다.
requires: [order-properties-of-reals, absolute-value, square-root-exists, maximum-of-finite-set, matrix, matrix-vector-product, power-of-linear-map, eigenvalue-and-eigenvector, eigenvectors-of-distinct-eigenvalues, matrix-over-a-ring, matrix-product-over-a-ring, eigenvalue-over-a-field, complex-field, modulus-of-complex-number, nth-roots-of-complex-numbers, self-adjoint-map, positive-definite-matrix, condition-number, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, inverse-cosine, spectral-radius, splitting-iteration, jacobi-and-gauss-seidel-methods, successive-over-relaxation, conjugate-gradient-method, conjugate-gradient-error-bound, power-method]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Comparison between Jacobi and Gauss–Seidel for tridiagonal matrices, notes/mainmatter/linear_equations/linear_iterative.typ:422–527; Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:330–456"
    checked: original
    note: "(3)은 461–509 줄의 명제와 증명이다. 출처는 특성방정식의 행렬식을 견주고, 이 항목은 같은 대각행렬을 고유벡터에 곱한다. (1)의 고윳값은 518–527 줄에 더 일반적인 삼중대각행렬의 식으로 증명 없이 적혀 있다. 연습문제 330–358 줄은 K_n 에 1/h² 을 곱한 행렬의 방정식을 분리에서 얻는 반복법으로 풀게 하고, 360–456 줄은 그 행렬에서 야코비 방법의 고윳값이 cos(jπ/(n + 1)) 임을 써서 이완 방법의 가장 좋은 ω 를 구한다. 앞의 식은 (4)의 (i)의 야코비 부분이다."
  - ref: dionne-numerical-analysis
    loc: "Relaxation Methods, solve_equ_B.tex:1279–1289"
    checked: original
    note: "삼중대각이고 양의 정부호인 행렬에서 (3)의 등식과 이완 방법의 가장 좋은 ω 의 식을 증명 없이 진술한다. 이 항목은 가장 좋은 ω 를 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\theta = \pi/(n + 1)$이다. $0 < \theta \le \pi/2$이다. $(j, j)$ 성분이 $2$, $|j - k| = 1$인 $(j, k)$ 성분이 $-1$이고 나머지 성분이 $0$인 $n \times n$ 행렬을 **이산 라플라스 행렬**(discrete Laplacian matrix)이라 하고 이 항목에서 $K_n$으로 쓴다. $n = 1$이면 $K_1 = (2)$이다. $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]]이고, $G_{\mathrm{J}}$, $G_{\mathrm{GS}}$는 [[jacobi-and-gauss-seidel-methods|야코비 방법과 가우스–자이델 방법]]의 반복 행렬이다.

$n \times n$ 실행렬 $A$가 **삼중대각행렬**(tridiagonal matrix)이라는 것은 $|j - k| \ge 2$인 모든 $(j, k)$ 성분이 $0$이라는 뜻이다. $K_n$은 삼중대각행렬이다.

다음이 성립한다.

1. (고윳값) $j \in \{1, \dots, n\}$에 대하여 $l$번째 성분이 $\sin(jl\theta)$인 벡터 $w_j \in \mathbb{R}^n$은 고윳값
   $$
   \lambda_j = 2 - 2\cos(j\theta)
   $$
   에 속하는 $K_n$의 고유벡터이다. $0 < \lambda_1 < \lambda_2 < \cdots < \lambda_n < 4$이고, $K_n$의 고윳값은 이 $n$개뿐이다. 따라서 $K_n$은 대칭이고 양의 정부호이다.
2. (조건수) 유클리드 노름에 대한 조건수는
   $$
   \operatorname{cond}(K_n) = \frac{1 + \cos\theta}{1 - \cos\theta}
   $$
   이다.
3. (삼중대각행렬의 두 방법) $A$가 대각성분이 모두 $0$이 아닌 $n \times n$ 삼중대각행렬이면
   $$
   \operatorname{spr}(G_{\mathrm{GS}}) = \operatorname{spr}(G_{\mathrm{J}})^2
   $$
   이다. 따라서 이런 $A$에서 야코비 방법이 모든 $b$, $x_0$에서 해로 수렴하는 것은 정확히 가우스–자이델 방법이 그러할 때이다.
4. ($K_n$에서 줄어드는 비) $A = K_n$이라 하자.
   - (i) $\operatorname{spr}(G_{\mathrm{J}}) = \cos\theta$이고 $\operatorname{spr}(G_{\mathrm{GS}}) = (\cos\theta)^2$이다.
   - (ii) 리처드슨 방법의 가장 작은 스펙트럼 반지름([[splitting-iteration|행렬의 분리로 만드는 반복법]]의 (5)의 (iii))은 $\cos\theta$이고, 이것은 $\alpha = 1/2$일 때 얻는다. 이때의 리처드슨 방법은 야코비 방법과 같다.
   - (iii) $c = \operatorname{cond}(K_n)$이면 [[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]의 (2)에 나오는 비는
     $$
     \frac{\sqrt{c} - 1}{\sqrt{c} + 1} = \frac{\cos\theta}{1 + \sin\theta}
     $$
     이다.
:::

:::english
Let $n$ be a natural number and put $\theta = \pi/(n + 1)$. Then $0 < \theta \le \pi/2$. The $n \times n$ matrix whose $(j, j)$ entries are $2$, whose $(j, k)$ entries with $|j - k| = 1$ are $-1$, and whose other entries are $0$ is called the **discrete Laplacian matrix**; in this entry we write $K_n$ for it. For $n = 1$ we have $K_1 = (2)$. Here $\operatorname{spr}$ is the spectral radius, and $G_{\mathrm{J}}$ and $G_{\mathrm{GS}}$ are the iteration matrices of the Jacobi and Gauss–Seidel methods.

A real $n \times n$ matrix $A$ is a **tridiagonal matrix** if all its $(j, k)$ entries with $|j - k| \ge 2$ are $0$. The matrix $K_n$ is tridiagonal.

The following hold.

1. (Eigenvalues) For $j \in \{1, \dots, n\}$, the vector $w_j \in \mathbb{R}^n$ whose $l$th component is $\sin(jl\theta)$ is an eigenvector of $K_n$ belonging to the eigenvalue
   $$
   \lambda_j = 2 - 2\cos(j\theta).
   $$
   We have $0 < \lambda_1 < \lambda_2 < \cdots < \lambda_n < 4$, and $K_n$ has no eigenvalues other than these $n$. Hence $K_n$ is symmetric and positive definite.
2. (Condition number) The condition number with respect to the Euclidean norm is
   $$
   \operatorname{cond}(K_n) = \frac{1 + \cos\theta}{1 - \cos\theta}.
   $$
3. (The two methods for tridiagonal matrices) If $A$ is a tridiagonal $n \times n$ matrix whose diagonal entries are all nonzero, then
   $$
   \operatorname{spr}(G_{\mathrm{GS}}) = \operatorname{spr}(G_{\mathrm{J}})^2.
   $$
   Hence for such $A$ the Jacobi method converges to the solution for all $b$ and $x_0$ if and only if the Gauss–Seidel method does.
4. (Reduction factors for $K_n$) Let $A = K_n$.
   - (i) $\operatorname{spr}(G_{\mathrm{J}}) = \cos\theta$ and $\operatorname{spr}(G_{\mathrm{GS}}) = (\cos\theta)^2$.
   - (ii) The smallest spectral radius of Richardson's method (part (5)(iii) of the entry on splitting iterations) is $\cos\theta$, and it is attained at $\alpha = 1/2$. Richardson's method is then the same as the Jacobi method.
   - (iii) If $c = \operatorname{cond}(K_n)$, the ratio appearing in (2) of the entry on the error of the conjugate gradient method is
     $$
     \frac{\sqrt{c} - 1}{\sqrt{c} + 1} = \frac{\cos\theta}{1 + \sin\theta}.
     $$
:::

## 직관

$K_n$을 벡터에 곱하면 각 성분에서 이웃한 두 성분의 평균을 빼고 $2$를 곱한 것이 됩니다. 이 계산은 구간을 잘게 나누어 이계 도함수를 어림할 때 나옵니다. 사인 함수의 이웃한 두 값의 합은 덧셈정리에 의해 가운데 값의 상수배이므로, 사인 함수의 값을 늘어놓은 벡터가 고유벡터가 됩니다. $\theta$를 $\pi/(n + 1)$로 잡은 것은 양 끝 바로 바깥의 값이 $0$이 되게 하려는 것입니다.

$n$이 커지면 $\theta$가 작아지고 $\cos\theta$는 $1$에 가까워집니다. 야코비 방법의 비 $\cos\theta$와 $1$의 차는 $2(\sin(\theta/2))^2$이므로 $\theta^2$ 정도의 크기입니다. 켤레기울기 방법의 비에는 분모에 $\sin\theta$가 있어서 $1$과의 차가 $\theta$ 정도의 크기입니다.

## 증명

:::idea
(1)은 사인의 덧셈정리이다. (3)은 가우스–자이델 방법의 고유벡터의 $l$번째 성분을 $\mu^l$으로 나누면 야코비 방법의 고유벡터가 된다는 것이다. 여기서 $\mu^2$이 가우스–자이델 방법의 고윳값이다.
:::

:::hint
$\lambda \ne 0$이 $\iota(G_{\mathrm{GS}})$의 고윳값이면 $-Uv = \lambda(D + L)v$인 $v \ne 0$이 있습니다. 이 식을 성분으로 쓰고 $v_l = \mu^lw_l$, $\mu^2 = \lambda$를 넣어 보세요.
:::

:::proof
**(1).** $\varphi = j\theta$라 하면 $0 < \varphi < \pi$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)에 의해 모든 정수 $l$에서
$$
\begin{aligned}
&\sin((l - 1)\varphi) + \sin((l + 1)\varphi) \\
&\quad = 2\cos\varphi\,\sin(l\varphi)
\end{aligned}
$$
이다. $\sin 0 = 0$이고 $\sin((n + 1)\varphi) = \sin(j\pi) = 0$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)), $l = 1$과 $l = n$에서도 $K_nw_j$의 $l$번째 성분은
$$
\begin{aligned}
&2\sin(l\varphi) - \sin((l - 1)\varphi) \\
&\quad - \sin((l + 1)\varphi) \\
&\quad = (2 - 2\cos\varphi)\sin(l\varphi)
\end{aligned}
$$
이다. [[inverse-cosine|아크코사인]]의 (1)의 (ii)에 의해 $w_j$의 첫째 성분 $\sin\varphi$는 $0$이 아니므로 $w_j \ne 0$이다. 같은 항목의 (1)의 (i)에 의해 $\cos$는 $[0, \pi]$에서 순감소이고 $\cos 0 = 1$, $\cos\pi = -1$이므로 $0 < \lambda_1 < \cdots < \lambda_n < 4$이다. 서로 다른 고윳값은 많아야 $n$개이므로([[eigenvectors-of-distinct-eigenvalues|서로 다른 고윳값의 고유벡터]]의 (4)) 다른 고윳값은 없다. $K_n$은 대칭이고 고윳값이 모두 양수이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (3)에 의해 양의 정부호이다.

**(2).** $\cos(n\theta) = \cos(\pi - \theta) = -\cos\theta$이므로 $\lambda_n = 2 + 2\cos\theta$이고 $\lambda_1 = 2 - 2\cos\theta$이다. 대칭이고 양의 정부호이면 [[condition-number|조건수]]의 (2)에 의해 $\operatorname{cond}(K_n) = \lambda_n/\lambda_1$이다.

**(3).** $a_{l,0}$, $a_{l,n+1}$ 꼴의 항은 $0$으로 읽는다. 실수 성분은 복소수로 옮겨 쓴다. 먼저 $\mu \in \mathbb{C}$, $\mu \ne 0$이고 $v, w \in \mathbb{C}^n$이 모든 $l$에서 $v_l = \mu^lw_l$을 만족할 때, 다음 두 조건이 같음을 보인다.
- (가) $\iota(G_{\mathrm{GS}})v = \mu^2v$이다.
- (나) $\iota(G_{\mathrm{J}})w = \mu w$이다.

(가)는 $-\iota(U)v = \mu^2\iota(D + L)v$와 같고, $l$번째 성분으로 쓰면
$$
\begin{aligned}
&-a_{l,l+1}\mu^{l+1}w_{l+1} \\
&\quad = \mu^2(a_{l,l}\mu^lw_l + a_{l,l-1}\mu^{l-1}w_{l-1})
\end{aligned}
$$
이다. $\mu^{l+1} \ne 0$으로 나누면
$$
\begin{aligned}
&-a_{l,l+1}w_{l+1} \\
&\quad = \mu a_{l,l}w_l + a_{l,l-1}w_{l-1}
\end{aligned}
$$
이고, 이것은 $-\iota(L + U)w = \mu\iota(D)w$의 $l$번째 성분이다. 이 식이 모든 $l$에서 성립하는 것이 (나)이다.

$v \ne 0$인 것과 $w \ne 0$인 것은 같다. 따라서 $\mu \ne 0$일 때 $\mu$가 $\iota(G_{\mathrm{J}})$의 고윳값인 것은 정확히 $\mu^2$이 $\iota(G_{\mathrm{GS}})$의 고윳값일 때이다. $\operatorname{spr}(G_{\mathrm{J}}) > 0$이면 절댓값이 이 수인 고윳값 $\mu \ne 0$이 있고 $|\mu^2| \le \operatorname{spr}(G_{\mathrm{GS}})$이다. 거꾸로 $\operatorname{spr}(G_{\mathrm{GS}}) > 0$이면 절댓값이 이 수인 고윳값 $\lambda \ne 0$이 있고, [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $\mu^2 = \lambda$인 $\mu$가 있으므로 $|\lambda| = |\mu|^2 \le \operatorname{spr}(G_{\mathrm{J}})^2$이다. 한쪽이 $0$이면 다른 쪽도 $0$이어야 하므로 모든 경우에 등식이 성립한다. 뒤의 문장은 $\operatorname{spr}(G_{\mathrm{J}}) < 1$과 $\operatorname{spr}(G_{\mathrm{J}})^2 < 1$이 같다는 것과 행렬의 분리로 만드는 반복법의 (3)에서 나온다.

**(4).** $D = 2I_n$이므로 $G_{\mathrm{J}} = -\frac{1}{2}(K_n - 2I_n) = I_n - \frac{1}{2}K_n$이다. 이것은 $\alpha = 1/2$인 리처드슨 방법의 반복 행렬이고, $D^{-1}b = \frac{1}{2}b$이므로 두 방법은 같다. $1/2 = 2/(\lambda_1 + \lambda_n)$이므로 행렬의 분리로 만드는 반복법의 (5)의 (iii)에 의해 $\alpha = 1/2$에서 스펙트럼 반지름이 가장 작고 그 값은 $(\lambda_n - \lambda_1)/(\lambda_n + \lambda_1) = \cos\theta$이다. (i)의 둘째 등식은 (3)이다.

(iii) $C = \cos(\theta/2)$, $S = \sin(\theta/2)$라 하면 $0 < \theta/2 < \pi/2$이므로 둘 다 양수이다. 배각 공식에 의해 $1 + \cos\theta = 2C^2$, $1 - \cos\theta = 2S^2$이므로 $\sqrt{c} = C/S$이고
$$
\begin{aligned}
\frac{\sqrt{c} - 1}{\sqrt{c} + 1} &= \frac{C - S}{C + S} \\
&= \frac{C^2 - S^2}{(C + S)^2} \\
&= \frac{\cos\theta}{1 + \sin\theta}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$n = 3$일 때의 수]
$\theta = \pi/4$이고 $K_3$의 고윳값은 $2 - \sqrt{2}$, $2$, $2 + \sqrt{2}$입니다. $\operatorname{spr}(G_{\mathrm{J}}) = 1/\sqrt{2}$, $\operatorname{spr}(G_{\mathrm{GS}}) = 1/2$이고, $c = 3 + 2\sqrt{2} = (1 + \sqrt{2})^2$이므로 켤레기울기 방법의 비는 $\sqrt{2}/(2 + \sqrt{2}) = \sqrt{2} - 1$입니다.
:::

:::example[대칭인 오른쪽 변과 켤레기울기 방법]
$K_3x = (1, 0, 1)$의 해는 $(1, 1, 1)$입니다. $x_0 = 0$에서 [[conjugate-gradient-method|켤레기울기 방법]]을 쓰면 $r_0 = p_0 = (1, 0, 1)$이고
$$
\begin{aligned}
\alpha_0 &= \tfrac{2}{4} = \tfrac{1}{2}, & x_1 &= \bigl(\tfrac{1}{2}, 0, \tfrac{1}{2}\bigr), \\
r_1 &= (0, 1, 0), & \beta_0 &= \tfrac{1}{2}, \\
p_1 &= \bigl(\tfrac{1}{2}, 1, \tfrac{1}{2}\bigr), & \alpha_1 &= 1, \\
x_2 &= (1, 1, 1)
\end{aligned}
$$
이므로 세 걸음이 아니라 두 걸음에 끝납니다. $r_0$은 가운데에 대하여 대칭이어서 $w_1$과 $w_3$만의 일차결합이고, 고유벡터 두 개의 합이면 두 걸음에 끝나기 때문입니다.
:::

:::example[$n = 99$일 때 충분한 걸음 수]
$\theta = \pi/100$이고 $\cos\theta \approx 0.999507$, $\operatorname{cond}(K_{99}) \approx 4052$입니다. $G_{\mathrm{J}}$는 대칭이므로 야코비 방법의 오차의 유클리드 노름은 한 걸음에 $\cos\theta$배 이하가 되고, $(\cos\theta)^k \le 10^{-6}$은 $k = 27992$부터 성립합니다. 켤레기울기 방법의 어림 $2(\cos\theta/(1 + \sin\theta))^k \le 10^{-6}$은 $k = 462$부터 성립합니다. 그런데 반올림이 없는 셈에서는 켤레기울기 방법이 많아야 $99$걸음에 끝나므로, 이 크기와 이 정확도에서는 뒤의 사실이 더 좋은 보장을 줍니다.
:::

:::example[$K_2$에 쓰는 거듭제곱 방법]
$K_2 = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$의 고윳값은 $1$과 $3$이고, $3$에 속하는 고유벡터는 $w_2 = \bigl(\sqrt{3}/2, -\sqrt{3}/2\bigr)$입니다. $v = (2, 1)$에서 [[power-method|거듭제곱 방법]]을 쓰면 $K_2v = (3, 0)$, $K_2^2v = (6, -3)$, $K_2^3v = (15, -12)$이고 레일리 몫은 차례로 $6/5$, $2$, $14/5$, $122/41$입니다. 출발점이 $1$에 속하는 고유벡터 $(1, 1)$에 가까워서 처음에는 $1$에 가까운 값이 나오지만 $3$으로 갑니다.
:::

:::counterexample[삼중대각이 아닌 $3 \times 3$ 행렬]
$A = \begin{pmatrix} 1 & 1 & 1 \\ 2 & 1 & 2 \\ 2 & -2 & 1 \end{pmatrix}$는 야코비 방법과 가우스–자이델 방법의 (5)의 행렬이고, $\operatorname{spr}(G_{\mathrm{J}}) = 0$이지만 $\operatorname{spr}(G_{\mathrm{GS}}) = 2$입니다. $(1, 3)$ 성분과 $(3, 1)$ 성분이 $0$이 아니어서 (3)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (4)의 수들은 무엇인가?]
$\theta = \pi/2$이므로 $\cos\theta = 0$이고 세 비가 모두 $0$입니다. $K_1 = (2)$에서는 네 방법이 모두 첫걸음에 해를 줍니다.
:::

:::check[$K_n$에서 이완 방법은 어떤 $\omega$에서 해로 수렴하는가?]
$K_n$이 대칭이고 양의 정부호이므로 [[successive-over-relaxation|이완 방법과 양의 정부호 행렬]]의 (4)에 의해 정확히 $0 < \omega < 2$일 때 모든 $b$, $x_0$에서 해로 수렴합니다. $\omega = 1$이 가우스–자이델 방법입니다.
:::
