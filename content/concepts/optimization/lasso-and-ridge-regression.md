---
title: 리지와 라쏘
title_en: Ridge Regression and the Lasso
aliases: [리지 회귀, 능형 회귀, 라쏘, 라쏘 회귀, 반복 연한 문턱 알고리즘, ridge regression, Tikhonov regularization, lasso, ISTA, iterative soft-thresholding]
kind: theorem
field: optimization
msc: ["90C25", "62J07", "15A18"]
level: undergrad
summary: "최소제곱의 값에 벡터의 크기를 벌점으로 더한 두 문제를 푼다. 노름의 제곱을 더한 리지는 연립방정식 하나로 풀리고, 벌점을 줄이면 노름이 가장 작은 최소제곱 해로 간다. 절댓값의 합을 더한 라쏘는 해가 여럿일 수 있지만 맞춘 값은 같고, 성분이 정확히 0인 해가 나올 수 있으며, 연한 문턱을 되풀이하여 푼다."
requires: [matrix, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, transpose, minimizers-of-closed-convex-functions, proximal-operator, invertible-matrix, singular-value-decomposition, least-squares-solution, heine-borel-in-rn, linear-independence, accelerated-proximal-gradient-method, first-order-optimality-and-normal-cone, positive-definite-matrix, epigraph-and-closed-convex-function, subgradient-examples, functions-with-lipschitz-gradient, proximal-gradient-method, bound-for-matrix-times-vector, largest-singular-value]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "Example 1.3, pp.6–7; Example 8.3, pp.62–63; 8.1 의 ISTA, p.64"
    checked: original
    note: "라쏘의 문제와 (5)의 되풀이하는 식이 출처에 있다. 출처는 제곱의 합을 자료의 수로도 나누므로 γ 의 뜻이 그만큼 다르다."
  - ref: habring-convex-optimization
    loc: "Example 5.6 의 (iii), p.48"
    checked: original
    note: "(4)의 (ii)와 (5)에 쓰는 연한 문턱의 식이다."
  - ref: bubeck-convex-optimization
    loc: "1.1 의 (1.1)과 그 뒤 문단, p.233; 5.1 의 ISTA, pp.310–311"
    checked: original
    note: "절댓값의 합에 양수를 곱한 벌점에서 한 걸음이 연한 문턱이 된다는 것과 (5)의 첫 상계를 적는다. 리지와 라쏘의 문제는 p.233 에 있고, 제곱의 합에 1/2 을 곱하지 않는다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/LASSO.lean:300–313, 410–411"
    checked: original
    note: "(5)의 첫 상계와 같은 진술이다. 그 파일은 A 가 영행렬이 아니라고 가정하고 걸음을 AᵀA 의 작용소 노름의 역수로 둔다."
  - ref: khademi-azarshab-duality-zoo
    loc: "C Worked examples, Example C.1, pp.51–52"
    checked: original
    note: "벌점의 계수가 1 인 라쏘와 그 쌍대 문제를 적는다. 최소점에서 Ax − b 가 하나로 정해지고 상관의 크기가 1 보다 작은 성분은 0 이라는 것이 (2)의 (ii)의 앞부분과 (iii)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m$, $n$은 자연수이고 $A$는 $k$번째 열이 $\mathbf{a}_k$인 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이며 $\gamma$는 양수이다. $\mathbb{R}^n$과 $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $A^T$는 [[transpose|전치행렬]], $I_n$은 단위행렬이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. $x \in \mathbb{R}^n$에 대하여 $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$으로 쓴다. $S_\tau$는 [[proximal-operator|근접 사상]]의 (4)의 (ii)의 연한 문턱 함수이다.

**리지와 라쏘.** $\mathbb{R}^n$에서
$$
\begin{aligned}
\Psi(x) &= \tfrac{1}{2}\lVert Ax - b \rVert^2 + \tfrac{\gamma}{2}\lVert x \rVert^2, \\
\Phi(x) &= \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1
\end{aligned}
$$
을 최소화하는 문제를 차례로 **리지**(ridge regression), **라쏘**(lasso)라 한다.

다음이 성립한다.

