---
title: 평면의 등거리사상의 분류
title_en: Classification of the Isometries of the Plane
aliases: [미끄럼 반사, 등거리사상의 다섯 종류, 반사 세 개 이하의 합성, glide reflection, classification of plane isometries, three reflections theorem]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "평면의 등거리사상은 항등함수, 평행이동, 회전, 반사, 미끄럼 반사 가운데 정확히 하나이다. 미끄럼 반사는 직선에 대한 반사 뒤에 그 직선의 방향으로 미는 사상이다. 다섯 종류는 고정점의 모양과 도는 방향으로 구별되고, 모든 등거리사상은 반사 세 개 이하의 합성이다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, complex-field, complex-conjugate, periodicity-of-trigonometric-functions, unit-circle-parametrization, addition-law-of-complex-exponential, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, isometries-of-the-plane, reflection-in-a-line, rotations-and-translations-of-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, E Direct and indirect motions, 5.11 Exercise, p.41"
    checked: original
    note: "모든 motion 이 세 개 이하의 반사의 합성임을 보이라는 연습문제이고 (3)의 앞부분에 해당한다. 같은 절은 반사가 indirect 이고 motion 둘을 합성할 때 종류가 어떻게 되는지를 적는데, 반사의 개수의 홀짝을 말하는 (3)의 끝 문장이 여기서 나온다."
  - ref: planetmath-geometry
    loc: "geometry as the study of invariants under certain transformations, 51-01-GeometryAsTheStudyOfInvariantsUnderCertainTransformations.tex:118–119; Euclidean transformation, 51A10-EuclideanTransformation.tex:114"
    checked: original
    note: "앞의 항목은 ℝ² 의 거리를 지키는 전단사 전체가 'translations, reflections, glides, and rotations' 로 이루어진다고 증명 없이 적고, 뒤의 항목은 glide reflection 을 반사 뒤에 평행이동을 하는 것으로 설명한다. 이 항목의 정의는 평행이동의 벡터가 직선의 방향일 것을 요구한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향과 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 등거리사상과 도는 방향은 [[isometries-of-the-plane|평면의 등거리사상]], 반사 $\operatorname{Ref}_\ell$은 [[reflection-in-a-line|직선에 대한 반사]], 평행이동 $\operatorname{trs}_v$와 회전 $\operatorname{turn}_{P,\theta}$는 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 것이다. $\mathbb{T}$는 절댓값이 $1$인 복소수 전체의 집합이다([[unit-circle-parametrization|원 𝕋 의 매개화]]).

**미끄럼 반사.** $\ell$이 직선이고 $t$가 $\ell$의 방향일 때 $\operatorname{trs}_t \circ \operatorname{Ref}_\ell$을 **미끄럼 반사**(glide reflection)라 하고 $\ell$을 그 **축**(axis)이라 한다. 직선의 방향은 $0$이 아니므로 $t \ne 0$이다. 쌍곡기하 입문 강의의 미끄럼 반사와는 다른 평면의 사상이다.

다음이 성립한다. $f$는 평면의 등거리사상이다.

