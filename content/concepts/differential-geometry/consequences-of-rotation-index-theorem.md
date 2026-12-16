---
title: 회전 지수 정리의 따름
title_en: Consequences of the Rotation Index Theorem
aliases: [단순 주기 곡선의 전부호곡률, 단순 곡선의 판정, total signed curvature of a simple periodic curve, consequences of the Umlaufsatz]
kind: corollary
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "회전 지수 정리에서 곧바로 나오는 것들을 모은다. 2번 연속미분가능한 단순 주기 정칙 곡선의 전부호곡률은 2π 이거나 −2π 이고, 부호 곡률이 0 이상이면 회전 지수는 1 이다. 회전 지수가 ±1 이 아닌 주기 곡선은 그 주기에 대해 단순하지 않으므로, 8자 곡선이나 원을 여러 번 도는 곡선이 자기 자신과 만난다는 것을 회전 지수만으로 알 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, cosine-and-sine, periodicity-of-trigonometric-functions, oriented-integral, circle-curve, regular-curve, periodic-curve, signed-curvature, rotation-index, examples-of-rotation-index, rotation-index-theorem]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Proposition 6.5, p.58, plane-curves.tex:229–237; Exercise 6.6, p.59, plane-curves.tex:320–335; 풀이 p.191, sol-new.tex:859–877; 3 Curvature, F Convex curves, Corollary 3.18, p.34, curve-curvature-new.tex:296–307; 7 Supporting curves, D Convex curves, Proposition 7.9, p.67, supporting-curves.tex:163–166"
    checked: original
    note: "(3)은 출처 Proposition 6.5 의 앞부분(단순 닫힌 매끄러운 평면 곡선의 전부호곡률은 ±2π)을 회전 지수의 (4)로 옮긴 것이다. 출처 Exercise 6.6 은 (a) 전부호곡률이 0, (b) 전부호곡률과 전곡률이 모두 10π, (c) 전부호곡률이 2π 이고 전곡률이 4π 인 매끄러운 닫힌 평면 곡선을 그리게 하고, 풀이(p.191)는 그림으로 답한다: (a)는 8자 모양, (b)는 고리가 다섯 개인 곡선, (c)는 안쪽으로 움푹 들어간 단순 닫힌 곡선이고 풀이는 그 위의 두 점에서 접선이 평행하다고 적는다. (a), (b)의 곡선이 자기 자신과 만난다는 것은 (1)이 말하는 것과 맞고, (c)는 전부호곡률이 2π 인 단순 닫힌 곡선이라도 부호 곡률의 부호가 바뀌면 전곡률이 2π 보다 클 수 있다는 그림이다. 예시 '8자 곡선이 자기 자신과 만난다는 것을 회전 지수로 읽는다'는 (a)와 같은 곡선을, 예시 '원을 세 번 도는 곡선'과 반례 '부호 곡률이 늘 양수인 리마송'은 (b)처럼 부호 곡률이 0 이상이고 회전 지수가 1 보다 큰 곡선을 다룬다. 출처 Proposition 7.9 는 단순 닫힌 매끄러운 곡선이 둘러싼 도형 F 가 볼록인 것이 정확히 부호 곡률이 부호를 바꾸지 않을 때라고 진술하고, Corollary 3.18 (a)는 닫힌 볼록 곡선의 전곡률이 2π 라고 한다. 두 결과를 이으면 (4)의 적분값과 같은 결론이 나오지만 출처의 길은 둘러싼 도형의 볼록성을 거치고, 이 항목은 회전 지수 정리와 회전 지수의 (7)로 보인다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 회전 지수 정리 증명을 통독하고 역사 문장의 출처 주장을 바로잡았다"
updated: 2026-12-16
---

:::statement
$L$-주기 곡선과 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이고, 정칙 곡선과 속력 $\lVert \gamma' \rVert$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 회전 지수는 [[rotation-index|회전 지수]]의 것이다. 원 곡선의 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이고, 방향 있는 적분 $\int_a^{a + L}$은 [[oriented-integral]]의 것이다.

아래에서 $L$은 양의 실수이고, $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 $L$-주기 정칙 곡선이며, $m$은 주기 $L$에 대한 $\gamma$의 회전 지수이다.

