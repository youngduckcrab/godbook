---
title: 교차점 지우기와 덩어리 낱말
title_en: Deleting Crossings and Block Words
aliases: [교차점 지우기, 통과 지우기, 덩어리 표시, 이어지는 낱말, deleting crossings, block presentation of a diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K12"]
level: undergrad
summary: 다이어그램에서 교차점 몇 개를 지우는 일을 처음 돌아오는 치환으로 정의한다. 지워도 성분의 수는 그대로이고, 두 번 지우기는 한 번에 지우기와 같다. 통과를 몇 덩어리의 낱말로 묶어 적으면 지우기와 자리바꿈이 낱말에서 바로 보인다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, symmetric-group, power-in-a-group, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, link-diagram, link-diagram-examples]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "2.1, pp. 7–8; 2.3, p. 9"
    checked: original
    note: "출처는 2.1절에서 가우스 다이어그램의 화살 하나를 지우는 조작(실제 교차점을 가상 교차점으로 바꾸는 것)을 두고, 화살을 다 지우면 자명한 매듭이 된다고 적으며, 화살의 일부만 남긴 것을 subdiagram 이라 부른다. 교차점 지우기 D − S 는 그 조작을 여러 화살에 한꺼번에 한 것이다. 원에서 화살을 지우는 일을 처음 돌아오는 치환으로 적고, 통과가 모두 지워진 성분을 교차점 없는 원으로 세는 것과 덩어리 표시(4)는 이 사이트가 썼다. 예시 '교차점을 모두 지우면' 은 출처의 화살을 다 지우는 말과 같은 내용이다. 2.3절은 실제 교차점 여럿을 골라 한꺼번에 가상 교차점으로 바꾼 다이어그램 D_σ 를 쓴다. 고른 교차점의 집합이 S 이면 이 항목의 D − S 이다."
  - ref: boden-virtual-knot-groups
    loc: "8절, p. 32"
    checked: original
    note: "출처는 가우스 다이어그램에서 홀수(odd)라고 정한 현을 모두 지우는 조작을 두고, 가상 매듭의 그림에서는 그 교차점을 가상 교차점으로 바꾸는 것이라고 적는다('one removes odd crossings by virtualizing them'). 교차점의 집합 하나를 한꺼번에 지우는 D − S 의 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과의 집합 $P_C$, 통과 $c_o$, $c_u$, 성분의 수, 코드, 동형 $h$와 $\hat h$는 그 항목의 것이다. 유한집합의 치환 $\sigma$와 부분집합 $A$에 대하여 $\sigma_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]이다. 곧 $A$의 원소에서 출발해 $\sigma$를 거듭 적용하다가 처음으로 다시 $A$에 드는 원소를 대응시킨다.

**교차점 지우기.** $S \subseteq C$라 하고 $P_S = S \times \{o, u\}$로 둔다. 그러면 $P_C - P_S = P_{C - S}$이다. $P_S$에 통째로 들어 있는 $\nu$의 궤도의 개수를 $m_S$라 하고
$$
\begin{aligned}
&D - S \\
&\ = (C - S,\ \varepsilon|_{C - S},\ \nu_{\downarrow P_{C - S}},\ k + m_S)
\end{aligned}
$$
로 둔다. 여기서 $\varepsilon|_{C - S}$는 $\varepsilon$을 $C - S$로 제한한 함수이다. $D - S$를 $D$에서 $S$의 **교차점을 지운** 다이어그램이라 한다. 코드로 말하면 $S$의 이름이 적힌 마디를 모두 지우고, 마디가 하나도 남지 않은 괄호는 $\bigcirc$로 바꾸는 것이다.

**이어지는 낱말과 덩어리 표시.** 서로 다른 통과를 하나 이상 늘어놓은 유한한 열 $p_1 p_2 \cdots p_m$에서 $1 \le j < m$인 모든 $j$에 대하여 $\nu(p_j) = p_{j + 1}$이면, 이 열을 $\nu$에서 **이어지는 낱말**이라 한다. 통과 하나만 적은 열은 늘 이어지는 낱말이다. $I$가 유한집합이고 각 $i \in I$에 이어지는 낱말 $W_i$가 있어 $P_C$의 모든 통과가 이 낱말들 전체에서 꼭 한 번씩 나온다고 하자. $\rho \in S_I$이고, 모든 $i \in I$에서 $W_i$의 마지막 통과의 $\nu$에 의한 값이 $W_{\rho(i)}$의 첫 통과이면, $(W_i)_{i \in I}$와 $\rho$를 $\nu$의 **덩어리 표시**라 한다. $\rho(i) = i$여도 된다.

