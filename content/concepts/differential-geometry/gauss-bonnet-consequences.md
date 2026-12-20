---
title: 좌표 직사각형의 가우스–보네 공식의 따름
title_en: Consequences of the Gauss–Bonnet Formula for Coordinate Rectangles
aliases: [좌표 직사각형의 가우스–보네 정리의 따름, 측지선으로 둘러싸인 좌표 직사각형, consequences of the Gauss-Bonnet formula for coordinate rectangles, geodesic coordinate rectangles]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "세 번 연속미분가능한 직교 매개화의 좌표 직사각형 T 에서, 가우스 곡률의 위아래 한계에 넓이를 곱한 것이 가우스 곡률의 적분과 네 변의 전체 측지 곡률의 합을 어림한다. 가우스 곡률이 T 에서 0 이상이면 그 합은 0 이하이고, 모든 점에서 양수이면 음수이며, 0 이상일 때 합이 0 인 것은 정확히 T 에서 가우스 곡률이 0 일 때이다. 네 변의 측지 곡률이 늘 0 이면(특히 네 변이 측지선이면) 가우스 곡률의 적분은 0 이므로, 가우스 곡률이 모든 점에서 양수이거나 모든 점에서 음수인 좌표 직사각형의 네 변을 모두 측지선으로 다시 매길 수는 없다."
requires: [real-function-space, interval, riemann-integral, linearity-of-the-integral, closed-box-in-rn, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, riemann-integral-on-a-box, consequences-of-the-lebesgue-criterion-in-rn, k-times-continuously-differentiable, hyperbolic-cosine-and-sine, fundamental-theorem-of-calculus-first-form, derivative-rules, regular-reparametrization, arc-length-parametrization-of-regular-curve, regular-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, area-of-a-parametrized-surface, surface-of-revolution, gauss-and-mean-curvature, examples-of-gauss-curvature, gauss-curvature-of-orthogonal-parametrization, normal-and-geodesic-curvature, total-geodesic-curvature, local-gauss-bonnet-for-coordinate-rectangles, gauss-bonnet-examples, geodesic-on-a-parametrized-surface, geodesic-curvature-zero-iff-geodesic]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Corollary 1.5, p.82; Corollary 1.7, p.83; Remark after Corollary 1.7 and Example 3, p.84; Exercises 3.1, 2, 9, 12, pp.89–90; 2.3 Exercises 2.3, 14, p.65"
    checked: original
    note: "출처 Corollary 1.5(p.82)는 직교 매개화 안의 단순연결 영역 R 의 경계 곡선이 측지선이면 ∬_R K dA = 2π 라고 진술한다. 이 항목의 (3)의 (i)은 그 좌표 직사각형판이다. 좌표 직사각형에서는 네 꼭짓점의 꺾인 각 π/2 가 모여 2π 가 되므로 첫 항이 0 이 된다. Corollary 1.7(p.83)은 측지 삼각형에서 ∬_R K dA 가 내각의 합에서 π 를 뺀 것이라고 진술하고, 증명에서 경계가 측지선이므로 'the geodesic curvature integral drops out' 이라고 적는다. 그 뒤 Remark(p.84)는 K = 0, 1, −1 인 경우를 보라고 하며, K > 0 이면 삼각형이 닫히는 데 π 보다 많이, K < 0 이면 적게 걸린다고 적는다. 이 항목의 (2)는 같은 부호 관계를 좌표 직사각형의 네 변의 전체 측지 곡률로 진술한다. Example 3(p.84)은 단위 구면의 모자에서 ∬K dA 를 가우스–보네로 구하고 K = 1 이어서 그것이 모자의 넓이와 같다고 확인한다. 이 항목의 (1)의 (iii)은 가우스 곡률이 상수 k 인 좌표 직사각형에서 첫 항이 k 와 넓이의 곱이라는 것이다. 연습문제 3.1.9(p.90)는 유사구의 조각 M_r 에서 경계 원의 측지 곡률과 가우스–보네 정리로 ∬K dA 를 구하고, M_r 의 넓이를 직접 구해 그것으로 ∬_M K dA 의 값을 끌어내라고 한다. 예시 '유사구의 좌표 직사각형의 넓이'가 같은 계산을 좌표 직사각형에서 한다. 연습문제 2.3.14(p.65)는 서로 직교하는 두 직선족으로 이중으로 선직된 곡면이 K = 0 임을 가우스 방정식으로 보이라고 하고, 연습문제 3.1.12(p.90)는 그 결과를 네 직선이 만드는 작은 사각형 둘레의 홀로노미로 다시 증명하고, 늘 직각으로 만나는 두 측지선족이 있을 때도 그 결과가 성립하는지 묻는다. 이 항목의 (3)의 (iii)은 네 변의 측지 곡률이 늘 0 인 좌표 직사각형에 대한 같은 발상의 진술이다. 연습문제 3.1.2(p.89)는 K > 0, K = 0, K < 0 인 곡면에 닫힌 측지선이 있을 수 있는지 묻는다."
  - ref: petrunin-curves-and-surfaces
    loc: "17 Gauss–Bonnet formula, A Formulation, 17.1 Theorem, p.140, gauss-bonnet.tex:11–17; C Spherical case, 17.10 Proposition, p.142–143, gauss-bonnet.tex:176–194"
    checked: original
    note: "출처 17.1 Theorem 은 위상적 원판 Δ 에서 Ψ(∂Δ) + ∬_Δ K = 2π 이고(Ψ 는 출처의 전체 측지 곡률 기호), 이음점의 바깥각을 Ψ 에 넣는다. C절(p.142)은 평면에서는 K 가 0 이어서 이 식이 Ψ(∂Δ) = 2π 가 된다고 적고, 17.10 Proposition(p.143)은 단위 구면(K ≡ 1)에서 그것을 GB(P) = Ψ(∂P) + area P − 2π = 0 으로 진술한다. 이 항목의 (1)의 (iii)에서 k = 0, k = 1 로 둔 것이 그 두 경우의 좌표 직사각형판이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 좌표 직사각형과 넓이 $\operatorname{Area}(\mathbf{x}; T)$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)와 정의, 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 전체 측지 곡률 $\operatorname{tgc}^{\mathbf{x}}[c]$는 [[total-geodesic-curvature|전체 측지 곡률]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]]의 것이다. 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 호의 길이로 다시 매기기는 [[arc-length-parametrization-of-regular-curve|호의 길이로 다시 매기기]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $\mathbf{x} : U \to \mathbb{R}^3$은 $3$번 연속미분가능한 직교 매개화이고, $T \subseteq U$는 $\mathbf{x}$의 좌표 직사각형이며, $\beta_1$, $\beta_2$, $\beta_3$, $\beta_4$는 [[local-gauss-bonnet-for-coordinate-rectangles|좌표 직사각형의 가우스–보네 공식]]의 $T$의 네 변이다. 그 항목의 (2)에 의해 $p$에서의 값이 $K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}$인 함수는 $T$ 위에서 리만 적분가능하고
