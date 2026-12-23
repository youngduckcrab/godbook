---
title: 두 성분의 연결수
title_en: Linking Number
aliases: [연결수, 성분의 연결수, 연환의 연결수, 자기 교차점, linking number, linking number of two components]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램의 서로 다른 두 성분에 대하여 한 성분이 위로, 다른 성분이 아래로 지나는 교차점의 부호의 합을 연결수라 한다. 연결수는 성분의 순서쌍에 붙은 정수이고 동치에서 바뀌지 않는다. 연결수가 모두 0은 아닌 다이어그램은 교차점 없는 원으로 풀리지 않는다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, partition, prime-number, well-ordering-principle, even-and-odd, orbits-of-a-permutation, transposition-changes-orbit-count, sum-over-a-finite-set, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, components-and-moves, writhe]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.5, p. 5; 1.7, p. 7; 2.3, p. 9"
    checked: original
    note: "출처는 성분이 둘인 연환에는 서로 독립인 연결수가 둘 있다고 적고('there are two independent versions of the linking number'), lk_{1/2} 를 첫째 성분이 둘째 성분 위로 지나는 실제 교차점의 부호의 합으로 정한다. 이 항목의 lk_{1,2} 이다. 가우스 다이어그램에는 실제 교차점만 화살로 적으므로 이 사이트의 자료의 교차점은 모두 출처의 실제 교차점이다. 출처는 2.3절에서 이 두 수를 차수가 1인 유한형 불변량의 예로 든다. 1.7절은 두 수를 정의만 하고 불변이라는 까닭은 적지 않는다. 1.5절은 연결수를 성분이 둘인 가상 연환으로 넓히는 방법이 하나가 아니라고 적는다('Even for the linking number, the extension to virtual 2-component links is not unique')."
  - ref: przytycki-3-coloring
    loc: "Definition 0.1, p. 1; Exercise 0.3, p. 2"
    checked: original
    note: "출처의 'global linking number' lk(D)는 서로 다른 성분 사이의 교차점의 부호의 합의 절반이다. 이 항목의 기호로는 서로 다른 성분의 순서쌍 전체에 걸친 lk_{X,Y}(D)의 합의 절반이다. 라이데마이스터 움직임에서 그대로라는 것은 Exercise 0.3 에 문제로 있다. 출처는 1833년에 가우스가 적분으로 연결수를 정의했고 1892년에 브룬이 조합적인 정의가 있음을 알아차렸다고 적는다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "7절, p. 16"
    checked: original
    note: "출처는 어떤 증명에서 성분마다의 꼬임수와 두 성분 사이의 교차점의 부호의 합을 나누어 더해 전체 꼬임수를 견준다. (4)의 분해와 같은 발상이다."
  - ref: boden-virtual-knot-groups
    loc: "7절, pp. 24–25"
    checked: original
    note: "출처는 두꺼운 곡면 안의 두 매듭의 연결수를 호몰로지로 정의하고, 두 순서로 잰 값의 차가 두 매듭을 곡면에 내린 것의 교차수라고 하면서 'so the linking number need not be symmetric' 이라고 적는다. 진술에서 lk_{X,Y}와 lk_{Y,X}를 따로 두는 까닭과 같은 내용이다."
  - ref: przytycki-graphs-and-links
    loc: "Lemma V.3.5, pp. 43–44"
    checked: original
    note: "출처는 자기 교차점의 부호의 합을 sw(D)로 쓰고, 꼬임수 Tait(D)와 sw(D)가 'global linking number' lk(D)의 두 배만큼 다르다는 것을 −A^3 의 지수에서 쓴다. (4)의 두 합이 이 sw(D)와 2lk(D)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 부호 $\varepsilon_c$와 통과 $c_o$, $c_u$, 동형은 그 항목의 것이고, 성분의 집합 $\operatorname{Comp}(D)$와 따라가는 대응은 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 것이다. $D - S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times S}$, $D^{\times}$와 $\tau_S$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 꼬임수 $\operatorname{wr}$는 [[writhe|꼬임수]]의 것이다.

