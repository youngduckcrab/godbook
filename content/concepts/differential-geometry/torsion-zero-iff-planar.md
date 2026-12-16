---
title: 열률이 늘 0 인 것과 한 평면 위에 놓이는 것
title_en: Zero Torsion and Lying in a Plane
aliases: [열률이 0 인 곡선, 평면에 놓인 공간 곡선, torsion zero iff planar, zero torsion]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "곡률이 늘 양수인 ℝ³ 의 3번 연속미분가능한 정칙 곡선에 대하여, 열률이 늘 0 인 것, 종법벡터가 상수인 것, 어떤 단위벡터 w 와 실수 c 가 있어 곡선의 모든 값 x 가 ⟨x, w⟩ = c 를 만족하는 것은 서로 같다. 이때 w 는 한 점의 종법벡터이거나 그 부호를 바꾼 것이다. 곡률이 0 인 점이 있으면 조각마다 평면에 놓여도 전체는 그렇지 않을 수 있다."
requires: [interval, real-valued-function, derivative-and-monotonicity, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, curvature-of-a-curve, frenet-frame, torsion-of-a-curve, frenet-serret-formulas, examples-of-regular-curves, zero-curvature-iff-line]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, chapter introduction, p.47, torsion-new.tex:4–9; C Frenet formulas, Exercise 5.3, p.49, torsion-new.tex:159–162; Semisolutions, Exercise 5.3, p.190, sol-new.tex:724–725; D Curves of constant slope, Proof-guided exercise 5.10, p.50, torsion-new.tex:216–233"
    checked: original
    note: "출처 Exercise 5.3(p.49)은 곡률이 0 이 되지 않는 smooth 공간 곡선이 한 평면에 놓이는 것은 정확히 열률이 0 일 때라는 것을 보이라는 연습문제이고, 해답 쪽(p.190)은 이것이 b′ = −τ·n 의 결과라고만 적는다. 이 항목의 (1)이 그 동치이다. 이 항목은 평면을 ⟨x, w⟩ = c 꼴의 집합으로 적고, 가운데에 '종법벡터가 상수'라는 조건 (나)를 둔다. (가)에서 (나)로 가는 길이 해답 쪽이 가리키는 b′ = −τ·n 이고, (다)에서 (가)로 가는 길은 ⟨w, t⟩ 가 상수이면 ⟨w, n⟩ = 0 이고 ⟨w, b⟩ 가 상수라는 것을 프레네 공식으로 미분해 τ 를 이끄는 계산이고, 출처 Proof-guided exercise 5.10(a)(p.50)이 ⟨w, t⟩ 가 상수인 곡선에서 τ·⟨w, b⟩ − κ·⟨w, t⟩ = 0 을 이끄는 계산과 같은 길이다. 출처는 5장 첫머리에서 열률이 공간 곡선이 평면 곡선에서 얼마나 벗어나는지를 잰다고 적는다(p.47)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 하나와 loc 범위 셋을 고치고, 읽는 순서를 어기던 4단원 항목 의존을 뺌"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $3$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 주법벡터 $\mathbf{n}_\gamma$와 종법벡터 $\mathbf{b}_\gamma$는 [[frenet-frame|프레네 틀]]의 것이고, 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]]의 것이다.

$I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자.

1. (세 조건) 다음 셋은 서로 같다.
   - (가) 모든 $t \in I$에서 $\tau_\gamma(t) = 0$이다.
   - (나) $\mathbf{b}_\gamma$는 값이 하나인 곡선이다. 곧 모든 $s$, $t \in I$에서 $\mathbf{b}_\gamma(s) = \mathbf{b}_\gamma(t)$이다.
   - (다) $\lVert w \rVert = 1$인 $w \in \mathbb{R}^3$과 실수 $c$가 있어 모든 $t \in I$에서 $\langle \gamma(t), w \rangle = c$이다.
