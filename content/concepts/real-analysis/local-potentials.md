---
title: 국소 퍼텐셜
title_en: Local Potentials
aliases: [국소 퍼텐셜, 국소적인 퍼텐셜, 공 위의 퍼텐셜, local potential, local potentials]
kind: proposition
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 연속미분가능한 벡터장 F 에 대하여, F 가 회전이 없다는 것, 모든 점에 그 점이 중심인 U 안의 공이 있어 그 위에서 퍼텐셜을 갖는다는 것, U 안의 모든 열린 공 위에서 퍼텐셜을 갖는다는 것, U 에 포함된 모든 별 모양 열린집합 위에서 퍼텐셜을 갖는다는 것은 서로 같다. 회전이 없으면 공 위의 퍼텐셜은 중심에서 가는 선분을 따른 선적분에 상수를 더한 것뿐이다."
requires: [real-function-space, open-ball, open-set-in-metric-space, partial-derivative, vector-field-and-line-integral, curve-on-a-closed-interval, potential-of-a-vector-field, curl-free-vector-field, star-shaped-open-set-in-rn, poincare-lemma]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Definition 9.3.5 앞 문단 (p.86), Theorem 9.3.6 (p.87)"
    checked: original
    note: "출처는 Definition 9.3.5 앞 문단(p.86)에서 경로 독립을 보장하는 더 쉬운 국소적인 판정이 있고, 그 판정이 국소적이므로 보통 함수 f 를 국소적으로만 얻으며, 공이 별 모양이므로 결과를 국소적으로 얻는다고 적는다. (1)은 이 문장을 회전이 없다는 조건과 공·별 모양 열린집합 위의 퍼텐셜이 같다는 명제로 적은 것이고, (가)에서 (라)로 가는 방향은 출처 Theorem 9.3.6(p.87)을 U 의 별 모양 열린 부분집합에 쓴 것이다. 출처는 같은 문단에서 단순연결 영역에서는 퍼텐셜을 찾을 수 있다고 적는데, 이 항목은 단순연결을 다루지 않는다. 이름 '국소 퍼텐셜'은 출처의 'only find the function f locally' 를 옮겨 이 사이트가 붙였다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 증명의 빈틈에 대한 메모(직사각형을 정하지 않음, 두 번 연속미분가능을 보이지 않음)를 Lebl II Theorem 9.3.6 원문과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 선적분 $\int_\gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 선분 곡선 $\sigma_{c,x}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, 별 모양 열린집합은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다. 열린 공 $B(c, r)$는 [[open-ball]]의 것이다. 아래에서 $n$은 자연수이고, $U$는 $\mathbb{R}^n$의 열린집합이며, $F$는 $U$ 위의 연속미분가능한 벡터장이다. $V \subseteq U$가 열린집합이면 $F|_V$는 $V$ 위의 연속미분가능한 벡터장이다([[curl-free-vector-field|회전이 없는 벡터장]]의 (4)의 (i)).

**국소 퍼텐셜.** 모든 $x \in U$에 대하여 $B(x, r) \subseteq U$이고 $F|_{B(x, r)}$가 퍼텐셜을 갖는 실수 $r > 0$이 있을 때, $F$가 $U$ 위에서 **국소 퍼텐셜**(local potentials)을 갖는다고 한다.

1. (국소 판정) 다음 넷은 서로 같다.
   - (가) $F$는 회전이 없다.
   - (나) $F$는 $U$ 위에서 국소 퍼텐셜을 갖는다.
   - (다) $c \in \mathbb{R}^n$, $r > 0$이고 $B(c, r) \subseteq U$이면 $F|_{B(c, r)}$는 퍼텐셜을 갖는다.
   - (라) $V \subseteq U$가 별 모양 열린집합이면 $F|_V$는 퍼텐셜을 갖는다.
2. (공 위의 퍼텐셜) $F$가 회전이 없고 $c \in \mathbb{R}^n$, $r > 0$, $B(c, r) \subseteq U$라 하자. 모든 $x \in B(c, r)$에서 $\sigma_{c,x}$는 $B(c, r)$ 안의 곡선이고,
   $$
   g_c(x) = \int_{\sigma_{c,x}} F
   $$
   로 정한 함수 $g_c : B(c, r) \to \mathbb{R}$는 $F|_{B(c, r)}$의 퍼텐셜이며 $g_c(c) = 0$이다. 함수 $h : B(c, r) \to \mathbb{R}$가 $F|_{B(c, r)}$의 퍼텐셜인 것은 정확히 모든 $x \in B(c, r)$에서 $h(x) = g_c(x) + k$인 실수 $k$가 있을 때이다.
