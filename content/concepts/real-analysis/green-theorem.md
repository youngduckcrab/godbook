---
title: 그린 정리
title_en: Green's Theorem
aliases: [그린의 정리, 평면의 그린 정리, Green's theorem, Green theorem]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "평면의 열린집합 U 위의 연속미분가능한 함수 P, Q 와 U 에 들어 있는 세로 단순 영역 또는 가로 단순 영역 K 에 대하여, K 의 경계 곡선열 Γ 를 따른 P dx + Q dy 의 적분은 ∂₁Q − ∂₂P 의 K 위의 적분과 같다. P dx 와 Q dy 의 몫이 따로따로 −∫_K ∂₂P, ∫_K ∂₁Q 와 같으므로, 같은 집합을 정하는 두 자료(세로든 가로든)의 경계 곡선열은 같은 적분을 준다. 벡터장 꼴로는 ∫_Γ F = ∫_K (∂₁F₂ − ∂₂F₁) 이다."
requires: [set, subset, function, real-number-arithmetic, real-function-space, open-set-in-metric-space, partial-derivative, continuously-differentiable-map, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, vortex-vector-field, simple-regions-in-the-plane, green-identity-by-iterated-integration, green-identity-by-differentiation-under-the-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Definition 10.6.1 뒤 문단과 Definition 10.6.2 (p.128), Theorem 10.6.4 (p.129)와 그 뒤 문단, type III 영역에 대한 Theorem 10.6.4 의 증명 (pp.129–130), Example 10.6.5 (p.131); 10.6.1소절 Exercises, Exercise 10.6.4 c), Exercise 10.6.7 d) (p.133)"
    checked: original
    note: "출처 Theorem 10.6.4 는 경계가 조각마다 매끄러운 유계 영역 U 와 U 의 닫힘을 품는 열린집합 위의 연속미분가능한 P, Q 에 대하여, 양의 방향으로 둔 경계 ∂U 를 따른 ∫ P dx + Q dy 가 ∫_U (∂Q/∂x − ∂P/∂y) 와 같다고 진술하고, 증명은 type III(type I 이면서 type II)인 영역에서만 한다고 적는다. 출처의 증명은 P dx 의 몫을 type I 의 기술로, Q dy 의 몫을 type II 의 기술로 계산해 더한다. 이 항목은 세로 단순 영역(type I 에 해당) 하나 또는 가로 단순 영역(type II 에 해당) 하나에서 진술하고, 두 몫을 같은 기술로 얻는다(Q dy 의 몫은 적분 기호 아래의 미분으로). 출처는 경계의 방향과 ∂U 위의 적분을 정의해 일반 영역에서 진술하고, 이 항목은 경계 곡선열이라는 곡선의 열을 따른 적분으로 진술한다. 출처는 ∂U 위의 적분을 방향을 준 매개화로 정하고(Definition 10.6.2 앞 문단은 매개화를 바꾸어 방향을 바꿀 수 있다고 적는다), 이 항목의 (2)는 같은 집합을 정하는 두 자료의 경계 곡선열이 같은 적분을 준다는 것을 진술한다. 반례 '원점을 품는 정사각형과 회오리 벡터장'의 벡터장은 출처 Example 10.6.5 의 vortex vector field 이고, 출처는 원점을 안쪽에 품는 직사각형을 도는 경로에서 그 적분이 2π 라고 계산하는데, 직사각형과 원점 중심의 작은 원 사이의 영역 U 가 type III 이 아니어서 증명한 판의 Green's theorem 을 U 에 바로 쓸 수 없다고 적고 U 를 네 type III 조각으로 자른다. 출처 Exercise 10.6.7 d) 는 원점에서 정의되지 않는 함수 ln √(x² + y²) 에 대하여 'Why can't you use Green's theorem in part c)?' 라고 묻는다. 확인 질문 '$P(x, y) = -y/2$, $Q(x, y) = x/2$이면 (1)의 오른쪽은?'의 P dx + Q dy 는 출처 Exercise 10.6.4 c) 가 원판의 경계에서 계산하게 하는 −y/2 dx + x/2 dy 와 같은 미분형식이다."
  - ref: beck-first-course-complex-analysis
    loc: "Theorems from Calculus 부록의 Theorem thm_green (Green's Theorem), source/app_calculus.ptx:201–219"
    checked: original
    note: "출처는 증명 없이 진술만 한다: 양의 방향의 조각마다 매끄러운 단순 닫힌 경로 C 와 C 가 둘러싼 집합 D, D 를 품는 열린 영역에서 연속인 편도함수를 갖는 f(x, y), g(x, y) 에 대하여 ∫_C f dx + g dy = ∫_D (∂g/∂x − ∂f/∂y) dx dy. 이 항목은 그 등식을 세로 단순 영역 또는 가로 단순 영역과 그 경계 곡선열에서 진술한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 벡터장, 그 성분 $F_1$, $F_2$, 선적분 $\int_\Gamma F$, 표기 $\int_\Gamma P\,dx + Q\,dy$, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$와 $P(x, y)$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 편도함수 $\partial_1 Q$, $\partial_2 P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 사상과 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $K \subseteq U$일 때 $\int_K \partial_1 Q$, $\int_K \partial_2 P$는 그 함수를 $K$로 제한한 함수의 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]이고, $\int_K (\partial_1 Q - \partial_2 P)$는 $z \in U$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K$로 제한한 함수의 적분이다.