1. (리지)
   - (i) $A^TA + \gamma I_n$은 [[invertible-matrix|가역]]이고, $\Psi$의 최소점은 $x_\gamma = (A^TA + \gamma I_n)^{-1}A^Tb$ 하나뿐이다.
   - (ii) $(W, \Sigma, V)$가 $A$의 [[singular-value-decomposition|특잇값 분해]]이고 그 $r$과 $\sigma$가 $r$과 $\sigma_1, \dots, \sigma_r$이며, $\mathbf{w}_k$와 $\mathbf{v}_k$가 $W$와 $V$의 $k$번째 열이면
     $$
     x_\gamma = \sum_{k=1}^{r} \frac{\sigma_k}{\sigma_k^2 + \gamma}\langle b, \mathbf{w}_k \rangle\mathbf{v}_k
     $$
     이다.
   - (iii) (ii)의 분해에서 $\hat{x} = \sum_{k=1}^{r} \sigma_k^{-1}\langle b, \mathbf{w}_k \rangle\mathbf{v}_k$라 하자. $\hat{x}$은 $Ax = b$의 [[least-squares-solution|최소제곱 해]]이고, 다른 모든 최소제곱 해보다 노름이 작다. $A$가 영행렬이 아니고 $s$가 $\sigma_1, \dots, \sigma_r$ 가운데 가장 작은 수이면
     $$
     \lVert x_\gamma - \hat{x} \rVert \le \frac{\gamma}{s^2}\lVert \hat{x} \rVert
     $$
     이다. $A$가 영행렬이면 $x_\gamma = \hat{x} = 0_{\mathbb{R}^n}$이다.
2. (라쏘의 최소점)
   - (i) $\Phi$는 최소점을 갖는다. 최소점 전체의 집합은 볼록이고 $\mathbb{R}^n$의 [[heine-borel-in-rn|콤팩트]] 부분집합이다.
   - (ii) $p$와 $p'$이 $\Phi$의 최소점이면 $Ap = Ap'$이고 $\lVert p \rVert_1 = \lVert p' \rVert_1$이다. $\mathbf{a}_1, \dots, \mathbf{a}_n$이 [[linear-independence|일차독립]]이면 최소점은 하나뿐이다.
   - (iii) $p$가 $\Phi$의 최소점이면 벡터 $c = A^T(b - Ap)$는 최소점 $p$를 어느 것으로 잡아도 같다. 모든 $j$에서 $|c_j| \le \gamma$이고, $|c_j| < \gamma$이면 $\Phi$의 모든 최소점의 $j$번째 성분은 $0$이다.
3. (모두 $0$인 해) $0_{\mathbb{R}^n}$이 $\Phi$의 최소점인 것은 정확히 모든 $j$에서 $|\langle \mathbf{a}_j, b \rangle| \le \gamma$일 때이고, 이때 다른 최소점은 없다. 한편 $x_\gamma = 0_{\mathbb{R}^n}$인 것은 정확히 $A^Tb = 0_{\mathbb{R}^n}$일 때이다.
4. (열이 정규직교일 때) $A^TA = I_n$이고 $c = A^Tb$라 하자.
   - (i) $x_\gamma = \tfrac{1}{1 + \gamma}c$이다.
   - (ii) $\Phi$의 최소점은 $j$번째 성분이 $S_\gamma(c_j)$인 벡터 하나뿐이다.
5. (되풀이하여 풀기) $M$이 양수이고 모든 $v \in \mathbb{R}^n$에서 $\lVert Av \rVert^2 \le M\lVert v \rVert^2$이라 하자. $T : \mathbb{R}^n \to \mathbb{R}^n$을, $T(x)$의 $j$번째 성분이 벡터 $x - \tfrac{1}{M}A^T(Ax - b)$의 $j$번째 성분에서의 $S_{\gamma/M}$의 값인 사상이라 하자. $x_0 \in \mathbb{R}^n$이고 $x_*$는 $\Phi$의 최소점이다.
   - (i) $0$ 이상인 모든 정수 $k$에서 $x_{k+1} = T(x_k)$이면 $x_1, x_2, \dots$은 $\Phi$의 어떤 최소점으로 수렴하고, 모든 자연수 $N$에서 $\Phi(x_N) - \Phi(x_*) \le \tfrac{M}{2N}\lVert x_0 - x_* \rVert^2$이다.
   - (ii) $L = M$인 [[accelerated-proximal-gradient-method|가속 근접경사법]]에서는 $x_{k+1} = T(y_k)$이고, 모든 자연수 $N$에서 $\Phi(x_N) - \Phi(x_*) \le \tfrac{2M}{(N + 1)^2}\lVert x_0 - x_* \rVert^2$이다.
