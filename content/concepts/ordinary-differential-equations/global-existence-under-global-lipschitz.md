---
title: 전역 립시츠 조건 아래 구간 전체의 존재
title_en: Existence on the Whole Interval under a Global Lipschitz Condition
aliases: [전역 존재 정리, 띠 위의 존재와 유일성, 비엘레츠키 거리, global existence for globally Lipschitz systems, Bielecki norm]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "구간 I 위의 연속함수 F : I × ℝⁿ → ℝⁿ 가 I 에 포함된 모든 닫힌구간 [a, b] 에서 [a, b] × ℝⁿ 위의 상태 변수에 대하여 립시츠이면, I 의 모든 t₀ 과 ℝⁿ 의 모든 x₀ 에서 초깃값 문제 x′ = F(t, x), x(t₀) = x₀ 의 해가 I 전체에서 정확히 하나 있다. 닫힌구간에서는 가중치 exp(−2L|t − t₀|) 를 넣은 비엘레츠키 거리로 피카르 사상이 축소 상수 1/2 의 축소 사상이 되게 하고, 일반 구간에서는 시각마다 t₀ 과 그 시각 사이의 닫힌구간 위의 해의 값으로 해를 정한다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, least-upper-bound-property, upper-bound-and-supremum, interval, real-valued-function, recursion-theorem, derivative, derivative-rules, chain-rule, continuous-function, exponential-function, oriented-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, real-function-space, norm-in-inner-product-space, metric-space, metric-space-examples, continuous-map, continuity-in-metric-spaces, compact-space, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, lipschitz-map, complete-metric-space, contraction-mapping, banach-fixed-point-theorem, bounded-maps-and-uniform-metric, space-of-continuous-maps, convergence-and-completeness-of-rn, continuity-of-maps-into-rn, curves-and-mean-value-inequality, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, uniqueness-on-an-interval, higher-order-equation-as-system, operator-norm, linear-map]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.3절 Some extensions, Corollary 2.6 과 그 증명, 그 뒤 문단 (p.41); 3.4절 General linear first-order systems, Theorem 3.9 (p.81); 1.2절 연습문제 1.3 (v) (p.8); 2.6절 연습문제 2.18 (p.53)"
    checked: original
    note: "출처 Corollary 2.6(p.41)은 [t₀, T] × ℝⁿ ⊂ U 이고 L(t) = sup_{x≠y} |f(t, x) − f(t, y)|/|x − y| 의 적분이 유한하면 해가 [t₀, T] 전체에서 정의된다고 진술하고, Theorem 2.5 의 증명을 닫힌 공 대신 공간 전체로 하면 된다고 증명한다. 그 증명은 반복 사상의 어림 |K^m(x)(t) − K^m(y)(t)| ≤ L₁(t)^m/m! sup|x − y| (2.29)와 바이싱거 정리(Theorem 2.4)에 기댄다. 이 항목은 L(t) 를 상수로 좁히되 닫힌구간마다 다른 상수를 허락하고, 바이싱거 정리 대신 가중치 exp(−2L|t − t₀|) 의 비엘레츠키 거리로 피카르 사상이 바로 축소가 되게 한다. 이 거리와 그 이름은 출처에 쓰이지 않는다(책 전체에서 'Bielecki' 0건, 'equivalent norm' 0건, 'weight' 4건은 4·5장의 다른 뜻이고, 2·3장(텍스트 2100–5100행)의 'e−'·'exp(−' 가 든 식 15곳을 모두 읽었다). 출처는 증명 뒤(p.41)에서 이 따름정리가 선형 방정식 f(t, x) = A(t)x + b(t) 에 적용된다고 적고, Theorem 3.9(p.81)에서 선형 연립 방정식의 해가 전체 구간에서 있다는 것을 Corollary 2.6 이나 Theorem 2.17 로 얻는다. 출처 Corollary 2.6 은 [t₀, T] 쪽을 진술하고 U = ℝ^{n+1} 이며 모든 T 에서 ∫_{−T}^{T} L(t)dt < ∞ 이면 해가 모든 t ∈ ℝ 에서 정의된다고 덧붙인다. 이 항목은 방향 있는 적분으로 양쪽을 함께 다룬다. 예시 '상태에 대하여 일차이고 계수가 유계가 아닌 방정식'은 출처 연습문제 1.3 (v)(p.8)의 ẋ = −y, ẏ = x 처럼 상태에 대하여 일차인 연립이다. 반례 '$y'' = 2y^3$을 바꾼 평면의 방정식'은 립시츠 상수가 전체에서 유계가 아닌 오른쪽에서 결론이 깨지는 예로, 어림을 |x|^α (α > 1) 로 바꾸면 Theorem 2.17 이 거짓이 된다는 것을 보이라는 출처 연습문제 2.18(p.53)과 같은 발상이다."
  - ref: lebl-diffyqs
    loc: "1.4절 Linear equations and the integrating factor, Remark 1.4.1 (p.42); 2.1절 Theorem 2.1.2 (p.80); 2.3절 Theorem 2.3.2 (p.90)"
    checked: original
    note: "출처 Remark 1.4.1, Theorem 2.1.2 와 n계 선형 방정식의 Theorem 2.3.2(p.90)는 선형 방정식의 해가 계수가 연속인 구간 전체에서 있다는 것을 증명 없이 적는다. 이 항목은 그런 결론의 바탕이 되는 연립판이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비엘레츠키 거리 어림의 적분 재계산, 선택 없이 해를 정하는 길). 자기 검토에서 위치 1건, 검색어 기록 1건, 거짓으로 읽힐 설명 문장 2건, 이름 겹침 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 $L$-립시츠와 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 아래에서 $I$는 구간, $D = I \times \mathbb{R}^n$이고, $F : D \to \mathbb{R}^n$는 연속이며 다음 조건 (띠)를 만족한다.