$$
\begin{aligned}
&\int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp \\
&\quad = -\sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m]
\end{aligned}
$$
이다. 이 수를 아래에서 **첫 항**이라 부르고, $\sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m]$을 **네 변의 합**이라 부른다(두 이름은 이 항목 안에서만 쓴다).

1. (넓이로 하는 어림) $\operatorname{Area}(\mathbf{x}; T) = \int_T \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp$이다. $m$, $M$은 실수이다.
   - (i) $T$의 모든 점 $p$에서 $m \le K_{\mathbf{x}}(p)$이면 $m\operatorname{Area}(\mathbf{x}; T)$는 첫 항 이하이고, 네 변의 합은 $-m\operatorname{Area}(\mathbf{x}; T)$ 이하이다.
   - (ii) $T$의 모든 점 $p$에서 $K_{\mathbf{x}}(p) \le M$이면 첫 항은 $M\operatorname{Area}(\mathbf{x}; T)$ 이하이고, 네 변의 합은 $-M\operatorname{Area}(\mathbf{x}; T)$ 이상이다.
   - (iii) $k$가 실수이고 $T$의 모든 점 $p$에서 $K_{\mathbf{x}}(p) = k$이면 첫 항은 $k\operatorname{Area}(\mathbf{x}; T)$이고, 네 변의 합은 $-k\operatorname{Area}(\mathbf{x}; T)$이다.
2. (부호)
   - (i) $T$의 모든 점에서 $K_{\mathbf{x}} \ge 0$이면 네 변의 합은 $0$ 이하이다. $T$의 모든 점에서 $K_{\mathbf{x}} \le 0$이면 네 변의 합은 $0$ 이상이다.
   - (ii) $T$의 모든 점에서 $K_{\mathbf{x}} > 0$이면 네 변의 합은 음수이다. $T$의 모든 점에서 $K_{\mathbf{x}} < 0$이면 네 변의 합은 양수이다.
   - (iii) $T$의 모든 점에서 $K_{\mathbf{x}} \ge 0$이거나 $T$의 모든 점에서 $K_{\mathbf{x}} \le 0$이라 하자. 그러면 네 변의 합이 $0$인 것은 정확히 $T$의 모든 점에서 $K_{\mathbf{x}} = 0$일 때이다.
