---
title: 프레네 틀의 예
title_en: Examples of Frenet Frames
aliases: [나선의 프레네 틀, 나선의 열률, 모멘트 곡선, 곡률과 열률이 상수인 나선, moment curve, helix torsion]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "나선 (a cos t, a sin t, bt) 의 프레네 틀을 구하면 곡률은 a/(a² + b²), 열률은 b/(a² + b²) 인 상수이고, 거꾸로 양수 κ₀ 와 실수 τ₀ 마다 곡률이 κ₀, 열률이 τ₀ 인 나선이 정확히 하나 있다. 모멘트 곡선 (t, t², t³) 의 곡률과 열률을 구하고, 곡률이 한 점에서 0 인 곡선 (t, t³, 0) 은 그 점에서 프레네 틀이 정의되지 않으며 양쪽 조각의 종법벡터가 서로 반대임을 본다."
requires: [interval, real-valued-function, real-number-arithmetic, square-root-exists, cosine-and-sine, derivatives-of-cosine-and-sine, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, curvature-formula, examples-of-regular-curves, examples-of-curvature, cross-product, frenet-frame, torsion-of-a-curve, frenet-serret-formulas, torsion-zero-iff-planar]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; C Frenet formulas, Exercise 5.6, p.50, torsion-new.tex:183–185; Semisolutions, Exercises 5.1 and 5.6, p.190, sol-new.tex:683–713, 736; F Fundamental theorem of space curves, Exercise 5.15, p.53, torsion-new.tex:411–417; Semisolutions, Exercise 5.15, p.191, sol-new.tex:789; 1 Definitions, D Smooth curves, Exercise 1.7, p.13, curves.tex:220–222"
    checked: original
    note: "출처 Exercise 5.1(p.48)은 나선 γ_{a,b}(t) = (a·cos t, a·sin t, b·t) 의 곡률과 열률을 구하고, 모든 κ > 0 과 τ 에 곡률이 κ, 열률이 τ 인 상수인 나선이 있음을 이끌라는 연습문제이다. 해답 쪽(p.190)은 t, n, b, κ ≡ a/(a²+b²), τ ≡ b/(a²+b²) 를 적고, (a, b) 를 (a/(a²+b²), b/(a²+b²)) 로 보내는 사상이 반평면 a > 0 을 자기 자신으로 전단사로 보낸다는 것을 보이면 된다고 적는다. 이 항목의 (1)이 그 계산이고 (2)가 그 전단사이다. 예 '열률이 음수인 나선'은 그 반평면에서 b < 0 인 점 (a, b) = (1/2, −1/2) 을 고른 것이다. 출처 Exercise 5.6(p.50)은 moment curve, 곧 t 에서의 값이 (t, t², t³) 인 곡선의 곡률과 열률을 구하라는 연습문제이고, 해답 쪽은 Exercise 3.5(b) 와 5.5 의 공식을 쓰라고만 적는다. 이 항목의 (3)이 그 계산이고, 반례 '모멘트 곡선의 열률은 상수가 아니다'는 그 계산의 값을 쓴다. 출처 Exercise 5.15(p.53)는 속력·곡률·열률이 상수인 곡선이 알맞은 좌표에서 나선이라는 것을 보이라는 연습문제이고, 해답 쪽(p.191)은 Exercise 5.1 의 둘째 진술을 쓰라고 적는다. 이 항목의 직관이 말하는 4단원의 결론을 정의역이 ℝ 이고 속력이 상수인 곡선에서 묻는 것이다. (4)의 곡선의 처음 두 성분이 그리는 삼차 포물선 y = x³ 은 출처 Exercise 1.7(p.13)이 매끄럽지만 정칙이 아닌 매개화를 찾으라고 하는 곡선이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 하나와 loc 범위 셋을 고치고, 읽는 순서를 어기던 4단원 항목 의존을 뺌"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, $3$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 나선 $\mathfrak{h}_{a,b}$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 것이고, 주법벡터 $\mathbf{n}_\gamma$, 종법벡터 $\mathbf{b}_\gamma$, 프레네 틀 $F_\gamma$는 [[frenet-frame|프레네 틀]], 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]], $K_\gamma$는 [[frenet-serret-formulas|프레네–세레 공식]]의 것이다. 외적은 [[cross-product|외적]]의 것이고, $e_1, e_2, e_3$은 $\mathbb{R}^3$의 표준기저이다.

