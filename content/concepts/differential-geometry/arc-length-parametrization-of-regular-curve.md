---
title: 정칙 곡선의 호의 길이 매개화
title_en: Arc-Length Parametrization of Regular Curves
aliases: [호의 길이 매개화, 단위 속력 곡선, 호의 길이로 다시 매긴 곡선, t₀ 에서 잰 호의 길이 함수, arc-length parametrization, unit-speed curve, natural parametrization]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "구간 I 위의 k번 연속미분가능한 정칙 곡선 γ 와 t₀ ∈ I 에 대하여 s_{γ,t₀}(t) = ∫_{t₀}^t ‖γ′‖ 는 I 에서 구간 J 로 가는 방향을 지키는 k번 연속미분가능한 가역 다시 매기기이고, 그 역함수로 다시 매긴 곡선 γ ∘ s_{γ,t₀}⁻¹ 은 속력이 늘 1 인 k번 연속미분가능한 정칙 곡선이다. 그 [u₁, u₂] 위의 길이는 u₂ − u₁ 이다. 속력이 늘 1 이 되게 다시 매기는 가역 다시 매기기는 이것을 부호와 평행이동만큼 바꾼 것뿐이다. 닫힌구간에서는 벡터 미적분의 호의 길이 함수와, ℝ 위의 주기 곡선에서는 주기 곡선의 호의 길이 매개화와 같다."
requires: [interval, real-valued-function, function-composition, inverse-function, standard-inner-product, norm-in-inner-product-space, oriented-integral, fundamental-theorem-of-calculus-second-form, chain-rule, derivative-and-monotonicity, continuously-differentiable, curves-and-mean-value-inequality, curve-on-a-closed-interval, length-of-a-curve, arc-length-function, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, regular-reparametrization]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "2 Length, D Arc-length parametrization, Proposition 2.11 과 그 앞뒤 문단, p.19–20, length-new.tex:216–273"
    checked: original
    note: "출처는 모든 t₁ < t₂ 에서 t₂ − t₁ = length γ|[t₁, t₂] 인 곡선을 arc-length parametrization(natural parametrization)이라 하고, smooth 곡선에서는 그것이 속도 벡터의 길이가 늘 1 인 것과 같다고 하여 unit-speed 곡선이라 부르며, smooth unit-speed 매개화는 저절로 regular 라고 적는다(p.19). Proposition 2.11 은 smooth 곡선의 arc-length parametrization 이 smooth 이고 regular 이며 호의 길이 매개변수가 s(t) = ∫_{t₀}^t |γ′(τ)| dτ 라는 것을, 미적분의 기본정리와 역함수 정리로 증명한다. 이 항목의 (1), (2)는 smooth 대신 k번 연속미분가능에 대해 같은 길로 진술한 것이다. 출처는 Proposition 2.11 뒤에서 arc-length parametrization 은 'differ only by a sign and an additive constant' 라고 적는다(p.20). (4)는 이것을 가역 다시 매기기에 대해 진술하고 증명한 것이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.3소절 Path integral of a function, arc-length parametrization 의 정의와 그 뒤 문단, Example 9.2.18 (p.80)"
    checked: original
    note: "출처는 단순한 조각마다 매끄러운 경로 γ : [0, r] → ℝⁿ 이 모든 t ∈ [0, r] 에서 ℓ(γ|[0, t]) = t 이면 arc-length parametrization 이라 하고, 매끄러우면 미적분의 기본정리로 ‖γ′(t)‖ = 1 이 된다고 적는다. (3)의 길이 문장은 그 정의의 조건과 같은 꼴이다. Example 9.2.18(p.80)은 선분을 (1 − t)x + ty 로 매개화해 도함수가 y − x 이고 길이가 ‖y − x‖ 임을 계산하며, 예 '직선의 호의 길이 매개화'가 다루는 직선의 속력 ‖v‖ 와 같은 계산이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 단원 글의 거짓 문장 하나와 근거 없던 반례 문장을 고치고 출처 Semisolutions 2.12 의 오식을 메모에 적음"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선, 속력, 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 가역 다시 매기기, "방향을 지키는", 다시 매긴 곡선은 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral]]의 것이고, 길이 $\ell(\gamma)$와 호의 길이 함수 $s_\gamma$는 [[length-of-a-curve|곡선의 길이]]와 [[arc-length-function|호의 길이 함수]]의 것이다. 아래에서 $k$는 자연수이다.

