---
title: 원판 모형
title_en: The Disc Model of the Hyperbolic Distance
aliases: [푸앵카레 원판, 원판 모형의 쌍곡 거리, Poincaré disc, Poincaré disk model, hyperbolic distance on the unit disc]
kind: theorem
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "단위 원판에 유사쌍곡거리의 역쌍곡탄젠트의 두 배를 거리로 주면, 케일리 변환이 상반평면과 원판 사이의 거리를 보존하는 전단사가 된다. 이 거리의 식, 원판에서 본 쌍곡 길이, 쌍곡 직선과 이상점, 한 점에서 시작하는 쌍곡 반직선의 모양을 구한다. 원판의 중심에서 시작하는 반직선은 반지름이고, 중심이 원판의 중심인 쌍곡원은 같은 중심의 유클리드 원이다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, natural-logarithm, exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, curve-on-a-closed-interval, plane-and-complex-plane, metric-space, metric-completion, complex-number, complex-conjugate, modulus-of-complex-number, complex-derivative, primitive-and-path-integral, unit-circle-parametrization, biholomorphic-function, extended-complex-plane, moebius-transformation, upper-half-plane, cayley-transform, disk-automorphisms, half-plane-automorphisms, schwarz-pick-theorem, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-length, hyperbolic-line, hyperbolic-segments-and-rays]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A The conformal disc model, p.92–93, 12.3 Classroom exercise, 12.4 Exercise, p.93; C Auxiliary statements, 12.8 Lemma, p.95, 12.10 Lemma, p.96–97; E Hyperbolic trigonometry, 12.23 Exercise, 12.25 Advanced exercise, p.102; 13 Geometry of the h-plane, E The conformal interpretation, 13.13 Lemma, p.109–110"
    checked: original
    note: "출처는 쌍곡평면을 처음부터 원판으로 정의하고 거리를 교차비의 로그로 정한다. 12.8 은 중심에서의 거리가 ln((1 + x)/(1 − x)) 이고 x = (e^y − 1)/(e^y + 1) 이라는 것으로 (3)과 같고, 12.10 은 중심이 원판의 중심인 h-circle 이 같은 중심의 유클리드 원이라는 것을 적는다. 13.13 은 가까운 두 점에서 h-distance 와 유클리드 거리의 비가 2/(1 − OP²) 에 다가간다는 것이고, (5)의 적분에 나오는 배율이다. h-line 을 단위원과 직교하는 원이나 직선의 부분으로 정한다는 점이 (6)과 같다. 12.23 은 (3)의 둘째 식이고, 12.25 의 (c)와 (d)는 거리의 반의 th 와 거리의 ch 를 단위원에 대한 역점으로 적은 것으로 정의와 (2)에 해당한다. 12.3 은 h-segment 가 유클리드 선분과 같은 것이 두 점을 지나는 직선이 중심을 지날 때뿐이라는 연습문제이고 반례 '쌍곡 선분의 상이 아닌 유클리드 선분'과 통한다. 12.4 는 중심에서 차례로 놓인 유클리드 길이가 같은 두 토막 가운데 바깥쪽의 h-distance 가 더 크다는 연습문제이고 반례 '원판에서도 유클리드 거리가 같다고 쌍곡 거리가 같지는 않다'와 같은 발상이다."
  - ref: martelli-geometric-topology
    loc: "2.1.6 The Poincaré disc, Proposition 2.1.16, p.50, Proposition 2.1.17, p.51; 2.1.9 Geodesics in the conformal models, Proposition 2.1.25, p.55–56; 2.1.10 Isometries of the conformal models, Proposition 2.1.28, p.56; 2.3.2 Möbius transformations of H², Exercise 2.3.7, p.66"
    checked: original
    note: "출처는 원판 모형의 계량이 유클리드 계량의 (2/(1 − ‖x‖²))² 배라는 것(2.1.16), 부분공간이 경계와 직교하는 구와 평면이라는 것(2.1.17), 원점을 지나는 측지선이 tanh(t/2)·x 라는 것(2.1.25), 원점을 고정하는 직교변환이 등거리사상이라는 것(2.1.28)을 보인다. 차원이 2 일 때 (5), (6), (7), (4)의 내용이다. 2.3.7 은 상반평면을 원판으로 보내는 반전을 (z̄ + i)/(iz̄ + 1) 로 적는 연습문제이다. 이 값의 켤레는 Cay_i(z) 의 i 배이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 17(c), p.100"
    checked: original
    note: "연습문제 17 은 원판에 극좌표로 E = 4/(1 − r²)², F = 0, G = 4r²/(1 − r²)² 인 제1 기본형식을 주고, (c)에서 원점을 지나는 측지선이 유클리드 선분임을 확인하여 중심이 원점이고 유클리드 반지름이 r 인 원이 쌍곡 반지름이 R = ln((1 + r)/(1 − r)) 인 쌍곡원이고 r = tanh(R/2) 임을 끌어내라고 한다. (3), (7)과 같은 내용이고, 제1 기본형식은 (5)의 배율과 맞는다. 같은 곳의 Remark 는 다른 측지선이 단위원과 직교하는 반원이라고 적는다."
  - ref: mathlib4-upper-half-plane
    loc: "tanh_half_dist, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:57–60"
    checked: original
    note: "출처는 상반평면의 두 점에서 tanh(d/2) 가 |z − w| 를 |z − w̄| 로 나눈 것임을 보인다. (1)의 증명에서 쓰는 등식이다."
  - ref: arcozzi-functional-analysis
    loc: "5.2.2절 The Dirichlet space D(D), 식 (5.2.16)과 그 뒤, p.131"
    checked: original
    note: "출처는 원판에 계량 4|dz|²/(1 − |z|²)² 을 두고 hyperbolic metric 이라 부르며, 거리가 유사쌍곡거리 ρ 로 log((1 + ρ)/(1 − ρ)) 라는 것을 증명 없이 적는다. 정의의 2 artanh ρ 와 같은 수이고, 계량은 (5)의 배율의 제곱이다. 원판의 자기동형이 이 계량을 보존한다는 계산은 (4)의 첫 문장에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 단위 원판 $\mathbb{D}$ 위의 유사쌍곡거리 $\rho_{\mathbb{D}}(u, v) = |u - v|/|1 - \overline{v}u|$는 [[schwarz-pick-theorem|슈바르츠–픽 정리]], $p \in \mathfrak{H}$에 대한 $\operatorname{Cay}_p$와 행렬 $N_p$는 [[cayley-transform|케일리 변환]]의 것이다. $\operatorname{artanh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], 쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분과 쌍곡 반직선은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 길이 $\ell_{\mathfrak{H}}$와 $\mathfrak{H}$ 안의 곡선은 [[hyperbolic-length|곡선의 쌍곡 길이]]의 것이다. $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 절댓값이 $1$인 복소수 전체의 집합이고, $\operatorname{Bih}(\mathbb{D})$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다.

