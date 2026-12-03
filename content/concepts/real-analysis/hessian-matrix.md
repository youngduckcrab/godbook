---
title: 헤세 행렬
title_en: Hessian Matrix
aliases: [헤시안, 헤세 행렬 (다변수), Hessian, Hessian matrix]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수 g 의 이계 편도함수가 점 p 에서 모두 있을 때, (ℓ, m) 성분이 ∂ₘ∂ℓg(p) 인 n × n 행렬을 g 의 p 에서의 헤세 행렬 Hess g(p) 라 한다. 두 번 연속미분가능을 편도함수의 연속미분가능으로 판정하고, 두 번 연속미분가능한 함수의 헤세 행렬이 대칭이고 점에 따라 연속으로 바뀌며, 직선 위에서 g 의 값을 따라가는 함수의 이계도함수가 헤세 행렬의 이차형식이라는 것을 증명한다.
requires: [real-function-space, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, derivative, differentiable-implies-continuous, higher-derivative, matrix, transpose, matrix-vector-product, matrix-of-a-linear-map, linear-maps-form-a-vector-space, self-adjoint-map, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, quadratic-form, open-ball, open-set-in-metric-space, metric-space-examples, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm, operator-norm-properties, continuity-into-linear-maps, curves-and-mean-value-inequality, total-derivative, partial-derivative, continuous-partials-imply-differentiable, continuously-differentiable-map, continuously-differentiable-rules, chain-rule-along-a-curve, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, mixed-partials-not-symmetric-example]
sources:
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Higher Differentials and Taylor's Theorem 의 h″(t) 식과 Definition 5.4.7 과 그 뒤 문단, trench_real_analysis.tex:24697–24766; 5.3 Partial Derivatives and the Differential, Example 5.3.4, tex:22702–22767; Theorem 5.3.3, tex:22774–22781"
    checked: original
    note: "출처의 이 대목은 f 가 B_ρ(X_0) 에서 정의될 때 h(t) = f(X_0 + t(X − X_0)) 의 이계도함수를 이계 편도함수와 성분의 차로 Σ_{i,j} ∂²f(X(t))/∂x_j∂x_i (x_i − x_{i0})(x_j − x_{j0}) 로 적고(tex:24715–24722), r = 2 인 이계 미분형식 d^{(2)}_{X_0} f 를 dx_i dx_j 의 다항식으로 정의한다(Definition 5.4.7, tex:24735–24754). (4)의 (ii)는 그 h″ 식을 행렬의 이차형식으로 쓴 것이다. 출처는 그 식을 'f_{x_1}, …, f_{x_n} 이 B_ρ(X_0) 에서 미분가능하면' 이라는 가정으로 적고 Theorem 5.4.3 을 가리키며 계산만 보인다. 이 항목은 두 번 연속미분가능을 가정하고 곡선을 따른 연쇄법칙을 편도함수마다 써서 증명한다. 출처 tex:24702 는 X(t) ∈ B_ρ(X) 로 적는데 앞 줄의 정의역으로 보아 B_ρ(X_0) 여야 하고, tex:24711 의 h′(t) 식은 f_{x_i}(X(t) 의 괄호가 닫히지 않았다. 출처는 tex:24763–24766 에서 이계 편도함수의 값이 미분 순서에 무관하다는 것을 연습문제 5.3.22 로 미룬다. (2)의 대칭은 출처 Theorem 5.3.3(tex:22774–22781, f_x, f_y, f_xy 가 근방에서 있고 f_xy 가 그 점에서 연속이면 f_yx = f_xy)과 같은 결론이다. 반례 '이계 편도함수가 모두 있지만 대칭이 아닌 헤세 행렬'은 출처 Example 5.3.4(tex:22702–22767, 원점에서 f_xx, f_yy, f_xy, f_yx 를 모두 구하고 f_xy(0, 0) ≠ f_yx(0, 0) 인 함수)와 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, Definition 8.6.1 과 그 뒤 문단, Proposition 8.6.2 (p.60), 연습문제 8.6.2 (p.62), 연습문제 8.6.7 (p.63)"
    checked: original
    note: "출처 Definition 8.6.1 뒤 문단(p.60)은 k계 편도함수만 있고 연속이라고 요구해도 되는 까닭으로 '낮은 차수의 편도함수는 (연속)미분가능한 함수이므로 연속' 이라고 적는다. (1)은 k = 2 에서 두 번 연속미분가능을 '함수와 일계 편도함수가 연속미분가능하다' 로 바꿔 말한 것이고, 그 증명은 출처의 그 문단과 같은 관찰(연속미분가능한 함수는 연속이다)을 쓴다. 연습문제 8.6.7(p.63)은 ℝ² 위의 두 번 연속미분가능한 f 의 이계 편도함수 ∂²f/∂x², ∂²f/∂y², ∂²f/∂x∂y 로 판정법을 묻는다. '헤세 행렬'(Hessian)이라는 이름은 두 출처에 나오지 않는다(두 책 전체에서 Hessian, Hesse, 'matrix of second', 'second derivative matrix' 를 찾아 0건). (2)의 대칭은 출처 Proposition 8.6.2(p.60, U 위의 C² 함수의 두 혼합 편도함수가 같다)와 같은 결론이다. 반례 '이계 편도함수가 모두 있지만 대칭이 아닌 헤세 행렬'은 출처 연습문제 8.6.2(p.62, xy(x² − y²)/(x² + y²) 의 원점에서의 두 혼합 편도함수가 다르다는 것을 보이라)와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 오식 두 곳 원문 대조, 반정부호 예 재확인). 자기 검토에서 직관의 거짓 문장 2건과 tex 줄 번호 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell g$, "$\partial_m \partial_\ell g(p)$가 있다", 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 행렬과 그 $(\ell, m)$ 성분은 [[matrix|행렬]]의 것이고, 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 것이며, 이차형식 $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]]의 것이다. 행렬 $A$로 정한 선형사상 $T_A$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이고, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이며, $L(\mathbb{R}^n, \mathbb{R}^n)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 연산자 노름 거리 $d_{\mathrm{op}}$를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 구간은 [[interval]]의 것이고, 실함수의 미분가능, 미분가능한 함수와 도함수는 [[derivative|미분계수와 도함수]]의 것이며, $2$번 미분가능과 한 점에서의 값 $\varphi''(t)$는 [[higher-derivative|고계 도함수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}$는 함수이다.

