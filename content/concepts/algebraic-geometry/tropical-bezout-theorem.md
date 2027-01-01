---
title: 열대 베주 정리
title_en: Tropical Bézout Theorem
aliases: [베주 정리 (열대 곡선), 열대 번스타인 정리 (평면), tropical Bézout's theorem, tropical Bernstein theorem in the plane]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "14N10", "52A39"]
level: undergrad
summary: 두 평면 열대 곡선의 교점을 중복도만큼 세면 그 합은 지수들의 볼록 껍질의 혼합 넓이이다. 차수가 d, e 이면 합은 de 이다. 곱의 쌍대 분할에서 넓이를 두 가지로 세어 증명한다.
requires: [tropical-intersection-multiplicity, mixed-area, dual-subdivision, tropical-plane-curve, tropical-curves-of-degree-d, tropical-hypersurface, tropical-polynomial-in-several-variables, convex-hull-of-a-set, direction-space-of-a-convex-set, counting-and-volume, jordan-measurable-set, sumset]
proof: full
sources:
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.3절 Bézout's theorem (pp.11–13)"
    checked: original
    note: "출처는 최댓값 규약을 쓰고, 두 곡선이 매끄럽고 마디가 아닌 유한 개의 점에서 만난다고 가정하여 큰 삼각형의 넓이에서 두 삼각형의 넓이를 뺀다. 가정이 필요 없다는 것과 다른 볼록다포체로 넓히는 것은 말로만 적는다. 이 항목은 같은 생각을 아무 가정 없이, 모든 지수 집합에 대하여 증명한다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "4절 Bézout's Theorem, Theorem 4.2와 그 증명 (pp.14–15), Figure 14와 그 설명 (pp.16–17)"
    checked: original
    note: "출처의 증명은 한 곡선을 움직여 가며 중복도의 합이 바뀌지 않음을 균형 조건으로 보이는 다른 방법이다. (1)에 해당하는 열대 Bernstein 정리는 p.15에 증명 없이 적혀 있다. pp.16–17은 곡선이 자기 자신과 만나는 안정 교차가 마디 전체라고 적으며, (4)에 해당한다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.4절 Exercises 2 의 (4) (p.13)"
    checked: original
    note: "출처는 두 곡선이 마디가 아닌 점에서만 만날 때의 (1)을 tropical Bernstein Theorem 이라 부르고 연습문제로 둔다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3절, Fact 4 (p.7)"
    checked: original
    note: "출처는 일반적인 두 직선은 한 점, 직선과 이차곡선은 두 점, 두 이차곡선은 네 점에서 만난다고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$F$, $G$는 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이고 지수 집합은 $A$, $B$이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{vol}$은 [[jordan-measurable-set|넓이]]이고, 마디는 [[tropical-plane-curve|평면 열대 곡선의 마디와 변]]의 것이다. $m_x(F, G)$와 횡단 교점은 [[tropical-intersection-multiplicity|열대 교점의 중복도]], $M$은 [[mixed-area|혼합 넓이]], 차수는 [[tropical-curves-of-degree-d|차수가 d 인 열대 곡선]], $V(F)$는 [[tropical-hypersurface|열대 초곡면]]의 것이다. $m_x(F, G) > 0$인 $x \in \mathbb{R}^2$는 유한 개이므로, 아래의 합 $\sum_x m_x(F, G)$는 그런 $x$ 전체에 걸친 유한 합이고 그런 $x$가 없으면 $0$이다. 다음이 성립한다.

1. (일반적인 꼴)
   $$
   \begin{aligned}
   &\sum_{x} m_x(F, G) \\
   &\quad = M(\operatorname{conv} A, \operatorname{conv} B)
   \end{aligned}
   $$
   이다.
2. (차수가 $d$, $e$일 때) $F$의 차수가 $d$이고 $G$의 차수가 $e$이면
   $$
   \sum_{x} m_x(F, G) = de
   $$
   이다. 특히 $V(F) \cap V(G) \ne \emptyset$이다.
3. (횡단으로만 만날 때) $F$의 차수가 $d$, $G$의 차수가 $e$이고 $V(F) \cap V(G)$의 모든 점이 횡단 교점이면, $V(F) \cap V(G)$는 원소가 $1$개 이상 $de$개 이하인 유한집합이고, 그 점들의 중복도의 합은 $de$이다.
4. (자기 자신과 만날 때) $m_x(F, F) = 2\operatorname{vol}(\operatorname{conv} A_F(x))$이다. $F$의 차수가 $d$이면 $m_x(F, F) > 0$인 점은 정확히 $F$의 마디이고, 마디 $x$ 전체에 걸친 $m_x(F, F)$의 합은 $d^2$이다.
:::

:::english
Let $F$, $G$ be tropical polynomials in two variables with exponent sets $A$, $B$. Let $m_x(F, G)$ be the intersection multiplicity and $M$ the mixed area. Only finitely many $x \in \mathbb{R}^2$ have $m_x(F, G) > 0$, so $\sum_x m_x(F, G)$ below is a finite sum over these $x$; it is $0$ if there are none.

1. (General form) $\sum_{x} m_x(F, G) = M(\operatorname{conv} A, \operatorname{conv} B)$.
2. (Degrees $d$ and $e$) If $F$ has degree $d$ and $G$ has degree $e$, then $\sum_{x} m_x(F, G) = de$. In particular $V(F) \cap V(G) \ne \emptyset$.
3. (Only transversal intersections) If $F$ has degree $d$, $G$ has degree $e$ and every point of $V(F) \cap V(G)$ is a transversal intersection, then $V(F) \cap V(G)$ is a finite set with at least $1$ and at most $de$ elements, and the multiplicities of its points add up to $de$.
4. (Self-intersection) $m_x(F, F) = 2\operatorname{vol}(\operatorname{conv} A_F(x))$. If $F$ has degree $d$, the points with $m_x(F, F) > 0$ are exactly the vertices of $F$, and the sum of $m_x(F, F)$ over all vertices $x$ is $d^2$.
:::

## 직관

차수가 $2$인 곡선과 차수가 $3$인 곡선은 여섯 점에서 만난다는 것이 보통의 베주 정리입니다. 다만 복소수까지 보고, 무한히 먼 점도 넣고, 접하는 점은 여러 번 세어야 합니다. 열대 곡선에서는 실평면의 유한한 점만 세어도 수가 맞습니다.

증명은 퍼즐 맞추기입니다. $F \odot G$의 쌍대 분할은 한 변이 $d + e$인 큰 직각삼각형을 조각으로 나눕니다. 조각은 세 종류로 볼 수 있습니다. $F$의 마디가 만든 조각, $G$의 마디가 만든 조각, 두 곡선이 만나는 점이 만든 조각입니다. 첫째 종류를 모두 모으면 한 변이 $d$인 삼각형의 넓이가 되고, 둘째는 $e$인 삼각형의 넓이가 됩니다. 남은 넓이
$$
\frac{(d + e)^2}{2} - \frac{d^2}{2} - \frac{e^2}{2} = de
$$
가 교점의 몫입니다. 교점이 마디 위에 있어 한 조각에 여러 종류가 섞여도 셈은 같습니다. 그 조각의 넓이를 몫에 따라 나누면 되기 때문입니다.

:::figure{name="tropical-bezout-theorem" alt="파란 실선으로 그린 차수 2인 열대 곡선과 주황 점선으로 그린 열대 직선이 두 점에서 만난다. 두 점에는 중복도 1이 적혀 있다."}
차수가 $2$인 곡선 $V(G)$는 그대로 두고 $V(F)$를 옮깁니다. 동그라미는 중복도가 양수인 점이고 그 안의 수가 $m_x(F, G)$입니다. 점의 개수는 바뀌고 두 곡선이 반직선을 함께 지나기도 하지만, 중복도의 합은 언제나 $de$입니다. $d = 2$이면 $F$는 $G$를 옮긴 것이어서, 옮긴 거리가 둘 다 $0$일 때 (4)를 볼 수 있습니다.
:::

## 증명

:::idea
$F \odot G$의 쌍대 분할에서 2차원 조각들의 넓이의 합은 $\operatorname{conv}(A + B)$의 넓이이다. 조각마다 넓이를 $F$의 몫, $G$의 몫, 중복도로 나누고 따로 더한다.
:::

:::hint
$x$가 $F \odot G$의 마디가 아니면 $F$의 마디도 $G$의 마디도 아니다. 따라서 $F$의 몫을 $F \odot G$의 마디에 걸쳐 더하면 $F$의 쌍대 분할의 조각이 빠짐없이 나온다.
:::

:::proof
$P = \operatorname{conv} A$, $P' = \operatorname{conv} B$라 하고 $H = F \odot G$라 하자. $H$의 지수 집합은 [[sumset|덧셈집합]] $A + B$이고 $\operatorname{conv}(A + B) = P + P'$이다. 이것은 교점의 중복도의 (1)의 증명에서 보인, 유한집합의 덧셈집합의 볼록 껍질에 관한 식이다.

**(1)** *$\dim(P + P') < 2$일 때.* $m_x(F, G) > 0$인 $x$가 없으므로(교점의 중복도의 (2)) 왼쪽은 $0$이다. $P$와 $P'$은 각각 $P + P'$의 부분집합을 평행이동한 것이므로 세 집합의 차원은 모두 $2$보다 작고 넓이가 $0$이다([[counting-and-volume|격자점의 개수와 부피]]의 (2)의 (i)). 따라서 오른쪽도 $0$이다.

*$\dim(P + P') = 2$일 때.* [[tropical-plane-curve|평면 열대 곡선의 마디와 변]]의 (1)에 의해, $H$의 마디 $x$에 $\operatorname{conv} A_H(x)$를 대응시키면 $H$의 쌍대 분할의 2차원 원소가 한 번씩 나온다. [[dual-subdivision|쌍대 분할]]의 (5)와 교점의 중복도의 (1)에 의해, $H$의 마디 $x$ 전체에 걸쳐
$$
\begin{aligned}
&\operatorname{vol}(P + P') \\
&\quad = \sum_{x} \operatorname{vol}(\operatorname{conv} A_H(x)) \\
&\quad = \sum_{x} \operatorname{vol}(\operatorname{conv} A_F(x)) \\
&\qquad + \sum_{x} \operatorname{vol}(\operatorname{conv} A_G(x)) \\
&\qquad + \sum_{x} m_x(F, G)
\end{aligned}
$$
이다. $m_x(F, G) > 0$인 $x$는 모두 $H$의 마디이므로 마지막 합은 구하려는 합이다.

첫째 합이 $\operatorname{vol}(P)$임을 보이자. $\dim P < 2$이면 모든 $\operatorname{conv} A_F(x)$가 $P$에 포함되므로 양쪽이 $0$이다. $\dim P = 2$이면, $x$가 $F$의 마디일 때 $\operatorname{conv} A_H(x) = \operatorname{conv} A_F(x) + \operatorname{conv} A_G(x)$는 $\operatorname{conv} A_F(x)$의 평행이동을 품으므로 차원이 $2$이고 $x$는 $H$의 마디이다. $H$의 마디 가운데 $F$의 마디가 아닌 $x$에서는 $\operatorname{conv} A_F(x)$의 넓이가 $0$이다. 따라서 첫째 합은 $F$의 마디 전체에 걸친 합이고, 위의 두 항목을 $F$에 쓰면 $\operatorname{vol}(P)$이다. 둘째 합도 같은 방법으로 $\operatorname{vol}(P')$이다. 그러므로
$$
\begin{aligned}
&\sum_{x} m_x(F, G) \\
&\quad = \operatorname{vol}(P + P') \\
&\qquad - \operatorname{vol}(P) - \operatorname{vol}(P')
\end{aligned}
$$
이고, 이것이 $M(P, P')$이다.

**(2)** $P = d\Delta$, $P' = e\Delta$이므로 [[mixed-area|혼합 넓이]]의 (4)에 의해 $M(P, P') = de$이다. $de > 0$이므로 $m_x(F, G) > 0$인 $x$가 있고, 그런 $x$는 $V(F) \cap V(G)$의 점이다.

**(3)** 횡단 교점의 중복도는 자연수이다(교점의 중복도의 (3)의 (ii)). 따라서 $V(F) \cap V(G)$는 $m_x(F, G) > 0$인 $x$ 전체의 집합과 같고 유한집합이며, (2)에 의해 중복도의 합은 $de$이다. 더하는 수가 모두 $1$ 이상이므로 점은 $de$개 이하이고, (2)에 의해 $1$개 이상이다.

**(4)** 첫 식은 혼합 넓이의 (5)이다. $\operatorname{vol}(\operatorname{conv} A_F(x)) > 0$인 것은 정확히 $\dim \operatorname{conv} A_F(x) = 2$일 때이다. 합은 (2)에서 $G = F$일 때이다.
:::

## 예시와 반례

:::example[직선과 일반적인 지수 집합]
$x = (s, t)$로 쓰고 $F = \min\{s, t, 0\}$, $G = \min\{2s, t + 1\}$이라 합시다. $\operatorname{conv} A = \Delta$이고 $\operatorname{conv} B = \operatorname{conv}\{(2, 0), (0, 1)\}$입니다. 두 볼록집합의 덧셈집합은 넓이가 $\frac{5}{2}$인 오각형이므로 혼합 넓이는 $\frac{5}{2} - \frac{1}{2} = 2$입니다. 두 곡선은 $(\frac{1}{2}, 0)$에서만 만나고 그 중복도가 $2$입니다. $G$를 $\min\{2s, t - 1\}$로 바꾸면 $(0, 1)$과 $(-1, -1)$에서 만나고 중복도는 모두 $1$입니다. 합은 역시 $2$입니다.
:::

:::counterexample[교점의 개수는 de 보다 클 수 있는 예]
$F = \min\{s, t, 0\}$과 $G = \min\{s - 2, t, 0\}$은 차수가 $1$이지만 반직선 $\{(s, 0) : s \ge 2\}$를 함께 지나므로 $V(F) \cap V(G)$는 무한집합입니다. 그래도 중복도가 양수인 점은 $(2, 0)$ 하나이고 중복도는 $1$입니다. (3)에서 횡단이라는 가정을 빼면 결론은 거짓이 됩니다.
:::

:::counterexample[지수 집합이 삼각형을 채우지 못하면 만나지 않을 수 있는 예]
$F = \min\{s, 0\}$, $G = \min\{s - 1, 0\}$이면 $V(F)$는 직선 $s = 0$, $V(G)$는 직선 $s = 1$이고 서로 만나지 않습니다. 두 볼록 껍질은 평행한 선분이므로 혼합 넓이가 $0$입니다. 이 $F$와 $G$에는 차수가 정해지지 않습니다.
:::

## 확인 질문

:::check[차수가 3 인 매끄러운 열대 곡선과 자기 자신의 중복도는 어떻게 나타날까요?]
매끄러우면 마디마다 $\operatorname{conv} A_F(x)$의 넓이가 $\frac{1}{2}$이므로 중복도는 $1$입니다. 합이 $9$이므로 마디는 $9$개입니다.
:::

:::check[차수가 d 와 e 일 때 중복도가 양수인 점이 하나뿐일 수 있을까요?]
있습니다. $F = \min\{ds, dt, 0\}$, $G = \min\{es, et, 0\}$이면 두 곡선은 집합으로서 원점에서 나가는 같은 세 반직선입니다. 중복도가 양수인 점은 원점뿐이고 그 중복도는 $de$입니다.
:::