1. (나선) $a$가 양수이고 $b$가 실수이며 $c = \sqrt{a^2 + b^2}$이라 하자. 나선 $\mathfrak{h}_{a,b}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률은 늘 $a/c^2 > 0$이며, 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\mathbf{t}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = c^{-1}(-a\sin t,\ a\cos t,\ b), \\
   &\mathbf{n}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = (-\cos t,\ -\sin t,\ 0), \\
   &\mathbf{b}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = c^{-1}(b\sin t,\ -b\cos t,\ a)
   \end{aligned}
   $$
   이고 $\tau_{\mathfrak{h}_{a,b}}(t) = b/c^2$이다. 따라서 $K_{\mathfrak{h}_{a,b}}$는 늘 같은 행렬이고, 그 $(2, 1)$ 성분은 $a/c$, $(3, 2)$ 성분은 $b/c$이다. 열률은 $b > 0$이면 늘 양수, $b < 0$이면 늘 음수, $b = 0$이면 늘 $0$이다.
2. (곡률과 열률이 주어진 상수인 나선) $\kappa_0$이 양수이고 $\tau_0$이 실수라 하자.
   - (i) $a = \kappa_0/(\kappa_0^2 + \tau_0^2)$, $b = \tau_0/(\kappa_0^2 + \tau_0^2)$이면 $0 < a$이고 $a^2 + b^2 = 1/(\kappa_0^2 + \tau_0^2)$이며, $\mathfrak{h}_{a,b}$의 곡률은 늘 $\kappa_0$, 열률은 늘 $\tau_0$이다. 양수 $a'$과 실수 $b'$으로 정한 나선 $\mathfrak{h}_{a',b'}$의 곡률이 늘 $\kappa_0$이고 열률이 늘 $\tau_0$이면 $a' = a$, $b' = b$이다.
   - (ii) (i)의 $a$, $b$와 $c = \sqrt{a^2 + b^2}$에 대하여 $\beta(u) = \mathfrak{h}_{a,b}(u/c)$로 정한 곡선 $\beta : \mathbb{R} \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 단위 속력 곡선이며, 모든 실수 $u$에서 $\kappa_\beta(u) = \kappa_0$, $\tau_\beta(u) = \tau_0$이다. 또 $\beta(0) = (a, 0, 0)$이고
     $$
     \begin{aligned}
     \mathbf{t}_\beta(0) &= c^{-1}(0,\ a,\ b), \\
     \mathbf{n}_\beta(0) &= (-1,\ 0,\ 0), \\
     \mathbf{b}_\beta(0) &= c^{-1}(0,\ -b,\ a)
     \end{aligned}
     $$
     이다.