**헤세 행렬.** $p \in U$이고 모든 $\ell, m \in \{1, \dots, n\}$에서 $\partial_m \partial_\ell g(p)$가 있다고 하자. 각 $(\ell, m) \in \{1, \dots, n\} \times \{1, \dots, n\}$에 실수 $\partial_m \partial_\ell g(p)$가 하나씩 정해지므로 [[real-function-space|(G)]]에 의해 $(\ell, m)$ 성분이 $\partial_m \partial_\ell g(p)$인 $n \times n$ 행렬이 있다. 이 행렬을 $g$의 $p$에서의 **헤세 행렬**(Hessian matrix)이라 하고 $\operatorname{Hess} g(p)$로 쓴다. 곧 $\operatorname{Hess} g(p)$의 $\ell$번째 행은 $\ell$번째 편도함수 $\partial_\ell g$를 다시 $1, \dots, n$번째 변수로 편미분한 값들이다. 이계 편도함수 가운데 하나라도 $p$에서 없으면 이 기호를 쓰지 않는다.

다음이 성립한다.

1. (연속미분가능으로 판정) $g$가 $U$ 위에서 두 번 연속미분가능한 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) $g$는 연속미분가능하다. 따라서 모든 $\ell$에서 $U$의 모든 점에서 $\partial_\ell g$가 있다.
   - (ii) 모든 $\ell \in \{1, \dots, n\}$에서 함수 $\partial_\ell g : U \to \mathbb{R}$가 연속미분가능하다.

   이때 모든 $x \in U$와 $\ell, m$에서 함수 $\partial_\ell g : U \to \mathbb{R}$의 $m$번째 편도함수의 $x$에서의 값은 $\partial_m \partial_\ell g(x)$이다.
