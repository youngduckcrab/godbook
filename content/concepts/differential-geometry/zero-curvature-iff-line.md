---
title: 곡률이 늘 0 인 곡선은 직선 위에 있다
title_en: Curves of Zero Curvature Lie on a Line
aliases: [곡률이 0 인 곡선, 곡률이 0 이면 선분이다, zero curvature, curves with vanishing curvature, straight line characterization]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "2번 연속미분가능한 정칙 곡선 γ : I → ℝⁿ 에 대하여, 곡률이 늘 0 인 것, 단위 접벡터가 상수인 것, γ(t) = γ(t₀) + s_{γ,t₀}(t)𝐭_γ(t₀) 인 것, γ 의 값이 모두 한 직선 p + ℝv 위에 있는 것은 서로 같다. 이때 γ 는 단사이고, 정의역이 닫힌구간 [a, b] 이면 γ 의 상은 γ(a) 와 γ(b) 를 잇는 선분이며 길이는 ‖γ(b) − γ(a)‖ 이다."
requires: [interval, real-valued-function, standard-basis, real-number-arithmetic, injective-surjective-bijective, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, curve-on-a-closed-interval, length-of-a-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, arc-length-parametrization-of-regular-curve, curvature-of-a-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, D Smooth curves, Exercise 1.5, p.13, curves.tex:177–194; 3 Curvature, B Curvature, Exercise 3.2, p.29, curve-curvature-new.tex:38–40; Semisolutions 3.2, p.188, sol-new.tex:397–401; 6 Signed curvature, D Osculating circle, Proposition 6.8, p.60, plane-curves.tex:362–370"
    checked: original
    note: "출처 Exercise 3.2 는 smooth 단순 공간 곡선의 곡률이 모든 점에서 0 인 것은 정확히 그것이 직선의 선분(a segment of a straight line)일 때임을 보이라고 한다. 풀이 힌트(Semisolutions 3.2, p.188)는 곡률이 0 인 단위 속력 곡선에서 γ″ ≡ 0 이므로 속도 v = γ′ 이 상수이고 γ(t) = p + (t − t₀)·v (p = γ(t₀)) 라고 적는다. 이 항목의 (1)의 (가)에서 (다)는 같은 결론을 단위 속력으로 다시 매기지 않고 호의 길이 함수 s_{γ,t₀} 로 적은 것이다. 이 항목은 단순이라는 가정을 두지 않고 2번 연속미분가능한 정칙 곡선과 아무 n 의 ℝⁿ 에서 진술하며, (2)에서 곡선이 단사라는 것을 결론으로 얻는다. 출처 6장 D Osculating circle 의 Proposition 6.8(p.60)은 평면의 점 p, 단위벡터 t, 실수 k 가 주어지면 p 에서 t 방향으로 출발하고 부호 곡률이 늘 k 인 smooth 단위 속력 곡선 σ : ℝ → ℝ² 가 하나뿐이라고 진술하고, k = 0 이면 그것이 직선 σ(s) = p + s·t 라고 적는다. 평면의 단위 속력 곡선에서 이 항목의 (1)의 (가)에서 (다)와 같은 결론이다. 반례 '정칙이 아니면 꺾일 수 있다'는 출처 Exercise 1.5(p.13)와 같은 발상이다. 그 연습문제는 두 반직선을 이은 L 자 모양 곡선이 smooth 매개화를 갖지만 어느 smooth 매개화도 원점에서 속도가 0 이 되어 정칙 매개화가 없음을 보이라고 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], $t_0$에서 잰 호의 길이 함수 $s_{\gamma, t_0}$은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)의 것이고, 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^n$은 $2$번 연속미분가능한 정칙 곡선이다.

1. (동치) $t_0 \in I$이면 다음 넷은 서로 같다.
   - (가) 모든 $t \in I$에서 $\kappa_\gamma(t) = 0$이다.
   - (나) $\mathbf{t}_\gamma$는 값이 하나인 곡선이다. 곧 모든 $t \in I$에서 $\mathbf{t}_\gamma(t) = \mathbf{t}_\gamma(t_0)$이다.
   - (다) 모든 $t \in I$에서 $\gamma(t) = \gamma(t_0) + s_{\gamma, t_0}(t)\,\mathbf{t}_\gamma(t_0)$이다.
   - (라) $p$, $v \in \mathbb{R}^n$, $v \ne 0_{\mathbb{R}^n}$와 함수 $\varphi : I \to \mathbb{R}$가 있어 모든 $t \in I$에서 $\gamma(t) = p + \varphi(t)\,v$이다.
2. (단사와 상) (1)의 넷이 성립하면 $\gamma$는 [[injective-surjective-bijective|단사]]이고, $\gamma$의 상은
   $$
   \bigl\{\gamma(t_0) + u\,\mathbf{t}_\gamma(t_0) : u \in s_{\gamma, t_0}(I)\bigr\}
   $$
   이다. $s_{\gamma, t_0}(I)$는 $0$을 원소로 갖는 구간이다.
3. (닫힌구간) $a < b$이고 $I = [a, b]$이며 (1)의 넷이 성립한다고 하자. 그러면 $0 < \ell(\gamma)$, $\gamma(b) = \gamma(a) + \ell(\gamma)\,\mathbf{t}_\gamma(a)$이고 $\ell(\gamma) = \lVert \gamma(b) - \gamma(a) \rVert$이다. 특히 $\gamma(a) \ne \gamma(b)$이고, $\gamma$의 상은 선분 곡선 $\sigma_{\gamma(a), \gamma(b)}$의 상
   $$
   \begin{aligned}
   &\bigl\{(1 - \lambda)\gamma(a) + \lambda\gamma(b) : {} \\
   &\qquad 0 \le \lambda \le 1\bigr\}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\gamma : I \to \mathbb{R}^n$ be a twice continuously differentiable regular curve.

1. For $t_0 \in I$ the following are equivalent: (a) $\kappa_\gamma \equiv 0$; (b) $\mathbf{t}_\gamma$ is constant; (c) $\gamma(t) = \gamma(t_0) + s_{\gamma, t_0}(t)\,\mathbf{t}_\gamma(t_0)$ for all $t$; (d) $\gamma(t) = p + \varphi(t)v$ for some $p$, some $v \ne 0$ and some function $\varphi$.
2. In that case $\gamma$ is injective and its image is $\{\gamma(t_0) + u\,\mathbf{t}_\gamma(t_0) : u \in s_{\gamma, t_0}(I)\}$.
3. If moreover $I = [a, b]$ with $a < b$, then $\gamma(b) = \gamma(a) + \ell(\gamma)\mathbf{t}_\gamma(a)$, $\ell(\gamma) = \lVert \gamma(b) - \gamma(a) \rVert > 0$, and the image of $\gamma$ is the segment from $\gamma(a)$ to $\gamma(b)$.
:::

## 직관

곡률은 진행 방향이 바뀌는 빠르기이므로, 곡률이 늘 $0$이면 진행 방향은 처음부터 끝까지 같습니다((나)). 한 방향으로만 움직이는 점은 출발점에서 그 방향으로 그은 직선을 벗어나지 못하고, 출발점에서 떨어진 정도는 지나온 길이와 같습니다((다)). 방향이 늘 같고 멈추지 않으므로 되돌아오지도 않아서 같은 점을 두 번 지나지 않습니다((2)).

거꾸로 직선 위에서만 움직이는 정칙 곡선은 빨라지거나 느려질 수는 있어도 휠 수는 없으므로 곡률이 $0$입니다((라)). 여기서 정칙이라는 가정이 중요합니다. 멈출 수 있는 점은 멈춘 순간 방향을 바꿀 수 있고, 그러면 곡률이 $0$인 두 조각이 꺾여 이어질 수 있습니다(아래 반례).

## 증명

:::idea
(가)에서 (나)는 곡률이 $0$인 점에서 $\mathbf{t}_\gamma' = 0$이라는 것과 미적분의 기본정리이다. (나)에서 (다)는 오른쪽 곡선의 도함수가 $\gamma'$과 같고 $t_0$에서 값이 같다는 것이다. (라)에서 (가)는 $\varphi = \langle \gamma - p, v \rangle / \lVert v \rVert^2$이 $2$번 연속미분가능하다는 것을 보이고 $\gamma'' = \varphi'' v$가 $\gamma'$의 상수배임을 쓴다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호이고, "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호, "호 (n)"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 번호, "곡률 (n)"은 [[curvature-of-a-curve|곡선의 곡률]]의 번호이다. $s = s_{\gamma, t_0}$, $u_0 = \mathbf{t}_\gamma(t_0)$로 쓴다(이 증명 안에서만 쓰는 글자이다).

**(1).** (가)에서 (나): 곡률 (4)에 의해 모든 $t$에서 $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$이다. 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 연속미분가능하므로 곡선 (4)의 (i)에 의해 $\mathbf{t}_\gamma$는 값이 하나인 곡선이다.

(나)에서 (다): $t$에서의 값이 $\gamma(t_0) + s(t)\,u_0$인 곡선을 $\eta : I \to \mathbb{R}^n$이라 하자. 호 (1)의 (i)에 의해 $s$는 $2$번 연속미분가능하고 $s' = \lVert \gamma' \rVert$이다. 곡선 (2)의 (i)에 의해 $\eta$는 $1$번 연속미분가능하고, 곡선 (2)의 (iv)의 곱의 규칙과 상수 곡선의 도함수가 $0_{\mathbb{R}^n}$이라는 것([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4))에 의해 $\eta'(t) = s'(t)\,u_0 = \lVert \gamma'(t) \rVert\,u_0$이다. (나)에 의해 $u_0 = \mathbf{t}_\gamma(t)$이므로 정칙 (1)의 (i)에 의해 $\eta'(t) = \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t) = \gamma'(t)$이다. 곡선 $\gamma - \eta$는 $1$번 연속미분가능하고 도함수가 늘 $0_{\mathbb{R}^n}$이므로 곡선 (4)의 (i)에 의해 값이 하나이고, $s(t_0) = 0$이므로 $\gamma(t_0) - \eta(t_0) = 0_{\mathbb{R}^n}$이다. 따라서 $\gamma = \eta$이다.

