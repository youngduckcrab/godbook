---
title: 곡률과 열률이 상수인 곡선
title_en: Curves of Constant Curvature and Torsion
aliases: [곡률과 열률이 일정한 곡선, 원기둥 나선의 판정, curves of constant curvature and torsion, constant curvature and torsion implies helix]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "곡률이 늘 양수 κ₀ 이고 열률이 늘 τ₀ 인 단위 속력 곡선은 곡률이 κ₀, 열률이 τ₀ 인 단위 속력 나선을 그 구간으로 제한해 고유 강체 운동 꼭 하나로 옮긴 것이다. τ₀ = 0 이면 반지름 1/κ₀ 인 원 위를 돌고, τ₀ ≠ 0 이면 나선이다. 거울에 비추는 운동이 필요 없는 것은 나선의 감긴 방향이 열률의 부호로 이미 정해지기 때문이다. 단위 속력이 아닌 곡선은 호의 길이로 다시 매겨 같은 꼴로 쓴다."
requires: [interval, real-valued-function, real-number-arithmetic, square-root-exists, cosine-and-sine, trigonometric-addition-formulas, real-function-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, rigid-motion-of-rn, examples-of-regular-curves, frenet-frame, torsion-of-a-curve, examples-of-frenet-frame, fundamental-theorem-of-space-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Exercise 5.15, p.53, torsion-new.tex:411–417; Advanced exercise 5.16, p.53, torsion-new.tex:420–423; B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; 해답 p.191, sol-new.tex:789–802; 3 Curvature, E Total curvature, Exercise 3.9, p.31, curve-curvature-new.tex:159–163; 6 Signed curvature, D Osculating circle, Proposition 6.8, p.60, plane-curves.tex:362–388"
    checked: original
    note: "출처 Exercise 5.15(p.53)는 ℝ 위에서 속력, 곡률, 열률이 상수인 곡선은 나선이고(원으로 퇴화할 수 있다) 알맞은 좌표계에서 어떤 상수 a, b 로 γ(t) = (a cos t, a sin t, bt) 라는 것을 보이라는 연습문제이고, 해답 쪽(p.191)은 Exercise 5.1 의 둘째 문장을 쓰라고만 적는다. 이 항목의 (1)과 (3)이 그 결론이다. 출처의 꼴은 시간을 다시 매기지 않으므로 속력이 √(a² + b²) 인 곡선만 담는다. 예를 들어 (cos 2t, sin 2t, 0) 은 속력이 2, 곡률이 1, 열률이 0 인데, (a cos t, a sin t, bt) 의 곡률이 1 이고 열률이 0 이면 b = 0, |a| = 1 이어서 속력이 1 이 되므로 이 곡선은 그 꼴로 쓸 수 없다. 이 항목은 단위 속력 곡선 β(u) = 𝔥_{a,b}(u/c) 로 진술하고, 단위 속력이 아닌 곡선은 (4)처럼 호의 길이를 거쳐 쓴다. 출처의 '알맞은 좌표계'가 방향을 지키는 것인지는 그 연습문제에 적혀 있지 않다. 이 항목의 (1)은 고유 강체 운동으로 충분하다는 것을 진술한다. 출처 Exercise 5.1(p.48)은 나선 (a cos t, a sin t, bt) 의 곡률과 열률을 구하고 모든 κ > 0 과 τ 에 곡률이 κ, 열률이 τ 인 나선이 있다고 결론하라는 연습문제이다. 출처 Advanced exercise 5.16(p.53)은 |γ(t) − γ(t + ℓ)| 이 ℓ 에만 기대는 smooth 곡선이 나선(직선이나 원으로 퇴화할 수 있다)이라는 것을 보이라는 연습문제이고, 해답 쪽(p.191)은 그 함수의 도함수로 속력, 곡률, 열률을 나타낸 뒤 Exercise 5.15 를 쓰라고 적는다. 예시 '나선을 따라 시각을 옮겨도 같은 나선'과 확인 질문 '곡률이 늘 $1$, 열률이 늘 $1$인 단위 속력 곡선의 나선은?'은 Exercise 5.1 의 나선과 그 결론(곡률과 열률을 주면 그런 나선이 있다)을 쓰는 것과 같은 발상이다. 예시 '열률이 0 인 곡선은 원 위를 돈다'의 곡선 (sin s, 1 − cos s, 0) 은 출처 Proposition 6.8(p.60)의 증명이 부호 있는 곡률이 상수 k 인 평면 곡선으로 얻는 σ(s) = ((1/k)·sin(ks), (1/k)·(1 − cos(ks))) 에서 k = 1 인 것과 같은 곡선이고, 그 증명은 이 곡선이 반지름 1/|k| 인 원 위를 돈다고 적는다(plane-curves.tex:386–388). 예시 '나선을 따라 시각을 옮겨도 같은 나선'이 쓰는 나선 (2cos t, 2sin t, t) 의 곡률 2/5 는 출처 Exercise 3.9(p.31)가 나선 (a·cos t, a·sin t, b·t) 의 곡률을 구하게 하는 것과 같은 계산이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 존재와 유일성 증명을 통독했다"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. $3$번 연속미분가능한 곡선과 제한은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 단위 속력 곡선과 $t_0$에서 잰 호의 길이 함수 $s_{\gamma, t_0}$는 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]], 고유 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 나선 $\mathfrak{h}_{a,b}$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 것이다.