3. (측지 곡률이 $0$인 네 변)
   - (i) $m \in \{1, 2, 3, 4\}$와 $\beta_m$의 정의역의 모든 $t$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_m](t) = 0$이면, 네 변의 합과 첫 항은 모두 $0$이다.
   - (ii) $m \in \{1, 2, 3, 4\}$에 대하여, $\beta_m$의 정의역의 모든 $t$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_m](t) = 0$인 것은 정확히 [[geodesic-curvature-zero-iff-geodesic|측지 곡률이 0 인 것과 측지선]]의 (3)에서 $c = \beta_m$이고 $t_0$이 $\beta_m$의 정의역의 왼쪽 끝점일 때의 $c \circ h$, 곧 $\beta_m$을 호의 길이로 다시 매긴 곡선이 $\mathbf{x}$의 측지선일 때이고, 정확히 $2$번 연속미분가능한 어떤 가역 다시 매기기로 $\beta_m$을 다시 매긴 것이 $\mathbf{x}$의 측지선일 때이다. 특히 $\beta_m$이 $\mathbf{x}$의 측지선이면 $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_m]$은 늘 $0$이다. 따라서 네 변이 모두 $\mathbf{x}$의 측지선이면 (i)의 가정이 성립한다.
   - (iii) $T$의 모든 점에서 $K_{\mathbf{x}} > 0$이거나 $T$의 모든 점에서 $K_{\mathbf{x}} < 0$이면, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_m](t) \ne 0$인 $m$과 $t$가 있다. 그 $\beta_m$은 $2$번 연속미분가능한 어떤 가역 다시 매기기로도 $\mathbf{x}$의 측지선이 되지 않는다. 또 $T$의 모든 점에서 $K_{\mathbf{x}} \ge 0$이거나 $T$의 모든 점에서 $K_{\mathbf{x}} \le 0$이고 (i)의 가정이 성립하면, $T$의 모든 점에서 $K_{\mathbf{x}} = 0$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^3$ orthogonal parametrization, $T \subseteq U$ a coordinate rectangle with sides $\beta_1, \dots, \beta_4$ traversed counterclockwise, so that $\int_T K\sqrt{EG} = -\sum_m \operatorname{tgc}^{\mathbf{x}}[\beta_m]$.

1. $\operatorname{Area}(\mathbf{x}; T) = \int_T \sqrt{EG}$. If $m \le K \le M$ on $T$, then $m\operatorname{Area} \le \int_T K\sqrt{EG} \le M\operatorname{Area}$ and $-M\operatorname{Area} \le \sum_m \operatorname{tgc}^{\mathbf{x}}[\beta_m] \le -m\operatorname{Area}$ (each bound separately); if $K \equiv k$ on $T$, the sum is $-k\operatorname{Area}$.
2. If $K \ge 0$ on $T$ the sum is $\le 0$, and $< 0$ if $K > 0$ everywhere on $T$; similarly with reversed signs. If $K$ has one sign on $T$, the sum is $0$ exactly when $K \equiv 0$ on $T$.
3. If all four sides have geodesic curvature identically $0$ (for instance, if they are geodesics), then $\int_T K\sqrt{EG} = 0$. A side has $\kappa_{\mathrm{g}} \equiv 0$ exactly when its arc length reparametrization, or some $C^2$ invertible reparametrization, is a geodesic. Hence if $K > 0$ everywhere on $T$ or $K < 0$ everywhere on $T$, some side cannot be reparametrized into a geodesic; and if $K$ has one sign on $T$ and all four sides have $\kappa_{\mathrm{g}} \equiv 0$, then $K \equiv 0$ on $T$.
:::

## 직관

