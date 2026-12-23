---
title: 연환 다이어그램
title_en: Link Diagram
aliases: [다이어그램의 통과, 교차점의 부호, 다이어그램의 변, 다이어그램의 성분, 교차점 없는 원, 다이어그램의 코드, 매듭 다이어그램, 다이어그램의 동형, oriented link diagram, signed Gauss code, knot diagram, crossing sign]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 연환 다이어그램을 유한한 자료 넷으로 정의한다. 교차점의 집합, 교차점마다 정한 부호, 통과마다 그다음 통과를 정하는 치환, 교차점 없는 원의 개수이다. 걸으면서 적은 코드가 이 자료를 정하고, 교차점의 이름만 바꾼 것을 동형이라 한다.
requires: [set, subset, set-operations, cartesian-product, function, function-composition, injective-surjective-bijective, inverse-function, partition, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, symmetric-group, power-in-a-group, orbits-of-a-permutation, transposition-changes-orbit-count]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.1, pp. 1–2; 1.2, pp. 2–3; 1.7, p. 7"
    checked: original
    note: "출처는 1.1절에서 매듭 다이어그램의 가우스 다이어그램을 정의한다. 원 위에서 교차점의 두 원상을 화살로 잇고, 화살은 위 가닥에서 아래 가닥으로 향하며 교차점의 부호를 단다. 1.2절은 그런 그림이 평면의 매듭에서 나오는지를 묻지 않고 다루자고 제안하고, 1.7절은 원을 여러 개로 바꾸어 연환으로 넓힌다. 이 항목의 (C, ε, ν, k)는 그 그림을 집합과 치환으로 적은 것이다. 화살 하나가 교차점 c, 화살의 꼬리와 머리가 위 통과와 아래 통과, 원을 따라가는 순서가 ν 이다. 화살이 없는 원의 개수 k 와 (1)–(4)는 이 사이트가 자료의 말로 적었다. 2쪽 첫머리는 가우스 다이어그램을 보통 원의 방향을 지키는 위상동형까지만 구별한다고 적는데, 동형인 다이어그램을 같은 것으로 보는 (3)과 견줄 말이다."
  - ref: kauffman-knot-diagrammatics
    loc: "3.3절의 Gauss diagram 문단과 Figure 30, pp. 36–37 (텍스트 1185–1235줄)"
    checked: original
    note: "출처는 교차점에 이름을 붙이고 다이어그램을 따라 걸으면서 교차점의 이름과 부호, 위로 지나는지 아래로 지나는지를 적은 것을 가우스 코드라 부르고, 세잎매듭의 코드로 '(o1+)(u2+)(o3+)(u1+)(o2+)(u3+)' 를 적는다. 진술 첫머리의 코드가 이것이다. 출처의 설명 문장은 'if you go under crossing 1 whose sign is + then you will record o + 1' 이라고 하는데, 바로 뒤의 예와 Figure 30 의 화살은 o 가 위(over)일 때 맞는다. 이 항목은 o 를 위, u 를 아래로 쓴다."
  - ref: przytycki-3-coloring
    loc: "Definition 0.1, p. 1"
    checked: original
    note: "교차점의 부호의 관례는 출처의 Definition 0.1 의 그림에서 확인했다. 부호가 +1 인 그림은 위 가닥이 오른쪽 아래로, 아래 가닥이 오른쪽 위로 가는 것이다. '그림에서 부호 읽기' 블록의 말이 이 그림과 맞는다."
  - ref: boden-virtual-knot-groups
    loc: "1절, pp. 3–4 (Figure 2 바로 앞)"
    checked: original
    note: "출처는 가우스 다이어그램을 성분마다 하나씩 있는 원들과, 위로 지나는 곳에서 아래로 지나는 곳으로 가는 부호 있는 현으로 정한다('A Gauss diagram consists of one or several circles, one for each component of K, along with signed, directed chords from each over-crossing to the corresponding under-crossing.'). 이 항목의 자료가 처음부터 성분을 여럿 허락하는 것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
매듭의 그림에서는 끈이 스스로 엇갈리는 곳마다 한 가닥이 위로, 다른 가닥이 아래로 지난다. 그림을 끈을 따라 걸으면서 엇갈리는 곳을 만날 때마다 한 마디씩 적으면 다음과 같은 기록이 된다.