1. (단순성의 판정) $\gamma$가 단순 $L$-주기 곡선이면 $m = 1$이거나 $m = -1$이다. 따라서 $m \ne 1$이고 $m \ne -1$이면 $\gamma$는 단순 $L$-주기 곡선이 아니다.
2. (주기를 나눈 단순성) $j$가 자연수이고 $\gamma$가 단순 $(L/j)$-주기 곡선이면 $m = j$이거나 $m = -j$이다. 따라서 $m \ne j$이고 $m \ne -j$이면 $\gamma$는 단순 $(L/j)$-주기 곡선이 아니다.
3. (전부호곡률) $\gamma$가 $2$번 연속미분가능한 단순 $L$-주기 곡선이면 모든 실수 $a$에서
   $$
   \int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma = 2\pi m
   $$
   이고, 이 값은 $2\pi$이거나 $-2\pi$이다.
4. (부호 곡률의 부호) $\gamma$가 $2$번 연속미분가능한 단순 $L$-주기 곡선이라 하자.
   - (i) 모든 실수 $t$에서 $0 \le k_\gamma(t)$이면 $m = 1$이고, 모든 실수 $a$에서 (3)의 적분은 $2\pi$이다. 특히 모든 $t$에서 $0 < k_\gamma(t)$이면 그렇다.
   - (ii) 모든 실수 $t$에서 $k_\gamma(t) \le 0$이면 $m = -1$이고, 모든 실수 $a$에서 (3)의 적분은 $-2\pi$이다.
5. (원을 여러 번 도는 곡선) $p \in \mathbb{R}^2$, $r > 0$이고 $n$이 $0$이 아닌 정수라 하자. $t$에서의 값이 $\tilde{c}_{p,r}(nt)$인 곡선 $\eta : \mathbb{R} \to \mathbb{R}^2$에 대하여
   - (i) $\eta$는 단순 $(2\pi/|n|)$-주기 곡선이다.
   - (ii) $|n| \ge 2$이면 $\eta$는 단순 $2\pi$-주기 곡선이 아니다.
:::

:::english
$L$-periodic and simple $L$-periodic curves are as in "Periodic Curves"; regular curves and the speed $\lVert \gamma' \rVert$ as in "Regular Curves and the Unit Tangent Vector", the signed curvature $k_\gamma$ as in "Signed Curvature", and the rotation index as in "Rotation Index". The extension $\tilde{c}_{p,r}$ of the circle curve is that of "Circle Curves", and the oriented integral $\int_a^{a+L}$ is that of "Oriented Integral".

Below, $L$ is a positive real number, $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a continuously differentiable $L$-periodic regular curve, and $m$ is the rotation index of $\gamma$ for the period $L$.

1. (Test for simplicity) If $\gamma$ is a simple $L$-periodic curve then $m = 1$ or $m = -1$. Hence if $m \ne 1$ and $m \ne -1$, then $\gamma$ is not a simple $L$-periodic curve.
2. (Simplicity for a divided period) If $j$ is a natural number and $\gamma$ is a simple $(L/j)$-periodic curve, then $m = j$ or $m = -j$. Hence if $m \ne j$ and $m \ne -j$, then $\gamma$ is not a simple $(L/j)$-periodic curve.
3. (Total signed curvature) If $\gamma$ is a twice continuously differentiable simple $L$-periodic curve, then $\int_a^{a+L} \lVert \gamma' \rVert\, k_\gamma = 2\pi m$ for every real $a$, and this value is $2\pi$ or $-2\pi$.
4. (Sign of the signed curvature) Let $\gamma$ be a twice continuously differentiable simple $L$-periodic curve.
   - (i) If $0 \le k_\gamma(t)$ for all real $t$, then $m = 1$ and the integral in (3) is $2\pi$ for every real $a$. In particular this holds if $0 < k_\gamma(t)$ for all $t$.
   - (ii) If $k_\gamma(t) \le 0$ for all real $t$, then $m = -1$ and the integral in (3) is $-2\pi$ for every real $a$.
5. (Circles traversed several times) Let $p \in \mathbb{R}^2$, $r > 0$, and let $n$ be a nonzero integer. For the curve $\eta : \mathbb{R} \to \mathbb{R}^2$ with value $\tilde{c}_{p,r}(nt)$ at $t$:
   - (i) $\eta$ is a simple $(2\pi/|n|)$-periodic curve;
   - (ii) if $|n| \ge 2$, then $\eta$ is not a simple $2\pi$-periodic curve.
:::

## 직관

