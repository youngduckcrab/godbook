---
title: 다이어그램의 서로소인 합
title_en: Disjoint Union of Diagrams
aliases: [서로소인 합, 다이어그램을 나란히 놓기, 교차점의 이름이 겹치지 않는 사본, disjoint union of link diagrams, split union]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 교차점의 이름이 겹치지 않는 두 다이어그램의 자료를 그대로 합친 것을 서로소인 합이라 한다. 성분의 수와 꼬임수는 더해지고 두 쪽에서 하나씩 고른 성분의 연결수는 0이다. 합의 한쪽을 동치인 다이어그램으로 바꾸어도 결과는 동치이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, sum-over-a-finite-set, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, components-and-moves, writhe, linking-number]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V.2절, p. 33 (텍스트 1432–1435줄)"
    checked: original
    note: "출처는 그래프의 서로소인 합을 곱으로 삼으면 가환인 반군이 된다고 적는다. (2)의 (iii)은 다이어그램에 관한 같은 꼴의 사실이다. 진술의 (1)–(5)는 이 사이트가 자료의 말로 썼다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "7절, p. 25"
    checked: original
    note: "출처는 곡면 위의 다이어그램에 관한 등식을 증명하면서, 두 변이 다이어그램의 서로소인 합에서 더해진다는 것을 써서 연결인 경우로 줄인다. (4)의 꼬임수처럼 합에서 더해지는 양을 다루는 방법이다."
  - ref: przytycki-3-coloring
    loc: "Theorem 3.6의 증명, p. 20"
    checked: original
    note: "출처는 다이어그램 D 에 자명한 성분 하나를 더한 D′ 의 군을 D 의 군과 견준다. 이 항목의 기호로 D′ 은 D ⊔ ○ 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$와 $D' = (C', \varepsilon', \nu', k')$이 [[link-diagram|연환 다이어그램]]이라 하자. 통과, 변, 성분, 동형은 그 항목의 것이다. $\operatorname{Comp}$은 [[components-and-moves|성분은 움직임으로 옮겨진다]], $D - S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], R1, R2, R3은 [[reidemeister-moves|라이데마이스터 움직임]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\operatorname{wr}$는 [[writhe|꼬임수]], $\operatorname{lk}$는 [[linking-number|두 성분의 연결수]]의 것이다.