:::

:::english
$m$ and $n$ are natural numbers, $A$ is an $m \times n$ matrix whose $k$-th column is $\mathbf{a}_k$, $b \in \mathbb{R}^m$, and $\gamma$ is a positive number. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $A^T$ is the transpose, $I_n$ is the identity matrix, and minimizers are as in the entry on minimizers of closed convex functions. For $x \in \mathbb{R}^n$ write $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$. $S_\tau$ is the soft thresholding function of (4)(ii) of the entry on the proximal operator.

**Ridge regression and the lasso.** The problems of minimizing, on $\mathbb{R}^n$,
$$
\begin{aligned}
\Psi(x) &= \tfrac{1}{2}\lVert Ax - b \rVert^2 + \tfrac{\gamma}{2}\lVert x \rVert^2, \\
\Phi(x) &= \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1
\end{aligned}
$$
are called **ridge regression** and the **lasso**, respectively.

The following hold.

1. (Ridge regression)
   - (i) $A^TA + \gamma I_n$ is invertible, and the only minimizer of $\Psi$ is $x_\gamma = (A^TA + \gamma I_n)^{-1}A^Tb$.
   - (ii) If $(W, \Sigma, V)$ is a singular value decomposition of $A$ with $r$ and $\sigma_1, \dots, \sigma_r$, and $\mathbf{w}_k$ and $\mathbf{v}_k$ are the $k$-th columns of $W$ and $V$, then
     $$
     x_\gamma = \sum_{k=1}^{r} \frac{\sigma_k}{\sigma_k^2 + \gamma}\langle b, \mathbf{w}_k \rangle\mathbf{v}_k.
     $$
   - (iii) In the decomposition of (ii) let $\hat{x} = \sum_{k=1}^{r} \sigma_k^{-1}\langle b, \mathbf{w}_k \rangle\mathbf{v}_k$. Then $\hat{x}$ is a least squares solution of $Ax = b$, and its norm is smaller than that of every other least squares solution. If $A$ is not the zero matrix and $s$ is the smallest of $\sigma_1, \dots, \sigma_r$, then
     $$
     \lVert x_\gamma - \hat{x} \rVert \le \frac{\gamma}{s^2}\lVert \hat{x} \rVert.
     $$
     If $A$ is the zero matrix, then $x_\gamma = \hat{x} = 0_{\mathbb{R}^n}$.
2. (Minimizers of the lasso)
   - (i) $\Phi$ has a minimizer. The set of all minimizers is convex and is a compact subset of $\mathbb{R}^n$.
   - (ii) If $p$ and $p'$ are minimizers of $\Phi$, then $Ap = Ap'$ and $\lVert p \rVert_1 = \lVert p' \rVert_1$. If $\mathbf{a}_1, \dots, \mathbf{a}_n$ are linearly independent, there is only one minimizer.
   - (iii) If $p$ is a minimizer of $\Phi$, the vector $c = A^T(b - Ap)$ is the same whichever minimizer $p$ is taken. We have $|c_j| \le \gamma$ for all $j$, and if $|c_j| < \gamma$, then the $j$-th coordinate of every minimizer of $\Phi$ is $0$.
3. (The zero solution) $0_{\mathbb{R}^n}$ is a minimizer of $\Phi$ exactly when $|\langle \mathbf{a}_j, b \rangle| \le \gamma$ for all $j$, and then there is no other minimizer. On the other hand, $x_\gamma = 0_{\mathbb{R}^n}$ exactly when $A^Tb = 0_{\mathbb{R}^n}$.
4. (Orthonormal columns) Let $A^TA = I_n$ and $c = A^Tb$.
   - (i) $x_\gamma = \tfrac{1}{1 + \gamma}c$.
   - (ii) The only minimizer of $\Phi$ is the vector whose $j$-th coordinate is $S_\gamma(c_j)$.
