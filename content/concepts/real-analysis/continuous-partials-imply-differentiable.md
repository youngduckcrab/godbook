---
title: 편도함수가 연속이면 미분가능
title_en: Continuous Partial Derivatives Imply Differentiability
aliases: [편도함수의 연속과 전미분가능, continuous partials imply differentiable]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수가 점 p 를 품는 열린집합의 모든 점에서 모든 편도함수를 갖고 그 편도함수들이 p 에서 연속이면, 함수는 p 에서 전미분가능하고 그 벡터는 편도함수를 성분으로 갖는다. ℝᵐ 값 사상도 성분마다 같고, 열린집합 전체에서 모든 편도함수가 있고 연속이면 사상은 미분가능하고 전미분은 연산자 노름 거리에 대해 연속이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, mathematical-induction, interval, limit-of-a-function, derivative, differentiable-implies-continuous, mean-value-theorem, real-function-space, vector-space, standard-basis, inner-product-space, standard-inner-product, norm-in-inner-product-space, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm, operator-norm-properties, continuity-into-linear-maps, total-derivative, differentiation-rules-in-rn, partial-derivative, jacobian-matrix, partial-derivatives-without-differentiability]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Theorem 5.3.10 과 그 뒤 문단, Example 5.3.8, Example 5.3.9, trench_real_analysis.tex:23280–23436; 연습문제 5.3.17, 5.3.20, tex:23886–23890, 23923–23941; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.4 와 그 뒤 문단, tex:27461–27479; 연습문제 6.2.13, tex:28047–28058"
    checked: original
    note: "(1)은 출처 Theorem 5.3.10(tex:23280: 실숫값 함수의 편도함수가 X_0 의 근방에서 있고 X_0 에서 연속이면 f 는 X_0 에서 미분가능하다)과 같고, 증명도 출처의 길(X_0 에서 한 좌표씩 바꾼 점들로 잇고 각 단계에 1변수 평균값 정리)을 따른다. 출처는 'Our assumptions imply that there is a δ > 0 such that' 이라고 적어 모든 j 에서 '|f_{x_j}(X) − f_{x_j}(X_0)| < ε if |X − X_0| < δ' 인 δ 하나를 잡는다(tex:23288–23298). 이 항목은 편도함수들을 성분으로 하는 사상의 연속(ℝᵐ 값 함수의 연속 (1))으로 δ 하나를 얻는다. 출처는 차의 합을 Σ 로 쓰고 끝에서 Σ|x_j − x_{j0}| ≤ n|X − X_0| 로 어림한다. 이 항목은 Σ 를 쓰지 않고 오차를 j 에 대한 귀납으로 어림하며, 점들이 공 안에 든다는 것을 성분의 어림으로 따로 보인다. 출처 증명의 'X = (x_1, x_, …, x_n)'(tex:23299)은 x_2 의 오식이다. (2)는 출처 Theorem 6.2.4(tex:27461: 사상의 모든 편도함수가 근방에서 있고 X_0 에서 연속이면 미분가능)와 같다. 출처는 Theorem 5.3.10 뒤(tex:23361)와 Theorem 6.2.4 뒤(tex:27473)에서 '연속미분가능'을 편도함수가 연속인 열린집합에 포함된 집합 위의 성질로 정의한다. 출처 연습문제 5.3.17(tex:23886)은 n = 2 에서 한 편도함수만 근방에서 연속이고 다른 하나는 그 점에서 있기만 해도 미분가능함을 보이라고 한다. 출처 Example 5.3.9(tex:23385)와 연습문제 5.3.20(tex:23923)은 sin 을 써서 편도함수가 연속이 아니어도 미분가능한 함수를 든다. 출처 Example 5.3.8(tex:23368)은 유리식 함수 (x² + y²)/(x − y) 의 편도함수가 x ≠ y 에서 연속이므로 그 집합에서 연속미분가능하다고 적는다. 확인 질문 '$f(x) = (x_1 x_2,\\ x_1 + x_2 x_2 x_2)$로 정한 $f : \\mathbb{R}^2 \\to \\mathbb{R}^2$에 (3)을 쓰면 $[Df(x)]$는?'은 출처 연습문제 6.2.13(tex:28047: 주어진 사상의 F′ 을 구하라)과 같은 종류의 계산이다."
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.2소절 Continuously differentiable functions, Proposition 8.4.6 과 그 증명 (p.48–49); 8.4.3소절 연습문제 8.4.1, 8.4.2, 8.4.9 (p.50)"
    checked: original
    note: "(3)은 출처 Proposition 8.4.6(p.48: f 가 연속미분가능한 것은 정확히 모든 ∂f_k/∂x_j 가 있고 연속일 때)의 거꾸로 방향과 같다. 출처는 그 방향을 n 에 대한 귀납으로 증명하고, ℝ^{n−1} 을 x_n = 0 인 ℝⁿ 의 부분집합과 같은 것으로 보며, 바탕 n = 1 은 연습문제 8.4.9 로 둔다. 출처의 증명은 'By continuity of the partial derivatives, suppose δ is small enough so that |∂f_k/∂x_n(p + h) − ∂f_k/∂x_n(p)| < ε for all k and all h ∈ ℝⁿ with ‖h‖ < δ' 라고 적어 k 마다의 δ 와 귀납 가정의 δ 를 하나로 잡고, 그 증명에 B(p, δ) ⊂ U 라는 조건은 적혀 있지 않다. 이 항목은 귀납과 그 동일시를 쓰지 않고 출처 Trench 의 길로 증명한다. 반례 '원점에서 첫째 편도함수가 연속이 아닌 함수'는 출처 연습문제 8.4.2(p.50: 연습문제 8.3.5 의 xy/(x² + y²) 의 편도함수를 모든 점에서 구하고 그것이 연속이 아님을 보여라)와 같은 발상이다. 출처 연습문제 8.4.1(p.50)은 sin 을 써서 원점에서 미분가능하지만 연속미분가능하지 않은 함수를 든다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$를, $\mathbb{R}$에는 보통 거리를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (1), (3))를 주고, $L(\mathbb{R}^n, \mathbb{R}^m)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 연산자 노름 거리를 준다. 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 미분가능, 전미분 $Df(p)$, 실숫값 함수 $g$에 대한 $ge_1$과 그 벡터는 [[total-derivative|전미분]]의 것이고, 성분 함수 $f_k$, 편도함수 $\partial_j g$, $\partial_j f_k$, $\partial_j f$와 "$A$의 모든 점에서 $\partial_j g$가 있다"는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $p \in U$, $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}$이다.

