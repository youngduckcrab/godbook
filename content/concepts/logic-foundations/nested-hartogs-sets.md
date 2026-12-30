---
title: 집합을 키울 때의 서수
title_en: "Ordinals When the Set Is Enlarged"
aliases: [서수의 옮김, 하르톡스 집합의 포함, lift of ordinals]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "|X| ≤ |Y| 이면 X 의 서수 전체 H(X) 가 Y 의 서수 전체 H(Y) 의 시작 마디로 들어가는 방법이 하나뿐이고, 이 함수가 순서형, 다음 원소, 극한 원소, 상한을 그대로 옮긴다는 것을 증명하여 X 의 서수와 Y 의 서수를 같은 글자로 쓰는 약속을 정당화하고, 원소가 n 개인 집합의 서수가 n + 1 개임을 보인다."
requires: [order-type-in-a-hartogs-set, comparing-cardinalities, chain-and-initial-segment, well-ordered-set, comparison-of-well-ordered-sets, strictly-order-preserving-maps-on-well-ordered-sets, properties-of-cardinality-comparison, recursion-theorem, adding-or-removing-an-element, well-orders-on-subsets, injections-and-surjections-compared, order-preserving-map, finite-set, subset-of-finite-set, number-of-elements-is-unique]
sources:
  - ref: mathlib4-set-theory
    loc: "lift, lift_le, lift_lt, liftInitialSeg, lift_lift, mem_range_lift_of_le, SetTheory/Ordinal/Basic.lean:540–543, 621–634, 719, 733, 748; isSuccLimit_lift, SetTheory/Ordinal/Arithmetic.lean:136"
    checked: original
    note: "출처는 작은 우주의 서수를 큰 우주의 서수로 올리는 함수 lift 를 정하고, 그것이 순서를 지키며 상이 시작 마디이고 합성에 맞는다는 것을 보인다. 이 항목의 j_{X,Y} 는 우주 대신 집합 X 와 Y 사이에서 같은 구실을 한다. (2)는 liftInitialSeg 와 mem_range_lift_of_le, (3)은 lift_lift, (6)의 (ii)는 isSuccLimit_lift 에 해당한다. 이 항목의 증명은 앞 강의의 하르톡스 정리와 비교 정리를 바탕으로 따로 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(X)$, $X$의 서수, 순서형 $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]]의 표기이다. 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, 다음 원소와 극한 원소는 [[well-ordered-set|정렬집합]]의 것이다.

$X$와 $Y$를 $|X| \le |Y|$인 집합이라 하자. $\alpha \in H(X)$이면 $|H(X)_{\prec \alpha}| \le |X| \le |Y|$이므로 $\operatorname{ot}_Y(H(X)_{\prec \alpha}) \in H(Y)$가 정해진다. 함수 $j_{X,Y} : H(X) \to H(Y)$를
$$
j_{X,Y}(\alpha) = \operatorname{ot}_Y\bigl(H(X)_{\prec \alpha}\bigr)
$$
로 정한다. 다음이 성립한다.

1. (순서형을 순서형으로) $W$가 정렬집합이고 $|W| \le |X|$이면 $j_{X,Y}(\operatorname{ot}_X(W)) = \operatorname{ot}_Y(W)$이다. 따라서 $g : X \to Y$가 단사이고 $p = (S, R) \in \mathcal{W}(X)$이면, $g_*(p) = \bigl(g(S), \{(g(x), g(y)) : (x, y) \in R\}\bigr)$는 $\mathcal{W}(Y)$의 원소이고 $j_{X,Y}([p]) = [g_*(p)]$이다. 이 값은 단사 $g$를 어떻게 잡아도 같다.
2. (시작 마디로 들어간다) $j_{X,Y}$는 엄격하게 순서를 지키는 함수이고, 그 상은 $H(Y)$의 시작 마디
   $$
   \{\beta \in H(Y) : |H(Y)_{\prec \beta}| \le |X|\}
   $$
   이다. $j_{X,Y}(0) = 0$이고, $\alpha \in H(X)$이면 $j_{X,Y}$는 $H(X)_{\prec \alpha}$를 $H(Y)_{\prec j_{X,Y}(\alpha)}$로 옮기는 순서동형사상을 준다. 엄격하게 순서를 지키고 상이 $H(Y)$의 시작 마디인 함수 $H(X) \to H(Y)$는 $j_{X,Y}$뿐이다.
