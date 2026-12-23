---
title: 연결합
title_en: Connected Sum of Diagrams
aliases: [다이어그램의 연결합, 자리를 정한 연결합, 매듭의 합, connected sum, connected sum of link diagrams, composition of knots]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 두 다이어그램에서 변을 하나씩 잘라 방향에 맞게 이어 붙인 것을 그 자리에서의 연결합이라 한다. 꼬임수는 더해지고 연결수는 이어 붙인 성분에서만 합쳐진다. 자른 변을 쓰지 않는 움직임은 연결합에서도 할 수 있고, 어느 성분의 변을 자르는지에 따라 결과가 동치가 아닐 수 있다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, symmetric-group, cycle-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, sum-over-a-finite-set, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, components-and-moves, writhe, linking-number, linking-number-examples, disjoint-union-of-diagrams]
proof: full
sources:
  - ref: przytycki-trieste-look
    loc: "각주 7, p. 11; Fig. 1.10, p. 12"
    checked: original
    note: "출처는 다이어그램을 두 점에서만 자르는 단순닫힌곡선으로 연결합을 정의하고, 연환의 연결합은 하나로 정해지지 않을 수 있으며 이어 붙이는 성분과 방향에 따라 달라질 수 있다고 적는다. (7)은 성분에 따라 달라지는 예를 이 항목의 자료로 증명한 것이다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "6절, p. 13; Corollary 18, p. 14; 6절 끝, p. 16"
    checked: original
    note: "출처는 곡면 위의 다이어그램에서 자르는 점 x_1, x_2 를 정해 연결합을 만들고, 일반적으로 다이어그램, 이어 붙이는 성분, 자르는 점에 따라 달라진다고 적는다. 한쪽이 구면 위의 다이어그램이면 자르는 점에 상관없다는 것이 출처의 Lemma 16 이다. 이 항목이 자리 p, q 를 기호에 붙이는 까닭이 이것이다. Corollary 18 에는 적절한(adequate) 다이어그램으로 나타나는 연환에서 꼬임수가 더해진다는 등식이 있다. (3)의 꼬임수의 등식은 다이어그램마다 성립하는 것이다. 16쪽도 기시노 매듭이 자명한 가상 매듭 둘의 연결합이라고 적는다('the Kishino knot is the connected sum of two virtual unknots')."
  - ref: kauffman-knot-diagrammatics
    loc: "7.2절, pp. 71–72 (텍스트 2573–2595줄, 2639줄); p. 88 (텍스트 3342–3343줄)"
    checked: original
    note: "출처는 자명한 가상 다이어그램 둘의 연결합이 자명하지 않은 가상 매듭(Kishino knot)일 수 있다고 적는다('It is possible to take the connected sum of two trivial virtual diagrams and obtain a non-trivial virtual knot'). '자명한 매듭 둘의 연결합' 블록이 이 말을 인용한다. 72쪽은 거꾸로 자명하지 않은 두 가상 매듭의 연결합이 자명할 수 있는지를 묻는다. 88쪽에는 오른손 세잎매듭과 8자 매듭의 연결합이 나오는데, 예시 '세잎매듭과 8자 매듭을 잇기' 와 같은 두 매듭이다."
  - ref: boden-virtual-knot-groups
    loc: "7절의 Theorem 7.10 앞, p. 28"
    checked: original
    note: "출처는 연결합이 가상 매듭에서는 잘 정의된 조작이 아니라고 적는다('connected sum is not a well-defined procedure for virtual knots'). 자리를 기호에 적는 까닭이 여기에도 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$와 $D' = (C', \varepsilon', \nu', k')$이 [[link-diagram|연환 다이어그램]]이고 $C \cap C' = \emptyset$이라 하자. 통과와 변의 집합 $E_D$, 동형 $\hat h$는 그 항목의 것이다. $\operatorname{Comp}$은 [[components-and-moves|성분은 움직임으로 옮겨진다]], $D \sqcup D'$과 $\nu \cup \nu'$, $\varepsilon \cup \varepsilon'$은 [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]], $D - S$와 $P_S$, $m_S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], R1, R2, R3은 [[reidemeister-moves|라이데마이스터 움직임]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times}$와 $\tau_C$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\operatorname{wr}$는 [[writhe|꼬임수]], $\operatorname{lk}$는 [[linking-number|두 성분의 연결수]]의 것이다.