2. (평면을 정하는 벡터) (다)가 $w$와 $c$로 성립하면, 모든 $t_0 \in I$에서 $w = \mathbf{b}_\gamma(t_0)$이거나 $w = -\mathbf{b}_\gamma(t_0)$이고 $c = \langle \gamma(t_0), w \rangle$이다. 거꾸로 (가)–(다)가 성립하면, 어떤 $t_0 \in I$를 잡아도 $w = \mathbf{b}_\gamma(t_0)$, $c = \langle \gamma(t_0), \mathbf{b}_\gamma(t_0) \rangle$으로 (다)가 성립한다.
:::

:::english
Notation is as in the earlier items: the standard inner product and norm on $\mathbb{R}^3$, curves and derivatives, $3$ times continuously differentiable regular curves, the unit tangent $\mathbf{t}_\gamma$, the curvature $\kappa_\gamma$, the principal normal $\mathbf{n}_\gamma$, the binormal $\mathbf{b}_\gamma$ and the torsion $\tau_\gamma$.

Let $I$ be an interval and $\gamma : I \to \mathbb{R}^3$ a $3$ times continuously differentiable regular curve with $0 < \kappa_\gamma(t)$ for all $t \in I$.

1. (Three conditions) The following are equivalent.
   - (a) $\tau_\gamma(t) = 0$ for every $t \in I$.
   - (b) $\mathbf{b}_\gamma$ is a constant curve, that is, $\mathbf{b}_\gamma(s) = \mathbf{b}_\gamma(t)$ for all $s$, $t \in I$.
   - (c) There are $w \in \mathbb{R}^3$ with $\lVert w \rVert = 1$ and a real number $c$ such that $\langle \gamma(t), w \rangle = c$ for every $t \in I$.
2. (The vector determining the plane) If (c) holds with $w$ and $c$, then for every $t_0 \in I$ we have $w = \mathbf{b}_\gamma(t_0)$ or $w = -\mathbf{b}_\gamma(t_0)$, and $c = \langle \gamma(t_0), w \rangle$. Conversely, if (a)–(c) hold, then for any $t_0 \in I$, (c) holds with $w = \mathbf{b}_\gamma(t_0)$ and $c = \langle \gamma(t_0), \mathbf{b}_\gamma(t_0) \rangle$.
:::

## 직관

단위벡터 $w$와 실수 $c$로 정한 집합 $\{x \in \mathbb{R}^3 : \langle x, w \rangle = c\}$는 $w$에 수직인 평면입니다. 이 항목에서는 이 집합을 따로 이름 붙이지 않고, "곡선의 모든 값이 이 집합에 든다"를 (다)로 적습니다.

곡선이 이런 평면 안에 있으면 속도와 가속도가 모두 그 평면에 나란하므로, 그 둘에 수직인 종법벡터는 평면의 수직 방향 $\pm w$에 고정됩니다. 거꾸로 열률은 종법벡터가 도는 빠르기이므로(프레네–세레 공식의 $\mathbf{b}_\gamma' = -\lVert \gamma' \rVert\tau_\gamma\mathbf{n}_\gamma$), 열률이 늘 $0$이면 종법벡터가 돌지 않고, 그러면 곡선은 고정된 종법벡터에 수직인 방향으로만 움직여 한 평면을 벗어나지 못합니다. 여기서 곡률이 늘 양수라는 가정이 쓰이는 곳은 종법벡터와 열률이 정의된다는 것, 그리고 (다)에서 (가)로 갈 때 $\langle \mathbf{t}_\gamma', w \rangle = 0$에서 $\langle \mathbf{n}_\gamma, w \rangle = 0$을 얻는 곳입니다.

## 증명

:::idea
(가)⇒(나)는 $\mathbf{b}_\gamma' = -\lVert \gamma' \rVert\tau_\gamma\mathbf{n}_\gamma = 0$이다. (나)⇒(다)는 $\langle \gamma, \mathbf{b} \rangle$의 도함수가 $\langle \gamma', \mathbf{b} \rangle = 0$이라는 것이다. (다)⇒(가)는 $\langle \gamma, w \rangle$을 두 번 미분해 $w$가 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$에 수직임을 얻고, 그러면 $w = \pm\mathbf{b}_\gamma$이며 한 번 더 미분하면 $\tau_\gamma\langle \mathbf{b}_\gamma, w \rangle = 0$이 된다.
:::

