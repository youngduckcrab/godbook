---
title: 스토크스 정리로 보는 상자의 수축사상
title_en: Retractions of a Box and Stokes' Theorem
aliases: [상자를 경계로 보내는 수축사상, 수축사상이 없다는 정리의 미분형식 증명, no-retraction theorem via Stokes, no smooth retraction of a box, non-retraction lemma]
kind: theorem
field: real-analysis
msc: ["26B20", "58A10", "55M20"]
level: undergrad
summary: "경계에서 같은 두 사상은 상자 위의 행렬식의 적분이 같다. 그래서 상자의 경계의 점을 모두 제자리에 두는 두 번 연속미분가능한 사상은 상자를 경계로 눌러 보낼 수 없다. 스토크스 정리를 한 번 쓰는 증명이다."
requires: [set-operations, function, real-number-arithmetic, order-properties-of-reals, determinant, determinant-and-invertibility, real-function-space, open-set-in-metric-space, interior-and-closure, boundary, euclidean-metric-on-rn, closed-box-in-rn, set-of-content-zero, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, jordan-measurable-set, total-derivative, inverse-function-theorem, differential-form, exterior-derivative, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, boundary-of-a-cube, stokes-theorem]
proof: full
sources:
  - ref: carbery-brouwer-borsuk-ulam
    loc: "1. Brouwer fixed point theorem (p.1)"
    checked: original
    note: "출처는 닫힌 단위 공에서 구면으로 가고 구면의 점을 고정하는 연속미분가능한 사상이 있다고 가정한 뒤, 도함수의 행렬식의 적분이 한편으로 0 이고 스토크스 정리로는 공의 부피와 같다는 모순을 얻는다. 이 항목은 공 대신 상자에서 같은 계산을 하고, 사상을 두 번 연속미분가능한 것으로 제한한다. 출처는 do Carmo 의 책 Differential Forms and Applications 가 이런 줄기의 논법을 본질적으로 E. Lima 에게 돌린다고 적는다."
  - ref: liu-jacobian-determinant
    loc: "1. Introduction, Theorem 1.1 과 그 바로 뒤의 문단 (p.1); 2. Proof of Theorem 1.1 (pp.2–3); 3. Another proof using differential forms (pp.3–4)"
    checked: original
    note: "유계인 영역에서 정해지고 경계에서 같은 두 번 연속미분가능한 두 사상의 도함수의 행렬식의 적분이 같다는 진술과, 그것에서 공의 수축사상이 없음을 얻는 말이 있다. (1)은 상자의 경우이다. 출처의 2절은 여인수로 만든 벡터장의 발산이 0 이라는 것과 발산 정리로 증명하고, 3절은 도함수의 행렬식을 외미분으로 적어 스토크스 정리로 증명한다. (1)의 증명은 3절과 같은 발상이고, 경계에서 두 형식의 적분이 같다는 것을 입방체의 경계로 보인다."
  - ref: liu-zhang-change-of-variables
    loc: "Corollary 3.3 (p.5)"
    checked: original
    note: "같은 종류의 진술을 Non-Retraction Lemma 라는 이름으로 싣고 변수 바꾸기 공식에서 끌어낸다."
  - ref: sadun-differential-forms
    loc: "5. de Rham Cohomology, 3절 Integration over a fiber and the Poincare Lemma, Exercise 5 (p.37)"
    checked: original
    note: "수축사상 r : X → A 가 있으면 코호몰로지에서 r 이 주는 사상이 전사이고 포함사상이 주는 사상이 단사임을 보이게 하는 연습문제이다. 대괄호 안의 설명은 이것을 푸앵카레 보조정리, 구면의 코호몰로지와 함께 쓰면 단위 공에서 단위 구면으로 가는 수축사상이 없다는 또 다른 증명이 된다고 적는다. 이 항목은 코호몰로지를 쓰지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $T \subseteq \mathbb{R}^n$은 [[closed-box-in-rn|비퇴화 닫힌 상자]]이고 $\partial T$는 집합 $T$의 [[boundary|경계]]이다. $n$-입방체와 두 번 연속미분가능한 입방체, 그 도함수 $Df(t)$는 [[cube-in-rn|k-입방체]], $\det$는 [[determinant|행렬식]], $\int_T$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. $f : T \to \mathbb{R}^n$이 $n$-입방체이면 $\det\,[Df(t)]$는 $T$에서 연속이다.

1. (경계의 값이 적분을 정한다) $f, g : T \to \mathbb{R}^n$이 두 번 연속미분가능한 $n$-입방체이고 $\partial T$의 모든 점에서 $f(t) = g(t)$이면
   $$
   \begin{aligned}
   &\int_T \det\,[Df(t)]\,dt \\
   &\quad = \int_T \det\,[Dg(t)]\,dt
   \end{aligned}
   $$
   이다.