$U$를 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$를 연속미분가능한 함수라 하자.

1. (그린 정리) $K \subseteq U$가 어떤 자료의 세로 단순 영역이거나 어떤 자료의 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이라 하자. 그러면 $\partial_1 Q$, $\partial_2 P$와 $z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx = -\int_K \partial_2 P, \\
   &\int_\Gamma Q\,dy = \int_K \partial_1 Q, \\
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad = \int_K (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다.
2. (같은 집합의 두 자료) $K \subseteq U$가 두 자료(둘 다 세로 단순 영역의 자료이든, 둘 다 가로 단순 영역의 자료이든, 하나씩이든)가 정하는 집합이고 $\Gamma$, $\Gamma'$이 두 자료의 경계 곡선열이면
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx = \int_{\Gamma'} P\,dx, \\
   &\int_\Gamma Q\,dy = \int_{\Gamma'} Q\,dy, \\
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad = \int_{\Gamma'} P\,dx + Q\,dy
   \end{aligned}
   $$
   이다.
3. (벡터장 꼴) $F : U \to \mathbb{R}^2$가 연속미분가능한 사상이면 $F$는 $U$ 위의 벡터장이고 그 성분 $F_1$, $F_2$는 연속미분가능하다. $K$와 $\Gamma$가 (1)과 같으면
   $$
   \int_\Gamma F = \int_K (\partial_1 F_2 - \partial_2 F_1)
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $P, Q : U \to \mathbb{R}$ continuously differentiable.

1. If $K \subseteq U$ is a vertically or horizontally simple region with boundary chain $\Gamma$, then $\int_\Gamma P\,dx = -\int_K \partial_2 P$, $\int_\Gamma Q\,dy = \int_K \partial_1 Q$, and $\int_\Gamma P\,dx + Q\,dy = \int_K (\partial_1 Q - \partial_2 P)$.
2. Two data (of either kind) describing the same set $K \subseteq U$ give boundary chains with the same integrals.
3. For a continuously differentiable $F : U \to \mathbb{R}^2$, $\int_\Gamma F = \int_K (\partial_1 F_2 - \partial_2 F_1)$.
:::

## 직관

경계 곡선열을 따른 적분을 $P\,dx$의 몫과 $Q\,dy$의 몫으로 나누면, 앞의 두 항목이 각 몫을 영역 위의 적분으로 바꿔 줍니다. 세로 단순 영역에서는 $P\,dx$의 몫을 세로 단면 위의 미적분의 기본정리로([[green-identity-by-iterated-integration|반복 적분으로 보이는 그린 정리의 한 성분]]), $Q\,dy$의 몫을 세로 단면을 밀고 가며 적분 기호 아래에서 미분해서([[green-identity-by-differentiation-under-the-integral|적분 기호 아래의 미분으로 보이는 그린 정리의 한 성분]]) 얻습니다. 둘을 더하면 그린 정리입니다.

출처(Lebl)는 영역이 세로 기술과 가로 기술을 모두 가질 때만 증명합니다. $Q\,dy$의 몫을 가로 단면으로 계산하기 때문입니다. 여기서는 $Q\,dy$의 몫도 세로 기술로 계산하므로, 세로 기술 하나만 있어도 됩니다.

(1)의 오른쪽은 자료가 아니라 집합 $K$만으로 정해집니다. 그래서 같은 집합을 두 가지 자료로 써도 경계 곡선열을 따른 적분은 같습니다((2)). 닫힌 상자처럼 세로로도 가로로도 쓸 수 있는 집합에서, 두 경계 곡선열이 같은 값을 준다는 것을 곡선을 하나하나 맞대지 않고도 알 수 있습니다.

$K \subseteq U$라는 가정은 $K$의 모든 점에서 $\partial_1 Q - \partial_2 P$가 정해져 있고 연속이라는 뜻입니다. 이 가정이 빠지면 경계 곡선열이 $U$ 안에 있어도 등식이 깨질 수 있습니다(아래 반례).

## 증명

:::idea
$P\,dx$의 몫과 $Q\,dy$의 몫을 앞의 두 항목으로 따로 영역 위의 적분으로 바꾸고, 선적분과 영역 위의 적분의 선형성으로 더합니다.
:::

:::proof
"단순 ($n$)"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 번호이다.

**1의 증명.** 단순 (2)에 의해 $K$는 조르당 가측이다. $K$가 세로 단순 영역의 자료로 주어졌으면, [[green-identity-by-iterated-integration|반복 적분으로 보이는 그린 정리의 한 성분]]의 (1)에 의해 $\partial_2 P$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고 $\int_\Gamma P\,dx = -\int_K \partial_2 P$이며, [[green-identity-by-differentiation-under-the-integral|적분 기호 아래의 미분으로 보이는 그린 정리의 한 성분]]의 (1)에 의해 $\partial_1 Q$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고 $\int_\Gamma Q\,dy = \int_K \partial_1 Q$이다. $K$가 가로 단순 영역의 자료로 주어졌으면 같은 두 항목의 (2)에 의해 같은 결론이 나온다.

$z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K$로 제한한 것은 $\partial_1 Q$의 제한에서 $\partial_2 P$의 제한을 뺀 함수이므로, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)에 의해 $K$ 위에서 리만 적분가능하고
$$
\int_K (\partial_1 Q - \partial_2 P) = \int_K \partial_1 Q - \int_K \partial_2 P
$$
이다. 단순 (4)에 의해 $\Gamma$는 $U$ 안의 곡선열이므로 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (i)의 마지막 문장에 의해
$$
\begin{aligned}
&\int_\Gamma P\,dx + Q\,dy \\
&= \int_\Gamma P\,dx + \int_\Gamma Q\,dy \\
&= -\int_K \partial_2 P + \int_K \partial_1 Q
\end{aligned}
$$
이고, 이것은 위의 적분과 같다.

**2의 증명.** (1)을 $\Gamma$와 $\Gamma'$에 각각 쓰면 $\int_\Gamma P\,dx$와 $\int_{\Gamma'} P\,dx$는 둘 다 $-\int_K \partial_2 P$이고, $\int_\Gamma Q\,dy$와 $\int_{\Gamma'} Q\,dy$는 둘 다 $\int_K \partial_1 Q$이며, 두 $P\,dx + Q\,dy$의 적분은 둘 다 $\int_K (\partial_1 Q - \partial_2 P)$이다. 오른쪽들은 자료에 기대지 않고 $K$, $P$, $Q$만으로 정해진다.

**3의 증명.** [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 $F$는 연속이므로 $U$ 위의 벡터장이고, 같은 항목의 (2)에 의해 $F_1$, $F_2$는 연속미분가능하다. 벡터장의 선적분의 (3)의 마지막 문장에 의해 $\int_\Gamma F$는 $P = F_1$, $Q = F_2$로 둔 $\int_\Gamma P\,dx + Q\,dy$이므로 (1)에 의해 $\int_K (\partial_1 F_2 - \partial_2 F_1)$과 같다.
:::

## 예시와 반례

:::example[직사각형 위의 $y^2\,dx + xy\,dy$]
$U = \mathbb{R}^2$, $P(x, y) = y^2$, $Q(x, y) = xy$라 하자. 편도함수 $\partial_1 P(x, y) = 0$, $\partial_2 P(x, y) = 2y$, $\partial_1 Q(x, y) = y$, $\partial_2 Q(x, y) = x$는 연속이므로 $P$, $Q$는 연속미분가능합니다([[continuously-differentiable-map|연속미분가능한 사상]]의 (1)). $E = \{(x, y) : 0 \le x \le 2,\ 0 \le y \le 1\}$은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)에 의해 세로 자료 $(0, 2, \{0, 2\}, 0, 1)$의 세로 단순 영역이고 가로 자료 $(0, 1, \{0, 1\}, 0, 2)$의 가로 단순 영역입니다.

오른쪽은 $\partial_1 Q - \partial_2 P$의 값이 $y - 2y = -y$이므로, 같은 항목의 (3)의 (i)에 의해 $\int_0^2 \bigl(\int_0^1 (-y)\,dy\bigr)\,dx = \int_0^2 (-\tfrac{1}{2})\,dx = -1$입니다.

세로 자료의 경계 곡선열 $\Gamma$에서 같은 항목의 (5)의 (i)에 의해 $\int_\Gamma P\,dx = \int_0^2 0\,dx - \int_0^2 1\,dx = -2$입니다. (5)의 (iii)에서 두 그래프가 상수함수라 그래프 위의 항은 $0$이고, (5)의 (ii)에 의해 오른쪽 변은 $\int_0^1 Q(2, s)\,ds = \int_0^1 2s\,ds = 1$, 왼쪽 변은 $\int_0^1 Q(0, s)\,ds = 0$이므로 $\int_\Gamma Q\,dy = 1$입니다. 합은 $-1$로 오른쪽과 같습니다.

가로 자료의 경계 곡선열 $\Gamma'$에서는 (6)의 (i)에 의해 $\int_{\Gamma'} Q\,dy = \int_0^1 (Q(2, y) - Q(0, y))\,dy = \int_0^1 2y\,dy = 1$이고, (6)의 (ii), (iii)에 의해 아래 변은 $\int_0^1 P(2s, 0) \cdot 2\,ds = 0$, 위 변은 $\int_0^1 P(2s, 1) \cdot 2\,ds = 2$이므로 $\int_{\Gamma'} P\,dx = 0 - 2 = -2$입니다. (2)가 말하는 대로 두 몫이 각각 같습니다.
:::

:::counterexample[원점을 품는 정사각형과 회오리 벡터장]
$U_0$, $P$, $Q$, $F$를 [[vortex-vector-field|회오리 벡터장]]의 것이라 하고, $K = \{(x, y) : -1 \le x \le 1,\ -1 \le y \le 1\}$을 세로 자료 $(-1, 1, \{-1, 1\}, -1, 1)$의 세로 단순 영역([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)), $\Gamma$를 그 경계 곡선열이라 하자. $(0, 0) \in K$이므로 $K \subseteq U_0$이 아니고, (1)의 가정이 성립하지 않습니다.

$\Gamma = (\beta, \lambda_1, \theta^-, \lambda_{-1}^-)$이고 $\beta(x) = (x, -1)$, $\theta(x) = (x, 1)$($x \in [-1, 1]$), $\lambda_1 = \sigma_{(1, -1), (1, 1)}$, $\lambda_{-1} = \sigma_{(-1, -1), (-1, 1)}$입니다. 네 곡선의 상의 점은 한 좌표가 $1$ 또는 $-1$이라 $(0, 0)$이 아니므로 $\Gamma$는 $U_0$ 안의 곡선열이고 $\int_\Gamma F$는 정해집니다. $\beta(x) = (-1, -1) + (x + 1)2^{-1}\bigl((1, -1) - (-1, -1)\bigr)$이므로 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (3)에 의해 $\int_\beta F = \int_{\sigma_{(-1,-1),(1,-1)}} F$이고, 같은 식으로 $\int_\theta F = \int_{\sigma_{(-1,1),(1,1)}} F = -\int_{\sigma_{(1,1),(-1,1)}} F$이므로 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\theta^-} F = \int_{\sigma_{(1,1),(-1,1)}} F$입니다. 또 같은 두 번호에 의해 $\int_{\lambda_{-1}^-} F = -\int_{\sigma_{(-1,-1),(-1,1)}} F = \int_{\sigma_{(-1,1),(-1,-1)}} F$입니다. 따라서 $\int_\Gamma F$는 회오리 벡터장의 (3)의 네 선분 곡선($a = 1$)을 따른 적분의 합이고, 그 (3)에 의해 $\int_\Gamma F = 4 \int_{-1}^{1} (1 + t^2)^{-1}\,dt \ge 4$입니다.

한편 회오리 벡터장의 (2)에 의해 $(0, 0)$이 아닌 $K$의 모든 점에서 $\partial_1 Q - \partial_2 P = 0$입니다. $h : K \to \mathbb{R}$가 $(0, 0)$이 아닌 점에서 $0$이고 $(0, 0)$에서 아무 실수 $c$인 함수이면, $h$는 유계이고 $\{(0, 0)\}$은 부피가 $0$이므로([[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)) [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (i)에 의해 $\int_K h$는 값이 $0$인 상수함수의 적분 $0$([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4))과 같습니다. 곧 원점에서의 값을 어떻게 정해도 오른쪽은 $0$이고 왼쪽은 $4$ 이상입니다. 경계 곡선열이 $U$ 안에 있다는 것만으로는 부족하고 $K \subseteq U$가 필요합니다.
:::

## 확인 질문

:::check[$U$의 모든 점에서 $\partial_1 Q = \partial_2 P$이면, $U$에 들어 있는 단순 영역의 경계 곡선열을 따른 $P\,dx + Q\,dy$의 적분은?]
$0$입니다. (1)의 오른쪽의 피적분함수가 값이 $0$인 상수함수이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\int_K (\partial_1 Q - \partial_2 P) = 0 \cdot \operatorname{vol}(K) = 0$입니다. 이때도 $P\,dx$와 $Q\,dy$의 몫은 각각 $-\int_K \partial_2 P$, $\int_K \partial_1 Q$이고 $0$이 아닐 수 있으며, 둘이 지워질 뿐입니다.
:::

:::check[$P(x, y) = -y/2$, $Q(x, y) = x/2$이면 (1)의 오른쪽은?]
$\partial_1 Q - \partial_2 P$의 값은 $1/2 - (-1/2) = 1$이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 오른쪽은 $\operatorname{vol}(K)$입니다. 곧 이 $P$, $Q$의 경계 곡선열을 따른 적분이 $K$의 넓이입니다. 예를 들어 $K$가 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 예시 '두 가지 자료로 주어지는 삼각형'의 삼각형이면 그 값은 $1/2$입니다.
:::
