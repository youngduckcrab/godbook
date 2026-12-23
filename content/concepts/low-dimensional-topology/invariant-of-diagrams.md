---
title: 불변량과 판정 방법
title_en: Invariants and How to Use Them
aliases: [연환 다이어그램의 불변량, 동치의 불변량, 매듭 불변량, link invariant, knot invariant, invariant of diagrams]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 동치인 다이어그램에서 늘 같은 값을 갖는 것을 불변량이라 한다. 불변량인지는 이름 바꾸기, 첫 번째와 두 번째 움직임, 그리고 한 꼴의 세 번째 움직임에서만 확인하면 된다. 불변량의 값이 다르면 동치가 아니고, 값이 같다고 동치인 것은 아니다.
requires: [set, function, function-composition, mathematical-induction, link-diagram, link-diagram-examples, reidemeister-moves, equivalence-of-link-diagrams, reducing-the-third-move, mirror-reverse-crossing-change]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5; 1.5, pp. 5–6"
    checked: original
    note: "출처는 1.4절에서 매듭군을 가우스 다이어그램에서 읽는 방법으로 가상 매듭에까지 넓히고, Figure 6 의 움직임에서 변하지 않는다는 것을 쉽게 확인할 수 있다고 적는다. 1.5절은 불변량에 화살을 뒤집는 조작을 합성한 것이 또 다른 불변량일 수 있다고 적는다. (3)의 (ii)가 이런 합성을 세 조작에 대하여 적은 것이다."
  - ref: polyak-reidemeister-moves
    loc: "1절, p. 2"
    checked: original
    note: "출처는 다이어그램의 함수가 불변량인지 확인할 때 보아야 할 움직임의 수를 줄이는 일을 논문의 동기로 든다."
  - ref: przytycki-3-coloring
    loc: "0절의 첫머리(Definition 0.1 앞), p. 1"
    checked: original
    note: "출처는 불변량을 고를 때의 기준 셋(계산하기 쉬운가, 값을 견주기 쉬운가, 연환을 잘 가르는가)을 들고, 성분의 수를 가장 간단한 불변량이라 부른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램, 동형, 성분의 수, 교차점 없는 원은 [[link-diagram|연환 다이어그램]]의 것이고, R1, R2는 [[reidemeister-moves|라이데마이스터 움직임]], R3⁺는 [[reducing-the-third-move|세 번째 움직임은 하나로 충분하다]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다.

$F$가 다이어그램 $D$마다 대상 $F(D)$를 하나씩 정하는 규칙이라 하자. 모든 다이어그램 $D$, $E$에서 $D \sim E$이면 $F(D) = F(E)$일 때 $F$를 **불변량**(invariant)이라 한다.

1. (확인할 것) $F$가 불변량인 것은 정확히 다음 네 가지가 모든 다이어그램 $D$, $D'$에서 성립할 때이다.
   - (i) $D$와 $D'$이 동형이면 $F(D) = F(D')$이다.
   - (ii) $D$에서 R1로 $D'$을 얻으면 $F(D) = F(D')$이다.
   - (iii) $D$에서 R2로 $D'$을 얻으면 $F(D) = F(D')$이다.
   - (iv) $D$에서 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3으로 $D'$을 얻으면 $F(D) = F(D')$이다.
2. (판정) $F$가 불변량이고 $F(D) \ne F(E)$이면 $D$와 $E$는 동치가 아니다. 특히 매듭 다이어그램 $D$에서 $F(D) \ne F(\bigcirc)$이면 $D$는 자명한 매듭 다이어그램이 아니다.
3. (새 불변량 만들기) $F$와 $G$가 불변량이라 하자.
   - (i) $D$에 순서쌍 $(F(D), G(D))$를 정하는 규칙은 불변량이다. $g$가 $F$의 값마다 대상을 하나씩 정하는 규칙이면 $D$에 $g(F(D))$를 정하는 규칙도 불변량이다.
   - (ii) $D$에 $F(D^-)$, $F(D^{\mathsf r})$, $F(D^{\times})$를 정하는 세 규칙은 각각 불변량이다.
4. (성분의 수) 성분의 수는 불변량이다. 교차점의 수와 교차점 없는 원의 개수는 불변량이 아니다.
:::

:::english
Diagrams, isomorphisms, the number of components and circles without crossings are as in the entry on link diagrams. R1 and R2 are Reidemeister moves, R3⁺ is as in the entry showing that one third move suffices, $\sim$ is equivalence of diagrams, and $D^-$, $D^{\mathsf r}$, $D^{\times}$ are the mirror image, the reverse and the diagram with all crossings changed.

Let $F$ be a rule that assigns one object $F(D)$ to each diagram $D$. If $F(D) = F(E)$ whenever $D \sim E$, for all diagrams $D$ and $E$, then $F$ is called an **invariant**.