$\kappa_0$이 양수이고 $\tau_0$이 실수라 하자. [[examples-of-frenet-frame|프레네 틀의 예]]의 (2)에서처럼
$$
\begin{aligned}
a &= \frac{\kappa_0}{\kappa_0^2 + \tau_0^2}, \quad b = \frac{\tau_0}{\kappa_0^2 + \tau_0^2}, \\
c &= \sqrt{a^2 + b^2}
\end{aligned}
$$
로 두고, $u$에서의 값이 $\mathfrak{h}_{a,b}(u/c)$인 곡선 $\beta : \mathbb{R} \to \mathbb{R}^3$을 생각한다. 그 항목의 (2)에 의해 $0 < a$이고, $\beta$는 모든 $k$에서 $k$번 연속미분가능한 단위 속력 곡선이며 곡률이 늘 $\kappa_0$, 열률이 늘 $\tau_0$이다. 이 항목에서 글자 $a$, $b$, $c$, $\beta$는 이 뜻으로만 쓴다.

1. (단위 속력 곡선) $I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 단위 속력 곡선이며, 모든 $s \in I$에서 $\kappa_\gamma(s) = \kappa_0$이고 $\tau_\gamma(s) = \tau_0$이라 하자. 그러면 고유 강체 운동 $f$로서 모든 $s \in I$에서
   $$
   \gamma(s) = f(\beta(s))
   $$
   인 것이 정확히 하나 있다. $\tau_0 \ne 0$이면 $f$는 이 등식을 만족하는 강체 운동 가운데서도 하나뿐이다.
2. (역방향) $I$가 구간이고 $f$가 고유 강체 운동이면, $s$에서의 값이 $f(\beta(s))$인 곡선 $I \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 단위 속력 곡선이고 곡률이 늘 $\kappa_0$, 열률이 늘 $\tau_0$이다.
3. (열률이 $0$이면 원) $\tau_0 = 0$이면 $b = 0$, $a = c = 1/\kappa_0$이고 모든 실수 $u$에서
   $$
   \begin{aligned}
   &\beta(u) \\
   &\quad = \kappa_0^{-1}\bigl(\cos(\kappa_0 u),\ \sin(\kappa_0 u),\ 0\bigr)
   \end{aligned}
   $$
   이다. 따라서 (1)의 $\gamma$와 $f(x) = Qx + q$($Q$는 직교행렬, $q \in \mathbb{R}^3$)에 대하여 모든 $s \in I$에서
   $$
   \begin{aligned}
   \lVert \gamma(s) - q \rVert &= 1/\kappa_0, \\
   \langle \gamma(s) - q, Qe_3 \rangle &= 0
   \end{aligned}
   $$
   이다. 곧 $\gamma$는 점 $q$를 지나고 $Qe_3$에 수직인 평면 위의, 중심이 $q$이고 반지름이 $1/\kappa_0$인 원 위를 움직인다. 여기서 $e_3 = (0, 0, 1)$이다.
4. (정칙 곡선) $I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이며, 모든 $t \in I$에서 $\kappa_\gamma(t) = \kappa_0$이고 $\tau_\gamma(t) = \tau_0$이라 하자. $t_0 \in I$이면 고유 강체 운동 $f$로서 모든 $t \in I$에서
   $$
   \gamma(t) = f\bigl(\beta(s_{\gamma, t_0}(t))\bigr)
   $$
   인 것이 정확히 하나 있다.
:::

:::english
Let $\kappa_0 > 0$ and $\tau_0$ be real numbers, put $a = \kappa_0/(\kappa_0^2 + \tau_0^2)$, $b = \tau_0/(\kappa_0^2 + \tau_0^2)$, $c = \sqrt{a^2 + b^2}$, and let $\beta : \mathbb{R} \to \mathbb{R}^3$ be the unit-speed helix $\beta(u) = \mathfrak{h}_{a,b}(u/c)$, which has constant curvature $\kappa_0$ and constant torsion $\tau_0$.