3. (모멘트 곡선) $t$에서의 값이 $(t,\ t^2,\ t^3)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 모든 실수 $t$에서 $\gamma'(t) \times \gamma''(t) = (6t^2,\ -6t,\ 2)$, $\det[\gamma'(t) \; \gamma''(t) \; \gamma'''(t)] = 12$이며
   $$
   \begin{aligned}
   \kappa_\gamma(t) &= \frac{2\sqrt{9t^4 + 9t^2 + 1}}{(9t^4 + 4t^2 + 1)^{3/2}} > 0, \\
   \tau_\gamma(t) &= \frac{3}{9t^4 + 9t^2 + 1}
   \end{aligned}
   $$
   이다. 여기서 $x^{3/2}$은 $x\sqrt{x}$를 뜻한다. 열률은 늘 양수이고 $t = 0$에서 가장 큰 값 $3$을 갖는다. 글자 $\gamma$는 이 번호 안에서만 이 곡선을 가리킨다.
4. (곡률이 한 점에서 $0$인 곡선) $t$에서의 값이 $(t,\ t^3,\ 0)$인 곡선 $\eta : \mathbb{R} \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, $\kappa_\eta(t) = 0$인 것은 정확히 $t = 0$일 때이다. 따라서 $\eta$에는 $\mathbb{R}$ 위에서 프레네 틀이 정의되지 않는다. $\eta_+$, $\eta_-$를 $\eta$를 구간 $(0, \infty)$, $(-\infty, 0)$으로 제한한 곡선이라 하면 두 곡선은 곡률이 늘 양수이고, 모든 $t > 0$에서 $\mathbf{b}_{\eta_+}(t) = e_3$, 모든 $t < 0$에서 $\mathbf{b}_{\eta_-}(t) = -e_3$이며, 두 곡선의 열률은 늘 $0$이다.
:::

:::english
Notation is as in the earlier items. $e_1, e_2, e_3$ is the standard basis of $\mathbb{R}^3$.

1. (Helix) Let $a > 0$, $b$ real and $c = \sqrt{a^2 + b^2}$. The helix $\mathfrak{h}_{a,b}$ is a $k$ times continuously differentiable regular curve for every $k$, its curvature is constantly $a/c^2 > 0$, and for every real $t$
   $$
   \begin{aligned}
   &\mathbf{t}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = c^{-1}(-a\sin t,\ a\cos t,\ b), \\
   &\mathbf{n}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = (-\cos t,\ -\sin t,\ 0), \\
   &\mathbf{b}_{\mathfrak{h}_{a,b}}(t) \\
   &\quad = c^{-1}(b\sin t,\ -b\cos t,\ a),
   \end{aligned}
   $$
   and $\tau_{\mathfrak{h}_{a,b}}(t) = b/c^2$. Hence $K_{\mathfrak{h}_{a,b}}$ is constant, with $(2, 1)$ entry $a/c$ and $(3, 2)$ entry $b/c$. The torsion is positive if $b > 0$, negative if $b < 0$ and zero if $b = 0$.
2. (Helices with prescribed constant curvature and torsion) Let $\kappa_0 > 0$ and $\tau_0$ real.
   - (i) If $a = \kappa_0/(\kappa_0^2 + \tau_0^2)$ and $b = \tau_0/(\kappa_0^2 + \tau_0^2)$, then $a > 0$, $a^2 + b^2 = 1/(\kappa_0^2 + \tau_0^2)$, and $\mathfrak{h}_{a,b}$ has constant curvature $\kappa_0$ and constant torsion $\tau_0$. If a helix $\mathfrak{h}_{a',b'}$ with $a' > 0$ has constant curvature $\kappa_0$ and constant torsion $\tau_0$, then $a' = a$ and $b' = b$.
   - (ii) With $a$, $b$ as in (i) and $c = \sqrt{a^2 + b^2}$, the curve $\beta : \mathbb{R} \to \mathbb{R}^3$, $\beta(u) = \mathfrak{h}_{a,b}(u/c)$, is a $k$ times continuously differentiable regular unit-speed curve for every $k$, with $\kappa_\beta(u) = \kappa_0$ and $\tau_\beta(u) = \tau_0$ for every real $u$. Moreover $\beta(0) = (a, 0, 0)$ and
     $$
     \begin{aligned}
     \mathbf{t}_\beta(0) &= c^{-1}(0,\ a,\ b), \\
     \mathbf{n}_\beta(0) &= (-1,\ 0,\ 0), \\
     \mathbf{b}_\beta(0) &= c^{-1}(0,\ -b,\ a).
     \end{aligned}
     $$
3. (Moment curve) The curve $\gamma : \mathbb{R} \to \mathbb{R}^3$, $\gamma(t) = (t, t^2, t^3)$, is a $k$ times continuously differentiable regular curve for every $k$, and for every real $t$ we have $\gamma'(t) \times \gamma''(t) = (6t^2, -6t, 2)$, $\det[\gamma'(t) \; \gamma''(t) \; \gamma'''(t)] = 12$ and
   $$
   \begin{aligned}
   \kappa_\gamma(t) &= \frac{2\sqrt{9t^4 + 9t^2 + 1}}{(9t^4 + 4t^2 + 1)^{3/2}} > 0, \\
   \tau_\gamma(t) &= \frac{3}{9t^4 + 9t^2 + 1},
   \end{aligned}
   $$
   where $x^{3/2}$ means $x\sqrt{x}$. The torsion is always positive and attains its largest value $3$ at $t = 0$.
4. (A curve whose curvature vanishes at one point) The curve $\eta : \mathbb{R} \to \mathbb{R}^3$, $\eta(t) = (t, t^3, 0)$, is a $k$ times continuously differentiable regular curve for every $k$, and $\kappa_\eta(t) = 0$ exactly when $t = 0$. Hence the Frenet frame of $\eta$ is not defined on $\mathbb{R}$. If $\eta_+$, $\eta_-$ are the restrictions of $\eta$ to $(0, \infty)$, $(-\infty, 0)$, then both have everywhere positive curvature, $\mathbf{b}_{\eta_+}(t) = e_3$ for all $t > 0$, $\mathbf{b}_{\eta_-}(t) = -e_3$ for all $t < 0$, and both have zero torsion.
:::

