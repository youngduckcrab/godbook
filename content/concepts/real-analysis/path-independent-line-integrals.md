---
title: 경로 독립인 선적분
title_en: Path Independent Line Integrals
aliases: [경로 독립인 선적분, 선적분의 경로 독립, 경로에 무관한 선적분, path independent line integral, path independence]
kind: definition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 벡터장 F 의 선적분이 U 에서 경로 독립이라는 것은 시작점이 같고 끝점이 같은 U 안의 두 곡선열을 따른 F 의 선적분이 늘 같다는 것이다. 이것은 U 안의 모든 닫힌 곡선열을 따른 선적분이 0 이라는 것과 같고, F 에 퍼텐셜이 있으면 성립한다. 경로 독립이면 곡선과 조각마다 연속미분가능한 곡선에서도 값이 끝점만으로 정해지고, 열린 부분집합으로 제한해도, 일차결합을 해도 경로 독립이다."
requires: [real-number-arithmetic, open-set-in-metric-space, partial-derivative, curve-on-a-closed-interval, chain-of-curves, piecewise-continuously-differentiable-curve, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, vortex-vector-field]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, 소절 첫 문단의 정의 (p.83), Example 9.3.1 (p.83), Proposition 9.3.3 과 증명 (pp.84–85), Proposition 9.3.4 와 증명 (pp.85–86), Example 9.3.7 (p.88); 9.3.2소절 Vector fields, Definition 9.3.8 뒤 문단 (p.88)"
    checked: original
    note: "출처는 열린집합 U 위의 일차 미분형식 ω 의 적분이 경로 독립(path independent)이라는 것을, U 의 모든 두 점 x, y 와 x 에서 y 로 가는 조각마다 매끄러운 두 경로 γ, β 에서 ∫_γ ω = ∫_β ω 인 것으로 정의하고, 그때 그 값을 ∫_x^y ω 로 쓴다. 출처의 매끄러운 경로(Definition 9.2.1)는 도함수가 0 이 아니기를 요구한다. 이 항목은 곡선열로 정의하고 도함수가 0 이 되는 곡선도 허락하며, 값에 ∫_x^y 같은 기호를 두지 않는다. (1)은 출처 Proposition 9.3.4 의 증명이 경로연결인 U 에서 '모든 닫힌 경로에서 0 이면 경로 독립'을 보이는 방법과 같다. 출처는 [0, 1] 위의 두 경로를 [0, 2] 위의 한 경로로 이어 붙이고, 이 항목은 한 곡선열과 다른 곡선열을 뒤집은 것을 이은 곡선열로 한다. (3)은 출처 Proposition 9.3.3 의 뒤 방향이다. 출처 Definition 9.3.8 뒤 문단은 벡터장 v 의 경로 적분이 경로 독립인 것과 v 가 어떤 함수의 기울기인 것이 같다고 적고, 경로 적분이 경로 독립인 벡터장을 conservative vector field 라 부른다. 반례 '회오리 벡터장의 끝점이 같은 두 꺾은선'은 출처 Example 9.3.1 이 같은 두 점을 잇는 두 경로를 따른 y dx 의 값 0 과 1/6 을 비교해 경로 독립이 아니라고 결론하는 것과 같은 방법이다. 그 반례의 회오리 벡터장은 출처 Example 9.3.7(p.88)이 df = ω 인 f 가 없다고 적는 ℝ² ∖ {(0, 0)} 위의 일차 미분형식 −y/(x² + y²) dx + x/(x² + y²) dy 와 성분이 같고, 출처는 그것을 Example 9.2.11 의 단위원 위의 적분 2π 로 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 퍼텐셜·값(11, 2ab)과 출처 위치(Example 9.2.13, 9.3.7, Exercise 9.3.8–9.3.9)를 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 선적분 $\int_\gamma F$, $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 조각마다 연속미분가능한 곡선을 따른 선적분은 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (4)의 것이며, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다. 연속미분가능한 곡선과 그 시작점, 끝점, "$S$ 안의" 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열과 그 시작점, 끝점, 닫힌 곡선열, "$S$ 안의", "$x$에서 $y$로 가는" 곡선열, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]]의 것이며, 조각마다 연속미분가능한 곡선은 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $F$는 $U$ 위의 벡터장이다.

