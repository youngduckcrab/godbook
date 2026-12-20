---
title: 전체 측지 곡률
title_en: Total Geodesic Curvature
aliases: [측지 곡률의 적분, total geodesic curvature, integral of geodesic curvature]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "닫힌구간 위의 두 번 연속미분가능한 정칙 곡선 c 가 매개 곡면 𝐱 위에 주는 곡선에서, 측지 곡률에 속력을 곱한 것의 적분을 전체 측지 곡률 tgc^𝐱[c] 라 한다. 단위 속력이면 측지 곡률의 적분이다. 가역 다시 매기기에서 방향을 지키면 그대로이고 뒤집으면 부호가 바뀌며, 구간을 나누면 더해지고, 강체 운동과 0 이 아닌 수배로 바뀌지 않는다."
requires: [interval, riemann-integral, continuous-implies-integrable, fundamental-theorem-of-calculus-first-form, additivity-of-the-integral, oriented-integral, change-of-variables, curves-and-mean-value-inequality, signed-curvature, angle-function-of-plane-curve, regular-curve, regular-reparametrization, rigid-motion-of-rn, cosine-and-sine, definition-of-pi, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, angle-and-orthogonal-parametrization, curve-on-a-parametrized-surface, normal-and-geodesic-curvature, examples-of-curves-on-surfaces]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "16 Parallel transport, D Total geodesic curvature, p.137, parallel-new.tex:144–178; 6 Signed curvature, C Total signed curvature, p.57, plane-curves.tex:175–185"
    checked: original
    note: "출처는 매끄러운 단위 속력 곡선 γ : 𝕀 → Σ 의 전체 측지 곡률을 'Ψ(γ) := ∫_𝕀 k_g(t)·dt' 로 정의하고(원본의 매크로 이름은 tgc 이고 인쇄된 기호는 Ψ 이다), 조각마다 매끄러운 곡선에는 조각들의 전체 측지 곡률에 이음점의 부호 있는 바깥각을 더한 것으로 정의한다. 이 항목은 앞의 정의를 일반 속력으로 쓴 것이고((4)가 단위 속력의 경우이다), 기호 tgc 에 곡면과 매개변수 평면의 곡선을 함께 적는다. 바깥각을 더하는 정의는 두지 않는다. 출처는 평면에서 측지 곡률이 부호 곡률과 같으므로 같은 기호를 쓴다고 적는다. 확인 질문 '평면을 그대로 매개화한 곡면 위의 곡선이면 전체 측지 곡률은?'의 답 θ(b) − θ(a) 는 출처 6장 C 절의 전체 부호 곡률의 식 Ψ(γ) = θ(b) − θ(a) 와 같다."
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Example 1, p.81; p.82; Theorem 1.6 and Corollary 1.7, p.83; Remark after Example 3, p.84; Exercises 3.1, 1, 8(a), 9(a), pp.89–90"
    checked: original
    note: "출처는 호의 길이로 매개화한 경계 곡선을 따라 측지 곡률의 적분 ∫_{∂R} κ_g ds 를 쓰고(Theorem 1.6 의 첫 항), Corollary 1.7 의 증명에서 이것을 'the geodesic curvature integral' 이라 부른다. p.84 의 Example 3 뒤 Remark 는 κ_g 의 부호가 곡선의 방향과 곡면의 방향에 따르고, 곡면을 c 배 하면 호의 길이가 c 배, 측지 곡률이 1/c 배가 되어 ∫_{∂R} κ_g ds 가 바뀌지 않는다고 적는다. (2)와 (5)의 (iii), 직관의 둘째 문단이 이것과 같다. 예 '구면의 위선 한 바퀴'는 출처 p.81 의 Example 1(단위 구면의 위선 u = u₀ 를 따라 φ₁₂ 를 계산해 홀로노미 2π cos u₀ 를 얻는 것. 출처의 u 는 북극에서 잰 각이다)과 같은 곡선을 다룬다. 출처의 연습문제 3.1.1(원환면·포물면·현수면의 위선의 홀로노미)과 3.1.8(a), 3.1.9(a)(포물면과 의구면의 경계 원의 측지 곡률과 ∫κ_g ds)도 위선을 따라 같은 적분을 계산하게 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], 매개 곡면 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 닫힌구간과 구간은 [[interval]], 리만 적분가능과 $\int_a^b$는 [[riemann-integral|리만 적분]], 정칙 곡선과 속력 $\lVert \gamma' \rVert$은 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기와 방향은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이다.