5. (Solving by iteration) Let $M$ be a positive number with $\lVert Av \rVert^2 \le M\lVert v \rVert^2$ for all $v \in \mathbb{R}^n$. Let $T : \mathbb{R}^n \to \mathbb{R}^n$ be the map for which the $j$-th coordinate of $T(x)$ is the value of $S_{\gamma/M}$ at the $j$-th coordinate of the vector $x - \tfrac{1}{M}A^T(Ax - b)$. Let $x_0 \in \mathbb{R}^n$ and let $x_*$ be a minimizer of $\Phi$.
   - (i) If $x_{k+1} = T(x_k)$ for all integers $k \ge 0$, then $x_1, x_2, \dots$ converges to some minimizer of $\Phi$, and $\Phi(x_N) - \Phi(x_*) \le \tfrac{M}{2N}\lVert x_0 - x_* \rVert^2$ for all natural numbers $N$.
   - (ii) In the accelerated proximal gradient method with $L = M$ we have $x_{k+1} = T(y_k)$, and $\Phi(x_N) - \Phi(x_*) \le \tfrac{2M}{(N + 1)^2}\lVert x_0 - x_* \rVert^2$ for all natural numbers $N$.
:::

## 직관

집값을 여러 특징의 일차식으로 맞춘다고 합시다. 특징이 자료보다 많거나 서로 비슷하면 최소제곱 해는 여럿이거나, 자료가 조금만 달라져도 크게 흔들립니다. 두 방법은 맞춘 정도에 계수의 크기를 벌점으로 더해 이것을 누릅니다. 다른 것은 크기를 재는 자입니다.

리지는 노름의 제곱으로 잽니다. 특잇값으로 적으면 하는 일이 보입니다. 최소제곱에서 $\tfrac{1}{\sigma_k}$를 곱하던 자리에 $\tfrac{\sigma_k}{\sigma_k^2 + \gamma}$를 곱합니다. $\sigma_k$가 $\sqrt{\gamma}$보다 훨씬 크면 거의 같고, 훨씬 작으면 크게 줄어듭니다. 자료가 잘 알려 주지 않는 방향을 덜 믿는 셈입니다.

라쏘는 절댓값의 합으로 잽니다. 제곱의 벌점은 $0$ 가까이에서 거의 공짜라서 작은 계수를 굳이 없애지 않습니다. 절댓값의 벌점은 $0$ 가까이에서도 한 단위에 $\gamma$씩 받습니다. 그 값을 치를 만큼 맞춤을 좋게 하지 못하는 특징은 계수가 정확히 $0$이 됩니다. (2)의 (iii)이 이 말입니다. $c_j$는 $j$번째 특징이 남은 오차를 줄이는 힘이고, 그것이 $\gamma$에 못 미치면 쓰이지 않습니다.

## 증명

:::idea
리지는 양의 정부호인 이차함수의 최소화이므로 그래디언트가 영벡터인 점을 구하면 된다. 라쏘의 해가 여럿일 때 맞춘 값이 같은 것은 두 해의 중점에서 제곱의 항이 더 작아지기 때문이다. 풀이는 근접경사법에 절댓값의 합의 근접 사상을 넣은 것이다.
:::

:::hint
(1)의 (ii)에서는 오른쪽 벡터에 $A^TA + \gamma I_n$을 곱해 봅시다. $A^TA\mathbf{v}_k = \sigma_k^2\mathbf{v}_k$입니다. (2)의 (ii)에서는 평행사변형 법칙을 $Ap - b$와 $Ap' - b$에 씁니다.
:::

