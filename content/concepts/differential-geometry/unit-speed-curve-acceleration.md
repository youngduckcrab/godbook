---
title: 단위 속력 곡선의 가속도는 속도에 수직이다
title_en: The Acceleration of a Unit-Speed Curve Is Perpendicular to Its Velocity
aliases: [단위 속력 곡선의 가속도, 속도와 가속도의 수직, acceleration of a unit-speed curve, unit-speed curve acceleration]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "2번 연속미분가능한 단위 속력 곡선 β 에서는 모든 점에서 ⟨β′, β″⟩ = 0 이고 β″ = 𝐭_β′ 이다. k ≥ 2 이고 γ 가 k번 연속미분가능한 정칙 곡선이며 γ 를 가역 다시 매기기 g 로 다시 매긴 곡선 η = γ ∘ g 가 단위 속력 곡선이면 η″(u) = 𝐭_γ′(t)/‖γ′(t)‖ = (γ″(t) − ⟨𝐭_γ(t), γ″(t)⟩𝐭_γ(t))/‖γ′(t)‖² (t = g(u)) 이다. 따라서 ‖η″(u)‖ 는 t 에서의 값 ‖𝐭_γ′(t)‖/‖γ′(t)‖ 로 정해져 g 의 방향과 호의 길이의 기준점에 무관하고, η″(u) = 0 인 것은 정확히 γ″(t) 가 γ′(t) 의 실수배일 때이다."
requires: [interval, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, A Acceleration of a unit-speed curve, Proposition 3.1, p.28, curve-curvature-new.tex:7–30; C Tangent indicatrix, p.29–30, curve-curvature-new.tex:55–83; Exercise 3.5, p.30, curve-curvature-new.tex:86–102; Exercise 3.6, p.30, curve-curvature-new.tex:105–110; Semisolutions 3.5, 3.6, p.188, sol-new.tex:410–417, 419–420"
    checked: original
    note: "출처 Proposition 3.1 은 smooth 단위 속력 공간 곡선 γ 에서 모든 s 에 γ′(s) ⊥ γ″(s) 라고 진술하고, ⟨γ′, γ′⟩ = 1 을 미분해 2⟨γ″, γ′⟩ = 0 을 얻는다. 이 항목의 (1)의 (i)은 같은 진술을 2번 연속미분가능한 ℝⁿ 의 곡선에 대해 같은 논법(정칙 곡선과 단위 접벡터의 (3))으로 증명한 것이다. 출처 3장 C 는 단위 속력 매개화에서 tan(s) = γ′(s) 이므로 곡률이 |tan′(s)| = |γ″(s)| 이고, 일반 매개화에서는 호의 길이 매개변수 s(t) 의 도함수가 |γ′(t)| 라는 것과 연쇄법칙으로 곡률이 |tan′(t)|/|γ′(t)| 라고 적는다. (2)의 넷째 식은 이 계산을 가역 다시 매기기 g 에 대해 진술한 것이다. 출처 Exercise 3.5(a)는 곡률이 |w|/|γ′|² 이고 w 는 γ″(t) 를 γ′(t) 에 수직인 평면에 사영한 것이라는 식을 보이라고 하고, Semisolutions 3.5 는 γ″ − (γ″)^⊥ = tan·⟨γ″, tan⟩ 을 증명해 쓰라고 한다. (2)의 셋째 식의 분자 γ″ − ⟨𝐭_γ, γ″⟩𝐭_γ 가 그 w 이다. 출처는 Proposition 3.1 앞에서 'From mechanics, you might know that acceleration and velocity are perpendicular if the speed is constant' 라고 적는다(p.28, curve-curvature-new.tex:12). 확인 질문 '(1)의 (i)에서 단위 속력 대신 속력이 늘 $2$이면?'의 답은 이 문장과 같다. 출처 Exercise 3.6(p.30)은 Exercise 3.5 의 식으로 그래프 y = f(x) 의 곡률이 |f″(x)|/(1 + f′(x)²)^{3/2} 임을 보이라고 하고, 해답 쪽(p.188)은 매개화 t ↦ (t, f(t)) 에 Exercise 3.5(a)를 쓰라고 적는다. 예 '포물선을 호의 길이로 다시 매긴 곡선의 가속도'는 f(x) = x² 에서 같은 계산이고 같은 값 2/(1 + 4x²)^{3/2} 을 얻는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 단원 글의 거짓 문장 하나와 근거 없던 반례 문장을 고치고 출처 Semisolutions 2.12 의 오식을 메모에 적음"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 가역 다시 매기기와 다시 매긴 곡선은 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이고, 단위 속력 곡선과 $s_{\gamma, t_0}$은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 것이다. $2$번 연속미분가능한 곡선 $\beta$와 그 정의역의 $u$에 대하여 $\beta'(u)$를 $u$에서의 **속도**, $\beta''(u)$를 $u$에서의 **가속도**라고도 부른다.

다음이 성립한다.

1. (단위 속력 곡선) $J$가 구간이고 $\beta : J \to \mathbb{R}^n$이 $2$번 연속미분가능한 단위 속력 곡선이라 하자.
   - (i) 모든 $u \in J$에서 $\langle \beta'(u), \beta''(u) \rangle = 0$이다.
   - (ii) $\beta$는 정칙 곡선이고 $\mathbf{t}_\beta = \beta'$이며, 모든 $u \in J$에서 $\beta''(u) = \mathbf{t}_\beta'(u)$이다.
2. (일반 매개화로 쓴 가속도) $2 \le k$이고, $I$, $K$가 구간이며, $\gamma : I \to \mathbb{R}^n$이 $k$번 연속미분가능한 정칙 곡선이고, $g : K \to I$가 $k$번 연속미분가능한 가역 다시 매기기이며, $\eta = \gamma \circ g$가 단위 속력 곡선이라 하자. 그러면 $\eta$는 $k$번 연속미분가능한 정칙 곡선이고, 모든 $u \in K$에서 $t = g(u)$로 두면
   $$
   \begin{aligned}
   \eta''(u) &= \frac{\mathbf{t}_\gamma'(t)}{\lVert \gamma'(t) \rVert} \\
   &= \frac{1}{\lVert \gamma'(t) \rVert^2}\bigl(\gamma''(t) \\
   &\qquad - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle\,\mathbf{t}_\gamma(t)\bigr)
   \end{aligned}
   $$
   이고
   $$
   \lVert \eta''(u) \rVert = \frac{\lVert \mathbf{t}_\gamma'(t) \rVert}{\lVert \gamma'(t) \rVert}
   $$
   이다. 이 값은 $g$가 방향을 지키는지 뒤집는지와 무관하다.
3. (호의 길이로 다시 매긴 곡선) $\gamma$가 (2)와 같고 $t_0 \in I$이면, $\gamma$를 $t_0$에서 호의 길이로 다시 매긴 곡선 $\beta = \gamma \circ s_{\gamma, t_0}^{-1}$은 (2)의 $g = s_{\gamma, t_0}^{-1}$인 경우이다. 따라서 $u$가 $s_{\gamma, t_0}$의 상의 원소이고 $t = s_{\gamma, t_0}^{-1}(u)$이면 $\lVert \beta''(u) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert / \lVert \gamma'(t) \rVert$이다. 특히 $g_1 : K_1 \to I$, $g_2 : K_2 \to I$가 둘 다 (2)의 조건을 만족하고 $g_1(u_1) = g_2(u_2)$이면 $\lVert (\gamma \circ g_1)''(u_1) \rVert = \lVert (\gamma \circ g_2)''(u_2) \rVert$이다.
4. (가속도가 $0$인 점) $\gamma$, $g$, $\eta$가 (2)와 같고 $u \in K$, $t = g(u)$이면, $\eta''(u) = 0_{\mathbb{R}^n}$인 것은 정확히 어떤 실수 $\lambda$에 대해 $\gamma''(t) = \lambda\,\gamma'(t)$일 때이다.
:::

:::english
1. If $\beta$ is a twice continuously differentiable unit-speed curve, then $\langle \beta', \beta'' \rangle = 0$ everywhere, $\beta$ is regular, $\mathbf{t}_\beta = \beta'$ and $\beta'' = \mathbf{t}_\beta'$. We call $\beta'(u)$ the velocity and $\beta''(u)$ the acceleration at $u$.
2. Let $k \ge 2$, let $\gamma$ be a $k$ times continuously differentiable regular curve, and let $g$ be a $k$ times continuously differentiable invertible reparametrization such that $\eta = \gamma \circ g$ has unit speed. Then, with $t = g(u)$, $\eta''(u) = \mathbf{t}_\gamma'(t)/\lVert \gamma'(t) \rVert = \bigl(\gamma''(t) - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle \mathbf{t}_\gamma(t)\bigr)/\lVert \gamma'(t) \rVert^2$, and $\lVert \eta''(u) \rVert = \lVert \mathbf{t}_\gamma'(t) \rVert / \lVert \gamma'(t) \rVert$, whether $g$ preserves or reverses orientation.
3. In particular this applies to the arc-length reparametrization from any base point, and $\lVert \eta''(u) \rVert$ depends only on the point $t = g(u)$ of the original parameter.
4. $\eta''(u) = 0$ exactly when $\gamma''(t)$ is a real multiple of $\gamma'(t)$.
:::

## 직관

빠르기가 늘 $1$인 운동에서는 가속도가 빠르기를 바꾸는 데 쓰이지 않으므로 방향을 바꾸는 데만 쓰입니다. 그래서 가속도는 진행 방향에 수직입니다((1)). 식으로는 $\langle \beta', \beta' \rangle = 1$을 미분한 것이 전부입니다.

일반 매개화 $\gamma$에서 가속도 $\gamma''$에는 빠르기가 바뀌는 성분 $\langle \mathbf{t}_\gamma, \gamma'' \rangle\,\mathbf{t}_\gamma$가 섞여 있습니다. 호의 길이로 다시 매기면 그 성분이 빠지고 진행 방향에 수직인 성분만 남으며, 시간을 재는 단위가 바뀐 만큼 $\lVert \gamma' \rVert^2$으로 나누어집니다((2)). 남는 크기는 원래 매개변수의 점 $t$만으로 정해지므로, 다음 단원은 이것으로 곡률을 정할 수 있습니다((3)). 가속도가 $0$이 되는 것은 $\gamma''$에 수직 성분이 없을 때, 곧 $\gamma''(t)$가 $\gamma'(t)$와 같은 직선 위에 있을 때입니다((4)). 이때 $\gamma''(t) = 0_{\mathbb{R}^n}$이어도 됩니다($\lambda = 0$).

## 증명

:::idea
(1)은 $\langle \beta', \beta' \rangle = 1$을 미분한다. (2)는 $\eta'' = \mathbf{t}_\eta'$에 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 이계 도함수의 식을 쓰고, 단위 속력에서 $|g'| = \lVert \gamma' \circ g \rVert^{-1}$을 읽어 낸다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]], "다시 (n)"은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], "호 (n)"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다.

**(1).** 곡선 (1)의 (ii)에 의해 $\beta$는 연속미분가능하고 $\beta'$은 $1$번 연속미분가능한 곡선이며 $\beta'' = (\beta')'$이다. 특히 $\beta'$은 미분가능한 곡선이고 모든 $u$에서 $\lVert \beta'(u) \rVert = 1$이므로, 정칙 (3)을 $\beta'$에 쓰면 $\langle \beta'(u), (\beta')'(u) \rangle = 0$, 곧 (i)이다. (ii) 호 (3)의 (i)에 의해 $\beta$는 정칙 곡선이고 $\mathbf{t}_\beta = \beta'$이므로 $\mathbf{t}_\beta' = (\beta')' = \beta''$이다.