**전체 측지 곡률.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $a < b$이며, $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이라 하자. $\gamma = \mathbf{x} \circ c$로 두면 아래 (1)에 의해 $t$에서의 값이 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 리만 적분가능하다. 그 적분
$$
\operatorname{tgc}^{\mathbf{x}}[c] = \int_a^b \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert\,dt
$$
를 $c$가 주는 $\mathbf{x}$ 위의 곡선의 **전체 측지 곡률**(total geodesic curvature)이라 한다. 측지 곡률과 같이 $\gamma$만으로 정해지는 수가 아니므로 기호에 $\mathbf{x}$와 $c$를 모두 적는다.

다음이 성립한다. 아래에서 $\mathbf{x}$, $a$, $b$, $c$, $\gamma$는 위와 같다.

1. (잘 정의됨) $t$에서의 값이 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이고 리만 적분가능하다.
2. (다시 매기기) $a' < b'$이고 $h : [a', b'] \to [a, b]$가 $2$번 연속미분가능한 가역 다시 매기기라 하자. $h$가 방향을 지키면
   $$
   \operatorname{tgc}^{\mathbf{x}}[c \circ h] = \operatorname{tgc}^{\mathbf{x}}[c]
   $$
   이고, 방향을 뒤집으면 $\operatorname{tgc}^{\mathbf{x}}[c \circ h] = -\operatorname{tgc}^{\mathbf{x}}[c]$이다.
3. (구간 나누기) $a < m < b$이면
   $$
   \begin{aligned}
   \operatorname{tgc}^{\mathbf{x}}[c] &= \operatorname{tgc}^{\mathbf{x}}[c|_{[a, m]}] \\
   &\quad + \operatorname{tgc}^{\mathbf{x}}[c|_{[m, b]}]
   \end{aligned}
   $$
   이다.
4. (단위 속력) 모든 $t \in [a, b]$에서 $\lVert \gamma'(t) \rVert = 1$이면 $\operatorname{tgc}^{\mathbf{x}}[c] = \int_a^b \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,dt$이다.
5. (제한, 강체 운동, 수배)
   - (i) $V \subseteq U$가 열린집합이고 $c$의 값이 모두 $V$에 있으면 $\operatorname{tgc}^{\mathbf{x}|_V}[c] = \operatorname{tgc}^{\mathbf{x}}[c]$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이면 $\operatorname{tgc}^{f \circ \mathbf{x}}[c] = \operatorname{tgc}^{\mathbf{x}}[c]$이다.
   - (iii) $\lambda$가 $0$이 아닌 실수이고 $w \in \mathbb{R}^3$이면 $\operatorname{tgc}^{\lambda\mathbf{x} + w}[c] = \operatorname{tgc}^{\mathbf{x}}[c]$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ regular parametrized surface and $c : [a, b] \to U$ a $C^2$ regular curve, $\gamma = \mathbf{x} \circ c$. The **total geodesic curvature** is $\operatorname{tgc}^{\mathbf{x}}[c] = \int_a^b \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert\gamma'(t)\rVert\,dt$; the integrand is continuous.

2. Under an invertible $C^2$ reparametrization it is unchanged if the orientation is preserved and changes sign if it is reversed.
3. It is additive under subdivision of $[a, b]$.
4. For unit speed curves it is $\int_a^b \kappa_{\mathrm{g}}$.
5. It is unchanged by restriction of $\mathbf{x}$ to an open set, by rigid motions of $\mathbb{R}^3$ and by replacing $\mathbf{x}$ with $\lambda\mathbf{x} + w$, $\lambda \ne 0$.
:::

## 직관

측지 곡률은 곡선을 따라 단위 접벡터가 접평면 안에서 도는 빠르기를 호의 길이 하나당으로 잰 것입니다. 속력을 곱해 매개변수로 적분하면 호의 길이로 적분한 것이 되어, 곡선 전체에서 단위 접벡터가 곡면 안에서 모두 얼마나 돌았는지를 셉니다. 평면을 그대로 매개화한 곡면($\mathbf{x}(p) = (p_1, p_2, 0)$) 위의 곡선이라면 이것은 부호 곡률의 적분, 곧 단위 접벡터가 돈 각입니다(아래 확인 질문).