2. (대칭) $g$가 $U$ 위에서 두 번 연속미분가능하면 모든 $x \in U$에서 $\operatorname{Hess} g(x)$가 있고 대칭행렬이다.
3. (점에 따른 연속)
   - (i) $A$, $B$가 $n \times n$ 행렬이면 모든 $h \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\bigl| q_A(h) - q_B(h) \bigr| \\
     &\quad \le \lVert T_A - T_B \rVert_{\mathrm{op}} \lVert h \rVert^2
     \end{aligned}
     $$
     이다.
   - (ii) $g$가 $U$ 위에서 두 번 연속미분가능하면, $x \in U$에서의 값이 $T_{\operatorname{Hess} g(x)}$인 함수 $U \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이다.
   - (iii) $g$가 $U$ 위에서 두 번 연속미분가능하고 $p \in U$이면, 모든 양수 $\varepsilon$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in \mathbb{R}^n$과 모든 $h \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\bigl| q_{\operatorname{Hess} g(x)}(h) - q_{\operatorname{Hess} g(p)}(h) \bigr| \\
     &\quad \le \varepsilon \lVert h \rVert^2
     \end{aligned}
     $$
     이다. 이런 $x$는 $U$의 원소이다.
4. (직선 위의 함수) $g$가 $U$ 위에서 두 번 연속미분가능하고, $a, h \in \mathbb{R}^n$이며, $I$가 구간이고 모든 $t \in I$에서 $a + th \in U$라 하자. $\varphi(t) = g(a + th)$로 정한 실함수 $\varphi : I \to \mathbb{R}$에 대하여 다음이 성립한다. $t$가 $I$의 끝점이어도 된다.
   - (i) $\varphi$는 미분가능한 함수이고, 모든 $t \in I$에서
     $$
     \begin{aligned}
     \varphi'(t) &= \partial_1 g(a + th)\, h_1 + \cdots \\
     &\quad + \partial_n g(a + th)\, h_n
     \end{aligned}
     $$
     이다. 오른쪽은 $j$번째 항이 $\partial_j g(a + th)\, h_j$인 길이 $n$인 실수의 열의 합이다.
   - (ii) $\varphi'$은 미분가능한 함수이고, 모든 $t \in I$에서 $\varphi''(t) = q_{\operatorname{Hess} g(a + th)}(h)$이다. 따라서 $\varphi$는 $2$번 미분가능하고, $\varphi$와 $\varphi'$은 연속함수이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric, and its subsets carry the subspace metric. Open sets and open balls $B(p, r)$ are the usual ones. The partial derivatives $\partial_j g$ are as in the entry on partial and directional derivatives; the second-order partial derivatives $\partial_m \partial_\ell g$, the phrase "$\partial_m \partial_\ell g(p)$ exists" and twice continuous differentiability are as in the entry on second-order partial derivatives; continuous differentiability of real-valued functions is as in the entry on continuously differentiable maps. Matrices and their $(\ell, m)$ entries, symmetric matrices, and the quadratic form $q_A$ are as in linear algebra; $T_A$ is the linear map given by the matrix $A$, $\lVert \cdot \rVert_{\mathrm{op}}$ is the operator norm, and $L(\mathbb{R}^n, \mathbb{R}^n)$ carries the operator-norm metric $d_{\mathrm{op}}$. Continuity is in the topological sense. Intervals, differentiability of real functions, differentiable functions and derivatives are as in elementary analysis, and being $2$ times differentiable and the value $\varphi''(t)$ are as in the entry on higher derivatives. Below, $U$ is an open subset of $\mathbb{R}^n$ and $g : U \to \mathbb{R}$ is a function.

**Hessian matrix.** Let $p \in U$ and suppose that $\partial_m \partial_\ell g(p)$ exists for all $\ell, m \in \{1, \dots, n\}$. Since a real number $\partial_m \partial_\ell g(p)$ is determined for each $(\ell, m) \in \{1, \dots, n\} \times \{1, \dots, n\}$, property (G) gives an $n \times n$ matrix whose $(\ell, m)$ entry is $\partial_m \partial_\ell g(p)$. This matrix is called the **Hessian matrix** of $g$ at $p$ and is written $\operatorname{Hess} g(p)$. Thus the $\ell$th row of $\operatorname{Hess} g(p)$ consists of the values obtained by differentiating the $\ell$th partial derivative $\partial_\ell g$ once more with respect to the $1$st, …, $n$th variables. If even one of the second-order partial derivatives fails to exist at $p$, this symbol is not used.

