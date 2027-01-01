---
title: 라이데마이스터 움직임
title_en: Reidemeister Moves
aliases: [첫 번째 움직임, 두 번째 움직임, 세 번째 움직임, 라이데마이스터 이동, first Reidemeister move, second Reidemeister move, third Reidemeister move, moves on Gauss diagrams]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램을 고치는 세 움직임을 자료의 조건으로 정의한다. 첫째는 꼬인 고리 하나를, 둘째는 겹친 두 가닥의 교차점 둘을 지우고, 셋째는 세 가닥이 만드는 세모에서 통과의 차례를 뒤집는다. 세 움직임 모두 성분의 수를 바꾸지 않는다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, number-of-elements-is-unique, prime-number, well-ordering-principle, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, cycle-permutation, link-diagram, link-diagram-examples, deleting-passes]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.3, pp. 3–4; Figure 5, p. 4; Figure 6, p. 4"
    checked: original
    note: "출처의 Figure 6 은 가우스 다이어그램의 움직임이다. 첫 줄(첫 번째 움직임)은 원 위에서 꼬리와 머리가 이웃한 화살을, 가운데 줄(두 번째 움직임)은 부호가 ε, −ε 이고 꼬리끼리, 머리끼리 이웃한 두 화살을 지운다. 두 화살이 나란한 것과 엇갈린 것의 두 꼴이 이 항목의 R2에서 ν(a_u) = b_u 인 경우와 ν(b_u) = a_u 인 경우이다. 셋째 줄은 세 번째 움직임 여덟 가운데 둘만 그린다. R3의 조건을 α, β, γ 와 부호의 등식으로 적은 것과 (1)–(4)는 이 사이트가 썼다. 반례 '위 통과 둘의 차례만 바꾸기' 는 Figure 5 의 금지된 움직임을 자료로 적은 것이다."
  - ref: polyak-reidemeister-moves
    loc: "Figure 2, Figure 3, p. 2; Figure 4, p. 3"
    checked: original
    note: "방향이 있는 라이데마이스터 움직임은 출처에서 Ω1a–Ω1d, Ω2a–Ω2d, Ω3a–Ω3h 이다. R1은 통과의 차례 둘과 부호 둘로 넷, R2는 부호 둘과 아래 통과의 차례 둘로 넷이다. R3의 16가지 (α, β, γ; ε_1, ε_2, ε_3)를 그림 Figure 4 와 견주면 뒤집은 것끼리 짝을 이루어 여덟 움직임과 하나씩 맞는다. 짝마다 하나를 적으면 Ω3a (1, −1, 1; 1, −1, 1), Ω3b (1, 1, 1; 1, 1, 1), Ω3c (1, −1, −1; −1, −1, 1), Ω3d (1, −1, −1; 1, 1, −1), Ω3e (1, 1, −1; −1, 1, 1), Ω3f (1, 1, −1; 1, −1, −1), Ω3g (1, 1, 1; −1, −1, −1), Ω3h (1, −1, 1; −1, 1, −1)이다. 그림에서 교차점 1, 2, 3 은 맨 위 가닥과 가운데 가닥, 맨 위 가닥과 맨 아래 가닥, 가운데 가닥과 맨 아래 가닥이 만나는 곳이다."
  - ref: kauffman-knot-diagrammatics
    loc: "2절과 Figure 1, pp. 2–3 (텍스트 72–110줄); 7절, p. 67 (텍스트 2393–2400줄)"
    checked: original
    note: "출처는 방향이 없는 그림으로 세 움직임을 그리고, 그림의 작은 부분에서만 하는 조작이라고 설명한다. 7절에서는 가우스 코드 위의 움직임이 생성하는 동치관계를 말하지만 조건을 적지는 않는다."
  - ref: boden-virtual-knot-groups
    loc: "1절의 끝과 Figure 4, p. 5"
    checked: original
    note: "출처는 금지된 움직임 하나('forbidden overpass')가 가우스 다이어그램에서는 이웃한 두 화살의 꼬리를 맞바꾸는 것이라고 적고 그림으로 보인다('this move corresponds to exchanging two adjacent arrow feet'). 반례 '위 통과 둘의 차례만 바꾸기' 와 같은 조작이다. 출처는 이 움직임까지 허락한 동치를 'welded equivalent' 라 부른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$, 성분의 수, 동형은 그 항목의 것이고, 교차점을 지운 다이어그램 $D - S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]]의 것이다. [[cycle-permutation|순환치환]] 항목의 표기로 $(x\ y)$는 $x$와 $y$를 맞바꾸는 호환이다. 다음 세 가지 조작을 **라이데마이스터 움직임**(Reidemeister moves)이라 한다.