(다)에서 (라): $p = \gamma(t_0)$, $v = u_0$, $\varphi = s$로 두면 된다. 정칙 (1)의 (i)에 의해 $\lVert u_0 \rVert = 1$이므로 $u_0 \ne 0_{\mathbb{R}^n}$이다.

(라)에서 (가): $v \ne 0_{\mathbb{R}^n}$이므로 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 < \lVert v \rVert^2 = \langle v, v \rangle$이다. 모든 $t$에서 $\langle \gamma(t) - p, v \rangle = \varphi(t)\langle v, v \rangle$이므로
$$
\varphi(t) = \frac{\langle \gamma(t) - p, v \rangle}{\langle v, v \rangle}
$$
이다. 곡선 (2)의 (i), (ii)에 의해 $t$에서의 값이 $\langle \gamma(t) - p, v \rangle$인 실함수는 $2$번 연속미분가능하고([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 상수 곡선은 미분가능하며 도함수는 $0_{\mathbb{R}^n}$이다), [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 그 상수배 $\varphi$도 $2$번 연속미분가능하다. 곡선 (2)의 (i), (iv)에 의해 $\gamma' = \varphi' v$이고, 같은 계산을 한 번 더 하면 곡선 (1)의 (ii)에 의해 $\gamma'' = \varphi'' v$이다. $t \in I$에서 $\gamma'(t) \ne 0_{\mathbb{R}^n}$이므로 $\varphi'(t) \ne 0$이고, $\lambda = \varphi''(t)/\varphi'(t)$로 두면 $\gamma''(t) = \lambda\varphi'(t)v = \lambda\gamma'(t)$이다. 곡률 (4)에 의해 $\kappa_\gamma(t) = 0$이다.

**(2).** (다)에서 $t_1$, $t_2 \in I$이고 $\gamma(t_1) = \gamma(t_2)$이면 $(s(t_1) - s(t_2))\,u_0 = 0_{\mathbb{R}^n}$이고, $u_0 \ne 0_{\mathbb{R}^n}$이므로 $s(t_1) = s(t_2)$이다. 호 (1)의 (i)에 의해 $s$는 순증가이므로 단사이고 $t_1 = t_2$이다. 상의 식은 (다)를 다시 쓴 것이고, $s(I)$가 $0$을 원소로 갖는 구간이라는 것은 호 (1)의 (ii)이다.

**(3).** $t_0 = a$로 두면 $s = s_{\gamma, a}$이고, 호 (1)의 (v)에 의해 $s([a, b]) = [0, \ell(\gamma)]$이며, 호 (1)의 (iii)에 의해 $s(b) = s(b) - s(a) = \ell(\gamma|_{[a, b]}) = \ell(\gamma)$이다. $s$는 순증가이므로 $0 = s(a) < s(b) = \ell(\gamma)$이다. (다)를 $t = b$에 쓰면 $\gamma(b) = \gamma(a) + \ell(\gamma)\,u_0$이고, 노름의 (3)과 $\lVert u_0 \rVert = 1$에 의해 $\lVert \gamma(b) - \gamma(a) \rVert = |\ell(\gamma)| = \ell(\gamma)$이다. 따라서 $\gamma(a) \ne \gamma(b)$이다. 마지막으로 (2)에 의해 상은 $\{\gamma(a) + u\,u_0 : 0 \le u \le \ell(\gamma)\}$이다. $u = \lambda\,\ell(\gamma)$로 두면 $u$가 $[0, \ell(\gamma)]$를 지나는 것은 정확히 $\lambda$가 $[0, 1]$을 지나는 것이고, $\gamma(a) + \lambda\ell(\gamma)u_0 = \gamma(a) + \lambda(\gamma(b) - \gamma(a)) = (1 - \lambda)\gamma(a) + \lambda\gamma(b)$이다. 이것은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (3)의 $\sigma_{\gamma(a), \gamma(b)}(\lambda)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[빠르기가 바뀌는 직선 운동]
$\gamma(t) = (t^3 + t)\,(1, 1)$ ($t \in \mathbb{R}$), 곧 $\gamma(t) = (t^3 + t, t^3 + t)$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2), (3)과 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i), (iv)에 의해 $2$번 연속미분가능하고 $\gamma'(t) = (3t^2 + 1)(1, 1) \ne (0, 0)$이므로 정칙 곡선이며, (라)의 $p = (0, 0)$, $v = (1, 1)$, $\varphi(t) = t^3 + t$인 경우이다. 따라서 곡률은 늘 $0$이다. 속력 $\sqrt{2}(3t^2 + 1)$은 상수가 아니므로 $\gamma$는 직선을 따라 빨라졌다 느려졌다 하지만, $\mathbf{t}_\gamma(t) = (1, 1)/\sqrt{2}$는 늘 같다. (다)를 $t_0 = 0$에서 쓰면 $s_{\gamma, 0}(t) = \sqrt{2}(t^3 + t)$이다.
:::