The following hold.

1. (Criterion by continuous differentiability) $g$ is twice continuously differentiable on $U$ exactly when both of the following hold.
   - (i) $g$ is continuously differentiable. Consequently, for every $\ell$, $\partial_\ell g$ exists at every point of $U$.
   - (ii) For every $\ell \in \{1, \dots, n\}$, the function $\partial_\ell g : U \to \mathbb{R}$ is continuously differentiable.

   In this case, for all $x \in U$ and all $\ell, m$, the value at $x$ of the $m$th partial derivative of the function $\partial_\ell g : U \to \mathbb{R}$ is $\partial_m \partial_\ell g(x)$.
2. (Symmetry) If $g$ is twice continuously differentiable on $U$, then $\operatorname{Hess} g(x)$ exists and is a symmetric matrix for every $x \in U$.
3. (Continuity in the point)
   - (i) If $A$, $B$ are $n \times n$ matrices, then for every $h \in \mathbb{R}^n$
     $$
     \begin{aligned}
     &\bigl| q_A(h) - q_B(h) \bigr| \\
     &\quad \le \lVert T_A - T_B \rVert_{\mathrm{op}} \lVert h \rVert^2.
     \end{aligned}
     $$
   - (ii) If $g$ is twice continuously differentiable on $U$, then the function $U \to L(\mathbb{R}^n, \mathbb{R}^n)$ whose value at $x \in U$ is $T_{\operatorname{Hess} g(x)}$ is continuous.
   - (iii) If $g$ is twice continuously differentiable on $U$ and $p \in U$, then for every positive $\varepsilon$ there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that for all $x \in \mathbb{R}^n$ with $\lVert x - p \rVert < \delta$ and all $h \in \mathbb{R}^n$
     $$
     \begin{aligned}
     &\bigl| q_{\operatorname{Hess} g(x)}(h) - q_{\operatorname{Hess} g(p)}(h) \bigr| \\
     &\quad \le \varepsilon \lVert h \rVert^2.
     \end{aligned}
     $$
     Such an $x$ belongs to $U$.
4. (Functions along a line) Suppose $g$ is twice continuously differentiable on $U$, $a, h \in \mathbb{R}^n$, $I$ is an interval, and $a + th \in U$ for every $t \in I$. For the real function $\varphi : I \to \mathbb{R}$ defined by $\varphi(t) = g(a + th)$ the following hold; $t$ may be an endpoint of $I$.
   - (i) $\varphi$ is a differentiable function, and for every $t \in I$
     $$
     \begin{aligned}
     \varphi'(t) &= \partial_1 g(a + th)\, h_1 + \cdots \\
     &\quad + \partial_n g(a + th)\, h_n.
     \end{aligned}
     $$
     The right side is the sum of the length-$n$ sequence of reals whose $j$th term is $\partial_j g(a + th)\, h_j$.
   - (ii) $\varphi'$ is a differentiable function, and $\varphi''(t) = q_{\operatorname{Hess} g(a + th)}(h)$ for every $t \in I$. Hence $\varphi$ is $2$ times differentiable, and $\varphi$ and $\varphi'$ are continuous functions.
:::

## 직관

한 변수 함수에서 이계도함수는 그래프가 얼마나 휘었는지를 재는 수 하나입니다. 변수가 $n$개이면 편미분하는 두 변수를 고르는 방법이 $n \times n$가지이므로 이계 편도함수도 그만큼 있고, 헤세 행렬은 그것들을 한 표에 모은 것입니다. 표의 $\ell$번째 줄은 "$\ell$번째 변수 방향의 기울기 $\partial_\ell g$가 각 방향으로 얼마나 빨리 바뀌는가"를 적은 줄입니다.

이 표가 쓸모 있는 까닭은 (4)에 있습니다. $g$가 두 번 연속미분가능할 때 점 $a$에서 방향 $h$로 곧게 걸어가며 높이 $g$를 재면 한 변수 함수 $\varphi$가 되는데, 그 이계도함수는 표 $\operatorname{Hess} g(a + th)$로 만든 이차형식에 $h$를 넣은 값입니다. 곧 어느 방향으로 걷든 그 방향의 휨은 이 표 하나로 계산됩니다. 비유에서 "걷는 방향"이 $h$이고 "그 방향의 휨"이 $\varphi''(t)$입니다. $h = 0$이면 걷지 않으므로 $\varphi$는 상수이고 휨도 $q_A(0) = 0$입니다.