:::hint
(다)에서 $w$가 $\mathbf{t}_\gamma(t)$와 $\mathbf{n}_\gamma(t)$에 수직이면, [[frenet-frame|프레네 틀]]의 (1)의 전개에서 $w = \langle w, \mathbf{b}_\gamma(t) \rangle\,\mathbf{b}_\gamma(t)$입니다.
:::

:::proof
"틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "공식 (n)"은 [[frenet-serret-formulas|프레네–세레 공식]]의 번호, "곡선의 미분 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호이다. 이 증명에서 $v(t) = \lVert \gamma'(t) \rVert$로 쓰고(이 증명 안에서만), [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해 $0 < v(t)$이고 $\gamma'(t) = v(t)\,\mathbf{t}_\gamma(t)$이다. 틀 (3)에 의해 $\mathbf{t}_\gamma$, $\mathbf{n}_\gamma$, $\mathbf{b}_\gamma$는 연속미분가능하다. $w \in \mathbb{R}^3$이 고정된 벡터이면 상수 곡선의 도함수는 $0_{\mathbb{R}^3}$이므로(곡선의 미분 (4)), 곡선의 미분 (3)에 의해 미분가능한 곡선 $\eta$에 대하여 실함수 $\langle \eta, w \rangle$은 미분가능하고 도함수는 $\langle \eta', w \rangle$이다. 이것을 아래에서 "$w$와의 내적을 미분한다"고 말한다.

**(가)⇒(나).** 공식 (1)에 의해 모든 $t$에서 $\mathbf{b}_\gamma'(t) = -v(t)\tau_\gamma(t)\,\mathbf{n}_\gamma(t) = 0_{\mathbb{R}^3}$이다. $\mathbf{b}_\gamma$는 $1$번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (4)의 (i)에 의해 값이 하나인 곡선이다.

**(나)⇒(다).** $t_0 \in I$를 하나 잡고 $w = \mathbf{b}_\gamma(t_0)$, $c = \langle \gamma(t_0), w \rangle$으로 둔다. 틀 (1)에 의해 $\lVert w \rVert = 1$이다. (나)에 의해 모든 $t$에서 $\mathbf{b}_\gamma(t) = w$이다. $w$와의 내적을 미분하면 실함수 $g = \langle \gamma, w \rangle$은 미분가능하고(글자 $g$는 이 문단에서만 쓴다)
$$
\begin{aligned}
g'(t) &= \langle \gamma'(t), w \rangle \\
&= v(t)\,\langle \mathbf{t}_\gamma(t), \mathbf{b}_\gamma(t) \rangle = 0
\end{aligned}
$$
이다(틀 (1)의 정규직교성). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 구간 $I$ 위에서 $g$는 상수함수이므로 모든 $t$에서 $g(t) = g(t_0) = c$이다.

**(다)⇒(가)와 (2)의 앞부분.** (다)의 $w$, $c$를 잡는다. 실함수 $\langle \gamma, w \rangle$은 늘 $c$인 상수함수이므로 도함수가 $0$이고, $w$와의 내적을 미분하면 모든 $t$에서 $\langle \gamma'(t), w \rangle = 0$, 곧 $v(t)\langle \mathbf{t}_\gamma(t), w \rangle = 0$이다. $0 < v(t)$이므로 실함수 $\langle \mathbf{t}_\gamma, w \rangle$은 늘 $0$이다. 다시 $w$와의 내적을 미분하면 $\langle \mathbf{t}_\gamma'(t), w \rangle = 0$이고, 틀 (2)의 (i)에 의해 이것은 $v(t)\kappa_\gamma(t)\langle \mathbf{n}_\gamma(t), w \rangle = 0$이다. 가정에 의해 $0 < v(t)\kappa_\gamma(t)$이므로 실함수 $\langle \mathbf{n}_\gamma, w \rangle$도 늘 $0$이다.