1. (**도는 방향을 뒤집는 등거리사상**) $u \in \mathbb{T}$, $v \in \mathbb{C}$이고 모든 점 $Z$에서 $f(Z) = u\overline{Z} + v$라 하자.
   $$
   t = \tfrac{1}{2}(v + u\overline{v}), \qquad c = \tfrac{1}{2}v
   $$
   로 두면, $c$를 지나고 방향수가 $u$인 직선 $\ell$이 정확히 하나 있고
   $$
   f = \operatorname{trs}_t \circ \operatorname{Ref}_\ell = \operatorname{Ref}_\ell \circ \operatorname{trs}_t
   $$
   이다. $t = 0$이면 $f = \operatorname{Ref}_\ell$이고, $t \ne 0$이면 $t$는 $\ell$의 방향이고 $f$는 축이 $\ell$인 미끄럼 반사이다. $\ell'$이 직선이고 $t'$이 $0$이거나 $\ell'$의 방향이며 $f = \operatorname{trs}_{t'} \circ \operatorname{Ref}_{\ell'}$이면 $\ell' = \ell$이고 $t' = t$이다. 또 $f \circ f = \operatorname{trs}_{2t}$이다.
2. (**분류**) $f$는 다음 다섯 가운데 정확히 하나이다. 고정점 전체의 집합은 저마다 오른쪽에 적은 것이다.
   - (i) 항등함수. 평면 전체.
   - (ii) $v \ne 0$인 평행이동 $\operatorname{trs}_v$. 공집합.
   - (iii) $\theta \notin 2\pi\mathbb{Z}$인 회전 $\operatorname{turn}_{P,\theta}$. 한 점 $P$.
   - (iv) 반사 $\operatorname{Ref}_\ell$. 직선 $\ell$.
   - (v) 미끄럼 반사. 공집합.

   (i), (ii), (iii)은 도는 방향을 지키고 (iv), (v)는 뒤집는다.
3. (**반사의 개수**) $f$는 반사 세 개 이하의 합성이다. 더 자세히, 항등함수, $0$이 아닌 벡터만큼의 평행이동, 회전은 반사 두 개의 합성이고 반사 하나와는 같지 않다. 미끄럼 반사는 반사 세 개의 합성이고 두 개나 하나의 합성으로는 쓸 수 없다. 몇 개의 반사를 합성한 사상은 반사의 개수가 짝수이면 도는 방향을 지키고 홀수이면 뒤집는다.
4. (축 찾기) $f$가 도는 방향을 뒤집으면, 모든 점 $Z$에 대하여 $Z$와 $f(Z)$의 중점은 (1)의 직선 $\ell$ 위에 있다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", directions of a line and the direction number $\operatorname{dn}$ as in "Three Equations of a Line", isometries, "direct" and "indirect" as in "Isometries of the Plane", reflections $\operatorname{Ref}_\ell$ as in "Reflection in a Line", and translations $\operatorname{trs}_v$ and rotations $\operatorname{turn}_{P,\theta}$ as in "Rotations and Translations of the Plane". $\mathbb{T}$ is the set of complex numbers of modulus $1$.

**Glide reflections.** If $\ell$ is a line and $t$ is a direction of $\ell$, then $\operatorname{trs}_t \circ \operatorname{Ref}_\ell$ is called a **glide reflection** with **axis** $\ell$. A direction of a line is not $0$, so $t \ne 0$. This is a map of the plane, different from the glide reflections of the course on hyperbolic geometry.

The following hold. $f$ is an isometry of the plane.

1. (**Indirect isometries**) Let $u \in \mathbb{T}$, $v \in \mathbb{C}$ and $f(Z) = u\overline{Z} + v$ for every point $Z$. Put
   $$
   t = \tfrac{1}{2}(v + u\overline{v}), \qquad c = \tfrac{1}{2}v.
   $$
   There is exactly one line $\ell$ through $c$ with direction number $u$, and
   $$
   f = \operatorname{trs}_t \circ \operatorname{Ref}_\ell = \operatorname{Ref}_\ell \circ \operatorname{trs}_t.
   $$
   If $t = 0$, then $f = \operatorname{Ref}_\ell$; if $t \ne 0$, then $t$ is a direction of $\ell$ and $f$ is a glide reflection with axis $\ell$. If $\ell'$ is a line, $t'$ is $0$ or a direction of $\ell'$, and $f = \operatorname{trs}_{t'} \circ \operatorname{Ref}_{\ell'}$, then $\ell' = \ell$ and $t' = t$. Moreover $f \circ f = \operatorname{trs}_{2t}$.
2. (**Classification**) $f$ is exactly one of the following five. The set of all fixed points is stated in each case.
   - (i) The identity function. The whole plane.
   - (ii) A translation $\operatorname{trs}_v$ with $v \ne 0$. The empty set.
   - (iii) A rotation $\operatorname{turn}_{P,\theta}$ with $\theta \notin 2\pi\mathbb{Z}$. The single point $P$.
   - (iv) A reflection $\operatorname{Ref}_\ell$. The line $\ell$.
   - (v) A glide reflection. The empty set.

   Those in (i), (ii), (iii) are direct and those in (iv), (v) are indirect.
3. (**Number of reflections**) $f$ is a composite of at most three reflections. More precisely, the identity function, translations by nonzero vectors and rotations are composites of two reflections and are not equal to a single reflection. A glide reflection is a composite of three reflections and cannot be written as a composite of two or as a single reflection. A composite of finitely many reflections is direct if their number is even and indirect if it is odd.
4. (Finding the axis) If $f$ is indirect, then for every point $Z$ the midpoint of $Z$ and $f(Z)$ is on the line $\ell$ of (1).
:::

## 직관

눈밭을 똑바로 걸으면 왼발과 오른발 자국이 번갈아 찍힙니다. 왼발 자국을 다음 오른발 자국으로 옮기려면, 걷는 길을 따라 접어 뒤집고 한 걸음만큼 앞으로 밀면 됩니다. 이것이 미끄럼 반사입니다. 두 번 하면 왼발 자국이 다음 왼발 자국으로 가므로 두 걸음만큼의 평행이동입니다.

이 항목은 평면의 등거리사상을 모두 늘어놓습니다. 뒤집지 않는 것은 가만히 두기, 밀기, 돌리기뿐이라는 것을 앞 항목에서 보았습니다. 뒤집는 것 가운데 가장 단순한 것은 반사인데, 반사하고 나서 아무 방향으로나 밀면 새로운 것이 많이 나올 것 같습니다. 그런데 거울에 수직으로 미는 만큼은 거울을 옆으로 옮긴 것과 같습니다. 그래서 미는 벡터에서 거울에 수직인 부분은 거울 속으로 사라지고 거울을 따라 미는 부분만 남습니다. 남은 것이 $0$이면 반사이고, 아니면 미끄럼 반사입니다. (1)의 $t$가 그 남은 부분입니다.

(4)는 종이 두 장으로 확인할 수 있습니다. 같은 도형을 하나는 앞면으로, 하나는 뒷면으로 아무렇게나 놓고, 대응하는 점끼리 이은 선분의 중점을 찍어 보면 모두 한 직선 위에 놓입니다. 그 직선이 축입니다.

## 증명

:::idea
$f(Z) = u\overline{Z} + v$에서 $v$를 거울을 따라가는 부분 $t$와 나머지로 나눈다. $u\overline{t} = t$라는 식이 $t$가 $\ell$의 방향임을 말해 준다. 분류는 이것과 회전과 평행이동의 분류를 합친 것이다.
:::

:::hint[(1)]
$u\overline{t}$를 계산해 보라. $t \ne 0$이면 $t/\overline{t}$는 무엇인가?
:::

:::hint[(1)의 유일성]
$f \circ f$를 두 가지로 계산하면 $t'$이 정해진다.
:::

:::hint[(3)]
반사 두 개의 합성은 도는 방향을 지킨다. 미끄럼 반사가 반사 하나일 수 없는 까닭은 고정점에서 찾아라.
:::

:::proof
아래에서 "등거리 (1)" 등은 [[isometries-of-the-plane|평면의 등거리사상]], "반사 (1)" 등은 [[reflection-in-a-line|직선에 대한 반사]], "회전 (1)" 등은 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 번호이다.

**1의 증명.** *직선 $\ell$.* $u = \exp(i\varphi)$인 실수 $\varphi$가 있다([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)). $d = \exp(i\varphi/2)$로 두면 $\overline{d} = \exp(-i\varphi/2)$이므로 $d/\overline{d} = \exp(i\varphi) = u$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2), (5)). $c$를 지나고 $d$를 방향으로 갖는 직선을 $\ell$이라 하면 $\operatorname{dn}(\ell) = u$이다. 방향수가 같은 두 직선은 방향 전체가 같으므로([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)의 (ii), (5)의 (i)) $c$를 지나면서 방향수가 $u$인 직선은 하나뿐이다.