**연결수.** $X$, $Y$가 $D$의 서로 다른 성분이라 하자. $X$가 위로, $Y$가 아래로 지나는 교차점의 집합을
$$
\begin{aligned}
&C_{X,Y}(D) \\
&\ = \{c \in C : c_o \in X,\ c_u \in Y\}
\end{aligned}
$$
로 두고, 그 부호의 합
$$
\operatorname{lk}_{X,Y}(D) = \sum_{c \in C_{X,Y}(D)} \varepsilon_c
$$
를 $D$에서 $X$의 $Y$에 대한 **연결수**(linking number)라 한다. $D$의 성분을 $X_1, \dots, X_n$으로 한 번씩 늘어놓았을 때에는 $\operatorname{lk}_{X_i, X_j}(D)$를 $\operatorname{lk}_{i,j}(D)$로 줄여 쓴다($i \ne j$). $c_o$와 $c_u$가 같은 성분에 있는 교차점은 어느 연결수에도 들어가지 않는다. 그런 교차점을 그 성분의 **자기 교차점**이라 하고, $X$의 자기 교차점의 부호의 합을 $\operatorname{wr}_X(D)$로 쓴다. 연결수는 그래프의 연결도와 상관없는 말이다.

다음이 성립한다. $X$, $Y$는 $D$의 서로 다른 성분이다.

1. (기본) $\operatorname{lk}_{X,Y}(D)$는 정수이고 그 절댓값은 $|C_{X,Y}(D)|$ 이하이다. $X$나 $Y$가 교차점 없는 원이면 $\operatorname{lk}_{X,Y}(D) = 0$이다.
2. (바뀌지 않는다)
   - (i) $S \subseteq C$이고 $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D - S)$가 $S$를 지우는 일을 따라가면
   $$
   \begin{aligned}
   &\operatorname{lk}_{\theta(X), \theta(Y)}(D - S) \\
   &\ = \operatorname{lk}_{X,Y}(D) - \sum_{c \in S \cap C_{X,Y}(D)} \varepsilon_c
   \end{aligned}
   $$
   이다.
   - (ii) $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(E)$가 따라가는 대응이면 $\operatorname{lk}_{\theta(X), \theta(Y)}(E) = \operatorname{lk}_{X,Y}(D)$이다.
3. (판정)
   - (i) $D \sim E$이고 $X_1, \dots, X_n$이 $D$의 성분을 한 번씩 늘어놓은 것이면, $E$의 성분을 $Y_1, \dots, Y_n$으로 한 번씩 늘어놓아 $i \ne j$인 모든 $i$, $j$에서 $\operatorname{lk}_{i,j}(D) = \operatorname{lk}_{i,j}(E)$가 되게 할 수 있다.
   - (ii) $D$와 $E$의 성분의 수가 모두 $2$이고 $D \sim E$이면, 두 다이어그램의 성분을 어떻게 늘어놓았든 순서쌍 $(\operatorname{lk}_{1,2}(E), \operatorname{lk}_{2,1}(E))$는 $(\operatorname{lk}_{1,2}(D), \operatorname{lk}_{2,1}(D))$이거나 두 자리를 맞바꾼 $(\operatorname{lk}_{2,1}(D), \operatorname{lk}_{1,2}(D))$이다.
   - (iii) $D$가 교차점 없는 다이어그램과 동치이면 $D$의 모든 연결수가 $0$이다.
   - (iv) 서로 다른 성분의 순서쌍 전체에 걸친 합 $\sum_{(X, Y)} \operatorname{lk}_{X,Y}(D)$는 불변량이다.
4. (꼬임수의 분해)
   $$
   \begin{aligned}
   \operatorname{wr}(D) &= \sum_{X \in \operatorname{Comp}(D)} \operatorname{wr}_X(D) \\
   &\quad + \sum_{(X, Y)} \operatorname{lk}_{X,Y}(D)
   \end{aligned}
   $$
   이다. 둘째 합은 서로 다른 성분의 순서쌍 전체에 걸친 것이다.