평면의 직사각형은 네 변이 곧고 네 꼭짓점에서 직각으로 꺾여 닫힙니다. 꺾이는 각이 모두 합쳐 $2\pi$여서 변이 휠 몫이 남지 않습니다. 좌표 직사각형의 가우스–보네 공식은 곡면에서는 이 셈에 첫 항이 끼어든다고 말합니다. 꼭짓점의 몫은 여전히 $4 \cdot \pi/2 = 2\pi$이므로, 네 변의 합은 첫 항을 꼭 갚아야 합니다. 가우스 곡률이 양수인 곳(구면처럼)에서는 네 변을 합쳐서 보면 곡면 안에서 직사각형의 안쪽으로 오목하게 휘어야 직각으로 닫히고(네 변의 합이 음수), 음수인 곳(유사구처럼)에서는 합쳐서 바깥쪽으로 부풀어야 합니다(네 변의 합이 양수). 한 변씩 보면 반대로 휘는 변도 있을 수 있습니다. 북반구에 놓인 구면의 좌표 직사각형에서 남쪽 위선 변은 바깥쪽으로 휩니다. 그래서 가우스 곡률이 모든 점에서 양수이거나 모든 점에서 음수인 곳에서는 네 변이 모두 곡면 안에서 곧은, 곧 측지 곡률이 늘 $0$인 좌표 직사각형이 없습니다((3)의 (iii)). 평면처럼 가우스 곡률이 $0$인 곳에는 그런 직사각형이 있습니다.

첫 항은 가우스 곡률을 넓이 요소 $\sqrt{EG}$로 적분한 것이므로, 가우스 곡률의 한계에 넓이를 곱하면 첫 항이 어림됩니다((1)). 가우스 곡률이 상수 $k$이면 첫 항은 $k$와 넓이의 곱이고, 네 변의 측지 곡률만 재면 넓이를 얻습니다.

(2)의 (iii)과 (3)의 (iii)에서 가우스 곡률의 부호가 한 가지라는 가정은 뺄 수 없습니다. 가우스 곡률이 양수인 곳과 음수인 곳이 함께 있으면 첫 항이 지워져 $0$이 될 수 있습니다(아래 반례).

## 증명

:::idea
첫 항과 네 변의 합은 좌표 직사각형의 가우스–보네 공식에 의해 부호만 다르다. (1)과 (2)의 (i)은 적분의 단조성이고, (2)의 (ii), (iii)은 $0$ 이상이고 연속인 함수의 적분이 양수이거나 $0$이라는 사실이다. (3)은 측지 곡률이 $0$이면 전체 측지 곡률이 $0$이라는 것과, 측지 곡률이 $0$인 것과 측지선의 관계이다.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 $E$, $G$, $K$, $\kappa_{\mathrm{g}}$, $\operatorname{tgc}$의 아래첨자와 위첨자를 뺀다. $p$에서의 값이 $\sqrt{E(p)G(p)}$인 함수를 $\eta$, $K\eta$를 $f$로 쓴다(두 글자는 이 증명 안에서만 쓴다). [[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (1)에 의해 $\eta$는 $U$의 모든 점에서 양수이다. [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)에 의해 $T$는 비퇴화 닫힌 상자이고 콤팩트하며 조르당 가측이다.

**(1)** 직교 매개화이므로 $F = 0$이고, 넓이의 정의와 그 항목의 (1)에 의해 $\eta$는 $T$ 위에서 리만 적분가능하며 $\operatorname{Area}(\mathbf{x}; T) = \int_T \sqrt{EG - F^2} = \int_T \eta$이다. 좌표 직사각형의 가우스–보네 공식의 (2)에 의해 $f$도 $T$ 위에서 리만 적분가능하다. $\eta > 0$이므로 (i)의 가정에서 $T$의 모든 점에서 $m\eta(p) \le K(p)\eta(p) = f(p)$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)과 (2)에 의해
$$
m\operatorname{Area}(\mathbf{x}; T) = \int_T m\eta \le \int_T f
$$
이다. 첫 항이 네 변의 합에 $-1$을 곱한 것이므로 네 변의 합은 $-m\operatorname{Area}(\mathbf{x}; T)$ 이하이다. (ii)는 부등식의 방향만 바꾸어 같다. (iii)은 $m = M = k$로 두고 (i)과 (ii)를 함께 쓴 것이다.

**(2)** (i) $K \ge 0$이면 $T$의 모든 점에서 $f(p) \ge 0$이므로 조르당 가측 집합 위의 적분의 성질의 (2)에 의해 첫 항이 $0$ 이상이고, 네 변의 합은 $0$ 이하이다. $K \le 0$이면 $-f$에 같은 것을 쓰고 같은 성질의 (1)을 쓴다.

(ii) $T$는 비퇴화 닫힌 상자이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)에 의해 $\int_T f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 뜻의 적분과 같다. $K > 0$이면 $T$의 모든 점에서 $f(p) = K(p)\eta(p) > 0$이므로 [[consequences-of-the-lebesgue-criterion-in-rn|리만–르베그 판정의 따름]]의 (3)의 (ii)에 의해 $0 < \int_T f$이고, 네 변의 합은 음수이다. $K < 0$이면 $-f$에 같은 것을 쓴다.