1. (실숫값 함수, 한 점에서) $V \subseteq U$가 열린집합이고 $p \in V$이며, 모든 $j \in \{1, \dots, n\}$에서 $V$의 모든 점에서 $\partial_j g$가 있고 함수 $\partial_j g : V \to \mathbb{R}$가 $p$에서 연속이라 하자. 그러면 $g$는 $p$에서 미분가능하고 그 벡터는 $(\partial_1 g(p), \dots, \partial_n g(p))$이다.
2. (사상, 한 점에서) $V \subseteq U$가 열린집합이고 $p \in V$이며, 모든 $k \in \{1, \dots, m\}$와 $j \in \{1, \dots, n\}$에서 $V$의 모든 점에서 $\partial_j f_k$가 있고 함수 $\partial_j f_k : V \to \mathbb{R}$가 $p$에서 연속이라 하자. 이것은 모든 $j$에서 $V$의 모든 점에서 $\partial_j f$가 있고 함수 $\partial_j f : V \to \mathbb{R}^m$이 $p$에서 연속이라는 것과 같다. 그러면 $f$는 $p$에서 미분가능하고, $[Df(p)]$의 $(k, j)$ 성분은 $\partial_j f_k(p)$이다.
3. (열린집합 위에서) 모든 $k$와 $j$에서 $U$의 모든 점에서 $\partial_j f_k$가 있고 함수 $\partial_j f_k : U \to \mathbb{R}$가 연속이라 하자. 그러면 $f$는 $U$에서 미분가능하고, 전미분 $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$은 연속이다. 특히 모든 $j$에서 $U$의 모든 점에서 $\partial_j g$가 있고 $\partial_j g : U \to \mathbb{R}$가 연속이면, $g$는 $U$에서 미분가능하고 $D(ge_1) : U \to L(\mathbb{R}^n, \mathbb{R}^1)$은 연속이다.
:::

:::english
$m$ and $n$ are natural numbers. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric $d$, $\mathbb{R}$ the standard metric, subsets the subspace metric, and $L(\mathbb{R}^n, \mathbb{R}^m)$ the operator norm metric of (4) in the entry on properties of the operator norm. Continuity and "continuous at $p$" are as in the entry on continuous maps between topological spaces. Differentiability, the total derivative $Df(p)$, and for a real-valued function $g$ the map $ge_1$ and its vector are as in the total derivative entry, and the component functions $f_k$, the partial derivatives $\partial_j g$, $\partial_j f_k$, $\partial_j f$, and "$\partial_j g$ exists at every point of $A$" are as in the entry on partial and directional derivatives. Below, $U$ is an open subset of $\mathbb{R}^n$, $p \in U$, $f : U \to \mathbb{R}^m$ and $g : U \to \mathbb{R}$.