1. (Unit-speed curves) If $\gamma : I \to \mathbb{R}^3$ is a 3 times continuously differentiable unit-speed curve with $\kappa_\gamma \equiv \kappa_0$ and $\tau_\gamma \equiv \tau_0$, then there is exactly one proper rigid motion $f$ with $\gamma(s) = f(\beta(s))$ for all $s \in I$. If $\tau_0 \ne 0$, it is the only rigid motion with this property.
2. (Converse) For every interval $I$ and proper rigid motion $f$, the curve on $I$ whose value at $s$ is $f(\beta(s))$ is a unit-speed curve with curvature $\kappa_0$ and torsion $\tau_0$.
3. (Zero torsion gives a circle) If $\tau_0 = 0$, then $\beta(u) = \kappa_0^{-1}(\cos(\kappa_0 u), \sin(\kappa_0 u), 0)$, and for $\gamma$ as in (1) with $f(x) = Qx + q$ we have $\lVert \gamma(s) - q \rVert = 1/\kappa_0$ and $\langle \gamma(s) - q, Qe_3 \rangle = 0$: the curve runs on a circle of radius $1/\kappa_0$.
4. (Regular curves) If $\gamma : I \to \mathbb{R}^3$ is a 3 times continuously differentiable regular curve with $\kappa_\gamma \equiv \kappa_0$ and $\tau_\gamma \equiv \tau_0$, and $t_0 \in I$, then there is exactly one proper rigid motion $f$ with $\gamma(t) = f(\beta(s_{\gamma, t_0}(t)))$ for all $t \in I$.
:::

## 직관

곡률과 열률이 상수이면 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]가 말하는 "걷는 규칙"이 매 순간 같습니다. 같은 규칙으로 걷는 곡선은 나선이 이미 하나 있으므로([[examples-of-frenet-frame|프레네 틀의 예]]의 (2)), 기본정리의 유일성에 의해 모든 그런 곡선은 그 나선을 돌리고 민 것입니다. 열률이 $0$이면 나선이 위로 올라가지 않으므로 원이 됩니다.

거울에 비추는 운동이 필요 없는 까닭은 $b$의 부호가 $\tau_0$의 부호와 같기 때문입니다. 오른나사로 감긴 곡선이 주어지면 비교할 나선도 처음부터 오른나사로 고르고($b > 0$), 왼나사이면 왼나사로 고릅니다($b < 0$). 그래서 두 곡선은 감긴 방향이 같고, 돌리고 미는 것만으로 겹칩니다. 거꾸로 거울로 비추면 감긴 방향이 바뀌어 열률의 부호가 바뀌므로, $\tau_0 \ne 0$이면 거울을 섞은 운동으로는 겹칠 수 없습니다.

나선을 따라가며 보면 어느 점에서나 모양이 같다는 것도 이 정리로 설명됩니다. $\beta$의 시각을 $\sigma$만큼 옮긴 곡선, 곧 $s$에서의 값이 $\beta(s + \sigma)$인 곡선 $\mathbb{R} \to \mathbb{R}^3$도 곡률과 열률이 $\kappa_0$, $\tau_0$인 단위 속력 곡선이므로, (1)에 의해 그것은 $\beta$를 고유 강체 운동으로 옮긴 것입니다.

## 증명

:::idea
$\gamma$와 $\beta$를 구간 $I$로 제한한 곡선은 속력이 $1$로 같고 곡률과 열률이 같으므로 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)를 쓴다. (4)는 $\gamma$를 호의 길이로 다시 매긴 곡선에 (1)을 쓴다.
:::

:::hint
$\beta$는 $\mathbb{R}$ 위의 곡선이므로, 기본정리를 쓰려면 먼저 $\beta$를 $I$로 제한한 곡선의 곡률과 열률이 그대로라는 것을 확인해야 합니다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호, "호 (n)"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 번호, "틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "열률 (n)"은 [[torsion-of-a-curve|열률]]의 번호, "기본정리 (n)"은 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 번호, "강체 (n)"은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 번호이다.