회전 지수 정리는 "단순하면 접선은 정확히 한 바퀴 돈다"이다. 거꾸로 읽으면 "접선이 한 바퀴가 아닌 만큼 돌면 곡선은 자기 자신과 만난다"이다((1)). 회전 지수를 각 함수나 [[examples-of-rotation-index|회전 지수의 예]]의 판정으로 계산할 수 있으면, 곡선이 자기 자신과 만나는 두 시각을 찾지 않고도 단순이 아님을 안다.

곡선이 더 짧은 주기로 단순하면 긴 주기 동안에는 같은 고리를 여러 번 돈다. 짧은 주기 $L/j$ 동안 접선이 한 바퀴 돌면 주기 $L$ 동안에는 $j$바퀴 돈다((2)). 원을 $n$번 도는 곡선이 그 예이다((5)).

전부호곡률 $\int \lVert \gamma' \rVert k_\gamma$는 한 주기 동안 각 함수가 늘어난 양이므로 회전 지수의 $2\pi$배이다((3)). 부호 곡률이 음수가 되지 않으면 접선은 시계 방향으로 돌아가지 않으므로 회전 지수가 음수일 수 없고, 단순하면 $\pm 1$뿐이므로 $1$이다((4)).

## 증명

:::idea
(1), (3), (4)는 회전 지수 정리를 [[rotation-index|회전 지수]]의 (4), (7)과 잇는 것이다. (2)는 짧은 주기에 회전 지수 정리를 쓰고 주기의 배수에 대한 회전 지수의 (5)로 늘린다. (5)는 코사인과 사인의 값이 같을 조건으로 단순성을 직접 보이고 (2)를 쓴다.
:::

:::proof
"회전 (n)"은 [[rotation-index|회전 지수]]의 번호, "주기 (n)"은 [[periodic-curve|주기 곡선]]의 번호이다.

**(1).** 앞 문장은 [[rotation-index-theorem|회전 지수 정리]]의 (1)이다. 뒤 문장은 그 대우이다.

**(2).** $\gamma$가 단순 $(L/j)$-주기 곡선이면 $\gamma$는 연속미분가능한 $(L/j)$-주기 정칙 곡선이므로 회전 지수 정리의 (1)에 의해 주기 $L/j$에 대한 회전 지수 $m'$은 $1$이거나 $-1$이다. 회전 (5)를 주기 $L/j$와 자연수 $j$에 쓰면 주기 $j \cdot (L/j) = L$에 대한 $\gamma$의 회전 지수는 $jm'$이다. 회전 지수의 정의에서 주기 $L$에 대한 회전 지수는 각 함수 $\theta$와 $L$만으로 정해지므로 $m = jm'$, 곧 $m = j$이거나 $m = -j$이다. 뒤 문장은 대우이다.

**(3).** 회전 (4)에 의해 적분은 $2\pi m$이고, (1)에 의해 $m$은 $1$이거나 $-1$이다.

**(4).** (i) 회전 (7)에 의해 $0 \le m$이고, (1)에 의해 $m \in \{1, -1\}$이므로 $m = 1$이다. 적분은 (3)에 의해 $2\pi$이다. 모든 $t$에서 $0 < k_\gamma(t)$이면 $0 \le k_\gamma(t)$이다. (ii) 회전 (7)에 의해 $m \le 0$이므로 같은 이유로 $m = -1$이고 적분은 $-2\pi$이다.

**(5).** $N = |n|$으로 두면 $N$은 자연수이다. [[circle-curve|원 곡선]]의 정의에 의해 실수 $s$, $t$에서 $\eta(s) = \eta(t)$인 것은 정확히 $(r\cos ns, r\sin ns) = (r\cos nt, r\sin nt)$일 때이고, $r > 0$이므로 정확히 $\cos ns = \cos nt$이고 $\sin ns = \sin nt$일 때이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 이것은 정확히 $n(s - t) \in 2\pi\mathbb{Z}$일 때이고, $n = \pm N$이므로 정확히 $s - t$가 $2\pi/N$의 정수배일 때이다.

(i) 특히 $s = t + 2\pi/N$이면 $\eta(s) = \eta(t)$이므로 $\eta$는 $(2\pi/N)$-주기 곡선이다. 방금 본 동치는 주기 (6)의 (i)의 조건이므로 $\eta$는 단순 $(2\pi/N)$-주기 곡선이다.