1. (Real-valued functions, at a point) Let $V \subseteq U$ be open with $p \in V$, and suppose that for every $j \in \{1, \dots, n\}$, $\partial_j g$ exists at every point of $V$ and the function $\partial_j g : V \to \mathbb{R}$ is continuous at $p$. Then $g$ is differentiable at $p$, and its vector is $(\partial_1 g(p), \dots, \partial_n g(p))$.
2. (Maps, at a point) Let $V \subseteq U$ be open with $p \in V$, and suppose that for every $k \in \{1, \dots, m\}$ and $j \in \{1, \dots, n\}$, $\partial_j f_k$ exists at every point of $V$ and the function $\partial_j f_k : V \to \mathbb{R}$ is continuous at $p$. This is the same as saying that for every $j$, $\partial_j f$ exists at every point of $V$ and the function $\partial_j f : V \to \mathbb{R}^m$ is continuous at $p$. Then $f$ is differentiable at $p$, and the $(k, j)$ entry of $[Df(p)]$ is $\partial_j f_k(p)$.
3. (On an open set) Suppose that for every $k$ and $j$, $\partial_j f_k$ exists at every point of $U$ and the function $\partial_j f_k : U \to \mathbb{R}$ is continuous. Then $f$ is differentiable on $U$, and the total derivative $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$ is continuous. In particular, if for every $j$, $\partial_j g$ exists at every point of $U$ and $\partial_j g : U \to \mathbb{R}$ is continuous, then $g$ is differentiable on $U$ and $D(ge_1) : U \to L(\mathbb{R}^n, \mathbb{R}^1)$ is continuous.
:::

## 직관

[[partial-derivatives-without-differentiability|방향 미분계수가 모두 있어도 미분가능하지 않은 예]]에서 보았듯이, 한 점에서 편도함수가 있다는 것만으로는 그 점 둘레를 선형사상으로 어림할 수 있다는 보장이 없습니다. 이 정리는 편도함수가 그 점 둘레에서도 있고 그 점에서 크게 흔들리지 않으면 어림이 된다고 말합니다.

비유로, 지도 위의 점 $p$에서 $p + h$로 가는 길을 동쪽으로 $h_1$만큼, 이어서 북쪽으로 $h_2$만큼 가는 계단 모양의 길로 바꾼다고 해 봅시다. 길의 각 토막은 좌표 하나만 움직이므로 그 토막의 높이 변화는 한 변수 함수의 평균값 정리에 의해 토막 어딘가에서의 편도함수와 토막 길이의 곱입니다. 그 "어딘가"는 $p$ 가까이에 있으므로, 편도함수가 $p$에서 연속이면 그 값은 $p$에서의 편도함수와 거의 같고, 토막마다의 오차를 더해도 $\lVert h \rVert$에 비해 작습니다. 계단의 토막이 좌표축에 나란한 것이 편도함수에 해당하고, 토막 위의 점이 $p$ 가까이에 머문다는 것이 연속을 쓰는 곳입니다.

증명은 연속이라는 가정을 $p$ 한 점에서만 씁니다. 편도함수가 $V$의 모든 점에서 있어야 하는 까닭은 토막 위의 모든 점에서 한 변수 함수가 미분가능해야 평균값 정리를 쓸 수 있기 때문입니다.

## 증명

:::idea
$p$에서 $p + h$까지 좌표를 하나씩 바꾸는 점들을 잇고, 각 토막에 1변수 평균값 정리를 쓴다. 토막 위의 점은 $p$ 가까이에 있으므로 편도함수의 연속으로 토막마다의 오차가 $\varepsilon n^{-1}\lVert h \rVert$ 이하이고, 토막의 개수 $n$에 대한 귀납으로 오차를 더한다.
:::

:::hint
$j$번째 토막의 끝점은 $p$에 $h$의 처음 $j$개 성분만 남긴 벡터를 더한 점입니다. 그 점의 각 성분이 $p$의 성분과 얼마나 다른지 보면 공 안에 드는지 알 수 있습니다.
:::