- (띠) $a < b$이고 $[a, b] \subseteq I$인 모든 실수 $a$, $b$에 대하여, $F$가 $[a, b] \times \mathbb{R}^n$ 위에서 상태 변수에 대하여 $L$-립시츠인 실수 $L \ge 0$이 있다.

1. (전역 상수) $F$가 $D$ 전체에서 상태 변수에 대하여 $L$-립시츠이면 (띠)가 성립한다. (띠)가 성립하면 $F$는 상태 변수에 대하여 국소 립시츠이다.
2. (닫힌구간) $a < b$, $[a, b] \subseteq I$, $t_0 \in [a, b]$, $x_0 \in \mathbb{R}^n$이면, $[a, b]$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해가 정확히 하나 있다.
3. (구간 전체) $t_0 \in I$이고 $x_0 \in \mathbb{R}^n$이면, $I$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해 $\Phi$가 정확히 하나 있다. $I'$이 구간이고 $t_0 \in I' \subseteq I$이면, $I'$ 위의 해는 $\Phi|_{I'}$뿐이다. 특히 $t \ne t_0$인 $t \in I$에서 $\Phi(t)$는 $t_0$과 $t$ 사이의 닫힌구간 위의 (2)의 해의 $t$에서의 값이다.
:::

:::english
$n$ is a natural number, systems of first-order differential equations and their solutions and initial value problems and their solutions are those of the entry on systems of first-order differential equations, and $L$-Lipschitz and locally Lipschitz in the state variable are those of the entry on the Lipschitz condition in the state variable. Throughout, $I$ is an interval, $D = I \times \mathbb{R}^n$, and $F : D \to \mathbb{R}^n$ is continuous and satisfies the following condition (띠).

- (띠) For all real numbers $a$, $b$ with $a < b$ and $[a, b] \subseteq I$ there is a real number $L \ge 0$ such that $F$ is $L$-Lipschitz in the state variable on $[a, b] \times \mathbb{R}^n$.

1. (A global constant) If $F$ is $L$-Lipschitz in the state variable on all of $D$, then (띠) holds. If (띠) holds, then $F$ is locally Lipschitz in the state variable.
2. (Closed intervals) If $a < b$, $[a, b] \subseteq I$, $t_0 \in [a, b]$ and $x_0 \in \mathbb{R}^n$, then the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ has exactly one solution on $[a, b]$.
3. (The whole interval) If $t_0 \in I$ and $x_0 \in \mathbb{R}^n$, then the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ has exactly one solution $\Phi$ on $I$. If $I'$ is an interval with $t_0 \in I' \subseteq I$, the only solution on $I'$ is $\Phi|_{I'}$. In particular, for $t \in I$ with $t \ne t_0$, $\Phi(t)$ is the value at $t$ of the solution of (2) on the closed interval between $t_0$ and $t$.
:::