## 직관

나선은 원기둥에 감긴 곡선이고, 어느 점에서 보아도 모양이 같습니다. 원기둥의 축을 따라 돌리고 밀어 올리는 고유 강체 운동이 나선을 자기 자신으로 옮기기 때문입니다. 그래서 곡률과 열률이 상수인 것은 놀랍지 않습니다. 주법벡터 $(-\cos t, -\sin t, 0)$은 늘 수평으로 축을 가리키고, 감긴 방향(오른나사인지 왼나사인지, 곧 $b$의 부호)이 열률의 부호를 정합니다.

(2)는 거꾸로, 양수 곡률과 아무 열률의 쌍마다 그 값을 갖는 나선이 하나씩 있다는 것입니다. 곡률과 열률이 같은 두 단위 속력 곡선은 고유 강체 운동으로 서로 옮겨진다는 다음 단원의 정리와 함께 쓰면, 구간 $I$ 위에서 곡률이 늘 $\kappa_0 > 0$이고 열률이 늘 $\tau_0$인 단위 속력 곡선은 (2)의 $\beta$를 $I$로 제한한 곡선을 고유 강체 운동으로 옮긴 것이라는 것이 나옵니다($\tau_0 = 0$이면 $\beta$는 원을 도는 곡선입니다). (4)는 곡률이 $0$인 점이 프레네 틀의 진짜 장애라는 예입니다. 변곡점을 지나며 곡선이 휘는 쪽이 바뀌어 주법벡터가 뒤집히고, 그래서 종법벡터도 뒤집힙니다.

## 증명

:::idea
모두 [[torsion-of-a-curve|열률]]의 (2)와 (3)의 외적 공식으로 계산하거나, 나선은 [[frenet-frame|프레네 틀]]의 정의대로 $\mathbf{t}_\gamma'$을 정규화해 계산한다. (2)는 $(a, b)$를 $(a/(a^2 + b^2),\ b/(a^2 + b^2))$로 보내는 사상을 두 번 하면 제자리로 돌아온다는 것과, 다시 매기기에서 곡률과 열률이 그대로라는 것을 쓴다.
:::

:::proof
"곡선 예 (n)"은 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 번호, "틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "열률 (n)"은 [[torsion-of-a-curve|열률]]의 번호이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos' = -\sin$, $\sin' = \cos$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\cos^2 t + \sin^2 t = 1$이다. 곡선의 도함수는 성분마다 계산하고, 외적은 [[cross-product|외적]]의 정의대로 성분으로 계산한다.

**(1).** 곡선 예 (2)의 (i)에 의해 $\mathfrak{h}_{a,b}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력은 늘 $c$, $\mathbf{t}_{\mathfrak{h}_{a,b}} = c^{-1}\mathfrak{h}_{a,b}'$이다. [[examples-of-curvature|곡률의 예]]의 (2)에 의해 곡률은 늘 $a/c^2$이고, $0 < a$이므로 양수이다. 성분마다 미분하면 $\mathbf{t}_{\mathfrak{h}_{a,b}}'(t) = c^{-1}(-a\cos t,\ -a\sin t,\ 0)$이고 그 노름은 $a/c$이므로, 정규화하면 $\mathbf{n}_{\mathfrak{h}_{a,b}}(t) = (-\cos t, -\sin t, 0)$이다. 외적은
$$
\begin{aligned}
&(-a\sin t,\ a\cos t,\ b) \\
&\quad \times (-\cos t,\ -\sin t,\ 0) \\
&= (b\sin t,\ -b\cos t, \\
&\qquad a\sin^2 t + a\cos^2 t)
\end{aligned}
$$
이고, $c^{-1}$을 곱하면 $\mathbf{b}_{\mathfrak{h}_{a,b}}(t)$의 식이 된다(외적 (1)의 (i)). $\mathbf{n}_{\mathfrak{h}_{a,b}}'(t) = (\sin t, -\cos t, 0)$이므로 $\langle \mathbf{n}_{\mathfrak{h}_{a,b}}'(t), \mathbf{b}_{\mathfrak{h}_{a,b}}(t) \rangle = c^{-1}(b\sin^2 t + b\cos^2 t) = b/c$이고, 속력 $c$로 나누면 $\tau_{\mathfrak{h}_{a,b}}(t) = b/c^2$이다. $K_{\mathfrak{h}_{a,b}}(t)$의 $(2, 1)$ 성분은 속력과 곡률의 곱 $c \cdot a/c^2 = a/c$이고, $(3, 2)$ 성분은 속력과 열률의 곱 $b/c$이며, 나머지 성분도 이 둘과 $0$으로 정해지므로 $t$에 기대지 않는다. $c^2 > 0$이므로 열률의 부호는 $b$의 부호이다.