$g$가 두 번 연속미분가능하면 혼합 편도함수의 대칭 때문에 표는 대각선에 대해 대칭이고((2)), 이계 편도함수가 연속이므로 점을 조금 옮겨도 이차형식의 값이 $\lVert h \rVert^2$의 작은 배수 이상 바뀌지 않습니다((3)). 이 단원의 이계 테일러 정리는 (3)과 (4)를, 이계 판정법은 (2)와 (4)를 씁니다. 이계 편도함수가 모두 있어도 연속이 아니면 표가 대칭이 아닐 수 있다는 것은 아래 반례가 보여 줍니다.

## 성질의 증명

:::proof
"이계 (n)"은 [[second-partial-derivatives|이계 편도함수]]의 번호, "연속미분 (n)"은 [[continuously-differentiable-map|연속미분가능한 사상]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1).** $\ell \in \{1, \dots, n\}$을 하나 잡는다. $U$의 모든 점에서 $\partial_\ell g$가 있으면, 이계 편도함수의 정의를 $V = U$로 읽어, $x \in U$에서 함수 $\partial_\ell g : U \to \mathbb{R}$의 $m$번째 편도함수가 있는 것은 정확히 $\partial_m \partial_\ell g(x)$가 있을 때이고, 그 값이 $\partial_m \partial_\ell g(x)$이다(이계 (1)에 의해 $V$를 어떻게 잡든 같다). 이것이 진술의 끝 문장이다. 따라서 $U$의 모든 점에서 $\partial_\ell g$가 있을 때, "함수 $\partial_\ell g : U \to \mathbb{R}$의 모든 편도함수가 $U$의 모든 점에서 있고 연속이다"는 정확히 "모든 $m$에서 $\partial_m \partial_\ell g$가 $U$의 모든 점에서 있고 함수 $\partial_m \partial_\ell g : U \to \mathbb{R}$가 연속이다"와 같다. (가)

$g$가 두 번 연속미분가능하다고 하자. 정의에 의해 모든 $\ell$에서 $\partial_\ell g$가 $U$의 모든 점에서 있고 함수 $\partial_\ell g$가 연속이므로, 연속미분 (1)의 실숫값 함수의 판정에 의해 $g$는 연속미분가능하다. 또 정의에 의해 모든 $\ell$, $m$에서 $\partial_m \partial_\ell g : U \to \mathbb{R}$가 있고 연속이므로, (가)와 연속미분 (1)에 의해 함수 $\partial_\ell g : U \to \mathbb{R}$는 연속미분가능하다.

거꾸로 (i)과 (ii)가 성립한다고 하자. 연속미분 (1)에 의해 모든 $\ell$에서 $\partial_\ell g$가 $U$의 모든 점에서 있고 함수 $\partial_\ell g$가 연속이며, 연속미분 (3)에 의해 $g$는 연속이다. (ii)와 연속미분 (1)에 의해 함수 $\partial_\ell g : U \to \mathbb{R}$의 모든 편도함수가 $U$의 모든 점에서 있고 연속이므로, (가)에 의해 모든 $\partial_m \partial_\ell g$가 $U$의 모든 점에서 있고 연속이다. 두 번 연속미분가능의 정의의 조건이 모두 성립한다.

**(2).** $g$가 두 번 연속미분가능하면 정의에 의해 모든 $x \in U$와 $\ell$, $m$에서 $\partial_m \partial_\ell g(x)$가 있으므로 $A = \operatorname{Hess} g(x)$가 있다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $A$의 $(\ell, m)$ 성분 $\partial_m \partial_\ell g(x)$는 $(m, \ell)$ 성분 $\partial_\ell \partial_m g(x)$와 같다. [[transpose|전치행렬]]의 정의에 의해 $A^T$의 $(\ell, m)$ 성분은 $A$의 $(m, \ell)$ 성분이므로 $A^T$와 $A$는 모든 성분이 같고, [[matrix|행렬]]의 같음에 의해 $A^T = A$이다. 곧 $A$는 대칭행렬이다.