2. (경계를 고정하는 사상) $f : T \to \mathbb{R}^n$이 두 번 연속미분가능한 $n$-입방체이고 $\partial T$의 모든 점에서 $f(t) = t$이면
   $$
   \int_T \det\,[Df(t)]\,dt = \operatorname{vol}(T)
   $$
   이고, 상 $f(T)$의 내부는 공집합이 아니다.
3. (수축사상이 없다) 두 번 연속미분가능한 $n$-입방체 $f : T \to \mathbb{R}^n$으로서, $\partial T$의 모든 점에서 $f(t) = t$이고 $f(T) \subseteq \partial T$인 것은 없다.
:::

:::english
Let $T \subseteq \mathbb{R}^n$ be a nondegenerate closed box and let $\partial T$ be the boundary of the set $T$. If $f : T \to \mathbb{R}^n$ is an $n$-cube, then $\det\,[Df(t)]$ is continuous on $T$.

1. (Boundary values determine the integral) If $f, g : T \to \mathbb{R}^n$ are twice continuously differentiable $n$-cubes with $f(t) = g(t)$ at every point of $\partial T$, then $\int_T \det\,[Df(t)]\,dt = \int_T \det\,[Dg(t)]\,dt$.
2. (Maps fixing the boundary) If $f : T \to \mathbb{R}^n$ is a twice continuously differentiable $n$-cube with $f(t) = t$ at every point of $\partial T$, then $\int_T \det\,[Df(t)]\,dt = \operatorname{vol}(T)$, and the interior of the image $f(T)$ is nonempty.
3. (No retraction) There is no twice continuously differentiable $n$-cube $f : T \to \mathbb{R}^n$ with $f(t) = t$ at every point of $\partial T$ and $f(T) \subseteq \partial T$.
:::

## 직관

고무판의 테두리를 틀에 붙여 놓았다고 합시다. 판의 가운데를 어떻게 당기고 접어도, 판이 덮는 넓이를 뒤집힌 곳은 음수로 세어 모두 더하면 처음과 같습니다. $\det\,[Df(t)]$는 사상 $f$가 $t$ 둘레의 부피를 몇 배로 바꾸는지를 뒤집힘의 부호까지 넣어 말하는 수이고, (1)은 그 합이 테두리의 값만으로 정해진다는 말입니다.

이제 고무판을 찢지 않고 모두 테두리로 밀어낼 수 있는지 물어봅시다. 그렇게 했다면 테두리는 부피가 $0$이므로 판이 덮는 것이 없습니다. 그러나 테두리를 고정한 이상 부호 있는 합은 처음의 부피와 같아야 하고, 처음의 부피는 양수입니다. 두 말이 어긋나므로 그런 사상은 없습니다.

단체 호몰로지 2 강의는 닫힌 공을 경계 구면으로 보내는 연속인 수축사상이 없다는 것을 호몰로지로 증명합니다. 여기의 (3)은 공 대신 상자를 다루고, 연속이라는 가정 대신 두 번 연속미분가능하다는 더 강한 가정을 두므로 더 약한 정리입니다. 그 대신 스토크스 정리 한 번으로 끝나는 다른 증명입니다.

## 증명

:::idea
$dx_1 \wedge \cdots \wedge dx_n$은 완전 형식이므로 그 적분은 경계 사슬에서의 적분이고, 경계 사슬은 $\partial T$에서의 값만으로 정해진다.
:::

:::hint
- (1): 외미분하면 $dx_1 \wedge \cdots \wedge dx_n$이 되는 형식을 하나 찾는다.
- (2): $g(t) = t$와 견준다. 적분이 양수이면 행렬식이 $0$이 아닌 안쪽의 점이 있다.
- (3): $\partial T$의 내부는 무엇인가?
:::

:::proof
**1의 증명.** $\mathbb{R}^n$에서 $n \ge 2$이면 $\eta = x_1\,dx_2 \wedge \cdots \wedge dx_n$, $n = 1$이면 $\eta$를 $x$에서의 값이 $x_1$인 함수라 하자. $d\eta = dx_1 \wedge \cdots \wedge dx_n$이다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)와 [[stokes-theorem|스토크스 정리]]의 (1)에 의해
$$
\begin{aligned}
&\int_T \det\,[Df(t)]\,dt \\
&\quad = \int_f d\eta = \int_{\partial f} \eta
\end{aligned}
$$
이고 $g$에서도 같은 등식이 성립한다. $\partial T$에서 $f = g$이므로 [[boundary-of-a-cube|입방체의 경계]]의 (8)에 의해 $\partial f = \partial g$이고, 두 적분은 같다.