*제한한 곡선.* $I$가 구간이면 $\beta|_I$는 모든 $k$에서 $k$번 연속미분가능하고 $(\beta|_I)' = \beta'|_I$이므로(곡선 (1)의 (iv)) 단위 속력 곡선이다. 호 (3)의 (i)에 의해 정칙 곡선이다. 틀 (4)에 의해 모든 $s \in I$에서 $\kappa_{\beta|_I}(s) = \kappa_\beta(s) = \kappa_0 > 0$이고 $\mathbf{n}_{\beta|_I} = \mathbf{n}_\beta|_I$, $\mathbf{b}_{\beta|_I} = \mathbf{b}_\beta|_I$이다. 틀 (3)에 의해 $\mathbf{n}_\beta$는 $1$번 연속미분가능하므로 곡선 (1)의 (iv)에 의해 $(\mathbf{n}_\beta|_I)' = \mathbf{n}_\beta'|_I$이다. 열률 (1)에 의해 모든 $s \in I$에서
$$
\tau_{\beta|_I}(s) = \langle \mathbf{n}_\beta'(s), \mathbf{b}_\beta(s) \rangle = \tau_\beta(s) = \tau_0
$$
이다.

**(1).** $\gamma$는 호 (3)의 (i)에 의해 정칙 곡선이고 곡률이 늘 $\kappa_0 > 0$이다. 위에 의해 $\gamma_1 = \beta|_I$와 $\gamma_2 = \gamma$는 $3$번 연속미분가능한 정칙 곡선이고 곡률이 늘 양수이며, 모든 $s \in I$에서 속력이 $1$, 곡률이 $\kappa_0$, 열률이 $\tau_0$으로 같다. 기본정리 (2)의 (ii)에 의해 고유 강체 운동 $f$로서 $\gamma = f \circ (\beta|_I)$인 것이 정확히 하나 있고, 이것이 첫 문장이다. $\tau_0 \ne 0$이면 $\tau_{\beta|_I}$가 $0$이 아닌 점이 있으므로 기본정리 (2)의 (iii)이 둘째 문장이다.

**(2).** $\beta|_I$는 위에서 본 대로 모든 $k$에서 $k$번 연속미분가능한 단위 속력 곡선이다. 강체 (6)의 (i), (ii)에 의해 $f \circ (\beta|_I)$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력이 $1$이다. 기본정리 (3)에 의해 곡률과 열률은 $\beta|_I$의 것, 곧 $\kappa_0$과 $\tau_0$이다.

**(3).** $\tau_0 = 0$이면 $b = 0/\kappa_0^2 = 0$, $a = \kappa_0/\kappa_0^2 = 1/\kappa_0$이고, $a > 0$이므로 $c = \sqrt{a^2} = a$이다([[square-root-exists|제곱근]]의 유일성). 따라서 $u/c = \kappa_0 u$이고 $\beta(u) = \mathfrak{h}_{a,0}(\kappa_0 u) = (a\cos(\kappa_0 u), a\sin(\kappa_0 u), 0)$이다. 이 점과 원점 $0_{\mathbb{R}^3}$ 사이의 거리는 $a\sqrt{\cos^2(\kappa_0 u) + \sin^2(\kappa_0 u)} = a$이고([[cosine-and-sine|코사인과 사인]]의 $\cos^2 + \sin^2 = 1$), $\langle \beta(u), e_3 \rangle = 0$이다. (1)의 $f(x) = Qx + q$에 대하여 $\gamma(s) - q = Q\beta(s)$이므로, 강체 (3)의 $\lVert Qx \rVert = \lVert x \rVert$와 $\langle Qx, Qy \rangle = \langle x, y \rangle$에 의해 $\lVert \gamma(s) - q \rVert = \lVert \beta(s) \rVert = 1/\kappa_0$이고 $\langle \gamma(s) - q, Qe_3 \rangle = \langle \beta(s), e_3 \rangle = 0$이다.

**(4).** $s = s_{\gamma, t_0}$, $J = s(I)$, $h = s^{-1} : J \to I$로 두자(글자 $s$, $J$, $h$는 이 문단에서만 이 뜻으로 쓴다). 호 (1)의 (ii), (2)의 (i), (ii)에 의해 $J$는 구간이고, $h$는 방향을 지키는 $3$번 연속미분가능한 가역 다시 매기기이며, $\eta = \gamma \circ h$는 $3$번 연속미분가능한 단위 속력 곡선이다. 틀 (5)에 의해 모든 $u \in J$에서 $\kappa_\eta(u) = \kappa_\gamma(h(u)) = \kappa_0$이고, 열률 (5)에 의해 $\tau_\eta(u) = \tau_\gamma(h(u)) = \tau_0$이다. (1)을 $\eta$에 쓰면 고유 강체 운동 $f$로서 모든 $u \in J$에서 $\eta(u) = f(\beta(u))$인 것이 정확히 하나 있다.