> O1+ U2+ O3+ U1+ O2+ U3+

O1+는 "교차점 1을 위로 지난다. 1의 부호는 +이다"라고, U2+는 "교차점 2를 아래로 지난다. 2의 부호는 +이다"라고 읽는다. 마지막 마디 다음에는 첫 마디로 돌아온다. 이 항목은 이런 기록이 담은 정보를 그림 없이 정의한다.

$o$, $u$, $w$를 서로 다른 세 대상으로 정해 둔다. [[symmetric-group|대칭군]] $S_X$는 집합 $X$의 치환 전체이고, 치환의 [[orbits-of-a-permutation|궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\nu)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

**다이어그램.** 다음을 만족하는 네 자료 $D = (C, \varepsilon, \nu, k)$를 **연환 다이어그램**(oriented link diagram), 줄여서 **다이어그램**이라 한다.

- (교차점) $C$는 [[finite-set|유한집합]]이다. 공집합이어도 된다. $C$의 원소를 $D$의 **교차점**이라 한다.
- (부호) $\varepsilon : C \to \{1, -1\}$은 함수이다. $\varepsilon_c = \varepsilon(c)$로 쓰고 **교차점 $c$의 부호**라 한다.
- (다음 통과) $P_C = C \times \{o, u\}$의 원소를 $D$의 **통과**라 한다. $c \in C$에 대하여 $c_o = (c, o)$를 $c$의 **위 통과**, $c_u = (c, u)$를 $c$의 **아래 통과**라 한다. $\nu$는 $P_C$의 치환, 곧 $\nu \in S_{P_C}$이고, $\nu(p)$를 통과 $p$의 **다음 통과**라 한다.
- (교차점 없는 원) $k$는 $k \ge 0$인 정수이고, $C = \emptyset$이면 $k \ge 1$이다. $k$를 $D$의 **교차점 없는 원의 개수**라 한다.

**성분.** $D$의 **성분**은 $\nu$의 궤도이거나 교차점 없는 원 $k$개 가운데 하나이다. $|\operatorname{Orb}(\nu)| + k$를 $D$의 **성분의 수**라 한다. 성분의 수가 $1$인 다이어그램을 **매듭 다이어그램**이라 한다. $C = \emptyset$, $k = 1$인 다이어그램을 $\bigcirc$로 쓴다.

**변.** 집합 $E_D = P_C \cup (\{1, \dots, k\} \times \{w\})$의 원소를 $D$의 **변**이라 한다($k = 0$이면 $E_D = P_C$이다). $p \in P_C$를 변으로 볼 때는 통과 $p$에서 나와 통과 $\nu(p)$로 들어가는 길로 읽고, $(i, w)$는 $i$번째 교차점 없는 원으로 읽는다. 곧 통과 $q$에서 나가는 변은 $q$이고, $q$로 들어오는 변은 $\nu^{-1}(q)$이다.

**코드.** $r \ge 0$이고 $W_1, \dots, W_r$이 통과를 하나 이상 늘어놓은 유한한 열이며, $P_C$의 모든 통과가 $W_1, \dots, W_r$ 전체에서 꼭 한 번씩 나온다고 하자. 각 $W_i = p_1 p_2 \cdots p_m$에서 $j < m$이면 $\nu(p_j) = p_{j+1}$이고 $\nu(p_m) = p_1$일 때, $W_1, \dots, W_r$을 하나씩 괄호로 묶어 적고 뒤에 $\bigcirc$를 $k$개 적은 것을 $D$의 **코드**라 한다. 통과 $c_o$는 O$c$+ 또는 O$c$−로, $c_u$는 U$c$+ 또는 U$c$−로 적고, 끝의 +, −는 $\varepsilon_c$가 $1$인지 $-1$인지를 뜻한다. $r = 1$이고 $k = 0$이면 괄호를 쓰지 않는다.

**동형.** $D = (C, \varepsilon, \nu, k)$와 $D' = (C', \varepsilon', \nu', k')$이 다이어그램이고 $h : C \to C'$이 [[injective-surjective-bijective|전단사]]라 하자. $P_C$의 원소 $(c, x)$를 $(h(c), x)$로 보내는 함수를 $\hat h : P_C \to P_{C'}$이라 하자. $k = k'$이고, 모든 $c \in C$에서 $\varepsilon'_{h(c)} = \varepsilon_c$이고, 모든 $p \in P_C$에서 $\nu'(\hat h(p)) = \hat h(\nu(p))$이면 $h$를 $D$에서 $D'$으로의 **동형**이라 한다. 동형이 있으면 $D$와 $D'$이 **동형**이라고 한다. 곧 교차점의 이름만 바꾸어 서로 옮길 수 있다는 뜻이다.

다음이 성립한다.

1. (개수) $|P_C| = 2|C|$, $|E_D| = 2|C| + k$이고, 성분의 수는 $1$ 이상 $2|C| + k$ 이하이다. $C = \emptyset$이면 성분의 수는 $k$이다.
2. (코드) 모든 다이어그램은 코드를 갖는다. 두 다이어그램이 같은 코드를 가지면 두 다이어그램은 같다.
3. (동형) $D$, $D'$, $D''$이 다이어그램이라 하자.
   - (i) $D$는 $D$와 동형이다. $D$가 $D'$과 동형이면 $D'$은 $D$와 동형이다. $D$가 $D'$과 동형이고 $D'$이 $D''$과 동형이면 $D$는 $D''$과 동형이다.
   - (ii) $h$가 $D$에서 $D'$으로의 동형이면 $\nu$의 궤도 $O$에 $\hat h(O)$를 대응시키는 함수는 $\operatorname{Orb}(\nu)$에서 $\operatorname{Orb}(\nu')$으로의 전단사이다. 따라서 동형인 두 다이어그램은 교차점의 개수, 성분의 수, 교차점 없는 원의 개수가 같다.
4. (교차점이 없는 다이어그램) 정수 $k \ge 1$마다 $C = \emptyset$이고 교차점 없는 원이 $k$개인 다이어그램이 꼭 하나 있다. 그 가운데 매듭 다이어그램은 $\bigcirc$뿐이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
In a picture of a knot, at every place where the string crosses itself one strand passes over and the other passes under. Walking along the string and writing one word at each such place gives a record like the following.

> O1+ U2+ O3+ U1+ O2+ U3+

O1+ is read "we pass over crossing 1; the sign of 1 is +", and U2+ is read "we pass under crossing 2; the sign of 2 is +". After the last word we return to the first. This entry defines, without pictures, the information contained in such a record.

Fix three distinct objects $o$, $u$, $w$. The symmetric group $S_X$ is the set of all permutations of $X$; orbits of a permutation and the set $\operatorname{Orb}(\nu)$ of all orbits are as before. $|A|$ is the number of elements.

**Diagram.** A quadruple $D = (C, \varepsilon, \nu, k)$ satisfying the following is called an **oriented link diagram**, or simply a **diagram**.

- (Crossings) $C$ is a finite set, possibly empty. Its elements are the **crossings** of $D$.
- (Signs) $\varepsilon : C \to \{1, -1\}$ is a function. We write $\varepsilon_c = \varepsilon(c)$ and call it the **sign of the crossing** $c$.
- (Next pass) The elements of $P_C = C \times \{o, u\}$ are the **passes** of $D$. For $c \in C$, $c_o = (c, o)$ is the **over-pass** of $c$ and $c_u = (c, u)$ is the **under-pass** of $c$. $\nu$ is a permutation of $P_C$, that is, $\nu \in S_{P_C}$, and $\nu(p)$ is the **next pass** after $p$.
- (Circles without crossings) $k$ is an integer with $k \ge 0$, and $k \ge 1$ if $C = \emptyset$. It is the **number of circles without crossings** of $D$.

**Components.** A **component** of $D$ is an orbit of $\nu$ or one of the $k$ circles without crossings. $|\operatorname{Orb}(\nu)| + k$ is the **number of components** of $D$. A diagram with exactly one component is a **knot diagram**. The diagram with $C = \emptyset$ and $k = 1$ is written $\bigcirc$.

**Edges.** The elements of $E_D = P_C \cup (\{1, \dots, k\} \times \{w\})$ are the **edges** of $D$ (if $k = 0$, then $E_D = P_C$). As an edge, $p \in P_C$ is read as the path leaving the pass $p$ and entering the pass $\nu(p)$, and $(i, w)$ is read as the $i$-th circle without crossings. So the edge leaving a pass $q$ is $q$, and the edge entering $q$ is $\nu^{-1}(q)$.

**Codes.** Let $r \ge 0$ and let $W_1, \dots, W_r$ be finite sequences of one or more passes such that every pass in $P_C$ occurs exactly once in $W_1, \dots, W_r$ altogether. If in each $W_i = p_1 p_2 \cdots p_m$ we have $\nu(p_j) = p_{j+1}$ for $j < m$ and $\nu(p_m) = p_1$, then writing each of $W_1, \dots, W_r$ in parentheses followed by $k$ copies of $\bigcirc$ gives a **code** of $D$. The pass $c_o$ is written O$c$+ or O$c$−, and $c_u$ is written U$c$+ or U$c$−, where the final + or − says whether $\varepsilon_c$ is $1$ or $-1$. If $r = 1$ and $k = 0$, the parentheses are omitted.

**Isomorphism.** Let $D = (C, \varepsilon, \nu, k)$ and $D' = (C', \varepsilon', \nu', k')$ be diagrams and $h : C \to C'$ a bijection. Let $\hat h : P_C \to P_{C'}$ send $(c, x)$ to $(h(c), x)$. If $k = k'$, $\varepsilon'_{h(c)} = \varepsilon_c$ for all $c \in C$, and $\nu'(\hat h(p)) = \hat h(\nu(p))$ for all $p \in P_C$, then $h$ is called an **isomorphism** from $D$ to $D'$. If there is an isomorphism, $D$ and $D'$ are called **isomorphic**. This means that they are carried to each other just by renaming crossings.

The following hold.

1. (Counting) $|P_C| = 2|C|$ and $|E_D| = 2|C| + k$, and the number of components is at least $1$ and at most $2|C| + k$. If $C = \emptyset$, the number of components is $k$.
2. (Codes) Every diagram has a code. If two diagrams have the same code, they are equal.
3. (Isomorphism) Let $D$, $D'$, $D''$ be diagrams.
   - (i) $D$ is isomorphic to $D$. If $D$ is isomorphic to $D'$, then $D'$ is isomorphic to $D$. If $D$ is isomorphic to $D'$ and $D'$ is isomorphic to $D''$, then $D$ is isomorphic to $D''$.
   - (ii) If $h$ is an isomorphism from $D$ to $D'$, then sending an orbit $O$ of $\nu$ to $\hat h(O)$ is a bijection from $\operatorname{Orb}(\nu)$ to $\operatorname{Orb}(\nu')$. Hence isomorphic diagrams have the same number of crossings, the same number of components and the same number of circles without crossings.
4. (Diagrams without crossings) For each integer $k \ge 1$ there is exactly one diagram with $C = \emptyset$ and $k$ circles without crossings. Among these only $\bigcirc$ is a knot diagram.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws and (Z5)–(Z7) accepted earlier, and the fact that sums and products of integers are integers.
:::

## 직관

놀이공원의 롤러코스터를 떠올려 봅시다. 선로 하나가 구불구불 돌아 출발점으로 돌아오고, 군데군데 선로가 자기 자신의 위를 지납니다. 눈을 감고 타면서 위로 지날 때마다 "위", 아래로 지날 때마다 "아래"라고 말하고 그 자리의 번호를 부릅니다. 한 바퀴 돌면 자리마다 두 번, 한 번은 위로 한 번은 아래로 지나게 됩니다. 이 말을 받아 적은 것이 코드입니다.

자료 $(C, \varepsilon, \nu, k)$는 이 받아쓰기를 집합의 말로 옮긴 것입니다. $C$는 자리의 번호, $P_C$는 "몇 번 자리를 위로(또는 아래로) 지난다"는 사건 전체, $\nu$는 한 사건 다음에 일어나는 사건입니다. 한 바퀴를 돌면 처음으로 돌아오므로 $\nu$는 치환이고, 선로가 여러 개이면 치환의 궤도가 여러 개입니다. 한 번도 엇갈리지 않는 선로에서는 아무 말도 하지 않으므로 받아쓰기에 남지 않습니다. 그런 선로를 잃어버리지 않으려고 개수 $k$를 따로 적습니다.

위아래만으로는 부족한 정보가 하나 있습니다. 위 선로에서 보았을 때 아래 선로가 왼쪽에서 오른쪽으로 지나는지, 오른쪽에서 왼쪽으로 지나는지입니다. 교차점의 부호가 이것을 적습니다. 부호를 그림에서 읽는 방법은 아래 블록에 적었습니다. 정의에서 부호는 교차점마다 정해진 $1$ 또는 $-1$일 뿐이고, 그림은 쓰이지 않습니다.

:::remark[그림에서 부호 읽기]
평면에 그린 그림에서 자료를 읽는다면 교차점의 부호는 이렇게 정합니다. 교차점에서 위 가닥이 가는 방향을 시계 반대 방향으로 돌려 아래 가닥이 가는 방향에 맞춥니다. 돌리는 각이 $180$도보다 작으면 부호는 $1$이고, 크면 $-1$입니다. 예를 들어 위 가닥이 동쪽으로, 아래 가닥이 북쪽으로 가면 부호는 $1$입니다. 두 가닥의 방향을 함께 뒤집어도 부호는 그대로입니다.

이 블록은 자료와 그림을 잇는 설명입니다. 이 강의의 정의와 증명은 이 설명에 기대지 않습니다. 모든 자료 $(C, \varepsilon, \nu, k)$가 평면의 그림에서 나오는 것도 아닙니다.
:::

## 증명

:::idea
(1)은 서로소인 합집합의 셈이다. (2)는 궤도마다 한 원소에서 출발해 $\nu$를 거듭 적용하면 낱말이 하나 나온다는 것이다. (3)은 동형이 $\nu$의 거듭제곱까지 옮긴다는 것에서 나온다.
:::

:::hint
(2)에서 궤도 $O$의 원소 $x$를 하나 정하면 $x, \nu(x), \dots, \nu^{m-1}(x)$($m = |O|$)는 $O$의 원소를 한 번씩 적은 것이고 $\nu(\nu^{m-1}(x)) = x$입니다.
:::

:::hint
(3)의 (ii)에서는 $\nu'^n(\hat h(p)) = \hat h(\nu^n(p))$를 $n$에 대한 귀납법으로 보입니다.
:::

:::proof
**(1)** $c \in C$에 $(c, o)$를 대응시키는 함수는 $C$에서 $C \times \{o\}$로의 전단사이고, $C \times \{u\}$에 대해서도 같다. 따라서 [[number-of-elements-is-unique|원소의 개수]]의 2에 의해 $|C \times \{o\}| = |C \times \{u\}| = |C|$이다. $o \ne u$이므로 두 집합은 서로소이고 그 합집합이 $P_C$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $P_C$는 유한집합이고 $|P_C| = |C| + |C| = 2|C|$이다. 같은 방법으로 $|\{1, \dots, k\} \times \{w\}| = k$이고, $w$는 $o$, $u$와 다르므로 이 집합은 $P_C$와 서로소이다. 따라서 $|E_D| = 2|C| + k$이다.

$C = \emptyset$이면 $P_C = \emptyset$이고 $\operatorname{Orb}(\nu) = \emptyset$이므로 성분의 수는 $k = 2|C| + k$이고, 정의에 의해 $k \ge 1$이다. $C \ne \emptyset$이면 $P_C$에 원소 $p$가 있고 $p$의 궤도가 $\operatorname{Orb}(\nu)$에 들므로 $|\operatorname{Orb}(\nu)| \ge 1$이다. $k \ge 0$이므로 성분의 수는 $1$ 이상이다. 또 [[orbits-of-a-permutation|치환의 궤도]]의 7에 의해 $|\operatorname{Orb}(\nu)| \le |P_C| = 2|C|$이므로 성분의 수는 $2|C| + k$ 이하이다.

**(2)** (코드가 있다) $n = |P_C|$라 하고 전단사 $g : \{1, \dots, n\} \to P_C$를 하나 정한다. $\nu$의 궤도는 유한 개이므로 $O_1, \dots, O_r$로 늘어놓는다. 각 $i$에서 $x_i$를 $O_i$의 원소 $g(j)$ 가운데 $j$가 가장 작은 것이라 하고 $m_i = |O_i|$라 하자. 치환의 궤도의 6의 (ii)에 의해 열
$$
W_i = x_i,\ \nu(x_i),\ \dots,\ \nu^{m_i - 1}(x_i)
$$
에는 $O_i$의 원소가 꼭 한 번씩 나오고, 같은 항목의 6의 (iii)에 의해 열의 각 항의 $\nu$에 의한 값은 그다음 항이며 마지막 항의 값은 $x_i$이다. 궤도 전체는 $P_C$의 [[partition|분할]]이므로(같은 항목의 2) $W_1, \dots, W_r$ 전체에 $P_C$의 원소가 꼭 한 번씩 나온다. 여기에 부호와 $\bigcirc$ $k$개를 적으면 $D$의 코드이다. $C = \emptyset$이면 $r = 0$이고 코드는 $\bigcirc$를 $k$개 적은 것이다.

(코드가 다이어그램을 정한다) $D$와 $D'$이 같은 코드를 갖는다고 하자. 코드에 나오는 교차점의 이름 전체가 $C$이고 $C'$이므로 $C = C'$이고, 이름 뒤의 부호에서 $\varepsilon = \varepsilon'$이다. 모든 통과가 코드에 나오고 그다음 통과를 코드에서 읽을 수 있으므로 $\nu = \nu'$이다. $\bigcirc$의 개수에서 $k = k'$이다. 따라서 $D = D'$이다.

**(3)** (i) 항등함수 $i_C$는 $D$에서 $D$로의 동형이다. $h$가 $D$에서 $D'$으로의 동형이면 $\widehat{h^{-1}} = \hat h^{-1}$이다. $\nu' \circ \hat h = \hat h \circ \nu$의 양쪽에 앞뒤로 $\hat h^{-1}$을 합성하면 $\hat h^{-1} \circ \nu' = \nu \circ \hat h^{-1}$이고, $\varepsilon_{h^{-1}(c')} = \varepsilon'_{c'}$이므로 $h^{-1}$은 $D'$에서 $D$로의 동형이다. $h$와 $h' : C' \to C''$이 동형이면 $\widehat{h' \circ h} = \hat h' \circ \hat h$이고
$$
\begin{aligned}
\nu'' \circ \hat h' \circ \hat h &= \hat h' \circ \nu' \circ \hat h \\
&= \hat h' \circ \hat h \circ \nu
\end{aligned}
$$
이며, 부호와 $k$의 조건도 차례로 이어지므로 $h' \circ h$는 $D$에서 $D''$으로의 동형이다.