:::counterexample[정칙이 아니면 꺾일 수 있다]
$\gamma(t) = (t^3, |t|^3)$ ($t \in \mathbb{R}$)를 보자. 둘째 성분은 $t \ge 0$에서 $t^3$, $t < 0$에서 $-t^3$이고, 도함수는 $3t|t|$, 이계 도함수는 $6|t|$로 연속이므로 $\gamma$는 $2$번 연속미분가능하다. 그러나 $\gamma'(0) = (0, 0)$이어서 정칙 곡선이 아니다. $(0, \infty)$로 제한하면 $\gamma(t) = t^3(1, 1)$, $(-\infty, 0)$으로 제한하면 $\gamma(t) = t^3(1, -1)$이고, 각각은 정칙 곡선으로 (라)에 의해 곡률이 늘 $0$이다. 그런데 $\gamma$의 상은 두 반직선을 원점에서 이은 꺾인 선 $\{(x, |x|) : x \in \mathbb{R}\}$이어서 한 직선 위에 있지 않다. (1)에 정칙이라는 가정이 있는 까닭이다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)의 넷은 늘 성립하는가?]
그렇다. $\gamma : I \to \mathbb{R}^1$이면 $e_1$을 $\mathbb{R}^1$의 [[standard-basis|표준기저]]의 원소로 두고 $p = 0_{\mathbb{R}^1}$, $v = e_1$, $\varphi(t) = \gamma(t)(1)$로 쓰면 $\gamma(t) = \varphi(t)e_1$이므로 (라)가 성립한다. 따라서 곡률은 늘 $0$이고 $\gamma$는 단사이다.
:::

:::check[(3)에서 닫힌구간 위의 곡률이 늘 $0$인 정칙 곡선이 출발점으로 돌아올 수 있는가?]
돌아올 수 없다. (3)에 의해 $\lVert \gamma(b) - \gamma(a) \rVert = \ell(\gamma) > 0$이므로 $\gamma(b) \ne \gamma(a)$이다. (2)에 의해 같은 점을 두 번 지나지도 않는다.
:::