다음이 성립한다. $S$, $T$는 $C$의 부분집합이다.

1. (성분의 수) $D - S$는 다이어그램이고, 그 성분의 수는 $D$의 성분의 수와 같다. $D - \emptyset = D$이다.
2. (두 번 지우기) $S \cap T = \emptyset$이면 $(D - S) - T = D - (S \cup T)$이다.
3. (동형) $h$가 $D$에서 $D'$으로의 동형이면 $h$를 $C - S$로 제한한 함수는 $D - S$에서 $D' - h(S)$로의 동형이다.
4. (덩어리 표시)
   - (i) (있다) 이어지는 낱말 $U_1, \dots, U_n$이 있고 어느 통과도 두 낱말에 함께 나오거나 한 낱말에 두 번 나오지 않으면, $U_1, \dots, U_n$을 모두 덩어리로 갖고 나머지 덩어리는 통과가 하나씩인 덩어리 표시가 있다.
   - (ii) (정해진다) 유한집합 $C$, 유한집합 $I$, 치환 $\rho \in S_I$와, $P_C$의 모든 통과가 전체에서 꼭 한 번씩 나오는 하나 이상의 통과의 열 $W_i$($i \in I$)가 주어지면, 이것을 덩어리 표시로 갖는 $\nu \in S_{P_C}$가 꼭 하나 있다.
   - (iii) (지우기) $(W_i)$와 $\rho$가 $\nu$의 덩어리 표시이고, 각 $W_i$에서 $P_S$의 통과를 지운 열 $W_i^{S}$에 통과가 하나 이상 남는다고 하자. 그러면 $D - S$의 교차점 없는 원의 개수는 $k$이고, $(W_i^{S})$와 같은 $\rho$는 $\nu_{\downarrow P_{C - S}}$의 덩어리 표시이다.
   - (iv) (통과를 옮기기) $(W_i)$와 $\rho$가 $\nu$의 덩어리 표시이고 $f \in S_{P_C}$이면, 각 $W_i$의 통과를 차례대로 $f$로 옮겨 적은 열 $f(W_i)$와 같은 $\rho$는 $f \nu f^{-1}$의 덩어리 표시이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The set $P_C$ of passes, the passes $c_o$, $c_u$, the number of components, codes, isomorphisms $h$ and $\hat h$ are as in that entry. For a permutation $\sigma$ of a finite set and a subset $A$, $\sigma_{\downarrow A}$ is the first-return permutation: starting from an element of $A$ we apply $\sigma$ repeatedly and take the first element that lies in $A$ again.

**Deleting crossings.** Let $S \subseteq C$ and put $P_S = S \times \{o, u\}$. Then $P_C - P_S = P_{C - S}$. Let $m_S$ be the number of orbits of $\nu$ entirely contained in $P_S$, and put
$$
\begin{aligned}
&D - S \\
&\ = (C - S,\ \varepsilon|_{C - S},\ \nu_{\downarrow P_{C - S}},\ k + m_S).
\end{aligned}
$$
Here $\varepsilon|_{C - S}$ is the restriction of $\varepsilon$ to $C - S$. $D - S$ is called the diagram obtained from $D$ by **deleting the crossings** in $S$. In terms of codes, we erase all words carrying names in $S$ and replace each pair of parentheses left empty by $\bigcirc$.

**Consecutive words and block presentations.** Let $p_1 p_2 \cdots p_m$ be a finite sequence of one or more distinct passes. If $\nu(p_j) = p_{j + 1}$ for all $j$ with $1 \le j < m$, the sequence is called a **consecutive word** for $\nu$. A sequence consisting of a single pass is always a consecutive word. Let $I$ be a finite set, and for each $i \in I$ let $W_i$ be a consecutive word, such that every pass in $P_C$ occurs exactly once in these words altogether. If $\rho \in S_I$ and, for every $i \in I$, the value of $\nu$ at the last pass of $W_i$ is the first pass of $W_{\rho(i)}$, then $(W_i)_{i \in I}$ together with $\rho$ is called a **block presentation** of $\nu$. $\rho(i) = i$ is allowed.