**원판의 쌍곡 거리.** $u$, $v \in \mathbb{D}$에 대하여 $0 \le \rho_{\mathbb{D}}(u, v) < 1$이므로 실수
$$
d_{\mathbb{D}}(u, v) = 2\operatorname{artanh}\rho_{\mathbb{D}}(u, v)
$$
가 정해진다. 이것을 $\mathbb{D}$에서의 $u$와 $v$ 사이의 **쌍곡 거리**라 한다. $(\mathbb{D}, d_{\mathbb{D}})$를 상반평면의 쌍곡 거리의 **원판 모형**(disc model)이라 부른다.

다음이 성립한다. 아래에서 $p \in \mathfrak{H}$이고 $u$, $v \in \mathbb{D}$이다.

1. (**거리를 보존하는 전단사**) $d_{\mathbb{D}}$는 $\mathbb{D}$ 위의 거리이고, $\operatorname{Cay}_p$는 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 $(\mathbb{D}, d_{\mathbb{D}})$로의 거리를 보존하는 전단사이다. $\mathbb{D}$의 부분집합이 $(\mathbb{D}, d_{\mathbb{D}})$에서 열린집합인 것은 정확히 $\mathbb{C}$에서 열린집합일 때이다.
2. (쌍곡코사인으로)
   $$
   \begin{aligned}
   &\cosh d_{\mathbb{D}}(u, v) \\
   &\quad = 1 + \frac{2|u - v|^2}{(1 - |u|^2)(1 - |v|^2)}
   \end{aligned}
   $$
   이다.
3. (중심에서의 거리)
   $$
   \begin{aligned}
   d_{\mathbb{D}}(0, u) &= \ln\frac{1 + |u|}{1 - |u|}, \\
   |u| &= \tanh\frac{d_{\mathbb{D}}(0, u)}{2}
   \end{aligned}
   $$
   이다. $r > 0$이면 $\{u \in \mathbb{D} : d_{\mathbb{D}}(0, u) = r\}$은 중심이 $0$이고 반지름이 $\tanh\dfrac{r}{2}$인 유클리드 원이다. $\operatorname{Cay}_p$는 중심이 $p$이고 반지름이 $r$인 쌍곡원을 이 원으로 보낸다.