(ii) 모든 정수 $n \ge 0$과 $p \in P_C$에서 $\nu'^n(\hat h(p)) = \hat h(\nu^n(p))$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 양쪽이 $\hat h(p)$이다. $n$에서 성립하면
$$
\begin{aligned}
\nu'^{n+1}(\hat h(p)) &= \nu'(\hat h(\nu^n(p))) \\
&= \hat h(\nu^{n+1}(p))
\end{aligned}
$$
이다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1에 의해 유한집합의 치환의 궤도는 $\{\nu^n(p) : n \ge 0\}$ 꼴이므로 $\hat h(O_\nu(p)) = O_{\nu'}(\hat h(p))$이다. 따라서 $O$에 $\hat h(O)$를 대응시키는 함수는 $\operatorname{Orb}(\nu)$에서 $\operatorname{Orb}(\nu')$으로 간다. $\hat h$가 전사이므로 이 함수는 전사이고, $\hat h$가 단사이므로 $\hat h(O_1) = \hat h(O_2)$이면 $O_1 = O_2$이다. 원소의 개수의 2에 의해 $|\operatorname{Orb}(\nu)| = |\operatorname{Orb}(\nu')|$이고, $h$가 전단사이므로 $|C| = |C'|$이며, $k = k'$은 동형의 정의에 있다.

**(4)** $C = \emptyset$이면 $\varepsilon$은 공집합에서 가는 하나뿐인 함수이고, $P_C = \emptyset$이므로 [[symmetric-group|대칭군]]의 2에 의해 $\nu = i_\emptyset$이다. 따라서 다이어그램은 $k$로 정해지고, 정의의 조건은 $k \ge 1$뿐이다. (1)에 의해 성분의 수가 $k$이므로 매듭 다이어그램인 것은 $k = 1$일 때뿐이다.
:::

## 예시와 반례

:::example[세잎매듭의 코드를 표로 적기]
진술 첫머리의 코드 O1+ U2+ O3+ U1+ O2+ U3+가 정하는 다이어그램은 $C = \{1, 2, 3\}$, $\varepsilon_1 = \varepsilon_2 = \varepsilon_3 = 1$, $k = 0$이고 $\nu$는 다음 표와 같습니다.

| 통과 $p$ | $1_o$ | $2_u$ | $3_o$ | $1_u$ | $2_o$ | $3_u$ |
|---|---|---|---|---|---|---|
| 다음 통과 $\nu(p)$ | $2_u$ | $3_o$ | $1_u$ | $2_o$ | $3_u$ | $1_o$ |

$1_o$에서 출발하면 여섯 통과를 모두 지나 돌아오므로 궤도가 하나이고, 성분의 수가 $1$이므로 매듭 다이어그램입니다. 변은 여섯 개입니다. 예를 들어 통과 $3_o$로 들어오는 변은 $2_u$이고 나가는 변은 $3_o$입니다.
:::

:::example[교차점이 하나인 두 다이어그램]
$C = \{1\}$이고 $\varepsilon_1 = 1$, $k = 0$이라 하자. $P_C = \{1_o, 1_u\}$의 치환은 둘입니다.

$\nu(1_o) = 1_u$, $\nu(1_u) = 1_o$이면 코드는 O1+ U1+이고 성분이 하나입니다. 끈을 한 번 꼬아 고리를 만든 모양입니다.

$\nu$가 항등치환이면 코드는 (O1+)(U1+)이고 성분이 둘입니다. 통과 $1_o$ 하나로 된 성분과 $1_u$ 하나로 된 성분이 교차점 하나에서만 만납니다. 두 다이어그램은 성분의 수가 다르므로 (3)의 (ii)에 의해 동형이 아닙니다.
:::

:::example[이름을 바꾸어도 같은 코드가 되는 경우]
세잎매듭의 다이어그램에서 $h(1) = 2$, $h(2) = 3$, $h(3) = 1$로 이름을 바꾸면 코드는 O2+ U3+ O1+ U2+ O3+ U1+이 됩니다. $1_o$부터 다시 읽으면 O1+ U2+ O3+ U1+ O2+ U3+이므로 원래의 코드입니다. 곧 $h$는 이 다이어그램에서 자기 자신으로의 동형입니다.
:::

:::counterexample[다이어그램이 아닌 자료]
O1+ U2+만 적은 것은 어떤 다이어그램의 코드도 아닙니다. 이름 1과 2가 나오므로 $C = \{1, 2\}$이어야 하는데, 통과 $1_u$와 $2_o$가 나오지 않습니다. O1+ U1−도 코드가 아닙니다. 부호는 통과가 아니라 교차점에 정하는 것이어서 1의 두 통과에 같은 부호가 적혀야 합니다.

$C = \emptyset$이고 $k = 0$인 자료도 정의에서 뺐습니다. 이 자료에는 성분이 하나도 없습니다.
:::

## 확인 질문

:::check[자료를 읽는 연습]
코드가 (O1+ O2− U3+)(U1+ O3+)(U2−)$\bigcirc$인 다이어그램의 교차점의 수, 성분의 수, 변의 수를 구하세요. $\nu(3_u)$와 통과 $1_u$로 들어오는 변은 무엇인가요?

**답.** 교차점은 1, 2, 3의 세 개입니다. 괄호가 셋이고 $\bigcirc$가 하나이므로 성분의 수는 $4$이고, (1)에 의해 변의 수는 $2 \cdot 3 + 1 = 7$입니다. 첫 괄호의 마지막 통과가 $3_u$이므로 $\nu(3_u) = 1_o$입니다. 둘째 괄호에서 $\nu(3_o) = 1_u$이므로 $1_u$로 들어오는 변은 $3_o$입니다.
:::

:::check[동형이 아닌 것을 알아보기]
O1+ O2+ U1+ U2+와 O1+ U2+ U1+ O2+는 교차점의 수, 성분의 수, 부호가 모두 같습니다. 두 다이어그램은 동형인가요?

**답.** 동형입니다. 둘째 코드를 $2_o$부터 읽으면 O2+ O1+ U2+ U1+이고, 여기서 1과 2의 이름을 맞바꾸면 O1+ O2+ U1+ U2+입니다. 코드는 어느 통과에서 읽기 시작하는지에 따라 달라 보이므로, 이름을 바꾸기 전에 시작하는 자리부터 맞추어 보는 것이 좋습니다.
:::