$t \in I$를 잡는다. 틀 (1)의 전개에 의해 $w = \langle w, \mathbf{b}_\gamma(t) \rangle\,\mathbf{b}_\gamma(t)$이고, 노름을 취하면 $1 = |\langle w, \mathbf{b}_\gamma(t) \rangle|$이다. 따라서 $\langle w, \mathbf{b}_\gamma(t) \rangle$은 $1$이거나 $-1$이고, $w = \mathbf{b}_\gamma(t)$이거나 $w = -\mathbf{b}_\gamma(t)$이다. $c = \langle \gamma(t), w \rangle$은 (다)이다. 이것이 (2)의 앞부분이다.

마지막으로 $\langle \mathbf{n}_\gamma, w \rangle$이 늘 $0$이므로 $w$와의 내적을 미분하면 $\langle \mathbf{n}_\gamma'(t), w \rangle = 0$이고, 공식 (1)에 의해
$$
\begin{aligned}
0 &= \langle \mathbf{n}_\gamma'(t), w \rangle \\
&= -v(t)\kappa_\gamma(t)\,\langle \mathbf{t}_\gamma(t), w \rangle \\
&\quad + v(t)\tau_\gamma(t)\,\langle \mathbf{b}_\gamma(t), w \rangle \\
&= v(t)\tau_\gamma(t)\,\langle \mathbf{b}_\gamma(t), w \rangle
\end{aligned}
$$
이다. $v(t) \ne 0$이고 $\langle \mathbf{b}_\gamma(t), w \rangle \in \{1, -1\}$이므로 $\tau_\gamma(t) = 0$이다.