5. (세 조작)
   - (i) $D^-$와 $D^{\mathsf r}$의 성분의 집합은 $\operatorname{Comp}(D)$이고 $\operatorname{lk}_{X,Y}(D^-) = -\operatorname{lk}_{X,Y}(D)$, $\operatorname{lk}_{X,Y}(D^{\mathsf r}) = \operatorname{lk}_{X,Y}(D)$이다.
   - (ii) $S \subseteq C$라 하고, 성분 $X$에 대하여 $X^S$를 $X$가 궤도이면 $\tau_S(X)$, 원이면 $X$라 하자. $X$에 $X^S$를 대응시키는 함수는 $\operatorname{Comp}(D)$에서 $\operatorname{Comp}(D^{\times S})$로의 전단사이고
   $$
   \begin{aligned}
   &\operatorname{lk}_{X^S, Y^S}(D^{\times S}) \\
   &\ = \operatorname{lk}_{X,Y}(D) \\
   &\quad - \sum_{c \in S \cap C_{X,Y}(D)} \varepsilon_c \\
   &\quad - \sum_{c \in S \cap C_{Y,X}(D)} \varepsilon_c
   \end{aligned}
   $$
   이다. 특히 $S = C$이면 $\operatorname{lk}_{X^C, Y^C}(D^{\times}) = -\operatorname{lk}_{Y,X}(D)$이다.
   - (iii) 차 $\operatorname{lk}_{X,Y} - \operatorname{lk}_{Y,X}$는 교차점을 바꾸어도 그대로이다. 곧 (ii)에서 $\operatorname{lk}_{X^S, Y^S}(D^{\times S}) - \operatorname{lk}_{Y^S, X^S}(D^{\times S}) = \operatorname{lk}_{X,Y}(D) - \operatorname{lk}_{Y,X}(D)$이다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. Signs, passes and isomorphisms are as in that entry; the set $\operatorname{Comp}(D)$ and following correspondences are as in the entry on components carried along moves; $D - S$, $\sim$, $D^-$, $D^{\mathsf r}$, $D^{\times S}$, $D^{\times}$, $\tau_S$, sums over finite sets and the writhe $\operatorname{wr}$ are as in the corresponding entries.

**Linking number.** Let $X$ and $Y$ be distinct components of $D$. Let
$$
\begin{aligned}
&C_{X,Y}(D) \\
&\ = \{c \in C : c_o \in X,\ c_u \in Y\}
\end{aligned}
$$
be the set of crossings at which $X$ passes over $Y$. The sum of their signs
$$
\operatorname{lk}_{X,Y}(D) = \sum_{c \in C_{X,Y}(D)} \varepsilon_c
$$
is called the **linking number** of $X$ with respect to $Y$ in $D$. If $X_1, \dots, X_n$ lists every component of $D$ once, we abbreviate $\operatorname{lk}_{X_i, X_j}(D)$ to $\operatorname{lk}_{i,j}(D)$ ($i \ne j$). Crossings with $c_o$ and $c_u$ on the same component enter no linking number. Such a crossing is a **self-crossing** of that component, and $\operatorname{wr}_X(D)$ denotes the sum of the signs of the self-crossings of $X$. The linking number has nothing to do with the connectivity of a graph.

The following hold. $X$ and $Y$ are distinct components of $D$.

1. (Basics) $\operatorname{lk}_{X,Y}(D)$ is an integer whose absolute value is at most $|C_{X,Y}(D)|$. If $X$ or $Y$ is a circle without crossings, then $\operatorname{lk}_{X,Y}(D) = 0$.
2. (Invariance)
   - (i) If $S \subseteq C$ and $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(D - S)$ follows the deletion of $S$, then
   $$
   \begin{aligned}
   &\operatorname{lk}_{\theta(X), \theta(Y)}(D - S) \\
   &\ = \operatorname{lk}_{X,Y}(D) - \sum_{c \in S \cap C_{X,Y}(D)} \varepsilon_c.
   \end{aligned}
   $$
   - (ii) If $\theta : \operatorname{Comp}(D) \to \operatorname{Comp}(E)$ is a following correspondence, then $\operatorname{lk}_{\theta(X), \theta(Y)}(E) = \operatorname{lk}_{X,Y}(D)$.