3. (이어 가기) $j_{X,X}$는 항등함수이다. $Z$가 $|Y| \le |Z|$인 집합이면 $j_{Y,Z} \circ j_{X,Y} = j_{X,Z}$이다.
4. (크기가 같은 집합) $|X| = |Y|$이면 $j_{X,Y}$는 $H(X)$에서 $H(Y)$로의 순서동형사상이고 그 역함수는 $j_{Y,X}$이다.
5. (유한집합) $n$이 $0$ 이상인 정수일 때 원소를 $n$개 갖는 정렬집합은 $(\{1, \dots, n\}, \le)$와 순서동형이다. $X$가 원소를 $n$개 가지면 $H(X)$는 원소를 $n + 1$개 갖고, 그 원소는 $0 \le k \le n$인 정수 $k$에 대한 $\operatorname{ot}_X(\{1, \dots, k\}, \le)$이며 $k$가 커지면 이 서수도 커진다.
6. (다음 원소, 극한 원소, 상한) $\alpha, \beta \in H(X)$, $A \subseteq H(X)$라 하고 $j = j_{X,Y}$로 쓰자.
   - (i) $\beta$가 $H(X)$에서 $\alpha$의 다음 원소인 것은 정확히 $j(\beta)$가 $H(Y)$에서 $j(\alpha)$의 다음 원소일 때이다.
   - (ii) $\alpha$가 $H(X)$의 극한 원소인 것은 정확히 $j(\alpha)$가 $H(Y)$의 극한 원소일 때이다.
   - (iii) $A$가 $H(X)$에서 상한 $s$를 가지면 $j(A)$는 $H(Y)$에서 상한 $j(s)$를 갖는다.
7. (같은 글자로 쓰기) $|X| \le |Y|$이면 $X$의 서수 $\alpha$와 $Y$의 서수 $j_{X,Y}(\alpha)$를 같은 글자로 쓴다. 이 약속 아래 "$Y$의 서수 $\beta$가 $H(X)$에 속한다"는 것은 $|H(Y)_{\prec \beta}| \le |X|$라는 것이고, $\operatorname{ot}_X(W)$와 $\operatorname{ot}_Y(W)$는 둘 다 정해지면 같은 글자로 쓰인다. (1)–(3)과 (6)에 의해 순서, $0$, 다음 원소, 극한 원소, $H(X)$ 안에 있는 상한은 $H(X)$에서 말하나 $H(Y)$에서 말하나 같다.
:::

:::english
$H(X)$, the ordinals of $X$, $\operatorname{ot}_X$, $0$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals. Initial segments, successors and limit elements are as in the entries on chains and on well-ordered sets.

Let $X$ and $Y$ be sets with $|X| \le |Y|$. For $\alpha \in H(X)$ we have $|H(X)_{\prec \alpha}| \le |X| \le |Y|$, so $\operatorname{ot}_Y(H(X)_{\prec \alpha}) \in H(Y)$ is defined. Define $j_{X,Y} : H(X) \to H(Y)$ by
$$
j_{X,Y}(\alpha) = \operatorname{ot}_Y\bigl(H(X)_{\prec \alpha}\bigr).
$$
The following hold.

1. (Order types go to order types) If $W$ is a well-ordered set with $|W| \le |X|$, then $j_{X,Y}(\operatorname{ot}_X(W)) = \operatorname{ot}_Y(W)$. Hence if $g : X \to Y$ is an injection and $p = (S, R) \in \mathcal{W}(X)$, then $g_*(p) = \bigl(g(S), \{(g(x), g(y)) : (x, y) \in R\}\bigr)$ belongs to $\mathcal{W}(Y)$ and $j_{X,Y}([p]) = [g_*(p)]$. This value does not depend on the choice of $g$.
2. (Onto an initial segment) $j_{X,Y}$ is strictly order-preserving, and its image is the initial segment
   $$
   \{\beta \in H(Y) : |H(Y)_{\prec \beta}| \le |X|\}
   $$
   of $H(Y)$. We have $j_{X,Y}(0) = 0$, and for $\alpha \in H(X)$ the map $j_{X,Y}$ gives an order isomorphism from $H(X)_{\prec \alpha}$ onto $H(Y)_{\prec j_{X,Y}(\alpha)}$. It is the only strictly order-preserving map $H(X) \to H(Y)$ whose image is an initial segment.