**(2).** (i) $d = \kappa_0^2 + \tau_0^2$로 두면 $0 < \kappa_0^2 \le d$이므로 $0 < d$이고 $a = \kappa_0/d > 0$이다. $a^2 + b^2 = (\kappa_0^2 + \tau_0^2)/d^2 = 1/d$이므로 (1)에 의해 곡률은 $a/(a^2 + b^2) = (\kappa_0/d) \cdot d = \kappa_0$, 열률은 $b/(a^2 + b^2) = \tau_0$이다. 거꾸로 $\mathfrak{h}_{a',b'}$의 곡률이 $\kappa_0$, 열률이 $\tau_0$이면 (1)에 의해 $a'/e = \kappa_0$, $b'/e = \tau_0$이다($e = a'^2 + b'^2 > 0$, 이 문단에서만 쓰는 글자). 그러면 $d = (a'^2 + b'^2)/e^2 = 1/e$이므로 $a = \kappa_0/d = \kappa_0 e = a'$이고 $b = \tau_0 e = b'$이다.

(ii) 곡선 예 (2)의 (ii)에 의해 $\beta$는 $\mathfrak{h}_{a,b}$를 $0$에서 호의 길이로 다시 매긴 곡선이고, [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (2)의 (ii)에 의해 단위 속력 곡선이며, $u$에서의 값이 $u/c$인 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (6)에 의해 모든 $k$에서 $k$번 연속미분가능한 방향을 지키는 가역 다시 매기기이다. 같은 항목의 (2)의 (i)에 의해 $\beta$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서의 곡률]]의 (1)과 열률 (5)에 의해 $\kappa_\beta(u) = \kappa_{\mathfrak{h}_{a,b}}(u/c) = \kappa_0$, $\tau_\beta(u) = \tau_{\mathfrak{h}_{a,b}}(u/c) = \tau_0$이다. 틀 (5)($\varepsilon = 1$)에 의해 $\beta$의 세 벡터는 $u/c$에서의 $\mathfrak{h}_{a,b}$의 것이므로, $u = 0$을 (1)의 식에 넣으면($\cos 0 = 1$, $\sin 0 = 0$) 적힌 값이 나온다. $\beta(0) = \mathfrak{h}_{a,b}(0) = (a, 0, 0)$이다.