3. (Test)
   - (i) If $D \sim E$ and $X_1, \dots, X_n$ lists every component of $D$ once, then the components of $E$ can be listed once each as $Y_1, \dots, Y_n$ so that $\operatorname{lk}_{i,j}(D) = \operatorname{lk}_{i,j}(E)$ for all $i \ne j$.
   - (ii) If $D$ and $E$ both have exactly two components and $D \sim E$, then, however the components of the two diagrams are listed, the pair $(\operatorname{lk}_{1,2}(E), \operatorname{lk}_{2,1}(E))$ is either $(\operatorname{lk}_{1,2}(D), \operatorname{lk}_{2,1}(D))$ or the exchanged pair $(\operatorname{lk}_{2,1}(D), \operatorname{lk}_{1,2}(D))$.
   - (iii) If $D$ is equivalent to a diagram without crossings, then all linking numbers of $D$ are $0$.
   - (iv) The sum $\sum_{(X, Y)} \operatorname{lk}_{X,Y}(D)$ over all ordered pairs of distinct components is an invariant.
4. (Decomposition of the writhe)
   $$
   \begin{aligned}
   \operatorname{wr}(D) &= \sum_{X \in \operatorname{Comp}(D)} \operatorname{wr}_X(D) \\
   &\quad + \sum_{(X, Y)} \operatorname{lk}_{X,Y}(D),
   \end{aligned}
   $$
   where the second sum is over all ordered pairs of distinct components.
5. (Three operations)
   - (i) $D^-$ and $D^{\mathsf r}$ have $\operatorname{Comp}(D)$ as their set of components, and $\operatorname{lk}_{X,Y}(D^-) = -\operatorname{lk}_{X,Y}(D)$, $\operatorname{lk}_{X,Y}(D^{\mathsf r}) = \operatorname{lk}_{X,Y}(D)$.
   - (ii) Let $S \subseteq C$, and for a component $X$ let $X^S$ be $\tau_S(X)$ if $X$ is an orbit and $X$ if it is a circle. Sending $X$ to $X^S$ is a bijection from $\operatorname{Comp}(D)$ to $\operatorname{Comp}(D^{\times S})$, and
   $$
   \begin{aligned}
   &\operatorname{lk}_{X^S, Y^S}(D^{\times S}) \\
   &\ = \operatorname{lk}_{X,Y}(D) \\
   &\quad - \sum_{c \in S \cap C_{X,Y}(D)} \varepsilon_c \\
   &\quad - \sum_{c \in S \cap C_{Y,X}(D)} \varepsilon_c.
   \end{aligned}
   $$
   In particular, for $S = C$ we have $\operatorname{lk}_{X^C, Y^C}(D^{\times}) = -\operatorname{lk}_{Y,X}(D)$.
   - (iii) The difference $\operatorname{lk}_{X,Y} - \operatorname{lk}_{Y,X}$ is unchanged by changing crossings: in (ii), $\operatorname{lk}_{X^S, Y^S}(D^{\times S}) - \operatorname{lk}_{Y^S, X^S}(D^{\times S}) = \operatorname{lk}_{X,Y}(D) - \operatorname{lk}_{Y,X}(D)$.

For the arithmetic of integers the proof uses the laws accepted in earlier entries, and the fact that sums and differences of integers are integers.
:::

## 직관

끈 두 개가 한 번 고리처럼 걸려 있습니다. 당겨서 뗄 수 있을까요? 교차점의 수를 세는 것으로는 알 수 없습니다. 한 끈을 다른 끈 위에 그냥 얹어 놓아도 교차점이 둘 생길 수 있기 때문입니다. 얹어 놓은 경우에는 들어갈 때와 나올 때 가로지르는 방향이 반대이므로 부호가 $1$과 $-1$이고 더하면 $0$입니다. 걸려 있는 경우에는 상쇄되지 않고 남는 것이 있습니다. 연결수는 이렇게 남는 양을 잽니다.

왜 한 끈이 위로 지나는 교차점만 셀까요? 두 끈을 겹치는 R2에서는 한 끈이 두 교차점을 모두 위로 지나고 다른 끈이 모두 아래로 지납니다. 그래서 "$X$가 위인 교차점"만 모아도 상쇄가 그 안에서 끝납니다. $Y$가 위인 교차점도 마찬가지이므로 정수가 둘 나옵니다. 이 강의의 자료에서는 두 수가 다를 수 있으므로 순서를 붙여 적습니다.