:::hint
편도함수들을 성분으로 하는 사상 $V \to \mathbb{R}^n$이 $p$에서 연속이면 $\delta$ 하나로 모든 $j$를 함께 다룰 수 있습니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]]의 번호, "절댓값 (n)"은 [[absolute-value]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "성분 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic]]의 것이고, 벡터의 계산은 [[vector-space|벡터공간]]의 (V…)로 한다. $\mathbb{R}^n$의 원소는 각 자리의 값으로 정해지고 덧셈과 스칼라배는 자리마다 한다([[real-function-space|실숫값 함수의 공간]]). 거리공간의 함수가 한 점에서 연속인 것은 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $\varepsilon$–$\delta$로 판정한다.

**(1).** $a = (\partial_1 g(p), \dots, \partial_n g(p)) \in \mathbb{R}^n$으로 둔다. 성분 연속의 머리말에 의해 $x \in V$에서의 값이 $(\partial_1 g(x), \dots, \partial_n g(x))$인 사상 $G : V \to \mathbb{R}^n$이 있고, 그 $j$번째 성분 함수는 $\partial_j g$이다. 가정과 성분 연속 (1)에 의해 $G$는 $p$에서 연속이다.

양수 $\varepsilon$을 잡고 $\eta = \varepsilon n^{-1}$로 둔다. $G$가 $p$에서 연속이므로 $x \in V$이고 $d(x, p) < \delta_1$이면 $\lVert G(x) - G(p) \rVert < \eta$인 양수 $\delta_1$이 있고, 유클리드 (3)의 (i)에 의해 그런 $x$에서는 모든 $j$에서

$$
|\partial_j g(x) - a_j| < \eta
$$

이다. $V$가 열린집합이므로 $B(p, \rho) \subseteq V$인 양수 $\rho$가 있다. $\delta = n^{-1}\min\{\delta_1, \rho\}$로 두고 $\lVert h \rVert < \delta$인 $h \in \mathbb{R}^n$을 잡는다.

$j \in \{0, 1, \dots, n\}$마다 $i \le j$인 자리에서의 값이 $h_i$이고 $i > j$인 자리에서의 값이 $0$인 $\mathbb{R}^n$의 원소를 $h^{[j]}$로 쓴다(대괄호 첨자는 번호일 뿐 거듭제곱이나 도함수가 아니다). 자리마다 비교하면 $h^{[0]} = 0_{\mathbb{R}^n}$, $h^{[n]} = h$이고, $j \ge 1$이면 $h^{[j]} = h^{[j-1]} + h_j e_j$이다($e_j$는 $j$번째 자리만 $1$인 [[standard-basis|표준기저]]의 원소).

*토막 위의 점.* $j \in \{1, \dots, n\}$이고 실수 $\tau$가 $|\tau| \le |h_j|$를 만족하면 $z = p + h^{[j-1]} + \tau e_j$는 $d(z, p) < \min\{\delta_1, \rho\}$를 만족한다. $z$와 $p$의 $i$번째 자리의 차는 $i < j$이면 $h_i$, $i = j$이면 $\tau$, $i > j$이면 $0$이다. 유클리드 (3)의 (i)과 (2)에 의해 $|h_i| \le d(h, 0_{\mathbb{R}^n}) = \lVert h \rVert < \delta$이므로 세 경우 모두 그 차의 절댓값은 $\delta$보다 작다(순서 (1)의 (v)). 유클리드 (3)의 (iii)에 의해 $d(z, p) < n\delta = \min\{\delta_1, \rho\}$이다. 따라서 $z \in B(p, \rho) \subseteq V$이고 $|\partial_j g(z) - a_j| < \eta$이다. 특히 $\tau = 0$과 $\tau = h_j$를 넣으면 모든 $j \in \{0, \dots, n\}$에서 $p + h^{[j]} \in V$이다($j = 0$이면 $p$ 자신).

*토막 하나의 오차.* $j \in \{1, \dots, n\}$이고 $q = p + h^{[j-1]}$로 둘 때

$$
\Delta_j = g(q + h_j e_j) - g(q) - a_j h_j
$$

에 대하여 $|\Delta_j| \le \eta \lVert h \rVert$임을 보인다. $h_j = 0$이면 $q + h_j e_j = q$이고 $\Delta_j = 0$이다((K9)). $h_j \ne 0$이면 $0$과 $h_j$ 가운데 작은 쪽을 $\sigma$, 큰 쪽을 $\sigma'$이라 하고 닫힌구간 $I = [\sigma, \sigma']$를 생각한다([[interval]]). $\tau \in I$이면 $|\tau| \le |h_j|$이므로(절댓값 (1), (7)) 위의 문단에 의해 $q + \tau e_j \in V \subseteq U$이고 $V$의 모든 점에서 $\partial_j g$가 있다. $\varphi(\tau) = g(q + \tau e_j)$로 정한 $\varphi : I \to \mathbb{R}$에 편도함수 (2)를 쓰면, $\varphi$는 $I$의 모든 점에서 미분가능하고 $\varphi'(\tau) = \partial_j g(q + \tau e_j)$이다. [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $\varphi$는 연속함수이므로, [[mean-value-theorem|평균값 정리]]에 의해 $\varphi(\sigma') - \varphi(\sigma) = \varphi'(c)(\sigma' - \sigma)$인 $c \in (\sigma, \sigma')$가 있다. $h_j > 0$이면 $\sigma = 0$, $\sigma' = h_j$이고, $h_j < 0$이면 $\sigma = h_j$, $\sigma' = 0$이므로 양변에 $-1$을 곱하면 된다((K9), (K12)). 어느 경우든

$$
\begin{gathered}
g(q + h_j e_j) - g(q) = \partial_j g(z)\, h_j, \\
z = q + c e_j
\end{gathered}
$$

이고 $|c| \le |h_j|$이다. 그래서 $\Delta_j = (\partial_j g(z) - a_j) h_j$((K3), (K12))이고, 절댓값 (4)와 위의 문단, 순서 (4)의 (iii)에 의해 $|\Delta_j| \le \eta |h_j| \le \eta \lVert h \rVert$이다.

*귀납.* $j \in \{0, \dots, n\}$에 대하여

$$
E_j = g(p + h^{[j]}) - g(p) - \langle a, h^{[j]} \rangle
$$

로 두고 $|E_j| \le j \eta \lVert h \rVert$임을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $E_0 = g(p) - g(p) - \langle a, 0_{\mathbb{R}^n} \rangle = 0$이다([[inner-product-space|내적과 내적공간]]의 (2)). $1 \le j \le n$이고 $|E_{j-1}| \le (j - 1)\eta \lVert h \rVert$라 하자. $h^{[j]} = h^{[j-1]} + h_j e_j$이므로 내적과 내적공간의 (1)(둘째 자리에 대한 선형성)과 [[standard-inner-product|표준내적]]의 (2)에 의해 $\langle a, h^{[j]} \rangle = \langle a, h^{[j-1]} \rangle + h_j a_j$이고, (V2)에 의해 $p + h^{[j]} = q + h_j e_j$이다. 따라서 $E_j = E_{j-1} + \Delta_j$이고, [[triangle-inequality|삼각부등식]]의 (1)과 순서 (2)의 (iii)에 의해 $|E_j| \le (j - 1)\eta \lVert h \rVert + \eta \lVert h \rVert = j \eta \lVert h \rVert$이다.

$j = n$에서 $h^{[n]} = h$이므로 $|g(p + h) - g(p) - \langle a, h \rangle| \le n\eta \lVert h \rVert = \varepsilon \lVert h \rVert$이다. 이것이 $\lVert h \rVert < \delta$인 모든 $h$에서 성립하므로(이때 $p + h \in V \subseteq U$이다), [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $g$는 $p$에서 미분가능하고 그 벡터는 $a$이다.

**(2).** 앞 문장과 뒤 문장이 같다는 것: 편도함수 항목의 정의에 의해 $x \in V$에서 $\partial_j f(x)$가 있는 것은 정확히 모든 $k$에서 $\partial_j f_k(x)$가 있을 때이고, 이때 $\partial_j f(x)$의 $k$에서의 값은 $\partial_j f_k(x)$이다. 곧 함수 $\partial_j f : V \to \mathbb{R}^m$의 $k$번째 성분 함수는 $\partial_j f_k$이고, 성분 연속 (1)에 의해 $\partial_j f$가 $p$에서 연속인 것은 정확히 모든 $\partial_j f_k$가 $p$에서 연속일 때이다.

각 $k$에서 실숫값 함수 $f_k : U \to \mathbb{R}$는 (1)의 가정을 만족하므로 $p$에서 미분가능하다. [[differentiation-rules-in-rn|전미분의 규칙]]의 (2)에 의해 $f$는 $p$에서 미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[Df(p)]$의 $(k, j)$ 성분은 $\partial_j f_k(p)$이다.

**(3).** $p \in U$이면 $V = U$로 두어 (2)를 쓸 수 있으므로 $f$는 $U$의 모든 점에서 미분가능하고, 전미분 $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$이 있다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 모든 $x \in U$에서 $[Df(x)]$의 $(k, j)$ 성분은 $\partial_j f_k(x)$이므로, [[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 머리말의 뜻으로 $Df$의 $(k, j)$ 성분 함수는 $\partial_j f_k : U \to \mathbb{R}$이다. 이 함수들이 모두 연속이므로 그 항목의 (2)에 의해 $Df$는 연속이다.

끝 문장: $ge_1$의 첫째 성분 함수는 $g$이므로(전미분의 정의), 편도함수 항목의 정의에 의해 $U$의 모든 점에서 $\partial_j (ge_1)_1 = \partial_j g$이다. 앞 문단을 $f = ge_1$, $m = 1$에 쓰면 $ge_1$은 $U$에서 미분가능하고, 곧 $g$는 $U$에서 미분가능하며 $D(ge_1)$은 연속이다.
:::

## 예시와 반례

:::counterexample[원점에서 첫째 편도함수가 연속이 아닌 함수]
[[partial-derivatives-without-differentiability|방향 미분계수가 모두 있어도 미분가능하지 않은 예]]의 함수 $g$, 곧 $x \ne 0$이면 $g(x) = x_1^3 (x_1^2 + x_2^2)^{-1}$이고 $g(0) = 0$인 $g : \mathbb{R}^2 \to \mathbb{R}$를 다시 봅니다. 그 항목의 (1)에 의해 $\partial_1 g(0) = 1$이고, (3)에 의해 $g$는 원점에서 미분가능하지 않습니다. 따라서 (1)의 결론이 깨지므로, 원점을 품는 어떤 열린집합 $V$를 잡아도 $V$의 어느 점에서 편도함수가 없거나 $\partial_1 g$, $\partial_2 g$ 가운데 하나가 원점에서 연속이 아닙니다.

실제로 $\partial_1 g$는 원점에서 연속이 아닙니다. $s \ne 0$이면 $t$에서의 값이 $g((0, s) + te_1) = t^3 (t^2 + s^2)^{-1}$인 실함수의 $0$에서의 차분몫은 $t \ne 0$에서 $t^2 (t^2 + s^2)^{-1}$이고, 그 절댓값은 $t^2 s^{-2}$ 이하입니다([[order-properties-of-reals]]의 (6)의 (ii)). 양수 $\varepsilon$마다 $\delta = |s| \min\{\varepsilon, 1\}$로 두면 $0 < |t| < \delta$에서 $t^2 s^{-2} < (\min\{\varepsilon, 1\})^2 \le \varepsilon$이므로([[order-properties-of-reals]]의 (7)의 (i), (4)의 (iii)) 차분몫은 [[limit-of-a-function|함수의 극한]]의 뜻으로 $0$으로 수렴하고, $\partial_1 g(0, s) = 0$입니다. 원점에서 거리가 $|s|$인 이 점들에서 $|\partial_1 g(0, s) - \partial_1 g(0)| = 1$입니다. 그래서 원점을 품는 열린집합 $V$의 모든 점에서 $\partial_1 g$가 있더라도, $\varepsilon = 2^{-1}$에 대해서는 어떤 양수 $\delta$를 잡아도 $V$ 안에서 원점과의 거리가 $\delta$보다 작은 점 $(0, s)$가 있어 연속의 조건이 깨집니다. 곧 $\partial_1 g : V \to \mathbb{R}$는 원점에서 연속이 아닙니다.
:::

## 확인 질문

:::check[$f(x) = (x_1 x_2,\ x_1 + x_2 x_2 x_2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$에 (3)을 쓰면 $[Df(x)]$는?]
[[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 점에서 $\partial_1 f_1(x) = x_2$, $\partial_2 f_1(x) = x_1$, $\partial_1 f_2(x) = 1$, $\partial_2 f_2(x) = 3 x_2 x_2$입니다. 이 함수들은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)(좌표 함수의 연속)에 의해 연속이므로 (3)이 쓰이고, $[Df(x)]$의 첫째 행은 $(x_2, x_1)$, 둘째 행은 $(1, 3x_2^2)$입니다.
:::

:::check[(1)에서 $\partial_j g$가 $V$의 모든 점에서 연속이어야 하는가?]
아닙니다. 증명은 연속을 $p$ 한 점에서만 씁니다. $V$의 다른 점에서는 $\partial_j g$가 있기만 하면 되고, 그것은 토막 위의 한 변수 함수에 평균값 정리를 쓰는 데 필요합니다.
:::
