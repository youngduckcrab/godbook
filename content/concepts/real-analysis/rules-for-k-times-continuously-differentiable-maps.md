---
title: k번 연속미분가능한 사상의 규칙
title_en: Rules for k Times Continuously Differentiable Maps
aliases: [Cᵏ 사상의 규칙, 고계 연속미분가능의 보존, rules for C^k maps]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: 아핀 사상과 좌표 함수는 모든 k 에서 k번 연속미분가능하고, k번 연속미분가능한 함수의 합, 상수배, 곱, 0 이 되지 않는 함수의 역수와 몫, 이어 붙이기, 합성, 한 변수 함수와의 합성도 k번 연속미분가능하다. 성분이 k번 연속미분가능한 정사각행렬의 행렬식과, 행렬식이 0 이 되지 않을 때 역행렬의 성분도 그렇고, k + 1번 연속미분가능한 사상의 야코비 행렬식은 k번 연속미분가능하다.
requires: [function, function-composition, exponential-function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, interval, continuous-function, derivative, chain-rule, higher-derivative, real-function-space, finite-sum-of-vectors, standard-basis, linear-map, matrix, matrix-product, matrix-of-a-linear-map, invertible-matrix, power-of-a-real-number, minor-matrix, determinant, determinant-and-invertibility, adjugate-formula, open-set-in-metric-space, continuity-in-metric-spaces, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, invertible-linear-maps, total-derivative, differentiation-rules-in-rn, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, k-times-continuously-differentiable]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.3소절 Determinants, Proposition 8.2.8 (vi)과 그 증명 (pp.27–28); 8.6절 Higher order derivatives, Definition 8.6.1 (p.60)과 8.6.1소절 Exercises (pp.62–63)"
    checked: original
    note: "출처 Proposition 8.2.8 (vi)(p.27)은 A 를 det(A) 로 보내는 함수가 L(ℝⁿ) 위에서 연속이라는 것이고, 그 증명(p.28)은 det 가 행렬의 성분의 다항식이므로 성분의 함수로서 연속이고, 행렬 위의 함수가 연산자 노름에 대해 연속인 것은 정확히 성분의 함수로서 연속일 때라고(Proposition 8.2.7) 적는다. 이 항목의 (7)의 k = 0 경우는 같은 사실을, 성분이 연속함수인 행렬의 행렬식이 연속함수라는 꼴로 진술하고, 다항식 대신 첫째 열 전개와 크기에 대한 귀납으로 증명한 것이다. 출처 8.6절(pp.60–63)은 Definition 8.6.1 로 C^k 함수를 정의한 뒤 혼합 편도함수의 대칭(Proposition 8.6.2)을 증명하고, 그 절의 연습문제 8.6.1–8.6.7 은 차례로 이계 편도함수를 극한으로 주는 차분몫 꼴의 식, 대칭이 깨지는 예, 미분 순서의 순열, 극좌표, 이산 라플라시안의 극한, 이계 편도함수가 유계이면 연속미분가능, 이계 판정법을 묻는다. 이 항목의 합·곱·역수·합성·행렬식·역행렬의 규칙은 그 절에도 그 연습문제에도 진술되어 있지 않고, 증명은 모두 k 에 대한 귀납으로 이 항목이 쓴 것이다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Higher Derivatives of Composite Functions 소절, trench_real_analysis.tex:24462–24537; Example 5.4.7, tex:24806–24829"
    checked: original
    note: "출처(tex:24462–24537)는 합성함수의 이계 편도함수를 연쇄법칙을 되풀이해 계산하는 식 (5.4.16)–(5.4.18)을 보이고, 그 식이 성립하는 조건(안쪽 함수와 그 일계 편도함수가 미분가능하고 바깥 함수와 그 일계 편도함수가 미분가능)을 적은 뒤 'The same method applies to the calculation of higher derivatives' 라고만 적는다. 이 항목의 (5)는 같은 방법, 곧 합성의 편도함수를 연쇄법칙으로 쓴 식 ∂_j(g ∘ f)_i = Σ_l ((∂_l g_i) ∘ f)∂_j f_l 을 다시 미분하는 것을 k 에 대한 귀납으로 정리한 것이다. 예시 '좌표의 곱을 지수함수에 넣은 함수'는 출처 Example 5.4.7(tex:24806: exp(−Σ a_j x_j) 의 모든 차수의 편도함수를 구한다)과 같이 지수함수와 좌표의 식을 합성한 함수의 모든 차수의 편도함수를 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 합성 고계 도함수 문단 메모 대조). 자기 검토에서 경계 경우의 문장과 메모를 고쳤고, 단원 마무리에서 390px 에서 넘친 식 하나를 나눴다."
added: 2026-12-02
---

