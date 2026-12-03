---
title: 다변수 이계 판정법
title_en: Second Derivative Test in Several Variables
aliases: [다변수 이계도함수 판정법, 극값의 이계 판정법, 헤세 행렬 판정법, 엄격한 극소 (다변수), 엄격한 극대 (다변수), second derivative test, Hessian test]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수의 엄격한 극소와 엄격한 극대를 정의하고 한 변수의 것과 같음을 보인다. 두 번 연속미분가능한 함수가 점 p 에서 극소이면 편도함수가 모두 0 이고 헤세 행렬이 양의 준정부호이며, 편도함수가 모두 0 인 점에서 헤세 행렬이 양의 정부호이면 엄격한 극소, 음의 정부호이면 엄격한 극대, 부정부호이면 극대도 극소도 아니다. 두 변수에서는 이계 편도함수의 식으로 판정한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, derivative, higher-derivative, second-derivative-test, rn-identifications-and-concatenation, derivative-in-one-variable-and-total-derivative, matrix, determinant, self-adjoint-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, rayleigh-quotient, quadratic-form, positive-definite-matrix, sylvester-criterion, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, chain-rule-along-a-curve, local-extremum-and-partial-derivatives, continuously-differentiable-rules, second-partial-derivatives, hessian-matrix, second-order-taylor-theorem-in-rn]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, A Sufficient Condition for Relative Extreme Values 의 정의 문단, Theorem 5.4.10 과 그 증명, Corollary 5.4.11 과 그 증명, trench_real_analysis.tex:25017–25243; 5.3 Partial Derivatives and the Differential, Theorem 5.3.11, tex:23653–23661"
    checked: original
    note: "출처(tex:25017–25030)는 동차다항식 p 가 0 아닌 모든 점에서 양수이면 positive definite, 0 이상이면 positive semidefinite 라 하고, 음의 쪽도 같게 정하며 그 넷을 semidefinite 라 부른다. 출처 Theorem 5.4.10 은 k계 미분형식 d^{(k)}_{X_0} f 로 (a) semidefinite 가 아니면 극값점이 아니다, (b) positive definite 이면 local minimum point, negative definite 이면 local maximum point, (c) semidefinite 이면 극값점일 수도 아닐 수도 있다고 진술한다. 이 항목의 (4)는 그 k = 2 인 경우를 대칭행렬의 정부호로 진술한 것이고, (3)은 (a)를 극소와 극대로 나누어 준정부호의 방향까지 적은 것이다. 출처의 (b)의 증명은 f(X) − f(X_0) > (ρ/2)|X − X_0|^k (tex:25176)를 얻으므로 엄격한 극소를 보이지만 진술은 local minimum point 라고만 한다. 출처는 (b)의 극대 쪽을 연습문제 5.4.20 으로 넘기고, 양의 정부호 다항식이 ρ|Y|^k 이상이라는 것(tex:25161)을 단위구 위의 최솟값을 쓰는 연습문제 5.4.19 로 넘긴다. 이 항목은 그 자리에 레일리 몫의 하한(positive-definite-matrix 의 (3))을 쓴다. 출처의 (a)의 증명은 극한 (5.4.40)으로 직선 위의 값을 비교한다. 이 항목의 (3)은 직선 위의 한 변수 함수에 이계도함수 판정법을 쓴다. 출처 Corollary 5.4.11 은 D 를 'f_xx(x_0, y_0) f_xy(x_0, y_0) − f²_xy(x_0, y_0)' 로 적는데(tex:25192), 증명(tex:25209–25214)의 A = f_xx, B = f_xy, C = f_yy 와 D = AC − B² 에 따르면 f_xx f_yy − f²_xy 여야 한다. (5)는 이 식으로 바로잡은 판정이고, 증명은 출처처럼 완전제곱을 하지 않고 실베스터 판정법과 2 × 2 행렬의 행렬식으로 한다. 출처는 편도함수가 모두 0 인 점을 critical point 라 부른다(5.3절, tex:23690–23694). 이 사이트는 그 이름을 두지 않는다. (3)의 앞 절반(극소·극대이면 편도함수가 모두 0)은 출처 Theorem 5.3.11(tex:23653–23661)과 같은 결론이다. '엄격한 극소'라는 낱말은 출처의 이 절에 나오지 않는다(tex:24697–25633 에서 strict, strictly 를 찾으면 'Strictly speaking'(tex:24934) 하나뿐이다)."
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, 연습문제 8.6.7 (p.63); 8.3.5소절 연습문제 8.3.9, 연습문제 8.3.11 (p.45)"
    checked: original
    note: "출처 연습문제 8.6.7(p.63)은 ℝ² 위의 두 번 연속미분가능한 f 가 원점에서 f′(0, 0) = 0 이고 ∂²f/∂x²(0, 0) > 0, ∂²f/∂x²(0, 0) ∂²f/∂y²(0, 0) − (∂²f/∂x∂y(0, 0))² > 0 이면 원점에서 '(strict) local minimum' 이라는 것을, 선형사상으로 이계 편도함수를 2, 0, 2 로 맞춘 뒤 한 변수 테일러 정리로 보이라고 한다. (5)의 (i)이 그 결론이다. 출처는 그 연습문제의 끝에서 원점을 지나는 직선마다 한 변수 이계 판정법을 쓰는 것으로는 안 된다고 연습문제 8.3.11(페아노 곡면 (x − y²)(2y² − x))을 가리킨다. 이 항목의 (4)의 증명은 직선마다가 아니라 이계 테일러 정리의 (2)로 모든 방향을 한꺼번에 어림한다. (3)의 증명은 직선마다 한 변수 판정법을 쓰는데, 이것은 극소라는 가정에서 준정부호를 끌어내는 방향이다. (3)의 앞 절반(편도함수가 모두 0)은 출처 연습문제 8.3.9(p.45, 극대인 점에서 f′(p) = 0 임을 보이라)와 같은 결론이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 오식 두 곳 원문 대조, 반정부호 예 재확인). 자기 검토에서 직관의 거짓 문장 2건과 tex 줄 번호 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 극대, 극소, 극값은 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 것이다. 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수와 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 헤세 행렬 $\operatorname{Hess} g(p)$는 [[hessian-matrix|헤세 행렬]]의 것이다. 양의 정부호, 양의 준정부호, 음의 정부호, 음의 준정부호, 부정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $g : U \to \mathbb{R}$는 함수이며, $p \in U$이다. $x \in U$에서의 값이 $-g(x)$인 함수를 $(-1)g$로 쓴다.