**(2)의 뒷부분.** (나)⇒(다)의 증명이 바로 이것이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면 z = 0 위의 곡선]
$3$번 연속미분가능한 정칙 곡선 $\gamma : I \to \mathbb{R}^3$의 셋째 성분 함수가 늘 $0$이고 곡률이 늘 양수라 합시다. $w = e_3$, $c = 0$으로 (다)가 성립하므로 (1)에 의해 $\tau_\gamma$는 늘 $0$이고, (2)에 의해 $\mathbf{b}_\gamma$는 $e_3$이거나 $-e_3$인 상수입니다. [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 나선 $\mathfrak{h}_{a,0}(t) = (a\cos t,\ a\sin t,\ 0)$이 그런 예이고, [[torsion-of-a-curve|열률]]의 (3)으로 계산하면 $\mathfrak{h}_{a,0}' \times \mathfrak{h}_{a,0}'' = (0, 0, a^2)$이므로 $\mathbf{b}_{\mathfrak{h}_{a,0}} = e_3$입니다.
:::

:::example[나선은 어떤 평면에도 놓이지 않는다]
$b \ne 0$인 나선 $\mathfrak{h}_{a,b}$를 봅시다. $\mathfrak{h}_{a,b}'(t) = (-a\sin t,\ a\cos t,\ b)$, $\mathfrak{h}_{a,b}''(t) = (-a\cos t,\ -a\sin t,\ 0)$, $\mathfrak{h}_{a,b}'''(t) = (a\sin t,\ -a\cos t,\ 0)$이고 $\mathfrak{h}_{a,b}' \times \mathfrak{h}_{a,b}'' = (ab\sin t,\ -ab\cos t,\ a^2)$입니다. 그 노름의 제곱은 $a^2(a^2 + b^2) > 0$이고 $\mathfrak{h}_{a,b}'''$과의 내적은 $a^2 b$이므로, [[torsion-of-a-curve|열률]]의 (2)에 의해 곡률은 늘 양수이고 (3)에 의해 열률은 $b/(a^2 + b^2) \ne 0$입니다. 그래서 (1)에 의해, 어떤 단위벡터 $w$와 실수 $c$를 잡아도 $\langle \mathfrak{h}_{a,b}(t), w \rangle = c$가 모든 $t$에서 성립하지는 않습니다.
:::

:::counterexample[곡률이 한 점에서 0 이면 조각마다 다른 평면에 놓일 수 있다]
실함수 $p$를 $0 \le t$에서 $t^4$, $t < 0$에서 $0$으로 두고, 실함수 $q$를 $0 \le t$에서 $0$, $t < 0$에서 $t^4$으로 두어 $\gamma(t) = (t,\ p(t),\ q(t))$ ($t \in \mathbb{R}$)로 정합니다. $t = 0$에서 양쪽의 차분몫을 보면 $p'$, $p''$, $p'''$은 $0 \le t$에서 $4t^3$, $12t^2$, $24t$이고 $t < 0$에서 $0$입니다. $p'''$은 연속이므로 $p$는 $3$번 연속미분가능하고, 같은 셈으로 $q$도 그렇습니다. $\gamma'$의 첫째 성분이 늘 $1$이므로 $\gamma$는 $3$번 연속미분가능한 정칙 곡선입니다.

$t > 0$에서 $\gamma' \times \gamma'' = (1, 4t^3, 0) \times (0, 12t^2, 0) = (0, 0, 12t^2)$이고 $t < 0$에서 $(1, 0, 4t^3) \times (0, 0, 12t^2) = (0, -12t^2, 0)$이므로, [[torsion-of-a-curve|열률]]의 (2)에 의해 곡률은 $t \ne 0$에서 양수이고 $t = 0$에서 $0$입니다. $(0, \infty)$ 위의 조각은 $e_3$에 수직인 평면에, $(-\infty, 0)$ 위의 조각은 $e_2$에 수직인 평면에 놓이므로 두 조각의 열률은 모두 늘 $0$입니다. 그러나 곡선 전체는 한 평면에 놓이지 않습니다. $\langle \gamma(t), w \rangle = c$가 모든 $t$에서 성립한다면 $t = 0$에서 $c = 0$이고, $t = 1, 2$에서 $w_1 + w_2 = 0$, $2w_1 + 16w_2 = 0$이므로 $w_1 = w_2 = 0$이며, $t = -1$에서 $-w_1 + w_3 = 0$이므로 $w_3 = 0$이 되어 $\lVert w \rVert = 1$과 어긋납니다. 곡률이 $0$인 점이 하나라도 있으면, 그 점을 뺀 조각마다 열률이 늘 $0$이어도 곡선 전체가 (다)를 만족한다고 할 수 없습니다.
:::

## 확인 질문

:::check[(다)의 $w$와 $c$는 몇 쌍인가?]
(2)에 의해 $t_0$를 하나 고정하면 $(w, c)$는 $(\mathbf{b}_\gamma(t_0), \langle \gamma(t_0), \mathbf{b}_\gamma(t_0) \rangle)$와 $(-\mathbf{b}_\gamma(t_0), -\langle \gamma(t_0), \mathbf{b}_\gamma(t_0) \rangle)$ 가운데 하나입니다. (가)–(다)가 성립하면 둘 다 (다)를 만족하므로 정확히 두 쌍이고, 두 쌍이 정하는 집합 $\{x : \langle x, w \rangle = c\}$는 같습니다.
:::

:::check[직선 위에 놓인 곡선은 이 정리의 대상인가?]
아닙니다. 직선 위에 놓인 정칙 곡선은 곡률이 늘 $0$이어서([[zero-curvature-iff-line|곡률이 0 인 곡선은 직선 위에 있다]]) 종법벡터와 열률이 정의되지 않습니다. 그런 곡선은 직선을 품는 평면 어디에나 놓이므로 (2)의 "$w = \pm\mathbf{b}_\gamma(t_0)$"과 같은 유일성도 성립할 수 없습니다.
:::