**2의 증명.** $g(t) = t$로 정한 포함 입방체는 두 번 연속미분가능하고 $\det\,[Dg(t)] = 1$이므로, (1)에 의해 $\int_T \det\,[Df(t)]\,dt = \int_T 1\,dt = \operatorname{vol}(T) > 0$이다. $T$의 가운데 점을 $z$라 하면, $t \in T$이고 $0 < s \le 1$일 때 $(1 - s)t + sz \in \operatorname{Int} T$이다(ℝⁿ 의 닫힌 상자와 부피의 (5)). 그러므로 $\operatorname{Int} T$의 모든 점에서 $\det\,[Df(t)] = 0$이면 연속성에 의해 $T$의 모든 점에서 $0$이 되어 적분이 $0$이다. 따라서 $\det\,[Df(t_0)] \ne 0$인 $t_0 \in \operatorname{Int} T$가 있다. $f$를 열린집합 $\operatorname{Int} T$로 제한한 것은 연속미분가능하고 $Df(t_0)$은 가역이므로([[determinant-and-invertibility|행렬식과 가역성]]), [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $f(T)$는 $f(t_0)$을 원소로 갖는 열린집합을 포함한다.

**3의 증명.** 그런 $f$가 있다고 하자. $T$는 [[jordan-measurable-set|조르당 가측 집합]]이므로 그 경계 $\partial T$는 부피가 $0$이고(그 항목의 (4), (5)), [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (i)에 의해 $f(T) \subseteq \partial T$도 부피가 $0$이다. 그 항목의 (5)에 의해 $f(T)$의 내부는 공집합이고, 이것은 (2)와 어긋난다.
:::

## 예시와 반례

:::example[접힌 곳이 있어도 적분은 넓이이다]
$T = \{t \in \mathbb{R}^2 : -1 \le t_1 \le 1,\ -1 \le t_2 \le 1\}$에서 $\beta(t) = (1 - t_1^2)(1 - t_2^2)$이고 $f(t) = (t_1 + 3\beta(t),\ t_2)$라 합시다. $\partial T$에서 $\beta = 0$이므로 $f(t) = t$입니다. $\det\,[Df(t)] = 1 - 6t_1(1 - t_2^2)$이고 $t = (\frac{1}{2}, 0)$에서 $-2$이므로 뒤집힌 곳이 있습니다. 그래도 $t_1$에 대해 적분하면 둘째 항이 없어져 적분은 $4 = \operatorname{vol}(T)$입니다.
:::

:::counterexample[가운데 점을 뺀 상자의 수축]
위의 $T$에서 $0$을 빼고, $t$를 $t$의 두 좌표의 절댓값 가운데 큰 것으로 나눈 점으로 보내는 사상을 생각합시다. 상은 $\partial T$에 포함되고 $\partial T$의 점은 제자리에 있습니다. 이 사상은 $T$ 전체에서 정해진 입방체가 아닙니다. $0$에서의 값을 어떻게 정해도, $0$ 가까이의 점들이 $\partial T$의 서로 떨어진 점으로 가므로 연속이 되지 않습니다.
:::

:::counterexample[한 변으로 눌러 보내는 사상]
같은 $T$에서 $f(t) = (t_1, -1)$은 두 번 연속미분가능하고 $f(T) \subseteq \partial T$입니다. 아래쪽 변의 점은 제자리에 있지만 다른 변에는 움직이는 점이 있습니다. (3)은 $\partial T$의 모든 점을 고정할 때의 말입니다.
:::

## 확인 질문

:::check[n = 1 이면 이 정리는 무슨 말인가?]
$T$를 구간 $[a, b]$로 보면 (1)은 $\int_a^b f'(x)\,dx = f(b) - f(a)$가 두 끝점의 값만으로 정해진다는 미적분의 기본정리입니다. (3)은 $f(a) = a$, $f(b) = b$이고 값이 $a$와 $b$뿐인 $f$가 없다는 말입니다. 이 경우에는 사잇값 정리로도 바로 보입니다.
:::

:::check[경계를 고정하는 f 의 상은 T 의 모든 점을 덮는가?]
(2)가 직접 말하는 것은 $f(T)$의 내부가 공집합이 아니라는 것뿐입니다. 그러나 덮지 못한 안쪽의 점이 있다면 그 점에서 바깥으로 밀어내어 $\partial T$로 가는 사상을 만들어 볼 수 있습니다. 상자의 경계에는 모서리가 있어 그렇게 만든 사상이 두 번 연속미분가능한지는 따로 살펴야 하고, 이 항목의 진술만으로는 결론이 나오지 않습니다.
:::
