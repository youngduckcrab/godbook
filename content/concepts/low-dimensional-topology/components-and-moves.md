---
title: 성분은 움직임으로 옮겨진다
title_en: Components Carried Along Moves
aliases: [성분의 대응, 움직임을 따라가는 대응, 따라가는 대응, 성분 전체의 집합, correspondence of components]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램의 이름을 바꾸거나 움직임을 할 때 성분이 어느 성분으로 가는지를 전단사로 적는다. 동치인 두 다이어그램 사이에는 이런 전단사가 있고, 여럿일 수도 있다. 성분에 붙은 양이 동치에서 바뀌지 않는지는 걸음마다 확인하면 된다.
requires: [set, subset, set-operations, cartesian-product, function, function-composition, injective-surjective-bijective, inverse-function, partition, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.7, p. 7"
    checked: original
    note: "출처는 연환의 경우에는 가우스 다이어그램의 원 하나를 원 여러 개로 바꾼다고 적고, 두 성분에 첫째와 둘째라는 차례를 매겨 말한다. 움직임을 하는 동안 어느 성분이 어느 성분인지를 전단사로 적은 이 항목의 (1)–(4)는 이 사이트가 자료의 말로 썼다."
  - ref: przytycki-3-coloring
    loc: "0절의 첫머리(Definition 0.1 앞), p. 1"
    checked: original
    note: "출처는 성분의 수를 가장 간단한 불변량이라 부른다('The number of components of a link, com(L), is the simplest invariant.'). 이 항목의 (3)은 개수가 같다는 말을 성분 사이의 대응으로 자세히 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과, 변의 집합 $E_D$, 성분, 동형은 그 항목의 것이고, 교차점을 지운 다이어그램 $D - S$와 $P_S$, $m_S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], R1, R2, R3은 [[reidemeister-moves|라이데마이스터 움직임]], 동치 $\sim$과 그 정의의 (가), (나), (다)는 [[equivalence-of-link-diagrams|다이어그램의 동치]]의 것이다.

**성분의 집합.** $i$번째 교차점 없는 원을 그 하나뿐인 변의 집합 $\{(i, w)\}$로 적기로 하고
$$
\begin{aligned}
&\operatorname{Comp}(D) \\
&\ = \operatorname{Orb}(\nu) \cup \bigl\{\{(i, w)\} : 1 \le i \le k\bigr\}
\end{aligned}
$$
로 둔다. $\operatorname{Comp}(D)$의 원소가 $D$의 성분이고, 성분은 모두 $E_D$의 부분집합이다. $e \in X$이면 변 $e$가 **성분 $X$에 있다**고 하고, 통과 $p$가 $X$의 원소이면 $p$를 **$X$의 통과**라 한다. 교차점 없는 원에는 통과가 없다.

**걸음을 따라가는 대응.** 다음 세 경우에 성분 사이의 함수를 정한다.

- (이름 바꾸기) $h$가 $D$에서 $D'$으로의 동형이면 $h_* : \operatorname{Comp}(D) \to \operatorname{Comp}(D')$은 궤도 $O$를 $\hat h(O)$로, 교차점 없는 원 $\{(i, w)\}$를 $\{(i, w)\}$로 보낸다.
- (지우기) $S \subseteq C$라 하자. 전단사 $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D - S)$가 다음을 만족하면 $\theta$가 **$S$를 지우는 일을 따라간다**고 한다. 교차점 없는 원 $\{(i, w)\}$는 $\{(i, w)\}$로 가고, $P_S$에 통째로 들지 않은 궤도 $O$는 $O - P_S$로 가며, $P_S$에 통째로 든 궤도는 새로 생긴 교차점 없는 원 $\{(i, w)\}$($k < i \le k + m_S$) 가운데 하나로 간다.
- (세 번째 움직임) $D$에서 R3으로 $D'$을 얻으면 모든 성분을 자기 자신으로 보낸다.

R1과 R2는 교차점을 지우는 일이므로 둘째 경우에 든다. $D \sim E$를 주는 다이어그램의 열 $D_0, \dots, D_n$에서, 걸음 $i$가 (가)이면 $h_*$를, (나)이면 그 움직임을 따라가는 대응을, (다)이면 $D_i$에서 $D_{i-1}$로 가는 움직임을 따라가는 대응의 역함수를 $\theta_i$로 둔다. 이렇게 얻은 합성 $\theta_n \circ \cdots \circ \theta_1 : \operatorname{Comp}(D) \to \operatorname{Comp}(E)$를 $D$에서 $E$로의 **따라가는 대응**이라 한다. $n = 0$이면 항등함수이다.

