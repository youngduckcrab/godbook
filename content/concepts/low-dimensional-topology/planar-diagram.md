---
title: 평면 다이어그램
title_en: Planar Diagrams
aliases: [다이어그램의 평면성, 평면이 아닌 다이어그램, planar link diagram, planar Gauss code, classical diagram]
kind: definition
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 면의 개수가 교차점의 개수에 조각의 개수의 두 배를 더한 것과 같은 다이어그램을 평면 다이어그램이라 한다. 평면인지는 거울상과 뒤집기와 교차점 바꾸기에서 변하지 않는다. 세잎매듭과 8자 매듭과 호프 연환의 다이어그램은 평면이고, 가상 세잎매듭과 가상 호프 연환의 다이어그램은 평면이 아니다.
requires: [set, function, function-composition, finite-set, number-of-elements-is-unique, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, reidemeister-moves, mirror-reverse-crossing-change, faces-of-a-diagram]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "1절, pp. 4–5 (Figure 2, Definition 1.1 다음의 두 문단, p. 5 첫머리)"
    checked: original
    note: "출처는 가우스 다이어그램이 평면이면 조르당 곡선 정리에 의해 모든 현의 지표가 0 이라고 적고, 이 조건이 필요조건이지만 충분조건은 아니라고 덧붙인다. 평면성을 판정하는 문제는 다른 논문을 가리킨다. 가상 매듭이 고전적인 매듭인 것은 정확히 가상 종수가 0 일 때라고도 적는다. 출처의 Figure 2 의 가상 세잎매듭은 지표가 1 인 현과 −1 인 현을 가지므로 위의 필요조건을 만족하지 않는다. 이 항목은 그림이나 곡면 대신 면의 개수로 평면을 정의하고, (4)에서 가상 세잎매듭이 평면이 아니라는 것을 면을 세어 보인다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.1–1.2, p. 2"
    checked: original
    note: "출처는 가우스 다이어그램처럼 보이는 그림이 모두 매듭의 가우스 다이어그램은 아니며, 그것을 알아보려면 매듭의 그림을 실제로 그려 보는 방법이 있지만 품이 많이 든다고 적는다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Lemma V.3.9 의 증명 (i), p. 47"
    checked: original
    note: "출처는 연결된 교대 다이어그램이 평면을 나누는 영역의 개수가 교차점의 개수에 2 를 더한 것이라는 등식을 오일러 지표의 논법이라고만 적고 쓴다. 이 항목은 조각이 하나일 때의 이 등식을 평면의 정의로 삼는다."
  - ref: kauffman-knot-diagrammatics
    loc: "7절, p. 67"
    checked: original
    note: "출처는 방향이 있는 가우스 코드가 언제나 평면에 실현되지는 않으며, 그런 코드를 평면에 그리려 할 때 가상 교차점이 생긴다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 동형은 [[link-diagram|연환 다이어그램]]의 것이고, 면 치환 $\varphi_D$, 면, 조각, 조각의 개수 $\operatorname{pc}(D)$는 [[faces-of-a-diagram|다이어그램의 면]]의 것이다. 면의 개수는 $|\operatorname{Orb}(\varphi_D)|$이다. $D^-$, $D^{\mathsf r}$, $D^{\times S}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다.

**정의.** 다이어그램 $D$가 **평면 다이어그램**(planar diagram)인 것은 정확히
$$
|\operatorname{Orb}(\varphi_D)| = |C| + 2\operatorname{pc}(D)
$$
일 때이다. 줄여서 $D$가 **평면**이라고도 한다.

다음이 성립한다.

1. (교차점이 없는 다이어그램) $C = \emptyset$이면 $D$는 평면이다. 또 $D = (C, \varepsilon, \nu, k)$가 평면인지는 $k$에 상관없이 $(C, \varepsilon, \nu)$로 정해진다.
2. (이름과 세 가지 조작) 동형인 두 다이어그램 가운데 하나가 평면이면 다른 하나도 평면이다. $S \subseteq C$이면, $D$, $D^-$, $D^{\mathsf r}$, $D^{\times S}$ 가운데 하나가 평면이면 넷이 모두 평면이다.
3. (교차점이 하나인 다이어그램) $C = \{c\}$라 하자. $\nu(c_o) = c_u$이면 $D$는 면이 $3$개이고 평면이다. $\nu(c_o) = c_o$이면 $D$는 면이 $1$개이고 평면이 아니다.
4. (예) [[link-diagram-examples|다이어그램의 예]]의 다섯 다이어그램은 모두 조각이 하나이고, 면의 개수는 다음과 같다.

   | 다이어그램 | $\lvert C \rvert + 2$ | 면의 개수 | 평면인가 |
   |---|---|---|---|
   | 오른손 세잎매듭 | $5$ | $5$ | 평면이다 |
   | 8자 매듭 | $6$ | $6$ | 평면이다 |
   | 호프 연환 | $4$ | $4$ | 평면이다 |
   | 가상 세잎매듭 | $4$ | $2$ | 평면이 아니다 |
   | 가상 호프 연환 | $3$ | $1$ | 평면이 아니다 |

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
A link diagram $D = (C, \varepsilon, \nu, k)$ is **planar** if its number of faces satisfies $|\operatorname{Orb}(\varphi_D)| = |C| + 2\operatorname{pc}(D)$, where $\operatorname{pc}(D)$ is the number of pieces of $D$.