3. (Composition) $j_{X,X}$ is the identity. If $|Y| \le |Z|$, then $j_{Y,Z} \circ j_{X,Y} = j_{X,Z}$.
4. (Sets of the same size) If $|X| = |Y|$, then $j_{X,Y}$ is an order isomorphism from $H(X)$ onto $H(Y)$ with inverse $j_{Y,X}$.
5. (Finite sets) For an integer $n \ge 0$, every well-ordered set with $n$ elements is order-isomorphic to $(\{1, \dots, n\}, \le)$. If $X$ has $n$ elements, then $H(X)$ has $n + 1$ elements, namely $\operatorname{ot}_X(\{1, \dots, k\}, \le)$ for the integers $0 \le k \le n$, and these increase with $k$.
6. (Successors, limits, suprema) Let $\alpha, \beta \in H(X)$, $A \subseteq H(X)$ and $j = j_{X,Y}$.
   - (i) $\beta$ is the successor of $\alpha$ in $H(X)$ exactly when $j(\beta)$ is the successor of $j(\alpha)$ in $H(Y)$.
   - (ii) $\alpha$ is a limit element of $H(X)$ exactly when $j(\alpha)$ is a limit element of $H(Y)$.
   - (iii) If $A$ has a supremum $s$ in $H(X)$, then $j(A)$ has the supremum $j(s)$ in $H(Y)$.
7. (Same letter) If $|X| \le |Y|$, the ordinal $\alpha$ of $X$ and the ordinal $j_{X,Y}(\alpha)$ of $Y$ are written with the same letter. Under this convention, "the ordinal $\beta$ of $Y$ belongs to $H(X)$" means $|H(Y)_{\prec \beta}| \le |X|$, and $\operatorname{ot}_X(W)$ and $\operatorname{ot}_Y(W)$ are the same letter whenever both are defined. By (1)–(3) and (6), the order, $0$, successors, limit elements and suprema that lie in $H(X)$ are the same whether read in $H(X)$ or in $H(Y)$.
:::

## 직관

서수를 말할 때마다 집합 $X$를 밝혀야 하면, $X$를 더 큰 $Y$로 바꾸었을 때 앞에서 한 이야기를 다시 해야 하는지가 걱정됩니다. 이 항목은 그럴 필요가 없다는 것입니다. $X$에 들어가는 모양은 모두 $Y$에도 들어가고, $H(X)$는 $H(Y)$의 앞부분으로 고스란히 놓입니다. 새로 생기는 서수는 모두 그 뒤에 붙습니다.

$X$를 $Y$에 넣는 단사는 여럿일 수 있지만 $H(X)$를 $H(Y)$에 놓는 방법은 하나입니다. 모양을 모양으로 보내는 일에는 원소의 이름이 끼어들지 않기 때문입니다. 그래서 단사를 고르지 않고 "$\alpha$ 앞의 서수들의 모양을 $Y$에서 읽은 것"이라는 식 하나로 $j_{X,Y}$를 정했습니다.

## 증명

:::idea
(1)이 핵심입니다. $W$와 $H(X)_{\prec \operatorname{ot}_X(W)}$가 순서동형이므로 둘의 $Y$에서의 순서형도 같습니다. 나머지는 $X$의 서수를 $\operatorname{ot}_X(W)$ 꼴로 써서 (1)로 옮기면 됩니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "엄격 (n)"은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 번호이다. 크기의 비교를 이어 가는 것은 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (3)이다. $j_{X,Y}$가 함수라는 것은 값이 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)이다.

**1의 증명.** $\alpha = \operatorname{ot}_X(W)$라 하자. 순서형 (4)에 의해 $W$와 $H(X)_{\prec \alpha}$는 순서동형이고, $|W| \le |X| \le |Y|$이다. 순서형 (1)을 $Y$에 쓰면 $\operatorname{ot}_Y(W) = \operatorname{ot}_Y(H(X)_{\prec \alpha}) = j_{X,Y}(\alpha)$이다.