다음이 성립한다.

1. (분할) $\operatorname{Comp}(D)$는 $E_D$의 분할이고 그 원소의 개수는 $D$의 성분의 수이다.
2. (걸음마다 있다)
   - (i) $h_*$는 전단사이고, $(h^{-1})_*$는 $h_*$의 역함수이다.
   - (ii) 모든 $S \subseteq C$에 대하여 $S$를 지우는 일을 따라가는 $\theta$가 있다. $m_S \le 1$이면 하나뿐이다. 그런 $\theta$와 $X \in \operatorname{Comp}(D)$에 대하여, $\theta(X)$의 통과 전체는 $X$의 통과 가운데 $P_S$에 들지 않은 것 전체이다.
   - (iii) $D$에서 R3으로 $D'$을 얻으면 $\operatorname{Comp}(D') = \operatorname{Comp}(D)$이다.
3. (동치) $D \sim E$인 것은 정확히 $D$에서 $E$로의 따라가는 대응이 있을 때이다. 항등함수, 따라가는 대응의 역함수, 따라가는 대응 둘의 합성은 따라가는 대응이다.
4. (성분에 붙은 양) $m \ge 1$이 정수이고, $I$가 다이어그램 $D$와 $D$의 서로 다른 성분 $m$개의 열 $(X_1, \dots, X_m)$마다 대상 $I(D; X_1, \dots, X_m)$을 하나씩 정하는 규칙이라 하자. 동형 $h$에서의 $h_*$, R1과 R2에서 지우는 일을 따라가는 모든 대응, R3에서의 항등함수를 $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D')$이라 할 때 언제나
   $$
   \begin{aligned}
   &I(D'; \theta(X_1), \dots, \theta(X_m)) \\
   &\ = I(D; X_1, \dots, X_m)
   \end{aligned}
   $$
   이라고 하자. 그러면 모든 따라가는 대응 $\theta$에서 같은 등식이 성립한다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. Passes, the set $E_D$ of edges, components and isomorphisms are as in that entry; $D - S$, $P_S$ and $m_S$ are as in the entry on deleting crossings; R1, R2, R3 are the Reidemeister moves; $\sim$ and the cases (가), (나), (다) (isomorphism, move, reversed move) are as in the definition of equivalence.

**The set of components.** We write the $i$-th circle without crossings as the set $\{(i, w)\}$ consisting of its only edge, and put
$$
\begin{aligned}
&\operatorname{Comp}(D) \\
&\ = \operatorname{Orb}(\nu) \cup \bigl\{\{(i, w)\} : 1 \le i \le k\bigr\}.
\end{aligned}
$$
The elements of $\operatorname{Comp}(D)$ are the components of $D$, and every component is a subset of $E_D$. If $e \in X$, the edge $e$ **lies on the component** $X$; if a pass $p$ is an element of $X$, it is a **pass of** $X$. A circle without crossings has no passes.

**Correspondences following a step.** In the following three cases we define a function between components.

- (Renaming) If $h$ is an isomorphism from $D$ to $D'$, then $h_* : \operatorname{Comp}(D) \to \operatorname{Comp}(D')$ sends an orbit $O$ to $\hat h(O)$ and a circle $\{(i, w)\}$ to $\{(i, w)\}$.
- (Deletion) Let $S \subseteq C$. A bijection $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D - S)$ **follows the deletion of** $S$ if it sends each circle $\{(i, w)\}$ to $\{(i, w)\}$, each orbit $O$ not contained in $P_S$ to $O - P_S$, and each orbit contained in $P_S$ to one of the new circles $\{(i, w)\}$ ($k < i \le k + m_S$).
- (Third move) If $D'$ is obtained from $D$ by R3, every component is sent to itself.

R1 and R2 delete crossings, so they belong to the second case. Given a sequence $D_0, \dots, D_n$ of diagrams showing $D \sim E$, let $\theta_i$ be $h_*$ if step $i$ is of type (가), a correspondence following the move if it is of type (나), and the inverse of a correspondence following the move from $D_i$ to $D_{i-1}$ if it is of type (다). A composite $\theta_n \circ \cdots \circ \theta_1 : \operatorname{Comp}(D) \to \operatorname{Comp}(E)$ obtained in this way is called a **following correspondence** from $D$ to $E$. For $n = 0$ it is the identity.