**(2).** 다시 (2)의 (i)에 의해 $\eta$는 $k$번 연속미분가능한 정칙 곡선이고, 모든 $u \in K$에서
$$
1 = \lVert \eta'(u) \rVert = |g'(u)|\,\lVert \gamma'(g(u)) \rVert
$$
이므로 $|g'(u)| = \lVert \gamma'(t) \rVert^{-1}$이다($t = g(u)$). $2 \le k$이므로 $\eta$는 $2$번 연속미분가능한 단위 속력 곡선이고(곡선 (1)의 (iii)), (1)의 (ii)와 다시 (4)에 의해
$$
\begin{aligned}
\eta''(u) &= \mathbf{t}_\eta'(u) = |g'(u)|\,\mathbf{t}_\gamma'(t) \\
&= \frac{\mathbf{t}_\gamma'(t)}{\lVert \gamma'(t) \rVert}
\end{aligned}
$$
이다. 정칙 (2)의 (ii)의 마지막 식
$$
\mathbf{t}_\gamma'(t) = \frac{\gamma''(t) - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle\,\mathbf{t}_\gamma(t)}{\lVert \gamma'(t) \rVert}
$$
을 넣으면 둘째 등식이 된다. 노름의 식은 노름 (3)에 의해 $\lVert \eta''(u) \rVert = \lVert \gamma'(t) \rVert^{-1} \lVert \mathbf{t}_\gamma'(t) \rVert$인 것이다. 이 계산은 $|g'(u)|$만 쓰므로 $g'$의 부호와 무관하다.