## 직관

피카르–린델뢰프 정리는 해가 상자를 벗어나지 않을 만큼의 짧은 구간에서만 해를 줍니다. 상자가 필요한 까닭은 $F$의 크기와 립시츠 상수를 상자 위에서만 알기 때문입니다. 상태 쪽으로 $\mathbb{R}^n$ 전체에서 하나의 립시츠 상수가 통하면 상자가 필요 없고, 연속 곡선 전체의 공간에서 피카르 사상을 생각할 수 있습니다.

그래도 고른 거리로 어림하면 두 곡선의 차이를 $L$ 곱하기 구간의 길이 배로밖에 누르지 못해, 긴 구간에서는 축소라는 것을 보일 수 없습니다. 비엘레츠키 거리는 $t_0$에서 먼 시각의 차이를 $\exp(-2L|t - t_0|)$만큼 가볍게 셉니다. 적분은 시간이 갈수록 차이를 쌓지만, 쌓인 양 $\int L\exp(2L|s - t_0|)\,ds$가 가중치를 되돌리면 절반 이하가 되도록 무게를 잡은 것입니다. 이 거리는 고른 거리와 상수배로 비교되므로 완비성은 그대로입니다.

구간 $I$가 닫혀 있지 않거나 유계가 아니면, 시각 $t$마다 $t_0$과 $t$ 사이의 닫힌구간에서 얻은 해의 값을 $\Phi(t)$로 둡니다. 닫힌구간 위의 해가 하나뿐이므로 이 값은 고를 필요 없이 정해지고, 두 닫힌구간의 해가 공통 부분에서 맞으므로 $\Phi$가 해가 됩니다.

## 증명

:::idea
(2)는 연속 곡선 전체의 공간에 비엘레츠키 거리 $d_B(\varphi, \psi) = \sup_t \exp(-2L|t - t_0|)\lVert \varphi(t) - \psi(t) \rVert$를 주어 피카르 사상이 축소 상수 $\tfrac{1}{2}$의 축소 사상임을 보이고 바나흐 고정점 정리를 쓴다. (3)은 시각마다 닫힌구간의 해로 값을 정하고 적분방정식을 확인한다.
:::

:::hint
$t \ge t_0$이면 $\int_{t_0}^{t} L\exp(2L(s - t_0))\,ds = \tfrac{1}{2}\exp(2L(t - t_0)) - \tfrac{1}{2}$입니다. $s$에서의 값이 $\tfrac{1}{2}\exp(2L(s - t_0))$인 함수의 도함수를 연쇄법칙으로 구합니다.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호, "립시츠 (n)"은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 번호, "고른 거리 (n)"은 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 번호, "지수 (n)"은 [[exponential-function|지수함수]]의 번호이다.

**(1).** 앞 문장은 립시츠 (1)의 작은 집합으로 제한하기이다. 뒤 문장: $K$를 $D$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $F$는 $K$ 위에서 $0$-립시츠이다. $K \ne \emptyset$이라 하자. $(t, x)$를 $t$로 보내는 함수 $\pi : D \to \mathbb{R}$는 [[lipschitz-map|립시츠 사상]]의 (6)의 (iv)와 (5)에 의해 $1$-립시츠이고 연속이므로 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $\pi(K)$는 $\mathbb{R}$의 콤팩트 부분집합이다. 항등함수에 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)를 쓰면 $\pi(K)$는 가장 작은 원소 $\alpha$와 가장 큰 원소 $\beta$를 갖고, $\alpha, \beta \in I$이다. $\alpha < \beta$이면 $a = \alpha$, $b = \beta$로 둔다. $\alpha = \beta$이면 $I$는 서로 다른 두 원소를 가지므로 $z \ne \alpha$인 $z \in I$가 있고, $a$, $b$를 $\alpha$와 $z$ 가운데 작은 것과 큰 것으로 둔다. 어느 쪽이든 $a < b$이고 [[interval]]의 (4)에 의해 $[a, b] \subseteq I$이며 $K \subseteq [a, b] \times \mathbb{R}^n$이다. (띠)의 $L$로 $F$는 $[a, b] \times \mathbb{R}^n$ 위에서, 따라서 립시츠 (1)에 의해 $K$ 위에서 $L$-립시츠이다.

**(2).** (띠)의 $L \ge 0$을 이 $[a, b]$에 대해 잡는다. $t \in [a, b]$에서 $w(t) = \exp(-2L|t - t_0|)$로 둔다.