The following hold.

1. (Partition) $\operatorname{Comp}(D)$ is a partition of $E_D$, and its number of elements is the number of components of $D$.
2. (Existence for each step)
   - (i) $h_*$ is a bijection, and $(h^{-1})_*$ is its inverse.
   - (ii) For every $S \subseteq C$ there is a $\theta$ following the deletion of $S$. If $m_S \le 1$, there is only one. For such $\theta$ and $X \in \operatorname{Comp}(D)$, the passes of $\theta(X)$ are exactly the passes of $X$ that are not in $P_S$.
   - (iii) If $D'$ is obtained from $D$ by R3, then $\operatorname{Comp}(D') = \operatorname{Comp}(D)$.
3. (Equivalence) $D \sim E$ exactly when there is a following correspondence from $D$ to $E$. The identity, the inverse of a following correspondence, and the composite of two following correspondences are following correspondences.
4. (Quantities attached to components) Let $m \ge 1$ be an integer and let $I$ be a rule assigning an object $I(D; X_1, \dots, X_m)$ to every diagram $D$ and every sequence $(X_1, \dots, X_m)$ of $m$ distinct components of $D$. Suppose that
   $$
   \begin{aligned}
   &I(D'; \theta(X_1), \dots, \theta(X_m)) \\
   &\ = I(D; X_1, \dots, X_m)
   \end{aligned}
   $$
   whenever $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D')$ is $h_*$ for an isomorphism $h$, any correspondence following the deletion in R1 or R2, or the identity for R3. Then the same equality holds for every following correspondence $\theta$.
:::

## 직관

색이 다른 끈 두 개를 엮어 놓고 손으로 이리저리 옮겨 봅시다. 빨간 끈은 끝까지 빨간 끈이고 파란 끈은 끝까지 파란 끈입니다. 움직임을 하는 동안 끈의 색을 기억하는 것, 이것이 따라가는 대응입니다. 두 끈이 서로 얼마나 얽혔는지를 재려면 옮긴 뒤에도 어느 것이 빨간 끈인지 알아야 하므로 이 기억이 필요합니다.

자료의 말로는 이렇습니다. 교차점을 지우면 끈의 기록에서 마디가 빠질 뿐이므로, 남은 마디를 보면 어느 끈이었는지 알 수 있습니다. 마디가 모두 빠진 끈만 문제입니다. 그런 끈은 교차점 없는 원으로 남는데, 원에는 아무 기록이 없습니다. 이런 끈이 둘 이상 한꺼번에 생기면 어느 원이 어느 끈이었는지를 자료가 말해 주지 않습니다. 그래서 정의는 하나를 고르지 않고 가능한 짝짓기를 모두 허락합니다.

(4)는 이 기억을 쓰는 방법입니다. 성분 몇 개에 붙은 값이 있을 때, 이름 바꾸기와 세 움직임에서 한 걸음씩만 확인하면 걸음을 아무리 많이 이어도 값이 그대로입니다.

## 증명

:::idea
궤도는 통과의 집합을 나누고, 처음 돌아오는 치환의 궤도는 원래 궤도에서 지운 통과를 뺀 것이다. R3이 자리를 바꾸는 두 통과는 늘 같은 궤도에 있으므로 궤도는 집합으로서 그대로이다. (3)과 (4)는 열의 길이에 대한 귀납이다.
:::

:::hint
(2)의 (iii)에서 $f$는 통과를 이웃한 통과와 맞바꿉니다. $\nu(x) = y$이면 $x$와 $y$는 같은 궤도에 있습니다. 그러면 $f(O)$는 무엇일까요?
:::

:::hint
(4)에서 거꾸로 하는 움직임은 새로 확인하지 않아도 됩니다. 가정의 등식에 $\theta^{-1}(Y_j)$를 넣어 보세요.
:::

:::proof
**(1)** [[orbits-of-a-permutation|치환의 궤도]]의 2에 의해 $\operatorname{Orb}(\nu)$는 $P_C$의 [[partition|분할]]이다. 한 원소 집합 $\{(i, w)\}$($1 \le i \le k$)들은 $\{1, \dots, k\} \times \{w\}$의 분할이다. $w$는 $o$, $u$와 다르므로 $P_C$와 $\{1, \dots, k\} \times \{w\}$는 서로소이고 그 합집합이 $E_D$이다. 따라서 $\operatorname{Comp}(D)$는 $E_D$의 분할이다. 또 $\operatorname{Orb}(\nu)$와 한 원소 집합 $k$개의 집합은 서로소이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $\operatorname{Comp}(D)$의 원소는 $|\operatorname{Orb}(\nu)| + k$개이다.

**(2)** (i) [[link-diagram|연환 다이어그램]]의 3의 (ii)에 의해 $O$에 $\hat h(O)$를 대응시키는 함수는 궤도 사이의 전단사이다. 동형인 두 다이어그램은 $k$가 같으므로 원 사이에서는 항등함수이다. 따라서 $h_*$는 전단사이다. $\widehat{h^{-1}}(\hat h(O)) = O$이므로 $(h^{-1})_*$는 그 역함수이다.

(ii) $A = P_{C - S}$로 둔다. [[first-return-permutation|처음 돌아오는 치환]]의 4에 의해, $A$와 만나는 $\nu$의 궤도 $O$에 $O \cap A = O - P_S$를 대응시키는 함수는 $\operatorname{Orb}(\nu_{\downarrow A})$로의 전단사이다. $A$와 만나지 않는 궤도는 $P_S$에 통째로 든 것이고 $m_S$개이다. 새로 생긴 교차점 없는 원도 $m_S$개이므로 [[number-of-elements-is-unique|원소의 개수]]의 2에 의해 둘 사이에 전단사가 있다. 이 두 전단사와 처음부터 있던 원 $k$개 사이의 항등함수를 합치면 $\theta$를 얻는다. 정의의 조건이 정하지 않는 것은 $m_S$개의 궤도와 $m_S$개의 원 사이의 전단사뿐이고, $m_S \le 1$이면 그런 전단사는 하나뿐이다.

$X$가 원이면 $X$에도 $\theta(X)$에도 통과가 없다. $X$가 $P_S$에 통째로 들지 않은 궤도이면 $\theta(X) = X - P_S$이다. $X$가 $P_S$에 통째로 든 궤도이면 $P_S$에 들지 않은 $X$의 통과는 없고 $\theta(X)$는 원이므로 통과가 없다. 세 경우 모두 진술대로이다.

(iii) R3에서 쓰는 치환을 $f$라 하면 $D' = (C, \varepsilon, f\nu f, k)$이다. $f$가 맞바꾸는 두 통과 $x$, $y$는 (이웃)의 조건에 의해 $\nu(x) = y$ 또는 $\nu(y) = x$이므로 같은 궤도에 있다. 따라서 $\nu$의 모든 궤도 $O$에서 $f(O) = O$이다. $ff$가 항등치환이므로 모든 정수 $n \ge 0$에서 $(f\nu f)^n(f(p)) = f(\nu^n(p))$이고, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1에 의해 $f\nu f$의 궤도는 $\nu$의 궤도 $O$에 대한 $f(O) = O$ 전체이다. $k$도 같으므로 $\operatorname{Comp}(D') = \operatorname{Comp}(D)$이다.