4. (원판의 등거리사상) $f \in \operatorname{Bih}(\mathbb{D})$이면 $d_{\mathbb{D}}(f(u), f(v)) = d_{\mathbb{D}}(u, v)$이다. 특히 $|\lambda| = 1$인 복소수 $\lambda$를 곱하는 함수와, $u$에서의 값이 $\overline{u}$인 함수는 $d_{\mathbb{D}}$를 보존한다. $A \in SL_2(\mathbb{R})$이고 $h_A(p) = p$이면 $|h_A'(p)| = 1$이고 $\mathfrak{H}$의 모든 $z$에서 $\operatorname{Cay}_p(h_A(z)) = h_A'(p)\operatorname{Cay}_p(z)$이다.
5. (쌍곡 길이) $\gamma : [a, b] \to \mathbb{R}^2$가 $\mathfrak{H}$ 안의 연속미분가능한 곡선이고 $\varpi : \mathbb{R}^2 \to \mathbb{C}$가 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이며 $g = \operatorname{Cay}_p \circ \varpi \circ \gamma$이면
   $$
   \ell_{\mathfrak{H}}(\gamma) = \int_a^b \frac{2|g'(t)|}{1 - |g(t)|^2}\,dt
   $$
   이다.
6. (**쌍곡 직선의 상**) $L \subseteq \mathfrak{H}$가 쌍곡 직선인 것은 정확히, $\beta^2 + \gamma^2 > 4\alpha^2$인 실수 $\alpha$, $\beta$, $\gamma$가 있어
   $$
   \begin{aligned}
   &\operatorname{Cay}_p(L) = \{u \in \mathbb{D} : \\
   &\quad \alpha|u|^2 + \beta\operatorname{Re} u \\
   &\qquad + \gamma\operatorname{Im} u + \alpha = 0\}
   \end{aligned}
   $$
   일 때이다. $p \in L$인 것은 정확히 $\alpha = 0$일 때이고, 이때 이 집합은 $\mathbb{D}$의 지름, 곧 어떤 $\zeta \in \mathbb{T}$에 대한 $\{t\zeta : -1 < t < 1\}$이다. $\alpha \ne 0$이면 이 집합은 $|c| > 1$인 복소수 $c$에 대한 $\{u \in \mathbb{D} : |u - c|^2 = |c|^2 - 1\}$이다. $L$의 이상점이 $P$, $Q$이면
   $$
   \begin{aligned}
   &\{\jmath(\zeta) : \zeta \in \mathbb{T}, \\
   &\ \ 2\alpha + \beta\operatorname{Re}\zeta + \gamma\operatorname{Im}\zeta = 0\} \\
   &\quad = \{N_pP, N_pQ\}
   \end{aligned}
   $$
   이다.
7. (**중심에서 시작하는 반직선**) $\zeta \in \mathbb{T}$이면 $\{t\zeta : 0 \le t < 1\}$은 $p$에서 시작하는 쌍곡 반직선 하나를 $\operatorname{Cay}_p$로 옮긴 것이고, 그 반직선은 $N_pP = \jmath(\zeta)$인 이상점 $P$로 간다. $p$에서 시작하는 쌍곡 반직선은 모두 이렇게 정확히 하나의 $\zeta$에서 나온다. $w \in \mathfrak{H}$, $w \ne p$이고 $v = \operatorname{Cay}_p(w)$이면 $p$에서 시작하고 $w$를 지나는 쌍곡 반직선의 $\zeta$는 $v/|v|$이고
   $$
   \operatorname{Cay}_p([p, w]_{\mathfrak{H}}) = \{tv : 0 \le t \le 1\}
   $$
   이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, the pseudohyperbolic distance $\rho_{\mathbb{D}}(u, v) = |u - v|/|1 - \overline{v}u|$ on the unit disc $\mathbb{D}$, the function $\operatorname{Cay}_p$ and the matrix $N_p$ for $p \in \mathfrak{H}$, $\operatorname{artanh}$, hyperbolic lines, ideal points, hyperbolic segments and rays, the hyperbolic length $\ell_{\mathfrak{H}}$, the set $\mathbb{T}$ of complex numbers of modulus $1$, and $\operatorname{Bih}(\mathbb{D})$ are those of their entries.

**Hyperbolic distance on the disc.** For $u$, $v \in \mathbb{D}$ we have $0 \le \rho_{\mathbb{D}}(u, v) < 1$, so the real number
$$
d_{\mathbb{D}}(u, v) = 2\operatorname{artanh}\rho_{\mathbb{D}}(u, v)
$$
is defined. It is called the **hyperbolic distance** between $u$ and $v$ in $\mathbb{D}$. We call $(\mathbb{D}, d_{\mathbb{D}})$ the **disc model** of the hyperbolic distance on the upper half-plane.

The following hold. Below, $p \in \mathfrak{H}$ and $u$, $v \in \mathbb{D}$.

1. (**A distance-preserving bijection**) $d_{\mathbb{D}}$ is a metric on $\mathbb{D}$, and $\operatorname{Cay}_p$ is a distance-preserving bijection from $(\mathfrak{H}, d_{\mathfrak{H}})$ to $(\mathbb{D}, d_{\mathbb{D}})$. A subset of $\mathbb{D}$ is open in $(\mathbb{D}, d_{\mathbb{D}})$ if and only if it is open in $\mathbb{C}$.
2. (By the hyperbolic cosine)
   $$
   \begin{aligned}
   &\cosh d_{\mathbb{D}}(u, v) \\
   &\quad = 1 + \frac{2|u - v|^2}{(1 - |u|^2)(1 - |v|^2)}.
   \end{aligned}
   $$
3. (Distance from the center)
   $$
   \begin{aligned}
   d_{\mathbb{D}}(0, u) &= \ln\frac{1 + |u|}{1 - |u|}, \\
   |u| &= \tanh\frac{d_{\mathbb{D}}(0, u)}{2}.
   \end{aligned}
   $$
   If $r > 0$, then $\{u \in \mathbb{D} : d_{\mathbb{D}}(0, u) = r\}$ is the Euclidean circle with center $0$ and radius $\tanh\dfrac{r}{2}$. $\operatorname{Cay}_p$ maps the hyperbolic circle with center $p$ and radius $r$ to this circle.
4. (Isometries of the disc) If $f \in \operatorname{Bih}(\mathbb{D})$, then $d_{\mathbb{D}}(f(u), f(v)) = d_{\mathbb{D}}(u, v)$. In particular, multiplication by a complex number $\lambda$ with $|\lambda| = 1$ and the function whose value at $u$ is $\overline{u}$ preserve $d_{\mathbb{D}}$. If $A \in SL_2(\mathbb{R})$ and $h_A(p) = p$, then $|h_A'(p)| = 1$ and $\operatorname{Cay}_p(h_A(z)) = h_A'(p)\operatorname{Cay}_p(z)$ for every $z \in \mathfrak{H}$.
5. (Hyperbolic length) If $\gamma : [a, b] \to \mathbb{R}^2$ is a continuously differentiable curve in $\mathfrak{H}$, $\varpi : \mathbb{R}^2 \to \mathbb{C}$ is the map carrying $\mathbb{R}^2$ to $\mathbb{C}$, and $g = \operatorname{Cay}_p \circ \varpi \circ \gamma$, then
   $$
   \ell_{\mathfrak{H}}(\gamma) = \int_a^b \frac{2|g'(t)|}{1 - |g(t)|^2}\,dt.
   $$
6. (**Images of hyperbolic lines**) A set $L \subseteq \mathfrak{H}$ is a hyperbolic line if and only if there are real numbers $\alpha$, $\beta$, $\gamma$ with $\beta^2 + \gamma^2 > 4\alpha^2$ and
   $$
   \begin{aligned}
   &\operatorname{Cay}_p(L) = \{u \in \mathbb{D} : \\
   &\quad \alpha|u|^2 + \beta\operatorname{Re} u \\
   &\qquad + \gamma\operatorname{Im} u + \alpha = 0\}.
   \end{aligned}
   $$
   We have $p \in L$ if and only if $\alpha = 0$, and then this set is a diameter of $\mathbb{D}$, that is, $\{t\zeta : -1 < t < 1\}$ for some $\zeta \in \mathbb{T}$. If $\alpha \ne 0$, this set is $\{u \in \mathbb{D} : |u - c|^2 = |c|^2 - 1\}$ for a complex number $c$ with $|c| > 1$. If the ideal points of $L$ are $P$, $Q$, then
   $$
   \begin{aligned}
   &\{\jmath(\zeta) : \zeta \in \mathbb{T}, \\
   &\ \ 2\alpha + \beta\operatorname{Re}\zeta + \gamma\operatorname{Im}\zeta = 0\} \\
   &\quad = \{N_pP, N_pQ\}.
   \end{aligned}
   $$
7. (**Rays starting at the center**) If $\zeta \in \mathbb{T}$, then $\{t\zeta : 0 \le t < 1\}$ is the image under $\operatorname{Cay}_p$ of a hyperbolic ray starting at $p$, and that ray goes to the ideal point $P$ with $N_pP = \jmath(\zeta)$. Every hyperbolic ray starting at $p$ arises in this way from exactly one $\zeta$. If $w \in \mathfrak{H}$, $w \ne p$ and $v = \operatorname{Cay}_p(w)$, then the $\zeta$ of the hyperbolic ray starting at $p$ and passing through $w$ is $v/|v|$, and
   $$
   \operatorname{Cay}_p([p, w]_{\mathfrak{H}}) = \{tv : 0 \le t \le 1\}.
   $$
:::

## 직관

상반평면에서는 모든 점이 쌍곡 거리로 똑같은 자격을 갖는데도, 그림에서는 어느 점도 한가운데처럼 보이지 않습니다. 한 점 $p$를 골라 그 점을 중심에 놓고 다시 그린 그림이 원판입니다. $p$에서 보는 거리는 원판에서 중심까지의 유클리드 거리만으로 정해지고, $p$에서 뻗는 쌍곡 반직선은 곧은 반지름이 됩니다. 한 점 둘레에서 일어나는 일, 곧 각이나 회전이나 원을 다룰 때 원판이 편한 까닭입니다.

원판에서도 가장자리로 갈수록 자가 짧아집니다. 중심에서 $|u| = \tfrac{1}{2}$까지의 거리는 $\ln 3$이고 $|u| = \tfrac{9}{10}$까지는 $\ln 19$입니다. 가장자리에 닿으려면 끝없이 가야 하고, 가장자리의 점 하나하나가 이상점입니다. 상반평면에서는 실수축과 $[1 : 0]$으로 나뉘어 보이던 이상점이 원판에서는 한 원으로 모입니다.

중심을 지나지 않는 쌍곡 직선은 원판에서도 원의 호입니다. $|u - c|^2 = |c|^2 - 1$은 중심 사이의 거리의 제곱이 두 반지름의 제곱의 합 $1 + (|c|^2 - 1)$과 같다는 뜻이고, 이것은 그 원이 단위원과 직각으로 만난다는 말입니다.

:::figure{name="disc-model-of-hyperbolic-distance" alt="위에는 상반평면에서 p = i를 중심으로 하는 쌍곡원과 p를 지나는 쌍곡 직선, 주황 허수축, 초록 점선인 직선 Re z = 1이 있다. 아래에는 이것을 옮긴 원판이 있다. 쌍곡원은 동심원, p를 지나는 직선은 지름, 초록 직선은 호가 되었다."}
$p$를 옮기면 $\operatorname{Cay}_p$로 옮긴 아래의 그림이 바뀝니다. 파랑은 중심이 $p$이고 반지름이 $1$, $2$, $3$인 쌍곡원, 회색은 $p$를 지나는 쌍곡 직선입니다. 주황 허수축과 초록 직선 $\operatorname{Re} z = 1$의 상은 $p$가 그 위에 있을 때만 지름입니다. 원판의 가장자리에 적은 $0$, $1$, $[1 : 0]$은 이상점 $\jmath(0)$, $\jmath(1)$, $[1 : 0]$이 가는 자리입니다.
:::

## 증명

:::idea
두 거리의 관계는 $\tanh(d/2)$로 본 등식 하나이다. 나머지는 상반평면에서 증명한 것을 케일리 변환의 식에 넣어 옮긴다. 쌍곡 직선은 케일리 변환의 역함수를 일차식에 넣고 분모를 없앤다. 반지름은 쌍곡탄젠트의 덧셈 공식으로 거리 매개를 직접 만든다.
:::

:::hint
$u = \operatorname{Cay}_p(z)$이면 $z(1 - u) = p - \overline{p}u$이다. $|z|^2|1 - u|^2$과 $\operatorname{Re} z\,|1 - u|^2$을 $u$로 적어 보라.
:::

:::hint
$s$, $s'$이 실수이고 $t = \tanh(s/2)$, $t' = \tanh(s'/2)$일 때 $\rho_{\mathbb{D}}(t\zeta, t'\zeta)$는 얼마인가?
:::

:::proof
"거리 (3)"은 [[hyperbolic-distance|상반평면의 쌍곡 거리]], "역쌍곡 (6)"은 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], "케일리 (2)"는 [[cayley-transform|케일리 변환]]의 번호이다. $p = x_0 + y_0i$($x_0$, $y_0$은 실수, $y_0 > 0$)로 쓴다.

**1의 증명.** 거리 (3)에 의해 $z$, $w \in \mathfrak{H}$이면 $\rho_{\mathbb{D}}(\operatorname{Cay}_p(z), \operatorname{Cay}_p(w)) = \tanh(d_{\mathfrak{H}}(z, w)/2)$이고, 역쌍곡 (4)에 의해 $d_{\mathbb{D}}(\operatorname{Cay}_p(z), \operatorname{Cay}_p(w)) = d_{\mathfrak{H}}(z, w)$이다. 케일리 (1)에 의해 $\operatorname{Cay}_p : \mathfrak{H} \to \mathbb{D}$는 전단사이므로 $d_{\mathfrak{H}}$의 네 조건이 $d_{\mathbb{D}}$로 옮겨진다. $\operatorname{Cay}_p$와 그 역함수는 정칙함수이므로 $\mathbb{C}$의 거리로 연속이다. 따라서 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)에서 마지막 문장이 나온다.