*식.* $c = \tfrac{1}{2}v$이므로
$$
\begin{aligned}
&\operatorname{Ref}_\ell(Z) + t \\
&\quad = c + u\,\overline{(Z - c)} + t \\
&\quad = u\overline{Z} + \tfrac{1}{2}v - \tfrac{1}{2}u\overline{v} \\
&\qquad + \tfrac{1}{2}v + \tfrac{1}{2}u\overline{v} \\
&\quad = u\overline{Z} + v
\end{aligned}
$$
이다. 또 $u\overline{u} = 1$이므로 $u\overline{t} = \tfrac{1}{2}(u\overline{v} + u\overline{u}v) = t$이고, 따라서 $\operatorname{Ref}_\ell(Z + t) = \operatorname{Ref}_\ell(Z) + u\overline{t} = \operatorname{Ref}_\ell(Z) + t$이다. 곧 두 합성은 같다. $t \ne 0$이면 $t/\overline{t} = u = d/\overline{d}$이므로 $\operatorname{crs}(d, t) = 0$이고($t$를 방향으로 갖는 직선에 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (5)의 (i)을 쓴다), $t$는 $d$의 $0$이 아닌 실수배, 곧 $\ell$의 방향이다.

*유일성.* $f = \operatorname{trs}_{t'} \circ \operatorname{Ref}_{\ell'}$이고 $t'$이 $0$이거나 $\ell'$의 방향이라 하자. $u' = \operatorname{dn}(\ell')$이면 $u'\overline{t'} = t'$이므로($t' \ne 0$이면 $u' = t'/\overline{t'}$이다) 위와 같이 $\operatorname{Ref}_{\ell'}$과 $\operatorname{trs}_{t'}$은 차례를 바꾸어 합성해도 같다. 따라서
$$
\begin{aligned}
f \circ f &= \operatorname{trs}_{t'} \circ \operatorname{trs}_{t'} \\
&\qquad \circ \operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_{\ell'} \\
&= \operatorname{trs}_{2t'}
\end{aligned}
$$
이다(반사 (1)). $\ell$과 $t$에서도 $f \circ f = \operatorname{trs}_{2t}$이므로 $t' = t$이다. 그러면 $\operatorname{Ref}_{\ell'} = \operatorname{trs}_{-t} \circ f = \operatorname{Ref}_\ell$이고, 반사 (5)에 의해 $\ell' = \ell$이다.

**2의 증명.** 등거리 (1)에 의해 $f$는 도는 방향을 지키거나 뒤집고, 둘 다일 수는 없다. 지키면 회전 (1)에 의해 평행이동이거나 회전이고, $\operatorname{trs}_0$과 $\theta \in 2\pi\mathbb{Z}$인 $\operatorname{turn}_{P,\theta}$는 항등함수이므로 (i), (ii), (iii) 가운데 하나이다. 뒤집으면 (1)에 의해 (iv)이거나 (v)이다.

고정점은 (ii), (iii)에서는 회전 (1), (iv)에서는 반사 (2)에 있다. (v)에 고정점 $Z$가 있다면 $f(f(Z)) = Z$인데 $f \circ f = \operatorname{trs}_{2t}$이고 $t \ne 0$이므로 고정점이 없는 평행이동이 되어 어긋난다. 도는 방향이 같은 것끼리는 고정점의 집합이 서로 다르므로 다섯은 겹치지 않는다.

**3의 증명.** 반사는 도는 방향을 뒤집으므로 개수에 관한 마지막 말은 등거리 (2)를 되풀이해 쓰면 나온다. 항등함수는 $\operatorname{Ref}_\ell \circ \operatorname{Ref}_\ell$이다(반사 (1)). 평행이동과 회전은 회전 (3)의 (iii)에 의해 반사 두 개의 합성이다. 이 셋은 도는 방향을 지키므로 반사 하나와 같지 않다. 미끄럼 반사 $\operatorname{trs}_t \circ \operatorname{Ref}_\ell$에서 $\operatorname{trs}_t$는 반사 두 개의 합성이므로 전체는 반사 세 개의 합성이다. 미끄럼 반사는 도는 방향을 뒤집으므로 반사 두 개의 합성이 아니고, 고정점이 없으므로 반사 하나와도 같지 않다.

**4의 증명.** (1)에 의해 $f(Z) = \operatorname{Ref}_\ell(Z) + t$이므로 $Z$와 $f(Z)$의 중점은 $M + \tfrac{1}{2}t$이다. 여기서 $M$은 $Z$와 $\operatorname{Ref}_\ell(Z)$의 중점이고, 반사 (3)의 (i)에 의해 $\ell$ 위에 있다. $t$는 $0$이거나 $\ell$의 방향이므로 $M + \tfrac{1}{2}t$도 $\ell$ 위에 있다.
:::

## 예시와 반례

:::example[밀린 거울과 미끄럼 반사]
$f(Z) = \overline{Z} + 2 + 3i$라 합시다. $u = 1$, $v = 2 + 3i$이므로 $t = \tfrac{1}{2}(v + \overline{v}) = 2$이고 $c = 1 + \tfrac{3}{2}i$입니다. 축은 허수부가 $\tfrac{3}{2}$인 점 전체이고, 그 직선에 대해 뒤집은 뒤 오른쪽으로 $2$만큼 미는 미끄럼 반사입니다. $v$의 세로 부분 $3i$는 거울을 $\tfrac{3}{2}$만큼 올리는 데 쓰였고 가로 부분 $2$만 남았습니다. $0$은 $2 + 3i$로 가고 두 점의 중점 $1 + \tfrac{3}{2}i$는 축 위에 있습니다.
:::

:::example[비스듬한 축]
$f(Z) = i\overline{Z} + 2$이면 $u = i$, $v = 2$이므로 $t = 1 + i$, $c = 1$입니다. 축은 $1$을 지나고 방향이 $1 + i$인 직선이고 $f$는 미끄럼 반사입니다. $f \circ f$를 직접 계산하면 $i\,\overline{(i\overline{Z} + 2)} + 2 = Z + 2 + 2i$이고 $2t$와 맞습니다. $v$를 $1 - i$로 바꾸면 $t = \tfrac{1}{2}\bigl(1 - i + i(1 + i)\bigr) = 0$이므로 $i\overline{Z} + 1 - i$는 반사입니다.
:::

:::counterexample[축에 비스듬히 민 것]
반사 뒤에 직선의 방향이 아닌 벡터로 밀어도 등거리사상이지만, 그 직선은 축이 아닙니다. 첫 예의 $f$는 실수축에 대한 반사 뒤에 $2 + 3i$만큼 민 것인데 실수축은 $f$의 축이 아닙니다. $f$는 실수축을 허수부가 $3$인 점 전체로 옮깁니다. 미끄럼 반사의 정의에서 $t$가 $\ell$의 방향일 것을 요구하는 까닭은, 그래야 축이 사상으로 정해지기 때문입니다.
:::

## 확인 질문

:::check[고정점이 정확히 하나인 등거리사상과 정확히 둘인 등거리사상이 있는가?]
하나인 것은 회전각이 $2\pi\mathbb{Z}$에 들지 않는 회전입니다. 정확히 둘인 것은 없습니다. (2)의 목록에서 고정점 전체는 공집합, 한 점, 직선, 평면 전체 가운데 하나이므로, 서로 다른 두 점을 고정하면 적어도 두 점을 지나는 직선의 점을 모두 고정합니다.
:::

:::check[$f$가 평면의 등거리사상이고 $f \circ f$가 항등함수이면 $f$는 무엇인가?]
항등함수, 점대칭, 반사 가운데 하나입니다. 평행이동 $\operatorname{trs}_v$는 두 번 하면 $\operatorname{trs}_{2v}$이므로 $v = 0$이어야 하고, 회전은 $2\theta \in 2\pi\mathbb{Z}$여야 하므로 $\theta \in \pi\mathbb{Z}$입니다. 미끄럼 반사는 두 번 하면 $0$이 아닌 $2t$만큼의 평행이동이므로 될 수 없습니다.
:::