**(3)** $D \sim E$이면 그것을 주는 열이 있고, (2)에 의해 걸음마다 $\theta_i$로 둘 전단사가 있으므로 따라가는 대응이 있다. 거꾸로 따라가는 대응은 $D \sim E$를 주는 열에서 얻은 것이므로, 그것이 있으면 $D \sim E$이다.

항등함수는 $n = 0$인 열에서 얻는다. 두 열을 이으면 합성을 얻는다. $D_0, \dots, D_n$에서 얻은 대응의 역함수 $\theta_1^{-1} \circ \cdots \circ \theta_n^{-1}$은 거꾸로 늘어놓은 열 $D_n, \dots, D_0$에서 얻는다. (가)인 걸음에서는 (2)의 (i)에 의해 $(h_*)^{-1} = (h^{-1})_*$이고, (나)와 (다)는 서로 바뀌며 정의에 의해 두 걸음의 대응은 서로 역함수이다.

**(4)** 열의 길이 $n$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 0$이면 $\theta$가 항등함수이므로 분명하다. 길이 $n$인 열에서 성립한다고 하고 길이 $n + 1$인 열을 보자. 마지막 걸음에서 등식이 성립함을 보이면 된다. 마지막 걸음이 (가)이거나 (나)이면 가정 그대로이다. (다)이면 $\theta_{n+1} = \eta^{-1}$이고 $\eta : \operatorname{Comp}(D_{n+1}) \to \operatorname{Comp}(D_n)$은 움직임을 따라가는 대응이다. $D_n$의 서로 다른 성분 $Y_1, \dots, Y_m$에 대하여 $\eta^{-1}(Y_1), \dots, \eta^{-1}(Y_m)$은 $D_{n+1}$의 서로 다른 성분이고, 가정에 의해
$$
\begin{aligned}
&I(D_n; Y_1, \dots, Y_m) \\
&\ = I(D_{n+1}; \eta^{-1}(Y_1), \dots, \eta^{-1}(Y_m))
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[R1에서 성분을 따라가기]
(O1+ U1+ O2+)(U2+)에서 1에 R1을 하면 (O2+)(U2+)입니다. 통과 $1_o$, $1_u$, $2_o$로 된 성분은 $\{2_o\}$로 가고, 성분 $\{2_u\}$는 그대로입니다.