The following hold. $S$ and $T$ are subsets of $C$.

1. (Number of components) $D - S$ is a diagram, and it has the same number of components as $D$. $D - \emptyset = D$.
2. (Deleting twice) If $S \cap T = \emptyset$, then $(D - S) - T = D - (S \cup T)$.
3. (Isomorphism) If $h$ is an isomorphism from $D$ to $D'$, then the restriction of $h$ to $C - S$ is an isomorphism from $D - S$ to $D' - h(S)$.
4. (Block presentations)
   - (i) (Existence) If $U_1, \dots, U_n$ are consecutive words and no pass occurs in two of them or twice in one of them, then there is a block presentation having all of $U_1, \dots, U_n$ as blocks and whose remaining blocks consist of one pass each.
   - (ii) (Determination) Given a finite set $C$, a finite set $I$, a permutation $\rho \in S_I$, and sequences $W_i$ ($i \in I$) of one or more passes in which every pass in $P_C$ occurs exactly once altogether, there is exactly one $\nu \in S_{P_C}$ having this as a block presentation.
   - (iii) (Deletion) Let $(W_i)$ and $\rho$ be a block presentation of $\nu$, and suppose that the sequence $W_i^{S}$ obtained from $W_i$ by erasing the passes in $P_S$ has at least one pass for every $i$. Then the number of circles without crossings of $D - S$ is $k$, and $(W_i^{S})$ with the same $\rho$ is a block presentation of $\nu_{\downarrow P_{C - S}}$.
   - (iv) (Moving passes) Let $(W_i)$ and $\rho$ be a block presentation of $\nu$ and $f \in S_{P_C}$. Then the sequences $f(W_i)$, obtained by applying $f$ to the passes of $W_i$ in order, with the same $\rho$ form a block presentation of $f \nu f^{-1}$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws and (Z5)–(Z7) accepted earlier, and the fact that sums of integers are integers.
:::

## 직관

받아 적은 기록에서 어떤 자리의 이름을 모두 지운다고 해 봅시다. 남은 마디들은 원래의 차례대로 이어집니다. 지운 마디를 건너뛰어 다음에 남은 마디로 가는 것, 이것이 처음 돌아오는 치환입니다. 끈은 그대로 있고 그 자리에서 엇갈린다는 기록만 사라진 셈입니다. 그래서 성분의 수는 줄지 않습니다. 어떤 성분의 마디가 모두 지워졌다면 그 성분은 교차점 없는 원으로 남고, $k$에 하나로 셉니다.

덩어리 표시는 긴 기록을 몇 토막으로 잘라 보는 방법입니다. 기차를 떠올려도 좋습니다. 관심 있는 칸 몇 개를 한 덩어리로 묶고, 나머지는 칸 하나씩을 한 덩어리로 둡니다. $\rho$는 "이 덩어리 다음에 저 덩어리가 온다"는 연결표입니다. 덩어리 안에서 칸을 더하거나 빼거나 차례를 바꾸어도, 덩어리가 비지 않는 한 연결표는 그대로입니다. 한 성분이 관심 있는 덩어리 하나로만 되어 있으면 그 덩어리 다음에 자기 자신이 옵니다. $\rho(i) = i$인 경우입니다.

이 도구가 필요한 까닭은 뒤에 나올 움직임의 증명이 모두 "나머지가 어떻게 생겼든"이라는 말을 담기 때문입니다. 나머지 부분은 연결표 $\rho$와 통과 하나짜리 덩어리에 들어 있고, 증명은 관심 있는 덩어리만 고칩니다.

## 증명

:::idea
(1)과 (2)는 처음 돌아오는 치환의 궤도와 두 번 내리기에서 나온다. (4)는 이어지는 낱말의 안에서는 다음 통과가 낱말에 적혀 있고, 낱말의 끝에서는 $\rho$가 다음 낱말을 정한다는 것만 쓴다.
:::

:::hint
(2)에서 교차점 없는 원의 개수를 셀 때 $\nu$의 궤도 가운데 $P_{S \cup T}$에 통째로 든 것을, $P_S$에 통째로 든 것과 그렇지 않은 것으로 나눕니다.
:::