*가중치.* $-2L|t - t_0| \le 0$이고 $|t - t_0| \le b - a$이므로 지수 (1), (2)에 의해 $c \le w(t) \le 1$이고 $0 < c$이다. 여기서 $c = \exp(-2L(b - a))$이다. 지수 (5)에 의해 $w(t)\exp(2L|t - t_0|) = 1$이다.

*공간과 거리.* $X$를 연속 곡선 $[a, b] \to \mathbb{R}^n$ 전체의 집합이라 하자. [[space-of-continuous-maps|유계인 연속 사상의 공간]]의 (3)에 의해 $X = C_b([a, b], \mathbb{R}^n)$이고, 같은 항목의 (2)와 [[convergence-and-completeness-of-rn|ℝⁿ 의 수렴과 완비성]]의 (4)에 의해 $(X, d_\infty)$는 완비이다. $\varphi, \psi \in X$이면 고른 거리 (2)의 (i)에 의해 모든 $t$에서 $w(t)\lVert \varphi(t) - \psi(t) \rVert \le d_\infty(\varphi, \psi)$이므로, 실수의 집합 $\{w(t)\lVert \varphi(t) - \psi(t) \rVert : t \in [a, b]\}$는 공집합이 아니고 위로 유계이며 [[least-upper-bound-property|최소상계 성질]]에 의해 상한을 갖는다. 그것을 $d_B(\varphi, \psi)$로 쓰면 $0 \le d_B(\varphi, \psi) \le d_\infty(\varphi, \psi)$이다. 또 모든 $t$에서 $c\lVert \varphi(t) - \psi(t) \rVert \le w(t)\lVert \varphi(t) - \psi(t) \rVert \le d_B(\varphi, \psi)$이므로 고른 거리 (2)의 (ii)에 의해 $d_\infty(\varphi, \psi) \le c^{-1} d_B(\varphi, \psi)$이다.

$d_B$는 $X$ 위의 거리이다. $d_B(\varphi, \psi) = 0$이면 $d_\infty(\varphi, \psi) = 0$이고 $\varphi = \psi$이다(고른 거리 (3)). 대칭은 노름의 (3)에서 나온다. $\chi \in X$이면 모든 $t$에서 노름의 삼각부등식에 의해 $w(t)\lVert \varphi(t) - \chi(t) \rVert \le w(t)\lVert \varphi(t) - \psi(t) \rVert + w(t)\lVert \psi(t) - \chi(t) \rVert \le d_B(\varphi, \psi) + d_B(\psi, \chi)$이고, 상한의 정의에 의해 $d_B(\varphi, \chi) \le d_B(\varphi, \psi) + d_B(\psi, \chi)$이다. 앞 문단의 두 부등식과 [[complete-metric-space|완비 거리공간]]의 (5)에 의해 $(X, d_B)$는 완비이다.

*피카르 사상.* $\varphi \in X$이면 $(t, \varphi(t)) \in [a, b] \times \mathbb{R}^n \subseteq D$이므로 연립 (2)의 (i)에 의해 $t$에서의 값이 $F(t, \varphi(t))$인 곡선 $G_\varphi$는 연속이고, 적분 (5)의 (i)에 의해 $(T\varphi)(t) = x_0 + \int_{t_0}^{t} G_\varphi$로 정한 곡선 $T\varphi$는 연속미분가능하므로 연속이다. 그래서 [[recursion-theorem|재귀 정리]]의 (1)에 의해 사상 $T : X \to X$가 있다. 연립 (2)의 (ii)에 의해, $\varphi \in X$가 $T$의 고정점인 것은 정확히 $\varphi$가 $[a, b]$ 위에서 초깃값 문제의 해일 때이다. 해는 곡선의 연속([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2))에 의해 $X$에 들므로, $[a, b]$ 위의 해 전체는 $T$의 고정점 전체이다.