1. If $C = \emptyset$ then $D$ is planar. Planarity of $D$ does not depend on $k$.
2. Planarity is invariant under isomorphism. If one of $D$, $D^-$, $D^{\mathsf r}$, $D^{\times S}$ ($S \subseteq C$) is planar, then all four are.
3. Let $C = \{c\}$. If $\nu(c_o) = c_u$, then $D$ has $3$ faces and is planar. If $\nu(c_o) = c_o$, then $D$ has $1$ face and is not planar.
4. Each of the five example diagrams has one piece. The right-handed trefoil, the figure-eight knot and the Hopf link have $5$, $6$, $4$ faces and are planar; the virtual trefoil and the virtual Hopf link have $2$ and $1$ faces and are not planar.
:::

## 직관

종이에 끈을 끊긴 데 없이 이어지게 그렸다고 합시다. 교차점이 $n$개이면 끈의 토막은 $2n$개입니다. 교차점마다 네 토막의 끝이 모이고 토막마다 끝이 둘이기 때문입니다. 평면에 그린 연결된 그림에서 점의 개수에서 선의 개수를 빼고 구역의 개수를 더하면 $2$라는 오일러의 공식을 떠올리면, 구역의 개수는 $2 - n + 2n = n + 2$입니다. 조각이 여럿이면 조각마다 이 식을 세워 더합니다. 이것이 정의의 등식입니다.

이 항목은 거꾸로 갑니다. 그림이 있어서 등식이 성립하는 것이 아니라, 등식이 성립하는 자료를 평면이라고 부르기로 합니다. 그러면 평면인지 아닌지를 치환의 궤도를 세어 판정할 수 있습니다. 이렇게 정한 평면 다이어그램이 실제로 종이에 그릴 수 있는 자료와 같다는 것은 이 사이트에서 증명하지 않습니다. 위의 오일러 공식에 관한 말도 정의를 고른 까닭일 뿐이고 증명에 쓰지 않습니다.

가상 세잎매듭 O1+ O2+ U1+ U2+를 종이에 그리려고 하면 이런 일이 생깁니다. 1에서 떠나 2를 거쳐 1로 돌아오면 고리가 하나 생깁니다. 나머지 끈은 고리의 한쪽에서 1을 떠나 같은 쪽에서 1로 돌아와야 합니다. 그 사이에 2에서 고리를 꼭 한 번 가로지르는데, 한 번만 가로지르면 고리의 반대쪽에 있게 됩니다. 돌아오려면 기록에 없는 곳에서 고리를 한 번 더 넘어야 합니다. 이 사정을 그림 없이 드러내는 것이 $2 \ne 4$라는 셈입니다.

(2)는 평면인지가 끈의 위아래나 걷는 방향과 상관이 없다는 말입니다. 반면에 교차점의 부호만 하나 바꾸고 차례와 위아래를 그대로 두면 평면이 아니게 될 수 있습니다(아래 반례). 부호는 옆으로 지나는 가닥이 어느 쪽에서 오는지를 정하므로, 그것만 바꾸면 끈이 다른 쪽에서 들어와야 합니다.

## 증명

:::idea
(1)과 (2)는 앞 항목에서 센 것을 정의에 넣은 것이다. (3)과 (4)는 끝의 짝을 적고 면 치환의 궤도를 하나씩 센다.
:::

:::hint
가상 세잎매듭에서 모서리 $(1, 0)$이 든 면을 끝까지 따라가 보세요.
:::

:::proof
**(1)** $C = \emptyset$이면 면은 없고 $|C| = 0$, $\operatorname{pc}(D) = 0$이므로 등식은 $0 = 0 + 0$이다. 끝의 표, $\alpha_D$, $\varphi_D$, 조각의 정의에는 $k$가 나오지 않으므로 등식의 두 쪽은 $C$, $\varepsilon$, $\nu$로 정해진다.

**(2)** [[faces-of-a-diagram|다이어그램의 면]]의 (5)와 (6)에 의해 면의 개수와 조각의 개수가 같다. 교차점의 개수도 같다. 따라서 등식이 하나에서 성립하면 나머지에서도 성립한다.