:::hint
(4)의 (i)에서 덩어리의 마지막 통과 $l$의 값 $\nu(l)$이 어떤 덩어리의 가운데에 있다고 해 보세요. 그 바로 앞의 통과도 $\nu$로 같은 값을 갖게 됩니다.
:::

:::proof
**(1)** $P_C$가 유한집합이므로 $\nu_{\downarrow P_{C - S}}$가 정해지고, [[first-return-permutation|처음 돌아오는 치환]]의 2에 의해 $P_{C - S}$의 치환이다. 같은 항목의 4에 의해
$$
|\operatorname{Orb}(\nu_{\downarrow P_{C - S}})| = |\operatorname{Orb}(\nu)| - m_S
$$
이다. 따라서 $|\operatorname{Orb}(\nu_{\downarrow P_{C-S}})| + (k + m_S) = |\operatorname{Orb}(\nu)| + k$이다. 이 수는 [[link-diagram|연환 다이어그램]]의 1에 의해 $1$ 이상이다. $C - S = \emptyset$이면 $\operatorname{Orb}(\nu_{\downarrow P_{C-S}})$가 공집합이므로 $k + m_S \ge 1$이다. 그러므로 $D - S$는 다이어그램의 조건을 모두 만족하고, 성분의 수는 $D$와 같다. $S = \emptyset$이면 $m_\emptyset = 0$이고(궤도는 공집합이 아니다) 처음 돌아오는 치환의 1의 (iv)에 의해 $\nu_{\downarrow P_C} = \nu$이므로 $D - \emptyset = D$이다.

**(2)** 두 쪽의 교차점의 집합은 $C - (S \cup T)$이고 부호는 $\varepsilon$의 제한이다. 처음 돌아오는 치환의 5를 $A = P_{C - S}$, $B = P_{C - (S \cup T)}$에 쓰면 두 쪽의 다음 통과의 치환이 같다. 교차점 없는 원의 개수를 센다. $\theta = \nu_{\downarrow P_{C - S}}$의 궤도 가운데 $P_T$에 통째로 든 것의 개수를 $m$이라 하자. 처음 돌아오는 치환의 4에 의해, $P_{C - S}$와 만나는 $\nu$의 궤도 $O$에 $O \cap P_{C - S}$를 대응시키는 함수는 $\operatorname{Orb}(\theta)$로의 전단사이다. $O \cap P_{C - S} \subseteq P_T$인 것은 정확히 $O \subseteq P_S \cup P_T = P_{S \cup T}$일 때이다. 따라서 $m$은 $P_{S \cup T}$에 통째로 들었지만 $P_S$에 통째로 들지는 않은 $\nu$의 궤도의 개수이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $m_S + m = m_{S \cup T}$이다. 두 쪽의 교차점 없는 원의 개수는 $k + m_S + m$과 $k + m_{S \cup T}$로 같다.

**(3)** $D' = (C', \varepsilon', \nu', k')$이라 하자. $\nu' \circ \hat h = \hat h \circ \nu$에서 모든 정수 $n \ge 0$에 대하여 $\nu'^n \circ \hat h = \hat h \circ \nu^n$이다([[mathematical-induction|귀납법]]). $\hat h$는 $P_{C - S}$를 $P_{C' - h(S)}$로, $P_S$를 $P_{h(S)}$로 옮기는 전단사이다. 따라서 $p \in P_{C - S}$에서 $\nu^n(p) \in P_{C - S}$인 가장 작은 자연수 $n$은 $\nu'^n(\hat h(p)) \in P_{C' - h(S)}$인 가장 작은 자연수이고, 두 처음 돌아오는 치환은 $\hat h$로 옮겨진다. 연환 다이어그램의 3의 (ii)에 의해 $O$에 $\hat h(O)$를 대응시키는 것은 궤도 사이의 전단사이고 $O \subseteq P_S$인 것은 정확히 $\hat h(O) \subseteq P_{h(S)}$일 때이므로, 새로 생기는 교차점 없는 원의 개수도 같다. 부호의 조건은 제한해도 성립한다.

**(4)** (i) $U_1, \dots, U_n$에 나오지 않는 통과마다 그 통과 하나로 된 낱말을 만들어 $U_1, \dots, U_n$과 함께 $(W_i)_{i \in I}$라 하자. $P_C$의 모든 통과가 전체에서 꼭 한 번씩 나온다. $W_i$의 첫 통과를 $a_i$, 마지막 통과를 $l_i$라 하자.