:::

:::english
Line integrals, segment curves $\sigma_{c,x}$, continuously differentiable and curl-free vector fields, potentials, star-shaped open sets and open balls $B(c, r)$ are those of the cited entries. Let $n$ be a natural number, $U$ an open subset of $\mathbb{R}^n$ and $F$ a continuously differentiable vector field on $U$. For every open $V \subseteq U$, $F|_V$ is a continuously differentiable vector field on $V$.

**Local potentials.** We say that $F$ **has local potentials** on $U$ if for every $x \in U$ there is a real $r > 0$ with $B(x, r) \subseteq U$ such that $F|_{B(x, r)}$ has a potential.

1. (Local criterion) The following four are equivalent: (a) $F$ is curl-free; (b) $F$ has local potentials on $U$; (c) whenever $c \in \mathbb{R}^n$, $r > 0$ and $B(c, r) \subseteq U$, the field $F|_{B(c, r)}$ has a potential; (d) whenever $V \subseteq U$ is a star-shaped open set, $F|_V$ has a potential.
2. (Potentials on balls) Let $F$ be curl-free and let $c \in \mathbb{R}^n$, $r > 0$ with $B(c, r) \subseteq U$. For every $x \in B(c, r)$ the segment curve $\sigma_{c,x}$ is a curve in $B(c, r)$, and the function $g_c : B(c, r) \to \mathbb{R}$ given by $g_c(x) = \int_{\sigma_{c,x}} F$ is a potential of $F|_{B(c, r)}$ with $g_c(c) = 0$. A function $h : B(c, r) \to \mathbb{R}$ is a potential of $F|_{B(c, r)}$ exactly when there is a real number $k$ with $h(x) = g_c(x) + k$ for all $x \in B(c, r)$.
:::

## 직관

회전이 없다는 조건은 편도함수의 등식이라 점마다 따로 확인하는 조건입니다. 그래서 $U$의 모양을 모를 때 그 조건만으로 얻는 것은 "점 가까이에서"의 퍼텐셜입니다. 어느 점이든 그 점을 중심으로 작은 공을 잡으면 공은 별 모양이므로, [[poincare-lemma|푸앵카레 보조정리]]가 그 공 위에서 퍼텐셜을 만들어 줍니다((1)의 (가)에서 (다)).

동네마다 따로 그린 높이 지도에 비유할 수 있습니다. 회전이 없으면 어느 동네든 그 동네만의 높이 지도를 그릴 수 있고, 거꾸로 모든 점 근처에 그런 지도가 있으면 회전이 없습니다((나)). 그러나 동네 지도들을 이어 $U$ 전체의 지도 한 장을 만들 수 있는지는 이 항목이 말하지 않습니다. 이웃한 두 지도의 기준 높이는 $c$를 어디에 두느냐에 따라 달라지고((2)), 그것을 맞추는 일은 겹치는 곳의 모양에 달려 있습니다.

## 증명

:::idea
(가)에서 (라)는 별 모양 열린 부분집합에 푸앵카레 보조정리를 쓰는 것이고, 공은 별 모양이며, 공 위에 퍼텐셜이 있으면 그 공의 점에서 회전이 없습니다. 회전이 없다는 것은 점마다의 조건이므로 공들이 그 점들을 덮기만 하면 됩니다.
:::

:::proof
"회전 ($n$)", "별 ($n$)", "푸앵카레 ($n$)"은 차례로 [[curl-free-vector-field|회전이 없는 벡터장]], [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]], [[poincare-lemma|푸앵카레 보조정리]]의 번호이다.

**1의 증명.** (가)이면 (라): $V \subseteq U$가 별 모양 열린집합이면 회전 (4)의 (i)에 의해 $F|_V$는 $V$ 위의 회전이 없는 벡터장이고, 푸앵카레 (2)에 의해 퍼텐셜을 갖는다.

(라)이면 (다): 별 (1)에 의해 $B(c, r)$는 별 모양 열린집합이다.

(다)이면 (나): $x \in U$이면 $U$가 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해 $B(x, r) \subseteq U$인 $r > 0$이 있고, (다)를 $c = x$에 쓴다.

(나)이면 (가): $x \in U$라 하고 (나)의 $r$을 잡자. 별 (1)에 의해 $B(x, r)$는 열린집합이고 [[open-ball]]의 (1)에 의해 $x \in B(x, r)$이다. $F|_{B(x, r)}$는 $B(x, r)$ 위의 연속미분가능한 벡터장이고 퍼텐셜을 가지므로 회전 (3)에 의해 회전이 없다. 이런 열린집합이 $U$의 모든 점마다 있으므로 회전 (4)의 (ii)에 의해 $F$는 회전이 없다.