(iii) $T$의 모든 점에서 $K = 0$이면 $f = 0$이어서 첫 항이 $0$이고(조르당 가측 집합 위의 적분의 성질의 (2)에서 $m = M = 0$), 네 변의 합도 $0$이다. 거꾸로 네 변의 합이 $0$이라 하자. 그러면 첫 항 $\int_T f$가 $0$이다. $T$의 모든 점에서 $K \ge 0$인 경우, $f$는 $T$의 모든 점에서 $0$ 이상이고 좌표 직사각형의 가우스–보네 공식의 (2)에 의해 $T$ 위에서 연속이다. 따라서 리만–르베그 판정의 따름의 머리말의 불연속점의 집합 $D_f$는 공집합이고, 그 항목의 (3)의 (i)에 의해 $\{p \in T : 0 < f(p)\} \subseteq D_f = \emptyset$이다. 곧 $T$의 모든 점에서 $f(p) = 0$이고, $\eta(p) > 0$이므로 $K(p) = 0$이다. $K \le 0$인 경우는 $-f$에 같은 것을 쓴다.

**(3)** (i) 각 $m$에서 $\operatorname{tgc}[\beta_m]$은 [[total-geodesic-curvature|전체 측지 곡률]]의 정의에 의해 늘 $0$인 함수의 적분이므로 [[riemann-integral|리만 적분]]의 (5)에 의해 $0$이다. 따라서 네 변의 합이 $0$이고, 첫 항도 $0$이다.

(ii) [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)에 의해 $\mathbf{x}$는 $2$번 연속미분가능하고, 좌표 직사각형의 가우스–보네 공식의 (1)에 의해 $\beta_m$은 닫힌구간 위의 $2$번 연속미분가능한 정칙 곡선이며 값이 모두 $U$에 있다. 따라서 [[geodesic-curvature-zero-iff-geodesic|측지 곡률이 0 인 것과 측지선]]의 가정이 $c = \beta_m$, $J = $ ($\beta_m$의 정의역)에서 성립하고, $t_0$을 그 정의역의 왼쪽 끝점으로 두고 그 항목의 (3)을 쓰면 첫 문장이다. $\beta_m$이 측지선이면 같은 항목의 (1)의 (ii)에 의해 측지 곡률이 늘 $0$이다.

(iii) $T$의 모든 점에서 $K > 0$이면 (2)의 (ii)에 의해 네 변의 합이 음수이므로 $0$이 아니고, (i)에 의해 (i)의 가정이 성립하지 않는다. 곧 $\kappa_{\mathrm{g}}[\beta_m](t) \ne 0$인 $m$과 $t$가 있다. $K < 0$일 때도 같다. 그 $\beta_m$을 $2$번 연속미분가능한 어떤 가역 다시 매기기로 다시 매긴 것이 측지선이면 (ii)에 의해 $\kappa_{\mathrm{g}}[\beta_m]$이 늘 $0$이어야 하므로 그런 다시 매기기는 없다. 마지막 문장: (i)의 가정이 성립하면 (i)에 의해 네 변의 합이 $0$이고, (2)의 (iii)에 의해 $T$의 모든 점에서 $K = 0$이다.
:::

## 예시와 반례