**(3).** (i) $h \in \mathbb{R}^n$이라 하자. $q_A$의 정의와 [[matrix-of-a-linear-map|선형사상의 행렬]]의 $T_A$의 정의에 의해 $q_A(h) = \langle Ah, h \rangle = \langle T_A h, h \rangle$이고 $q_B(h) = \langle T_B h, h \rangle$이다. [[inner-product-space|내적]]의 (2)와 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 연산의 정의에 의해
$$
\begin{aligned}
q_A(h) - q_B(h) &= \langle T_A h - T_B h, h \rangle \\
&= \langle (T_A - T_B)h, h \rangle
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 이 수의 절댓값은 $\lVert (T_A - T_B)h \rVert \lVert h \rVert$ 이하이고, [[operator-norm|선형사상의 연산자 노름]]의 (2)에 의해 $\lVert (T_A - T_B)h \rVert \le \lVert T_A - T_B \rVert_{\mathrm{op}} \lVert h \rVert$이다. 노름의 (1)에 의해 $0 \le \lVert h \rVert$이므로 순서 (4)의 (iii)으로 양변에 $\lVert h \rVert$를 곱하고, 순서 (1)의 (v)로 두 부등식을 잇는다. [[power-of-a-real-number|실수의 거듭제곱]]에 의해 $\lVert h \rVert \lVert h \rVert = \lVert h \rVert^2$이다.