**2의 증명.** 별 (1)에 의해 $B(c, r)$는 $c$에 대해 별 모양인 열린집합이고, 회전 (4)의 (i)에 의해 $F|_{B(c, r)}$는 그 위의 회전이 없는 벡터장이다. 푸앵카레 (1)에 의해 $x \in B(c, r)$이면 $\sigma_{c,x}$는 $B(c, r)$ 안의 곡선이고, $x$에서의 값이 $\int_{\sigma_{c,x}} F|_{B(c, r)}$인 함수는 $F|_{B(c, r)}$의 퍼텐셜이며 $c$에서 $0$이다. $\sigma_{c,x}$의 모든 점에서 $F|_{B(c, r)}$와 $F$의 값이 같으므로, [[vector-field-and-line-integral|벡터장의 선적분]]의 정의에 의해 두 선적분 $\int_{\sigma_{c,x}} F|_{B(c, r)}$와 $\int_{\sigma_{c,x}} F$는 같은 함수의 적분이고 같다. 그래서 그 함수는 $g_c$이다. 마지막 문장은 푸앵카레 (3)이다. $\blacksquare$
:::

## 예시와 반례

:::example[중심마다 다른 공 위의 퍼텐셜]
$U = \mathbb{R}^2$, $F(x) = (x_2,\ x_1)$이라 합시다. 성분 $F_1$, $F_2$는 좌표 함수이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 편도함수 $\partial_k F_j$가 모든 점에서 있고 그 값은 $0$ 또는 $1$인 상수입니다. 상수함수는 연속이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$는 연속미분가능한 벡터장이고, $\partial_2 F_1(x) = 1 = \partial_1 F_2(x)$이므로 그 (2)의 (iii)에 의해 회전이 없습니다. $h(x) = x_1 x_2$로 두면 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)의 (ii)에 의해 $\partial_1 h(x) = x_2$, $\partial_2 h(x) = x_1$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)에 의해 $h$는 $F$의 퍼텐셜이고, 그 (3)의 (ii)에 의해 $h|_{B(c, r)}$는 $F|_{B(c, r)}$의 퍼텐셜입니다.

(2)에 의해 $h|_{B(c, r)} = g_c + k$인 실수 $k$가 있고, $x = c$를 넣으면 $g_c(c) = 0$이므로 $k = h(c) = c_1 c_2$입니다. 그래서 $g_c(x) = x_1 x_2 - c_1 c_2$입니다. 예컨대 중심이 $(0, 0)$인 공에서는 $g_c(x) = x_1 x_2$이고, 중심이 $(1, 2)$인 공에서는 $g_c(x) = x_1 x_2 - 2$입니다. 두 공이 겹치는 곳에서 두 퍼텐셜의 차는 상수 $2$입니다.
:::

## 확인 질문

:::check[$U = \mathbb{R}^2$ 위의 $F(x) = (x_2,\ 0)$에 대하여, 퍼텐셜을 갖는 $F|_{B(c, r)}$가 있는가?]
없습니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (6)에 의해 $\partial_2 F_1(x) = 1$이고 $\partial_1 F_2(x) = 0$이므로 모든 점에서 등식이 어긋납니다. 편도함수가 모두 상수이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)에 의해 $F$는 연속미분가능한 벡터장입니다. $B(c, r)$의 점 $c$([[open-ball]]의 (1))에서 등식이 어긋나므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $F|_{B(c, r)}$는 퍼텐셜을 갖지 않습니다. (1)은 (가)가 거짓이면 (나)가 거짓이라는 것, 곧 퍼텐셜을 갖는 공이 없는 점이 적어도 하나 있다는 것만 말합니다. 이 $F$에서는 모든 점에서 등식이 어긋나므로 어느 공에서도 퍼텐셜이 없습니다.
:::

:::check[$U$가 별 모양 열린집합이면 (1)의 (라)에서 무엇을 얻는가?]
$V = U$로 두면 $F|_U = F$이므로, $F$가 회전이 없을 때 $F$ 자신이 퍼텐셜을 갖습니다. 이것은 [[poincare-lemma|푸앵카레 보조정리]]의 (2)의 한 방향입니다. $U$가 별 모양이 아니면 (라)를 $V = U$에 쓸 수 없습니다.
:::