:::example[유사구의 좌표 직사각형의 넓이]
$\mathbf{x}$가 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (5)의 유사구이면 그 항목의 (5)에 의해 모든 점에서 가우스 곡률이 $-1$입니다. $0 < a_1 < b_1$, $a_2 < b_2$로 정한 좌표 직사각형 $T$에서 (1)의 (iii)을 $k = -1$로 쓰면 $\operatorname{Area}(\mathbf{x}; T)$는 네 변의 합과 같습니다. [[gauss-bonnet-examples|좌표 직사각형의 가우스–보네 공식의 예]]의 (4)에 의해 경선 쪽 두 변은 $0$이고 위선 쪽 두 변은 $-(b_2 - a_2)/\cosh b_1$과 $(b_2 - a_2)/\cosh a_1$이므로
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{x}; T) \\
&\quad = (b_2 - a_2)\Bigl(\frac{1}{\cosh a_1} - \frac{1}{\cosh b_1}\Bigr)
\end{aligned}
$$
입니다. 넓이를 직접 구해도 같습니다. [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (6)에 의해 넓이는 $(b_2 - a_2)\int_{a_1}^{b_1} \alpha_1(s)\lVert \alpha'(s) \rVert\,ds$이고, 피적분함수 $(1/\cosh s)(\sinh s/\cosh s) = \sinh s/(\cosh s)^2$는 $-1/\cosh s$의 도함수이므로([[derivative-rules|미분법의 규칙]]의 (5)) [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해 적분은 $1/\cosh a_1 - 1/\cosh b_1$입니다. $b_2 - a_2 = 2\pi$이면 $1/\cosh b_1 > 0$이므로 넓이는 $2\pi/\cosh a_1$보다 작고, [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $a_1 > 0$에서 $\cosh a_1 > 1$이므로 $2\pi/\cosh a_1 < 2\pi$입니다. $b_1$을 아무리 크게 잡아도 이 어림은 그대로입니다.
:::

:::counterexample[바깥 적도와 안쪽 적도 사이의 원환면 직사각형]
$0 < r < R$인 회전 원환면에서 $a_1 = 0$, $b_1 = \pi$인 좌표 직사각형을 봅니다. [[gauss-bonnet-examples|좌표 직사각형의 가우스–보네 공식의 예]]의 (1)과 (3)에 의해 경선 쪽 두 변의 측지 곡률은 $0$이고, 위선 쪽 두 변의 측지 곡률은 $-\sin \pi/(R - r) = 0$과 $\sin 0/(R + r) = 0$입니다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (5)에 의해 네 변이 주는 곡선의 속도는 $\pm\partial_1 \mathbf{x}$나 $\pm\partial_2 \mathbf{x}$이므로, 네 변의 속력은 [[surface-of-revolution|회전면]]의 (1)에 의해 차례로 $r$, $R - r$, $r$, $R + r$로 일정하므로, [[geodesic-curvature-zero-iff-geodesic|측지 곡률이 0 인 것과 측지선]]의 (1)에 의해 네 변은 모두 측지선입니다. (3)의 (i)과 맞게 첫 항은 같은 예의 (3)에 의해 $(b_2 - a_2)(\sin \pi - \sin 0) = 0$입니다. 그러나 가우스 곡률 $\cos p_1/\bigl(r(R + r\cos p_1)\bigr)$는 $0 \le p_1 < \pi/2$에서 양수이고 $\pi/2 < p_1 \le \pi$에서 음수입니다. 그래서 (2)의 (iii)과 (3)의 (iii)에서 "가우스 곡률이 $T$에서 한 부호"라는 가정을 빼면 결론이 거짓이 됩니다. 바깥쪽의 양의 곡률과 안쪽의 음의 곡률이 정확히 지워진 것입니다.
:::

## 확인 질문

:::check[구면 좌표의 좌표 직사각형에서 네 변의 측지 곡률이 모두 늘 0 일 수 있는가?]
없습니다. 구면 좌표를 띠 $\{p : |p_1| < \pi/2\}$로 제한한 것에서 가우스 곡률은 $r^{-2} > 0$이므로([[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (ii)) (3)의 (iii)에 의해 측지 곡률이 $0$이 아닌 변의 점이 있습니다. 직접 보아도, [[gauss-bonnet-examples|좌표 직사각형의 가우스–보네 공식의 예]]의 (1)에 $\alpha(t) = (r\cos t, r\sin t)$를 넣으면 위선 쪽 두 변의 측지 곡률은 $-\sin b_1/(r\cos b_1)$과 $\sin a_1/(r\cos a_1)$이고, 둘이 모두 $0$이려면 $-\pi/2 < a_1 < b_1 < \pi/2$에서 $\sin a_1 = \sin b_1 = 0$, 곧 $a_1 = b_1 = 0$이어야 하는데 $a_1 < b_1$과 어긋납니다.
:::

:::check[T 에서 가우스 곡률이 늘 1 이상이면 네 변의 합에 대해 무엇을 말할 수 있는가?]
(1)의 (i)을 $m = 1$로 쓰면 네 변의 합은 $-\operatorname{Area}(\mathbf{x}; T)$ 이하입니다. $T$는 비퇴화 닫힌 상자여서 부피가 양수이므로 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (2)의 (ii)에 의해 넓이가 양수이고, 네 변의 합은 음수입니다. 곧 네 변의 합의 절댓값은 넓이 이상이어야 합니다.
:::