*적분 하나의 어림.* $t \in [a, b]$에서 $\bigl|\int_{t_0}^{t} L\exp(2L|s - t_0|)\,ds\bigr| \le \tfrac{1}{2}\exp(2L|t - t_0|)$임을 보인다. $t = t_0$이면 왼쪽은 $0$이다. $t_0 < t$라 하자. $g(s) = \tfrac{1}{2}\exp(2L(s - t_0))$로 정한 $g : \mathbb{R} \to \mathbb{R}$는 [[derivative]]의 (1), 지수 (3), [[chain-rule|연쇄법칙]]의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 미분가능하고 $g'(s) = L\exp(2L(s - t_0))$이며, $g'$은 지수 (2)와 연속함수의 합성으로 연속이다. $t_0 \le s \le t$이면 $|s - t_0| = s - t_0$이므로 [[oriented-integral]]의 (5)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)에 의해 적분은 $g(t) - g(t_0) = \tfrac{1}{2}\exp(2L|t - t_0|) - \tfrac{1}{2}$이고 $0$ 이상이다. $t < t_0$이면 $\tilde{g}(s) = -\tfrac{1}{2}\exp(2L(t_0 - s))$로 두면 같은 이유로 $\tilde{g}'(s) = L\exp(2L(t_0 - s))$이고, $t \le s \le t_0$에서 $|s - t_0| = t_0 - s$이므로 oriented-integral 의 (1)에 의해 왼쪽은 $\tilde{g}(t_0) - \tilde{g}(t) = \tfrac{1}{2}\exp(2L|t - t_0|) - \tfrac{1}{2}$이다. 어느 경우든 어림이 성립한다. 이 어림의 피적분함수를 $\lambda(s) = L\exp(2L|s - t_0|)$로 쓰면, $t_0$과 $t$ 사이에서 $\lambda$는 위의 $g'$이나 $\tilde{g}'$과 같아 연속이다.

*축소.* $\varphi, \psi \in X$이고 $s \in [a, b]$이면, 립시츠 조건과 가중치에 의해
$$
\begin{aligned}
&\lVert G_\varphi(s) - G_\psi(s) \rVert \\
&\quad \le L\lVert \varphi(s) - \psi(s) \rVert \\
&\quad \le \lambda(s)\,d_B(\varphi, \psi)
\end{aligned}
$$
이다($w(s)\lVert \varphi(s) - \psi(s) \rVert \le d_B$의 양변에 $\exp(2L|s - t_0|)$를 곱했다). $t \in [a, b]$라 하자. 적분 (3)과 (7)에 의해 $\lVert (T\varphi)(t) - (T\psi)(t) \rVert \le \bigl|\int_{t_0}^{t} \lVert G_\varphi(s) - G_\psi(s) \rVert\,ds\bigr|$이다. 두 연속함수 $\lVert G_\varphi - G_\psi \rVert \le \lambda\,d_B$를 $t_0$과 $t$ 가운데 작은 쪽에서 큰 쪽으로 적분하면 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 순서가 지켜지고, oriented-integral 의 (1)로 방향을 되돌리면 절댓값이 같으므로
$$
\begin{aligned}
&\lVert (T\varphi)(t) - (T\psi)(t) \rVert \\
&\quad \le d_B(\varphi, \psi)\,\Bigl|\int_{t_0}^{t} \lambda(s)\,ds\Bigr| \\
&\quad \le \tfrac{1}{2}\exp(2L|t - t_0|)\,d_B(\varphi, \psi)
\end{aligned}
$$
이다. 양변에 $w(t)$를 곱하면 $w(t)\lVert (T\varphi)(t) - (T\psi)(t) \rVert \le \tfrac{1}{2}d_B(\varphi, \psi)$이고, 상한의 정의에 의해 $d_B(T\varphi, T\psi) \le \tfrac{1}{2}d_B(\varphi, \psi)$이다. 곧 $T$는 $(X, d_B)$ 위의 축소 상수 $\tfrac{1}{2}$의 축소 사상이다([[contraction-mapping|축소 사상]]).

*결론.* 값이 $x_0$인 상수 곡선이 $X$에 들어 $X \ne \emptyset$이다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $T$의 고정점은 정확히 하나이고, 위에서 본 것처럼 그것이 $[a, b]$ 위의 해 전체이다.

