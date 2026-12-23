---
title: 다이어그램의 면
title_en: Faces of a Link Diagram
aliases: [면 치환, 교차점의 모서리, 변의 오른쪽 면, 변의 왼쪽 면, 다이어그램의 조각, faces of a diagram, face permutation of a diagram, corner of a crossing, connected pieces of a diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 교차점마다 둘레에 모서리가 네 개 있다고 보고, 변을 따라가다 교차점에서 시계 반대 방향의 다음 끝으로 꺾는 일을 치환으로 적는다. 그 치환의 궤도가 다이어그램의 면이다. 변마다 오른쪽 면과 왼쪽 면이 정해지고, 면은 저마다 한 조각 안에 있으며, 면의 개수는 거울상과 뒤집기와 교차점 바꾸기에서 변하지 않는다.
requires: [set, subset, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, cartesian-product, mathematical-induction, finite-set, number-of-elements-is-unique, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, graph, walk-and-path-in-a-graph, components-of-a-graph, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, mirror-reverse-crossing-change, unoriented-diagram-and-smoothing]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "1절, p. 5 (Figure 3 과 그 아래 문단); 5절, p. 16"
    checked: original
    note: "출처는 가상 매듭의 그림마다 카터 곡면이라는 닫힌 곡면을 만든다. 교차점과 변에 띠를 붙여 경계가 있는 곡면을 만들고, 경계의 성분마다 원판을 하나씩 붙인다. 이 항목의 면은 그 원판들을 자료로 적은 것에 해당한다. 출처는 16쪽에서 원판을 그 오른쪽에 원판이 있는 변으로 가리킨다. 이 항목은 곡면을 만들지 않고 치환의 궤도로 면을 정의하며, (1)–(6)을 치환만으로 증명한다. 끝의 번호와 α_D 는 '방향을 잊은 다이어그램과 풀기' 항목의 것을 그대로 쓴다. 치환의 궤도로 면을 정하는 방식은 그래프 이론 2 강의의 '회전계의 면'을 따랐다. 그 항목의 그래프에는 고리와 겹친 변이 없어서 다이어그램에 그대로 쓸 수 없으므로 여기서 따로 정의하고 증명한다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "7.3절, p. 21 (Lemma 26 의 앞뒤)"
    checked: original
    note: "출처는 곡면 위의 그림에서 그림의 가까운 둘레만 띠로 남기고 그 경계의 성분마다 원판을 붙인 곡면을 쓴다. 그 원판들이 이 항목의 면에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$, 통과의 집합 $P_C$와 통과 $c_o$, $c_u$, 동형과 함수 $\hat h$는 [[link-diagram|연환 다이어그램]]의 것이다. 그 항목에서처럼 통과 $p$를 변으로 볼 때는 $p$에서 나와 $\nu(p)$로 들어가는 길로 읽는다. $S_X$는 [[symmetric-group|대칭군]], 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

**끝.** 끝의 집합 $K_C$, 통과 $q \in P_C$로 들어오는 끝 $\operatorname{in}(q)$와 $q$에서 나가는 끝 $\operatorname{out}(q)$, 함수 $\alpha_D$는 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 것이다. 다시 적으면 다음과 같다. $K_C = C \times \{0, 1, 2, 3\}$이고 그 원소를 $D$의 **끝**이라 하며, $\operatorname{in}(q)$와 $\operatorname{out}(q)$는 다음 표의 값이다.

| 끝 | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
|---|---|---|
| $\operatorname{in}(c_u)$ | $(c, 0)$ | $(c, 0)$ |
| $\operatorname{out}(c_u)$ | $(c, 2)$ | $(c, 2)$ |
| $\operatorname{in}(c_o)$ | $(c, 3)$ | $(c, 1)$ |
| $\operatorname{out}(c_o)$ | $(c, 1)$ | $(c, 3)$ |

끝 $(c, 0), (c, 1), (c, 2), (c, 3)$은 $c$의 둘레를 시계 반대 방향으로 돌 때 이 차례로 나온다고 읽는다. 표의 열마다 $c$의 네 끝이 꼭 한 번씩 나오므로, $K_C$의 원소는 모두 $\operatorname{in}(q)$이거나 $\operatorname{out}(q)$이고 그런 $q$와 둘 가운데 어느 쪽인지는 하나로 정해진다. $\alpha_D : K_C \to K_C$는 변 $p$의 두 끝 $\operatorname{out}(p)$와 $\operatorname{in}(\nu(p))$를 모든 $p \in P_C$에서 맞바꾸는 함수이다. 이제 $\rho_D : K_C \to K_C$를 $\rho_D(c, i) = (c, i + 1)$로 정한다. 두 번째 자리의 수는 $4$로 나눈 나머지로 읽는다. 곧 $\rho_D(c, 3) = (c, 0)$이다.

**모서리와 면.** 끝 $(c, i)$와 끝 $(c, i + 1)$ 사이를 $c$의 **모서리** $(c, i)$라 한다. 곧 같은 원소 $(c, i) \in K_C$를 끝으로도, 그 끝에서 시계 반대 방향으로 바로 옆에 있는 모서리로도 읽는다. 함수
$$
\begin{aligned}
\varphi_D &= \alpha_D \circ \rho_D, \\
\varphi_D(c, i) &= \alpha_D(c, i + 1)
\end{aligned}
$$
을 $D$의 **면 치환**이라 하고, $\varphi_D$의 궤도를 $D$의 **면**(face)이라 한다. 모서리 $x \in K_C$가 든 면을 $\operatorname{fa}(x) = O_{\varphi_D}(x)$로 쓴다. 면의 개수는 $|\operatorname{Orb}(\varphi_D)|$이다. $C = \emptyset$이면 $K_C = \emptyset$이고 면은 없다.

**변의 두 쪽.** $p \in P_C$에 대하여
$$
\begin{aligned}
\operatorname{fr}(p) &= \operatorname{fa}(\operatorname{in}(\nu(p))), \\
\operatorname{fl}(p) &= \operatorname{fa}(\operatorname{out}(p))
\end{aligned}
$$
를 변 $p$의 **오른쪽 면**, **왼쪽 면**이라 한다. 둘은 같은 면일 수도 있다. 교차점 없는 원에는 오른쪽 면과 왼쪽 면을 정하지 않는다.

**조각.** $C \ne \emptyset$이라 하자. 통과 $p = (c, x)$에 대하여 $c$를 $p$의 교차점이라 부른다. $C$를 꼭짓점 집합으로 하고, 서로 다른 두 교차점 $c$, $d$에 대하여 $c$의 어떤 통과의 다음 통과가 $d$의 통과이거나 $d$의 어떤 통과의 다음 통과가 $c$의 통과일 때 $\{c, d\}$를 변으로 하는 [[graph|그래프]]를 $G_D$라 하자. $G_D$의 [[components-of-a-graph|연결 성분]]을 $D$의 **조각**(piece)이라 하고, 그 개수를 $\operatorname{pc}(D)$로 쓴다. 조각은 교차점의 집합이다. $C = \emptyset$이면 조각은 없다고 하고 $\operatorname{pc}(D) = 0$으로 둔다. 교차점 없는 원은 조각으로 세지 않는다.

다음이 성립한다.

1. (면 치환) $\alpha_D$, $\rho_D$, $\varphi_D$는 $K_C$의 치환이고, 모든 $x \in K_C$에서 $\alpha_D(\alpha_D(x)) = x$, $\alpha_D(x) \ne x$이다. 모서리마다 그것이 든 면이 꼭 하나 있고, 면의 개수는 $4|C|$ 이하이다. $C \ne \emptyset$이면 면이 하나 이상 있다.
2. (변의 두 쪽) $p \in P_C$이면
   $$
   \begin{aligned}
   \operatorname{fr}(p) &= \operatorname{fa}\bigl(\rho_D^{-1}(\operatorname{out}(p))\bigr), \\
   \operatorname{fl}(p) &= \operatorname{fa}\bigl(\rho_D^{-1}(\operatorname{in}(\nu(p)))\bigr)
   \end{aligned}
   $$
   이다. 따라서 끝 $y \in K_C$가 변 $p$의 끝이면, $\operatorname{fa}(y)$와 $\operatorname{fa}(\rho_D^{-1}(y))$ 가운데 하나는 $\operatorname{fr}(p)$이고 다른 하나는 $\operatorname{fl}(p)$이다.
3. (교차점의 둘레) $c \in C$이고 $a = \nu^{-1}(c_o)$, $b = \nu^{-1}(c_u)$가 $c$로 들어오는 두 변이라 하자. $c$에 닿는 변의 두 쪽은 다음 표의 모서리가 든 면이다.

   | 면 | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
   |---|---|---|
   | $\operatorname{fr}(a)$, $\operatorname{fl}(a)$ | $(c, 3)$, $(c, 2)$ | $(c, 1)$, $(c, 0)$ |
   | $\operatorname{fr}(b)$, $\operatorname{fl}(b)$ | $(c, 0)$, $(c, 3)$ | $(c, 0)$, $(c, 3)$ |
   | $\operatorname{fr}(c_o)$, $\operatorname{fl}(c_o)$ | $(c, 0)$, $(c, 1)$ | $(c, 2)$, $(c, 3)$ |
   | $\operatorname{fr}(c_u)$, $\operatorname{fl}(c_u)$ | $(c, 1)$, $(c, 2)$ | $(c, 1)$, $(c, 2)$ |
4. (조각과 면) $C \ne \emptyset$이라 하자.
   - (i) 한 면에 든 모서리들의 교차점은 모두 한 조각에 있다. 그 조각을 그 면이 **놓인** 조각이라 한다. 모든 조각에는 거기 놓인 면이 하나 이상 있다. 모든 $p \in P_C$에서 $\operatorname{fr}(p)$와 $\operatorname{fl}(p)$는 같은 조각에 놓여 있다.
   - (ii) $Y$가 집합이고 함수 $h : \operatorname{Orb}(\varphi_D) \to Y$가 모든 $p \in P_C$에서 $h(\operatorname{fr}(p)) = h(\operatorname{fl}(p))$를 만족하면, 같은 조각에 놓인 모든 면에서 $h$의 값이 같다.
   - (iii) $\nu$의 한 궤도에 든 통과들의 교차점은 모두 한 조각에 있고, $1 \le \operatorname{pc}(D) \le |\operatorname{Orb}(\nu)|$이다. 특히 $\nu$의 궤도가 하나뿐이면 $\operatorname{pc}(D) = 1$이다.
5. (동형) $h$가 $D$에서 $D'$으로의 동형이면, $(c, i)$를 $(h(c), i)$로 보내는 전단사 $K_C \to K_{C'}$은 $D$의 면을 $D'$의 면으로 옮기고, $h$는 $D$의 조각을 $D'$의 조각으로 옮긴다. 따라서 동형인 두 다이어그램은 면의 개수가 같고 조각의 개수가 같다.
6. (거울상, 뒤집기, 교차점 바꾸기) $S \subseteq C$라 하자. [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 $D^-$, $D^{\mathsf r}$, $D^{\times S}$는 모두 $D$와 면의 개수가 같고 조각이 같다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차와 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The set $K_C$ of ends, the ends $\operatorname{in}(q)$, $\operatorname{out}(q)$ of a pass $q$ and the function $\alpha_D$ are those of the entry on unoriented diagrams and smoothings; we recall them. The ends are the elements of $K_C = C \times \{0,1,2,3\}$; at each crossing the four ends are read counterclockwise, with $\operatorname{in}(c_u) = (c,0)$, $\operatorname{out}(c_u) = (c,2)$, and $\operatorname{in}(c_o), \operatorname{out}(c_o)$ equal to $(c,3), (c,1)$ if $\varepsilon_c = 1$ and to $(c,1), (c,3)$ if $\varepsilon_c = -1$. The function $\alpha_D$ interchanges the two ends $\operatorname{out}(p)$, $\operatorname{in}(\nu(p))$ of every edge $p$. Let $\rho_D(c,i) = (c,i+1)$, the index being read modulo $4$. The element $(c,i)$ is also read as the corner between the ends $(c,i)$ and $(c,i+1)$. The faces of $D$ are the orbits of $\varphi_D = \alpha_D \circ \rho_D$; the face containing the corner $x$ is $\operatorname{fa}(x)$. The right and left faces of an edge $p$ are $\operatorname{fr}(p) = \operatorname{fa}(\operatorname{in}(\nu(p)))$ and $\operatorname{fl}(p) = \operatorname{fa}(\operatorname{out}(p))$. The pieces of $D$ are the connected components of the graph on $C$ joining distinct crossings that carry consecutive passes; their number is $\operatorname{pc}(D)$, with $\operatorname{pc}(D) = 0$ if $C = \emptyset$. Circles without crossings have no faces and are not pieces.

1. $\alpha_D$, $\rho_D$, $\varphi_D$ are permutations of $K_C$, and $\alpha_D$ is an involution without fixed points. Every corner lies in exactly one face; there are at most $4|C|$ faces, and at least one if $C \ne \emptyset$.
2. $\operatorname{fr}(p) = \operatorname{fa}(\rho_D^{-1}(\operatorname{out}(p)))$ and $\operatorname{fl}(p) = \operatorname{fa}(\rho_D^{-1}(\operatorname{in}(\nu(p))))$. Hence for an end $y$ of $p$, one of $\operatorname{fa}(y)$, $\operatorname{fa}(\rho_D^{-1}(y))$ is $\operatorname{fr}(p)$ and the other is $\operatorname{fl}(p)$.
3. The two sides of the four edges at a crossing are the faces of the corners listed in the table.
4. Let $C \ne \emptyset$. (i) The corners of a face lie at crossings of one piece; every piece carries a face; $\operatorname{fr}(p)$ and $\operatorname{fl}(p)$ lie on the same piece. (ii) A function $h$ on the set of faces with $h(\operatorname{fr}(p)) = h(\operatorname{fl}(p))$ for all $p$ is constant on the faces of each piece. (iii) The passes of one orbit of $\nu$ lie at crossings of one piece, and $1 \le \operatorname{pc}(D) \le |\operatorname{Orb}(\nu)|$; in particular $\operatorname{pc}(D) = 1$ if $\nu$ has a single orbit.
5. An isomorphism carries faces to faces and pieces to pieces, so isomorphic diagrams have equally many faces and equally many pieces.
6. $D^-$, $D^{\mathsf r}$ and $D^{\times S}$ have the same number of faces as $D$ and the same pieces.
:::

## 직관

종이에 그린 매듭의 그림을 색칠 공부의 밑그림으로 봅시다. 끈은 종이를 몇 구역으로 나눕니다. 세잎매듭의 그림이라면 가운데의 세모, 그 둘레의 꽃잎 셋, 바깥까지 모두 다섯 구역입니다. 이 구역을 그림 없이 찾는 것이 이 항목의 일입니다.

한 구역 안에 들어가 벽을 왼손으로 짚고 걷는다고 합시다. 벽은 끈의 한 토막이고, 교차점에 이르면 바로 옆의 토막으로 꺾어 계속 짚어 갑니다. 이렇게 걸으면 언젠가 처음 자리로 돌아오고, 그동안 지난 구석이 그 구역의 구석 전부입니다. 그림이 있어야만 이렇게 걸을 수 있는 것은 아닙니다. 토막의 한쪽 끝에서 다른 쪽 끝으로 가는 규칙 $\alpha_D$와, 교차점의 둘레에서 바로 옆의 끝으로 옮기는 규칙 $\rho_D$만 있으면 됩니다. $\varphi_D$는 "옆의 끝으로 옮기고 그 토막을 따라간다"는 한 걸음이고, 그 궤도가 한 바퀴입니다.

둘레의 차례는 부호가 알려 줍니다. 아래 가닥이 남쪽에서 들어와 북쪽으로 나간다고 합시다. 남쪽을 $0$번으로 하고 시계 반대 방향으로 돌면 동쪽이 $1$, 북쪽이 $2$, 서쪽이 $3$입니다. 부호가 $+$이면 위 가닥은 서쪽에서 들어와 동쪽으로 나가고, $-$이면 동쪽에서 들어와 서쪽으로 나갑니다. 끝의 표는 이것을 옮겨 적은 것입니다.

변 $p$가 교차점에서 나갈 때, 나가는 방향을 바라보고 서면 왼쪽은 시계 반대 방향 쪽입니다. 그래서 왼쪽 면은 끝 $\operatorname{out}(p)$와 그다음 끝 사이의 모서리가 든 면입니다. 변의 다른 끝에서는 들어오는 사람과 마주 보게 되므로 같은 자리의 모서리가 오른쪽 면에 듭니다.

구역의 그림과 두 가지가 다릅니다. 첫째, 떨어져 있는 두 매듭을 나란히 그리면 바깥 구역은 하나이지만, 이 항목은 조각마다 그 바깥을 따로 셉니다. 자료에는 두 조각이 서로 어디에 놓였는지가 적혀 있지 않기 때문입니다. 둘째, 교차점 없는 원은 구역을 나누지만 이 항목은 거기서 면을 만들지 않습니다. 또 평면에 그릴 수 없는 자료에도 이 뜻의 면은 있습니다(아래의 가상 호프 연환). 면과 그림의 구역이 맞는다는 것은 여기서 증명하지 않으며, 아래의 증명은 치환만으로 되어 있습니다.

## 증명

:::idea
(2)는 $\varphi_D$를 한 걸음 써 보는 것이고, (3)은 (2)를 끝의 표에 넣은 것이다. (4)의 (ii)는 한 교차점의 네 모서리가 끝을 하나씩 사이에 두고 이웃한다는 것과, 변의 두 쪽이 변의 두 끝에서 모두 보인다는 것에서 나온다. (5)와 (6)은 면 치환이 전단사로 옮겨지거나 뒤집힌다는 것을 확인한다.
:::

:::hint
$\varphi_D(\rho_D^{-1}(y))$가 무엇인지 계산해 보세요.
:::

:::hint
(4)의 (ii)에서는 모서리 $x$에 $h(\operatorname{fa}(x))$를 대응시키는 함수가 한 교차점의 네 모서리에서 같은 값임을 먼저 보입니다.
:::

:::hint
(6)의 거울상에서는 끝의 번호 $i$를 $-i$로 바꾸는 전단사를 생각합니다. 시계 방향과 반대 방향이 바뀌므로 $\rho_D$는 $\rho_D^{-1}$로 옮겨집니다.
:::

:::proof
$D$가 정해져 있으므로 $\alpha$, $\rho$, $\varphi$로 줄여 쓴다. $C = \emptyset$이면 $K_C = \emptyset$, $P_C = \emptyset$이고 (1), (2), (3), (5), (6)은 분명하다. 아래에서 $C \ne \emptyset$이라 하자.

**(1)** $K_C$의 원소마다 그것을 끝으로 갖는 변이 꼭 하나 있다. $\operatorname{out}(p)$는 변 $p$의 끝이고, $\operatorname{in}(q)$는 변 $\nu^{-1}(q)$의 끝이며, $\operatorname{in}$과 $\operatorname{out}$의 값은 서로 겹치지 않기 때문이다. 변 $p$의 두 끝은 $\operatorname{out}(p) \ne \operatorname{in}(\nu(p))$이다. 따라서 $\alpha$는 잘 정해지고 $\alpha(\alpha(x)) = x$, $\alpha(x) \ne x$이며, $\alpha$는 자기 자신을 역함수로 갖는 치환이다. $\rho$는 $(c, i)$를 $(c, i - 1)$로 보내는 함수를 역함수로 갖는 치환이고, $\varphi$는 두 치환의 합성이다. [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $\operatorname{Orb}(\varphi)$는 $K_C$의 분할이므로 모서리마다 그것이 든 면이 꼭 하나이다. 같은 항목의 (7)에 의해 면의 개수는 $|K_C| = 4|C|$ 이하이다. $C \ne \emptyset$이면 $K_C \ne \emptyset$이므로 면이 있다.

**(2)** 아래에서 $\operatorname{fa}(\varphi(x)) = \operatorname{fa}(x)$를 거듭 쓴다. 이것은 치환의 궤도의 (2)이다. $x = \rho^{-1}(\operatorname{out}(p))$이면 $\varphi(x) = \alpha(\operatorname{out}(p)) = \operatorname{in}(\nu(p))$이므로 $\operatorname{fa}(x) = \operatorname{fa}(\operatorname{in}(\nu(p))) = \operatorname{fr}(p)$이다. $x = \rho^{-1}(\operatorname{in}(\nu(p)))$이면 $\varphi(x) = \alpha(\operatorname{in}(\nu(p))) = \operatorname{out}(p)$이므로 $\operatorname{fa}(x) = \operatorname{fl}(p)$이다. 끝 $y$에 관한 말은 $y = \operatorname{out}(p)$인 경우와 $y = \operatorname{in}(\nu(p))$인 경우에 정의와 이 두 등식을 함께 적은 것이다.

**(3)** $\operatorname{in}(\nu(a)) = \operatorname{in}(c_o)$이고 $\operatorname{in}(\nu(b)) = \operatorname{in}(c_u)$이다. 정의와 (2)에 의해 다음 여덟 등식이 성립한다.
$$
\begin{aligned}
\operatorname{fr}(a) &= \operatorname{fa}(\operatorname{in}(c_o)), \\
\operatorname{fl}(a) &= \operatorname{fa}(\rho^{-1}(\operatorname{in}(c_o))), \\
\operatorname{fr}(b) &= \operatorname{fa}(\operatorname{in}(c_u)), \\
\operatorname{fl}(b) &= \operatorname{fa}(\rho^{-1}(\operatorname{in}(c_u))), \\
\operatorname{fr}(c_o) &= \operatorname{fa}(\rho^{-1}(\operatorname{out}(c_o))), \\
\operatorname{fl}(c_o) &= \operatorname{fa}(\operatorname{out}(c_o)), \\
\operatorname{fr}(c_u) &= \operatorname{fa}(\rho^{-1}(\operatorname{out}(c_u))), \\
\operatorname{fl}(c_u) &= \operatorname{fa}(\operatorname{out}(c_u))
\end{aligned}
$$
끝의 표에서 값을 넣는다. $\varepsilon_c = 1$이면 $\operatorname{in}(c_o)$, $\operatorname{in}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$의 번호가 차례로 $3, 0, 1, 2$이고 $\rho^{-1}$을 하면 $2, 3, 0, 1$이다. $\varepsilon_c = -1$이면 차례로 $1, 0, 3, 2$이고 $\rho^{-1}$을 하면 $0, 3, 2, 1$이다. 이것이 표의 값이다.

**(4)** (i) 변 $p$의 두 끝의 교차점은 $p$의 교차점과 $\nu(p)$의 교차점이다. 둘은 같거나 $G_D$에서 인접하므로 같은 조각에 있다. 따라서 $\alpha(x)$의 교차점과 $x$의 교차점은 언제나 같은 조각에 있다. $\rho$는 교차점을 바꾸지 않으므로 $\varphi(x)$의 교차점과 $x$의 교차점도 같은 조각에 있다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)에 의해 $\operatorname{fa}(x) = \{\varphi^n(x) : n \ge 0\}$이고, $n$에 대한 귀납법으로 $\varphi^n(x)$의 교차점은 모두 $x$의 교차점과 같은 조각에 있다. 조각은 공집합이 아니므로 교차점 $c$를 갖고, $\operatorname{fa}(c, 0)$은 그 조각에 놓인 면이다. $\operatorname{fr}(p)$에는 $\nu(p)$의 교차점의 모서리 $\operatorname{in}(\nu(p))$가, $\operatorname{fl}(p)$에는 $p$의 교차점의 모서리 $\operatorname{out}(p)$가 들어 있고, 두 교차점은 같은 조각에 있다.

(ii) $x \in K_C$에 대하여 $H(x) = h(\operatorname{fa}(x))$로 두자. $y$가 끝이고 $p$가 $y$를 끝으로 갖는 변이면, (2)에 의해 $\operatorname{fa}(y)$와 $\operatorname{fa}(\rho^{-1}(y))$는 $\operatorname{fr}(p)$와 $\operatorname{fl}(p)$이고, 가정에 의해 $H(y) = H(\rho^{-1}(y))$이다. $y = (c, 1), (c, 2), (c, 3)$에 이것을 쓰면 $H$는 한 교차점 $c$의 네 모서리에서 같은 값이다. 이 값을 $\bar H(c)$라 하자. 변 $p$에 대하여 $p$의 교차점을 $c$, $\nu(p)$의 교차점을 $d$라 하면 $\operatorname{fl}(p) = \operatorname{fa}(\operatorname{out}(p))$, $\operatorname{fr}(p) = \operatorname{fa}(\operatorname{in}(\nu(p)))$이므로
$$
\begin{aligned}
\bar H(c) &= H(\operatorname{out}(p)) = h(\operatorname{fl}(p)) \\
&= h(\operatorname{fr}(p)) = H(\operatorname{in}(\nu(p))) \\
&= \bar H(d)
\end{aligned}
$$
이다. 곧 $G_D$에서 인접한 두 교차점에서 $\bar H$의 값이 같다. 같은 조각의 두 교차점 사이에는 $G_D$의 [[walk-and-path-in-a-graph|걸음]]이 있으므로, 걸음의 길이에 대한 귀납법으로 한 조각의 모든 교차점에서 $\bar H$의 값이 같다. 한 조각에 놓인 면은 그 조각의 교차점의 모서리를 갖는다. 따라서 그 면들에서 $h$의 값이 모두 같다.

(iii) (i)에서 본 대로 $p$의 교차점과 $\nu(p)$의 교차점은 같은 조각에 있다. $\nu$의 궤도는 $\{\nu^n(p) : n \ge 0\}$ 꼴이므로 귀납법으로 한 궤도에 든 통과들의 교차점은 한 조각에 있다. $\nu$의 궤도에 그 조각을 대응시키는 함수는 전사이다. 조각에 든 교차점 $c$를 잡으면 $c_o$의 궤도가 그 조각으로 가기 때문이다. 따라서 $\operatorname{pc}(D) \le |\operatorname{Orb}(\nu)|$이다. $C \ne \emptyset$이므로 [[components-of-a-graph|연결 성분]]의 (2)에 의해 $\operatorname{pc}(D) \ge 1$이다.

**(5)와 (6)에 쓸 사실.** $\mu : K \to K'$이 유한집합 사이의 전단사이고 $\sigma \in S_K$, $\sigma' \in S_{K'}$이 $\sigma' \circ \mu = \mu \circ \sigma$를 만족하면, 모든 $n \ge 0$에서 $\sigma'^n(\mu(x)) = \mu(\sigma^n(x))$이므로 $O_{\sigma'}(\mu(x)) = \mu(O_\sigma(x))$이다. 따라서 $O$에 $\mu(O)$를 대응시키는 함수는 $\operatorname{Orb}(\sigma)$에서 $\operatorname{Orb}(\sigma')$으로의 전단사이고 두 치환의 궤도의 개수는 같다. 이것을 (†)라 하자.

**(5)** $\mu(c, i) = (h(c), i)$라 하자. $\varepsilon'_{h(c)} = \varepsilon_c$이므로 끝의 표에서 $\mu(\operatorname{in}(q)) = \operatorname{in}(\hat h(q))$, $\mu(\operatorname{out}(q)) = \operatorname{out}(\hat h(q))$이다. $\nu' \hat h = \hat h \nu$이므로 $\mu$는 변 $p$의 두 끝을 변 $\hat h(p)$의 두 끝으로 옮긴다. 곧 $\alpha_{D'} \mu = \mu \alpha_D$이다. $\rho_{D'}\mu = \mu\rho_D$는 분명하므로 $\varphi_{D'}\mu = \mu\varphi_D$이고, (†)에 의해 $\mu$는 면을 면으로 옮기며 면의 개수가 같다. $c$의 통과 $p$에 대하여 $\nu(p)$가 $d$의 통과인 것은 정확히 $\nu'(\hat h(p))$가 $h(d)$의 통과일 때이므로, $h$는 $G_D$에서 $G_{D'}$으로의 전단사이고 인접한 것을 인접한 것으로, 인접하지 않은 것을 인접하지 않은 것으로 옮긴다. 따라서 $G_D$의 걸음과 $G_{D'}$의 걸음이 $h$로 맞대응하고, $h$는 연결 성분을 연결 성분으로 옮긴다.

**(6)** 세 다이어그램의 교차점의 집합은 모두 $C$이다. 먼저 조각을 본다. $D^-$의 치환은 $\nu$이므로 $G_{D^-} = G_D$이다. $D^{\mathsf r}$의 치환은 $\nu^{-1}$이고, $\nu^{-1}(q) = p$인 것과 $\nu(p) = q$인 것은 같으며 그래프의 정의가 $c$와 $d$에 대칭이므로 $G_{D^{\mathsf r}} = G_D$이다. $D^{\times S}$의 치환은 $\tau_S\nu\tau_S$이고, $\tau_S$는 통과의 교차점을 바꾸지 않으므로 $c$의 어떤 통과의 다음 통과가 $d$의 통과라는 조건이 두 다이어그램에서 같다. 따라서 $G_{D^{\times S}} = G_D$이다.

이제 면의 개수를 본다. 다른 다이어그램의 끝과 함수에는 그 다이어그램의 표지를 붙여 쓴다.

*거울상.* $\kappa(c, i) = (c, -i)$라 하자. $\kappa$는 $(c, 0)$과 $(c, 2)$를 그대로 두고 $(c, 1)$과 $(c, 3)$을 맞바꾸는 $K_C$의 치환이고 $\kappa\kappa$는 항등함수이다. $D^-$에서는 모든 부호가 반대이므로 끝의 표의 두 열을 견주면 $\operatorname{in}^-(q) = \kappa(\operatorname{in}(q))$, $\operatorname{out}^-(q) = \kappa(\operatorname{out}(q))$이다. 치환 $\nu$는 그대로이므로 $\alpha^- = \kappa\alpha\kappa$이다. 또 $\kappa\rho = \rho^{-1}\kappa$이다. 따라서
$$
\begin{aligned}
\varphi^- &= \kappa\alpha\kappa\rho = \kappa\alpha\rho^{-1}\kappa, \\
\varphi^{-1} &= \rho^{-1}\alpha
\end{aligned}
$$
이고, $\mu = \kappa\alpha$로 두면
$$
\begin{aligned}
\varphi^-\mu &= \kappa\alpha\rho^{-1}\kappa\kappa\alpha \\
&= \kappa\alpha\rho^{-1}\alpha = \mu\varphi^{-1}
\end{aligned}
$$
이다. (†)에 의해 $\varphi^-$와 $\varphi^{-1}$의 궤도의 개수가 같고, 치환의 궤도의 (3)에 의해 $\varphi^{-1}$의 궤도는 $\varphi$의 궤도이다.

*뒤집기.* $\theta = \rho\rho$, 곧 $\theta(c, i) = (c, i + 2)$라 하자. 끝의 표의 두 열 모두에서 $\theta$는 $\operatorname{in}(q)$와 $\operatorname{out}(q)$를 맞바꾼다. $D^{\mathsf r}$의 부호는 $D$와 같으므로 끝의 표도 같다. $\alpha^{\mathsf r}$은 $q \in P_C$마다 $\operatorname{out}(q)$와 $\operatorname{in}(\nu^{-1}(q))$를 맞바꾸고, $p = \nu^{-1}(q)$로 두면
$$
\begin{aligned}
&\theta(\alpha(\theta(\operatorname{out}(q)))) \\
&\quad = \theta(\alpha(\operatorname{in}(\nu(p)))) \\
&\quad = \theta(\operatorname{out}(p)) \\
&\quad = \operatorname{in}(p) = \alpha^{\mathsf r}(\operatorname{out}(q))
\end{aligned}
$$
이다. $\theta\alpha\theta$와 $\alpha^{\mathsf r}$은 모두 두 번 하면 항등함수인 치환이고 $\operatorname{out}(q)$ 꼴의 끝에서 값이 같으므로, 그 값인 $\operatorname{in}(p)$ 꼴의 끝에서도 값이 같다. 곧 $\alpha^{\mathsf r} = \theta\alpha\theta$이다. $\theta$와 $\rho$는 순서를 바꾸어 합성해도 같으므로 $\varphi^{\mathsf r} = \theta\alpha\theta\rho = \theta\varphi\theta$이고, $\theta\theta$가 항등함수이므로 $\varphi^{\mathsf r}\theta = \theta\varphi$이다. (†)에 의해 궤도의 개수가 같다.

*교차점 바꾸기.* $\mu : K_C \to K_C$를 $c \notin S$이면 $\mu(c, i) = (c, i)$, $c \in S$이면 $\mu(c, i) = (c, i + \varepsilon_c)$로 정한다. $\mu$는 치환이고 $\mu\rho = \rho\mu$이다. 모든 $q \in P_C$에서
$$
\begin{aligned}
\mu(\operatorname{in}(q)) &= \operatorname{in}^{\times S}(\tau_S(q)), \\
\mu(\operatorname{out}(q)) &= \operatorname{out}^{\times S}(\tau_S(q))
\end{aligned}
$$
임을 보인다. $q$의 교차점 $c$가 $S$에 없으면 분명하다. $c \in S$이면 $c$의 부호는 $D^{\times S}$에서 $-\varepsilon_c$이다. $\varepsilon_c = 1$이면 $D$에서 $\operatorname{in}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{in}(c_o)$의 번호가 $0, 1, 2, 3$이고, 부호가 $-1$인 $D^{\times S}$에서 $\operatorname{in}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{in}(c_u)$의 번호가 $1, 2, 3, 0$이다. 뒤의 번호는 앞의 번호에 $1$을 더한 것이다. $\varepsilon_c = -1$이면 $D$에서 $\operatorname{in}(c_u)$, $\operatorname{in}(c_o)$, $\operatorname{out}(c_u)$, $\operatorname{out}(c_o)$의 번호가 $0, 1, 2, 3$이고, 부호가 $1$인 $D^{\times S}$에서 $\operatorname{in}(c_o)$, $\operatorname{in}(c_u)$, $\operatorname{out}(c_o)$, $\operatorname{out}(c_u)$의 번호가 $3, 0, 1, 2$이다. 뒤의 번호는 앞의 번호에서 $1$을 뺀 것이다. 이로써 두 등식이 나온다. $D^{\times S}$의 치환을 $\nu' = \tau_S\nu\tau_S$라 하면 변 $\tau_S(p)$의 두 끝은 $\operatorname{out}^{\times S}(\tau_S(p)) = \mu(\operatorname{out}(p))$와 $\operatorname{in}^{\times S}(\nu'(\tau_S(p))) = \operatorname{in}^{\times S}(\tau_S(\nu(p))) = \mu(\operatorname{in}(\nu(p)))$이다. 따라서 $\alpha^{\times S}\mu = \mu\alpha$이고 $\varphi^{\times S}\mu = \alpha^{\times S}\mu\rho = \mu\varphi$이다. (†)에 의해 궤도의 개수가 같다.
:::

## 예시와 반례

:::example[오른손 세잎매듭의 다섯 면]
[[link-diagram-examples|오른손 세잎매듭]]의 다이어그램 O1+ U2+ O3+ U1+ O2+ U3+에서는 부호가 모두 $1$이므로 위 통과에서 나가는 끝이 $1$번, 아래 통과로 들어오는 끝이 $0$번, 아래 통과에서 나가는 끝이 $2$번, 위 통과로 들어오는 끝이 $3$번입니다. $\alpha_D$가 맞바꾸는 쌍은 다음 여섯입니다.

| 변 | 두 끝 |
|---|---|
| $1_o$에서 $2_u$로 | $(1, 1)$, $(2, 0)$ |
| $2_u$에서 $3_o$로 | $(2, 2)$, $(3, 3)$ |
| $3_o$에서 $1_u$로 | $(3, 1)$, $(1, 0)$ |
| $1_u$에서 $2_o$로 | $(1, 2)$, $(2, 3)$ |
| $2_o$에서 $3_u$로 | $(2, 1)$, $(3, 0)$ |
| $3_u$에서 $1_o$로 | $(3, 2)$, $(1, 3)$ |

모서리 $(1, 0)$에서 시작합니다. 옆의 끝은 $(1, 1)$이고 그 변의 다른 끝은 $(2, 0)$입니다. 다시 $(2, 1)$을 거쳐 $(3, 0)$, $(3, 1)$을 거쳐 $(1, 0)$으로 돌아옵니다. 다른 모서리에서도 이렇게 하면 면은 다음 다섯입니다.

- $\{(1, 0), (2, 0), (3, 0)\}$
- $\{(1, 2), (3, 2), (2, 2)\}$
- $\{(1, 1), (2, 3)\}$, $\{(2, 1), (3, 3)\}$, $\{(3, 1), (1, 3)\}$

그림에서 앞의 둘은 가운데의 세모와 바깥이고, 뒤의 셋은 꽃잎입니다. 조각은 하나입니다.
:::

:::example[교차점이 하나인 고리]
O1+ U1+에서 $\alpha_D$는 $(1, 1)$과 $(1, 0)$을, $(1, 2)$와 $(1, 3)$을 맞바꿉니다. $\varphi_D$는 $(1, 0)$과 $(1, 2)$를 각각 그대로 두고 $(1, 1)$과 $(1, 3)$을 맞바꿉니다. 면은 $\{(1, 0)\}$, $\{(1, 2)\}$, $\{(1, 1), (1, 3)\}$의 셋입니다. 숫자 8처럼 한 번 꼬인 끈이 종이를 두 고리의 안쪽과 바깥, 이렇게 세 구역으로 나누는 것과 맞습니다. 마주 보는 두 모서리 $(1, 1)$과 $(1, 3)$이 같은 면에 들어 있습니다.

O1+ U1+에서는 변 $1_o$의 다음 통과가 같은 교차점의 것이므로 $G_D$에는 변이 없고 꼭짓점이 하나뿐입니다. 조각은 $\{1\}$ 하나입니다.
:::

:::example[떨어져 있는 두 세잎매듭의 열 면]
(O1+ U2+ O3+ U1+ O2+ U3+)(O4+ U5+ O6+ U4+ O5+ U6+)에서는 앞의 괄호에 든 교차점과 뒤의 괄호에 든 교차점이 $G_D$에서 이어지지 않습니다. 조각은 $\{1, 2, 3\}$과 $\{4, 5, 6\}$의 둘이고, 조각마다 면이 다섯씩 놓여 면은 모두 열입니다. 두 매듭을 종이에 나란히 그리면 구역은 아홉입니다. 바깥 구역을 두 매듭이 함께 쓰기 때문입니다. 면을 셀 때는 이것을 조각마다 하나씩 셉니다.
:::

:::counterexample[오른쪽 면과 왼쪽 면이 같은 변]
가상 호프 연환 (O1+)(U1+)에서는 $\nu(1_o) = 1_o$, $\nu(1_u) = 1_u$이므로 $\alpha_D$가 $(1, 1)$과 $(1, 3)$을, $(1, 2)$와 $(1, 0)$을 맞바꿉니다. $\varphi_D$는 $(1, 0)$, $(1, 3)$, $(1, 2)$, $(1, 1)$을 이 차례로 한 바퀴 돌립니다. 면은 하나뿐이고, 두 변 모두 오른쪽 면과 왼쪽 면이 같습니다. 그래서 (2)와 (3)에서 서로 다른 모서리로 적힌 두 면을 다른 면으로 넘겨짚으면 안 됩니다.
:::

:::counterexample[성분이 둘이고 조각이 하나인 호프 연환]
호프 연환 (O1+ U2+)(O2+ U1+)의 성분은 둘이지만 조각은 하나입니다. 통과 $1_o$의 다음 통과가 $2_u$이므로 교차점 1과 2가 이어져 있습니다. (4)의 (iii)의 부등식 $\operatorname{pc}(D) \le |\operatorname{Orb}(\nu)|$에서 두 쪽이 다른 예입니다.
:::

## 확인 질문

:::check[부호가 음수인 고리의 면]
O1− U1−의 면을 구해 보세요.

**답.** 부호가 $-1$이므로 $\operatorname{out}(1_o) = (1, 3)$, $\operatorname{in}(1_u) = (1, 0)$, $\operatorname{out}(1_u) = (1, 2)$, $\operatorname{in}(1_o) = (1, 1)$입니다. $\alpha_D$는 $(1, 3)$과 $(1, 0)$을, $(1, 2)$와 $(1, 1)$을 맞바꿉니다. $\varphi_D(1, 0) = \alpha_D(1, 1) = (1, 2)$이고 $\varphi_D(1, 2) = \alpha_D(1, 3) = (1, 0)$이며, $\varphi_D(1, 1) = \alpha_D(1, 2) = (1, 1)$, $\varphi_D(1, 3) = \alpha_D(1, 0) = (1, 3)$입니다. 면은 $\{(1, 0), (1, 2)\}$, $\{(1, 1)\}$, $\{(1, 3)\}$의 셋입니다. 이 다이어그램은 O1+ U1+의 거울상이므로 면의 개수가 같은 것은 (6)에서도 나옵니다.
:::

:::check[호프 연환에서 변의 두 쪽]
호프 연환 (O1+ U2+)(O2+ U1+)에서 변 $1_o$의 오른쪽 면과 왼쪽 면에 든 모서리를 모두 적어 보세요.

**답.** $\alpha_D$가 맞바꾸는 쌍은 $(1, 1)$과 $(2, 0)$, $(2, 2)$와 $(1, 3)$, $(2, 1)$과 $(1, 0)$, $(1, 2)$와 $(2, 3)$입니다. 오른쪽 면은 $\operatorname{fa}(\operatorname{in}(2_u)) = \operatorname{fa}(2, 0)$입니다. $\varphi_D(2, 0) = \alpha_D(2, 1) = (1, 0)$이고 $\varphi_D(1, 0) = \alpha_D(1, 1) = (2, 0)$이므로 $\{(1, 0), (2, 0)\}$입니다. 왼쪽 면은 $\operatorname{fa}(\operatorname{out}(1_o)) = \operatorname{fa}(1, 1)$이고, $\varphi_D(1, 1) = \alpha_D(1, 2) = (2, 3)$, $\varphi_D(2, 3) = \alpha_D(2, 0) = (1, 1)$이므로 $\{(1, 1), (2, 3)\}$입니다.
:::

:::check[교차점 하나만 바꾸면]
오른손 세잎매듭의 다이어그램에서 교차점 1만 바꾼 다이어그램은 U1− U2+ O3+ O1− O2+ U3+입니다. 면은 몇 개인가요?

**답.** 다섯입니다. (6)은 $S$가 무엇이든 성립하므로 $S = \{1\}$일 때도 면의 개수가 그대로입니다. 교차점을 바꾸는 것은 위아래만 바꾸는 일이라 끈이 종이를 나누는 모양은 변하지 않습니다.
:::