**$t_0$에서 잰 호의 길이 함수.** $I$가 구간이고 $\gamma : I \to \mathbb{R}^n$이 $k$번 연속미분가능한 정칙 곡선이며 $t_0 \in I$라 하자. 함수 $s_{\gamma, t_0} : I \to \mathbb{R}$를
$$
s_{\gamma, t_0}(t) = \int_{t_0}^{t} \lVert \gamma'(x) \rVert\,dx
$$
로 정하고 $\gamma$의 **$t_0$에서 잰 호의 길이 함수**라 한다. 오른쪽은 방향 있는 적분이다(아래 증명에서 피적분함수가 연속임을 본다).

**단위 속력 곡선.** 구간 $J$ 위의 $1$번 연속미분가능한 곡선 $\beta : J \to \mathbb{R}^n$이 모든 $u \in J$에서 $\lVert \beta'(u) \rVert = 1$을 만족하면 $\beta$를 **단위 속력 곡선**(unit-speed curve)이라 한다.

다음이 성립한다. (1), (2), (4), (5)에서 $I$, $\gamma$, $t_0$은 위와 같고, $s = s_{\gamma, t_0}$로 쓴다.

1. (호의 길이 함수)
   - (i) $s$는 $k$번 연속미분가능하고 $s' = \lVert \gamma' \rVert$이며, 모든 $t$에서 $0 < s'(t)$이다. $s$는 순증가이고 $s(t_0) = 0$이다.
   - (ii) $J = s(I)$는 $0$을 원소로 갖는 구간이고, $s$를 $s : I \to J$로 본 것은 $I$에서 $J$로의 방향을 지키는 $k$번 연속미분가능한 가역 다시 매기기이다.
   - (iii) $t_1 < t_2$인 $I$의 원소 $t_1$, $t_2$에서 $s(t_2) - s(t_1) = \ell(\gamma|_{[t_1, t_2]})$이다. 따라서 $t_0 < t$이면 $s(t) = \ell(\gamma|_{[t_0, t]})$이고, $t < t_0$이면 $s(t) = -\ell(\gamma|_{[t, t_0]})$이다.
   - (iv) $t_1 \in I$이면 모든 $t \in I$에서 $s_{\gamma, t_1}(t) = s(t) - s(t_1)$이다.
   - (v) $a < b$이고 $I = [a, b]$이면 $s_{\gamma, a}$는 [[arc-length-function|호의 길이 함수]]의 $s_\gamma$이고, $s_{\gamma, a}([a, b]) = [0, \ell(\gamma)]$이다.
2. (호의 길이로 다시 매기기) (1)의 $J$에 대하여 $h = s^{-1} : J \to I$로 두자.
   - (i) $h$는 $J$에서 $I$로의 방향을 지키는 $k$번 연속미분가능한 가역 다시 매기기이고, 모든 $u \in J$에서 $h'(u) = \lVert \gamma'(h(u)) \rVert^{-1}$이다.
   - (ii) $\beta = \gamma \circ h : J \to \mathbb{R}^n$은 $k$번 연속미분가능한 정칙 곡선이고 단위 속력 곡선이다. $\beta(0) = \gamma(t_0)$이고, $\beta$의 상은 $\gamma$의 상과 같으며, 모든 $u \in J$에서 $\beta'(u) = \mathbf{t}_\beta(u) = \mathbf{t}_\gamma(h(u))$이다.
   - (iii) $u_1 < u_2$인 $J$의 원소 $u_1$, $u_2$에서 $\ell(\beta|_{[u_1, u_2]}) = u_2 - u_1$이다.
   - (iv) $a < b$, $I = [a, b]$, $t_0 = a$이면 $h$는 [[arc-length-function|호의 길이 함수]]의 (3)의 역함수 $h : [0, \ell(\gamma)] \to [a, b]$와 같은 함수이다.

   $\beta = \gamma \circ s_{\gamma, t_0}^{-1}$을 $\gamma$를 **$t_0$에서 호의 길이로 다시 매긴 곡선**이라 한다.