**2의 증명.** $t = \rho_{\mathbb{D}}(u, v) = \tanh(d_{\mathbb{D}}(u, v)/2)$이다. 역쌍곡 (6)에 의해
$$
\cosh d_{\mathbb{D}}(u, v) = \frac{1 + t^2}{1 - t^2} = 1 + \frac{2t^2}{1 - t^2}
$$
이다. [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (2)에 의해 $1 - t^2 = (1 - |u|^2)(1 - |v|^2)/|1 - \overline{v}u|^2$이므로 $t^2/(1 - t^2) = |u - v|^2/\bigl((1 - |u|^2)(1 - |v|^2)\bigr)$이다.

**3의 증명.** $\rho_{\mathbb{D}}(u, 0) = |u|$이므로 $\operatorname{artanh}$의 정의와 역쌍곡 (4)에서 두 식이 나온다. $\tanh$는 순증가이므로 $d_{\mathbb{D}}(0, u) = r$인 것은 정확히 $|u| = \tanh(r/2)$일 때이고, $\tanh(r/2) < 1$이므로 이 원의 점은 모두 $\mathbb{D}$에 든다. $\operatorname{Cay}_p(p) = 0$이므로 (1)에서 마지막 문장이 나온다.

**4의 증명.** 슈바르츠–픽 정리의 (3)에 의해 $f \in \operatorname{Bih}(\mathbb{D})$는 $\rho_{\mathbb{D}}$를 보존하므로 $d_{\mathbb{D}}$를 보존한다. $\lambda$를 곱하는 함수는 $\operatorname{Bih}(\mathbb{D})$의 원소이고(단위 원판의 쌍정칙 자기동형의 (3)), 켤레는 $|u - v|$와 $|1 - \overline{v}u|$를 바꾸지 않는다. $h_A(p) = p$이면 $F = \operatorname{Cay}_p \circ h_A \circ \operatorname{Cay}_p^{-1}$은 $\operatorname{Bih}(\mathbb{D})$의 원소이고 $F(0) = 0$이므로 $|\lambda| = 1$인 $\lambda$를 곱하는 함수이다. 곧 $\operatorname{Cay}_p(h_A(z)) = \lambda\operatorname{Cay}_p(z)$이고, $z = p$에서 미분하면 $\operatorname{Cay}_p'(p)h_A'(p) = \lambda\operatorname{Cay}_p'(p)$이다. 케일리 (1)에 의해 $\operatorname{Cay}_p'(p) \ne 0$이므로 $\lambda = h_A'(p)$이다.

**5의 증명.** $k = \varpi \circ \gamma$로 두면 $g = \operatorname{Cay}_p \circ k$이고, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $g'(t) = \operatorname{Cay}_p'(k(t))\,k'(t)$이다. $\mathfrak{H}$의 점 $z$에서 케일리 (1), (2)에 의해
$$
\begin{aligned}
&\frac{2|\operatorname{Cay}_p'(z)|}{1 - |\operatorname{Cay}_p(z)|^2} \\
&\quad = \frac{4y_0}{|z - \overline{p}|^2} \cdot \frac{|z - \overline{p}|^2}{4y_0\operatorname{Im} z} = \frac{1}{\operatorname{Im} z}
\end{aligned}
$$
이다. $z = k(t)$를 넣고 $|k'(t)|$를 곱하면 두 적분의 피적분함수가 같다(곡선의 쌍곡 길이의 (1)).

**6의 증명.** $a$, $b$, $c$를 실수라 하고 $q = a|p|^2 + bx_0 + c$로 두자. $u \ne 1$이고 $z(1 - u) = p - \overline{p}u$이면
$$
\begin{aligned}
|z|^2|1 - u|^2 &= |p|^2(1 + |u|^2) \\
&\quad - 2\operatorname{Re}(p^2\overline{u}), \\
\operatorname{Re} z\,|1 - u|^2 &= x_0(1 + |u|^2) \\
&\quad - 2\operatorname{Re}(p\overline{u}), \\
|1 - u|^2 &= 1 + |u|^2 - 2\operatorname{Re}\overline{u}
\end{aligned}
$$
이다. 첫째는 $|p - \overline{p}u|^2$을 펼친 것이고, 둘째는 $(p - \overline{p}u)(1 - \overline{u})$의 실수부이다. 그러므로
$$
\begin{aligned}
\alpha &= q, \\
\beta &= -2\operatorname{Re}(ap^2 + bp + c), \\
\gamma &= -2\operatorname{Im}(ap^2 + bp + c)
\end{aligned}
$$
로 두면
$$
\begin{aligned}
&|1 - u|^2\bigl(a|z|^2 + b\operatorname{Re} z + c\bigr) \\
&\quad = \alpha(1 + |u|^2) \\
&\qquad + \beta\operatorname{Re} u + \gamma\operatorname{Im} u
\end{aligned}
\qquad (*)
$$
이다. 한편 $\operatorname{Re}(ap^2 + bp + c) = q - 2ay_0^2$이고 $\operatorname{Im}(ap^2 + bp + c) = y_0(2ax_0 + b)$이므로 펼치면
$$
\beta^2 + \gamma^2 - 4\alpha^2 = 4y_0^2(b^2 - 4ac)
$$
이다. 거꾸로 실수 $\alpha$, $\beta$, $\gamma$가 주어지면 $a = (2\alpha + \beta)/(4y_0^2)$, $b = -\gamma/(2y_0) - 2ax_0$, $c = \alpha - a|p|^2 - bx_0$으로 두어 위의 세 식이 성립한다. $z \in \mathfrak{H}$, $u = \operatorname{Cay}_p(z)$이면 $u \ne 1$이고 $z(1 - u) = p - \overline{p}u$이므로 (*)에서 첫 문장이 나온다.

$0 = \operatorname{Cay}_p(p)$가 이 집합의 원소인 것은 정확히 $\alpha = 0$일 때이다. $\alpha = 0$이면 $\beta^2 + \gamma^2 > 0$이고, $\zeta = (-\gamma + \beta i)/\sqrt{\beta^2 + \gamma^2}$에 대하여 $\beta\operatorname{Re} u + \gamma\operatorname{Im} u = 0$인 복소수 $u$는 정확히 $\zeta$의 실수배이다. $\alpha \ne 0$이면 $c' = -(\beta + \gamma i)/(2\alpha)$로 두어 식을 $\alpha$로 나누면 $|u|^2 - 2\operatorname{Re}(\overline{c'}u) + 1 = 0$, 곧 $|u - c'|^2 = |c'|^2 - 1$이고, $|c'|^2 = (\beta^2 + \gamma^2)/(4\alpha^2) > 1$이다. $c'$이 진술의 $c$이다.