1. (What to check) $F$ is an invariant exactly when the following four hold for all diagrams $D$ and $D'$.
   - (i) If $D$ and $D'$ are isomorphic, then $F(D) = F(D')$.
   - (ii) If $D'$ is obtained from $D$ by R1, then $F(D) = F(D')$.
   - (iii) If $D'$ is obtained from $D$ by R2, then $F(D) = F(D')$.
   - (iv) If $D'$ is obtained from $D$ by an R3 of form $(1, 1, 1; 1, 1, 1)$, then $F(D) = F(D')$.
2. (Test) If $F$ is an invariant and $F(D) \ne F(E)$, then $D$ and $E$ are not equivalent. In particular, if $F(D) \ne F(\bigcirc)$ for a knot diagram $D$, then $D$ is not a trivial knot diagram.
3. (Making new invariants) Let $F$ and $G$ be invariants.
   - (i) The rule assigning to $D$ the ordered pair $(F(D), G(D))$ is an invariant. If $g$ is a rule assigning one object to each value of $F$, then the rule assigning $g(F(D))$ to $D$ is also an invariant.
   - (ii) The three rules assigning to $D$ the values $F(D^-)$, $F(D^{\mathsf r})$ and $F(D^{\times})$, respectively, are invariants.
4. (Number of components) The number of components is an invariant. The number of crossings and the number of circles without crossings are not invariants.
:::

## 직관

두 사람이 같은 사람인지 알고 싶은데 옷과 머리 모양은 바뀔 수 있다고 합시다. 지문이 다르면 다른 사람입니다. 옷이 다르다는 것은 아무것도 말해 주지 않습니다. 불변량은 지문처럼 움직임에서 바뀌지 않는 값이고, 교차점의 수는 옷처럼 바뀌는 값입니다.

비유가 어긋나는 곳도 있습니다. 지문은 사람마다 다르다고 보통 여기지만, 불변량은 동치가 아닌 두 다이어그램에서 같은 값을 가질 수 있습니다. 성분의 수를 생각해 보면 분명합니다. 매듭 다이어그램에서는 언제나 $1$이므로 매듭끼리는 전혀 가르지 못합니다. 그래서 불변량으로 할 수 있는 말은 한쪽입니다. 값이 다르면 동치가 아니고, 값이 같으면 아직 모릅니다.

불변량을 만드는 일에서 품이 드는 곳은 값이 정말로 변하지 않는지 확인하는 것입니다. 움직임의 열은 얼마든지 길 수 있지만, 한 걸음에서 변하지 않으면 몇 걸음을 가도 변하지 않습니다. 확인할 한 걸음의 종류는 네 가지뿐이라는 것이 (1)입니다.

## 증명

:::idea
동치는 네 가지 걸음을 이은 열이므로, 한 걸음마다 값이 같으면 열의 처음과 끝에서 값이 같다. (3)의 (ii)는 세 조작이 동치를 지킨다는 것에서 나온다.
:::

:::hint
R3⁺의 꼴은 두 가지입니다. 꼴이 $(-1, -1, -1; 1, 1, 1)$인 움직임을 거꾸로 보면 꼴이 $(1, 1, 1; 1, 1, 1)$인 움직임입니다.
:::

:::proof
**(1)** $F$가 불변량이면, 동형인 두 다이어그램과 움직임 하나로 오가는 두 다이어그램은 동치이므로 (i)–(iv)가 성립한다.

거꾸로 (i)–(iv)가 성립한다고 하자. 먼저 $D$에서 R3⁺로 $D'$을 얻으면 $F(D) = F(D')$이다. 꼴이 $(1, 1, 1; 1, 1, 1)$이면 (iv)이다. 꼴이 $(-1, -1, -1; 1, 1, 1)$이면 [[reidemeister-moves|라이데마이스터 움직임]]의 2에 의해 $D'$에서 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3으로 $D$를 얻으므로 (iv)에 의해 $F(D') = F(D)$이다.

$D \sim E$라 하자. [[reducing-the-third-move|세 번째 움직임은 하나로 충분하다]]의 2에 의해 $D_0 = D$, $D_n = E$이고 이웃한 두 다이어그램이 동형이거나 한쪽에서 R1, R2, R3⁺ 가운데 하나로 다른 쪽을 얻는 열 $D_0, \dots, D_n$이 있다. 어느 경우에나 $F(D_{i-1}) = F(D_i)$이므로 [[mathematical-induction|귀납법]]에 의해 $F(D) = F(D_0) = F(D_n) = F(E)$이다.