3. (단위 속력 곡선) $J$가 구간이고 $\beta : J \to \mathbb{R}^n$이 $1$번 연속미분가능한 곡선이라 하자.
   - (i) $\beta$가 단위 속력 곡선이면 $\beta$는 정칙 곡선이고 $\mathbf{t}_\beta = \beta'$이다. 또 모든 $u_0 \in J$에서 $s_{\beta, u_0}(u) = u - u_0$이고, $u_1 < u_2$인 $J$의 원소에서 $\ell(\beta|_{[u_1, u_2]}) = u_2 - u_1$이다.
   - (ii) 거꾸로 $\beta$가 정칙 곡선이고 어떤 $u_0 \in J$에서 모든 $u \in J$에 대해 $s_{\beta, u_0}(u) = u - u_0$이면 $\beta$는 단위 속력 곡선이다.
4. (유일성) $K$가 구간이고 $g : K \to I$가 $k$번 연속미분가능한 가역 다시 매기기라 하자.
   - (i) $\gamma \circ g$가 단위 속력 곡선이면, $\varepsilon \in \{1, -1\}$과 실수 $c$가 있어 모든 $u \in K$에서 $s(g(u)) = \varepsilon u + c$, 곧 $g(u) = h(\varepsilon u + c)$이다. 여기서 $h$는 (2)의 것이다. $\varepsilon = 1$인 것은 정확히 $g$가 방향을 지킬 때이다.
   - (ii) 거꾸로 $\varepsilon \in \{1, -1\}$이고 $c$가 실수이면 $K' = \{u \in \mathbb{R} : \varepsilon u + c \in J\}$는 구간이고, $u$에서의 값이 $h(\varepsilon u + c)$인 함수 $K' \to I$는 $k$번 연속미분가능한 가역 다시 매기기이며, $\gamma$를 이것으로 다시 매긴 곡선은 단위 속력 곡선이다.
5. (주기 곡선) $I = \mathbb{R}$이고 $\gamma$가 [[periodic-curve|주기 곡선]]의 뜻으로 $L$-주기 곡선이며 $t_0 = 0$이면, $s_{\gamma, 0}$와 $h$는 그 항목의 (4)의 $s$, $h$와 같은 함수이다.
:::

:::english
For a $k$ times continuously differentiable regular curve $\gamma : I \to \mathbb{R}^n$ and $t_0 \in I$, the **arc length function measured from $t_0$** is $s_{\gamma, t_0}(t) = \int_{t_0}^t \lVert \gamma' \rVert$. A $1$ time continuously differentiable curve with $\lVert \beta' \rVert = 1$ everywhere is a **unit-speed curve**.