**(3).** 호 (2)의 (i), (ii)에 의해 $h = s_{\gamma, t_0}^{-1}$은 $k$번 연속미분가능한 가역 다시 매기기이고 $\gamma \circ h$는 단위 속력 곡선이다. 그러므로 $g = h$로 (2)를 쓸 수 있다. 마지막 문장은 (2)를 $g_1$, $g_2$에 쓰면 두 노름이 모두 $t = g_1(u_1) = g_2(u_2)$에서의 값 $\lVert \mathbf{t}_\gamma'(t) \rVert / \lVert \gamma'(t) \rVert$와 같다는 것이다.

**(4).** $c = \lVert \gamma'(t) \rVert$, $\mu = \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle$으로 두면 정칙 (1)의 (i)에 의해 $0 < c$이고 $\mathbf{t}_\gamma(t) = c^{-1}\gamma'(t)$이다. (2)에 의해 $\eta''(u) = 0_{\mathbb{R}^n}$인 것은 정확히 $\gamma''(t) = \mu\,\mathbf{t}_\gamma(t) = (\mu/c)\,\gamma'(t)$일 때이다. 그러면 $\lambda = \mu/c$가 조건을 만족한다. 거꾸로 $\gamma''(t) = \lambda\,\gamma'(t) = \lambda c\,\mathbf{t}_\gamma(t)$이면, 정칙 (1)의 (i)의 $\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma(t) \rangle = \lVert \mathbf{t}_\gamma(t) \rVert^2 = 1$(노름 (2))에 의해 $\mu = \lambda c$이므로 $\gamma''(t) - \mu\,\mathbf{t}_\gamma(t) = 0_{\mathbb{R}^n}$이고, (2)에 의해 $\eta''(u) = 0_{\mathbb{R}^n}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[빠르기가 바뀌는 직선 운동]
$\gamma(t) = (t^3 + t, 0)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $\gamma'(t) = (3t^2 + 1, 0)$, $\gamma''(t) = (6t, 0)$이다. 속력 $3t^2 + 1$은 늘 양수이므로 $\gamma$는 정칙 곡선이고 $\mathbf{t}_\gamma(t) = (1, 0)$이다. $t \ne 0$이면 $\gamma''(t) \ne 0_{\mathbb{R}^2}$이지만 $\gamma''(t) = \frac{6t}{3t^2 + 1}\,\gamma'(t)$이므로, (4)에 의해 호의 길이로 다시 매긴 곡선의 가속도는 어디서나 $0_{\mathbb{R}^2}$이다. 실제로 $s_{\gamma, 0}(t) = t^3 + t$이고 다시 매긴 곡선은 $u$에서의 값이 $(u, 0)$인 곡선이다. $\gamma$의 가속도는 빠르기가 바뀌는 성분뿐이다.
:::