**(3).** [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $x$에서의 값이 $x$인 실함수는 모든 $k$에서 $k$번 연속미분가능하고, 같은 항목의 (3)을 거듭 쓰면 값이 $x^2$, $x^3$인 실함수도 그렇다. 따라서 $\gamma$는 모든 $k$에서 $k$번 연속미분가능하다. $\gamma'(t) = (1, 2t, 3t^2)$의 첫째 성분이 $1$이므로 $\gamma$는 정칙이다. $\gamma''(t) = (0, 2, 6t)$, $\gamma'''(t) = (0, 0, 6)$이고
$$
\begin{aligned}
&\gamma'(t) \times \gamma''(t) \\
&= (2t \cdot 6t - 3t^2 \cdot 2, \\
&\qquad 3t^2 \cdot 0 - 1 \cdot 6t, \\
&\qquad 1 \cdot 2 - 2t \cdot 0) \\
&= (6t^2,\ -6t,\ 2)
\end{aligned}
$$
이다. [[cross-product|외적]]의 (2)에 의해 행렬식은 이것과 $\gamma'''(t)$의 내적 $12$이다. $\lVert \gamma'(t) \times \gamma''(t) \rVert^2 = 36t^4 + 36t^2 + 4 = 4(9t^4 + 9t^2 + 1) > 0$이고 $\lVert \gamma'(t) \rVert^2 = 1 + 4t^2 + 9t^4$이므로, 열률 (2)에 의해 곡률은 적힌 식이고 양수이다. 열률 (3)에 의해 $\tau_\gamma(t) = 12/(4(9t^4 + 9t^2 + 1))$이다. $9t^4 + 9t^2 + 1 \ge 1$이고 등호는 $t = 0$에서만 성립하므로 열률은 양수이고 $t = 0$에서 가장 크다.

**(4).** (3)과 같은 까닭으로 $\eta$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이다. $\eta'(t) = (1, 3t^2, 0)$, $\eta''(t) = (0, 6t, 0)$이므로 $\eta'(t) \times \eta''(t) = (0, 0, 6t)$이고, 열률 (2)에 의해 $\kappa_\eta(t) = 0$인 것은 정확히 $t = 0$일 때이다. 프레네 틀은 곡률이 늘 양수인 곡선에만 정의되므로 $\mathbb{R}$ 위의 $\eta$에는 정의되지 않는다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (ii)와 [[curvature-of-a-curve|곡선의 곡률]]의 (1)의 (ii)에 의해 $\eta_\pm$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률은 $\kappa_\eta$의 제한이므로 늘 양수이다. 열률 (3)에 의해 $\mathbf{b}_{\eta_\pm}(t) = (0, 0, 6t)/|6t|$이고, 이것은 $t > 0$이면 $e_3$, $t < 0$이면 $-e_3$이다. 종법벡터가 각 구간에서 상수이므로 [[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]의 (1)에 의해 두 열률은 늘 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[열률이 음수인 나선]
(2)의 (i)에서 $\kappa_0 = 1$, $\tau_0 = -1$이면 $a = 1/2$, $b = -1/2$이고, $\mathfrak{h}_{1/2, -1/2}(t) = (\tfrac{1}{2}\cos t,\ \tfrac{1}{2}\sin t,\ -\tfrac{1}{2}t)$의 곡률은 $(1/2)/(1/2) = 1$, 열률은 $(-1/2)/(1/2) = -1$입니다. $t$가 커질 때 위에서 보면 반시계 방향으로 돌며 아래로 내려가는 나선입니다.
:::

:::counterexample[모멘트 곡선의 열률은 상수가 아니다]
(3)의 모멘트 곡선은 곡률이 늘 양수이고 열률도 늘 양수이지만, 열률은 $t = 0$에서 $3$, $t = 1$에서 $3/19$로 다릅니다. 그래서 (2)와 비교하면, 이 곡선은 어떤 나선 $\mathfrak{h}_{a,b}$를 다시 매긴 곡선도 아닙니다(다시 매기기는 열률의 값의 집합을 바꾸지 않습니다 — [[torsion-of-a-curve|열률]]의 (5)). 곡률과 열률의 부호만으로는 곡선의 모양이 정해지지 않습니다.
:::

## 확인 질문

:::check[(4)의 $\eta_+$와 $\eta_-$의 주법벡터는 $t \to 0$에서 어디로 가는가?]
$t > 0$이면 $\mathbf{n}_{\eta_+}(t) = \mathbf{b}_{\eta_+}(t) \times \mathbf{t}_{\eta_+}(t) = e_3 \times (1, 3t^2, 0)/\sqrt{1 + 9t^4} = (-3t^2, 1, 0)/\sqrt{1 + 9t^4}$이고([[frenet-frame|프레네 틀]]의 (1)의 $\mathbf{b} \times \mathbf{t} = \mathbf{n}$), $t < 0$이면 부호가 반대입니다. $t \to 0$에서 각각 $(0, 1, 0)$과 $(0, -1, 0)$으로 다가가므로, 두 조각의 주법벡터는 $0$에서 이어지지 않습니다.
:::

:::check[$b = 0$인 나선 $\mathfrak{h}_{a,0}$의 종법벡터는?]
(1)에서 $b = 0$, $c = a$이면 $\mathbf{b}_{\mathfrak{h}_{a,0}}(t) = (0, 0, 1) = e_3$으로 상수이고 열률은 $0$입니다. 이 곡선은 반지름 $a$인 원을 $\mathbb{R}^3$에 놓은 것이고, [[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]의 (1)이 말하듯 $e_3$에 수직인 평면 $\{x : \langle x, e_3 \rangle = 0\}$에 놓입니다.
:::