**경로 독립.** 시작점이 같고 끝점이 같은 $U$ 안의 모든 두 곡선열 $\Gamma$, $\Delta$에서
$$
\int_\Gamma F = \int_\Delta F
$$
이면, $F$의 선적분이 **$U$에서 경로 독립**(path independent)이라 한다. 곧 $x$, $y \in U$이고 $x$에서 $y$로 가는 $U$ 안의 곡선열이 있을 때마다, 그런 곡선열을 따른 $F$의 선적분이 곡선열에 상관없이 같을 때이다. $U = \emptyset$이면 $U$ 안의 곡선열이 없으므로 모든 벡터장의 선적분이 $U$에서 경로 독립이다.

다음이 성립한다.

1. (닫힌 곡선열) $F$의 선적분이 $U$에서 경로 독립인 것은 정확히 $U$ 안의 모든 닫힌 곡선열 $\Gamma$에서 $\int_\Gamma F = 0$일 때이다.
2. (곡선과 조각마다 연속미분가능한 곡선) $F$의 선적분이 $U$에서 경로 독립이라 하자. $U$ 안의 연속미분가능한 곡선, $U$ 안의 곡선열, 상이 $U$의 부분집합인 조각마다 연속미분가능한 곡선 가운데 어느 두 개든 시작점이 같고 끝점이 같으면, 그 둘을 따른 $F$의 선적분은 같다.
3. (퍼텐셜이 있으면) $F$에 퍼텐셜 $g$가 있으면 $F$의 선적분은 $U$에서 경로 독립이고, $x$에서 $y$로 가는 $U$ 안의 곡선열을 따른 $F$의 선적분은 $g(y) - g(x)$이다.
4. (제한) $F$의 선적분이 $U$에서 경로 독립이고 $V \subseteq U$가 열린집합이면, $V$ 위의 벡터장 $F|_V$의 선적분은 $V$에서 경로 독립이다.
5. (일차결합) $G$가 $U$ 위의 벡터장이고 $F$와 $G$의 선적분이 모두 $U$에서 경로 독립이면, 실수 $\alpha$, $\beta$에 대하여 $x$에서의 값이 $\alpha F(x) + \beta G(x)$인 벡터장의 선적분도 $U$에서 경로 독립이다.

이름의 "경로"는 관용 이름이고, 위의 정의는 곡선열로 한다. 위상수학 2 의 연속 경로나 복소해석의 C¹ 경로를 뜻하지 않는다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a vector field on $U$. The line integral of $F$ is **path independent in $U$** if $\int_\Gamma F = \int_\Delta F$ for every two chains of curves $\Gamma$, $\Delta$ in $U$ with the same initial point and the same terminal point. (For $U = \emptyset$ this holds for every vector field.)

1. (Closed chains) This holds iff $\int_\Gamma F = 0$ for every closed chain $\Gamma$ in $U$.
2. (Curves and piecewise curves) If it holds, any two of the following with the same initial and terminal points give the same integral: continuously differentiable curves in $U$, chains in $U$, piecewise continuously differentiable curves with image in $U$.
3. (Potentials) If $F$ has a potential $g$, the line integral is path independent and the integral along a chain from $x$ to $y$ is $g(y) - g(x)$.
4. (Restriction) If it holds on $U$ and $V \subseteq U$ is open, it holds for $F|_V$ on $V$.
5. (Linear combinations) If it holds for $F$ and $G$, it holds for $\alpha F + \beta G$.
:::

## 직관

벡터장을 힘이라 생각하면 선적분은 곡선을 따라 움직이는 동안 힘이 한 일입니다. 경로 독립은 그 일이 출발점과 도착점만으로 정해지고 어느 길로 갔는지에는 기대지 않는다는 뜻입니다.

같은 곳에서 출발해 같은 곳에 도착하는 두 길이 있으면, 한 길로 갔다가 다른 길을 거꾸로 따라 돌아오는 것은 출발점으로 돌아오는 닫힌 길입니다. 거꾸로 가면 일의 부호가 바뀌므로, 두 길의 일이 같다는 것과 그 닫힌 길의 일이 $0$이라는 것은 같은 말입니다((1)). 높이처럼 위치마다 값이 정해진 함수가 있어 힘이 그 기울기이면, 일은 도착점의 값에서 출발점의 값을 뺀 것이므로 길에 기대지 않습니다((3)).

## 증명