**엄격한 극소와 엄격한 극대.** $g$가 $p$에서 **엄격한 극소**(strict relative minimum)라는 것은 정확히, 양수 $\delta$가 있어 $x \ne p$이고 $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $g(p) < g(x)$일 때이다. $g$가 $p$에서 **엄격한 극대**(strict relative maximum)라는 것은 정확히, 양수 $\delta$가 있어 $x \ne p$이고 $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $g(x) < g(p)$일 때이다.

다음이 성립한다.

1. (극대·극소와의 관계) $g$가 $p$에서 엄격한 극소이면 $p$에서 극소이고, 엄격한 극대이면 $p$에서 극대이다. $g$가 $p$에서 엄격한 극소인 것은 정확히 $(-1)g$가 $p$에서 엄격한 극대일 때이다.
2. (한 변수) $I$가 구간이고 $\mathbb{R}$의 열린집합이며 $u : I \to \mathbb{R}$, $t \in I$라 하자. [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 옮긴 집합 $U_I$와 옮긴 함수 $\hat{u} : U_I \to \mathbb{R}$에 대하여, $\hat{u}$가 $te_1$에서 엄격한 극소인 것은 정확히 $u$가 $t$에서 [[second-derivative-test|이계도함수 판정법]]의 뜻으로 엄격한 극소일 때이고, 엄격한 극대도 같다.

아래 (3)–(5)에서는 $g$가 $U$ 위에서 두 번 연속미분가능하다고 하고 $A = \operatorname{Hess} g(p)$로 둔다. [[hessian-matrix|헤세 행렬]]의 (2)에 의해 $A$는 대칭행렬이다.

3. (필요조건) $g$가 $p$에서 극소이면 모든 $j \in \{1, \dots, n\}$에서 $\partial_j g(p) = 0$이고 $A$는 양의 준정부호이다. $g$가 $p$에서 극대이면 모든 $j$에서 $\partial_j g(p) = 0$이고 $A$는 음의 준정부호이다.
4. (충분조건)
   - (i) 모든 $j$에서 $\partial_j g(p) = 0$이고 $A$가 양의 정부호이면 $g$는 $p$에서 엄격한 극소이다.
   - (ii) 모든 $j$에서 $\partial_j g(p) = 0$이고 $A$가 음의 정부호이면 $g$는 $p$에서 엄격한 극대이다.
   - (iii) $A$가 부정부호이면 $g$는 $p$에서 극대도 극소도 아니다. 여기서는 편도함수에 관한 가정을 두지 않는다.
5. (두 변수) $n = 2$이고 $\partial_1 g(p) = \partial_2 g(p) = 0$이라 하자. $a = \partial_1 \partial_1 g(p)$, $b = \partial_2 \partial_1 g(p)$, $c = \partial_2 \partial_2 g(p)$로 두면 $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$이고 $\det A = ac - bb$이다($\det$는 [[determinant|행렬식]]의 것이다).
   - (i) $0 < ac - bb$이고 $0 < a$이면 $g$는 $p$에서 엄격한 극소이다.
   - (ii) $0 < ac - bb$이고 $a < 0$이면 $g$는 $p$에서 엄격한 극대이다.
   - (iii) $ac - bb < 0$이면 $g$는 $p$에서 극대도 극소도 아니다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Open sets are the usual ones, and relative maxima, minima and extrema are as in the entry on local extrema and partial derivatives. The partial derivatives $\partial_j g$ are as in the entry on partial and directional derivatives, second-order partial derivatives and twice continuous differentiability are as in the entry on second-order partial derivatives, and the Hessian matrix $\operatorname{Hess} g(p)$ is as in the Hessian entry. Positive definite, positive semidefinite, negative definite, negative semidefinite and indefinite are as in the entry on positive definite matrices. Below, $U$ is an open subset of $\mathbb{R}^n$, $g : U \to \mathbb{R}$ is a function and $p \in U$. The function whose value at $x \in U$ is $-g(x)$ is written $(-1)g$.

**Strict relative minimum and maximum.** $g$ has a **strict relative minimum** at $p$ exactly when there is a positive $\delta$ such that $g(p) < g(x)$ for all $x \in U$ with $x \ne p$ and $\lVert x - p \rVert < \delta$. $g$ has a **strict relative maximum** at $p$ exactly when there is a positive $\delta$ such that $g(x) < g(p)$ for all $x \in U$ with $x \ne p$ and $\lVert x - p \rVert < \delta$.

The following hold.

1. (Relation to relative maxima and minima) If $g$ has a strict relative minimum at $p$, it has a relative minimum at $p$; if it has a strict relative maximum at $p$, it has a relative maximum at $p$. $g$ has a strict relative minimum at $p$ exactly when $(-1)g$ has a strict relative maximum at $p$.
2. (One variable) Let $I$ be an interval that is an open subset of $\mathbb{R}$, $u : I \to \mathbb{R}$, and $t \in I$. For the transported set $U_I$ and the transported function $\hat{u} : U_I \to \mathbb{R}$ of the entry on one-variable derivatives and total derivatives, $\hat{u}$ has a strict relative minimum at $te_1$ exactly when $u$ has a strict relative minimum at $t$ in the sense of the second derivative test entry, and likewise for strict relative maxima.

In (3)–(5) below, $g$ is twice continuously differentiable on $U$ and $A = \operatorname{Hess} g(p)$. By (2) of the Hessian entry, $A$ is a symmetric matrix.

3. (Necessary conditions) If $g$ has a relative minimum at $p$, then $\partial_j g(p) = 0$ for every $j \in \{1, \dots, n\}$ and $A$ is positive semidefinite. If $g$ has a relative maximum at $p$, then $\partial_j g(p) = 0$ for every $j$ and $A$ is negative semidefinite.
4. (Sufficient conditions)
   - (i) If $\partial_j g(p) = 0$ for every $j$ and $A$ is positive definite, then $g$ has a strict relative minimum at $p$.
   - (ii) If $\partial_j g(p) = 0$ for every $j$ and $A$ is negative definite, then $g$ has a strict relative maximum at $p$.
   - (iii) If $A$ is indefinite, then $g$ has neither a relative maximum nor a relative minimum at $p$. No assumption on the partial derivatives is made here.
5. (Two variables) Let $n = 2$ and $\partial_1 g(p) = \partial_2 g(p) = 0$. With $a = \partial_1 \partial_1 g(p)$, $b = \partial_2 \partial_1 g(p)$, $c = \partial_2 \partial_2 g(p)$ we have $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ and $\det A = ac - bb$ ($\det$ is the determinant).
   - (i) If $0 < ac - bb$ and $0 < a$, then $g$ has a strict relative minimum at $p$.
   - (ii) If $0 < ac - bb$ and $a < 0$, then $g$ has a strict relative maximum at $p$.
   - (iii) If $ac - bb < 0$, then $g$ has neither a relative maximum nor a relative minimum at $p$.
:::

## 직관

편도함수가 모두 $0$인 점에서 [[second-order-taylor-theorem-in-rn|이계 테일러 정리]]의 (2)는 $g(p + h) - g(p)$가 거의 $\frac{1}{2} q_A(h)$라고 말합니다. 그래서 $A$가 정부호이거나 부정부호이면 그 점 둘레의 모양은 이차형식 $q_A$의 부호가 정합니다. $0$이 아닌 모든 방향에서 $q_A$가 양수이면(양의 정부호) 그릇의 바닥처럼 사방이 올라가므로 엄격한 극소이고, $0$이 아닌 모든 방향에서 음수이면 엄격한 극대입니다. 어떤 방향으로는 양수이고 어떤 방향으로는 음수이면(부정부호) 말 안장의 가운데처럼 한쪽으로는 올라가고 다른 쪽으로는 내려가므로 극값이 아닙니다. 비유의 "방향"이 $h$이고 "올라감"이 $0 < q_A(h)$입니다.

어림의 오차는 $\lVert h \rVert^2$의 작은 배수입니다. 양의 정부호이면 $q_A(h)$가 $\lVert h \rVert^2$의 어떤 양수배 이상이므로 오차가 부호를 뒤집지 못합니다. 이 하한은 [[positive-definite-matrix|양의 정부호 행렬]]의 (3)의 레일리 몫의 하한이 줍니다. 반면 $A$가 준정부호이지만 정부호가 아니면 $q_A(h) = 0$인 방향 $h \ne 0$이 있고, 그 방향에서는 이차 어림이 아무것도 말해 주지 않습니다.

엄격한 극소는 둘레의 다른 모든 점보다 값이 정말로 작다는 것이고, 그냥 극소는 같아도 됩니다. 아래 반례처럼 판정법의 필요조건 (3)을 만족하면서 엄격하지 않은 극소도 있습니다.

## 증명

:::idea
(4)는 이계 테일러 정리의 (2)로 $g(p + h) - g(p)$를 $\frac{1}{2} q_A(h)$로 어림하고, 정부호이면 $|q_A(h)|$가 $\lVert h \rVert^2$의 양수배 이상이라는 것으로 오차를 이긴다. (3)은 준정부호가 아니라고 가정하고, $q_A$가 음수인 방향의 직선 위에서 한 변수 이계도함수 판정법을 써서 극소와 어긋남을 보인다.
:::

:::hint
$A$가 양의 정부호이면 $\lambda = \inf \mathcal{R}_A$는 양수이고 모든 $h$에서 $\lambda \lVert h \rVert^2 \le q_A(h)$입니다. 어림의 $\varepsilon$을 $\lambda / 4$로 잡아 봅니다.
:::

:::hint
(3)에서는 $q_A(w) < 0$인 $w$를 잡고 $\varphi(s) = g(p + sw)$를 봅니다. [[hessian-matrix|헤세 행렬]]의 (4)에 의해 $\varphi'(0) = 0$이고 $\varphi''(0) = q_A(w) < 0$입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "정부호 (n)"은 [[positive-definite-matrix|양의 정부호 행렬]]의 번호, "헤세 (n)"은 [[hessian-matrix|헤세 행렬]]의 번호이다.

**(1).** $g$가 $p$에서 엄격한 극소이고 $\delta$가 정의의 양수라 하자. $x \in U$이고 $\lVert x - p \rVert < \delta$이면, $x = p$일 때는 $g(p) \le g(x)$이고(순서 (1)의 (iv)), $x \ne p$일 때는 $g(p) < g(x)$이므로 $g(p) \le g(x)$이다. 곧 같은 $\delta$로 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 극소의 정의가 성립한다. 엄격한 극대도 부등호를 바꾸어 같다. 실수 $y$, $z$에 대하여 $y < z$인 것은 정확히 $-z < -y$일 때이므로(순서 (3)의 (iii)), "$g(p) < g(x)$"는 "$(-1)g(x) < (-1)g(p)$"와 같은 말이고, 따라서 같은 $\delta$로 두 정의가 서로 바뀐다.

**(2).** [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (i), (ii)에 의해 $U_I$의 원소는 정확히 $s \in I$인 $se_1$이고 $\hat{u}(se_1) = u(s)$이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $s$에서의 값이 $se_1$인 함수는 전단사이므로 $se_1 \ne te_1$인 것은 정확히 $s \ne t$일 때이고, 같은 (2)에 의해 $\lVert se_1 - te_1 \rVert = |s - t|$이다. 그래서 양수 $\delta$에 대하여 "$x \ne te_1$이고 $\lVert x - te_1 \rVert < \delta$인 모든 $x \in U_I$에서 $\hat{u}(te_1) < \hat{u}(x)$"는 정확히 "$s \ne t$이고 $|s - t| < \delta$인 모든 $s \in I$에서 $u(t) < u(s)$"와 같은 말이다. 앞의 것이 성립하는 $\delta$가 있다는 것은 $\hat{u}$가 $te_1$에서 엄격한 극소라는 것이고, 뒤의 것이 성립하는 $\delta$가 있다는 것은 [[second-derivative-test|이계도함수 판정법]]의 정의($S = I$, $c = t$)에 의해 $u$가 $t$에서 엄격한 극소라는 것이다. 엄격한 극대도 부등호를 바꾸어 같다.

**(3).** $g$가 $p$에서 극소라 하고, 극소의 정의의 양수 $\delta$를 잡는다. 두 번 연속미분가능의 정의에 의해 모든 $\partial_j g(p)$가 있으므로 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)에 의해 모든 $j$에서 $\partial_j g(p) = 0$이다.

$A$가 양의 준정부호가 아니라고 가정하자. 그 정의에 의해 $0 \le q_A(w)$가 성립하지 않는 $w \in \mathbb{R}^n$이 있고, 순서 (1)의 (iii)에 의해 $q_A(w) < 0$이다. $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있고, $r = \rho(\lVert w \rVert + 1)^{-1}$로 두면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)에 의해 $r$는 양수이고 $(-r, r)$는 구간이며 모든 $s \in (-r, r)$에서 $p + sw \in U$이다. $\varphi(s) = g(p + sw)$로 정한 $\varphi : (-r, r) \to \mathbb{R}$에 헤세 (4)를 쓰면 $\varphi$는 미분가능한 함수이고 $\varphi'(0) = \partial_1 g(p) w_1 + \cdots + \partial_n g(p) w_n = 0$이며, $\varphi'$은 미분가능한 함수이고 $\varphi''(0) = q_A(w) < 0$이다. [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 $\varphi$는 $0$에서 엄격한 극대이다. 곧 양수 $\delta_1$이 있어 $s \in (-r, r)$, $s \ne 0$, $|s| < \delta_1$이면 $\varphi(s) < \varphi(0)$이다.

$s = \frac{1}{2} \min\bigl\{ \min\{\delta_1, r\},\ \delta(\lVert w \rVert + 1)^{-1} \bigr\}$로 둔다. [[absolute-value|절댓값]]의 (10)에 의해 안의 $\min$은 세 양수 $\delta_1$, $r$, $\delta(\lVert w \rVert + 1)^{-1}$ 가운데 하나이므로 양수이고 세 수 각각 이하이며, 순서 (8)에 의해 $0 < s$이고 $s$는 세 수 각각보다 작다. 따라서 $s \in (-r, r)$, $s \ne 0$, $|s| = s < \delta_1$이므로 $g(p + sw) = \varphi(s) < \varphi(0) = g(p)$이다. 한편 [[norm-in-inner-product-space|노름]]의 (3)과 순서 (4)의 (iii)에 의해 $\lVert (p + sw) - p \rVert = s \lVert w \rVert \le s(\lVert w \rVert + 1) < \delta$이고 $p + sw \in U$이므로, 극소의 정의에 의해 $g(p) \le g(p + sw)$이다. 이 둘은 순서 (1)의 (i)에 의해 함께 성립할 수 없다. 따라서 $A$는 양의 준정부호이다.

$g$가 $p$에서 극대이면, 같은 논법에서 $q_A(w) > 0$인 $w$를 잡는다($A$가 음의 준정부호가 아니라고 가정하면 그 정의와 순서 (1)의 (iii)에 의해 그런 $w$가 있다). 그러면 $\varphi''(0) = q_A(w) > 0$이므로 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $\varphi$는 $0$에서 엄격한 극소이고, 같은 $s$에서 $g(p) < g(p + sw)$와 극대의 정의에서 오는 $g(p + sw) \le g(p)$가 어긋난다. 편도함수가 $0$이라는 것은 극소일 때와 같다.

**(4).** (i) 모든 $\partial_j g(p) = 0$이므로 [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 벡터 $(\partial_1 g(p), \dots, \partial_n g(p))$는 $0_{\mathbb{R}^n}$이고, [[inner-product-space|내적]]의 (2)에 의해 그 정리의 일차 항은 모든 $h$에서 $0$이다. $A$가 양의 정부호이므로 정부호 (3)의 (i)에 의해 $\lambda = \inf \mathcal{R}_A$는 양수이고, [[rayleigh-quotient|레일리 몫]]의 (3)과 노름의 (2)에 의해 모든 $h \in \mathbb{R}^n$에서 $\lambda \lVert h \rVert^2 = \lambda \langle h, h \rangle \le \langle Ah, h \rangle = q_A(h)$이다.

[[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (2)를 $\varepsilon = \lambda / 4$로 쓰면 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert h \rVert < \delta$이면 $\bigl| g(p + h) - g(p) - \frac{1}{2} q_A(h) \bigr| \le \frac{\lambda}{4} \lVert h \rVert^2$이다. $x \in U$, $x \ne p$, $\lVert x - p \rVert < \delta$라 하고 $h = x - p$로 두면 $h \ne 0_{\mathbb{R}^n}$, $\lVert h \rVert < \delta$, $p + h = x$이다. [[absolute-value|절댓값]]의 (7)에 의해
$$
\begin{aligned}
g(x) - g(p) &\ge \tfrac{1}{2} q_A(h) - \tfrac{\lambda}{4} \lVert h \rVert^2 \\
&\ge \tfrac{\lambda}{2} \lVert h \rVert^2 - \tfrac{\lambda}{4} \lVert h \rVert^2 \\
&= \tfrac{\lambda}{4} \lVert h \rVert^2
\end{aligned}
$$
이다(둘째 줄은 $\frac{1}{2}$을 곱한 위의 하한과 순서 (4)의 (i), (2)의 (i)). 노름의 (1)에 의해 $0 < \lVert h \rVert$이므로 순서 (5)의 (i)에 의해 $0 < \lVert h \rVert^2$이고, $0 < \lambda / 4$이므로 순서 (4)의 (i)을 $0 < \frac{\lambda}{4}$와 $c = \lVert h \rVert^2$에 쓰면 $0 = 0 \cdot \lVert h \rVert^2 < \frac{\lambda}{4} \lVert h \rVert^2$이다. 따라서 $0 < g(x) - g(p)$, 곧 $g(p) < g(x)$이다(순서 (3)의 (i)). 같은 $\delta$로 엄격한 극소의 정의가 성립한다.

(ii) $A$가 음의 정부호이므로 정부호 (3)의 (iii)에 의해 $\mu = \sup \mathcal{R}_A$는 음수이고, 레일리 몫의 (3)에 의해 모든 $h$에서 $q_A(h) \le \mu \lVert h \rVert^2$이다. 이계 테일러 정리의 (2)를 $\varepsilon = -\mu / 4$로 쓰고 (i)과 같이 $x$와 $h$를 잡으면, 절댓값의 (7)에 의해
$$
\begin{aligned}
g(x) - g(p) &\le \tfrac{1}{2} q_A(h) - \tfrac{\mu}{4} \lVert h \rVert^2 \\
&\le \tfrac{\mu}{2} \lVert h \rVert^2 - \tfrac{\mu}{4} \lVert h \rVert^2 \\
&= \tfrac{\mu}{4} \lVert h \rVert^2
\end{aligned}
$$
이고, $\mu / 4 < 0 < \lVert h \rVert^2$이므로 순서 (4)의 (iv)에 의해 오른쪽은 음수이다. 따라서 $g(x) < g(p)$이다.

(iii) $A$가 부정부호이면 정부호 (2)의 (iii)에 의해 $A$는 양의 준정부호도 음의 준정부호도 아니다. $g$가 $p$에서 극소라면 (3)에 의해 $A$가 양의 준정부호여야 하고, 극대라면 음의 준정부호여야 하므로 둘 다 아니다.

**(5).** $A$의 $(1, 2)$ 성분은 $\partial_2 \partial_1 g(p) = b$이고, $(2, 1)$ 성분은 $\partial_1 \partial_2 g(p)$인데 $A$가 대칭이므로 이것도 $b$이다. 따라서 $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$이고, [[determinant|행렬식]]의 (4)에 의해 $\det A = ac - bb$이다.

(i) [[sylvester-criterion|실베스터 판정법]]의 (4)에 의해 $A$는 양의 정부호이고, (4)의 (i)에 의해 $g$는 $p$에서 엄격한 극소이다.

(ii) [[matrix|행렬]]의 스칼라배의 정의에 의해 $-A = (-1)A = \begin{pmatrix} -a & -b \\ -b & -c \end{pmatrix}$이고, $(-a)(-c) - (-b)(-b) = ac - bb > 0$이며 순서 (3)의 (ii)에 의해 $0 < -a$이다. 실베스터 판정법의 (4)에 의해 $-A$는 양의 정부호이고, 정부호 (2)의 (ii)에 의해 $A$는 음의 정부호이다. (4)의 (ii)에 의해 $g$는 $p$에서 엄격한 극대이다.

(iii) $\det A = ac - bb < 0$이므로 정부호 (10)의 (iii)에 의해 $A$는 부정부호이고, (4)의 (iii)에 의해 $g$는 $p$에서 극대도 극소도 아니다.
:::

## 예시와 반례

:::example[이계 편도함수의 식으로 엄격한 극소 찾기]
$g(x) = 3x_1 x_1 + 2x_1 x_2 + x_2 x_2 - 4x_1$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 좌표 함수의 곱과 합이므로, [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)과 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4), [[hessian-matrix|헤세 행렬]]의 (1)에 의해 두 번 연속미분가능하고, 모든 $x$에서 $\partial_1 g(x) = 6x_1 + 2x_2 - 4$, $\partial_2 g(x) = 2x_1 + 2x_2$입니다. 두 식이 모두 $0$이면 둘째 식에서 $x_2 = -x_1$이고, 첫째 식에 넣으면 $4x_1 - 4 = 0$이므로 $x = (1, -1)$뿐입니다.

이계 편도함수는 $a = 6$, $b = 2$, $c = 2$로 상수이고 $ac - bb = 12 - 4 = 8 > 0$, $a > 0$이므로 (5)의 (i)에 의해 $g$는 $(1, -1)$에서 엄격한 극소입니다. 그 값은 $g(1, -1) = 3 - 2 + 1 - 4 = -2$입니다.
:::

:::counterexample[필요조건을 만족하지만 엄격하지 않은 극소]
$g(x) = x_1 x_1$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 모든 $x$에서 $g(x) \ge 0 = g(0)$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)) 원점에서 극소입니다. 실제로 $\partial_1 g(0) = \partial_2 g(0) = 0$이고 $\operatorname{Hess} g(0) = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$은 양의 준정부호이어서 (3)과 맞습니다. 그러나 엄격한 극소는 아닙니다. 어떤 양수 $\delta$를 잡아도 $x = (0, \frac{\delta}{2})$는 $x \ne 0$이고 원점과의 거리가 $\frac{\delta}{2} < \delta$인데 $g(x) = 0 = g(0)$입니다. 이 헤세 행렬은 양의 정부호가 아니므로 (4)의 (i)도 쓸 수 없습니다.
:::

## 확인 질문

:::check[$g(x) = x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 원점에서 극값을 갖는가?]
갖지 않습니다. 원점에서 $\partial_1 g = x_2 = 0$, $\partial_2 g = x_1 = 0$이고 $a = 0$, $b = 1$, $c = 0$이므로 $ac - bb = -1 < 0$입니다. (5)의 (iii)에 의해 원점은 극대도 극소도 아닙니다.
:::

:::check[$g(x) = -x_1 x_1 + x_1 x_2 - x_2 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 원점에서 어떠한가?]
엄격한 극대입니다. 원점에서 $\partial_1 g = -2x_1 + x_2 = 0$, $\partial_2 g = x_1 - 2x_2 = 0$이고, $a = -2$, $b = 1$, $c = -2$이므로 $ac - bb = 4 - 1 = 3 > 0$이고 $a < 0$입니다. (5)의 (ii)에 의해 엄격한 극대입니다.
:::