**연결합.** $p \in E_D$, $q \in E_{D'}$이라 하자. $D$와 $D'$의 **자리 $(p, q)$에서의 연결합**(connected sum) $D \#_{p,q} D'$을 다음과 같이 정한다.

- ($p$와 $q$가 모두 통과일 때) $D \#_{p,q} D' = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu^{\#},\ k + k')$이다. $\nu^{\#}$은
  $$
  \nu^{\#}(p) = \nu'(q), \qquad \nu^{\#}(q) = \nu(p)
  $$
  이고 나머지 통과에서 $\nu \cup \nu'$과 같다. 변 $p$와 변 $q$를 잘라, $p$에서 나온 길을 $q$가 들어가던 곳으로, $q$에서 나온 길을 $p$가 들어가던 곳으로 잇는 것이다.
- ($p$와 $q$ 가운데 적어도 하나가 교차점 없는 원일 때) $D \#_{p,q} D' = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu \cup \nu',\ k + k' - 1)$이다. $D \sqcup D'$에서 교차점 없는 원 하나를 뺀 것이다.

코드로 말하면, 통과 $p$로 끝나게 읽은 성분의 낱말 $W$와 통과 $q$로 끝나게 읽은 성분의 낱말 $W'$을 이어 $(W\,W')$ 하나로 적는 것이다. $\#$ 뒤의 자리는 생략하지 않는다. $C \cap C' \ne \emptyset$일 때에는 한쪽의 이름을 바꾸어 합친다.

다음이 성립한다. $X$는 $p$가 있는 $D$의 성분, $Y$는 $q$가 있는 $D'$의 성분이다.

1. (성분) $D \#_{p,q} D'$은 다이어그램이고, 교차점의 수는 $|C| + |C'|$, 성분의 수는 두 다이어그램의 성분의 수의 합에서 $1$을 뺀 것이다. 다음을 모두 만족하는 단사 $\kappa : \operatorname{Comp}(D) \to \operatorname{Comp}(D \#_{p,q} D')$과 $\kappa' : \operatorname{Comp}(D') \to \operatorname{Comp}(D \#_{p,q} D')$이 있다.
   - (i) $D \#_{p,q} D'$의 모든 성분은 $\kappa$나 $\kappa'$의 값이다. $\kappa(X_1) = \kappa'(Y_1)$인 것은 정확히 $X_1 = X$이고 $Y_1 = Y$일 때이다.
   - (ii) 모든 $X_1 \in \operatorname{Comp}(D)$에서 $\kappa(X_1)$에 있는 $P_C$의 통과는 $X_1$의 통과와 같다. 모든 $Y_1 \in \operatorname{Comp}(D')$에서 $\kappa'(Y_1)$에 있는 $P_{C'}$의 통과는 $Y_1$의 통과와 같다.
2. (원, 차례, 이름)
   - (i) $\bigcirc$의 하나뿐인 변을 $q$라 하면 모든 $p \in E_D$에서 $D \#_{p,q} \bigcirc = D$이다.
   - (ii) $D \#_{p,q} D' = D' \#_{q,p} D$이다.
   - (iii) $h$가 $D$에서 $D_1$로, $h'$이 $D'$에서 $D'_1$으로의 동형이고 $D_1$과 $D'_1$의 교차점의 집합이 서로소이면, $D \#_{p,q} D'$은 $D_1 \#_{p_1, q_1} D'_1$과 동형이다. 여기서 $p_1$은 $p$가 통과이면 $\hat h(p)$, 원이면 $p$이고, $q_1$도 $h'$으로 그렇게 정한다.
3. (꼬임수와 연결수) $\operatorname{wr}(D \#_{p,q} D') = \operatorname{wr}(D) + \operatorname{wr}(D')$이다. (1)의 $\kappa$, $\kappa'$과 $D$의 서로 다른 성분 $X_1$, $X_2$, $D'$의 서로 다른 성분 $Y_1$, $Y_2$에 대하여, $E = D \#_{p,q} D'$으로 두면
   $$
   \begin{aligned}
   \operatorname{lk}_{\kappa(X_1), \kappa(X_2)}(E) &= \operatorname{lk}_{X_1, X_2}(D), \\
   \operatorname{lk}_{\kappa'(Y_1), \kappa'(Y_2)}(E) &= \operatorname{lk}_{Y_1, Y_2}(D')
   \end{aligned}
   $$
   이다. $X_1 \ne X$이고 $Y_1 \ne Y$이면 $\kappa(X_1)$과 $\kappa'(Y_1)$ 사이의 두 연결수는 $0$이다.
4. (세 조작) $(D \#_{p,q} D')^- = D^- \#_{p,q} D'^-$이다. 통과 $p$에 대하여 $p^{\mathsf r} = \nu(p)$, $p^{\times} = \tau_C(p)$로, 원 $p$에 대하여 $p^{\mathsf r} = p^{\times} = p$로 두고 $q$에 대해서도 $D'$에서 그렇게 정하면
   $$
   \begin{aligned}
   (D \#_{p,q} D')^{\mathsf r} &= D^{\mathsf r} \#_{p^{\mathsf r}, q^{\mathsf r}} D'^{\mathsf r}, \\
   (D \#_{p,q} D')^{\times} &= D^{\times} \#_{p^{\times}, q^{\times}} D'^{\times}
   \end{aligned}
   $$
   이다.
5. (한쪽에서 교차점 지우기) $S \subseteq C$라 하자. $D - S$의 변 $\bar p$를 다음과 같이 정한다. $p$가 원이면 $\bar p = p$이다. $p$가 통과이고 $X$가 $P_S$에 통째로 들면 $\bar p = (k + 1, w)$이다. 그 밖에는 $p, \nu^{-1}(p), \nu^{-2}(p), \dots$ 가운데 $P_S$에 들지 않는 첫 통과를 $\bar p$라 한다. 그러면
   $$
   \begin{aligned}
   &(D \#_{p,q} D') - S \\
   &\ = (D - S) \#_{\bar p, q} D'
   \end{aligned}
   $$
   이다.
6. (자른 변을 쓰지 않는 움직임) $D$에서 움직임 하나로 $D_1$을 얻는다고 하자. 움직임의 조건에 나오는 이웃한 통과의 쌍마다 $\nu(x) = y$인 차례 $(x, y)$를 하나 고르는데, 고른 것 모두에서 $x \ne p$가 되게 할 수 있으면 이 움직임이 **$p$를 쓰지 않는다**고 한다. 쌍은 R1에서 $\{c_o, c_u\}$, R2에서 $\{a_o, b_o\}$와 $\{a_u, b_u\}$이고(앞의 쌍의 차례는 $(a_o, b_o)$이다), R3에서 $\{1_o, 2_o\}$, $\{1_u, 3_o\}$, $\{2_u, 3_u\}$이다(차례는 부호의 조건을 만족하는 $\alpha$, $\beta$, $\gamma$에 맞는 것이다). $p$가 원이면 모든 움직임이 $p$를 쓰지 않는다. 움직임이 $p$를 쓰지 않으면 $D \#_{p,q} D'$에서 같은 종류의 움직임으로 $D_1 \#_{p_1, q} D'$을 얻는다. 여기서 $p_1$은 R1과 R2에서 (5)의 $\bar p$이고, R3에서는 $p$가 통과이면 $f(p)$, 원이면 $p$이다. 따라서 $D \#_{p,q} D' \sim D_1 \#_{p_1, q} D'$이다.
7. (어느 성분을 잇는지에 따라 달라진다) $D$를 (O1+ U2+)(O2+ U1+)$\bigcirc$, $D'$을 (O3+ U4+)(O4+ U3+)이라 하면 $D \#_{1_o, 3_o} D'$과 $D \#_{(1, w), 3_o} D'$은 동치가 아니다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ and $D' = (C', \varepsilon', \nu', k')$ be link diagrams with $C \cap C' = \emptyset$. Passes, the set $E_D$ of edges and isomorphisms are as in that entry; $\operatorname{Comp}$, $D \sqcup D'$, $\nu \cup \nu'$, $\varepsilon \cup \varepsilon'$, $D - S$, $P_S$, $m_S$, the moves R1, R2, R3, $\sim$, $D^-$, $D^{\mathsf r}$, $D^{\times}$, $\tau_C$, $\operatorname{wr}$ and $\operatorname{lk}$ are as in the corresponding entries.

**Connected sum.** Let $p \in E_D$ and $q \in E_{D'}$. The **connected sum** $D \#_{p,q} D'$ of $D$ and $D'$ **at the place** $(p, q)$ is defined as follows.

- (Both $p$ and $q$ are passes) $D \#_{p,q} D' = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu^{\#},\ k + k')$, where
  $$
  \nu^{\#}(p) = \nu'(q), \qquad \nu^{\#}(q) = \nu(p),
  $$
  and $\nu^{\#}$ equals $\nu \cup \nu'$ on all other passes. We cut the edges $p$ and $q$, and join the path leaving $p$ to where $q$ used to enter and the path leaving $q$ to where $p$ used to enter.
- (At least one of $p$ and $q$ is a circle without crossings) $D \#_{p,q} D' = (C \cup C',\ \varepsilon \cup \varepsilon',\ \nu \cup \nu',\ k + k' - 1)$, that is, $D \sqcup D'$ with one circle without crossings removed.

In terms of codes, we take the word $W$ of the component of $p$ read so as to end at $p$ and the word $W'$ of the component of $q$ read so as to end at $q$, and write them together as one component $(W\,W')$. The place after $\#$ is never omitted. If $C \cap C' \ne \emptyset$, we first rename the crossings on one side.

The following hold. $X$ is the component of $D$ on which $p$ lies, and $Y$ is the component of $D'$ on which $q$ lies.

1. (Components) $D \#_{p,q} D'$ is a diagram with $|C| + |C'|$ crossings, and its number of components is one less than the sum of those of $D$ and $D'$. There are injections $\kappa : \operatorname{Comp}(D) \to \operatorname{Comp}(D \#_{p,q} D')$ and $\kappa' : \operatorname{Comp}(D') \to \operatorname{Comp}(D \#_{p,q} D')$ such that:
   - (i) every component of $D \#_{p,q} D'$ is a value of $\kappa$ or $\kappa'$, and $\kappa(X_1) = \kappa'(Y_1)$ exactly when $X_1 = X$ and $Y_1 = Y$;
   - (ii) for all $X_1 \in \operatorname{Comp}(D)$ the passes of $P_C$ on $\kappa(X_1)$ are the passes of $X_1$, and for all $Y_1 \in \operatorname{Comp}(D')$ the passes of $P_{C'}$ on $\kappa'(Y_1)$ are the passes of $Y_1$.
2. (Circle, order, names)
   - (i) If $q$ is the only edge of $\bigcirc$, then $D \#_{p,q} \bigcirc = D$ for all $p \in E_D$.
   - (ii) $D \#_{p,q} D' = D' \#_{q,p} D$.
   - (iii) If $h$ is an isomorphism from $D$ to $D_1$ and $h'$ one from $D'$ to $D'_1$, and the sets of crossings of $D_1$ and $D'_1$ are disjoint, then $D \#_{p,q} D'$ is isomorphic to $D_1 \#_{p_1, q_1} D'_1$, where $p_1$ is $\hat h(p)$ if $p$ is a pass and $p$ if it is a circle, and $q_1$ is defined in the same way using $h'$.
3. (Writhe and linking numbers) $\operatorname{wr}(D \#_{p,q} D') = \operatorname{wr}(D) + \operatorname{wr}(D')$. For $\kappa$, $\kappa'$ as in (1), distinct components $X_1$, $X_2$ of $D$ and distinct components $Y_1$, $Y_2$ of $D'$, putting $E = D \#_{p,q} D'$ we have
   $$
   \begin{aligned}
   \operatorname{lk}_{\kappa(X_1), \kappa(X_2)}(E) &= \operatorname{lk}_{X_1, X_2}(D), \\
   \operatorname{lk}_{\kappa'(Y_1), \kappa'(Y_2)}(E) &= \operatorname{lk}_{Y_1, Y_2}(D').
   \end{aligned}
   $$
   If $X_1 \ne X$ and $Y_1 \ne Y$, both linking numbers between $\kappa(X_1)$ and $\kappa'(Y_1)$ are $0$.
4. (Three operations) $(D \#_{p,q} D')^- = D^- \#_{p,q} D'^-$. For a pass $p$ put $p^{\mathsf r} = \nu(p)$ and $p^{\times} = \tau_C(p)$, for a circle $p$ put $p^{\mathsf r} = p^{\times} = p$, and define $q^{\mathsf r}$, $q^{\times}$ in the same way in $D'$. Then
   $$
   \begin{aligned}
   (D \#_{p,q} D')^{\mathsf r} &= D^{\mathsf r} \#_{p^{\mathsf r}, q^{\mathsf r}} D'^{\mathsf r}, \\
   (D \#_{p,q} D')^{\times} &= D^{\times} \#_{p^{\times}, q^{\times}} D'^{\times}.
   \end{aligned}
   $$
5. (Deleting crossings on one side) Let $S \subseteq C$. Define an edge $\bar p$ of $D - S$ as follows. If $p$ is a circle, $\bar p = p$. If $p$ is a pass and $X$ is contained in $P_S$, then $\bar p = (k + 1, w)$. Otherwise $\bar p$ is the first pass among $p, \nu^{-1}(p), \nu^{-2}(p), \dots$ that is not in $P_S$. Then
   $$
   \begin{aligned}
   &(D \#_{p,q} D') - S \\
   &\ = (D - S) \#_{\bar p, q} D'.
   \end{aligned}
   $$
6. (Moves not using the cut edge) Suppose one move on $D$ gives $D_1$. For each pair of adjacent passes in the condition of the move choose an order $(x, y)$ with $\nu(x) = y$. If this can be done so that $x \ne p$ in all of the choices, we say that the move **does not use** $p$. The pairs are $\{c_o, c_u\}$ for R1, $\{a_o, b_o\}$ and $\{a_u, b_u\}$ for R2 (the order of the first pair being $(a_o, b_o)$), and $\{1_o, 2_o\}$, $\{1_u, 3_o\}$, $\{2_u, 3_u\}$ for R3 (the orders being those given by some $\alpha$, $\beta$, $\gamma$ satisfying the sign condition). If $p$ is a circle, no move uses $p$. If the move does not use $p$, then a move of the same kind on $D \#_{p,q} D'$ gives $D_1 \#_{p_1, q} D'$, where $p_1$ is $\bar p$ of (5) for R1 and R2, and for R3 it is $f(p)$ if $p$ is a pass and $p$ if it is a circle. Hence $D \#_{p,q} D' \sim D_1 \#_{p_1, q} D'$.
7. (Dependence on the components joined) If $D$ is (O1+ U2+)(O2+ U1+)$\bigcirc$ and $D'$ is (O3+ U4+)(O4+ U3+), then $D \#_{1_o, 3_o} D'$ and $D \#_{(1, w), 3_o} D'$ are not equivalent.

For the arithmetic of integers the proof uses the laws accepted in earlier entries, and the fact that sums and differences of integers are integers.
:::

## 직관

매듭이 하나씩 있는 닫힌 끈 두 개를 한 끈으로 만들어 봅시다. 끈마다 한 군데를 자르고 네 끝을 둘씩 이어 붙이면 됩니다. 걷는 방향이 있으므로, 첫째 끈에서 나온 끝은 둘째 끈으로 들어가는 끝에, 둘째 끈에서 나온 끝은 첫째 끈으로 들어가는 끝에 붙입니다. 첫째 끈을 다 걷고 나서 둘째 끈을 다 걷는 한 바퀴가 됩니다.

기록에서는 두 낱말을 이어 적는 일입니다. 성분의 낱말은 돌려 읽어도 되므로 자른 변에서 끝나게 읽은 다음 이어 적습니다. 교차점 없는 원에는 적힌 것이 없으므로 원을 잘라 붙이는 일은 빈 낱말을 이어 적는 일입니다. 그래서 정의의 둘째 경우에는 원 하나가 사라지는 것 말고 달라지는 것이 없습니다.

"두 매듭의 합"이라고 하면 어디를 자르든 같은 것이 나올 것처럼 들립니다. 이 강의의 자료에서는 그 말을 함부로 쓸 수 없어서 기호에 자리를 적습니다. (7)은 성분이 여럿일 때 어느 성분을 자르는지가 결과를 바꾼다는 것을 보여 줍니다. 자리를 정해 놓고 할 수 있는 말은 (5)와 (6)입니다. 자른 변에서 벌어지는 일이 아니면, 한쪽에서 하던 일을 이어 붙인 뒤에도 그대로 할 수 있습니다.

## 증명

:::idea
$\nu^{\#}$은 $\nu \cup \nu'$에 호환 $(p\ q)$를 오른쪽에 곱한 것이다. 호환을 곱하면 다른 두 궤도가 하나로 합쳐진다. (5)는 $p$를 지나는 길과 지나지 않는 길을 나누어 처음 돌아오는 통과를 찾는다. (7)은 다른 성분과 연결수가 $0$이 아니게 만나는 짝을 세어 가른다.
:::

:::hint
(5)에서 $\bar p$와 $p$ 사이의 통과는 모두 $P_S$에 듭니다. 연결합에서 $\bar p$로부터 $\nu^{\#}$을 거듭 적용하면 $p$를 지난 다음 어디로 가나요?
:::

:::hint
(6)의 R3에서는 $f(p)$에 $f\nu^{\#}f$를 적용한 값과 $q$에 적용한 값을 계산해 보세요.
:::

:::proof
$\sigma = \nu \cup \nu'$으로 둔다.

**(1)** (두 자리가 모두 통과일 때) $\nu^{\#} = \sigma (p\ q)$이다. $(p\ q)$는 [[cycle-permutation|순환치환]]의 호환이다. 따라서 $\nu^{\#}$은 $P_{C \cup C'}$의 치환이다. $C \ne \emptyset$이고 $k + k' \ge 0$이므로 $D \#_{p,q} D'$은 다이어그램이다. $\sigma (p\ q) \sigma^{-1} = (\sigma(p)\ \sigma(q))$이므로(양쪽 모두 $\sigma(p)$와 $\sigma(q)$를 맞바꾸고 나머지를 그대로 둔다) $\nu^{\#} = (\nu(p)\ \nu'(q))\sigma$이다. $\nu(p)$의 $\sigma$-궤도는 $X$, $\nu'(q)$의 $\sigma$-궤도는 $Y$이고 $X \cap Y = \emptyset$이다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 3의 (ii)에 의해 $\operatorname{Orb}(\nu^{\#})$은 $\operatorname{Orb}(\sigma)$에서 $X$와 $Y$를 빼고 $X \cup Y$를 더한 것이다. [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]]의 1에 의해 $D \sqcup D'$의 성분의 수는 두 수의 합이므로 $D \#_{p,q} D'$의 성분의 수는 거기서 $1$을 뺀 것이다.

$\kappa(X) = \kappa'(Y) = X \cup Y$로, 나머지 궤도는 자기 자신으로, $D$의 원 $\{(i, w)\}$는 $\{(i, w)\}$로, $D'$의 원 $\{(i, w)\}$는 $\{(k + i, w)\}$로 보낸다. $X \cup Y$에 있는 $P_C$의 통과는 $X$이고 $P_{C'}$의 통과는 $Y$이다. (i)과 (ii)는 정의에서 바로 나온다.

(적어도 하나가 원일 때) $k + k' - 1 \ge 0$이다. $C \cup C' = \emptyset$이면 $k \ge 1$이고 $k' \ge 1$이므로 $k + k' - 1 \ge 1$이다. 따라서 다이어그램이고, 성분의 수는 $D \sqcup D'$보다 $1$ 작다. $p$가 원이라 하자. $\kappa'$은 $D'$의 궤도와 원을 그대로 두고, $\kappa$는 $D$의 궤도를 그대로 두며 $X$를 $\kappa'(Y)$로, 나머지 원 $k - 1$개를 $\{(k' + 1, w)\}, \dots, \{(k' + k - 1, w)\}$로 하나씩 보낸다고 하자. $X$에는 통과가 없고 $\kappa'(Y) = Y$에도 $P_C$의 통과가 없으므로 (ii)가 성립하고, (i)은 정의에서 나온다. $p$가 통과이고 $q$가 원이면 두 쪽의 구실을 바꾼다.

**(2)** (i) $\bigcirc$는 교차점이 없고 $k' = 1$이며 $q$는 원이므로 결과는 $(C, \varepsilon, \nu, k + 1 - 1) = D$이다.

(ii) $\nu \cup \nu' = \nu' \cup \nu$이고 $(p\ q) = (q\ p)$이며, 나머지 자료도 두 쪽의 차례에 상관없다.

(iii) $h$와 $h'$을 합친 함수 $g : C \cup C' \to C_1 \cup C'_1$은 전단사이고 부호를 지킨다($C_1$, $C'_1$은 $D_1$, $D'_1$의 교차점의 집합이다). $\sigma_1$을 $D_1 \sqcup D'_1$의 다음 통과의 치환이라 하면 $\sigma_1 = \hat g \sigma \hat g^{-1}$이고, $p$, $q$가 모두 통과이면 $\sigma_1(p_1\ q_1) = \hat g\,\sigma(p\ q)\,\hat g^{-1}$이다. $\hat h$는 통과를 통과로 보내므로 두 경우 가운데 어느 것인지도 같고 원의 개수도 같다. 따라서 $g$는 동형이다.

**(3)** 교차점의 집합과 부호가 $D \sqcup D'$과 같으므로 꼬임수는 더해진다. 연결수를 보자. $c \in C$이면 두 통과가 $P_C$에 있으므로, (1)의 (ii)에 의해 $c \in C_{\kappa(X_1), \kappa(X_2)}(E)$인 것은 $c \in C_{X_1, X_2}(D)$인 것과 같다. $c \in C'$이면 두 통과가 $P_{C'}$에 있다. $\kappa(X_1)$과 $\kappa(X_2)$ 가운데 적어도 하나는 $\kappa(X)$가 아니고, 그 성분에는 $P_{C'}$의 통과가 없다. $P_{C'}$의 통과 $r$이 $\kappa(X_1)$에 있다면 $r$은 어떤 $Y_1$의 통과이고 (1)의 (ii)에 의해 $\kappa'(Y_1)$에도 있으므로 $\kappa(X_1) = \kappa'(Y_1)$이고, (1)의 (i)에 의해 $X_1 = X$이기 때문이다. 따라서 $c$는 $C_{\kappa(X_1), \kappa(X_2)}(E)$에 들지 않고, 첫째 등식이 성립한다. 둘째는 (2)의 (ii)로 두 쪽을 바꾸면 된다. $X_1 \ne X$이고 $Y_1 \ne Y$이면 방금 본 대로 $\kappa(X_1)$에는 $P_{C'}$의 통과가, $\kappa'(Y_1)$에는 $P_C$의 통과가 없으므로 두 성분이 만나는 교차점이 없다.

**(4)** 거울상은 부호만 바꾸므로 첫째 등식은 분명하다. 하나라도 원인 경우에는 $(\nu \cup \nu')^{-1} = \nu^{-1} \cup \nu'^{-1}$과 $\tau_{C \cup C'}(\nu \cup \nu')\tau_{C \cup C'} = \tau_C\nu\tau_C \cup \tau_{C'}\nu'\tau_{C'}$에서 나온다. 두 자리가 모두 통과라 하자. $\nu^{\#}$의 역은 $\nu'(q)$를 $p$로, $\nu(p)$를 $q$로 보내고 나머지에서 $\sigma^{-1}$과 같다. 한편 $D^{\mathsf r} \#_{\nu(p), \nu'(q)} D'^{\mathsf r}$의 치환은 $\nu(p)$를 $\nu'^{-1}(\nu'(q)) = q$로, $\nu'(q)$를 $\nu^{-1}(\nu(p)) = p$로 보내고 나머지에서 $\sigma^{-1}$과 같다. 두 치환이 같다. $\tau = \tau_{C \cup C'}$으로 두면 $\tau\nu^{\#}\tau = (\tau\sigma\tau)(\tau(p)\ \tau(q))$이므로 셋째 등식이 성립한다.

**(5)** 두 쪽의 교차점의 집합은 $(C - S) \cup C'$이고 부호도 같다. $A = P_{C - S}$, $A' = A \cup P_{C'}$으로 둔다.

(하나라도 원일 때) 왼쪽의 치환은 $(\nu \cup \nu')_{\downarrow A'}$이고, 다이어그램의 서로소인 합의 3의 (i)에 의해 $\nu_{\downarrow A} \cup \nu'$이다. 원의 개수는 $k + k' - 1 + m_S$이다. $p$가 원이면 $\bar p$도 원이고, $q$가 원이면 $\bar p$가 무엇이든 둘째 경우이므로, 오른쪽의 치환도 $\nu_{\downarrow A} \cup \nu'$이고 원의 개수는 $(k + m_S) + k' - 1$이다.

(두 자리가 모두 통과일 때) $r \in A'$에서 $\nu^{\#}$을 거듭 적용해 처음으로 $A'$에 드는 통과를 찾는다([[first-return-permutation|처음 돌아오는 치환]]의 1의 (iii)). $P_{C'}$의 통과 $r \ne q$에서는 바로 다음이 $\nu'(r) \in A'$이다.

$X$가 $P_S$에 통째로 들지 않는다고 하자. $\bar p$의 정의에 의해 $\bar p$에서 $\nu$를 거듭 적용해 $p$에 이르기까지 $\bar p$ 말고는 $A$의 통과가 없다($\bar p = p$일 수도 있다). $r = \bar p$에서 출발하면 $p$까지 $\nu$와 같이 가고, $p$ 다음은 $\nu'(q) \in A'$이다. $r = q$에서 출발하면 다음은 $\nu(p)$이고, 거기서부터 $\nu$와 같이 가면 $\nu$에서 $\bar p$ 다음에 처음 만나는 $A$의 통과 $\nu_{\downarrow A}(\bar p)$에 이른다. 그 통과는 $\nu(p)$에서 출발해 $\bar p$까지 가는 동안 나오므로 그때까지 $p$를 다시 지나지 않는다($\bar p$가 $X \cap A$의 하나뿐인 원소이면 이 통과는 $\bar p$이다). $r \in A$, $r \ne \bar p$이면 $r$에서 $\nu_{\downarrow A}(r)$까지 가는 길의 도중에 $p$에서 떠나는 일이 없다. $p$에서 떠나는 길은 $\bar p$에서 온 길이기 때문이다. 따라서 값은 $\nu_{\downarrow A}(r)$이다. 이것은 $(D - S) \#_{\bar p, q} D'$의 치환이다. $P_S$에 통째로 든 $\nu^{\#}$의 궤도는 $X \cup Y$가 아니므로 $P_S$에 통째로 든 $\nu$의 궤도와 같고, 두 쪽의 원의 개수는 $k + k' + m_S$이다.

$X$가 $P_S$에 통째로 든다고 하자. $r = q$에서 출발하면 $\nu(p)$부터 $p$까지 $X$의 통과를 모두 지나고, 이것들은 모두 $P_S$에 든다. $p$ 다음은 $\nu'(q)$이므로 값은 $\nu'(q)$이다. $A$의 통과는 $X$에 있지 않으므로 값이 $\nu_{\downarrow A}(r)$이다. 따라서 왼쪽의 치환은 $\nu_{\downarrow A} \cup \nu'$이다. $P_S$에 통째로 든 $\nu^{\#}$의 궤도는 $X$를 뺀 $m_S - 1$개이므로 원의 개수는 $k + k' + m_S - 1$이다. 오른쪽에서 $\bar p$는 $D - S$의 원이므로($m_S \ge 1$) 둘째 경우이고, 치환과 원의 개수가 왼쪽과 같다.

**(6)** 하나라도 원이면 $D \#_{p,q} D'$은 $D \sqcup D'$과 원의 개수만 다르다. 움직임의 조건은 $C$의 교차점의 부호와 그 통과의 다음 통과만 말하고, $P_C$에서 다음 통과는 $\nu$ 그대로이므로 같은 움직임을 할 수 있다. R1과 R2의 결과는 (5)에서 나온다. R3에서 쓰는 $f$는 $P_{C'}$의 통과와 원을 건드리지 않으므로 결과의 치환은 $(f\nu f) \cup \nu'$이고 원의 개수는 그대로이다. 곧 결과는 $D_1 \#_{p, q} D'$이거나($p$가 원일 때) $D_1 \#_{f(p), q} D'$이다($q$만 원일 때 둘째 경우의 정의에는 $p$가 어느 통과인지가 나타나지 않는다).

두 자리가 모두 통과라 하자. 고른 차례 $(x, y)$에서 $x \in P_C$이고 $x \ne p$이므로 $\nu^{\#}(x) = \nu(x) = y$이다. 부호도 같으므로 $D \#_{p,q} D'$에서 같은 교차점에 같은 종류의 움직임을 할 수 있다. R1과 R2의 결과는 (5)에 의해 $D_1 \#_{\bar p, q} D'$이다. R3에서 $f$를 $P_{C'}$에서 항등인 치환으로 넓히면 결과의 치환은 $f\nu^{\#}f$이다. $f(p)$에서의 값은 $f(\nu^{\#}(p)) = f(\nu'(q)) = \nu'(q)$이고, $q$에서의 값은 $f(\nu^{\#}(q)) = f(\nu(p)) = (f\nu f)(f(p))$이다. $P_C$의 나머지 통과 $r$에서는 $f(r) \ne p$이므로 $(f\nu f)(r)$이고, $P_{C'}$의 나머지에서는 $\nu'(r)$이다. 이것은 $D_1 \#_{f(p), q} D'$의 치환이고, 원의 개수는 둘 다 $k + k'$이다.

**(7)** $D$의 성분을 $X_1 = \{1_o, 2_u\}$, $X_2 = \{2_o, 1_u\}$, $X_3 = \{(1, w)\}$, $D'$의 성분을 $Y_1 = \{3_o, 4_u\}$, $Y_2 = \{4_o, 3_u\}$라 하자. [[linking-number-examples|연결수의 예]]의 1에 의해 $\operatorname{lk}_{X_1, X_2}(D) = 1$, $\operatorname{lk}_{Y_1, Y_2}(D') = 1$이고, $X_3$에 관한 연결수는 $0$이다. 다이어그램 $E$에서 다음과 같은 성분 $Z$를 "갈림 성분"이라 하자. $Z$가 아닌 서로 다른 두 성분 $Z_1$, $Z_2$가 있어 $\operatorname{lk}_{Z, Z_1}(E) \ne 0$이고 $\operatorname{lk}_{Z, Z_2}(E) \ne 0$이다.

$D \#_{1_o, 3_o} D'$에서는 (3)에 의해 $Z = \kappa(X_1) = \kappa'(Y_1)$과 $\kappa(X_2)$, $\kappa'(Y_2)$ 사이의 연결수가 모두 $1$이고, (1)의 (i)에 의해 $\kappa(X_2) \ne \kappa'(Y_2)$이다. 따라서 $Z$는 갈림 성분이다.

$D \#_{(1, w), 3_o} D'$에서는 이어 붙인 성분이 $\kappa(X_3) = \kappa'(Y_1)$이고, 성분은 이것과 $\kappa(X_1)$, $\kappa(X_2)$, $\kappa'(Y_2)$의 넷이다. (3)에 의해 $\kappa(X_1)$과 $\kappa(X_2)$ 사이, $\kappa'(Y_1)$과 $\kappa'(Y_2)$ 사이의 연결수만 $0$이 아니다. 성분마다 그런 짝이 하나뿐이므로 갈림 성분이 없다.

두 다이어그램이 동치라면 두 성분의 연결수의 3의 (i)에 의해 성분을 모든 연결수가 같도록 짝지을 수 있으므로, 한쪽에만 갈림 성분이 있을 수 없다. 따라서 둘은 동치가 아니다.
:::

## 예시와 반례

:::example[세잎매듭과 8자 매듭을 잇기]
오른손 세잎매듭 O1+ U2+ O3+ U1+ O2+ U3+과, 이름을 5, 6, 7, 8로 바꾼 8자 매듭 O5− U6− O7+ U8+ O6− U5− O8+ U7+을 자리 $(3_u, 7_u)$에서 이어 봅시다. 두 코드가 이미 $3_u$와 $7_u$에서 끝나므로 그대로 이어 적으면 됩니다.

> O1+ U2+ O3+ U1+ O2+ U3+ O5− U6− O7+ U8+ O6− U5− O8+ U7+

$\nu^{\#}(3_u) = 5_o$이고 $\nu^{\#}(7_u) = 1_o$입니다. 성분은 하나, 교차점은 일곱, 꼬임수는 $3 + 0 = 3$입니다. 자리를 $(1_o, 7_u)$로 바꾸면 세잎매듭을 $1_o$에서 끝나게 U2+ O3+ U1+ O2+ U3+ O1+로 돌려 읽고 나서 이어 적습니다.
:::

:::example[어느 성분을 자르는지에 따라 달라지는 작은 예]
가상 호프 연환의 다이어그램 (O1+)(U1+)과 사본 (O2+)(U2+)를 이어 봅시다. 자리 $(1_o, 2_o)$에서는 (O1+ O2+)(U1+)(U2+)이고, 이어 붙인 성분이 다른 두 성분 위로 지납니다. 자리 $(1_o, 2_u)$에서는 (O1+ U2+)(U1+)(O2+)입니다. 앞에서는 $\operatorname{lk}_{Z, Z_1}$과 $\operatorname{lk}_{Z, Z_2}$가 모두 $1$인 성분 $Z$가 있고, 뒤에서는 $1$인 연결수가 이어 붙인 성분에서 나가는 것 하나와 들어오는 것 하나이므로 그런 성분이 없습니다. (7)과 같은 까닭으로 둘은 동치가 아닙니다.
:::

:::example[원을 잘라 붙이기]
(O1+ U1+)$\bigcirc$의 원 $(1, w)$와 호프 연환 (O3+ U4+)(O4+ U3+)의 변 $3_o$에서 연결합을 만들면 (O1+ U1+)(O3+ U4+)(O4+ U3+)입니다. $\bigcirc$ 하나가 없어지고 나머지는 두 코드를 나란히 적은 것과 같습니다. 자리를 $((1, w), 4_u)$로 바꾸어도 같은 다이어그램입니다.
:::

:::counterexample[자른 변을 쓰는 움직임]
O1+ U1+에서는 R1로 $\bigcirc$를 얻습니다. $D'$을 가상 세잎매듭의 다이어그램 O2+ O3+ U2+ U3+이라 하고 자리 $(1_u, 3_u)$에서 이으면 O1+ U1+ O2+ O3+ U2+ U3+입니다. $\nu(1_o) = 1_u$이고 $1_o \ne 1_u$이므로 이 R1은 변 $1_u$를 쓰지 않고, 연결합에서도 1에 R1을 해서 $D'$을 얻습니다.

이번에는 $D$의 코드를 O1+ U1+ O4− U4−로, 자리를 $(1_o, 3_u)$로 바꾸어 봅시다. $D$에서는 1에 R1을 할 수 있습니다. 연결합은 O1+ O2+ O3+ U2+ U3+ U1+ O4− U4−이고, $1_o$와 $1_u$ 사이에 $D'$의 통과가 모두 들어갔으므로 1에 R1을 할 수 없습니다. 연결합에서 R1을 할 수 있는 교차점은 4뿐이고, 그 결과는 꼬임수가 $3$입니다. $D_1 = D - \{1\}$과 $D'$의 연결합은 (3)에 의해 꼬임수가 $-1 + 2 = 1$이므로 R1 한 번으로는 얻지 못합니다. (6)의 가정 "$p$를 쓰지 않는다"를 뺄 수 없는 까닭입니다.
:::

:::remark[자명한 매듭 둘의 연결합]
(6)은 $D$가 자명한 매듭 다이어그램이면 $D \#_{p,q} D' \sim D'$이라는 말이 아닙니다. $D$를 $\bigcirc$로 푸는 열에서 자른 변을 쓰는 움직임이 나올 수 있기 때문입니다. Kauffman 의 *Knot Diagrammatics*(7.2절)는 가상 매듭까지 넣으면 자명한 다이어그램 둘의 연결합이 자명하지 않을 수 있다고 적고, 기시노 매듭이라 불리는 예를 듭니다. 이 항목은 그 예를 증명하지 않습니다.

같은 성분 안에서 자리만 옮겼을 때 결과가 동치인지도 이 항목에서는 답하지 않습니다. (3)에 의해 그때 꼬임수와 연결수는 모두 같으므로, 이 두 가지로는 가를 수 없습니다.
:::

## 확인 질문

:::check[성분과 꼬임수 세기]
성분의 수가 $3$, 꼬임수가 $-2$인 다이어그램과 성분의 수가 $2$, 꼬임수가 $5$인 다이어그램의 연결합은 성분의 수와 꼬임수가 얼마인가요? 자리에 따라 달라지나요?

**답.** 성분의 수는 $3 + 2 - 1 = 4$이고 꼬임수는 $3$입니다. (1)과 (3)에 의해 어느 자리에서 이어도 같습니다.
:::

:::check[호프 연환 셋을 사슬로 잇기]
호프 연환의 다이어그램 (O1+ U2+)(O2+ U1+)과 (O3+ U4+)(O4+ U3+)을 자리 $(1_u, 3_o)$에서 이은 코드를 적고 연결수를 구하세요.

**답.** 첫째 다이어그램에서 $1_u$로 끝나게 읽은 성분은 O2+ U1+이고, 둘째에서 $3_o$로 끝나게 읽은 성분은 U4+ O3+입니다. 이으면 (O1+ U2+)(O2+ U1+ U4+ O3+)(O4+ U3+)입니다. 가운데 성분과 양쪽 성분 사이의 네 연결수는 모두 $1$이고, 양쪽 두 성분 사이의 연결수는 $0$입니다.
:::