이렇게 센 양은 곡선을 어떤 빠르기로 지나는지에 기대지 않고, 거꾸로 지나면 도는 방향이 바뀌므로 부호만 바뀝니다. 곡면을 통째로 옮기거나 돌리거나 키우고 줄여도 각은 그대로이므로 바뀌지 않습니다. 측지 곡률 자체는 곡면을 $\lambda$배 키우면 $1/|\lambda|$배가 되지만, 길이가 $|\lambda|$배가 되어 곱은 그대로입니다.

## 증명

:::idea
피적분함수의 연속은 법곡률과 측지 곡률의 (9)이다. 다시 매기기는 측지 곡률이 $\varepsilon$배, 속력이 $|h'|$배가 되는 것과 $\varepsilon|h'| = h'$을 써서 치환 적분으로 옮긴다. 나머지는 측지 곡률의 성질과 적분의 구간 가법성이다.
:::

:::proof
**(1)** [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (9)를 $k = 2$에 쓰면 이 함수는 연속이고, [[continuous-implies-integrable|연속함수는 적분가능하다]]에 의해 리만 적분가능하다.

**(2)** $s \in [a', b']$에서 $g(t) = \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert$로 두자. $h$가 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$이라 하면, 법곡률과 측지 곡률의 (6)에 의해 $c \circ h$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s) = \varepsilon\,\kappa_{\mathrm{g}}^{\mathbf{x}}[c](h(s))$이다. [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)에 의해 $\lVert (\gamma \circ h)'(s) \rVert = |h'(s)|\,\lVert \gamma'(h(s)) \rVert$이고, 같은 항목의 정의에 의해 $h'(s)$의 부호는 $\varepsilon$이므로 $\varepsilon|h'(s)| = h'(s)$이다. 따라서
$$
\begin{aligned}
&\kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s)\,\lVert (\gamma \circ h)'(s) \rVert \\
&\quad = g(h(s))\,h'(s)
\end{aligned}
$$
이다. $g$는 (1)에 의해 연속이고 $h$는 연속미분가능하므로 [[change-of-variables|치환 적분]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{tgc}^{\mathbf{x}}[c \circ h] &= \int_{a'}^{b'} g(h(s))\,h'(s)\,ds \\
&= \int_{h(a')}^{h(b')} g
\end{aligned}
$$
이다. 다시 매기기의 (5)의 (i)에 의해 방향을 지키면 $h(a') = a$, $h(b') = b$이므로 이 값은 $\operatorname{tgc}^{\mathbf{x}}[c]$이고, 뒤집으면 $h(a') = b$, $h(b') = a$이므로 [[oriented-integral|방향 있는 적분]]의 정의에 의해 $-\int_a^b g = -\operatorname{tgc}^{\mathbf{x}}[c]$이다.

**(3)** 정칙 곡선의 (1)의 (ii)에 의해 $c|_{[a, m]}$과 $c|_{[m, b]}$는 $2$번 연속미분가능한 정칙 곡선이고, 법곡률과 측지 곡률의 (8)의 (i)에 의해 그 측지 곡률은 $c$의 측지 곡률을 제한한 것이다. 속력도 제한한 것이다. 따라서 두 전체 측지 곡률은 $\int_a^m g$와 $\int_m^b g$이고, [[additivity-of-the-integral|적분의 구간 가법성]]의 (1)에 의해 그 합은 $\int_a^b g$이다.

**(4)** 정의에 $\lVert \gamma'(t) \rVert = 1$을 넣는다.

**(5)** (i) 법곡률과 측지 곡률의 (8)의 (i)에 의해 측지 곡률이 같고, $\mathbf{x}|_V \circ c = \gamma$이므로 속력도 같다. (ii) $f(y) = Qy + w_0$이면 $(f \circ \mathbf{x}) \circ c = f \circ \gamma$이고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $(f \circ \gamma)'(t) = Q\gamma'(t)$이며 $Q$가 직교행렬이므로 속력이 같다. 법곡률과 측지 곡률의 (8)의 (ii)에 의해 측지 곡률도 같다. (iii) $((\lambda\mathbf{x} + w) \circ c)'(t) = \lambda\gamma'(t)$이므로 속력은 $|\lambda|$배이고, 법곡률과 측지 곡률의 (8)의 (iii)에 의해 측지 곡률은 $|\lambda|^{-1}$배이다. 곱은 그대로이다.
:::

## 예시와 반례

:::example[구면의 위선 한 바퀴]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표를 띠 $S = \{p : |p_1| < \pi/2\}$로 제한한 것이라 하자. $-\pi/2 < u_0 < \pi/2$이고 $d(s) = (u_0, s)$($0 \le s \le 2\pi$), $\eta = \mathbf{x} \circ d$라 하자. [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (3)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[d](s) = -\sin u_0/(r\cos u_0)$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $\mathbf{x}$는 직교 매개화이고 $G_{\mathbf{x}}(p) = r^2\cos^2 p_1$이므로, 곡면 위 곡선의 예의 (1)의 (iii)에 의해 속력은 $\lVert \eta'(s) \rVert = \sqrt{G_{\mathbf{x}}(d(s))} = r\cos u_0$이다. 따라서
$$
\begin{aligned}
\operatorname{tgc}^{\mathbf{x}}[d] &= \int_0^{2\pi} (-\sin u_0)\,ds \\
&= -2\pi \sin u_0
\end{aligned}
$$
이다. 적도($u_0 = 0$)에서는 $0$이고, 북극에 가까운 작은 위선일수록 $-2\pi$에 가깝다. 같은 위선을 $\tilde{d}(s) = (u_0, -s)$($-2\pi \le s \le 0$)로 거꾸로 돌면 (2)에 의해 $2\pi \sin u_0$이다.
:::

:::counterexample[측지 곡률의 적분은 상이 같아도 다를 수 있다]
같은 구면 좌표에서 $d$ 대신 $d_2(s) = (u_0, s)$($0 \le s \le 4\pi$)를 쓰면 상은 같은 위선이지만, 위선을 두 바퀴 돌아 $\operatorname{tgc}^{\mathbf{x}}[d_2] = -4\pi \sin u_0$이다. 또 $d_3(s) = (u_0, 2s)$($0 \le s \le \pi$)는 $d$를 $s$에서의 값이 $2s$인 방향을 지키는 가역 다시 매기기 $[0, \pi] \to [0, 2\pi]$로 다시 매긴 것이어서 (2)에 의해 $-2\pi \sin u_0$이다. 전체 측지 곡률은 곡선의 상이 아니라 매개변수 곡선과 그 지나는 방식(몇 바퀴, 어느 방향)에 따라 정해진다.
:::

## 확인 질문

:::check[평면을 그대로 매개화한 곡면 위의 곡선이면 전체 측지 곡률은?]
매개변수 평면의 곡선 $c$가 돈 각이다. $\mathbf{x}(p) = (p_1, p_2, 0)$([[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면에서 세 벡터를 차례로 $0$, $e_1$, $e_2$로 둔 것)이면 $\nu_{\mathbf{x}} = (0, 0, 1)$이고 $\gamma = (c_1, c_2, 0)$이므로 $\lVert \gamma' \rVert = \lVert c' \rVert$이다. 법곡률과 측지 곡률의 (4)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert c'(t) \rVert^3 = \det[(0, 0, 1)\ \gamma'(t)\ \gamma''(t)] = c_1'c_2'' - c_2'c_1''$이고, 이것을 $\lVert c'(t) \rVert^3$으로 나눈 것은 [[signed-curvature|부호 곡률]] $k_c(t)$이다. 따라서 $\operatorname{tgc}^{\mathbf{x}}[c] = \int_a^b \lVert c' \rVert k_c$이다. [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (2)에 의해 $c$의 각 함수 $\theta$가 있고, 그 (4)의 (i)에 의해 $\theta$는 연속미분가능하며 $\theta' = \lVert c' \rVert k_c$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (1)에 의해 이 적분은 $\theta$의 증가량 $\theta(b) - \theta(a)$이다.
:::

:::check[북극 근처의 작은 위선은 전체 측지 곡률도 0 에 가까운가?]
그렇지 않다. 위의 예에서 $u_0$이 $\pi/2$에 가까운 위선은 길이가 $2\pi r\cos u_0$으로 $0$에 가깝지만 전체 측지 곡률은 $-2\pi\sin u_0$으로 $-2\pi$에 가깝다. 길이와 측지 곡률의 크기 $\tan u_0/r$의 곱이 $2\pi\sin u_0$이어서, 길이가 줄어드는 만큼 측지 곡률의 크기가 커지기 때문이다.
:::