:::idea
닫힌 곡선열은 시작점과 끝점이 같으므로 그 점에 머무는 상수 곡선 하나와 비교할 수 있고, 같은 끝점을 가진 두 곡선열은 하나를 뒤집어 이으면 닫힌 곡선열이 됩니다. 나머지는 곡선과 조각마다 연속미분가능한 곡선을 곡선열로 바꾸어 정의에 넣는 것입니다.
:::

:::proof
"곡선 ($n$)", "곡선열 ($n$)", "성질 ($n$)"은 차례로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[chain-of-curves|곡선열]], [[properties-of-line-integrals|선적분의 성질]]의 번호이다.

**1의 증명.** 경로 독립이라 하고 $\Gamma$가 $U$ 안의 닫힌 곡선열이라 하자. 그 시작점과 끝점을 $x$라 하면 $x$는 $\Gamma$의 상에 들므로(곡선열 (2)) $x \in U$이다. 곡선 (3)에 의해 $\sigma_{x,x}$는 상이 $\{x\}$인 상수 곡선이므로 곡선열 (1)에 의해 $(\sigma_{x,x})$는 $x$에서 $x$로 가는 $U$ 안의 곡선열이고, 성질 (4)의 (i)과 (6)에 의해 그것을 따른 선적분은 $0$이다. $\Gamma$와 $(\sigma_{x,x})$는 시작점이 같고 끝점이 같으므로 $\int_\Gamma F = 0$이다.

거꾸로 $U$ 안의 모든 닫힌 곡선열을 따른 선적분이 $0$이라 하고, $\Gamma$, $\Delta$가 모두 $x$에서 $y$로 가는 $U$ 안의 곡선열이라 하자. 곡선열 (4)에 의해 $\Delta^-$는 $y$에서 $x$로 가는 $U$ 안의 곡선열이고, 곡선열 (3)에 의해 $\Gamma$와 $\Delta^-$를 이은 곡선열은 $x$에서 $x$로 가는 $U$ 안의 곡선열, 곧 닫힌 곡선열이다. 성질 (4)의 (ii)와 (5)에 의해 그것을 따른 선적분은 $\int_\Gamma F + \int_{\Delta^-} F = \int_\Gamma F - \int_\Delta F$이고, 이것이 $0$이므로 $\int_\Gamma F = \int_\Delta F$이다.

