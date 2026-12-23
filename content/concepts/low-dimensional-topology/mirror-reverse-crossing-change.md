---
title: 거울상, 뒤집기, 교차점 바꾸기
title_en: Mirror Image, Reversal and Crossing Change
aliases: [다이어그램의 거울상, 방향 뒤집기, 교차점을 바꾼 다이어그램, mirror image of a diagram, reversed diagram, crossing change]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램의 부호를 모두 바꾼 거울상, 걷는 방향을 거꾸로 한 뒤집기, 위아래를 맞바꾸고 부호를 바꾼 교차점 바꾸기를 정의한다. 거울상과 뒤집기와 모든 교차점을 한꺼번에 바꾸는 일은 동치를 지킨다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, inverse-function, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.5, pp. 5–6; 2.1–2.2, p. 8"
    checked: original
    note: "출처는 1.5절의 끝에서 고전적인 매듭을 수평한 직선 둘레로 반 바퀴 돌리면 가우스 다이어그램의 화살이 모두 뒤집히고 부호는 그대로라고 적고, 가상 매듭에서는 이 조작의 결과가 처음과 동치가 아닐 수 있다고 적는다. 이 항목의 기호로는 거울상과 모두 바꾸기를 함께 한 것이다((1)의 (iv)). 2.1절은 교차점 바꾸기를, 실제 교차점 하나를 가상 교차점으로 바꾸는 조작과 그런 조작의 역을 이어서 한 것으로 나타낼 수 있다고 적는다. 자료의 식으로 적은 정의와 (1)–(4)는 이 사이트가 썼다. 2.2절은 고른 교차점 여럿을 한꺼번에 바꾼 다이어그램 D_σ 를 쓴다. 고른 교차점의 집합이 S 이면 이 항목의 D^{×S} 이다."
  - ref: kauffman-knot-diagrammatics
    loc: "3.4절, p. 38 (텍스트 1281–1285줄); 7.3절, p. 73 (텍스트 2704–2705줄); p. 87 (텍스트 3315줄)"
    checked: original
    note: "출처는 방향을 뒤집은 매듭을 'reverse', 거울에 비친 것을 'mirror image' 라 부른다. 7.3절은 교차점 하나의 위아래를 바꾸는 것을 'switching' 이라 하고 그 결과를 s(i)로 쓴다."
  - ref: boden-virtual-knot-groups
    loc: "9절, p. 36"
    checked: original
    note: "출처는 실제 교차점을 모두 바꾼 매듭 K^* 을 'the vertical mirror image' 라 부르고, 가우스 다이어그램에서는 현을 모두 뒤집고 부호를 바꾼 것이라고 적는다('it is obtained by reversing all the chords and changing their signs'). 이 항목의 이름으로는 거울상 D^- 가 아니라 모두 바꾼 다이어그램 D^× 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$, 코드, 동형, 성분의 수는 그 항목의 것이고, 움직임은 [[reidemeister-moves|라이데마이스터 움직임]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]]의 것이다. 함수 $-\varepsilon : C \to \{1, -1\}$은 $c$에 $-\varepsilon_c$를 대응시킨다.

- **거울상**(mirror image): $D^- = (C, -\varepsilon, \nu, k)$
- **뒤집은** 다이어그램(reverse): $D^{\mathsf r} = (C, \varepsilon, \nu^{-1}, k)$
- $S \subseteq C$의 **교차점을 바꾼** 다이어그램(crossing change): $\tau_S$를 $c \in S$마다 $c_o$와 $c_u$를 맞바꾸고 나머지 통과를 그대로 두는 $P_C$의 치환이라 하고, $\varepsilon^S : C \to \{1, -1\}$을 $c \in S$에서 $-\varepsilon_c$, $c \notin S$에서 $\varepsilon_c$인 함수라 할 때
$$
D^{\times S} = (C,\ \varepsilon^S,\ \tau_S \nu \tau_S,\ k)
$$
이다. $S = C$일 때 $D^{\times} = D^{\times C}$로 쓰고, $D$의 교차점을 **모두 바꾼** 다이어그램이라 한다. $S = \{c\}$이면 교차점 $c$를 바꾼다고 말한다.