$\nu(l_i)$가 어떤 $W_j$의 첫 통과임을 보인다. $\nu(l_i)$는 어떤 $W_j$에 나온다. 그것이 $W_j$의 첫 통과가 아니라면 $W_j$에서 바로 앞의 통과를 $q$라 할 때 $W_j$가 이어지는 낱말이므로 $\nu(q) = \nu(l_i)$이고, $\nu$가 단사이므로 $q = l_i$이다. 그러면 $l_i$는 $W_i$와 $W_j$에 나오므로 $j = i$인데, $q$는 $W_j$의 마지막 통과가 아니고 $l_i$는 $W_i$의 마지막 통과이므로 모순이다.

따라서 $\nu(l_i) = a_{\rho(i)}$인 $\rho(i) \in I$가 하나씩 정해진다. $\rho(i) = \rho(j)$이면 $\nu(l_i) = \nu(l_j)$이고 $l_i = l_j$이므로 $i = j$이다. $I$는 유한집합이고 $\rho : I \to I$는 단사이므로 전단사이다. 실제로 $\rho(I) \ne I$라면 $I$에서 자신의 진부분집합 $\rho(I)$로의 단사가 있게 되어 [[subset-of-finite-set|유한집합의 부분집합]]의 3과 어긋난다.

(ii) 통과 $p$는 꼭 하나의 $W_i$의 꼭 한 자리에 나온다. $p$가 $W_i$의 마지막 통과가 아니면 $\nu(p)$를 $W_i$에서 $p$ 바로 다음의 통과로, 마지막 통과이면 $\nu(p)$를 $W_{\rho(i)}$의 첫 통과로 정한다. 덩어리 표시의 조건은 정확히 이 두 규칙이므로 이런 함수는 하나뿐이다. 이 $\nu$는 전단사이다. $W_i$의 첫 통과가 아닌 통과는 바로 앞의 통과에서만 오고, $W_i$의 첫 통과는 $W_{\rho^{-1}(i)}$의 마지막 통과에서만 오기 때문이다.

(iii) $p$가 $W_i^{S}$의 통과라 하고 $p$에서 $\nu$를 거듭 적용한다. $p$가 $W_i^{S}$의 마지막 통과가 아니면, $W_i$에서 $p$ 다음에 나오는 $P_S$의 통과들을 지난 뒤 처음으로 만나는 $P_{C - S}$의 통과는 $W_i^{S}$에서 $p$ 바로 다음의 통과이다. $p$가 $W_i^{S}$의 마지막 통과이면 $W_i$에서 $p$ 다음에 나오는 통과는 모두 $P_S$에 든다. 이것들을 지나면 $W_{\rho(i)}$의 첫 통과로 가고, $W_{\rho(i)}^{S}$에 통과가 하나 이상 있으므로 처음으로 만나는 $P_{C - S}$의 통과는 $W_{\rho(i)}^{S}$의 첫 통과이다. 처음 돌아오는 치환의 1의 (iii)에 의해 이것이 $\nu_{\downarrow P_{C - S}}(p)$이다. 따라서 $(W_i^{S})$와 $\rho$는 덩어리 표시이다.

또 $\nu$의 궤도는 모두 $P_{C - S}$와 만난다. 궤도의 통과 하나가 $W_i$에 있으면 $\nu$를 거듭 적용해 $W_i$의 끝을 지나 $W_{\rho(i)}$의 모든 통과를 지나는데, 그 가운데 $P_{C - S}$의 통과가 있기 때문이다. 따라서 $m_S = 0$이고 $D - S$의 교차점 없는 원의 개수는 $k$이다.

(iv) $\nu' = f \nu f^{-1}$로 두면 모든 통과 $p$에서 $\nu'(f(p)) = f(\nu(p))$이다. $q$가 $W_i$에서 $p$ 바로 다음의 통과이면 $\nu(p) = q$이므로 $\nu'(f(p)) = f(q)$이고, $p$가 $W_i$의 마지막 통과이면 $\nu(p) = a_{\rho(i)}$이므로 $\nu'(f(p)) = f(a_{\rho(i)})$이다. $f$가 전단사이므로 $P_C$의 모든 통과가 $f(W_i)$들 전체에 꼭 한 번씩 나온다.
:::