꼬임수가 불변량이 되지 못한 까닭은 고리 하나를 펴는 R1이었습니다. 고리에서 만나는 두 가닥은 같은 끈의 것입니다. 연결수는 처음부터 서로 다른 두 끈이 만나는 교차점만 세므로 R1의 영향을 받지 않습니다. (4)는 꼬임수를 바뀌는 부분과 바뀌지 않는 부분으로 나눈 식입니다.

## 증명

:::idea
교차점 $c$가 $C_{X,Y}$에 드는지는 $c_o$와 $c_u$가 어느 성분에 있는지로 정해지고, 따라가는 대응은 남은 통과를 제 성분에 그대로 둔다. R1의 교차점은 자기 교차점이고, R2의 두 교차점은 함께 $C_{X,Y}$에 들거나 함께 들지 않으며 부호가 반대이다.
:::

:::hint
(2)의 (i)을 먼저 보이고 $S = \{c\}$와 $S = \{a, b\}$에 써 보세요. R2에서 $a_o$와 $b_o$는 같은 성분에 있습니다. $a_u$와 $b_u$는 어떤가요?
:::

:::hint
(5)의 (ii)에서는 $c \in S$일 때 $D^{\times S}$의 위 통과 $c_o$가 $\tau_S(X)$에 드는 것이 $D$에서 $c_u \in X$인 것과 같습니다.
:::

:::proof
**(1)** $C_{X,Y}(D)$는 유한집합 $C$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 그 원소 가운데 부호가 $1$인 것이 $a$개, $-1$인 것이 $b$개이면 [[sum-over-a-finite-set|유한집합 위의 합]]의 5의 (i)과 4의 (iv)에 의해 합은 $a - b$로 정수이고, 4의 (iii)에 의해 절댓값은 $|C_{X,Y}(D)|$ 이하이다. $X$나 $Y$가 원이면 거기에는 통과가 없으므로 $C_{X,Y}(D) = \emptyset$이고 합은 $0$이다.

**(2)** (i) $c \in C - S$라 하자. $c_o$, $c_u$는 $P_S$에 들지 않으므로 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 2의 (ii)에 의해 $c_o \in \theta(X)$인 것과 $c_o \in X$인 것이 같고, $c_u \in \theta(Y)$인 것과 $c_u \in Y$인 것이 같다. 따라서 $C_{\theta(X), \theta(Y)}(D - S) = C_{X,Y}(D) - S$이다. 부호는 $\varepsilon$의 제한이므로 유한집합 위의 합의 5의 (ii)에서 등식을 얻는다.

(ii) 성분은 움직임으로 옮겨진다의 4를 $m = 2$, $I(D; X, Y) = \operatorname{lk}_{X,Y}(D)$에 쓴다. 확인할 것은 네 가지이다.

(이름 바꾸기) $h$가 $D$에서 $D'$으로의 동형이면 $c_o \in X$인 것은 $h(c)_o = \hat h(c_o) \in h_*(X)$인 것과 같고, 아래 통과도 그러하다. 곧 $h$는 $C_{X,Y}(D)$에서 $C_{h_*(X), h_*(Y)}(D')$으로의 전단사를 주고 부호를 지킨다. 유한집합 위의 합의 3에 의해 두 합이 같다.

(첫 번째 움직임) $\nu(c_o) = c_u$ 또는 $\nu(c_u) = c_o$이므로 $c_o$와 $c_u$는 같은 성분에 있고 $c \notin C_{X,Y}(D)$이다. $S = \{c\}$에 (i)을 쓰면 빼는 합이 빈 합이다.

(두 번째 움직임) $\nu(a_o) = b_o$이므로 $a_o$와 $b_o$는 같은 성분에 있고, $\nu(a_u) = b_u$ 또는 $\nu(b_u) = a_u$이므로 $a_u$와 $b_u$도 같은 성분에 있다. 따라서 $a \in C_{X,Y}(D)$인 것과 $b \in C_{X,Y}(D)$인 것은 같은 조건이다. $S = \{a, b\}$에 (i)을 쓰면 빼는 합은 $0$이거나 $\varepsilon_a + \varepsilon_b = 0$이다.