$D$의 코드에서 말하면, $D^-$는 +와 −를 모두 맞바꾼 것, $D^{\mathsf r}$은 괄호마다 거꾸로 읽은 것, $D^{\times S}$는 $S$의 이름이 적힌 마디에서 O와 U를, 그리고 +와 −를 맞바꾼 것이다.

다음이 성립한다. $S$, $T$는 $C$의 부분집합이다.

1. (되풀이와 차례)
   - (i) $D^-$, $D^{\mathsf r}$, $D^{\times S}$는 다이어그램이고 성분의 수는 $D$와 같다.
   - (ii) $(D^-)^- = D$, $(D^{\mathsf r})^{\mathsf r} = D$, $(D^{\times S})^{\times S} = D$이다.
   - (iii) $S \cap T = \emptyset$이면 $(D^{\times S})^{\times T} = D^{\times (S \cup T)}$이다.
   - (iv) 거울상, 뒤집기, $S$의 교차점 바꾸기 가운데 둘을 이어서 한 결과는 차례에 상관없다. $D^-$의 교차점을 모두 바꾼 것은 $(C, \varepsilon, \tau_C \nu \tau_C, k)$, 곧 코드에서 O와 U만 맞바꾼 것이다.
2. (움직임) $D$에서 R1, R2, R3 가운데 하나로 $D'$을 얻으면, $D^-$, $D^{\mathsf r}$, $D^{\times}$에서 같은 종류의 움직임 하나로 각각 $D'^-$, $D'^{\mathsf r}$, $D'^{\times}$를 얻는다.
3. (동치) $D \sim E$인 것, $D^- \sim E^-$인 것, $D^{\mathsf r} \sim E^{\mathsf r}$인 것, $D^{\times} \sim E^{\times}$인 것은 모두 같은 조건이다.
4. (자명한 매듭) $D$가 자명한 매듭 다이어그램이면 $D^-$, $D^{\mathsf r}$, $D^{\times}$도 자명한 매듭 다이어그램이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The passes $c_o$, $c_u$, codes, isomorphisms and the number of components are as in that entry; the moves are the Reidemeister moves and $\sim$ is equivalence of diagrams. The function $-\varepsilon : C \to \{1, -1\}$ sends $c$ to $-\varepsilon_c$.

- the **mirror image**: $D^- = (C, -\varepsilon, \nu, k)$
- the **reverse**: $D^{\mathsf r} = (C, \varepsilon, \nu^{-1}, k)$
- the diagram obtained by **changing the crossings** in $S \subseteq C$: let $\tau_S$ be the permutation of $P_C$ exchanging $c_o$ and $c_u$ for each $c \in S$ and fixing the other passes, and let $\varepsilon^S : C \to \{1, -1\}$ be the function equal to $-\varepsilon_c$ for $c \in S$ and to $\varepsilon_c$ for $c \notin S$. Then
$$
D^{\times S} = (C,\ \varepsilon^S,\ \tau_S \nu \tau_S,\ k).
$$
For $S = C$ we write $D^{\times} = D^{\times C}$ and call it the diagram obtained by **changing all crossings** of $D$. For $S = \{c\}$ we say that we change the crossing $c$.

In terms of a code of $D$: $D^-$ exchanges all + and −; $D^{\mathsf r}$ reads each pair of parentheses backwards; $D^{\times S}$ exchanges O and U, and also + and −, in the words carrying names in $S$.

The following hold. $S$ and $T$ are subsets of $C$.

1. (Repetition and order)
   - (i) $D^-$, $D^{\mathsf r}$, $D^{\times S}$ are diagrams with the same number of components as $D$.
   - (ii) $(D^-)^- = D$, $(D^{\mathsf r})^{\mathsf r} = D$, $(D^{\times S})^{\times S} = D$.
   - (iii) If $S \cap T = \emptyset$, then $(D^{\times S})^{\times T} = D^{\times (S \cup T)}$.
   - (iv) The result of performing two of the operations mirror image, reversal and changing the crossings in $S$ one after the other does not depend on the order. Changing all crossings of $D^-$ gives $(C, \varepsilon, \tau_C \nu \tau_C, k)$, that is, it only exchanges O and U in the code.