:::example[포물선을 호의 길이로 다시 매긴 곡선의 가속도]
$\gamma(x) = (x, x^2)$로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\gamma'(x) = (1, 2x)$, $\gamma''(x) = (0, 2)$이다. $\lVert \gamma'(x) \rVert^2 = 1 + 4x^2$이고 $\langle \mathbf{t}_\gamma(x), \gamma''(x) \rangle\,\mathbf{t}_\gamma(x) = \frac{4x}{1 + 4x^2}(1, 2x)$이므로
$$
\begin{aligned}
&\gamma''(x) - \langle \mathbf{t}_\gamma(x), \gamma''(x) \rangle\,\mathbf{t}_\gamma(x) \\
&\quad = \frac{(-4x,\ 2)}{1 + 4x^2}
\end{aligned}
$$
이고, 그 노름은 $2/\sqrt{1 + 4x^2}$이다. (2)에 의해 $\gamma$를 $0$에서 호의 길이로 다시 매긴 곡선 $\beta$의 $u$에서의 가속도의 노름은 $x = s_{\gamma, 0}^{-1}(u)$에서
$$
\lVert \beta''(u) \rVert = \frac{2}{(1 + 4x^2)^{3/2}}
$$
이다. 꼭짓점 $x = 0$(곧 $u = 0$)에서 가장 큰 값 $2$이고, $|x|$가 커질수록 작아진다.
:::

## 확인 질문

:::check[(1)의 (i)에서 단위 속력 대신 속력이 늘 $2$이면?]
여전히 $\langle \beta', \beta'' \rangle = 0$이다. $\langle \beta', \beta' \rangle = 4$의 도함수가 $2\langle \beta', \beta'' \rangle = 0$이기 때문이다. 속력이 상수이기만 하면 되고 $1$은 쓰이지 않는다. 그러나 (1)의 (ii)의 $\mathbf{t}_\beta = \beta'$은 속력이 $1$이어야 한다.
:::

:::check[(2)에서 $\gamma$ 자신이 단위 속력 곡선이고 $g$가 항등함수이면 식은 무엇이 되는가?]
$\lVert \gamma' \rVert = 1$이므로 $\eta'' = \gamma'' = \mathbf{t}_\gamma'$이고, (1)의 (i)에 의해 $\langle \mathbf{t}_\gamma, \gamma'' \rangle = \langle \gamma', \gamma'' \rangle = 0$이므로 둘째 식도 $\gamma''$이다. 세 식이 모두 $\gamma''$로 같다.
:::