**R1. 첫 번째 움직임.** $c \in C$이고 $\nu(c_o) = c_u$ 또는 $\nu(c_u) = c_o$일 때, $D$에서 $D - \{c\}$를 얻는다.

**R2. 두 번째 움직임.** $a, b \in C$, $a \ne b$, $\varepsilon_a = -\varepsilon_b$이고 $\nu(a_o) = b_o$이며, $\nu(a_u) = b_u$ 또는 $\nu(b_u) = a_u$일 때, $D$에서 $D - \{a, b\}$를 얻는다.

**R3. 세 번째 움직임.** $c_1, c_2, c_3 \in C$가 서로 다르다고 하자. $c_1, c_2, c_3$의 통과를 $1_o, 1_u, 2_o, 2_u, 3_o, 3_u$로, 부호를 $\varepsilon_1, \varepsilon_2, \varepsilon_3$으로 줄여 쓴다. 통과 여섯을 다음 세 쌍으로 묶는다.

- 위 가닥의 쌍 $\{1_o, 2_o\}$
- 가운데 가닥의 쌍 $\{1_u, 3_o\}$
- 아래 가닥의 쌍 $\{2_u, 3_u\}$

$\alpha, \beta, \gamma \in \{1, -1\}$이 다음 두 가지를 만족한다고 하자.

- (이웃) $\alpha = 1$이면 $\nu(1_o) = 2_o$이고, $\alpha = -1$이면 $\nu(2_o) = 1_o$이다. $\beta = 1$이면 $\nu(1_u) = 3_o$이고, $\beta = -1$이면 $\nu(3_o) = 1_u$이다. $\gamma = 1$이면 $\nu(2_u) = 3_u$이고, $\gamma = -1$이면 $\nu(3_u) = 2_u$이다.
- (부호) $\alpha\varepsilon_2 = \beta\varepsilon_3$이고 $\gamma\varepsilon_2 = \beta\varepsilon_1$이다.

이때 $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$로 두고, $D$에서 $D' = (C, \varepsilon, f \nu f, k)$를 얻는다. 곧 세 쌍에서 두 통과의 자리를 서로 바꾸고 부호와 $k$는 그대로 둔다. 이 움직임의 **꼴**을 $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$이라 한다.

(이웃)의 조건에서 쌍 하나가 통과가 둘뿐인 성분을 이루면 $\nu$로 양쪽으로 이웃하므로 그 쌍의 $\alpha$(또는 $\beta$, $\gamma$)는 $1$로도 $-1$로도 고를 수 있다. 어느 한 가지로 골라 (부호)까지 만족하면 된다. 세 쌍은 같은 성분에 있어도 되고 다른 성분에 있어도 된다.

다음이 성립한다.