**(2)** $D \sim E$라면 불변량의 정의에 의해 $F(D) = F(E)$이다. 따라서 $F(D) \ne F(E)$이면 $D \sim E$가 아니다. 자명한 매듭 다이어그램은 $\bigcirc$와 동치인 다이어그램이므로 둘째 문장은 $E = \bigcirc$인 경우이다.

**(3)** $D \sim E$라 하자. $F(D) = F(E)$이고 $G(D) = G(E)$이므로 $(F(D), G(D)) = (F(E), G(E))$이고 $g(F(D)) = g(F(E))$이다. 또 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 3에 의해 $D^- \sim E^-$, $D^{\mathsf r} \sim E^{\mathsf r}$, $D^{\times} \sim E^{\times}$이므로 $F(D^-) = F(E^-)$이고 나머지 둘도 같다.

**(4)** 성분의 수가 불변량이라는 것은 [[equivalence-of-link-diagrams|다이어그램의 동치]]의 2이다. $C = \{1\}$, $\varepsilon_1 = 1$, $k = 0$이고 $\nu$가 $1_o$와 $1_u$를 맞바꾸는 다이어그램은 다이어그램의 동치의 4에 의해 $\bigcirc$와 동치이다. 교차점의 수는 $1$과 $0$으로, 교차점 없는 원의 개수는 $0$과 $1$로 다르므로 둘 다 불변량이 아니다.
:::

## 예시와 반례

:::example[성분의 수로 가르기]
[[link-diagram-examples|오른손 세잎매듭]]의 다이어그램과 호프 연환의 다이어그램은 성분의 수가 $1$과 $2$이므로 (2)와 (4)에 의해 동치가 아닙니다. 호프 연환과 $\bigcirc\bigcirc\bigcirc$도 성분의 수가 $2$와 $3$이므로 동치가 아닙니다. 움직임을 하나도 해 보지 않고 얻은 결론입니다.
:::

:::example[네 가지를 확인하는 연습]
$F(D)$를 "$D$의 성분의 수가 짝수이면 $0$, 홀수이면 $1$"로 정합시다. 성분의 수가 불변량이고 $F(D)$는 그 값으로 정해지므로 (3)의 (i)에 의해 $F$는 불변량입니다. $F$는 성분의 수보다 많은 것을 가르지 못합니다. 불변량에 규칙 $g$를 붙이면 값이 간단해지는 대신 가르는 힘은 같거나 약해집니다.
:::

:::counterexample[값이 같아도 동치가 아닐 수 있다]
모든 다이어그램에 $0$을 정하는 규칙은 불변량입니다. $\bigcirc$와 $\bigcirc\bigcirc$에서 값이 같지만 성분의 수가 달라 두 다이어그램은 동치가 아닙니다. 그러므로 "불변량의 값이 같으면 동치이다"는 거짓입니다.
:::

:::counterexample[두 움직임에서만 변하지 않는 값]
교차점의 수가 짝수인지 홀수인지를 봅시다. 동형과 R3에서는 교차점의 수가 그대로이고 R2에서는 $2$만큼 줄어드므로 짝홀이 변하지 않습니다. 그런데 R1에서는 $1$만큼 줄어 짝홀이 바뀝니다. (1)의 네 조건 가운데 (ii)만 깨져도 불변량이 아닙니다. 실제로 O1+ U1+과 $\bigcirc$는 동치인데 교차점의 수는 $1$과 $0$입니다.
:::

## 확인 질문

:::check[풀리지 않는다는 주장]
어떤 사람이 매듭 다이어그램 $D$에서 움직임을 천 번 해 보았는데 $\bigcirc$를 얻지 못했으므로 $D$는 자명하지 않다고 말합니다. 이 말은 증명인가요? 어떻게 고쳐야 하나요?

**답.** 증명이 아닙니다. 천한 번째에 $\bigcirc$가 나올 가능성을 없애지 못했기 때문입니다. 불변량 $F$를 하나 찾아 $F(D) \ne F(\bigcirc)$임을 계산하면 (2)에 의해 증명이 됩니다.
:::

:::check[거울상을 가르는 값]
$F$가 불변량이고 어떤 다이어그램 $D$에서 $F(D) \ne F(D^-)$입니다. $D$와 $D^-$는 동치인가요? 모든 다이어그램에서 $F(D) = F(D^-)$인 불변량으로 $D$와 $D^-$가 동치가 아님을 보일 수 있나요?

**답.** 첫째 물음에서는 (2)를 $E = D^-$에 쓰면 $D$와 $D^-$가 동치가 아닙니다. 둘째 물음의 답은 "없다"입니다. 그런 불변량은 $D$와 $D^-$에서 언제나 같은 값을 가지므로 (2)를 쓸 수 없습니다. 성분의 수가 그런 불변량입니다.
:::