1. $s = s_{\gamma, t_0}$ is a $k$ times continuously differentiable orientation-preserving invertible reparametrization $I \to J = s(I)$ with $s' = \lVert \gamma' \rVert$, $s(t_0) = 0$, $s(t_2) - s(t_1) = \ell(\gamma|_{[t_1, t_2]})$; changing $t_0$ shifts $s$ by a constant; on $[a, b]$ with $t_0 = a$ it is the arc length function $s_\gamma$.
2. $h = s^{-1}$ is such a reparametrization with $h' = 1/\lVert \gamma' \circ h \rVert$, and $\beta = \gamma \circ h$ is a $k$ times continuously differentiable regular unit-speed curve with the same image, $\beta' = \mathbf{t}_\beta = \mathbf{t}_\gamma \circ h$, and $\ell(\beta|_{[u_1, u_2]}) = u_2 - u_1$: the **arc-length reparametrization from $t_0$**.
3. Unit-speed curves are regular, $\mathbf{t}_\beta = \beta'$, and their arc length functions are $u - u_0$; conversely.
4. Any invertible reparametrization $g$ with $\gamma \circ g$ of unit speed has the form $g(u) = h(\varepsilon u + c)$ with $\varepsilon = \pm 1$, and every such map works.
5. For an $L$-periodic curve on $\mathbb{R}$ with $t_0 = 0$ this is the arc-length parametrization of the entry on periodic curves.
:::

## 직관

곡선을 따라 움직인 거리 자체를 새 시각으로 쓰면, 어디서나 같은 빠르기 $1$로 움직이는 곡선을 얻습니다. 이것이 호의 길이로 다시 매기기입니다. 정칙 곡선에서는 움직인 거리 $s(t)$가 시각에 따라 늘 늘어나므로($s' = \lVert \gamma' \rVert > 0$) 거꾸로 거리에서 시각을 되찾을 수 있고, 그 역함수도 미분가능합니다.

새 매개변수에서는 "지나온 거리"와 "매개변수의 차"가 같습니다((2)의 (iii)). 그래서 곡률처럼 빠르기와 무관해야 하는 양을 정의할 때 단위 속력 곡선 하나를 기준으로 삼을 수 있습니다. 기준점 $t_0$을 바꾸거나 반대 방향으로 재는 것 말고는 그런 다시 매기기가 없다는 것이 (4)입니다.

## 증명

:::idea
$s' = \lVert \gamma' \rVert$는 미적분의 기본정리이고, 이것이 늘 양수이므로 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (1)과 (3)에 의해 $s$와 그 역함수가 가역 다시 매기기이다. 유일성은 $s \circ g$의 도함수가 $\pm 1$인 상수라는 것에서 나온다.
:::

:::proof
"규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]], "다시 (n)"은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], "기본정리 (n)"은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 번호이다.

**(1).** (i) 정칙 (2)의 (i)에 의해 속력 $\lVert \gamma' \rVert$는 $k - 1$번 연속미분가능하므로 규칙 (1)의 (iii)에 의해 연속함수이다. 기본정리 (4)를 밑점 $t_0$에 쓰면 $s$는 미분가능하고 $s' = \lVert \gamma' \rVert$이며, 규칙 (1)의 (ii)에 의해 $s$는 $k$번 연속미분가능하다. $\gamma'(t) \ne 0_{\mathbb{R}^n}$이므로 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 < s'(t)$이다. 규칙 (7)에 의해 $s$는 순증가이고, 기본정리 (6)에 의해 $s(t_0) = 0$이다.

(ii) 다시 (1)의 뒤 문장에 의해 $J = s(I)$는 구간이고 $s : I \to J$는 $k$번 연속미분가능한 가역 다시 매기기이며, $s' > 0$이므로 방향을 지킨다. $0 = s(t_0) \in J$이다.

(iii) 기본정리 (1)에 의해 $s(t_2) - s(t_1) = \int_{t_1}^{t_2} \lVert \gamma' \rVert$이다. 곡선 (1)의 (iv), (v)에 의해 $\gamma|_{[t_1, t_2]}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]이고 도함수는 $\gamma'|_{[t_1, t_2]}$이므로, [[length-of-a-curve|곡선의 길이]]의 정의에 의해 이 적분은 $\ell(\gamma|_{[t_1, t_2]})$이다. 뒤 문장은 $t_1$, $t_2$ 가운데 하나를 $t_0$으로 두고 $s(t_0) = 0$을 쓴 것이다.

(iv) 기본정리 (1)에 의해 $s(t) - s(t_1) = \int_{t_1}^{t} \lVert \gamma' \rVert = s_{\gamma, t_1}(t)$이다.