:::statement
$\ell$, $m$, $n$, $N$은 자연수이고 $k$는 $0$ 이상인 정수이다. $\mathbb{R}^n$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 성분 함수, 실숫값 함수의 합 $\varphi + \psi$와 곱 $\varphi\psi$, 실숫값 함수와 사상의 곱 $\varphi f$, 사상의 합 $f + \tilde{f}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이고, 이어 붙인 사상 $f \frown h$($x$에서의 값이 $f(x) \frown h(x)$)는 [[differentiation-rules-in-rn|전미분의 규칙]]의 것이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 전미분 $Df(x)$와 야코비 행렬 $[Df(x)]$는 [[total-derivative|전미분]]과 [[jacobian-matrix|야코비 행렬]]의 것이다. 행렬과 그 $(p, q)$ 성분, 행렬식 $\det$, 역행렬은 [[matrix|행렬]], [[determinant|행렬식]], [[invertible-matrix|가역행렬과 역행렬]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $\varphi, \psi : U \to \mathbb{R}$, $f, \tilde{f} : U \to \mathbb{R}^m$이다.

1. (상수, 아핀 사상, 좌표 함수) $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $b \in \mathbb{R}^m$이며 모든 $x \in U$에서 $f(x) = Tx + b$이면, $f$는 모든 $k$에서 $k$번 연속미분가능하다. 특히 상수 사상과 상수함수 $U \to \mathbb{R}$, 선형사상을 $U$로 제한한 사상은 모든 $k$에서 $k$번 연속미분가능하다. $i \in \{1, \dots, n\}$이면 $x$에서의 값이 $x_i$인 $i$번째 좌표 함수를 $U$로 제한한 실숫값 함수도 모든 $k$에서 $k$번 연속미분가능하다.
2. (합, 상수배, 곱) $\varphi$, $\psi$가 $k$번 연속미분가능하고 $\alpha$가 실수이면 $\varphi + \psi$, $\alpha\varphi$, $\varphi\psi$는 $k$번 연속미분가능하다. $f$, $\tilde{f}$, $\varphi$가 $k$번 연속미분가능하면 $f + \tilde{f}$, $\alpha f$, $\varphi f$는 $k$번 연속미분가능하다. 또 $r$이 $0$ 이상인 정수이고 $\varphi_1, \dots, \varphi_r : U \to \mathbb{R}$가 모두 $k$번 연속미분가능하면, $x$에서의 값이 실수의 열의 합 $\varphi_1(x) + \cdots + \varphi_r(x)$([[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것. $r = 0$이면 $0$)인 함수 $U \to \mathbb{R}$도 $k$번 연속미분가능하다.
3. (역수와 몫) $\varphi$가 $k$번 연속미분가능하고 모든 $x \in U$에서 $\varphi(x) \ne 0$이면, $x$에서의 값이 $\varphi(x)^{-1}$인 함수 $1/\varphi : U \to \mathbb{R}$는 $k$번 연속미분가능하다. 여기에 더해 $\psi$가 $k$번 연속미분가능하면 $x$에서의 값이 $\psi(x)\varphi(x)^{-1}$인 함수 $\psi/\varphi$도 $k$번 연속미분가능하다.
4. (이어 붙이기) $f : U \to \mathbb{R}^m$과 $h : U \to \mathbb{R}^\ell$에 대하여 $f \frown h : U \to \mathbb{R}^{m+\ell}$이 $k$번 연속미분가능한 것은 정확히 $f$와 $h$가 모두 $k$번 연속미분가능할 때이다.
5. (합성) $V$가 $\mathbb{R}^m$의 열린집합이고, $f : U \to \mathbb{R}^m$이 $k$번 연속미분가능하며 모든 $x \in U$에서 $f(x) \in V$이고, $g : V \to \mathbb{R}^\ell$이 $k$번 연속미분가능하다고 하자. 그러면 $x \in U$에서의 값이 $g(f(x))$인 사상 $g \circ f : U \to \mathbb{R}^\ell$은 $k$번 연속미분가능하다. $g$ 대신 $k$번 연속미분가능한 실숫값 함수 $\beta : V \to \mathbb{R}$이면 실숫값 함수 $\beta \circ f$가 $k$번 연속미분가능하다.
6. (한 변수 함수와의 합성) $I$가 구간이고, 실함수 $\theta : I \to \mathbb{R}$가 [[higher-derivative|고계 도함수]]의 뜻으로 $k$번 미분가능하며 $\theta^{(k)}$가 [[continuous-function|연속함수]]라 하자. $u : U \to \mathbb{R}$가 $k$번 연속미분가능하고 모든 $x \in U$에서 $u(x) \in I$이면, $x$에서의 값이 $\theta(u(x))$인 함수 $\theta \circ u : U \to \mathbb{R}$는 $k$번 연속미분가능하다. $k \ge 1$이면 모든 $x \in U$와 $j \in \{1, \dots, n\}$에서 $\partial_j(\theta \circ u)(x) = \theta'(u(x))\,\partial_j u(x)$이다.
7. (행렬식) $p, q \in \{1, \dots, N\}$마다 $k$번 연속미분가능한 함수 $u_{p,q} : U \to \mathbb{R}$가 있다고 하고, $x \in U$마다 $(p, q)$ 성분이 $u_{p,q}(x)$인 $N \times N$ 행렬을 $A(x)$라 하자. 그러면 $x$에서의 값이 $\det A(x)$인 함수 $U \to \mathbb{R}$는 $k$번 연속미분가능하다.
8. (역행렬의 성분) (7)의 설정에서 모든 $x \in U$에서 $\det A(x) \ne 0$이라 하자. 그러면 모든 $x$에서 $A(x)$는 가역이고, 모든 $p, q \in \{1, \dots, N\}$에서 $x$에서의 값이 $A(x)^{-1}$의 $(p, q)$ 성분인 함수 $U \to \mathbb{R}$는 $k$번 연속미분가능하다.
9. (야코비 행렬식과 역의 행렬) $f : U \to \mathbb{R}^n$이 $k + 1$번 연속미분가능하다고 하자. 그러면 $x$에서의 값이 $\det\,[Df(x)]$인 함수 $U \to \mathbb{R}$는 $k$번 연속미분가능하다. 여기에 더해 모든 $x \in U$에서 $Df(x)$가 [[invertible-linear-maps|가역]]이면, 모든 $x$에서 $[Df(x)^{-1}] = [Df(x)]^{-1}$이고, 모든 $p, q \in \{1, \dots, n\}$에서 $x$에서의 값이 $[Df(x)^{-1}]$의 $(p, q)$ 성분인 함수 $U \to \mathbb{R}$는 $k$번 연속미분가능하다. 특히 $f$가 연속미분가능하면 이 함수들은 연속이다.
:::

:::english
$\ell$, $m$, $n$, $N$ are natural numbers and $k$ is an integer with $k \ge 0$. $\mathbb{R}^n$ and the like carry the euclidean metric, and open sets are as in the entry on open sets in metric spaces. Being $k$ times continuously differentiable is as in the entry on $k$ times continuously differentiable functions. Component functions, the sum $\varphi + \psi$ and product $\varphi\psi$ of real-valued functions, the product $\varphi f$ of a real-valued function and a map, and the sum $f + \tilde{f}$ of maps are as in the entry on continuity of maps into $\mathbb{R}^m$, and the concatenated map $f \frown h$ (with value $f(x) \frown h(x)$ at $x$) is as in the entry on rules for total derivatives. Partial derivatives $\partial_j$ are as in the entry on partial and directional derivatives, and the total derivative $Df(x)$ and the Jacobian matrix $[Df(x)]$ are as in the entries on total derivatives and Jacobian matrices. Matrices and their $(p, q)$ entries, the determinant $\det$, and inverse matrices are as in the entries on matrices, determinants, and invertible matrices. Below, $U$ is an open subset of $\mathbb{R}^n$, $\varphi, \psi : U \to \mathbb{R}$, and $f, \tilde{f} : U \to \mathbb{R}^m$.

1. (Constants, affine maps, coordinate functions) If $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $b \in \mathbb{R}^m$ and $f(x) = Tx + b$ for all $x \in U$, then $f$ is $k$ times continuously differentiable for every $k$. In particular, constant maps, constant functions $U \to \mathbb{R}$, and restrictions of linear maps to $U$ are $k$ times continuously differentiable for every $k$. For $i \in \{1, \dots, n\}$, the restriction to $U$ of the $i$th coordinate function, with value $x_i$ at $x$, is $k$ times continuously differentiable for every $k$.
2. (Sums, scalar multiples, products) If $\varphi$ and $\psi$ are $k$ times continuously differentiable and $\alpha$ is real, then $\varphi + \psi$, $\alpha\varphi$, and $\varphi\psi$ are $k$ times continuously differentiable. If $f$, $\tilde{f}$, $\varphi$ are $k$ times continuously differentiable, then $f + \tilde{f}$, $\alpha f$, and $\varphi f$ are $k$ times continuously differentiable. Moreover, if $r$ is an integer with $r \ge 0$ and $\varphi_1, \dots, \varphi_r : U \to \mathbb{R}$ are all $k$ times continuously differentiable, then the function $U \to \mathbb{R}$ whose value at $x$ is the sum of the sequence of reals $\varphi_1(x) + \cdots + \varphi_r(x)$ (the finite sum of vectors applied in $\mathbb{R}$; it is $0$ if $r = 0$) is $k$ times continuously differentiable.
3. (Reciprocals and quotients) If $\varphi$ is $k$ times continuously differentiable and $\varphi(x) \ne 0$ for all $x \in U$, then the function $1/\varphi : U \to \mathbb{R}$ with value $\varphi(x)^{-1}$ at $x$ is $k$ times continuously differentiable. If moreover $\psi$ is $k$ times continuously differentiable, then the function $\psi/\varphi$ with value $\psi(x)\varphi(x)^{-1}$ at $x$ is $k$ times continuously differentiable.
4. (Concatenation) For $f : U \to \mathbb{R}^m$ and $h : U \to \mathbb{R}^\ell$, the map $f \frown h : U \to \mathbb{R}^{m+\ell}$ is $k$ times continuously differentiable exactly when both $f$ and $h$ are.
5. (Composition) Let $V$ be an open subset of $\mathbb{R}^m$, let $f : U \to \mathbb{R}^m$ be $k$ times continuously differentiable with $f(x) \in V$ for all $x \in U$, and let $g : V \to \mathbb{R}^\ell$ be $k$ times continuously differentiable. Then the map $g \circ f : U \to \mathbb{R}^\ell$ with value $g(f(x))$ at $x \in U$ is $k$ times continuously differentiable. If instead of $g$ we have a $k$ times continuously differentiable real-valued function $\beta : V \to \mathbb{R}$, then the real-valued function $\beta \circ f$ is $k$ times continuously differentiable.
6. (Composition with a function of one variable) Let $I$ be an interval, and let the real function $\theta : I \to \mathbb{R}$ be $k$ times differentiable in the sense of the entry on higher derivatives with $\theta^{(k)}$ a continuous function. If $u : U \to \mathbb{R}$ is $k$ times continuously differentiable and $u(x) \in I$ for all $x \in U$, then the function $\theta \circ u : U \to \mathbb{R}$ with value $\theta(u(x))$ at $x$ is $k$ times continuously differentiable. If $k \ge 1$, then $\partial_j(\theta \circ u)(x) = \theta'(u(x))\,\partial_j u(x)$ for all $x \in U$ and $j \in \{1, \dots, n\}$.
7. (Determinants) Suppose that for each $p, q \in \{1, \dots, N\}$ there is a $k$ times continuously differentiable function $u_{p,q} : U \to \mathbb{R}$, and for each $x \in U$ let $A(x)$ be the $N \times N$ matrix with $(p, q)$ entry $u_{p,q}(x)$. Then the function $U \to \mathbb{R}$ with value $\det A(x)$ at $x$ is $k$ times continuously differentiable.
8. (Entries of the inverse matrix) In the setting of (7), suppose $\det A(x) \ne 0$ for all $x \in U$. Then $A(x)$ is invertible for all $x$, and for all $p, q \in \{1, \dots, N\}$ the function $U \to \mathbb{R}$ whose value at $x$ is the $(p, q)$ entry of $A(x)^{-1}$ is $k$ times continuously differentiable.
9. (Jacobian determinant and the matrix of the inverse) Let $f : U \to \mathbb{R}^n$ be $k + 1$ times continuously differentiable. Then the function $U \to \mathbb{R}$ with value $\det\,[Df(x)]$ at $x$ is $k$ times continuously differentiable. If moreover $Df(x)$ is invertible for all $x \in U$, then $[Df(x)^{-1}] = [Df(x)]^{-1}$ for all $x$, and for all $p, q \in \{1, \dots, n\}$ the function $U \to \mathbb{R}$ whose value at $x$ is the $(p, q)$ entry of $[Df(x)^{-1}]$ is $k$ times continuously differentiable. In particular, if $f$ is continuously differentiable, these functions are continuous.
:::

## 직관

[[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]은 한 번 연속미분가능한 함수를 더하고 곱하고 합성해도 연속미분가능하다는 것이었습니다. 이 항목은 같은 것을 "몇 번"이든 말합니다. 실마리는 정의의 모양입니다. $k + 1$번 연속미분가능하다는 것은 연속미분가능하고 편도함수가 $k$번 연속미분가능하다는 것이므로, 합이나 곱의 편도함수가 무엇인지 식으로 적을 수 있으면 그 식의 재료가 모두 $k$번 연속미분가능한지만 보면 됩니다. 곱의 규칙 $\partial_j(\varphi\psi) = (\partial_j\varphi)\psi + \varphi(\partial_j\psi)$에서 $\varphi$, $\psi$가 $k + 1$번이면 오른쪽의 재료는 모두 $k$번 연속미분가능한 함수이므로, "$k$번에서는 규칙이 이미 성립한다"는 귀납 가정이 그대로 들어맞습니다.

계단을 오르는 비유로 말하면, 한 칸을 오를 때마다 "편도함수를 한 번 더 한다"이고, 각 칸에서 주로 확인하는 것은 "그 칸의 재료가 바로 아래 칸에 있다"입니다. 합성은 연쇄법칙이, 역수는 $\partial_j(1/\varphi) = -(\partial_j\varphi)(1/\varphi)^2$이 그 "재료의 식"을 줍니다. 행렬식은 차수가 아니라 행렬의 크기에 대한 귀납으로, 첫째 열 전개가 큰 행렬의 행렬식을 작은 행렬의 행렬식과 성분의 곱의 합으로 적어 줍니다.

(8)과 (9)는 역함수의 야코비 행렬을 다룰 때 쓰는 꼴입니다. 역함수의 야코비 행렬은 원래 사상의 야코비 행렬의 역행렬이고, 역행렬의 성분은 (행렬의 크기가 $2$ 이상이면) 소행렬의 행렬식에 부호를 붙여 행렬식으로 나눈 것이므로, 그 성분이 몇 번 연속미분가능한지는 (3)과 (7)로 따질 수 있습니다.

## 증명

:::idea
(1)–(3), (5), (6)은 $k$에 대한 귀납으로, (7)은 행렬의 크기에 대한 귀납으로 증명한다. $k$에 대한 귀납의 각 단계에서 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의나 (2)의 (i)을 써서 "$k + 1$번"을 "연속미분가능하고 편도함수가 $k$번"으로 바꾸고, 편도함수를 이미 $k$번이라고 아는 함수들의 합과 곱으로 적는다.
:::

:::hint
곱 $\varphi\psi$의 편도함수는 $\partial_j\varphi\cdot\psi + \varphi\cdot\partial_j\psi$이다. $k + 1$번 연속미분가능한 $\psi$는 $k$번 연속미분가능하다는 것과, 합의 규칙을 먼저 모든 $k$에서 증명해 두는 것을 쓴다.
:::

:::hint
합성 $g \circ f$의 편도함수는 야코비 행렬의 곱 $[Dg(f(x))][Df(x)]$의 성분에서 읽는다. 그 성분의 재료 $(\partial_l g_i) \circ f$는 다시 합성이므로, 귀납 가정을 모든 차원과 모든 열린집합에 대한 명제로 세운다.
:::

:::proof
"$k$번 (n)"은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 번호, "연속미분 (n)"은 [[continuously-differentiable-map|연속미분가능한 사상]]의 번호, "규칙 (n)"은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "성분 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "야코비 (n)"은 [[jacobian-matrix|야코비 행렬]]의 번호, "고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호이다. 사상이 $k$번 연속미분가능한 것은 정의에 의해 정확히 모든 성분 함수가 그럴 때이므로, 사상에 대한 문장은 성분 함수에 대한 문장으로 바꿔 증명한다. [[real-function-space|실숫값 함수의 공간]]의 연산에 의해 $\mathbb{R}^m$의 두 원소의 합과 실수배의 $i$번째 성분은 각 원소의 $i$번째 성분의 합과 실수배이다.

**(1).** 먼저 상수함수 $c : U \to \mathbb{R}$가 모든 $k$에서 $k$번 연속미분가능함을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 성분 연속 (2)에 의해 $c$는 연속이므로 $0$번이다. 편도함수 (6)의 (i)에 의해 $U$의 모든 점에서 $\partial_j c$가 있고 그 값이 $0$이므로 함수 $\partial_j c$는 상수함수이고, 귀납 가정에 의해 $k$번 연속미분가능하다. 정의에 의해 $c$는 $k + 1$번 연속미분가능하다. 상수 사상은 성분 함수가 모두 상수함수이므로 같다.

이제 $f(x) = Tx + b$라 하자. 규칙 (1)에 의해 $f$는 연속미분가능하고 모든 $x$에서 $Df(x) = T$이며, 야코비 (1)에 의해 모든 $x$에서 $\partial_j f(x) = Te_j$이다. 곧 함수 $\partial_j f : U \to \mathbb{R}^m$은 상수 사상이고 앞 문단에 의해 모든 $k$에서 $k$번 연속미분가능하다. $k$번 (2)의 (i)에 의해 $f$는 모든 $k$에서 $k + 1$번 연속미분가능하고, 연속미분 (3)과 $k$번 (1)의 (i)에 의해 $0$번이기도 하다. 상수 사상은 $T = o$, 선형사상의 제한은 $b = 0_{\mathbb{R}^m}$인 경우이다. 좌표 함수: 편도함수 (6)의 (ii)에 의해 $i$번째 좌표 함수를 $U$로 제한한 함수 $c_i$는 모든 점에서 모든 $\partial_j c_i$가 있고 그 값은 $j = i$이면 늘 $1$, 아니면 늘 $0$이다. 곧 $\partial_j c_i$는 상수함수이고 앞에서 본 대로 모든 $k$에서 $k$번이다. 규칙 (1)에 의해 $c_i$는 연속미분가능하므로 $k$번 (2)의 (i)에 의해 모든 $k$에서 $k + 1$번이고, 연속미분 (3)과 $k$번 (1)의 (i)에 의해 $0$번이기도 하다.

**(2).** 합: "모든 열린집합 $U$와 $k$번 연속미분가능한 모든 $\varphi, \psi : U \to \mathbb{R}$에서 $\varphi + \psi$가 $k$번 연속미분가능하다"를 $k$에 대한 귀납으로 보인다. $k = 0$은 성분 연속 (2)이다. $\varphi$, $\psi$가 $k + 1$번이면 $\varphi + \psi$는 성분 연속 (2)에 의해 연속이고, 편도함수 (5)에 의해 $U$의 모든 점에서 $\partial_j(\varphi + \psi) = \partial_j\varphi + \partial_j\psi$가 있다. $\partial_j\varphi$, $\partial_j\psi$는 정의에 의해 $k$번이므로 귀납 가정에 의해 그 합은 $k$번이고, 정의에 의해 $\varphi + \psi$는 $k + 1$번이다.

유한 합: $r$에 대한 귀납이다. $r = 0$이면 [[finite-sum-of-vectors|벡터의 유한 합]]의 정의에 의해 그 함수는 값이 $0$인 상수함수이고 (1)에 의해 $k$번이다. 길이 $r + 1$인 열에서는 같은 정의에 의해 $x$에서의 값이 $(\varphi_1(x) + \cdots + \varphi_r(x)) + \varphi_{r+1}(x)$이므로, 귀납 가정과 앞 문단의 합의 규칙에 의해 $k$번이다.

곱: "모든 $U$와 $k$번 연속미분가능한 모든 $\varphi$, $\psi$에서 $\varphi\psi$가 $k$번"을 $k$에 대한 귀납으로 보인다. $k = 0$은 성분 연속 (2)이다. $\varphi$, $\psi$가 $k + 1$번이면 $\varphi\psi$는 연속이고, 편도함수 (5)에 의해 $U$의 모든 점에서 $\partial_j(\varphi\psi) = (\partial_j\varphi)\psi + \varphi(\partial_j\psi)$가 있다. $\partial_j\varphi$, $\partial_j\psi$는 정의에 의해 $k$번이고, $\varphi$, $\psi$는 $k$번 (2)의 (ii)에 의해 $k$번이다. 귀납 가정에 의해 두 곱은 $k$번이고, 앞의 합의 규칙에 의해 그 합도 $k$번이다. 정의에 의해 $\varphi\psi$는 $k + 1$번이다.

상수배: $\alpha\varphi$는 값이 $\alpha$인 상수함수와 $\varphi$의 곱이고, 상수함수는 (1)에 의해 $k$번이므로 곱의 규칙에 의해 $k$번이다. 사상: $f + \tilde{f}$, $\alpha f$, $\varphi f$의 $i$번째 성분 함수는 차례로 $f_i + \tilde{f}_i$, $\alpha f_i$, $\varphi f_i$이므로 앞의 것들을 성분마다 쓴다.

**(4).** [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 정의에 의해 $f \frown h$의 $i$번째 성분 함수는 $i \le m$이면 $f_i$이고 $m < i \le m + \ell$이면 $h_{i-m}$이다. 정의에 의해 $f \frown h$가 $k$번인 것은 정확히 이 성분 함수들이 모두 $k$번일 때이고, 다시 정의에 의해 그것은 정확히 $f$와 $h$가 모두 $k$번일 때이다.

**(3).** "모든 $U$와 $k$번 연속미분가능하고 $0$이 되지 않는 모든 $\varphi$에서 $1/\varphi$가 $k$번"을 $k$에 대한 귀납으로 보인다.

$k = 0$: $1/\varphi$가 연속임을 보인다. $x \in U$와 양수 $\varepsilon$을 잡고 $c = |\varphi(x)|$로 두면 [[absolute-value|절댓값]]의 (2)에 의해 $0 < c$이다. $\varphi$가 $x$에서 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에 의해, $\lVert y - x \rVert < \delta$인 모든 $y \in U$에서 $|\varphi(y) - \varphi(x)| < \min\{2^{-1}c,\ 2^{-1}c^2\varepsilon\}$인 양수 $\delta$가 있다. 그런 $y$에서 [[triangle-inequality|삼각부등식]]의 (2)에 의해 $c - |\varphi(y)| \le |\varphi(y) - \varphi(x)| < 2^{-1}c$이므로 $2^{-1}c < |\varphi(y)|$이고, 절댓값의 (4), (9)에 의해

$$
\begin{aligned}
&\bigl|\varphi(y)^{-1} - \varphi(x)^{-1}\bigr| \\
&\quad = |\varphi(x) - \varphi(y)|\,|\varphi(y)|^{-1} c^{-1} \\
&\quad < 2^{-1}c^2\varepsilon \cdot 2c^{-1} \cdot c^{-1} = \varepsilon
\end{aligned}
$$

이다(부등식은 [[order-properties-of-reals|실수의 순서 성질]]의 (6)의 (ii)와 (4)의 (i)). 같은 (1)에 의해 $1/\varphi$는 $x$에서 연속이다.

$k$에서 $k + 1$로: $\varphi$가 $k + 1$번이면 $k$번 (2)의 (iii)에 의해 연속미분가능하므로, 규칙 (7)에 의해 $1/\varphi$는 연속미분가능하고 모든 $x$에서

$$
\begin{aligned}
&\partial_j(1/\varphi)(x) \\
&\quad = (-1)\,\partial_j\varphi(x)\,\varphi(x)^{-1}\,\varphi(x)^{-1}
\end{aligned}
$$

이다(오른쪽은 규칙 (7)의 $-\partial_j\varphi(x)(\varphi(x)^2)^{-1}$을 [[real-number-arithmetic|실수의 계산 법칙]]으로 고쳐 쓴 것). $\varphi$는 $k$번 (2)의 (ii)에 의해 $k$번이고 $0$이 되지 않으므로 귀납 가정에 의해 $1/\varphi$는 $k$번이다. $\partial_j\varphi$는 $k$번 (2)의 (i)에 의해 $k$번이다. (2)의 상수배와 곱의 규칙에 의해 $\partial_j(1/\varphi)$는 $k$번이고, $k$번 (2)의 (i)에 의해 $1/\varphi$는 $k + 1$번이다. 몫은 $\psi/\varphi = \psi \cdot (1/\varphi)$이므로 (2)의 곱의 규칙에서 나온다.

**(5).** 귀납할 명제를 "모든 자연수 $n$, $m$, $\ell$, $\mathbb{R}^n$의 모든 열린집합 $U$, $\mathbb{R}^m$의 모든 열린집합 $V$와, 진술의 조건을 만족하는 $k$번 연속미분가능한 모든 $f$, $g$에서 $g \circ f$가 $k$번 연속미분가능하다"로 잡는다. 실숫값 함수 $\beta$의 문장은 사상의 문장에서 나온다: $\beta e_1 : V \to \mathbb{R}^1$은 하나뿐인 성분이 $\beta$이므로 $k$번이고, $(\beta e_1) \circ f$의 하나뿐인 성분 함수는 $\beta \circ f$이다.

$k = 0$: $x \in U$와 양수 $\varepsilon$을 잡는다. $g$가 $f(x)$에서 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에 의해, $\lVert y' - f(x) \rVert < \eta$인 모든 $y' \in V$에서 $\lVert g(y') - g(f(x)) \rVert < \varepsilon$인 양수 $\eta$가 있다. $f$가 $x$에서 연속이므로 $\lVert y - x \rVert < \delta$인 모든 $y \in U$에서 $\lVert f(y) - f(x) \rVert < \eta$인 양수 $\delta$가 있다. 그런 $y$에서 $f(y) \in V$이므로 $\lVert g(f(y)) - g(f(x)) \rVert < \varepsilon$이다. 같은 (1)에 의해 $g \circ f$는 $x$에서 연속이고, $k$번 (1)의 (i)에 의해 $0$번이다.

$k$에서 $k + 1$로: $f$, $g$가 $k + 1$번이라 하자. $k$번 (2)의 (iii)에 의해 둘은 연속미분가능하므로, 규칙 (6)에 의해 $g \circ f$는 연속미분가능하고 모든 $x \in U$에서 $D(g \circ f)(x) = Dg(f(x)) \circ Df(x)$이다. [[matrix-product|행렬의 곱]]의 (3)에 의해 $[D(g \circ f)(x)] = [Dg(f(x))][Df(x)]$이고, 야코비 (2)에 의해 세 행렬의 성분은 편도함수이므로, 행렬의 곱의 (2)에 의해 모든 $i \in \{1, \dots, \ell\}$와 $j \in \{1, \dots, n\}$에서

$$
\begin{aligned}
&\partial_j (g \circ f)_i(x) \\
&\quad = \partial_1 g_i(f(x))\,\partial_j f_1(x) + \cdots \\
&\qquad + \partial_m g_i(f(x))\,\partial_j f_m(x)
\end{aligned}
$$

이다. $g_i$가 $k + 1$번이므로 $k$번 (2)의 (i)에 의해 모든 $\partial_l g_i : V \to \mathbb{R}$는 $k$번이고, $f$는 $k$번 (2)의 (ii)에 의해 $k$번이므로, 귀납 가정의 실숫값 함수의 문장에 의해 $(\partial_l g_i) \circ f$는 $k$번이다. $f_l$이 $k + 1$번이므로 $\partial_j f_l$은 $k$번이다. (2)의 곱의 규칙과 유한 합의 규칙에 의해 함수 $\partial_j(g \circ f)_i$는 $k$번이다. 연속미분 (2)에 의해 $(g \circ f)_i$는 연속미분가능하므로 $k$번 (2)의 (i)에 의해 $(g \circ f)_i$는 $k + 1$번이고, 모든 $i$에서 그러므로 $g \circ f$는 $k + 1$번이다.

**(6).** "모든 $U$와 진술의 조건을 만족하는 모든 $\theta$, $u$에서 $\theta \circ u$가 $k$번"을 $k$에 대한 귀납으로 보인다.

$k = 0$: 고계 (1)에 의해 $\theta^{(0)} = \theta$이므로 $\theta$는 연속함수이고, $k$번 (1)의 (i)에 의해 $u$는 연속이다. $x \in U$와 양수 $\varepsilon$에 대하여 [[continuous-function|연속함수]]의 정의에 의해 $s \in I$이고 $|s - u(x)| < \eta$이면 $|\theta(s) - \theta(u(x))| < \varepsilon$인 양수 $\eta$가 있고, $u$가 $x$에서 연속이므로 $\lVert y - x \rVert < \delta$인 모든 $y \in U$에서 $|u(y) - u(x)| < \eta$인 양수 $\delta$가 있다. 그런 $y$에서 $u(y) \in I$이므로 $|\theta(u(y)) - \theta(u(x))| < \varepsilon$이고, 거리공간에서 연속과 ε–δ의 (1)에 의해 $\theta \circ u$는 $x$에서 연속이다.

편도함수의 식: $k \ge 1$이라 하자. 고계 (2)에 의해 $\theta$는 $1$번 미분가능하고 고계 (1)에 의해 미분가능한 함수이며, $k$번 (2)의 (iii)에 의해 $u$는 연속미분가능하므로 연속미분 (1)에 의해 $\partial_j u(x)$가 있다. 편도함수 (1)의 (i)에 의해 $-r < t < r$인 모든 $t$에서 $x + te_j \in U$인 양수 $r$가 있다. $\alpha(t) = u(x + te_j)$로 정한 $\alpha : (-r, r) \to I$는 편도함수의 정의에 의해 $0$에서 미분가능하고 $\alpha'(0) = \partial_j u(x)$이다. [[chain-rule|연쇄법칙]]의 (1), (3)에 의해 $\theta \circ \alpha$는 $0$에서 미분가능하고 $(\theta \circ \alpha)'(0) = \theta'(u(x))\,\partial_j u(x)$이다. $(\theta \circ \alpha)(t) = (\theta \circ u)(x + te_j)$이므로 $\theta \circ \alpha$는 $\theta \circ u$의 선 위의 함수이고, 편도함수의 정의에 의해 $\partial_j(\theta \circ u)(x)$가 있고 $\theta'(u(x))\,\partial_j u(x)$와 같다.

$k$에서 $k + 1$로: $\theta$가 $k + 1$번 미분가능하고 $\theta^{(k+1)}$이 연속함수이며 $u$가 $k + 1$번이라 하자. 고계 (7)에 의해 $\theta$는 연속함수이므로 $k = 0$의 논법으로 $\theta \circ u$는 연속이다. 앞 문단에 의해 $U$의 모든 점에서 $\partial_j(\theta \circ u)$가 있고 그 함수는 $(\theta' \circ u)\,\partial_j u$이다. 고계 (4)에 의해 $\theta'$은 $k$번 미분가능하고 $(\theta')^{(k)} = \theta^{(k+1)}$은 연속함수이며, $u$는 $k$번 (2)의 (ii)에 의해 $k$번이므로 귀납 가정에 의해 $\theta' \circ u$는 $k$번이다. $\partial_j u$는 $k$번이므로 (2)의 곱의 규칙에 의해 $\partial_j(\theta \circ u)$는 $k$번이고, 정의에 의해 $\theta \circ u$는 $k + 1$번이다.

**(7).** $k$를 고정하고 $N$에 대한 귀납으로 보인다. 귀납할 명제는 "$k$번 연속미분가능한 함수 $u_{p,q}$ ($p, q \in \{1, \dots, N\}$)의 모든 모임에서 $x$에서의 값이 $\det A(x)$인 함수가 $k$번"이다. $N = 1$: [[determinant|행렬식]]의 (2)에 의해 $\det A(x) = u_{1,1}(x)$이므로 이 함수는 $u_{1,1}$이고 $k$번이다. $N \ge 2$이고 $N - 1$에서 명제가 성립한다고 하자. 행렬식의 (3)에 의해 $\det A(x)$는 $p$번째 항이 $(-1)^{p+1} u_{p,1}(x) \det A(x)^{(p,1)}$인 길이 $N$인 실수의 열의 합이다. [[minor-matrix|소행렬]]의 (2)에 의해 $A(x)^{(p,1)}$은 $(i, l)$ 성분이 $u_{s_p(i), l+1}(x)$인 $(N - 1) \times (N - 1)$ 행렬이고, 소행렬의 (1)에 의해 $s_p(i)$와 $l + 1$은 $\{1, \dots, N\}$의 원소이므로 이 성분 함수들은 모두 $k$번이다. 귀납 가정에 의해 $x$에서의 값이 $\det A(x)^{(p,1)}$인 함수는 $k$번이다. $(-1)^{p+1}$은 실수이므로([[power-of-a-real-number|실수의 거듭제곱]]) (2)의 상수배와 곱의 규칙에 의해 $p$번째 항의 함수는 $k$번이고, 유한 합의 규칙에 의해 $x$에서의 값이 $\det A(x)$인 함수는 $k$번이다.

**(8).** $N = 1$: $A(x)$는 성분 $u_{1,1}(x)$ 하나의 행렬이고, (7)의 증명대로 $\det A(x) = u_{1,1}(x) \ne 0$이다. [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (6)에 의해 $A(x)$는 가역이고 $A(x)^{-1}$의 성분은 $u_{1,1}(x)^{-1}$이므로 (3)에 의해 $k$번이다. $N \ge 2$: 같은 항목의 (2)에 의해 $A(x)$는 가역이고 $A(x)^{-1}$의 $(q, p)$ 성분은 $(\det A(x))^{-1}$과 $(-1)^{p+q}\det A(x)^{(p,q)}$의 곱이다. 소행렬의 정의에 의해 $A(x)^{(p,q)}$는 $(i, l)$ 성분이 $u_{s_p(i), s_q(l)}(x)$인 행렬이고 그 성분 함수들은 $k$번이므로 (7)에 의해 $x$에서의 값이 $\det A(x)^{(p,q)}$인 함수는 $k$번이다. (7)에 의해 $x$에서의 값이 $\det A(x)$인 함수는 $k$번이고 $0$이 되지 않으므로 (3)에 의해 그 역수도 $k$번이다. (2)의 상수배와 곱의 규칙에 의해 $(q, p)$ 성분의 함수는 $k$번이다.

**(9).** $f$가 $k + 1$번이면 $k$번 (2)의 (iii)에 의해 $U$에서 미분가능하고, 야코비 (2)에 의해 $[Df(x)]$의 $(p, q)$ 성분은 $\partial_q f_p(x)$이다. $f_p$가 $k + 1$번이므로 $k$번 (2)의 (i)에 의해 $\partial_q f_p$는 $k$번이고, (7)을 $N = n$, $u_{p,q} = \partial_q f_p$에 쓰면 $x$에서의 값이 $\det\,[Df(x)]$인 함수는 $k$번이다.

$Df(x)$가 가역이라 하자. 가역 선형사상의 정의에 의해 $Df(x) \circ Df(x)^{-1}$과 $Df(x)^{-1} \circ Df(x)$는 항등함수이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (5)와 행렬의 곱의 (3)에 의해 $[Df(x)][Df(x)^{-1}] = [Df(x)^{-1}][Df(x)] = I_n$이다. 가역행렬과 역행렬의 (1)에 의해 $[Df(x)]$는 가역이고 $[Df(x)]^{-1} = [Df(x)^{-1}]$이다. [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $\det\,[Df(x)] \ne 0$이므로, (8)을 $u_{p,q} = \partial_q f_p$에 쓰면 $[Df(x)]^{-1}$의 각 성분의 함수는 $k$번이다. $f$가 연속미분가능하면 $k$번 (1)의 (ii)에 의해 $1$번이므로 $k = 0$인 경우이고, $k$번 (1)의 (i)에 의해 이 함수들은 연속이다.
:::

## 예시와 반례

:::example[좌표의 곱을 지수함수에 넣은 함수]
$g(x) = \exp(x_1 x_2)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 모든 $k$에서 $k$번 연속미분가능합니다.

[[exponential-function|지수함수]]의 (3)에 의해 $\exp$는 미분가능한 함수이고 $\exp' = \exp$이므로, [[higher-derivative|고계 도함수]]의 (9)에 의해 $\exp$는 무한 번 미분가능하고 모든 $k$에서 $\exp^{(k)} = \exp$입니다. 지수함수의 (2)에 의해 $\exp$는 연속함수이므로 $\exp$는 (6)의 $\theta$의 조건을 모든 $k$에서 만족합니다($I = \mathbb{R}$). 한편 $x$에서의 값이 $x_1 x_2$인 함수는 (1)의 두 좌표 함수의 곱이므로 (2)에 의해 모든 $k$에서 $k$번 연속미분가능합니다. (6)에 의해 $g$는 모든 $k$에서 $k$번 연속미분가능합니다.

(6)의 식으로 편도함수도 바로 얻습니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1(x_1 x_2) = x_2$이므로 $\partial_1 g(x) = \exp(x_1 x_2)\,x_2$입니다.
:::

:::example[성분이 좌표의 식인 2 × 2 행렬의 역행렬]
$x \in \mathbb{R}^2$마다

$$
A(x) = \begin{pmatrix} 1 + x_1 x_1 & x_2 \\ 0 & 1 \end{pmatrix}
$$

로 둡니다. 네 성분은 (1), (2)에 의해 모든 $k$에서 $k$번 연속미분가능합니다. [[determinant|행렬식]]의 (4)에 의해 $\det A(x) = (1 + x_1 x_1) \cdot 1 - 0 \cdot x_2 = 1 + x_1 x_1$이고, [[order-properties-of-reals|실수의 순서 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)에 의해 $0 < 1 + x_1 x_1$이므로 $0$이 아닙니다. (8)에 의해 $A(x)^{-1}$의 네 성분은 모든 $k$에서 $k$번 연속미분가능합니다.

실제로 [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (3)에 의해

$$
\begin{aligned}
&A(x)^{-1} \\
&= (1 + x_1 x_1)^{-1} \begin{pmatrix} 1 & -x_2 \\ 0 & 1 + x_1 x_1 \end{pmatrix}
\end{aligned}
$$

이고, 성분은 $(1 + x_1 x_1)^{-1}$, $-x_2(1 + x_1 x_1)^{-1}$, $0$, $1$입니다. 각각이 (1), (2), (3)으로도 모든 $k$에서 $k$번 연속미분가능하다는 것을 직접 확인할 수 있습니다.
:::

## 확인 질문

:::check[$x \in \mathbb{R}^4$에서의 값이 $x_1 x_4 - x_3 x_2$인 함수는 몇 번 연속미분가능한가?]
모든 $k$에서 $k$번 연속미분가능합니다. [[determinant|행렬식]]의 (4)에 의해 이 값은 $(p, q)$ 성분이 차례로 $x_1$, $x_2$, $x_3$, $x_4$($(1,1)$, $(1,2)$, $(2,1)$, $(2,2)$ 성분)인 $2 \times 2$ 행렬의 행렬식이고, 성분은 (1)의 좌표 함수이므로 (7)에 의해 모든 $k$에서 $k$번 연속미분가능합니다. (1), (2)로 직접 보아도 됩니다.
:::

:::check[예시의 함수 $g(x) = \exp(x_1 x_2)$에서 $\partial_2 g(1, 0)$은 무엇인가?]
$1$입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_2(x_1 x_2) = x_1$이고, (6)의 식에 의해 $\partial_2 g(x) = \exp(x_1 x_2)\,x_1$입니다. $x = (1, 0)$을 넣으면 [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) \cdot 1 = 1$입니다.
:::