**서로소인 합.** $C \cap C' = \emptyset$이라 하자. $C \cup C'$ 위의 함수 $\varepsilon \cup \varepsilon'$을 $C$에서 $\varepsilon$, $C'$에서 $\varepsilon'$과 같은 것으로, $P_{C \cup C'} = P_C \cup P_{C'}$의 치환 $\nu \cup \nu'$을 $P_C$에서 $\nu$, $P_{C'}$에서 $\nu'$과 같은 것으로 정하고
$$
\begin{aligned}
&D \sqcup D' \\
&\ = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu \cup \nu',\ k + k')
\end{aligned}
$$
로 둔다. 이것을 $D$와 $D'$의 **서로소인 합**(disjoint union)이라 한다. 코드로 말하면 두 코드를 이어 적고 $\bigcirc$를 뒤로 모은 것이다.

$D'$의 변을 $D \sqcup D'$의 변으로 읽는 함수 $\iota : E_{D'} \to E_{D \sqcup D'}$을, 통과는 그대로 두고 $\iota(i, w) = (k + i, w)$로 정한다. $D$의 변은 그대로 $D \sqcup D'$의 변이다.

$C \cap C' \ne \emptyset$일 때에는 $D'$을 교차점의 이름이 $C$와 겹치지 않는 동형인 다이어그램으로 바꾸어 합친다. 아래 (2)에 의해 이런 다이어그램이 있고, 무엇으로 바꾸든 결과는 동형이다. 다음 진술에서 $D \sqcup D'$이라 쓸 때에는 늘 $C \cap C' = \emptyset$이라고 가정한다.

1. (성분) $D \sqcup D'$은 다이어그램이고 교차점의 수는 $|C| + |C'|$이다. $\operatorname{Comp}(D \sqcup D')$은 서로소인 두 집합 $\operatorname{Comp}(D)$와 $\{\iota(Y) : Y \in \operatorname{Comp}(D')\}$의 합집합이고, 성분의 수는 $D$와 $D'$의 성분의 수의 합이다.
2. (이름과 차례)
   - (i) $F$가 유한집합이면, 교차점의 집합이 $F$와 서로소이고 $D$와 동형인 다이어그램이 있다.
   - (ii) $D$가 $D_1$과, $D'$이 $D'_1$과 동형이고 $D_1$과 $D'_1$의 교차점의 집합이 서로소이면 $D \sqcup D'$은 $D_1 \sqcup D'_1$과 동형이다.
   - (iii) $D \sqcup D' = D' \sqcup D$이다. $C''$이 $C$와도 $C'$과도 서로소이고 $D'' = (C'', \varepsilon'', \nu'', k'')$이 다이어그램이면 $(D \sqcup D') \sqcup D'' = D \sqcup (D' \sqcup D'')$이다. $D \sqcup \bigcirc = (C, \varepsilon, \nu, k + 1)$이다.
3. (움직임과 동치)
   - (i) $S \subseteq C$이면 $(D \sqcup D') - S = (D - S) \sqcup D'$이다.
   - (ii) $D$에서 R1, R2, R3 가운데 하나로 $D_1$을 얻으면, $D \sqcup D'$에서 같은 종류의 움직임으로 $D_1 \sqcup D'$을 얻는다.
   - (iii) $D \sim D_1$이고 $D' \sim D'_1$이며 $D_1$과 $D'_1$의 교차점의 집합이 서로소이면 $D \sqcup D' \sim D_1 \sqcup D'_1$이다.
4. (꼬임수와 연결수) $\operatorname{wr}(D \sqcup D') = \operatorname{wr}(D) + \operatorname{wr}(D')$이다. $X_1 \ne X_2$가 $D$의 성분이고 $Y_1 \ne Y_2$가 $D'$의 성분이면
   $$
   \begin{aligned}
   &\operatorname{lk}_{X_1, X_2}(D \sqcup D') \\
   &\ = \operatorname{lk}_{X_1, X_2}(D), \\
   &\operatorname{lk}_{\iota(Y_1), \iota(Y_2)}(D \sqcup D') \\
   &\ = \operatorname{lk}_{Y_1, Y_2}(D')
   \end{aligned}
   $$
   이고 $\operatorname{lk}_{X_1, \iota(Y_1)}(D \sqcup D') = \operatorname{lk}_{\iota(Y_1), X_1}(D \sqcup D') = 0$이다.
5. (세 조작) $(D \sqcup D')^- = D^- \sqcup D'^-$, $(D \sqcup D')^{\mathsf r} = D^{\mathsf r} \sqcup D'^{\mathsf r}$, $(D \sqcup D')^{\times} = D^{\times} \sqcup D'^{\times}$이다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ and $D' = (C', \varepsilon', \nu', k')$ be link diagrams. Passes, edges, components and isomorphisms are as in that entry; $\operatorname{Comp}$, $D - S$, the moves R1, R2, R3, $\sim$, $D^-$, $D^{\mathsf r}$, $D^{\times}$, the writhe $\operatorname{wr}$ and linking numbers $\operatorname{lk}$ are as in the corresponding entries.

**Disjoint union.** Suppose $C \cap C' = \emptyset$. Let $\varepsilon \cup \varepsilon'$ be the function on $C \cup C'$ equal to $\varepsilon$ on $C$ and to $\varepsilon'$ on $C'$, let $\nu \cup \nu'$ be the permutation of $P_{C \cup C'} = P_C \cup P_{C'}$ equal to $\nu$ on $P_C$ and to $\nu'$ on $P_{C'}$, and put
$$
\begin{aligned}
&D \sqcup D' \\
&\ = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu \cup \nu',\ k + k').
\end{aligned}
$$
This is the **disjoint union** of $D$ and $D'$. In terms of codes, we write the two codes one after the other and move the symbols $\bigcirc$ to the end.

The function $\iota : E_{D'} \to E_{D \sqcup D'}$, which reads edges of $D'$ as edges of $D \sqcup D'$, fixes passes and sends $(i, w)$ to $(k + i, w)$. Edges of $D$ are edges of $D \sqcup D'$ as they are.

If $C \cap C' \ne \emptyset$, we replace $D'$ by an isomorphic diagram whose crossings have names disjoint from $C$ and then take the union. By (2) below such a diagram exists, and the result does not depend on the choice up to isomorphism. In the following statements, writing $D \sqcup D'$ always assumes $C \cap C' = \emptyset$.

1. (Components) $D \sqcup D'$ is a diagram with $|C| + |C'|$ crossings. $\operatorname{Comp}(D \sqcup D')$ is the union of the two disjoint sets $\operatorname{Comp}(D)$ and $\{\iota(Y) : Y \in \operatorname{Comp}(D')\}$, and the number of components is the sum of those of $D$ and $D'$.
2. (Names and order)
   - (i) If $F$ is a finite set, there is a diagram isomorphic to $D$ whose set of crossings is disjoint from $F$.
   - (ii) If $D$ is isomorphic to $D_1$ and $D'$ to $D'_1$, and the sets of crossings of $D_1$ and $D'_1$ are disjoint, then $D \sqcup D'$ is isomorphic to $D_1 \sqcup D'_1$.
   - (iii) $D \sqcup D' = D' \sqcup D$. If $D'' = (C'', \varepsilon'', \nu'', k'')$ is a diagram and $C''$ is disjoint from both $C$ and $C'$, then $(D \sqcup D') \sqcup D'' = D \sqcup (D' \sqcup D'')$. Also $D \sqcup \bigcirc = (C, \varepsilon, \nu, k + 1)$.
3. (Moves and equivalence)
   - (i) If $S \subseteq C$, then $(D \sqcup D') - S = (D - S) \sqcup D'$.
   - (ii) If one of R1, R2, R3 on $D$ gives $D_1$, then a move of the same kind on $D \sqcup D'$ gives $D_1 \sqcup D'$.
   - (iii) If $D \sim D_1$ and $D' \sim D'_1$, and the sets of crossings of $D_1$ and $D'_1$ are disjoint, then $D \sqcup D' \sim D_1 \sqcup D'_1$.
4. (Writhe and linking numbers) $\operatorname{wr}(D \sqcup D') = \operatorname{wr}(D) + \operatorname{wr}(D')$. If $X_1 \ne X_2$ are components of $D$ and $Y_1 \ne Y_2$ are components of $D'$, then
   $$
   \begin{aligned}
   &\operatorname{lk}_{X_1, X_2}(D \sqcup D') \\
   &\ = \operatorname{lk}_{X_1, X_2}(D), \\
   &\operatorname{lk}_{\iota(Y_1), \iota(Y_2)}(D \sqcup D') \\
   &\ = \operatorname{lk}_{Y_1, Y_2}(D'),
   \end{aligned}
   $$
   and $\operatorname{lk}_{X_1, \iota(Y_1)}(D \sqcup D') = \operatorname{lk}_{\iota(Y_1), X_1}(D \sqcup D') = 0$.
5. (Three operations) $(D \sqcup D')^- = D^- \sqcup D'^-$, $(D \sqcup D')^{\mathsf r} = D^{\mathsf r} \sqcup D'^{\mathsf r}$, $(D \sqcup D')^{\times} = D^{\times} \sqcup D'^{\times}$.

For the arithmetic of integers the proof uses the laws accepted in earlier entries, and the fact that sums of integers are integers.
:::

## 직관

탁자 왼쪽에 매듭 하나, 오른쪽에 다른 매듭 하나를 놓습니다. 두 끈은 서로 닿지 않습니다. 이 둘을 한 연환으로 보는 것이 서로소인 합입니다. 기록은 두 기록을 나란히 적은 것이고, 조심할 것은 이름뿐입니다. 왼쪽에도 교차점 1이 있고 오른쪽에도 교차점 1이 있으면 한쪽의 이름을 바꾸어야 합니다.

왼쪽 끈만 움직이면 오른쪽 기록은 그대로입니다. 그래서 한쪽에서 할 수 있는 움직임은 합에서도 할 수 있습니다. 한 가지 번거로운 점은 움직임의 열을 따라가는 동안 교차점이 새로 생긴다는 것입니다. 새 교차점의 이름이 우연히 오른쪽에서 쓰는 이름일 수 있습니다. 증명에서는 왼쪽의 이름을 처음부터 끝까지 한꺼번에 바꾸어 이 충돌을 피합니다.

## 증명

:::idea
대부분은 두 쪽이 섞이지 않는다는 것에서 바로 나온다. (3)의 (iii)만 이름을 바꾸는 준비가 필요하다. 왼쪽 열에 나오는 모든 교차점 $c$를 $(c, t)$로 바꾸되, 정수 $t$를 오른쪽의 이름과 겹치지 않게 고른다.
:::

:::hint
유한집합 $F$가 주어졌을 때, $F$의 원소 가운데 $(c, t)$($t$는 정수) 꼴인 것의 둘째 자리에 나오는 정수는 유한 개뿐입니다.
:::

:::proof
**(1)** $C \cup C'$은 유한집합이고 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 원소가 $|C| + |C'|$개이다. $P_C$와 $P_{C'}$은 서로소이고 $\nu$, $\nu'$이 각각의 치환이므로 $\nu \cup \nu'$은 $P_{C \cup C'}$의 치환이다. $k + k' \ge 0$이고, $C \cup C' = \emptyset$이면 $k \ge 1$이고 $k' \ge 1$이므로 $k + k' \ge 1$이다. 따라서 $D \sqcup D'$은 다이어그램이다. $p \in P_C$이면 $(\nu \cup \nu')^n(p) = \nu^n(p)$이고 $P_{C'}$에서도 같으므로, $\nu \cup \nu'$의 궤도는 $\nu$의 궤도와 $\nu'$의 궤도 전체이다. 교차점 없는 원 $\{(i, w)\}$($1 \le i \le k + k'$)은 $i \le k$이면 $D$의 원이고 $i > k$이면 $D'$의 원 $\{(i - k, w)\}$의 $\iota$에 의한 상이다. 두 집합이 서로소이고 $\iota$가 단사이므로 성분의 수는 더해진다.

**(2)** (i) $F$의 원소 가운데 어떤 $c \in C$와 정수 $t$로 $(c, t)$ 꼴인 것은 유한 개이므로, 거기에 나오지 않는 정수 $t$가 있다. $C_1 = C \times \{t\}$는 $F$와 서로소이고, $c$에 $(c, t)$를 대응시키는 함수 $h : C \to C_1$은 전단사이다. $\varepsilon$과 $\nu$를 $h$와 $\hat h$로 옮기고 $k$를 그대로 두면 $h$가 동형이 되는 다이어그램을 얻는다.

(ii) 두 동형 $h$, $h'$을 합친 함수 $C \cup C' \to C_1 \cup C'_1$은 전단사이고, 부호와 다음 통과의 조건은 $C$ 쪽과 $C'$ 쪽에서 따로 성립한다. $k + k'$도 같다.

(iii) 합집합과 정수의 덧셈은 차례와 묶는 방법에 상관없다. $\bigcirc$는 교차점이 없고 원이 하나이다.

**(3)** (i) 두 쪽의 교차점의 집합은 $(C - S) \cup C'$이고 부호도 같다. $\nu \cup \nu'$은 $P_{C'}$에서 $\nu'$과 같고 $P_{C'}$은 지워지지 않으므로, [[first-return-permutation|처음 돌아오는 치환]]의 1의 (iv)에 의해 $P_{C'}$에서 처음 돌아오는 치환은 $\nu'$이다. $P_{C - S}$의 통과에서 출발하면 $P_C$ 안에만 머물므로 처음 돌아오는 치환은 $\nu_{\downarrow P_{C - S}}$이다. $P_S$에 통째로 든 궤도는 $\nu$의 궤도이므로 두 쪽의 원의 개수는 $k + k' + m_S$로 같다.

(ii) 세 움직임의 조건은 $C$의 교차점의 부호와 그 통과의 $\nu$에 의한 값만 말하므로 $D$에서 성립하면 $D \sqcup D'$에서도 성립한다. R1과 R2의 결과는 (i)에서 나온다. R3에서 쓰는 $f$는 $P_{C'}$의 통과를 움직이지 않으므로 $f(\nu \cup \nu')f = (f\nu f) \cup \nu'$이고, 결과는 $D_1 \sqcup D'$이다.

(iii) $D_1$과 $D'_1$의 교차점의 집합을 $C_1$, $C'_1$이라 하자. 먼저 다음을 보인다.

(보조 사실) $F$가 유한집합이고 $D \sim D_1$이면, $D$와 동형인 $\tilde D$에서 $D_1$과 동형인 $\tilde D_1$로 가는 동치의 열로서, 모든 항의 교차점의 집합이 $F$와 서로소인 것이 있다.

$D \sim D_1$을 주는 열 $E_0, \dots, E_n$을 잡는다. 여기에 나오는 교차점은 모두 합해 유한 개이므로, 그런 교차점 $c$로 만든 $(c, t)$가 하나도 $F$에 들지 않는 정수 $t$가 있다. $E_j$의 교차점 $c$를 모두 $(c, t)$로 바꾼 다이어그램을 $\tilde E_j$라 하자. $E_{j-1}$과 $E_j$가 동형이면 $\tilde E_{j-1}$과 $\tilde E_j$도 동형이다. 둘 가운데 한쪽 $E$에서 움직임으로 다른 쪽 $E'$을 얻는다고 하자. [[reidemeister-moves|라이데마이스터 움직임]]의 4에 의해 $\tilde E$에서 같은 종류의 움직임으로 $E'$과 동형인 다이어그램 $G$를 얻고, $G$는 $\tilde E'$과도 동형이다. 움직임은 새 교차점을 만들지 않으므로 $G$의 교차점은 $\tilde E$의 교차점이고 $F$에 들지 않는다. 그래서 $\tilde E$와 $\tilde E'$ 사이에 $G$를 끼워 넣는다. $\tilde D = \tilde E_0$, $\tilde D_1 = \tilde E_n$이다.

$F = C'$으로 보조 사실을 써서 얻은 열의 모든 항에 $D'$을 합친다. 이웃한 두 항은 동형이거나 움직임 하나로 이어지므로, (2)의 (ii)와 방금 보인 (ii)에 의해 합친 뒤에도 그러하다. 따라서 $\tilde D \sqcup D' \sim \tilde D_1 \sqcup D'$이고, (2)의 (ii)에 의해 $D \sqcup D' \sim \tilde D_1 \sqcup D'$이다. $\tilde D_1$의 교차점의 집합을 $F$로 하고 $D' \sim D'_1$에 보조 사실을 쓰면, (2)의 (iii)에 의해 두 쪽의 차례는 상관없으므로 같은 방법으로 $\tilde D_1 \sqcup D' \sim \tilde D_1 \sqcup \tilde D'_1$이다. 여기서 $\tilde D'_1$은 $D'_1$과 동형이다. $C_1 \cap C'_1 = \emptyset$이므로 (2)의 (ii)에 의해 $\tilde D_1 \sqcup \tilde D'_1$은 $D_1 \sqcup D'_1$과 동형이다.

**(4)** 꼬임수는 [[sum-over-a-finite-set|유한집합 위의 합]]의 5의 (i)에서 나온다. 교차점 $c$의 두 통과는 $c \in C$이면 둘 다 $P_C$에, $c \in C'$이면 둘 다 $P_{C'}$에 있다. (1)에 의해 $D$의 성분의 통과는 $P_C$에만, $\iota(Y)$의 통과는 $P_{C'}$에만 있으므로 $C_{X_1, X_2}(D \sqcup D') = C_{X_1, X_2}(D)$이고 $C_{\iota(Y_1), \iota(Y_2)}(D \sqcup D') = C_{Y_1, Y_2}(D')$이며, 두 쪽에서 하나씩 고른 성분이 만나는 교차점은 없다.

**(5)** 거울상은 부호만 바꾸고, $(\nu \cup \nu')^{-1} = \nu^{-1} \cup \nu'^{-1}$이며, $\tau_{C \cup C'}$은 $P_C$에서 $\tau_C$, $P_{C'}$에서 $\tau_{C'}$과 같다. 원의 개수는 세 조작에서 그대로이다.
:::

## 예시와 반례

:::example[호프 연환과 세잎매듭을 나란히 놓기]
[[link-diagram-examples|다이어그램의 예]]의 호프 연환 (O1+ U2+)(O2+ U1+)과 오른손 세잎매듭 O1+ U2+ O3+ U1+ O2+ U3+은 둘 다 이름 1, 2를 씁니다. 세잎매듭의 1, 2, 3을 4, 5, 6으로 바꾸면 합은

> (O1+ U2+)(O2+ U1+)(O4+ U5+ O6+ U4+ O5+ U6+)

입니다. 성분의 수는 $3$, 꼬임수는 $2 + 3 = 5$이고, 셋째 성분과 앞의 두 성분 사이의 연결수는 모두 $0$입니다.
:::

:::example[같은 다이어그램 둘]
$D \sqcup D$는 $C = \emptyset$일 때만 바로 정해집니다. 그 밖에는 한쪽을 사본으로 바꾸어야 합니다. 가상 호프 연환의 다이어그램 (O1+)(U1+) 둘을 나란히 놓은 것은 (O1+)(U1+)(O2+)(U2+)입니다. 1과 2를 맞바꾸는 함수는 두 사본을 맞바꾸는 동형입니다.
:::

:::counterexample[성분이 둘이라고 서로소인 합은 아니다]
호프 연환의 다이어그램은 성분이 둘이지만 매듭 다이어그램 둘의 서로소인 합과 동치가 아닙니다. 매듭 다이어그램 둘의 서로소인 합이라면 (4)에 의해 두 연결수가 $0$인데, 호프 연환의 두 연결수는 $1$이기 때문입니다.
:::

## 확인 질문

:::check[원을 여러 개 더하기]
$D \sqcup \bigcirc \sqcup \bigcirc$의 교차점의 수, 성분의 수, 꼬임수는 $D$의 것과 어떻게 다른가요?

**답.** 교차점의 수와 꼬임수는 그대로이고 성분의 수만 $2$ 늘어납니다. $\bigcirc$에는 교차점이 없으므로 이름이 겹칠 걱정도 없습니다.
:::

:::check[한쪽이 풀리면]
$D$가 자명한 매듭 다이어그램이면 $D \sqcup D'$은 무엇과 동치인가요?

**답.** (3)의 (iii)에 의해 $\bigcirc \sqcup D'$, 곧 $D'$에 교차점 없는 원 하나를 더한 다이어그램과 동치입니다.
:::