(v) $s_\gamma$의 정의는 같은 식 $\int_a^t \lVert \gamma' \rVert$이다. 정칙 (1)의 (iv)에 의해 [[arc-length-function|호의 길이 함수]]의 (3)의 (i)을 쓸 수 있고 $s_\gamma([a, b]) = [0, \ell(\gamma)]$이다.

**(2).** (i) (1)의 (ii)와 다시 (3)의 (i)에 의해 $h$는 방향을 지키는 $k$번 연속미분가능한 가역 다시 매기기이고 $h'(u) = 1/s'(h(u)) = \lVert \gamma'(h(u)) \rVert^{-1}$이다.

(ii) 다시 (2)의 (i)에 의해 $\beta$는 $k$번 연속미분가능한 정칙 곡선이고 상이 $\gamma$의 상과 같으며 $\lVert \beta'(u) \rVert = h'(u)\,\lVert \gamma'(h(u)) \rVert = 1$이다. $k \ge 1$이므로 $\beta$는 단위 속력 곡선이다. $h(0) = t_0$이므로 $\beta(0) = \gamma(t_0)$이다. 정칙 (1)의 (iii)에 의해 $\mathbf{t}_\beta = \beta'$이고, 다시 (2)의 (ii)에 의해 $\mathbf{t}_\beta(u) = \mathbf{t}_\gamma(h(u))$이다.

(iii) (3)의 (i)을 $\beta$에 쓴다.

(iv) 두 함수는 모두 $s_\gamma : [a, b] \to [0, \ell(\gamma)]$의 역함수이다((1)의 (v)).

**(3).** (i) 노름의 (1)에 의해 $\beta'(u) \ne 0_{\mathbb{R}^n}$이므로 $\beta$는 정칙 곡선이고, 정칙 (1)의 (iii)에 의해 $\mathbf{t}_\beta = \beta'$이다. [[oriented-integral]]의 (4)에 의해 $s_{\beta, u_0}(u) = \int_{u_0}^{u} 1 = u - u_0$이고, 길이 문장은 (1)의 (iii)을 $\beta$에 쓴 것이다. (ii) (1)의 (i)을 $\beta$, $k = 1$에 쓰면 모든 $u$에서 $\lVert \beta'(u) \rVert = s_{\beta, u_0}'(u) = 1$이다.

**(4).** (i) $\varphi = s \circ g : K \to J$로 두자. 규칙 (5)에 의해 $\varphi$는 $k$번 연속미분가능하고, [[chain-rule]]의 (2)에 의해 $\varphi'(u) = s'(g(u))\,g'(u) = \lVert \gamma'(g(u)) \rVert\,g'(u)$이다. 다시 (2)의 (i)에 의해 $1 = \lVert (\gamma \circ g)'(u) \rVert = |g'(u)|\,\lVert \gamma'(g(u)) \rVert$이므로 $\varphi'(u) = g'(u)/|g'(u)|$이다. 다시 (1)에 의해 $g'$은 늘 양수이거나 늘 음수이므로, $\varepsilon$을 앞의 경우 $1$, 뒤의 경우 $-1$로 두면 모든 $u$에서 $\varphi'(u) = \varepsilon$이다. $u$에서의 값이 $\varepsilon u$인 함수 $K \to \mathbb{R}$의 도함수도 값이 $\varepsilon$인 상수함수이므로([[continuously-differentiable|연속미분가능한 함수]]의 (4)), [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 실수 $c$가 있어 $\varphi(u) = \varepsilon u + c$이다. 양변에 $h = s^{-1}$을 합성하면 $g(u) = h(\varepsilon u + c)$이다.