이상점을 보자. 케일리 (4)에 의해 $N_p$가 정하는 변환은 이상점 전체를 $\jmath(\mathbb{T})$로 보내는 전단사이고 $[1 : 0]$을 $\jmath(1)$로 보낸다. $\zeta \in \mathbb{T}$이고 $\zeta \ne 1$이면 $N_pP = \jmath(\zeta)$인 $P$는 실수 $s$에 대한 $\jmath(s)$이고 $\zeta = \operatorname{Cay}_p(s)$, 곧 $s(1 - \zeta) = p - \overline{p}\zeta$이다. (*)의 계산은 $z = s$, $u = \zeta$에서도 성립하므로
$$
\begin{aligned}
&|1 - \zeta|^2(as^2 + bs + c) \\
&\quad = 2\alpha + \beta\operatorname{Re}\zeta + \gamma\operatorname{Im}\zeta
\end{aligned}
$$
이다. 따라서 $P$가 $L$의 이상점인 것은 정확히 오른쪽이 $0$일 때이다. $\zeta = 1$이면 오른쪽은 $2\alpha + \beta = 4ay_0^2$이고, 이것이 $0$인 것은 정확히 $a = 0$, 곧 $[1 : 0]$이 $L$의 이상점일 때이다.

**7의 증명.** $\zeta \in \mathbb{T}$라 하고 실수 $s$에 대하여 $\tau(s) = \operatorname{Cay}_p^{-1}\bigl(\tanh(s/2)\,\zeta\bigr)$로 정하자. $t = \tanh(s/2)$, $t' = \tanh(s'/2)$이면 역쌍곡 (7)과 (3)에 의해
$$
\begin{aligned}
&\rho_{\mathbb{D}}(t\zeta, t'\zeta) = \frac{|t - t'|}{|1 - tt'|} \\
&\quad = \Bigl|\tanh\frac{s - s'}{2}\Bigr| \\
&\quad = \tanh\frac{|s - s'|}{2}
\end{aligned}
$$
이므로 (1)에 의해 $d_{\mathfrak{H}}(\tau(s), \tau(s')) = |s - s'|$이다. 쌍곡 선분과 반직선의 (1)의 (iii)에 의해 $\tau$는 어떤 쌍곡 직선의 거리 매개이고 $\tau(0) = p$이다. 그러므로 $\{\tau(s) : 0 \le s\}$는 $p$에서 시작하는 쌍곡 반직선이고, $\tanh$는 $0$ 이상인 실수 전체를 $0 \le t < 1$인 실수 전체로 보내므로(역쌍곡 (3)) 그 상은 $\{t\zeta : 0 \le t < 1\}$이다.

이 반직선은 어떤 이상점 $P$로 간다(쌍곡 선분과 반직선의 (4)). 이상점 $P'$을 $N_pP' = \jmath(\zeta)$로 잡자. $s$가 커지면 $\operatorname{Cay}_p(\tau(s)) = \tanh(s/2)\zeta$는 $\zeta$로 다가간다. $U$가 $P'$을 원소로 갖는 열린집합이면 $\{N_pQ : Q \in U\}$는 $\jmath(\zeta)$를 원소로 갖는 열린집합이므로([[moebius-transformation|뫼비우스 변환]]의 (7)) $\varepsilon > 0$이 있어 $|v - \zeta| < \varepsilon$이면 $\jmath(v)$가 그 집합에 든다([[extended-complex-plane|확장된 복소평면]]의 (4)). $1 - \tanh(s/2) < \varepsilon$인 $s$에서는 $N_p\jmath(\tau(s))$가 그 집합에 들고, 곧 $\jmath(\tau(s)) \in U$이다. $\tanh$는 순증가이고 값이 $1$에 얼마든지 가까워지므로 이런 $s$는 어떤 실수보다 큰 $s$ 전부를 포함한다. 따라서 반직선은 $P'$으로 가고 $P = P'$이다.

$p$에서 시작하는 쌍곡 반직선은 어떤 이상점 $P$로 가고, $N_pP = \jmath(\zeta)$인 $\zeta \in \mathbb{T}$는 정확히 하나이다. $p$에서 $P$로 가는 반직선은 하나이므로(쌍곡 선분과 반직선의 (5)) 그 반직선은 위에서 만든 것과 같다. $w \ne p$이면 $v \ne 0$이고 $\zeta = v/|v|$이면 $v = |v|\zeta$이므로 $w$는 이 $\zeta$의 반직선에 든다. $s = d_{\mathfrak{H}}(p, w)$이면 $w = \tau(s)$이고 쌍곡 선분과 반직선의 (2)의 (i)에 의해 $[p, w]_{\mathfrak{H}} = \{\tau(r) : 0 \le r \le s\}$이다. 그 상은 $\{t\zeta : 0 \le t \le |v|\} = \{tv : 0 \le t \le 1\}$이다.
:::

## 예시와 반례

:::example[원판에서 두 점의 거리]
$u = \tfrac{1}{2}$, $v = \tfrac{1}{2}i$이면 $|u - v|^2 = \tfrac{1}{2}$이고 $1 - |u|^2 = 1 - |v|^2 = \tfrac{3}{4}$이므로 (2)에 의해 $\cosh d_{\mathbb{D}}(u, v) = 1 + \tfrac{1}{9/16} = \tfrac{25}{9}$입니다. 거리는 약 $1.6807$입니다. 중심에서 $u$와 $v$까지의 거리는 (3)에 의해 모두 $\ln 3 \approx 1.0986$이고, 중심을 거쳐 가면 $2\ln 3 \approx 2.1972$로 더 멉니다.
:::

:::example[두 세로 쌍곡 직선의 상]
$p = i$라 합시다. 허수축은 계수가 $(0, 1, 0)$이고 $i$를 지납니다. (6)의 증명의 식으로 $\alpha = 0$, $\beta = -2\operatorname{Re} i = 0$, $\gamma = -2$이므로 상은 $\operatorname{Im} u = 0$인 지름입니다. 쌍곡 직선 $\operatorname{Re} z = 1$은 계수가 $(0, 1, -1)$이고 $\alpha = -1$, $\beta = 2$, $\gamma = -2$입니다. 상은 $|u|^2 - 2\operatorname{Re} u + 2\operatorname{Im} u + 1 = 0$, 곧 $|u - (1 - i)| = 1$인 호이고, $|1 - i|^2 = 2 = 1 + 1$이어서 단위원과 직각으로 만납니다. 양 끝은 $1$과 $-i$입니다.
:::

:::counterexample[원판에서도 유클리드 거리가 같다고 쌍곡 거리가 같지는 않다]
$0$과 $\tfrac{1}{4}$의 유클리드 거리와 $\tfrac{1}{2}$과 $\tfrac{3}{4}$의 유클리드 거리는 모두 $\tfrac{1}{4}$입니다. 앞의 쌍곡 거리는 $\ln\tfrac{5/4}{3/4} = \ln\tfrac{5}{3} \approx 0.5108$이고, 뒤의 것은 한 지름 위에 있으므로 $\ln 7 - \ln 3 = \ln\tfrac{7}{3} \approx 0.8473$입니다. 배율 $2/(1 - |u|^2)$이 중심에서 멀수록 크기 때문입니다.
:::

:::counterexample[쌍곡 선분의 상이 아닌 유클리드 선분]
$\tfrac{1}{2}$과 $\tfrac{1}{2}i$를 잇는 유클리드 선분의 가운데 점은 $\tfrac{1}{4} + \tfrac{1}{4}i$입니다. 이 점에서 두 끝까지의 거리는 (2)에 의해 모두 $\operatorname{arcosh}\bigl(1 + \tfrac{2 \cdot 1/8}{(7/8)(3/4)}\bigr) = \operatorname{arcosh}\tfrac{29}{21} \approx 0.8473$입니다. 합은 약 $1.6946$이고 두 끝의 거리 $1.6807$보다 큽니다. 두 점을 지나는 쌍곡 직선의 상은 중심 쪽으로 휜 호입니다.
:::

## 확인 질문

:::check[$d_{\mathbb{D}}(0, u) = 2$인 점 $u$의 절댓값은 얼마인가?]
(3)에 의해 $\tanh 1 \approx 0.7616$입니다. $\tfrac{\exp(2) - 1}{\exp(2) + 1}$로도 쓸 수 있습니다.
:::

:::check[$p$를 다른 점 $p'$으로 바꾸면 원판의 거리 $d_{\mathbb{D}}$가 달라지는가?]
달라지지 않습니다. $d_{\mathbb{D}}$의 정의에는 $p$가 나오지 않습니다. 달라지는 것은 $\mathfrak{H}$의 점이 원판의 어느 점으로 가는지이고, 두 그림은 $\operatorname{Cay}_{p'} \circ \operatorname{Cay}_p^{-1} \in \operatorname{Bih}(\mathbb{D})$로 서로 옮겨집니다.
:::