2. (Moves) If $D'$ is obtained from $D$ by one of R1, R2, R3, then $D'^-$, $D'^{\mathsf r}$, $D'^{\times}$ are obtained from $D^-$, $D^{\mathsf r}$, $D^{\times}$, respectively, by one move of the same kind.
3. (Equivalence) The conditions $D \sim E$, $D^- \sim E^-$, $D^{\mathsf r} \sim E^{\mathsf r}$ and $D^{\times} \sim E^{\times}$ are all the same condition.
4. (Trivial knots) If $D$ is a trivial knot diagram, then so are $D^-$, $D^{\mathsf r}$ and $D^{\times}$.
:::

## 직관

종이에 그린 매듭의 그림을 종이 옆에 세운 거울에 비추어 봅시다. 위로 지나던 가닥은 거울 속에서도 위로 지나고 만나는 차례도 같지만, 시계 방향과 반대 방향이 뒤바뀝니다. 교차점의 부호는 도는 방향으로 정한 것이므로 모두 반대가 됩니다. 이것이 $D^-$입니다. 이번에는 거울을 종이 밑에 깔고 그 속을 봅시다. 차례는 그대로이고 위와 아래가 뒤바뀌며, 부호도 반대가 됩니다. 이것이 $D^{\times}$입니다. 두 그림 모두 거울에 비친 모습입니다. 이 강의는 $D^-$만 거울상이라 부릅니다.

뒤집기 $D^{\mathsf r}$은 같은 끈을 반대쪽으로 걷는 것입니다. 교차점에서 두 가닥의 방향이 함께 뒤집히므로 부호는 변하지 않습니다.

교차점 하나를 바꾸는 일은 앞의 셋과 성격이 다릅니다. 끈을 잘라 위아래를 바꾸어 다시 붙이는 것과 같아서, 교차점을 줄이는 움직임을 할 수 없던 다이어그램이 곧 풀리기도 합니다(아래 예시). 그래서 (2)와 (3)은 모든 교차점을 한꺼번에 바꿀 때만 말합니다. 한꺼번에 바꾸면 움직임의 조건도 통째로 옮겨 가는데, 하나만 바꾸면 이웃한 통과의 위아래가 어긋나 움직임을 할 수 없게 될 수 있습니다.

## 증명