(ii) $\psi(v) = \varepsilon(v - c)$로 정한 $\psi : J \to \mathbb{R}$는 다시 (6)과 다시 (1)에 의해 $J$에서 구간 $\psi(J)$로의 가역 다시 매기기이다. $\varepsilon^2 = 1$이므로 $u \in \psi(J)$인 것은 정확히 $\varepsilon u + c \in J$일 때이고, $\psi(J) = K'$이며 $\psi^{-1}(u) = \varepsilon u + c$이다. 다시 (3)의 (i), (ii)에 의해 $h \circ \psi^{-1} : K' \to I$는 $k$번 연속미분가능한 가역 다시 매기기이다. 다시 (2)의 (i)을 단위 속력 곡선 $\beta = \gamma \circ h$와 $\psi^{-1}$에 쓰면 $\gamma \circ (h \circ \psi^{-1}) = \beta \circ \psi^{-1}$의 속력은 $|\varepsilon| \cdot 1 = 1$이다.

**(5).** [[periodic-curve|주기 곡선]]의 (4)는 $s(t) = \int_0^t \lVert \gamma' \rVert$로 정한 $s : \mathbb{R} \to \mathbb{R}$와 그 역함수 $h$를 쓴다. 이것은 $s_{\gamma, 0}$과 같은 식이고, 같은 항목의 (4)의 (i)에 의해 $s(\mathbb{R}) = \mathbb{R}$이므로 $J = \mathbb{R}$이고 두 역함수도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[직선의 호의 길이 매개화]
$p$, $v \in \mathbb{R}^n$이고 $v \ne 0_{\mathbb{R}^n}$이면 $\gamma(t) = p + tv$로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^n$은 정칙 곡선이고 속력은 늘 $\lVert v \rVert$이다. $s_{\gamma, 0}(t) = \lVert v \rVert\,t$이고 $J = \mathbb{R}$, $h(u) = u/\lVert v \rVert$이며, $0$에서 호의 길이로 다시 매긴 곡선은
$$
\beta(u) = p + u\,\frac{v}{\lVert v \rVert}
$$
이다. 단위 접벡터 $v/\lVert v \rVert$ 방향으로 빠르기 $1$로 움직인다.
:::

:::counterexample[정칙 곡선이 아닌 곡선의 호의 길이 함수]
$\gamma(t) = (t^3, 0)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $\gamma'(0) = (0, 0)$이라 정칙 곡선이 아니다. 같은 식 $\int_0^t \lVert \gamma' \rVert = \int_0^t 3x^2\,dx = t^3$은 $\mathbb{R}$에서 $\mathbb{R}$로의 순증가 전단사이지만, 그 도함수 $3t^2$은 $t = 0$에서 $0$이고 역함수(음수에서는 $-|u|^{1/3}$, $0$ 이상에서는 $u^{1/3}$)는 $u = 0$에서 미분가능하지 않다. 그래서 이 역함수는 가역 다시 매기기가 아니다. 다시 매긴 곡선 자체는 $(u, 0)$으로 단위 속력 곡선이지만, 거꾸로 $\gamma$로 돌아가는 함수 $t^3$은 도함수가 $0$이 되는 점이 있다.
:::

## 확인 질문

:::check[기준점 $t_0$을 $t_1$으로 바꾸면 호의 길이로 다시 매긴 곡선은 어떻게 바뀌는가?]
(1)의 (iv)에 의해 $s_{\gamma, t_1} = s_{\gamma, t_0} - c$이고 $c = s_{\gamma, t_0}(t_1)$이다. 그래서 $s_{\gamma, t_1}^{-1}(u) = s_{\gamma, t_0}^{-1}(u + c)$이고, 새 곡선은 옛 곡선을 $u$에서 $u + c$로 옮긴 것이다. (4)의 $\varepsilon = 1$인 경우이다.
:::

:::check[단위 속력 곡선을 $t$에서의 값이 $-t$인 함수로 다시 매기면?]
다시 매긴 곡선도 단위 속력 곡선이다. 속력은 $|-1| \cdot 1 = 1$이고, 단위 접벡터는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (ii)에 의해 부호가 바뀐다. (4)의 $\varepsilon = -1$인 경우이다.
:::