(ii) $F(x) = T_{\operatorname{Hess} g(x)}$로 둔다. 선형사상의 행렬의 (2)에 의해 $[F(x)] = \operatorname{Hess} g(x)$이므로, [[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 $(\ell, m)$ 성분 함수 $F_{\ell, m}$은 $x$에서의 값이 $\partial_m \partial_\ell g(x)$인 함수, 곧 $\partial_m \partial_\ell g : U \to \mathbb{R}$이다. 두 번 연속미분가능의 정의에 의해 이 함수들은 모두 연속이므로, 그 항목의 (2)에 의해 $F$는 연속이다. 여기서 $U$에는 부분공간 거리를 주었다.

(iii) $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있다. (ii)의 $F$는 $p$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta'$이 있어, $\lVert x - p \rVert < \delta'$인 모든 $x \in U$에서 $d_{\mathrm{op}}(F(p), F(x)) < \varepsilon$이다. 유클리드 거리는 $d(x, p) = \lVert x - p \rVert$이다([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]). $\delta = \min\{\rho, \delta'\}$로 두면 [[absolute-value|절댓값]]의 (10)에 의해 $\delta$는 $\rho$이거나 $\delta'$이므로 양수이고, $\delta \le \rho$, $\delta \le \delta'$이다. $\lVert x - p \rVert < \delta$이면 $x \in B(p, \delta) \subseteq B(p, \rho) \subseteq U$이므로 $B(p, \delta) \subseteq U$이고 $x$는 $U$의 원소이다. 또 $\lVert x - p \rVert < \delta'$이므로, [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)와 거리의 대칭에 의해 $\lVert F(x) - F(p) \rVert_{\mathrm{op}} = d_{\mathrm{op}}(F(x), F(p)) < \varepsilon$이다. (i)을 $A = \operatorname{Hess} g(x)$, $B = \operatorname{Hess} g(p)$에 쓰면 $T_A - T_B = F(x) - F(p)$이고, $0 \le \lVert h \rVert^2$(순서 (5)의 (iii))이므로 순서 (4)의 (iii)과 (1)의 (v)에 의해 결론의 부등식이 성립한다.

**(4).** $\gamma(s) = a + sh$로 정한 곡선 $\gamma : I \to \mathbb{R}^n$은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 모든 $s \in I$에서 미분가능하고 $\gamma'(s) = h$이며, 가정에 의해 값이 모두 $U$에 든다.

$x \in U$에서 $w(x) = (\partial_1 g(x), \dots, \partial_n g(x)) \in \mathbb{R}^n$으로 둔다. 두 번 연속미분가능의 정의에 의해 모든 $j$에서 $\partial_j g$는 $U$의 모든 점에서 있고 연속이므로, [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)을 $V = U$로 쓰면 $g$는 모든 $x \in U$에서 미분가능하고 그 벡터는 $w(x)$이다. 마찬가지로 $j \in \{1, \dots, n\}$을 잡으면, (1)과 그 끝 문장에 의해 함수 $\partial_j g : U \to \mathbb{R}$의 $m$번째 편도함수는 $U$의 모든 점에서 있고 $\partial_m \partial_j g$와 같으며 연속이므로, 같은 항목의 (1)에 의해 $\partial_j g$는 모든 $x \in U$에서 미분가능하고 그 벡터는 $b_j(x) = (\partial_1 \partial_j g(x), \dots, \partial_n \partial_j g(x))$이다. 여기서 $w$와 $b_j$는 이 증명 안의 이름이다.

(i) $t \in I$라 하자. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 $\gamma$와 $g$에 쓰면 $\varphi = g \circ \gamma$는 $t$에서 미분가능하고 $\varphi'(t) = \langle w(a + th), h \rangle$이다. [[standard-inner-product|표준내적]]의 정의에 의해 이것이 진술의 합이다. $t$는 끝점이어도 되므로(그 항목의 (1)) $\varphi$는 $I$에서 미분가능하다.

(ii) [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 성분 함수의 정의에 의해, $j$번째 성분 함수가 $\zeta_j(s) = \partial_j g(a + sh)$인 곡선 $\zeta : I \to \mathbb{R}^n$이 있다. 곧 $\zeta(s) = w(a + sh)$이다. $t \in I$이면 곡선을 따른 연쇄법칙의 (2)를 $\gamma$와 $\partial_j g$에 써서 $\zeta_j$는 $t$에서 미분가능하고
$$
\begin{aligned}
\zeta_j'(t) &= \langle b_j(a + th), h \rangle \\
&= \partial_1 \partial_j g(a + th)\, h_1 + \cdots \\
&\qquad + \partial_n \partial_j g(a + th)\, h_n
\end{aligned}
$$
이다. $A = \operatorname{Hess} g(a + th)$의 $(j, m)$ 성분은 $\partial_m \partial_j g(a + th)$이므로, [[quadratic-form|쌍선형 형식과 이차형식]]의 (1)의 $(Ax)_j$의 식에 의해 이것은 $(Ah)_j$이다. 곡선의 미분의 정의에 의해 $\zeta$는 $t$에서 미분가능하고 $\zeta'(t) = Ah$이다.

$\eta : I \to \mathbb{R}^n$을 값이 늘 $h$인 상수 곡선이라 하면 곡선의 미분과 평균값 부등식의 (4)에 의해 $\eta'(t) = 0_{\mathbb{R}^n}$이다. (i)에 의해 모든 $s \in I$에서 $\varphi'(s) = \langle \zeta(s), \eta(s) \rangle$이므로 함수 $\varphi'$은 곡선의 내적 $\langle \zeta, \eta \rangle$과 같다. 같은 항목의 (3)에 의해 $\varphi'$은 $t$에서 미분가능하고
$$
\begin{aligned}
(\varphi')'(t) &= \langle \zeta'(t), h \rangle + \langle \zeta(t), 0_{\mathbb{R}^n} \rangle \\
&= \langle Ah, h \rangle + 0 = q_A(h)
\end{aligned}
$$
이다(내적의 (2), [[real-number-arithmetic]]의 (K4)). 따라서 $\varphi'$은 미분가능한 함수이고, [[higher-derivative|고계 도함수]]의 (3)에 의해 $\varphi''(t) = (\varphi')'(t) = q_{\operatorname{Hess} g(a + th)}(h)$이다. 같은 항목의 (1)에 의해 $\varphi$는 $1$번 미분가능하고 $\varphi^{(1)} = \varphi'$이며 이것이 미분가능한 함수이므로, 같은 항목의 (2)에 의해 $\varphi$는 $2$번 미분가능하다. [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $\varphi$와 $\varphi'$은 연속함수이다.
:::

## 예시와 반례

:::example[직선을 따라 이차형식으로 이계도함수 구하기]
$g(x) = x_1 x_1 x_2 + x_2 x_2 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 봅니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 $x$에서 $\partial_1 g(x) = 2x_1 x_2$, $\partial_2 g(x) = x_1^2 + 3x_2^2$입니다. 이 두 함수도 좌표 함수의 곱과 합이므로, [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)에 의해 $g$, $\partial_1 g$, $\partial_2 g$는 모두 연속미분가능하고 (1)에 의해 $g$는 두 번 연속미분가능합니다. 같은 방법으로 $\partial_1 \partial_1 g(x) = 2x_2$, $\partial_2 \partial_1 g(x) = 2x_1$, $\partial_1 \partial_2 g(x) = 2x_1$, $\partial_2 \partial_2 g(x) = 6x_2$이므로
$$
\operatorname{Hess} g(1, 1) = \begin{pmatrix} 2 & 2 \\ 2 & 6 \end{pmatrix}
$$
이고, (2)대로 대칭입니다.

$a = (1, 1)$, $h = (1, -1)$로 두면 $\varphi(t) = g(1 + t, 1 - t) = (1 + t)^2(1 - t) + (1 - t)^3$입니다. (4)의 (ii)에 의해 $\varphi''(0) = q_A(h)$이고, $Ah = (2 - 2,\ 2 - 6) = (0, -4)$이므로 $q_A(h) = 0 \cdot 1 + (-4)(-1) = 4$입니다. 직접 전개해도 $\varphi(t) = (1 - t)\bigl((1 + t)^2 + (1 - t)^2\bigr) = (1 - t)(2 + 2t^2) = 2 - 2t + 2t^2 - 2t^3$이므로 $\varphi''(t) = 4 - 12t$이고 $\varphi''(0) = 4$입니다.
:::

:::counterexample[이계 편도함수가 모두 있지만 대칭이 아닌 헤세 행렬]
[[mixed-partials-not-symmetric-example|혼합 편도함수가 다른 예]]의 함수 $g : \mathbb{R}^2 \to \mathbb{R}$는 원점에서 네 이계 편도함수가 모두 있고 헤세 행렬이 대칭이 아닙니다. 그 항목의 (1)의 식에 $x_2 = 0$을 넣으면 $s \ne 0$일 때 $\partial_1 g(se_1) = 0$이고, $\partial_1 g(0) = 0$이므로 함수 $\partial_1 g$는 가로축 위에서 값이 늘 $0$입니다. 따라서 $t$에서의 값이 $\partial_1 g(te_1)$인 선 위의 함수가 상수함수이고 $\partial_1 \partial_1 g(0) = 0$입니다([[derivative|미분계수와 도함수]]의 (1)). 같은 식에 $x_1 = 0$을 넣으면 $\partial_2 g(se_2) = 0$이어서 $\partial_2 \partial_2 g(0) = 0$입니다. 그 항목의 (2)에 의해 $\partial_2 \partial_1 g(0) = 0$, $\partial_1 \partial_2 g(0) = 1$이므로
$$
\operatorname{Hess} g(0) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$
이고, $(1, 2)$ 성분과 $(2, 1)$ 성분이 다릅니다. 그 항목의 (3)에 의해 이 $g$의 혼합 편도함수는 원점에서 연속이 아니므로 $g$는 두 번 연속미분가능하지 않고, (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[$g(x) = x_1 x_1 + 4x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$의 헤세 행렬은?]
모든 $x$에서 $\partial_1 g(x) = 2x_1 + 4x_2$, $\partial_2 g(x) = 4x_1$이므로 $\partial_1 \partial_1 g = 2$, $\partial_2 \partial_1 g = 4$, $\partial_1 \partial_2 g = 4$, $\partial_2 \partial_2 g = 0$입니다. 따라서 모든 점에서 $\operatorname{Hess} g(x) = \begin{pmatrix} 2 & 4 \\ 4 & 0 \end{pmatrix}$이고, 점에 따라 바뀌지 않습니다.
:::

:::check[$g$가 두 번 연속미분가능하고 $h = 0$이면 (4)의 $\varphi''$은 무엇인가?]
$h = 0$이면 $\varphi(t) = g(a)$가 상수이므로 $\varphi'' = 0$이고, (4)의 (ii)도 [[quadratic-form|쌍선형 형식과 이차형식]]의 (3)에 의해 $q_A(0) = 0$을 줍니다. 두 답이 맞습니다.
:::