:::idea
(1)은 $\tau_S$가 두 번 하면 항등치환인 것에서 나온다. (2)는 세 조작이 교차점 지우기와 잘 맞고, R3의 꼴이 각각 $(\alpha, \beta, \gamma; -\varepsilon_1, -\varepsilon_2, -\varepsilon_3)$, $(-\alpha, -\beta, -\gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$, $(-\gamma, -\beta, -\alpha; -\varepsilon_3, -\varepsilon_2, -\varepsilon_1)$로 바뀐다는 것이다.
:::

:::hint
$D^{\times}$에서는 맨 아래 가닥이 맨 위 가닥이 됩니다. 그래서 R3의 세 교차점을 $3, 2, 1$의 차례로 놓아야 합니다.
:::

:::hint
(3)은 (2)를 열의 한 걸음마다 쓰고, 거꾸로 가는 방향은 (1)의 (ii)를 씁니다.
:::

:::proof
**(1)** (i) $\nu^{-1}$과 $\tau_S \nu \tau_S$는 $P_C$의 치환이고 $C$와 $k$는 그대로이므로 셋은 다이어그램이다. $D^-$의 치환은 $\nu$이다. $D^{\mathsf r}$에서는 [[orbits-of-a-permutation|치환의 궤도]]의 3에 의해 $\nu^{-1}$과 $\nu$의 궤도가 같다. $D^{\times S}$에서는 $\tau_S \tau_S = i_{P_C}$이므로 모든 정수 $n \ge 0$에서 $(\tau_S \nu \tau_S)^n = \tau_S \nu^n \tau_S$이고, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1에 의해 $\tau_S\nu\tau_S$의 궤도는 $\nu$의 궤도 $O$에 대한 $\tau_S(O)$ 전체이다. 따라서 궤도의 개수가 같고, 성분의 수가 같다.

(ii) $-(-\varepsilon) = \varepsilon$, $(\nu^{-1})^{-1} = \nu$, $\tau_S(\tau_S \nu \tau_S)\tau_S = \nu$이고 $c \in S$에서 $-(-\varepsilon_c) = \varepsilon_c$이다.

(iii) $S \cap T = \emptyset$이면 $\tau_S$와 $\tau_T$가 움직이는 통과가 겹치지 않으므로 $\tau_T \tau_S = \tau_S\tau_T = \tau_{S \cup T}$이다. 따라서 $\tau_T(\tau_S \nu \tau_S)\tau_T = \tau_{S \cup T}\nu\tau_{S \cup T}$이고, 부호는 $S \cup T$에서만 바뀐다.

(iv) 거울상은 부호만, 뒤집기는 치환만 바꾸므로 둘의 차례는 상관없다. 거울상과 교차점 바꾸기의 부호는 어느 차례로 하든 $c \in S$에서 $\varepsilon_c$, $c \notin S$에서 $-\varepsilon_c$이고 치환은 $\tau_S\nu\tau_S$이다. 뒤집기와 교차점 바꾸기는 $(\tau_S\nu\tau_S)^{-1} = \tau_S\nu^{-1}\tau_S$이므로 차례에 상관없다. 특히 $S = C$이면 $D^-$의 교차점을 모두 바꾼 것의 부호는 $\varepsilon$이다.

**(2)** (지우기) 먼저 모든 $S \subseteq C$에서 $(D - S)^- = D^- - S$, $(D - S)^{\mathsf r} = D^{\mathsf r} - S$, $(D - S)^{\times} = D^{\times} - S$임을 보인다. 교차점의 집합과 부호는 두 쪽이 같다. $D^-$는 치환이 $\nu$이므로 첫째 등식은 분명하다. 둘째는 [[first-return-permutation|처음 돌아오는 치환]]의 2에 의해 $(\nu^{-1})_{\downarrow P_{C-S}} = (\nu_{\downarrow P_{C-S}})^{-1}$이고, $\nu^{-1}$과 $\nu$의 궤도가 같아 $P_S$에 통째로 든 궤도의 개수도 같다는 것에서 나온다. 셋째에서 $\tau_C$는 $P_S$와 $P_{C - S}$를 각각 자기 자신으로 옮긴다. $(\tau_C\nu\tau_C)^n(\tau_C(p)) = \tau_C(\nu^n(p))$이므로 $\tau_C(p)$에서 출발해 $P_{C-S}$로 처음 돌아오는 통과는 $\tau_C(\nu_{\downarrow P_{C-S}}(p))$이고, 궤도 $O$가 $P_S$에 통째로 드는 것과 $\tau_C(O)$가 그런 것은 같은 조건이다. 따라서 셋째 등식이 성립한다.

**R1.** $D$에서 $\nu(c_o) = c_u$ 또는 $\nu(c_u) = c_o$라 하자. $D^-$에서는 같은 조건이 성립한다. $D^{\mathsf r}$과 $D^{\times}$에서는 두 조건이 서로 바뀐다. $\nu^{-1}(c_u) = c_o$이고 $\tau_C\nu\tau_C(c_u) = \tau_C(\nu(c_o)) = \tau_C(c_u) = c_o$이기 때문이다. 어느 것이든 $c$에 R1을 할 수 있고, 위의 세 등식에 의해 결과는 $D'^-$, $D'^{\mathsf r}$, $D'^{\times}$이다.

**R2.** $D$에서 $\varepsilon_a = -\varepsilon_b$, $\nu(a_o) = b_o$이고 $\nu(a_u) = b_u$ 또는 $\nu(b_u) = a_u$라 하자. 부호의 조건은 부호를 모두 바꾸어도 성립한다. $D^-$에서는 나머지도 그대로이다. $D^{\mathsf r}$에서는 $\nu^{-1}(b_o) = a_o$이고 $\nu^{-1}(b_u) = a_u$ 또는 $\nu^{-1}(a_u) = b_u$이므로 $a$와 $b$의 구실을 바꾸면 R2의 조건이다. $D^{\times}$에서 $\nu^\times = \tau_C\nu\tau_C$로 쓰면 $\nu^\times(a_u) = b_u$이고, $\nu^\times(a_o) = b_o$ 또는 $\nu^\times(b_o) = a_o$이다. 앞의 경우에는 그대로, 뒤의 경우에는 $a$와 $b$의 구실을 바꾸면 R2의 조건이다. 결과는 위의 세 등식에서 나온다.

**R3.** $D$에서 $c_1, c_2, c_3$에 꼴이 $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$인 R3을 하고, 쓰는 치환이 $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$라 하자.

$D^-$에서는 이웃의 조건이 그대로이고 부호의 두 등식은 양변에 $-1$을 곱한 것이므로 성립한다. 결과는 $(C, -\varepsilon, f\nu f, k) = D'^-$이다.

$D^{\mathsf r}$에서는 $\nu(x) = y$이면 $\nu^{-1}(y) = x$이므로 이웃의 조건이 $-\alpha, -\beta, -\gamma$로 성립하고, 부호의 두 등식도 양변에 $-1$을 곱한 것이다. 결과의 치환은 $f\nu^{-1}f = (f\nu f)^{-1}$이므로 결과는 $D'^{\mathsf r}$이다.

$D^{\times}$에서는 세 교차점을 $c'_1 = c_3$, $c'_2 = c_2$, $c'_3 = c_1$로 놓는다. $c'_i$의 통과를 $i'_o$, $i'_u$로 쓰면 $1'_o = 3_o$, $1'_u = 3_u$, $2'_o = 2_o$, $2'_u = 2_u$, $3'_o = 1_o$, $3'_u = 1_u$이다. $\gamma = 1$이면 $\nu(2_u) = 3_u$이므로 $\nu^\times(2'_o) = \tau_C(\nu(2_u)) = 3_o = 1'_o$이고, $\gamma = -1$이면 $\nu(3_u) = 2_u$이므로 $\nu^\times(1'_o) = 2'_o$이다. 곧 위 가닥의 쌍 $\{1'_o, 2'_o\}$는 $\alpha' = -\gamma$로 이웃한다. 같은 방법으로 $\beta = 1$이면 $\nu(1_u) = 3_o$이므로 $\nu^\times(3'_o) = \tau_C(\nu(1_u)) = 3_u = 1'_u$이고, $\beta = -1$이면 $\nu^\times(1'_u) = 3'_o$이므로 $\beta' = -\beta$이다. $\alpha = 1$이면 $\nu(1_o) = 2_o$이므로 $\nu^\times(3'_u) = 2'_u$이고, $\alpha = -1$이면 $\nu^\times(2'_u) = 3'_u$이므로 $\gamma' = -\alpha$이다. $D^{\times}$에서 $c'_1, c'_2, c'_3$의 부호는 $-\varepsilon_3, -\varepsilon_2, -\varepsilon_1$이다. 부호의 조건은
$$
\begin{aligned}
\alpha' \cdot (-\varepsilon_2) &= \gamma\varepsilon_2 = \beta\varepsilon_1 = \beta' \cdot (-\varepsilon_1), \\
\gamma' \cdot (-\varepsilon_2) &= \alpha\varepsilon_2 = \beta\varepsilon_3 = \beta' \cdot (-\varepsilon_3)
\end{aligned}
$$
으로 성립한다. 따라서 $D^{\times}$에서 R3을 할 수 있다. 이때 쓰는 치환은
$$
\begin{aligned}
f' &= (1'_o\ 2'_o)(1'_u\ 3'_o)(2'_u\ 3'_u) \\
&= (3_o\ 2_o)(3_u\ 1_o)(2_u\ 1_u) \\
&= \tau_C f \tau_C
\end{aligned}
$$
이고, $f'\nu^\times f' = \tau_C f\nu f\tau_C$이므로 결과는 $D'^{\times}$이다.

**(3)** $h$가 $D$에서 $E$로의 동형이면 같은 $h$가 $D^-$에서 $E^-$로, $D^{\mathsf r}$에서 $E^{\mathsf r}$로, $D^{\times}$에서 $E^{\times}$로의 동형이다. $\hat h$가 $\nu$, $\nu^{-1}$, $\tau_C$와 맞기 때문이다. 이것과 (2)에 의해, $D \sim E$를 주는 다이어그램의 열의 각 항을 거울상으로 바꾼 열은 $D^- \sim E^-$를 준다. 뒤집기와 모두 바꾸기도 같다. 거꾸로 $D^- \sim E^-$이면 방금 보인 것에 의해 $(D^-)^- \sim (E^-)^-$이고, (1)의 (ii)에 의해 이것은 $D \sim E$이다. 다른 둘도 같다.

**(4)** $\bigcirc$에는 교차점이 없으므로 $\bigcirc^- = \bigcirc^{\mathsf r} = \bigcirc^{\times} = \bigcirc$이다. $E = \bigcirc$로 두고 (3)을 쓴다.
:::

## 예시와 반례

:::example[세잎매듭의 거울상과 모두 바꾸기]
[[link-diagram-examples|오른손 세잎매듭]]의 다이어그램 $D$는 O1+ U2+ O3+ U1+ O2+ U3+입니다. $D^-$는 O1− U2− O3− U1− O2− U3−이고, $D^{\times}$는 U1− O2− U3− O1− U2− O3−입니다. $D^{\times}$의 코드를 $1_o$부터 읽으면 O1− U2− O3− U1− O2− U3−이므로 이 다이어그램에서는 $D^{\times} = D^-$입니다. 이것을 왼손 세잎매듭의 다이어그램이라 부릅니다.

$D^{\mathsf r}$은 거꾸로 읽은 U3+ O2+ U1+ O3+ U2+ O1+입니다. $1_o$부터 읽으면 O1+ U3+ O2+ U1+ O3+ U2+이고, 2와 3의 이름을 맞바꾸면 $D$의 코드입니다. 곧 $D^{\mathsf r}$은 $D$와 동형입니다.
:::

:::example[교차점 하나를 바꾸면 세잎매듭이 풀린다]
오른손 세잎매듭의 다이어그램에서 교차점 1만 바꾸면 U1− U2+ O3+ O1− O2+ U3+입니다. $1_o\ 2_o$와 $1_u\ 2_u$가 이어지고 두 부호가 반대이므로 R2로 1과 2를 지울 수 있습니다. 남은 O3+ U3+에 R1을 하면 $\bigcirc$입니다.

호프 연환 (O1+ U2+)(O2+ U1+)에서 1만 바꾸면 (U1− U2+)(O2+ O1−)입니다. $2_o\ 1_o$와 $1_u\ 2_u$가 이어지므로 R2를 해서 $\bigcirc\bigcirc$를 얻습니다.
:::

:::counterexample[거울상과 모두 바꾸기가 다른 다이어그램]
세잎매듭에서는 $D^-$와 $D^{\times}$가 같았지만 늘 그런 것은 아닙니다. (O1+)(U1+ O2+ U2+)의 거울상은 (O1−)(U1− O2− U2−)이고 모두 바꾼 것은 (U1−)(O1− U2− O2−)입니다. 통과가 하나뿐인 성분이 앞에서는 위 통과로, 뒤에서는 아래 통과로 되어 있습니다. 동형은 위 통과를 위 통과로 옮기므로 두 다이어그램은 동형이 아닙니다.
:::

:::counterexample[일부만 바꾸는 것은 움직임과 맞지 않는다]
(2)에서 모두 바꾸기를 교차점 하나 바꾸기로 고치면 거짓이 됩니다. (O1+ O2−)(U1+ U2−)에서는 R2로 $\bigcirc\bigcirc$를 얻습니다. 1만 바꾸면 (U1− O2−)(O1− U2−)이고, 이웃한 두 위 통과가 없으므로 R2를 할 수 없습니다. 이웃한 두 통과가 같은 교차점의 것도 아니어서 R1도 할 수 없습니다.
:::

## 확인 질문

:::check[8자 매듭에 세 조작을 하기]
8자 매듭의 다이어그램 O1− U2− O3+ U4+ O2− U1− O4+ U3+의 거울상, 뒤집은 것, 모두 바꾼 것의 코드를 적어 보세요.

**답.** 거울상은 O1+ U2+ O3− U4− O2+ U1+ O4− U3−입니다. 뒤집은 것은 U3+ O4+ U1− O2− U4+ O3+ U2− O1−입니다. 모두 바꾼 것은 U1+ O2+ U3− O4− U2+ O1+ U4− O3−입니다.
:::

:::check[왼손 세잎매듭을 풀 수 있다면]
왼손 세잎매듭의 다이어그램이 자명한 매듭 다이어그램이라고 가정하면 오른손 세잎매듭의 다이어그램은 어떻게 되나요?

**답.** 자명한 매듭 다이어그램이 됩니다. 왼손 세잎매듭의 다이어그램은 $D^-$이고, (4)에 의해 $(D^-)^- = D$도 자명한 매듭 다이어그램이기 때문입니다. 그래서 둘 가운데 하나가 풀리지 않는다는 것을 보이면 다른 하나도 풀리지 않습니다. 이것은 두 세잎매듭이 서로 동치인지와는 다른 물음입니다.
:::