**2의 증명.** 셋 가운데 어느 것이든 시작점과 끝점이 같고 선적분이 같은 $U$ 안의 곡선열로 바꿀 수 있음을 보이면 된다. $\gamma$가 $U$ 안의 연속미분가능한 곡선이면 곡선열 (1)에 의해 $(\gamma)$는 시작점과 끝점이 $\gamma$의 것과 같은 $U$ 안의 곡선열이고, 성질 (4)의 (i)에 의해 $\int_{(\gamma)} F = \int_\gamma F$이다. $\gamma : [a, b] \to \mathbb{R}^n$이 분할 $P$에 대해 조각마다 연속미분가능하고 $\gamma([a, b]) \subseteq U$이면, [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 (1)에 의해 $\gamma_P$는 $\gamma(a)$에서 $\gamma(b)$로 가는 곡선열이고 그 상은 $\gamma([a, b]) \subseteq U$이며, [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (4)에 의해 $\int_\gamma F = \int_{\gamma_P} F$이다. 바꾼 두 곡선열에 경로 독립의 정의를 쓴다.

**3의 증명.** [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해 $x$에서 $y$로 가는 $U$ 안의 곡선열을 따른 $F$의 선적분은 모두 $g(y) - g(x)$이다. 따라서 시작점이 같고 끝점이 같은 두 곡선열의 선적분은 같다.

**4의 증명.** $F|_V$는 $V$ 위의 벡터장이다(성질 (2)의 (ii)). $\Gamma$, $\Delta$가 시작점이 같고 끝점이 같은 $V$ 안의 곡선열이면, 상이 $V \subseteq U$에 포함되므로 $U$ 안의 곡선열이기도 하고, 성질 (2)의 (iii)에 의해 $\int_\Gamma F|_V = \int_\Gamma F = \int_\Delta F = \int_\Delta F|_V$이다.

**5의 증명.** 성질 (1)에 의해 그 사상은 $U$ 위의 벡터장이다. $\Gamma$, $\Delta$가 시작점이 같고 끝점이 같은 $U$ 안의 곡선열이면, 성질 (1)과 [[real-number-arithmetic|실수의 계산 법칙]]에 의해
$$
\begin{aligned}
&\int_\Gamma (\alpha F + \beta G) \\
&\quad = \alpha \int_\Gamma F + \beta \int_\Gamma G \\
&\quad = \alpha \int_\Delta F + \beta \int_\Delta G \\
&\quad = \int_\Delta (\alpha F + \beta G)
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 상수 벡터장]
$U = \mathbb{R}^2$ 위에서 모든 점의 값이 $(2, 3)$인 벡터장 $F$를 봅시다. $g(x, y) = 2x + 3y$로 두면 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (i), (ii)에 의해 $\partial_1 g = 2$, $\partial_2 g = 3$이므로, [[potential-of-a-vector-field|퍼텐셜]]의 (1)에 의해 $g$는 $F$의 퍼텐셜입니다. (3)에 의해 $F$의 선적분은 $\mathbb{R}^2$에서 경로 독립이고, $(a_1, a_2)$에서 $(b_1, b_2)$로 가는 곡선열을 따른 값은 $2(b_1 - a_1) + 3(b_2 - a_2)$입니다. 예를 들어 $(0, 0)$에서 $(1, 1)$로 가는 선분 곡선과, $(1, 0)$을 거쳐 가는 꺾은선은 모두 값이 $5$입니다.
:::

:::counterexample[회오리 벡터장의 끝점이 같은 두 꺾은선]
[[vortex-vector-field|회오리 벡터장]] $F$와 그 정의역 $U_0$, $\Sigma_1$을 봅시다. 그 항목의 (3)의 적분 $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$를 $I$라 하면 $4 \le 4I$이므로 $I \ge 1$입니다.

$(-1, -1)$에서 $(1, 1)$로 가는 두 꺾은선을 생각합니다. $\Lambda_1$은 $(1, -1)$을 거치는 꺾은선 $(\sigma_{(-1,-1),(1,-1)}, \sigma_{(1,-1),(1,1)})$이고, $\Lambda_2$는 $(-1, 1)$을 거치는 꺾은선 $(\sigma_{(-1,-1),(-1,1)}, \sigma_{(-1,1),(1,1)})$입니다. 네 곡선의 상은 모두 $\Sigma_1$의 어느 변이므로 둘 다 $U_0$ 안의 곡선열입니다.

$\Lambda_1$의 두 곡선은 $\Sigma_1$의 첫째와 둘째 곡선이므로 $\int_{\Lambda_1} F = 2I$입니다. $\Lambda_2$의 두 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (4)에 의해 $\Sigma_1$의 넷째와 셋째 곡선을 뒤집은 것, 곧 $(\sigma_{(-1,1),(-1,-1)})^-$와 $(\sigma_{(1,1),(-1,1)})^-$이므로, [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\Lambda_2} F = -2I$입니다. $I \ge 1$이어서 $2I \ne -2I$이므로 $F$의 선적분은 $U_0$에서 경로 독립이 아닙니다. 따라서 (3)의 대우에 의해 $F$에는 $U_0$에서 퍼텐셜이 없습니다.
:::

## 확인 질문

:::check[$F$의 선적분이 $U$에서 경로 독립이고 $\Gamma$가 $x$에서 $y$로 가는 $U$ 안의 곡선열이면, $y$에서 $x$로 가는 $U$ 안의 곡선열을 따른 값은 얼마인가?]
모두 $-\int_\Gamma F$입니다. [[chain-of-curves|곡선열]]의 (4)에 의해 $\Gamma^-$는 $y$에서 $x$로 가는 $U$ 안의 곡선열이고 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 그 값은 $-\int_\Gamma F$입니다. $y$에서 $x$로 가는 다른 곡선열은 경로 독립이므로 $\Gamma^-$와 값이 같습니다.
:::

:::check[$U = \emptyset$이면 (3)의 결론과 가정은 어떻게 되는가?]
결론은 정의 끝의 문장대로 늘 성립합니다. 가정도 늘 성립합니다. 공집합 위의 함수 $g$는 따질 점이 없으므로 [[potential-of-a-vector-field|퍼텐셜]]의 조건을 모두 만족하기 때문입니다. 그래서 $U = \emptyset$에서는 (3)이 아무것도 새로 말하지 않습니다.
:::