(세 번째 움직임) 성분은 움직임으로 옮겨진다의 2의 (iii)에 의해 성분의 집합이 그대로이고 교차점과 부호도 그대로이므로 $C_{X,Y}(D') = C_{X,Y}(D)$이고 합이 같다.

**(3)** (i) 같은 항목의 3에 의해 따라가는 대응 $\theta$가 있다. $\theta$는 전단사이므로 $Y_i = \theta(X_i)$로 두면 $Y_1, \dots, Y_n$은 $E$의 성분을 한 번씩 늘어놓은 것이고, (2)의 (ii)에서 등식을 얻는다.

(ii) $E$의 성분을 늘어놓는 방법은 둘뿐이고, 둘은 첫째와 둘째를 맞바꾼 것이다. (i)에서 얻은 $Y_1, Y_2$로 늘어놓으면 순서쌍이 $D$의 것과 같고, 다른 방법으로 늘어놓으면 맞바꾼 것이다.

(iii) 교차점 없는 다이어그램에서는 모든 연결수가 빈 합 $0$이므로 (i)에서 나온다.

(iv) $D \sim E$이면 따라가는 대응 $\theta$가 $(X, Y)$를 $(\theta(X), \theta(Y))$로 보내는 전단사를 순서쌍 사이에 주고, (2)의 (ii)에 의해 항이 같다. 유한집합 위의 합의 3에 의해 합이 같다.

**(4)** $c \in C$에 $c_o$가 있는 성분과 $c_u$가 있는 성분의 순서쌍을 대응시킨다. 성분의 집합이 변의 집합의 분할이므로(성분은 움직임으로 옮겨진다의 1) 이 순서쌍은 하나로 정해진다. 유한집합 위의 합의 6에 의해 $\operatorname{wr}(D)$는 $\operatorname{Comp}(D) \times \operatorname{Comp}(D)$의 원소마다 그것에 대응하는 교차점의 부호의 합을 구해 모두 더한 것이다. $(X, X)$에서의 합은 $\operatorname{wr}_X(D)$이고 $X \ne Y$인 $(X, Y)$에서의 합은 $\operatorname{lk}_{X,Y}(D)$이다. 같은 항목의 5의 (ii)로 두 종류를 나누어 더한다.

**(5)** (i) $D^-$의 다음 통과의 치환은 $\nu$이고, $D^{\mathsf r}$의 것은 $\nu$와 궤도가 같은 $\nu^{-1}$이다([[orbits-of-a-permutation|치환의 궤도]]의 3). 원의 개수도 같으므로 성분의 집합이 같다. 따라서 $C_{X,Y}$가 같고, 부호는 $D^-$에서 모두 반대이며 $D^{\mathsf r}$에서 그대로이다.

(ii) $\tau_S\tau_S = i_{P_C}$이므로 모든 정수 $n \ge 0$에서 $(\tau_S\nu\tau_S)^n(\tau_S(p)) = \tau_S(\nu^n(p))$이고, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 1에 의해 $\tau_S\nu\tau_S$의 궤도는 $\nu$의 궤도 $O$에 대한 $\tau_S(O)$ 전체이다. $\tau_S$가 전단사이고 원은 그대로이므로 $X$에 $X^S$를 대응시키는 함수는 전단사이다.

$c \notin S$이면 $c_o \in X^S$인 것은 $c_o \in X$인 것과 같고 $c_u$도 그러하다. $c \in S$이면 $c_o = \tau_S(c_u) \in X^S$인 것은 $c_u \in X$인 것과 같고, $c_u \in Y^S$인 것은 $c_o \in Y$인 것과 같다. 따라서
$$
\begin{aligned}
&C_{X^S, Y^S}(D^{\times S}) \\
&\ = \bigl(C_{X,Y}(D) - S\bigr) \\
&\qquad \cup \bigl(S \cap C_{Y,X}(D)\bigr)
\end{aligned}
$$
이고 두 집합은 서로소이다. $D^{\times S}$에서의 부호는 앞의 집합에서 $\varepsilon_c$, 뒤의 집합에서 $-\varepsilon_c$이다. 유한집합 위의 합의 5에서 등식을 얻는다. $S = C$이면 오른쪽은 $\operatorname{lk}_{X,Y}(D) - \operatorname{lk}_{X,Y}(D) - \operatorname{lk}_{Y,X}(D)$이다.

(iii) (ii)에서 빼는 두 합은 $X$와 $Y$를 맞바꾸어도 전체로 같다. 따라서 차를 만들면 없어진다.
:::

## 예시와 반례

:::example[얹어 놓은 두 끈과 걸린 두 끈]
(O1+ O2−)(U1+ U2−)에서 첫째 성분은 1과 2를 모두 위로 지납니다. $\operatorname{lk}_{1,2} = 1 + (-1) = 0$이고, 둘째 성분이 위로 지나는 교차점은 없으므로 $\operatorname{lk}_{2,1} = 0$입니다. R2를 하면 $\bigcirc\bigcirc$가 되는 다이어그램입니다.

[[link-diagram-examples|호프 연환]]의 다이어그램 (O1+ U2+)(O2+ U1+)에서는 첫째 성분이 1을, 둘째 성분이 2를 위로 지나므로 $\operatorname{lk}_{1,2} = \operatorname{lk}_{2,1} = 1$입니다. (3)의 (iii)에 의해 이 다이어그램은 $\bigcirc\bigcirc$와 동치가 아닙니다.
:::

:::example[꼬임수를 나누어 보기]
(O1+ U2+ O3− U3−)(O2+ U1+)의 꼬임수는 $1 + 1 - 1 = 1$입니다. 첫째 성분의 자기 교차점은 3 하나이므로 $\operatorname{wr}_{X_1} = -1$, 둘째 성분의 자기 교차점은 없으므로 $\operatorname{wr}_{X_2} = 0$이고, $\operatorname{lk}_{1,2} = \operatorname{lk}_{2,1} = 1$입니다. (4)의 식은 $1 = -1 + 0 + 1 + 1$입니다. 3에 R1을 하면 바뀌는 것은 $\operatorname{wr}_{X_1}$뿐입니다.
:::

:::counterexample[성분이 하나인 다이어그램에는 연결수가 없다]
오른손 세잎매듭의 다이어그램은 매듭 다이어그램이므로 서로 다른 두 성분이 없고, 연결수도 없습니다. 연결수로는 매듭 다이어그램이 $\bigcirc$와 동치인지에 대하여 아무것도 알 수 없습니다.
:::

## 확인 질문

:::check[교차점 하나를 바꾸면]
호프 연환의 다이어그램 (O1+ U2+)(O2+ U1+)에서 교차점 1을 바꾸면 두 연결수는 어떻게 되나요?

**답.** (U1− U2+)(O2+ O1−)입니다. 첫째 성분이 위로 지나는 교차점은 없으므로 $\operatorname{lk}_{1,2} = 0$이고, 둘째 성분이 1과 2를 위로 지나므로 $\operatorname{lk}_{2,1} = 1 - 1 = 0$입니다. 두 수가 함께 $1$씩 줄었습니다. (5)의 (iii)이 말하는 대로 두 수의 차는 바꾸기 전에도 뒤에도 $0$입니다.
:::

:::check[성분을 늘어놓는 차례]
성분이 둘인 다이어그램 $D$, $E$에서 $(\operatorname{lk}_{1,2}(D), \operatorname{lk}_{2,1}(D)) = (2, 0)$이고 $(\operatorname{lk}_{1,2}(E), \operatorname{lk}_{2,1}(E)) = (0, 2)$입니다. 여기서 두 다이어그램이 동치가 아니라고 결론지을 수 있나요?

**답.** 없습니다. $E$의 두 성분을 거꾸로 늘어놓으면 $(2, 0)$이 되므로 (3)의 (ii)와 어긋나지 않습니다. 값이 어긋나지 않는다고 해서 동치라고 결론지을 수도 없습니다.
:::