(O1+ U1+)(O2+ U2+)에서 1에 R1을 하면 (O2+ U2+)$\bigcirc$입니다. 성분 $\{1_o, 1_u\}$의 통과가 모두 지워졌으므로 이 성분은 새로 생긴 원 $\{(1, w)\}$로 갑니다. 통째로 지워지는 궤도가 하나이므로 따라가는 방법도 하나입니다.
:::

:::example[두 성분을 맞바꾸는 따라가는 대응]
(O1+ O2−)(U1+ U2−)에서 R2를 하면 두 성분의 통과가 한꺼번에 모두 지워져 $\bigcirc\bigcirc$가 됩니다. $m_S = 2$이므로 이 걸음을 따라가는 대응은 둘입니다. 하나를 $\theta$, 다른 하나를 $\theta'$이라 합시다. $\bigcirc\bigcirc$에서 이 움직임을 거꾸로 했다가 다시 하면 $\theta' \circ \theta^{-1}$은 $\bigcirc\bigcirc$에서 $\bigcirc\bigcirc$로의 따라가는 대응이고, 두 원을 맞바꿉니다.

[[link-diagram-examples|호프 연환]]의 다이어그램 (O1+ U2+)(O2+ U1+)에서는 1과 2의 이름을 맞바꾸는 동형 $h$의 $h_*$가 두 성분을 맞바꿉니다. 이렇게 한 다이어그램에서 자기 자신으로의 따라가는 대응이 항등함수 말고도 있을 수 있습니다.
:::

:::counterexample[개수가 맞는 전단사라고 모두 따라가는 대응은 아니다]
(O1+ U1+)(O2+ U2+)의 1에 R1을 해서 (O2+ U2+)$\bigcirc$를 얻었습니다. $\{1_o, 1_u\}$를 $\{2_o, 2_u\}$로, $\{2_o, 2_u\}$를 원으로 보내는 전단사는 이 걸음을 따라가지 않습니다. $\{2_o, 2_u\}$는 $P_{\{1\}}$에 통째로 들지 않은 궤도이므로 $\{2_o, 2_u\} - P_{\{1\}} = \{2_o, 2_u\}$로 가야 합니다.
:::

## 확인 질문

:::check[성분의 집합 적기]
(O1+ O2− U3+)(U1+ O3+)(U2−)$\bigcirc$의 $\operatorname{Comp}(D)$를 적고, 3을 지울 때 각 성분이 어디로 가는지 말해 보세요.

**답.** 성분은 $\{1_o, 2_o, 3_u\}$, $\{1_u, 3_o\}$, $\{2_u\}$, $\{(1, w)\}$의 넷입니다. $D - \{3\}$은 (O1+ O2−)(U1+)(U2−)$\bigcirc$이고, 네 성분은 차례로 $\{1_o, 2_o\}$, $\{1_u\}$, $\{2_u\}$, $\{(1, w)\}$로 갑니다. 통째로 지워지는 궤도가 없으므로 이것이 하나뿐인 대응입니다.
:::

:::check[성분마다 통과의 개수를 재면]
성분 $X$에 $X$의 통과의 개수를 붙이는 규칙 $I(D; X)$는 (4)의 가정을 만족하나요?

**답.** 만족하지 않습니다. O1+ U1+에 R1을 하면 하나뿐인 성분의 통과의 개수가 $2$에서 $0$으로 바뀝니다. 이름 바꾸기와 R3에서는 바뀌지 않지만, (4)를 쓰려면 네 가지가 모두 성립해야 합니다.
:::