$g : X \to Y$가 단사이고 $p = (S, R) \in \mathcal{W}(X)$라 하자. [[adding-or-removing-an-element|함수의 제한]] $g|_S : S \to Y$는 단사이다. $u, v \in g(S)$에 대하여 $(g|_S)^{-1}(u) = x$, $(g|_S)^{-1}(v) = y$라 하면 $u = g(x)$, $v = g(y)$이므로, [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)가 $g|_S$에 대하여 주는 $\mathcal{W}(Y)$의 원소는 $g_*(p)$이고 이것은 $p$와 순서동형이다. 따라서 순서형 (1)에 의해 $j_{X,Y}([p]) = j_{X,Y}(\operatorname{ot}_X(p)) = \operatorname{ot}_Y(p) = \operatorname{ot}_Y(g_*(p)) = [g_*(p)]$이다. 왼쪽은 $g$를 쓰지 않고 정한 값이므로 $g$를 어떻게 잡아도 같다.

**2의 증명.** $\alpha, \beta \in H(X)$이고 $\alpha \prec \beta$이면 비교 (4)의 (v)에 의해 $H(X)_{\prec \alpha}$는 $H(X)_{\prec \beta}$보다 짧으므로, 순서형 (2)에 의해 $j_{X,Y}(\alpha) \prec j_{X,Y}(\beta)$이다.

$T = \{\beta \in H(Y) : |H(Y)_{\prec \beta}| \le |X|\}$라 하자. $\alpha \in H(X)$이면 순서형 (4)를 $Y$와 $W = H(X)_{\prec \alpha}$에 써서 $H(Y)_{\prec j_{X,Y}(\alpha)}$가 $H(X)_{\prec \alpha}$와 순서동형이고, 순서형 (3)에 의해 $|H(X)_{\prec \alpha}| \le |X|$이므로 $j_{X,Y}(\alpha) \in T$이다. 거꾸로 $\beta \in T$이면 $W = H(Y)_{\prec \beta}$는 $|W| \le |X|$인 정렬집합이므로 (1)과 순서형 (3)에 의해 $j_{X,Y}(\operatorname{ot}_X(W)) = \operatorname{ot}_Y(W) = \beta$이다. 따라서 상은 $T$이다. $\beta \in T$이고 $\gamma \preceq \beta$이면 $H(Y)_{\prec \gamma} \subseteq H(Y)_{\prec \beta}$이므로 $\gamma \in T$이고, $T$는 $H(Y)$의 시작 마디이다.

$j_{X,Y}(0) = \operatorname{ot}_Y(\emptyset) = 0$은 (1)에서 $W = \emptyset$으로 둔 것이다. $H(X)_{\prec \alpha}$에 관한 문장은 엄격 (5)의 (i)이고, 유일성은 엄격 (3)이다.

**3의 증명.** 순서형 (3)에 의해 $j_{X,X}(\alpha) = \operatorname{ot}_X(H(X)_{\prec \alpha}) = \alpha$이다. $\alpha \in H(X)$이고 $W = H(X)_{\prec \alpha}$이면 $|W| \le |X| \le |Y|$이므로, (1)을 $Y$와 $Z$에 써서 $j_{Y,Z}(j_{X,Y}(\alpha)) = j_{Y,Z}(\operatorname{ot}_Y(W)) = \operatorname{ot}_Z(W) = j_{X,Z}(\alpha)$이다.