:::proof
$f(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2$으로 쓴다. 펼치면 $f(x) = \tfrac{1}{2}\langle A^TAx, x \rangle - \langle A^Tb, x \rangle + \tfrac{1}{2}\lVert b \rVert^2$이고, [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (iv)에 의해 $\operatorname{grad} f(x) = A^T(Ax - b)$이다. $\langle A^TAv, v \rangle = \lVert Av \rVert^2 \ge 0$이므로 그 항목의 (2)의 (ii)에 의해 $f$는 볼록이다.

**(1)의 (i).** 모든 $v$에서 $\langle (A^TA + \gamma I_n)v, v \rangle = \lVert Av \rVert^2 + \gamma\lVert v \rVert^2$이고, $v \ne 0_{\mathbb{R}^n}$이면 양수이다. 따라서 $A^TA + \gamma I_n$은 [[positive-definite-matrix|양의 정부호]]이고 그 항목의 (6)의 (i)에 의해 가역이다. $\Psi$는 볼록이고 $\operatorname{grad} \Psi(x) = (A^TA + \gamma I_n)x - A^Tb$이므로, 일계 최적성 조건의 (4)의 (ii), (iii)에 의해 최소점은 정확히 이 벡터가 영벡터인 점이다.

**(1)의 (ii).** 오른쪽 벡터를 $x$라 하자. 특잇값 분해의 (4)의 (iii)에 의해 $1 \le k \le r$이면 $A^TA\mathbf{v}_k = \sigma_k^2\mathbf{v}_k$이므로 $(A^TA + \gamma I_n)x = \sum_{k=1}^{r} \sigma_k\langle b, \mathbf{w}_k \rangle\mathbf{v}_k$이다. $\mathbf{w}_1, \dots, \mathbf{w}_m$은 $\mathbb{R}^m$의 정규직교 기저이므로 $b = \sum_{j=1}^{m} \langle b, \mathbf{w}_j \rangle\mathbf{w}_j$이고, 그 (4)의 (ii)에 의해 $A^T\mathbf{w}_j$는 $j \le r$이면 $\sigma_j\mathbf{v}_j$, $j > r$이면 영벡터이다. 따라서 앞의 합은 $A^Tb$이고, (i)에 의해 $x = x_\gamma$이다.

**(1)의 (iii).** 같은 셈으로 $A^TA\hat{x} = A^Tb$이므로 [[least-squares-solution|최소제곱 해와 정규방정식]]의 (1)에 의해 $\hat{x}$은 최소제곱 해이다. 다른 최소제곱 해는 그 항목의 (3)에 의해 $\hat{x} + v$이고, 여기서 $v \ne 0_{\mathbb{R}^n}$이고 $Av = 0_{\mathbb{R}^m}$이다. $1 \le k \le r$이면 $\sigma_k\langle v, \mathbf{v}_k \rangle = \langle v, A^T\mathbf{w}_k \rangle = \langle Av, \mathbf{w}_k \rangle = 0$이므로 $\langle \hat{x}, v \rangle = 0$이고, $\lVert \hat{x} + v \rVert^2 = \lVert \hat{x} \rVert^2 + \lVert v \rVert^2 > \lVert \hat{x} \rVert^2$이다.

$A$가 영행렬이 아니면 $r \ge 1$이다. $\mathbf{v}_k$에서의 계수를 빼면
$$
\begin{aligned}
&\frac{1}{\sigma_k} - \frac{\sigma_k}{\sigma_k^2 + \gamma} \\
&\quad = \frac{\gamma}{\sigma_k^2 + \gamma} \cdot \frac{1}{\sigma_k}
\end{aligned}
$$
이고 $0 < \tfrac{\gamma}{\sigma_k^2 + \gamma} \le \tfrac{\gamma}{s^2}$이다. $\mathbf{v}_1, \dots, \mathbf{v}_r$은 정규직교이므로 노름의 제곱은 계수의 제곱의 합이고, 부등식이 나온다. $A$가 영행렬이면 $r = 0$이고 두 합이 모두 빈 합이다.

**(2)의 (i).** $\Phi$는 $\mathbb{R}^n$에서 연속인 볼록함수이므로 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이다. $\lVert x \rVert^2 = \sum_i x_i^2 \le \lVert x \rVert_1^2$이므로 $\lVert x \rVert \le \lVert x \rVert_1$이고, $\Phi(x) \le \Phi(0_{\mathbb{R}^n})$이면 $\gamma\lVert x \rVert \le \Phi(0_{\mathbb{R}^n})$이다. 곧 $\{x : \Phi(x) \le \Phi(0_{\mathbb{R}^n})\}$은 공집합이 아니고 유계이다. 닫힌 볼록함수의 최소점의 (1)에 의해 최소점이 있고, (3)에 의해 그 전체는 닫힌 볼록집합이다. 이 집합은 앞의 유계 집합에 포함되므로 하이네–보렐 정리의 (3)에 의해 콤팩트이다.

**(2)의 (ii).** $q = \tfrac{1}{2}(p + p')$이라 하자. [[norm-in-inner-product-space|내적공간의 노름]]의 (7)을 $Ap - b$와 $Ap' - b$에 쓰면
$$
\begin{aligned}
f(q) &= \tfrac{1}{2}f(p) + \tfrac{1}{2}f(p') \\
&\quad - \tfrac{1}{8}\lVert Ap - Ap' \rVert^2
\end{aligned}
$$
이다. $\lVert q \rVert_1 \le \tfrac{1}{2}\lVert p \rVert_1 + \tfrac{1}{2}\lVert p' \rVert_1$이고 $\Phi(p) = \Phi(p')$은 최솟값이므로 $\Phi(p) \le \Phi(q) \le \Phi(p) - \tfrac{1}{8}\lVert Ap - Ap' \rVert^2$이다. 따라서 $Ap = Ap'$이고 $f(p) = f(p')$이다. $\Phi(p) = \Phi(p')$에서 빼고 $\gamma$로 나누면 $\lVert p \rVert_1 = \lVert p' \rVert_1$이다. 열이 일차독립이면 $A(p - p') = 0_{\mathbb{R}^m}$에서 $p = p'$이다.

**(2)의 (iii).** (ii)에 의해 $Ap$가 같으므로 $c$도 같다. $c_j = \langle \mathbf{a}_j, b - Ap \rangle$이다. [[subgradient-examples|부분기울기의 예]]의 (6)에 의해 $p_j \ne 0$이면 $|c_j| = \gamma$이고 $p_j = 0$이면 $|c_j| \le \gamma$이다. 이것은 모든 최소점 $p$에서 성립하므로 결론이 나온다.

**(3).** 첫 부분은 부분기울기의 예의 (6)의 마지막 문장이다. $0_{\mathbb{R}^n}$이 최소점이면 (2)의 (ii)에 의해 모든 최소점 $p$에서 $\lVert p \rVert_1 = 0$이므로 $p = 0_{\mathbb{R}^n}$이다. 마지막 문장은 (1)의 (i)에서 나온다.

**(4).** (i)은 (1)의 (i)에 $A^TA = I_n$을 넣은 것이다. (ii)에서 $f(x) = \tfrac{1}{2}\lVert x \rVert^2 - \langle c, x \rangle + \tfrac{1}{2}\lVert b \rVert^2$은 $\tfrac{1}{2}\lVert x - c \rVert^2$과 $x$에 달려 있지 않은 수만큼 다르다. 그러므로 $g_1(x) = \lVert x \rVert_1$이라 하면 $\Phi$의 최소점은 $\operatorname{prox}_{\gamma g_1}(c)$ 하나뿐이고, 근접 사상의 (4)의 (iii)에 의해 적은 벡터이다.

**(5).** $|\langle A^TAv, v \rangle| = \lVert Av \rVert^2 \le M\lVert v \rVert^2$이므로 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)에 의해 $f$의 그래디언트는 $M$-립시츠이다. $g(x) = \gamma\lVert x \rVert_1$은 $\mathbb{R}^n$에서 닫힌 볼록함수이고, $\tfrac{1}{M}g$는 $\tfrac{\gamma}{M}\lVert x \rVert_1$이므로 근접 사상의 (4)의 (iii)에 의해 $T(x) = \operatorname{prox}_{\frac{1}{M}g}\bigl(x - \tfrac{1}{M}\operatorname{grad} f(x)\bigr)$이다. (i)은 [[proximal-gradient-method|근접경사법]]의 (4)와 (3)의 (ii)를 $L = M$, $h = \tfrac{1}{M}$에 쓴 것이고, (ii)는 가속 근접경사법의 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[두 벌점의 차이]
$A$의 열이 정규직교이고 $A^Tb = (3, -\tfrac{1}{2}, 1)$, $\gamma = 1$이라 합시다. 리지의 해는 $(\tfrac{3}{2}, -\tfrac{1}{4}, \tfrac{1}{2})$이고 라쏘의 해는 $(2, 0, 0)$입니다. 리지는 모든 성분을 같은 비율로 줄이고, 라쏘는 모두 $1$만큼 $0$ 쪽으로 옮기되 $0$을 지나치지 않습니다.
:::

:::example[라쏘의 해가 여럿인 경우]
$m = 1$, $n = 2$, $A = \begin{pmatrix} 1 & 1 \end{pmatrix}$, $b = 2$, $\gamma = 1$이라 합시다. $\Phi(x) = \tfrac{1}{2}(x_1 + x_2 - 2)^2 + |x_1| + |x_2|$입니다. $s = x_1 + x_2$이면 $|x_1| + |x_2| \ge s$이고 등호는 두 성분이 모두 $0$ 이상일 때만 성립하며, $\tfrac{1}{2}(s - 2)^2 + s = \tfrac{1}{2}(s - 1)^2 + \tfrac{3}{2}$입니다. 따라서 최소점은 $x_1, x_2 \ge 0$이고 $x_1 + x_2 = 1$인 점 전체입니다. 모든 최소점에서 $Ax = 1$이고 $\lVert x \rVert_1 = 1$이며 $c = (1, 1)$입니다. 같은 자료에서 리지의 해는 $(\tfrac{2}{3}, \tfrac{2}{3})$ 하나이고, 두 특징에 똑같이 나눕니다.
:::

:::example[M 을 잡는 법]
$A$의 성분의 제곱의 합을 $M$으로 두면 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]에 의해 (5)의 조건이 성립합니다($A$가 영행렬이면 아무 양수나 됩니다). 가장 작은 $M$은 [[largest-singular-value|가장 큰 특잇값]]의 제곱입니다. $M$이 작을수록 걸음이 길고 상계가 작습니다.
:::