**(3)** 교차점이 하나이므로 조각은 하나이고 $|C| + 2\operatorname{pc}(D) = 3$이다. (2)에 의해 거울상과 면의 개수가 같으므로 $\varepsilon_c = 1$이라 해도 된다. 거울상의 치환은 $\nu$ 그대로이다. 이때 $\operatorname{in}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{in}(c_o)$의 번호는 차례로 $0, 1, 2, 3$이다. 끝 $(c, i)$를 $i$로 줄여 쓴다.

$\nu(c_o) = c_u$이면 $\nu(c_u) = c_o$이고, $\alpha_D$는 $1$과 $0$을, $2$와 $3$을 맞바꾼다. $\varphi_D(i) = \alpha_D(i + 1)$이므로 $\varphi_D(0) = 0$, $\varphi_D(1) = 3$, $\varphi_D(2) = 2$, $\varphi_D(3) = 1$이고 면은 $\{0\}$, $\{2\}$, $\{1, 3\}$의 $3$개이다.

$\nu(c_o) = c_o$이면 $\nu(c_u) = c_u$이고, $\alpha_D$는 $1$과 $3$을, $2$와 $0$을 맞바꾼다. $\varphi_D(0) = 3$, $\varphi_D(3) = 2$, $\varphi_D(2) = 1$, $\varphi_D(1) = 0$이므로 면은 $1$개이다.

**(4)** 끝 $(c, i)$를 $ci$로 줄여 쓴다. 예를 들어 $13$은 교차점 1의 $3$번 끝이다. $\alpha_D$가 맞바꾸는 쌍은 코드에서 이웃한 두 통과 $p$, $\nu(p)$마다 $\operatorname{out}(p)$와 $\operatorname{in}(\nu(p))$이다. 부호가 $1$이면 $\operatorname{out}(c_o) = c1$, $\operatorname{in}(c_o) = c3$이고 부호가 $-1$이면 $\operatorname{out}(c_o) = c3$, $\operatorname{in}(c_o) = c1$이며, 언제나 $\operatorname{in}(c_u) = c0$, $\operatorname{out}(c_u) = c2$이다.

*오른손 세잎매듭* O1+ U2+ O3+ U1+ O2+ U3+. 맞바꾸는 쌍은 $(11, 20)$, $(22, 33)$, $(31, 10)$, $(12, 23)$, $(21, 30)$, $(32, 13)$이다. $\varphi_D$를 되풀이하면 궤도는
$$
\begin{aligned}
&10 \to 20 \to 30 \to 10, \\
&12 \to 32 \to 22 \to 12, \\
&11 \to 23 \to 11, \\
&13 \to 31 \to 13, \\
&21 \to 33 \to 21
\end{aligned}
$$
의 $5$개이고, 모서리의 수는 $3 + 3 + 2 + 2 + 2 = 12$로 빠진 것이 없다.

*8자 매듭* O1− U2− O3+ U4+ O2− U1− O4+ U3+. 맞바꾸는 쌍은 $(13, 20)$, $(22, 33)$, $(31, 40)$, $(42, 21)$, $(23, 10)$, $(12, 43)$, $(41, 30)$, $(32, 11)$이다. 궤도는
$$
\begin{aligned}
&10 \to 32 \to 22 \to 10, \\
&11 \to 43 \to 31 \to 11, \\
&12 \to 20 \to 42 \to 12, \\
&21 \to 33 \to 41 \to 21, \\
&13 \to 23 \to 13, \qquad 30 \to 40 \to 30
\end{aligned}
$$
의 $6$개이고, 모서리의 수는 $3 \cdot 4 + 2 \cdot 2 = 16$이다.

*호프 연환* (O1+ U2+)(O2+ U1+). 맞바꾸는 쌍은 $(11, 20)$, $(22, 13)$, $(21, 10)$, $(12, 23)$이다. 궤도는 $10 \to 20 \to 10$, $11 \to 23 \to 11$, $12 \to 22 \to 12$, $13 \to 21 \to 13$의 $4$개이다.

*가상 세잎매듭* O1+ O2+ U1+ U2+. 맞바꾸는 쌍은 $(11, 23)$, $(21, 10)$, $(12, 20)$, $(22, 13)$이다. 궤도는
$$
\begin{aligned}
&10 \to 23 \to 12 \to 22 \\
&\quad \to 11 \to 20 \to 10, \\
&13 \to 21 \to 13
\end{aligned}
$$
의 $2$개이다.

*가상 호프 연환* (O1+)(U1+). (3)의 둘째 경우이므로 면은 $1$개이다.