1. (성분의 수) 세 움직임 모두에서, 얻은 것은 다이어그램이고 성분의 수는 $D$와 같다.
2. (세 번째 움직임의 역) $D$에서 $c_1, c_2, c_3$에 R3을 해서 $D'$을 얻었고 그 꼴이 $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$이면, $D'$에서 같은 $c_1, c_2, c_3$에 꼴이 $(-\alpha, -\beta, -\gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$인 R3을 할 수 있고 그 결과는 $D$이다.
3. (꼴의 개수) $\alpha, \beta, \gamma, \varepsilon_1, \varepsilon_2, \varepsilon_3 \in \{1, -1\}$이 (부호)를 만족하는 것은 정확히 $\varepsilon_1 = \beta\gamma\varepsilon_2$이고 $\varepsilon_3 = \alpha\beta\varepsilon_2$일 때이다. 따라서 꼴은 모두 $16$가지이다.
4. (동형) $h$가 $D$에서 $E$로의 동형이고 $D$에서 움직임 하나로 $D'$을 얻으면, $E$에서 같은 종류의 움직임 하나로 $D'$과 동형인 다이어그램을 얻는다.

증명에서 $1$과 $-1$의 곱셈은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The passes $c_o$, $c_u$, the number of components and isomorphisms are as in that entry, and $D - S$ is the diagram obtained by deleting crossings. $(x\ y)$ is the transposition exchanging $x$ and $y$. The following three operations are called the **Reidemeister moves**.

**R1. First move.** If $c \in C$ and $\nu(c_o) = c_u$ or $\nu(c_u) = c_o$, we obtain $D - \{c\}$ from $D$.

**R2. Second move.** If $a, b \in C$, $a \ne b$, $\varepsilon_a = -\varepsilon_b$, $\nu(a_o) = b_o$, and $\nu(a_u) = b_u$ or $\nu(b_u) = a_u$, we obtain $D - \{a, b\}$ from $D$.

**R3. Third move.** Let $c_1, c_2, c_3 \in C$ be distinct. We abbreviate the passes of $c_1, c_2, c_3$ as $1_o, 1_u, 2_o, 2_u, 3_o, 3_u$ and their signs as $\varepsilon_1, \varepsilon_2, \varepsilon_3$. We group the six passes into three pairs.

- the pair of the top strand $\{1_o, 2_o\}$
- the pair of the middle strand $\{1_u, 3_o\}$
- the pair of the bottom strand $\{2_u, 3_u\}$

Suppose that $\alpha, \beta, \gamma \in \{1, -1\}$ satisfy the following two conditions.

- (Adjacency) If $\alpha = 1$ then $\nu(1_o) = 2_o$, and if $\alpha = -1$ then $\nu(2_o) = 1_o$. If $\beta = 1$ then $\nu(1_u) = 3_o$, and if $\beta = -1$ then $\nu(3_o) = 1_u$. If $\gamma = 1$ then $\nu(2_u) = 3_u$, and if $\gamma = -1$ then $\nu(3_u) = 2_u$.
- (Signs) $\alpha\varepsilon_2 = \beta\varepsilon_3$ and $\gamma\varepsilon_2 = \beta\varepsilon_1$.

Then we put $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$ and obtain $D' = (C, \varepsilon, f \nu f, k)$ from $D$. That is, in each of the three pairs the two passes exchange places, while the signs and $k$ stay the same. We call $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$ the **form** of this move.

In the condition (Adjacency), if one of the pairs forms a component with only two passes, the two passes are adjacent under $\nu$ in both directions, so $\alpha$ (or $\beta$, $\gamma$) for that pair may be chosen to be either $1$ or $-1$. It suffices that some choice also satisfies (Signs). The three pairs may lie in the same component or in different components.

The following hold.

1. (Number of components) For each of the three moves, what we obtain is a diagram, and it has the same number of components as $D$.
2. (Inverse of the third move) If $D'$ is obtained from $D$ by R3 at $c_1, c_2, c_3$ with form $(\alpha, \beta, \gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$, then R3 with form $(-\alpha, -\beta, -\gamma; \varepsilon_1, \varepsilon_2, \varepsilon_3)$ can be applied to $D'$ at the same $c_1, c_2, c_3$, and the result is $D$.
3. (Number of forms) $\alpha, \beta, \gamma, \varepsilon_1, \varepsilon_2, \varepsilon_3 \in \{1, -1\}$ satisfy (Signs) exactly when $\varepsilon_1 = \beta\gamma\varepsilon_2$ and $\varepsilon_3 = \alpha\beta\varepsilon_2$. Hence there are $16$ forms in all.
4. (Isomorphism) If $h$ is an isomorphism from $D$ to $E$ and $D'$ is obtained from $D$ by one move, then one move of the same kind on $E$ gives a diagram isomorphic to $D'$.

For the multiplication of $1$ and $-1$ the proof uses the arithmetic laws accepted in the entry on the well-ordering principle.
:::

## 직관

끈 세 가닥을 탁자 위에 놓고 손가락으로 조금씩 밀어 봅시다. 다이어그램에서 달라지는 일은 세 가지입니다. 끈 하나를 비틀어 작은 고리를 만들거나 펴는 일이 R1입니다. 고리에서는 같은 교차점을 위로 지나자마자 아래로 지나므로 두 통과가 이웃합니다. 한 가닥을 다른 가닥 위로 살짝 밀어 넣거나 빼는 일이 R2입니다. 위에 놓인 가닥은 $a$와 $b$를 잇달아 위로 지나고, 밑에 깔린 가닥은 둘을 잇달아 아래로 지납니다. 들어가는 곳과 나오는 곳에서 가로지르는 방향이 반대이므로 두 부호가 다릅니다.

R3은 세 가닥이 서로 엇갈려 작은 세모를 만들었을 때 한 가닥을 맞은편 꼭짓점 너머로 미는 일입니다. 맨 위 가닥, 가운데 가닥, 맨 아래 가닥이 있고, 맨 위 가닥은 1과 2에서 위로, 가운데 가닥은 1에서 아래로 3에서 위로, 맨 아래 가닥은 2와 3에서 아래로 지납니다. 밀고 나면 새 교차점이 생기거나 없어지지 않습니다. 다만 세 가닥 모두 두 교차점을 만나는 차례가 거꾸로 됩니다. 그래서 자료에서는 세 쌍의 자리바꿈으로 나타납니다.

부호의 두 등식은 어디서 왔을까요? 세 직선을 평면에 놓고 저마다 방향을 정하면, 교차점의 부호 셋과 직선마다 교차점을 만나는 차례 셋이 정해집니다. 여섯 값이 마음대로 짝지어지지는 않습니다. 부호와 차례 둘을 알면 나머지는 정해지는데, 그 관계가 두 등식입니다. 자료만 보고 움직임을 정하는 이 항목에서는 이 등식이 "세 가닥이 정말로 세모를 이룬다"는 말을 대신합니다.

:::figure{name="reidemeister-moves" alt="세 줄의 그림. R1은 교차점 c가 있는 고리와 편 가닥, R2는 교차점 a, b에서 겹친 두 가닥과 떨어진 두 가닥, R3은 교차점 1, 2, 3을 이루는 세 가닥에서 맨 위 가닥이 교차점 3의 아래쪽에 있는 모습과 위쪽에 있는 모습이다."}
세 움직임에서 다이어그램의 달라지는 부분만 그렸습니다. 끊어진 가닥이 아래로 지납니다. R1과 R2는 왼쪽에서 오른쪽으로 갈 때 교차점이 없어지고, R3에서는 맨 위의 주황 가닥이 교차점 $3$을 넘어가며 교차점은 셋 그대로입니다. 가닥의 방향은 표시하지 않았습니다.
:::

:::remark[세 직선에서 두 등식 확인하기]
좌표평면에서 맨 위 가닥을 $x$축으로, 동쪽으로 가게 둡니다. 맨 아래 가닥은 $x$축과 원점에서, 가운데 가닥은 $x$축과 점 $(1, 0)$에서 만난다고 합시다. 곧 2는 원점, 1은 $(1, 0)$이고 $\alpha = -1$입니다. 아래 가닥이 북쪽으로 가면 $\varepsilon_2 = 1$입니다. 3이 점 $(0, 1)$이라면 아래 가닥은 2 다음에 3을 지나므로 $\gamma = 1$입니다.

가운데 가닥이 $(1, 0)$에서 $(0, 1)$로, 곧 북서쪽으로 가면 $\beta = 1$입니다. 1에서 위 가닥은 동쪽, 아래로 지나는 가운데 가닥은 북서쪽이므로 $\varepsilon_1 = 1$이고, 3에서 위로 지나는 가운데 가닥은 북서쪽, 맨 아래 가닥은 북쪽이므로 $\varepsilon_3 = -1$입니다. 따라서 $\alpha\varepsilon_2 = -1 = \beta\varepsilon_3$이고 $\gamma\varepsilon_2 = 1 = \beta\varepsilon_1$입니다.

가운데 가닥의 방향을 뒤집으면 $\beta$, $\varepsilon_1$, $\varepsilon_3$이 함께 부호를 바꾸고, 위 가닥을 뒤집으면 $\alpha$, $\varepsilon_1$, $\varepsilon_2$가, 아래 가닥을 뒤집으면 $\gamma$, $\varepsilon_2$, $\varepsilon_3$이 함께 바뀝니다. 어느 경우에나 두 등식은 그대로 성립합니다. 이 블록은 조건의 출처를 알려 주는 설명이고, 증명에는 쓰이지 않습니다.
:::

## 증명

:::idea
R1과 R2는 교차점 지우기이므로 성분의 수가 그대로이다. R3은 치환 $\nu$를 $f$로 옮겨 적은 것이므로 궤도도 $f$로 옮겨질 뿐이다. (2)와 (3)은 정의의 식을 계산하면 나온다.
:::

:::hint
$f$는 서로 겹치지 않는 세 호환의 곱이므로 $f f$가 항등치환입니다. $\nu' = f\nu f$로 두고 $\nu'(2_o)$를 계산해 보세요.
:::

:::hint
(3)에서는 $\beta\beta = 1$을 씁니다. $\alpha\varepsilon_2 = \beta\varepsilon_3$의 양변에 $\beta$를 곱해 보세요.
:::

:::proof
**(1)** R1과 R2에서 얻는 것은 $D - \{c\}$와 $D - \{a, b\}$이므로 [[deleting-passes|교차점 지우기와 덩어리 낱말]]의 1에 의해 다이어그램이고 성분의 수가 $D$와 같다.

R3을 보자. 세 쌍은 서로 겹치지 않으므로 $f$는 각 쌍의 두 통과를 맞바꾸고 나머지 통과를 그대로 두는 $P_C$의 치환이고 $f f = i_{P_C}$, 곧 $f^{-1} = f$이다. $\nu' = f\nu f$는 [[symmetric-group|대칭군]]의 1에 의해 $P_C$의 치환이고 $C$, $\varepsilon$, $k$는 그대로이므로 $D'$은 다이어그램이다. 모든 정수 $n \ge 0$에서 $\nu'^n = f \nu^n f$이므로($ff = i_{P_C}$가 이웃한 두 인자 사이에서 상쇄된다) $\nu'^n(f(p)) = f(\nu^n(p))$이고, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1에 의해 $O_{\nu'}(f(p)) = f(O_\nu(p))$이다. $f$가 전단사이므로 $O$에 $f(O)$를 대응시키는 함수는 $\operatorname{Orb}(\nu)$에서 $\operatorname{Orb}(\nu')$으로의 전단사이다. 따라서 궤도의 개수가 같고([[number-of-elements-is-unique|원소의 개수]]의 2), $k$가 같으므로 성분의 수가 같다.

**(2)** $\nu' = f\nu f$로 둔다. $\alpha = 1$이면 $\nu(1_o) = 2_o$이므로
$$
\nu'(2_o) = f(\nu(1_o)) = f(2_o) = 1_o
$$
이다. 이것은 $\nu'$에 대하여 $-\alpha = -1$일 때의 이웃 조건이다. $\alpha = -1$이면 $\nu(2_o) = 1_o$이므로 $\nu'(1_o) = f(\nu(2_o)) = f(1_o) = 2_o$이고, 이것은 $-\alpha = 1$일 때의 이웃 조건이다. $f$는 나머지 두 쌍도 맞바꾸므로 $\beta$와 $\gamma$에 대해서도 같은 계산으로 $\nu'$은 $-\beta$, $-\gamma$일 때의 이웃 조건을 만족한다. 부호의 두 등식은 양변에 $-1$을 곱하면 $(-\alpha)\varepsilon_2 = (-\beta)\varepsilon_3$, $(-\gamma)\varepsilon_2 = (-\beta)\varepsilon_1$이 된다. 따라서 $D'$에서 같은 세 교차점에 R3을 할 수 있고, 같은 $f$를 쓰므로 결과의 치환은 $f(f\nu f)f = \nu$이다. 곧 결과는 $D$이다.

**(3)** $\beta\beta = 1$이므로 $\alpha\varepsilon_2 = \beta\varepsilon_3$의 양변에 $\beta$를 곱하면 $\alpha\beta\varepsilon_2 = \varepsilon_3$이고, 다시 $\beta$를 곱하면 처음 식으로 돌아온다. 마찬가지로 $\gamma\varepsilon_2 = \beta\varepsilon_1$은 $\varepsilon_1 = \beta\gamma\varepsilon_2$와 같은 조건이다. 따라서 $\alpha, \beta, \gamma, \varepsilon_2$를 마음대로 정하면 $\varepsilon_1$과 $\varepsilon_3$이 하나씩 정해진다. 네 값을 정하는 방법은 $2 \cdot 2 \cdot 2 \cdot 2 = 16$가지이다.

**(4)** $E = (C', \varepsilon', \nu', k)$이라 하자. $\nu' \circ \hat h = \hat h \circ \nu$이고 $\varepsilon'_{h(c)} = \varepsilon_c$이다. $D$에서 $c$에 R1을 할 수 있으면 $h(c)$에서, $a, b$에 R2를 할 수 있으면 $h(a), h(b)$에서 같은 조건이 성립하고, 교차점 지우기와 덩어리 낱말의 3에 의해 결과는 동형이다. $c_1, c_2, c_3$에 R3을 할 수 있으면 $h(c_1), h(c_2), h(c_3)$에서 같은 꼴의 조건이 성립한다. $E$에서 쓰는 치환은 $f' = \hat h f \hat h^{-1}$이므로 $f'\nu'f' = \hat h (f\nu f) \hat h^{-1}$이고, 따라서 $h$는 두 결과 사이의 동형이다.
:::

## 예시와 반례

:::example[첫 번째 움직임]
O1+ U1+에서는 $\nu(1_o) = 1_u$이므로 1에 R1을 할 수 있습니다. $\nu$의 궤도 $\{1_o, 1_u\}$가 통째로 지워지므로 결과는 $\bigcirc$입니다. O1+ U2+ O2+ U1+에서는 $\nu(2_u) = 2_o$이므로 2에 R1을 해서 O1+ U1+을 얻고, 한 번 더 해서 $\bigcirc$를 얻습니다.

R1에는 부호에 관한 조건이 없습니다. O1− U1−에서도 $\bigcirc$를 얻습니다.
:::

:::example[두 번째 움직임의 두 경우]
(O1+ O2−)(U1+ U2−)에서는 $\nu(1_o) = 2_o$이고 $\nu(1_u) = 2_u$이며 부호가 반대이므로 R2를 할 수 있고, 결과는 $\bigcirc\bigcirc$입니다. O1+ O2− U2− U1+에서는 $\nu(1_o) = 2_o$이고 $\nu(2_u) = 1_u$이므로 역시 R2를 할 수 있고, 결과는 $\bigcirc$입니다. 앞의 것은 겹친 두 가닥이 같은 쪽으로 가는 경우이고, 뒤의 것은 반대쪽으로 가는 경우입니다.
:::

:::example[세 번째 움직임을 코드에서 하기]
O1+ O2+ U1+ O3+ U2+ U3+에서는 $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(2_u) = 3_u$이므로 $\alpha = \beta = \gamma = 1$이고, 부호가 모두 $1$이므로 두 등식이 성립합니다. 세 쌍의 자리를 바꾸면 O2+ O1+ O3+ U1+ U3+ U2+입니다. 세 쌍이 모두 한 성분에 있어도 됩니다.

여기서 다시 $\nu(2_o) = 1_o$, $\nu(3_o) = 1_u$, $\nu(3_u) = 2_u$이므로 꼴이 $(-1, -1, -1; 1, 1, 1)$인 R3을 할 수 있고, 처음 코드로 돌아옵니다.
:::

:::example[통과가 둘뿐인 성분이 있는 경우]
(O1+ O2+)(U1+ O3− U2+ U3−)를 봅시다. 가운데 쌍과 아래 쌍에서 $\beta = \gamma = 1$입니다. 부호의 둘째 등식은 $\gamma\varepsilon_2 = 1 = \beta\varepsilon_1$로 성립하고, 첫째 등식은 $\alpha = -1$이어야 합니다. 성분 (O1+ O2+)에서는 $\nu(2_o) = 1_o$이기도 하므로 $\alpha = -1$로 고를 수 있습니다. 따라서 R3을 할 수 있고 결과는 (O2+ O1+)(O3− U1+ U3− U2+)입니다. 첫 성분은 읽는 자리만 다를 뿐 그대로입니다.
:::

:::counterexample[부호가 같은 두 교차점에는 두 번째 움직임을 할 수 없다]
가상 세잎매듭의 다이어그램 O1+ O2+ U1+ U2+에서는 $\nu(1_o) = 2_o$이고 $\nu(1_u) = 2_u$입니다. 통과의 차례만 보면 R2의 조건과 같지만 $\varepsilon_1 = \varepsilon_2$이므로 R2를 할 수 없습니다. 이웃한 두 통과가 같은 교차점의 것도 아니어서 R1도 할 수 없고, 교차점이 둘뿐이므로 R3도 할 수 없습니다.
:::

:::counterexample[위 통과 둘의 차례만 바꾸기]
이웃한 두 위 통과 $1_o$, $2_o$의 자리만 바꾸는 조작은 세 움직임 가운데 어느 것도 아닙니다. R3에서는 세 쌍의 자리를 한꺼번에 바꾸어야 합니다. 출처는 이웃한 위 통과 둘의 자리만 바꾸는 조작과 이웃한 아래 통과 둘의 자리만 바꾸는 조작을 금지된 움직임이라 부르고, 이것까지 허락하면 모든 매듭 다이어그램이 풀려 버린다고 적습니다.
:::

## 확인 질문

:::check[할 수 있는 움직임 찾기]
O1+ U2+ O3+ U1+ O2+ U3+에서 바로 할 수 있는 R1, R2, R3이 있나요?

**답.** 없습니다. 이웃한 두 통과의 이름이 늘 다르므로 R1은 할 수 없습니다. 위와 아래가 번갈아 나와서 위 통과 둘이 이웃한 곳이 없으므로 $\nu(a_o) = b_o$가 필요한 R2와 위 가닥의 쌍 $\{1_o, 2_o\}$가 이웃해야 하는 R3도 할 수 없습니다. 지우는 쪽이 막혔다고 해서 이 다이어그램을 풀 수 없다고 결론지을 수는 없습니다. R1과 R2를 거꾸로 해서 교차점을 늘린 뒤에 풀리는지도 모르기 때문입니다.
:::

:::check[부호의 조건을 확인하기]
O1+ O2+ U1+ O3− U2+ U3−에서 1, 2, 3에 R3을 할 수 있나요?

**답.** 할 수 없습니다. $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(2_u) = 3_u$이고 거꾸로 이웃한 쌍은 없으므로 $\alpha = \beta = \gamma = 1$뿐입니다. $\alpha\varepsilon_2 = 1$인데 $\beta\varepsilon_3 = -1$이므로 첫째 등식이 성립하지 않습니다.

이름을 다르게 붙여도 마찬가지입니다. 위 통과 둘이 이웃한 쌍은 $\{1_o, 2_o\}$뿐이고, $1_o$, $2_o$의 이름을 바꾸어 $c_1 = 2$, $c_2 = 1$로 두면 가운데 쌍 $\{2_u, 3_o\}$는 이웃하지만 아래 쌍 $\{1_u, 3_u\}$가 이웃하지 않습니다.
:::