:::counterexample[벌점이 없으면]
$\gamma = 0$으로 두면 두 함수는 모두 $\tfrac{1}{2}\lVert Ax - b \rVert^2$입니다. 앞의 $A = \begin{pmatrix} 1 & 1 \end{pmatrix}$, $b = 2$에서 최소점은 직선 $x_1 + x_2 = 2$ 전체이고 유계가 아닙니다. (1)의 (i)의 하나뿐이라는 결론도, (2)의 (i)의 콤팩트라는 결론도 성립하지 않습니다. 그 가운데 노름이 가장 작은 점은 $(1, 1)$이고, 리지의 해 $\tfrac{2}{2 + \gamma}(1, 1)$은 $\gamma$가 $0$으로 갈 때 이 점으로 갑니다.
:::

## 확인 질문

:::check[한 변수의 두 문제]
$m = n = 1$이고 $A = \begin{pmatrix} 2 \end{pmatrix}$, $b = 1$입니다. 리지와 라쏘의 해를 $\gamma$로 적으면 무엇입니까?

---

리지는 $(4 + \gamma)x = 2$이므로 $\tfrac{2}{4 + \gamma}$이고, 어떤 $\gamma$에서도 $0$이 아닙니다. 라쏘는 (3)에 의해 $\gamma \ge 2$이면 $0$입니다. $\gamma < 2$이면 $x > 0$에서 $4x - 2 + \gamma = 0$이므로 $\tfrac{2 - \gamma}{4}$입니다.
:::

:::check[|c_j| = γ 이면]
(2)의 (iii)에서 $|c_j| = \gamma$이면 $p_j \ne 0$이라고 할 수 있습니까?

---

할 수 없습니다. 해가 여럿인 예에서 $c = (1, 1)$이고 $\gamma = 1$이지만 $(1, 0)$은 최소점입니다. (3)에서 $|\langle \mathbf{a}_j, b \rangle| = \gamma$인 $j$가 있어도 최소점은 영벡터뿐입니다.
:::