이 $f$가 성질을 갖는다. $t \in I$이면 $s(t) \in J$이고 $h(s(t)) = t$이므로 $\gamma(t) = \eta(s(t)) = f(\beta(s(t)))$이다. 하나뿐이다. 고유 강체 운동 $g$가 모든 $t \in I$에서 $\gamma(t) = g(\beta(s(t)))$를 만족하면, $u \in J$에서 $t = h(u)$로 두어 $\eta(u) = \gamma(h(u)) = g(\beta(s(h(u)))) = g(\beta(u))$이므로 (1)의 "정확히 하나"에 의해 $g = f$이다. $\blacksquare$
:::

## 예시와 반례

:::example[나선을 따라 시각을 옮겨도 같은 나선]
$a = 2$, $b = 1$인 나선 $\mathfrak{h}_{2,1}$을 보면 [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)에 의해 곡률은 $2/5$, 열률은 $1/5$이고 $\kappa_0 = 2/5$, $\tau_0 = 1/5$에서 위의 $a$, $b$는 $(2/5)/(1/5) = 2$, $(1/5)/(1/5) = 1$로 같은 나선을 가리킵니다. 실수 $\varphi$에 대하여 $\eta(t) = \mathfrak{h}_{2,1}(t + \varphi)$로 두면, 각 $\varphi$만큼 $e_3$ 둘레로 도는 행렬
$$
R_\varphi = \begin{pmatrix} \cos\varphi & -\sin\varphi & 0 \\ \sin\varphi & \cos\varphi & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
는 행렬식이 $1$인 직교행렬이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해 모든 $t$에서
$$
\eta(t) = R_\varphi\,\mathfrak{h}_{2,1}(t) + (0,\ 0,\ \varphi)
$$
입니다. 곧 시각을 $\varphi$만큼 옮긴 나선은 축 둘레로 $\varphi$만큼 돌리고 축을 따라 $\varphi$만큼 민 것입니다. $\eta$와 $\mathfrak{h}_{2,1}$은 속력이 $\sqrt{5}$로 같고 곡률과 열률도 같으므로, [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (2)의 (ii)가 두 곡선에 주는 하나뿐인 고유 강체 운동이 바로 이것입니다.
:::

:::example[열률이 0 인 곡선은 원 위를 돈다]
$\gamma(s) = (\sin s,\ 1 - \cos s,\ 0)$은 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 예시 '원을 기본정리의 방정식으로 다시 짓기'의 곡선으로, 곡률이 늘 $1$, 열률이 늘 $0$인 단위 속력 곡선입니다. (3)에서 $\kappa_0 = 1$이면 $\beta(u) = (\cos u, \sin u, 0)$이고, $Q$를 $e_1$, $e_2$, $e_3$을 차례로 $-e_2$, $e_1$, $e_3$으로 보내는 행렬, 곧 열이 차례로 $-e_2$, $e_1$, $e_3$인 행렬(행렬식이 $1$인 직교행렬)로, $q = (0, 1, 0)$으로 두면 $Q\beta(s) + q = \cos s\,(-e_2) + \sin s\,e_1 + q = (\sin s,\ 1 - \cos s,\ 0) = \gamma(s)$입니다. 중심은 $q = (0, 1, 0)$이고 반지름은 $1$입니다.
:::

## 확인 질문

:::check[곡률이 늘 $1$, 열률이 늘 $1$인 단위 속력 곡선의 나선은?]
$\kappa_0 = \tau_0 = 1$이면 $a = b = 1/2$, $c = \sqrt{1/2} = 1/\sqrt{2}$이고 $\beta(u) = \mathfrak{h}_{1/2,1/2}(\sqrt{2}\,u) = (\tfrac{1}{2}\cos(\sqrt{2}u),\ \tfrac{1}{2}\sin(\sqrt{2}u),\ \tfrac{\sqrt{2}}{2}u)$입니다. 반지름 $1/2$인 원기둥에 오른나사로 감긴 나선이고, (1)에 의해 그런 곡선은 모두 이것을 고유 강체 운동으로 옮긴 것입니다.
:::

:::check[(1)에서 $\tau_0 = 0$이면 왜 강체 운동이 하나뿐이라고 할 수 없는가?]
$\tau_0 = 0$이면 $\beta$는 $e_3$에 수직인 평면 $\{x : \langle x, e_3 \rangle = 0\}$ 위를 돌고, 대각성분이 $1, 1, -1$인 대각행렬 $D$에 대해 $D\beta(u) = \beta(u)$입니다. 그래서 $\gamma = f \circ \beta|_I$이면 $\gamma = f \circ D \circ \beta|_I$이기도 하고, $x$에서의 값이 $f(Dx)$인 함수는 행렬식이 $-1$인 직교행렬 부분을 가지는 강체 운동입니다. 고유 강체 운동에 한하면 여전히 하나뿐입니다.
:::