## 예시와 반례

:::example[세잎매듭에서 교차점 하나를 지우기]
[[link-diagram-examples|오른손 세잎매듭]]의 다이어그램 O1+ U2+ O3+ U1+ O2+ U3+에서 교차점 3을 지우면 O1+ U2+ U1+ O2+가 됩니다. $\nu_{\downarrow}(2_u)$는 $2_u \to 3_o \to 1_u$로 가서 $1_u$이고, $\nu_{\downarrow}(2_o)$는 $2_o \to 3_u \to 1_o$로 가서 $1_o$입니다. $2_o$부터 읽으면 O2+ O1+ U2+ U1+이므로, 이름을 맞바꾸면 가상 세잎매듭의 다이어그램입니다.
:::

:::example[교차점을 모두 지우면]
$S = C$이면 $D - C$에는 교차점이 없고, (1)에 의해 성분의 수가 그대로이므로 $D - C$는 $D$의 성분의 수만큼 $\bigcirc$를 적은 다이어그램입니다. 매듭 다이어그램에서 교차점을 모두 지우면 $\bigcirc$가 됩니다. 지우기는 매듭을 푸는 일이 아닙니다. 끈이 엇갈린다는 기록을 없애는 일이어서, 어떤 매듭 다이어그램에서 시작해도 같은 결과가 나옵니다.
:::

:::example[한 성분이 덩어리 하나인 덩어리 표시]
코드가 (O1+ O2+)(U1+ U2+)인 다이어그램에서 이어지는 낱말 $1_o 2_o$를 덩어리로 잡아 봅시다. 나머지 덩어리는 $1_u$와 $2_u$입니다. $\nu(2_o) = 1_o$이므로 덩어리 $1_o 2_o$ 다음에는 자기 자신이 옵니다. 덩어리 $1_u$ 다음에는 $2_u$가, $2_u$ 다음에는 $1_u$가 옵니다.

같은 다이어그램에서 $2_o 1_o$도 이어지는 낱말입니다. $\nu(2_o) = 1_o$이기 때문입니다. 통과가 둘뿐인 성분은 두 가지 차례로 읽을 수 있고, 어느 쪽을 덩어리로 잡아도 됩니다.
:::

:::counterexample[덩어리가 비면 원의 개수가 달라진다]
(4)의 (iii)에서 덩어리마다 통과가 남는다는 가정을 빼면 결론이 거짓이 될 수 있습니다. 코드가 (O1+ O2+)(U1+ U2+)인 다이어그램에서 덩어리를 $1_o 2_o$, $1_u 2_u$로 잡고 $S = \{1, 2\}$를 지우면 두 덩어리가 모두 빕니다. $D - S$는 $\bigcirc\bigcirc$이고 교차점 없는 원의 개수가 $0$에서 $2$로 늘었습니다.
:::

## 확인 질문

:::check[지우는 순서]
8자 매듭의 다이어그램 O1− U2− O3+ U4+ O2− U1− O4+ U3+에서 1을 지우고 나서 2를 지운 결과와, 2를 지우고 나서 1을 지운 결과는 같은가요? 결과의 코드를 적어 보세요.

**답.** (2)에 의해 둘 다 $D - \{1, 2\}$이므로 같습니다. 코드에서 1과 2의 마디를 지우면 O3+ U4+ O4+ U3+입니다.
:::

:::check[사이에 끼운 통과]
$\nu$의 덩어리 표시에 덩어리 $1_o 2_o$가 있습니다. 새 교차점 $p$, $q$의 통과로 이 덩어리를 $1_o 2_o p_o q_o$로 바꾸고, 다른 덩어리 $1_u$를 $1_u p_u q_u$로 바꾸었습니다. 이렇게 얻은 다이어그램에서 $p$, $q$를 지우면 무엇이 되나요?

**답.** 원래의 다이어그램입니다. 지운 뒤의 덩어리는 $1_o 2_o$와 $1_u$이고 비지 않았으며 $\rho$가 같으므로, (4)의 (iii)과 (ii)에 의해 다음 통과의 치환과 교차점 없는 원의 개수가 원래와 같습니다. $2_o$ 다음에 무엇이 오는지는 물을 필요가 없었습니다.
:::