**4의 증명.** $|X| = |Y|$이면 $|X| \le |Y|$이고 $|Y| \le |X|$이다. (3)에 의해 $j_{Y,X} \circ j_{X,Y}$와 $j_{X,Y} \circ j_{Y,X}$는 각각 $H(X)$와 $H(Y)$의 항등함수이므로, [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (3)에 의해 $j_{X,Y}$는 단사이고 전사이며 역함수는 $j_{Y,X}$이다. (2)에 의해 $j_{X,Y}$는 엄격하게 순서를 지키고 $H(X)$의 순서는 전순서이므로, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 순서동형사상이다.

**5의 증명.** $(\{1, \dots, n\}, \le)$는 유한한 전순서집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 정렬집합이다. $W$를 원소를 $n$개 갖는 정렬집합이라 하고 둘이 순서동형이 아니라고 하자. 비교 (4)의 (iv)에 의해 하나가 다른 하나보다 짧다. 짧은 쪽을 $A$, 긴 쪽을 $B$라 하면 $A$에서 $B$의 진부분 시작 마디 $T$로의 전단사가 있다. $A$와 $B$는 둘 다 원소를 $n$개 가지므로 [[finite-set|유한집합과 원소의 개수]]의 (F5)에 의해 전단사 $B \to A$가 있고, 둘을 이으면 $B$에서 진부분집합 $T$로의 단사가 생긴다. 이는 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 어긋난다.

$X$가 원소를 $n$개 갖는다고 하자. $0 \le k \le n$이면 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 3번에 의해 $|\{1, \dots, k\}| \le |X|$이므로 $\operatorname{ot}_X(\{1, \dots, k\}, \le)$가 정해진다. $\alpha \in H(X)$이면 순서형 (1)에 의해 $\alpha$는 어떤 $S \subseteq X$ 위의 정렬의 순서형이고, 유한집합의 부분집합의 (1)에 의해 $S$는 $0 \le k \le n$인 어떤 $k$에 대하여 원소를 $k$개 갖는다. 앞 문단에 의해 이 정렬은 $(\{1, \dots, k\}, \le)$와 순서동형이므로 $\alpha = \operatorname{ot}_X(\{1, \dots, k\}, \le)$이다. $0 \le k < m \le n$이면 $\{1, \dots, k\}$는 $\{1, \dots, m\}$의 원소 가운데 $k + 1$보다 작은 것 전체이므로 비교 (4)의 (v)에 의해 $\{1, \dots, m\}$보다 짧고, 순서형 (2)에 의해 $k$의 순서형이 $m$의 순서형보다 엄격하게 작다. 따라서 $k$에 $\operatorname{ot}_X(\{1, \dots, k\}, \le)$를 대응시키는 함수는 $\{0, 1, \dots, n\}$에서 $H(X)$로의 전단사이다. $i$를 $i - 1$로 보내는 함수가 $\{1, \dots, n + 1\}$에서 $\{0, 1, \dots, n\}$으로의 전단사이므로 $H(X)$는 원소를 $n + 1$개 갖는다.

**6의 증명.** $T = j(H(X))$는 (2)에 의해 $H(Y)$의 시작 마디이다. $j$는 엄격하게 순서를 지키고 $H(X)$의 순서는 전순서이므로, $\gamma, \delta \in H(X)$이면 $\gamma \prec \delta$인 것은 정확히 $j(\gamma) \prec j(\delta)$일 때이다.

(i) $\beta$가 $\alpha$의 다음 원소라 하자. $j(\alpha) \prec j(\beta)$이다. $\gamma \in H(Y)$이고 $j(\alpha) \prec \gamma \prec j(\beta)$이면 $\gamma \in T$이므로 $\gamma = j(\delta)$인 $\delta \in H(X)$가 있고 $\alpha \prec \delta \prec \beta$가 되어 $\beta$가 $\{x \in H(X) : \alpha \prec x\}$의 최소 원소라는 데 어긋난다. 따라서 $j(\alpha) \prec \gamma$인 모든 $\gamma \in H(Y)$에서 $j(\beta) \preceq \gamma$이고, $j(\beta)$는 $j(\alpha)$의 다음 원소이다. 거꾸로 $j(\beta)$가 $j(\alpha)$의 다음 원소이면 $\alpha \prec \beta$이고, $\delta \in H(X)$, $\alpha \prec \delta$이면 $j(\alpha) \prec j(\delta)$이므로 $j(\beta) \preceq j(\delta)$, 곧 $\beta \preceq \delta$이다. 따라서 $\beta$는 $\alpha$의 다음 원소이다.

(ii) (2)에 의해 $H(X)_{\prec \alpha}$와 $H(Y)_{\prec j(\alpha)}$는 순서동형이다. 따라서 하나가 공집합이 아니고 최대 원소를 갖지 않는 것은 정확히 다른 하나가 그러할 때이다(순서를 지키는 함수와 순서동형의 (6)의 (ii)).

(iii) $s$는 $A$의 상계이므로 $j(s)$는 $j(A)$의 상계이다. $b \in H(Y)$가 $j(A)$의 상계인데 $b \prec j(s)$라 하자. $b \in T$이므로 $b = j(c)$인 $c \in H(X)$가 있고, $c \prec s$이며 모든 $a \in A$에서 $j(a) \preceq j(c)$, 곧 $a \preceq c$이다. $c$가 $s$보다 작은 $A$의 상계가 되어 $s$가 상한이라는 데 어긋난다. 따라서 $j(s) \preceq b$이고 $j(s) = \sup j(A)$이다.

**7의 증명.** (2)에 의해 $j_{X,Y}$는 단사이므로 $X$의 서로 다른 서수가 $Y$의 같은 서수가 되지 않고, $Y$의 서수 $\beta$가 $j_{X,Y}$의 상에 속하는 것은 정확히 $|H(Y)_{\prec \beta}| \le |X|$일 때이다. (3)에 의해 집합을 여러 번 키워도 어느 길로 옮기든 같은 서수가 된다. 나머지는 (1), (2), (6)을 이 약속으로 읽은 것이다.
:::

## 예시와 반례

:::example[단사를 달리 잡아도 같은 값]
$X = \{x\}$이고 $Y = \{y, z\}$, $y \ne z$라 합시다. $X$에서 $Y$로의 단사는 $x$를 $y$로 보내는 $g$와 $z$로 보내는 $h$ 둘입니다. $p$를 $\{x\}$ 위의 정렬이라 하면 $g_*(p)$는 $\{y\}$ 위의 정렬이고 $h_*(p)$는 $\{z\}$ 위의 정렬이라 서로 다르지만, 둘은 순서동형이므로 $H(Y)$에서 같은 동치류입니다. $H(Y)$는 원소가 셋이고, $j_{X,Y}$의 상은 그 가운데 앞의 둘입니다.
:::

:::example[진부분집합인데 서수가 같은 경우]
$E$를 양의 짝수 전체의 집합이라 하면 $E$는 $\mathbb{N}$의 진부분집합이지만 $n$을 $2n$으로 보내는 함수로 $|\mathbb{N}| = |E|$입니다. (4)에 의해 $j_{E,\mathbb{N}}$은 $H(E)$에서 $H(\mathbb{N})$으로의 순서동형사상이고, 짝수로만 만든 정렬의 모양과 자연수로 만든 정렬의 모양은 빠짐없이 같습니다. $\mathbb{N}$을 $\mathbb{Z}$로 바꾸어도 마찬가지입니다. 크기가 같은 집합끼리는 서수도 같습니다.
:::

:::counterexample[시작 마디가 아닌 곳으로 보내는 함수]
$X$가 원소를 $1$개, $Y$가 원소를 $2$개 갖는다고 합시다. $H(X) = \{0, \alpha\}$이고 $H(Y) = \{0, \beta, \gamma\}$($0 \prec \beta \prec \gamma$)입니다. $0$을 $0$으로, $\alpha$를 $\gamma$로 보내는 함수도 엄격하게 순서를 지키지만 $j_{X,Y}$가 아닙니다. 상 $\{0, \gamma\}$가 $\beta$를 건너뛰어 시작 마디가 아니기 때문입니다. (2)의 유일성에서 "상이 시작 마디"라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 원소를 $2$개, $Y$가 원소를 $5$개 가질 때 $\operatorname{ot}_Y(\{1, 2, 3\}, \le)$는 (7)의 뜻으로 $H(X)$에 속하는가?]
속하지 않습니다. 이 서수를 $\beta$라 하면 $H(Y)_{\prec \beta}$는 원소가 셋이고 $X$는 원소가 둘이므로 $|H(Y)_{\prec \beta}| \le |X|$가 성립하지 않습니다. $H(X)$에 속하는 $Y$의 서수는 원소가 $0$개, $1$개, $2$개인 정렬의 순서형입니다.
:::