(ii) [[examples-of-rotation-index|회전 지수의 예]]의 (3)에 의해 $\eta$는 연속미분가능한 $2\pi$-주기 정칙 곡선이다. $N \ge 2$이면 주기 (6)의 (iii)을 단순 $(2\pi/N)$-주기 곡선 $\eta$와 자연수 $N$에 쓰면 $\eta$는 단순 $N \cdot (2\pi/N) = 2\pi$-주기 곡선이 아니다. (1)로도 보인다. 회전 지수의 예의 (3)에 의해 주기 $2\pi$에 대한 $\eta$의 회전 지수는 $n$이고, $|n| \ge 2$이므로 $n \ne \pm 1$이다.
:::

## 예시와 반례

:::example[8자 곡선이 자기 자신과 만난다는 것을 회전 지수로 읽는다]
$\gamma(t) = (\sin 2t, \sin t)$는 [[examples-of-rotation-index|회전 지수의 예]]의 (5)에 의해 연속미분가능한 $2\pi$-주기 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수는 $0$이다. $0 \ne \pm 1$이므로 (1)에 의해 $\gamma$는 단순 $2\pi$-주기 곡선이 아니다. 실제로 같은 항목이 적는 대로 $\gamma(0) = \gamma(\pi)$이다. 또 모든 자연수 $j$에서 $0 \ne \pm j$이므로 (2)에 의해 $\gamma$는 어떤 자연수 $j$에 대해서도 단순 $(2\pi/j)$-주기 곡선이 아니다.
:::

:::example[원을 세 번 도는 곡선]
$\eta(t) = \tilde{c}_{p,1}(3t)$는 (5)에 의해 단순 $(2\pi/3)$-주기 곡선이고 단순 $2\pi$-주기 곡선은 아니다. 주기 $2\pi$에 대한 회전 지수는 회전 지수의 예의 (3)에 의해 $3$이고, (2)를 $j = 3$에 쓴 결론 $m = \pm 3$과 맞는다. 주기 $2\pi/3$에 대한 회전 지수는 회전 지수 정리에 의해 $\pm 1$이어야 하고, [[rotation-index|회전 지수]]의 (5)에 의해 그 세 배가 $3$이므로 $1$이다.
:::

:::counterexample[부호 곡률이 늘 양수인 리마송]
$\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$는 [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 연속미분가능한 $2\pi$-주기 정칙 곡선이고 부호 곡률은 늘 양수이며 주기 $2\pi$에 대한 회전 지수는 $2$이다. (1)에 의해 단순 $2\pi$-주기 곡선이 아니고, 실제로 같은 항목이 적는 대로 $\gamma(2\pi/3) = \gamma(4\pi/3)$이다. 곧 (4)의 (i)에서 "단순"을 뺄 수 없다. 부호 곡률이 양수라는 것만으로는 회전 지수가 $1$이 되지 않는다.
:::

## 역사와 맥락

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 단순 닫힌 평면 곡선의 전부호곡률이 $\pm 2\pi$라는 명제를 진술한 뒤, 전부호곡률이 $0$인 곡선과 $10\pi$인 곡선, 전부호곡률이 $2\pi$이고 전곡률이 $4\pi$인 곡선을 그려 보라는 연습문제를 둔다. 그 풀이 그림의 처음 둘은 자기 자신과 만나는 곡선이다. 같은 책은 볼록 곡선과 부호 곡률의 부호의 관계, 닫힌 볼록 곡선의 전곡률이 $2\pi$라는 것도 다룬다.

## 확인 질문

:::check[2번 연속미분가능한 단순 $L$-주기 정칙 곡선의 부호 곡률이 늘 음수이면 $\int_0^L \lVert \gamma' \rVert k_\gamma$는?]
모든 $t$에서 $k_\gamma(t) \le 0$이므로 (4)의 (ii)에 의해 $-2\pi$이다.
:::

:::check[연속미분가능한 단순 $L$-주기 정칙 곡선의 주기 $2L$에 대한 회전 지수는?]
$\gamma$는 단순 $(2L/2)$-주기 곡선이므로 (2)를 주기 $2L$과 $j = 2$에 쓰면 $2$이거나 $-2$이다. 주기 $L$에 대한 회전 지수가 $1$이면 $2$, $-1$이면 $-2$이다([[rotation-index|회전 지수]]의 (5)). [[periodic-curve|주기 곡선]]의 (6)의 (iii)에 의해 $\gamma$는 단순 $2L$-주기 곡선이 아니다.
:::