**(3).** $t \in I$이고 $t \ne t_0$이면, $t_0$과 $t$ 가운데 작은 것과 큰 것으로 만든 닫힌구간 $K_t$는 [[interval]]의 (4)에 의해 $I$에 포함되고 $t_0$을 품으므로, (2)에 의해 $K_t$ 위의 해 $\varphi_t$가 하나뿐이다. [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $\Phi(t_0) = x_0$이고 $t \ne t_0$에서 $\Phi(t) = \varphi_t(t)$인 곡선 $\Phi : I \to \mathbb{R}^n$이 있다. 값마다 하나로 정해진 것을 모은 것이므로 고르는 일이 없다.

*닫힌구간 위에서는 맞는다.* $a < b$, $[a, b] \subseteq I$, $t_0 \in [a, b]$이고 $\varphi$가 (2)의 $[a, b]$ 위의 해라 하자. $u \in [a, b]$이면 $\Phi(u) = \varphi(u)$이다. $u = t_0$이면 둘 다 $x_0$이다. $u \ne t_0$이면 $K_u \subseteq [a, b]$이고, 연립 (3)의 (i)에 의해 $\varphi|_{K_u}$는 $K_u$ 위의 해이므로 (2)의 유일성에 의해 $\varphi|_{K_u} = \varphi_u$이고 $\varphi(u) = \varphi_u(u) = \Phi(u)$이다.

*연속.* $t \in I$라 하자. $I$에 $t$보다 큰 원소가 있으면 그런 원소 하나와 $t_0$, $t$ 가운데 가장 큰 것을 $b$로, 없으면 $b = t$로 둔다($t_0 \le t$이다). $a$도 거꾸로 같은 식으로 정한다. $a, b \in I$이고 $a \le t_0, t \le b$이며, $a = b$이면 $t = t_0$이 $I$의 가장 큰 원소이자 가장 작은 원소여서 $I$가 한 점이 되므로 $a < b$이다. $\delta_0$을 $t < b$이면 $b - t$, $a < t$이면 $t - a$ 가운데 정의된 것들의 최솟값으로 두면($t = a = $ 가장 작은 원소이고 $t = b = $ 가장 큰 원소인 경우는 없다) $0 < \delta_0$이고, $u \in I$, $|u - t| < \delta_0$이면 $u \in [a, b]$이다. 앞 단락에 의해 $[a, b]$에서 $\Phi$는 연속 곡선인 해 $\varphi$와 같으므로, $\varepsilon > 0$에 대해 $\varphi$의 $t$에서의 연속([[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c))이 주는 $\delta$와 $\delta_0$의 최솟값으로 $\Phi$가 $t$에서 연속임을 얻는다.

*적분방정식.* $t \in I$이고 $t \ne t_0$이라 하자. $\varphi_t$는 $K_t$ 위의 해이므로 연립 (2)의 (ii)에 의해 $\varphi_t(t) = x_0 + \int_{t_0}^{t} F(s, \varphi_t(s))\,ds$이다. 앞 단락을 $[a, b] = K_t$에 쓰면 $K_t$의 모든 $s$에서 $\varphi_t(s) = \Phi(s)$이므로, 적분 (2)의 (ii)에 의해 $\Phi(t) = x_0 + \int_{t_0}^{t} F(s, \Phi(s))\,ds$이다. $t = t_0$에서는 양변이 $x_0$이다. $\Phi$는 연속이고 그래프는 $D = I \times \mathbb{R}^n$에 드므로, 연립 (2)의 (ii)에 의해 $\Phi$는 $I$ 위에서 초깃값 문제의 해이다.

*유일성.* (1)에 의해 $F$는 상태 변수에 대하여 국소 립시츠이므로, [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (2)에 의해 $I$ 위의 해는 $\Phi$뿐이고 $t_0 \in I' \subseteq I$인 구간 $I'$ 위의 해는 $\Phi|_{I'}$뿐이다. 끝 문장은 $\Phi$의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[상태에 대하여 일차이고 계수가 유계가 아닌 방정식]
$I = \mathbb{R}$, $n = 2$이고 $F(t, x) = (tx_2,\ -tx_1)$이라 합시다. $A_0(z) = (z_2, -z_1)$로 두면 $F(t, x) = tA_0(x)$이고 [[norm-in-inner-product-space|노름]]의 (8)과 (3)에 의해 $\lVert tA_0z \rVert = |t|\lVert z \rVert$입니다. $[a, b] \subseteq \mathbb{R}$이면 $[a, b]$의 $t$에서 $|t| \le \max\{|a|, |b|\}$이므로, [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (7)에 의해 $F$는 $[a, b] \times \mathbb{R}^2$ 위에서 $\max\{|a|, |b|\}$-립시츠입니다. $F$의 성분은 사영과 좌표 함수의 곱이라 연속입니다. 그래서 (띠)가 성립하고, (3)에 의해 모든 $t_0$, $x_0$에서 $\mathbb{R}$ 전체 위의 해가 정확히 하나 있습니다.

$\mathbb{R} \times \mathbb{R}^2$ 전체에서는 하나의 립시츠 상수가 통하지 않으므로(시각 $t$에서 상수가 $|t|$보다 작을 수 없다) (1)의 앞 문장은 쓸 수 없습니다. 닫힌구간마다 다른 상수를 허락하는 (띠)가 이 경우를 다룹니다.
:::

:::counterexample[$y'' = 2y^3$을 바꾼 평면의 방정식]
$I = \mathbb{R}$, $n = 2$이고 $F(t, x) = (x_2,\ 2x_1x_1x_1)$이라 합시다. 이것은 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 $F_H$에서 $H(t, x) = 2x_1x_1x_1$인 것입니다. $H$는 좌표 함수의 곱이라 연속이고, 같은 항목의 (4)에 의해 $F$도 연속입니다. $K$가 공집합이 아닌 콤팩트 부분집합이면 $K$ 위에서 $\lVert x \rVert \le \rho$인 $\rho \ge 0$이 있고(연속함수 $\lVert x \rVert$의 최댓값), 같은 시각의 두 점에서
$$
\begin{aligned}
&|2x_1^3 - 2y_1^3| \\
&\quad = 2|x_1x_1 + x_1y_1 + y_1y_1| \\
&\qquad \cdot |x_1 - y_1| \\
&\quad \le 6\rho^2\lVert x - y \rVert
\end{aligned}
$$
이므로 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (6)에 의해 $F$는 $K$ 위에서 $(1 + 6\rho^2)$-립시츠이고, 따라서 국소 립시츠입니다. 그러나 (띠)는 깨집니다. 같은 시각의 두 점 $(0, (s, 0))$, $(0, (s + 1, 0))$에서 $F$의 값의 차의 노름은 $2(s + 1)^3 - 2s^3 = 6ss + 6s + 2$이고 상태의 거리는 $1$이므로, $s \ge 0$을 키우면 어떤 상수도 통하지 않습니다.

결론도 깨집니다. 열린구간 $\{t : t < 1\}$ 위에서 $\varphi(t) = \bigl((1 - t)^{-1},\ (1 - t)^{-2}\bigr)$는 초깃값 $x(0) = (1, 1)$의 해입니다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 몫과 곱의 법칙으로 $\varphi_1' = (1 - t)^{-2} = \varphi_2$이고 $\varphi_2' = 2(1 - t)^{-3} = 2\varphi_1\varphi_1\varphi_1$이기 때문입니다. $[0, 1]$ 위의 해 $\psi$가 있다면 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (1)에 의해 $0 \le t < 1$에서 $\psi = \varphi$이므로 $\psi_1(t) = (1 - t)^{-1}$이 $1$ 가까이에서 한없이 커지는데, $\psi$는 닫힌구간 위의 연속 곡선이라 노름이 유계여야 합니다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)). 그래서 $[0, 1]$ 위의 해는 없습니다.
:::

## 확인 질문

:::check[$I = [0, 3]$이고 $F(t, x) = Ax + (t, t)$, $A(z) = (2z_1, z_1 + z_2)$일 때 (띠)의 상수로 무엇을 쓸 수 있는가?]
$F(t, x) - F(t, y) = A(x - y)$이므로 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (7)에 의해 $\lVert A \rVert_{\mathrm{op}}$ 이상인 수를 쓸 수 있습니다. [[operator-norm|연산자 노름]]의 (5)의 (iii)을 행렬의 성분 $|[A]_{j,k}| \le 2$에 쓰면 $\lVert A \rVert_{\mathrm{op}} \le 2 \cdot 2 \cdot 2 = 8$이므로, 모든 $[a, b] \subseteq [0, 3]$에서 $L = 8$이 통합니다.
:::

:::check[(2)의 증명에서 $L = 0$이면 거리 $d_B$는 무엇이 되는가?]
$w(t) = \exp(0) = 1$이므로 $d_B = d_\infty$입니다. 이때 $F$는 상태에 의존하지 않고, 피카르 사상은 상수 사상이 되어 축소 상수 $\tfrac{1}{2}$보다 작은 $0$으로도 줄입니다.
:::