:::check[(6)의 (iii)에서 $A$의 상한이 $H(X)$에 없으면 $j(A)$의 상한도 $H(Y)$에 없는가?]
그렇지 않을 수 있습니다. $X = \mathbb{N}$, $A = H(\mathbb{N})$으로 두고 $Y$를 $|H(\mathbb{N})| \le |Y|$이고 $|\mathbb{N}| \le |Y|$인 집합이라 합시다($\mathbb{N}$과 $H(\mathbb{N})$에 꼬리표를 붙인 합집합으로 두면 됩니다). $H(\mathbb{N})$에는 최대 원소가 없어서 $A$는 $H(\mathbb{N})$에서 상한을 갖지 않습니다(어느 $\alpha = \operatorname{ot}_{\mathbb{N}}(S, R)$에 대해서도, $S$를 짝수로 옮기고 홀수 하나를 맨 뒤에 붙이면 더 큰 순서형이 생깁니다). 그런데 $j(A)$는 $H(Y)$의 시작 마디이고, $|H(Y)| \le |Y|$가 아니므로 $H(Y)$ 전체는 아닙니다. 그래서 $j(A)$ 밖의 가장 작은 원소가 $j(A)$의 상한이 됩니다. (6)은 $H(X)$ 안에 이미 있는 상한이 옮겨진다는 것만 말합니다.
:::