조각은 다섯 모두 하나이다. 매듭 다이어그램인 셋은 $\nu$의 궤도가 하나이므로 다이어그램의 면의 (4)의 (iii)에 의해 그렇고, 호프 연환에서는 $\nu(1_o) = 2_u$이므로 두 교차점이 이어져 있으며, 가상 호프 연환은 교차점이 하나이다. 표의 둘째 열은 $|C| + 2\operatorname{pc}(D)$이고, 셋째 열과 견주면 넷째 열을 얻는다.
:::

## 예시와 반례

:::example[떨어져 있는 두 세잎매듭]
(O1+ U2+ O3+ U1+ O2+ U3+)(O4+ U5+ O6+ U4+ O5+ U6+)은 교차점이 여섯, 조각이 둘, 면이 열입니다. $10 = 6 + 2 \cdot 2$이므로 평면입니다. 조각의 개수를 빼고 $|C| + 2 = 8$과 견주면 평면이 아니라고 잘못 판정하게 됩니다.

여기에 교차점 없는 원을 몇 개 더 놓아도 (1)에 의해 평면입니다.
:::

:::counterexample[부호 하나만 바꾼 세잎매듭]
O1− U2+ O3+ U1− O2+ U3+는 오른손 세잎매듭의 코드에서 교차점 1의 부호만 바꾼 것입니다. 위아래와 차례는 그대로입니다. 맞바꾸는 쌍은 $(1, 3)$과 $(2, 0)$, $(2, 2)$와 $(3, 3)$, $(3, 1)$과 $(1, 0)$, $(1, 2)$와 $(2, 3)$, $(2, 1)$과 $(3, 0)$, $(3, 2)$와 $(1, 1)$이고, 면은 셋입니다. $3 \ne 3 + 2$이므로 평면이 아닙니다. 교차점을 바꾸는 것은 위아래와 부호를 함께 바꾸는 일이므로 (2)와 어긋나지 않습니다.
:::

:::counterexample[평면이 아닌 다이어그램에서 원을 얻는다]
O1+ O2− U1+ U2−에서는 $\nu(1_o) = 2_o$, $\nu(1_u) = 2_u$이고 두 부호가 반대이므로 [[reidemeister-moves|라이데마이스터 움직임]] R2로 두 교차점을 지워 $\bigcirc$를 얻습니다. $\bigcirc$는 (1)에 의해 평면입니다. 그런데 처음 다이어그램에서 $\alpha_D$가 맞바꾸는 쌍은 $(1, 1)$과 $(2, 1)$, $(2, 3)$과 $(1, 0)$, $(1, 2)$와 $(2, 0)$, $(2, 2)$와 $(1, 3)$이고, 면은 $\{(1, 1), (2, 0)\}$과 나머지 여섯 모서리의 둘입니다. $2 \ne 4$이므로 처음 다이어그램은 평면이 아닙니다.

동치인 두 다이어그램 가운데 하나만 평면일 수 있습니다. 그러므로 평면인지는 다이어그램의 성질이고, 동치인 것끼리 함께 갖는 성질이 아닙니다.
:::

## 확인 질문

:::check[8자 매듭의 거울상은 평면인가]
8자 매듭의 다이어그램에서 부호를 모두 바꾼 것은 평면인가요? 부호를 하나만 바꾼 것에는 같은 논법을 쓸 수 있나요?

**답.** 부호를 모두 바꾼 것은 거울상 $D^-$이므로 (4)와 (2)에 의해 평면입니다. 부호를 하나만 바꾸는 것은 (2)의 세 조작 가운데 어느 것도 아니므로 이 논법을 쓸 수 없고, 면을 직접 세어야 합니다. 세어 보면 네 교차점 가운데 어느 것의 부호를 바꾸어도 면이 넷이고 $4 \ne 6$이므로 평면이 아닙니다.
:::

:::check[교차점이 둘인 성분 하나짜리]
O1+ U1+ O2− U2−의 면의 개수를 구하고 평면인지 판정해 보세요.

**답.** 맞바꾸는 쌍은 $(1, 1)$과 $(1, 0)$, $(1, 2)$와 $(2, 1)$, $(2, 3)$과 $(2, 0)$, $(2, 2)$와 $(1, 3)$입니다. $\varphi_D(c, i) = \alpha_D(c, i + 1)$로 따라가면 $(1, 0)$과 $(2, 3)$은 각각 혼자 면을 이룹니다. $(1, 1) \to (2, 1) \to (1, 3) \to (1, 1)$이 한 면, $(1, 2) \to (2, 2) \to (2, 0) \to (1, 2)$가 한 면입니다. 면이 넷이고 $4 = 2 + 2$이므로 평면입니다.
:::
