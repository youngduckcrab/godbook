---
title: 닫힌 비유계 집합
title_en: "Closed Unbounded Sets"
aliases: [클럽 집합, 닫힌 집합과 극한점, club set, closed unbounded set, club]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합에서 상한에 대하여 닫혀 있고 위로 유계가 아닌 부분집합을 닫힌 비유계 집합으로 정한다. 함수를 되풀이해 닫힌 자리를 찾는 방법과 극한점으로 판정하는 방법을 증명하고, 닫힌 비유계 집합이 정규함수의 상과 같은 것임을 보인다."
requires: [regular-and-singular-cardinals, well-ordered-set, bounds-in-a-partially-ordered-set, cofinality, normal-functions-on-well-ordered-sets, countably-infinite-set, comparing-cardinalities, regularity-of-the-next-cardinal, finite-ordinals-and-omega, recursion-theorem, injections-and-surjections-compared, strictly-order-preserving-maps-on-well-ordered-sets, ordinal-multiplication]
sources:
  - ref: mathlib4-set-theory
    loc: "IsClub, IsClub.univ, isClub_Ici, isClub_Ioi, IsNormal.isClub_range, isNormal_enum_iff_isClub, SetTheory/Cardinal/Cofinality/Club.lean:42, 57, 95, 99, 227, 256"
    checked: original
    note: "출처는 전순서집합에서, 상한에 대하여 닫혀 있고 공종인 집합으로 정한다. 비가산인 정칙 정렬집합에서는 (1)의 (iii)에 의해 같은 것이다. (4)의 (i)과 (5)가 출처의 정리들에 대응한다."
  - ref: mathlib4-set-theory
    loc: "enum, isNormal_enum_iff_dirSupClosed, SetTheory/Cardinal/Cofinality/Enum.lean:100, 159"
    checked: original
    note: "공종 부분집합에 차례로 번호를 매기는 순서동형사상과, 그것이 정규함수인 것이 닫혀 있다는 것과 같다는 정리이다. (5)의 첫 문장에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]]의 것이고, 정렬할 수 있다는 것과 다음 원소, 극한 원소는 [[well-ordered-set|정렬집합]], 위로 유계와 상한은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 공종 부분집합은 [[cofinality|공종도]], 정규함수는 [[normal-functions-on-well-ordered-sets|정규함수]]의 것이다. 비가산은 [[countably-infinite-set|가산집합]]의 것이고, 크기의 표기는 [[comparing-cardinalities|크기의 비교]]의 것이다. $W$의 원소 $w$가 최대 원소가 아닐 때 그 다음 원소를 $w^{+}$로 쓴다.

**가정.** $(W, \preceq)$는 비가산인 정칙 정렬집합이다. 이 항목은 그런 $W$가 있다고 말하지 않는다. [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (3)에 의해, $\mathbb{R}$을 정렬할 수 있으면 $H(\mathbb{N})$이 그런 $W$이고, $K$가 무한집합이고 $\mathscr{P}(K)$를 정렬할 수 있으면 $H(K)$가 그런 $W$이다.

**닫힌 비유계 집합.** $C \subseteq W$라 하자.

- $C$가 **비유계**(unbounded)인 것은 정확히 $C$가 $W$에서 위로 유계가 아닐 때이다.
- $C$가 **닫혀 있다**(closed)는 것은 정확히 $W$에서 위로 유계이고 공집합이 아닌 모든 $A \subseteq C$에 대하여 $\sup A \in C$일 때이다. 여기서 $\sup A$는 $W$에서의 상한이다.
- $C$가 닫혀 있고 비유계이면 $C$를 $W$의 **닫힌 비유계 집합**(closed unbounded set, club)이라 한다.

$s \in W$가 $C$의 **극한점**(limit point)인 것은 정확히 $s$가 $W$의 극한 원소이고, $x \prec s$인 모든 $x \in W$에 대하여 $x \prec c \prec s$인 $c \in C$가 있을 때이다.

다음이 성립한다.

1. (작은 집합의 상한)
   - (i) $W$에는 최대 원소가 없고 $|\mathbb{N}| < |W|$이며, 모든 $w \in W$에서 $|W_{\preceq w}| < |W|$이다.
   - (ii) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$이면 모든 함수 $f : I \to W$에 대하여 $f(I)$의 엄격한 상계와 상한이 $W$에 있다. 특히 모든 열 $f : \mathbb{N} \to W$에서 그렇다.
   - (iii) $D \subseteq W$이면 "$D$가 비유계이다", "$D$가 $W$에서 공종이다", "$|D| = |W|$이다"는 서로 같다.
2. (되풀이로 닫힌 자리 찾기) $n : W \to W$가 함수이고 $w \in W$이면, $w \prec s$이고 $x \prec s$인 모든 $x \in W$에서 $n(x) \prec s$인 $W$의 극한 원소 $s$가 있다.
3. (극한점으로 판정) $C \subseteq W$가 닫혀 있는 것은 정확히 $C$의 모든 극한점이 $C$에 속할 때이다.
4. (예)
   - (i) $W$는 닫힌 비유계 집합이고, $w \in W$이면 $\{x \in W : w \preceq x\}$와 $\{x \in W : w \prec x\}$도 그렇다.
   - (ii) $W$의 극한 원소 전체의 집합은 닫힌 비유계 집합이다.
   - (iii) $C$가 닫힌 비유계 집합이면 $C$의 극한점 전체의 집합은 $C$의 부분집합이고 닫힌 비유계 집합이다.
   - (iv) $W$에서 위로 유계인 집합은 닫힌 비유계 집합이 아니다. 특히 유한집합과 가산집합은 닫힌 비유계 집합이 아니다.
5. (번호 매기기) $C$가 닫힌 비유계 집합이면 $W$에서 $C$로의 순서동형사상이 정확히 하나 있고, 이것을 $W$에서 $W$로의 함수로 보면 정규함수이다. 거꾸로 $F : W \to W$가 정규함수이면 상 $F(W)$는 닫힌 비유계 집합이다.
:::

:::english
Regular well-ordered sets, well-orderability, next elements and limit elements, boundedness and suprema, cofinal subsets, normal functions, uncountability and the notations for sizes are as in the earlier entries. The next element of $w \in W$, when $w$ is not the greatest element, is written $w^{+}$.

**Assumption.** $(W, \preceq)$ is an uncountable regular well-ordered set. This entry does not assert that such a $W$ exists. By (3) of the entry on the regularity of the next cardinal, $H(\mathbb{N})$ is such a $W$ if $\mathbb{R}$ is well-orderable, and $H(K)$ is such a $W$ if $K$ is infinite and $\mathscr{P}(K)$ is well-orderable.

**Closed unbounded sets.** Let $C \subseteq W$.

- $C$ is **unbounded** if and only if $C$ is not bounded above in $W$.
- $C$ is **closed** if and only if $\sup A \in C$ for every nonempty $A \subseteq C$ that is bounded above in $W$. Here $\sup A$ is the supremum in $W$.
- If $C$ is closed and unbounded, it is called a **closed unbounded set** (club) of $W$.

An element $s \in W$ is a **limit point** of $C$ if and only if $s$ is a limit element of $W$ and for every $x \in W$ with $x \prec s$ there is $c \in C$ with $x \prec c \prec s$.

The following hold.

1. (Suprema of small sets)
   - (i) $W$ has no greatest element, $|\mathbb{N}| < |W|$, and $|W_{\preceq w}| < |W|$ for every $w \in W$.
   - (ii) If $I$ is a well-orderable set with $|I| < |W|$, then for every function $f : I \to W$ the image $f(I)$ has a strict upper bound and a supremum in $W$. In particular this holds for every sequence $f : \mathbb{N} \to W$.
   - (iii) For $D \subseteq W$, the statements "$D$ is unbounded", "$D$ is cofinal in $W$" and "$|D| = |W|$" are equivalent.
2. (Finding a closed place by iteration) If $n : W \to W$ is a function and $w \in W$, there is a limit element $s$ of $W$ with $w \prec s$ such that $n(x) \prec s$ for every $x \in W$ with $x \prec s$.
3. (Criterion by limit points) A subset $C \subseteq W$ is closed if and only if every limit point of $C$ belongs to $C$.
4. (Examples)
   - (i) $W$ is a closed unbounded set, and so are $\{x \in W : w \preceq x\}$ and $\{x \in W : w \prec x\}$ for $w \in W$.
   - (ii) The set of all limit elements of $W$ is a closed unbounded set.
   - (iii) If $C$ is a closed unbounded set, the set of all limit points of $C$ is a subset of $C$ and a closed unbounded set.
   - (iv) A set that is bounded above in $W$ is not a closed unbounded set. In particular finite sets and countable sets are not closed unbounded sets.
5. (Enumeration) If $C$ is a closed unbounded set, there is exactly one order isomorphism from $W$ to $C$, and viewed as a function from $W$ to $W$ it is normal. Conversely, if $F : W \to W$ is a normal function, its image $F(W)$ is a closed unbounded set.
:::

## 직관

가산 서수의 줄처럼 아주 긴 줄을 생각합시다. 이 줄에서는 자연수만큼 걸어도 끝에 이르지 못하고, 걸음을 모두 합치면 어느 한 자리에서 멈춥니다. 닫힌 비유계 집합은 그런 줄에 세운 이정표의 집합으로서 두 가지를 지킵니다. 이정표는 아무리 멀리 가도 또 있고(비유계), 이정표들이 어느 자리로 다가가면 그 자리에도 이정표가 있습니다(닫힘).

"닫혔다"는 말은 [[closed-set|위상공간의 닫힌집합]]과 같은 낱말이지만 여기서는 위상 없이 순서와 상한만으로 정한 뜻입니다. "비유계"도 위쪽만 봅니다. 정렬집합에는 최소 원소가 있으므로 아래로는 언제나 유계입니다.

(2)가 이 단원에서 되풀이해 쓰는 도구입니다. 자리마다 "여기서 출발하면 적어도 저기까지 가야 한다"는 요구 $n$이 있다고 합시다. 요구를 따라 한 번 가고, 도착한 곳에서 다시 요구를 따라가기를 자연수만큼 되풀이한 다음 상한을 잡으면, 그 자리 앞에서 나온 요구는 모두 그 자리 앞에서 끝납니다. 상한이 줄 안에 있다는 것, 곧 줄이 $\omega$ 걸음으로는 끝나지 않는다는 것이 여기에 쓰입니다.

(5)는 닫힌 비유계 집합과 정규함수가 같은 것을 두 가지로 본 것이라는 말입니다. 이정표에 차례로 번호를 매기면 정규함수가 되고, 정규함수의 값을 모으면 이정표가 됩니다.

## 증명

:::idea
(2)에서는 $w$ 이하의 모든 자리에서 나온 요구를 한꺼번에 넘는 가장 작은 자리를 $m(w)$라 하고 $m$을 되풀이합니다. 닫힌 것의 판정과 예는 극한점으로 옮겨 확인합니다.
:::

:::hint
$x \prec s$이고 $s$가 $x_1 \prec x_2 \prec \cdots$의 상한이면 $x \prec x_k$인 $k$가 있습니다. $n(x)$와 $x_{k+1}$을 비교해 보세요.
:::

:::proof
"정칙 (n)"은 [[regular-and-singular-cardinals|정칙과 특이]], "정규 (n)"은 [[normal-functions-on-well-ordered-sets|정규함수]]의 번호이다. $W$의 공집합이 아니고 위로 유계인 부분집합 $A$의 상한은 상계 전체의 최소 원소이다. $x \prec \sup A$이면 $x$는 $A$의 상계가 아니므로 $x \prec a$인 $a \in A$가 있다. 이 사실을 (가)라 부른다.

**1의 증명.** (i) 최대 원소가 없다는 것은 정칙 (3)의 (i)이다. $W$는 정렬할 수 있는 무한집합이므로 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{N}| \le |W|$이다. $|\mathbb{N}| = |W|$이면 $W$가 가산이 되어 가정에 어긋나므로 $|\mathbb{N}| < |W|$이다. $W_{\preceq w} = W_{\prec w^{+}}$이므로([[well-ordered-set|정렬집합]]의 (6)의 (i)) 정칙 (1)의 (c)에 의해 $|W_{\preceq w}| < |W|$이다.

(ii) 정칙 (3)의 (iii)이다. $(\mathbb{N}, \le)$은 정렬집합이고 $|\mathbb{N}| < |W|$이므로 $I = \mathbb{N}$으로 둘 수 있다.

(iii) 정칙 (3)의 (ii)에 의해 "$D$가 공종이 아니다", "$D$가 위로 유계이다", "$|D| < |W|$이다"가 서로 같다. $|D| \le |W|$이므로 $|D| < |W|$가 아닌 것은 정확히 $|D| = |W|$일 때이다.

**2의 증명.** $v \in W$라 하자. $|W_{\preceq v}| < |W|$이므로 (1)의 (ii)에 의해 $\{n(x) : x \preceq v\}$의 엄격한 상계가 있다. 그런 상계와 $v^{+}$ 가운데 큰 것을 생각하면
$$
\begin{aligned}
\{&y \in W : v \prec y \text{이고, } x \preceq v \text{인} \\
&\text{모든 } x \in W \text{에서 } n(x) \prec y\}
\end{aligned}
$$
는 공집합이 아니다. 그 최소 원소를 $m(v)$라 하면 $m : W \to W$는 함수이다. [[recursion-theorem|재귀 정리]]로 $x_1 = w$, $x_{k+1} = m(x_k)$인 열을 정하면 $x_k \prec x_{k+1}$이다. (1)의 (ii)에 의해 $s = \sup \{x_k : k \in \mathbb{N}\}$이 $W$에 있고, 모든 $k$에서 $x_k \prec x_{k+1} \preceq s$이다. 특히 $w \prec s$이다.

$x \prec s$라 하자. (가)에 의해 $x \prec x_k$인 $k$가 있다. $m$을 정한 방법에 의해 $n(x) \prec m(x_k) = x_{k+1} \preceq s$이다. 또 $x \prec x_k \prec s$이므로 $x$는 $W_{\prec s}$의 최대 원소가 아니다. $w \in W_{\prec s}$이므로 $W_{\prec s}$는 공집합이 아니고, $s$는 극한 원소이다.

**3의 증명.** $C$가 닫혀 있고 $s$가 $C$의 극한점이라 하자. $s$는 극한 원소이므로 $W_{\prec s} \ne \emptyset$이고, 극한점의 정의에 의해 $A = C \cap W_{\prec s}$는 공집합이 아니며 $s$보다 작은 상계를 갖지 않는다. $s$는 $A$의 상계이므로 $\sup A = s$이고 $s \in C$이다.

거꾸로 $C$의 극한점이 모두 $C$에 속한다고 하고, $A \subseteq C$가 공집합이 아니고 위로 유계라 하자. $s = \sup A$라 하자. $s \in A$이면 $s \in C$이다. $s \notin A$라 하면 $A \subseteq W_{\prec s}$이다. $x \prec s$이면 (가)에 의해 $x \prec a$인 $a \in A$가 있고 $a \prec s$이다. $A \ne \emptyset$이므로 $W_{\prec s} \ne \emptyset$이고, 방금 본 것에 의해 $W_{\prec s}$에는 최대 원소가 없다. 따라서 $s$는 $C$의 극한점이고 $s \in C$이다.

**4의 증명.** (i) $W$의 극한점은 $W$에 속하고 $W$에는 최대 원소가 없으므로 $W$는 닫힌 비유계 집합이다. $C = \{x : w \preceq x\}$라 하자. $s$가 $C$의 극한점이면 $c \prec s$인 $c \in C$가 있으므로 $w \prec s$이고 $s \in C$이다. $u$가 $C$의 상계이면 $w \preceq u \prec u^{+}$이고 $u^{+} \in C$이므로 모순이다. 따라서 $C$는 비유계이다. $\{x : w \prec x\} = \{x : w^{+} \preceq x\}$이다.

(ii) 극한점은 정의에 의해 극한 원소이므로 (3)에 의해 이 집합은 닫혀 있다. 모든 $w \in W$에서 $w \prec s$인 극한 원소 $s$가 있으므로((2)에서 $n$을 항등함수로 둔다) 비유계이다.

(iii) $C$의 극한점 전체의 집합을 $C'$이라 하자. (3)에 의해 $C' \subseteq C$이다. $s$가 $C'$의 극한점이면, $x \prec s$일 때 $x \prec t \prec s$인 $t \in C'$이 있고 $x \prec c \prec t$인 $c \in C$가 있으므로 $s$는 $C$의 극한점이다. 곧 $s \in C'$이고 $C'$은 닫혀 있다. $C$가 비유계이고 전순서이므로 모든 $x \in W$에서 $x \prec c$인 $c \in C$가 있다. 그런 $c$ 가운데 가장 작은 것을 $n(x)$라 하자. $w \in W$이면 (2)에 의해 $w \prec s$이고 $x \prec s$인 모든 $x$에서 $x \prec n(x) \prec s$인 극한 원소 $s$가 있다. $n(x) \in C$이므로 $s \in C'$이다. 따라서 $C'$은 비유계이다.

(iv) 위로 유계인 집합은 비유계가 아니다. $D \subseteq W$가 가산이면 $|D| \le |\mathbb{N}| < |W|$이므로([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)) $|D| = |W|$가 아니고, (1)의 (iii)에 의해 비유계가 아니다. 유한집합은 가산이다.

**5의 증명.** $C$를 닫힌 비유계 집합이라 하자. (1)의 (iii)에 의해 $C$는 공종이므로 정칙 (1)의 (b)에 의해 $W$에서 $C$로의 순서동형사상 $g$가 있고, [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합에서 엄격하게 순서를 지키는 함수]]의 (3)에 의해 하나뿐이다. $g$를 $W$로의 함수로 보면 엄격하게 순서를 지킨다. $a$를 $W$의 극한 원소라 하자. $g(W_{\prec a})$는 $C$의 공집합이 아닌 부분집합이고 $g(a)$가 그 상계이므로 $t = \sup g(W_{\prec a})$는 $C$에 속하고 $t \preceq g(a)$이다. $t \prec g(a)$라면 $t = g(b)$인 $b \prec a$가 있다. $a$가 극한 원소이므로 $b \prec b' \prec a$인 $b'$이 있고, $g(b) \prec g(b') \preceq t = g(b)$가 되어 모순이다. 따라서 $g(a) = t$이고 $g$는 정규함수이다.

거꾸로 $F : W \to W$를 정규함수라 하자. $u$가 $F(W)$의 상계라면 정규 (5)에 의해 $u^{+} \preceq F(u^{+}) \preceq u$가 되어 모순이므로 $F(W)$는 비유계이다. $A \subseteq F(W)$가 공집합이 아니고 $u$가 $A$의 상계라 하자. $B = \{b \in W : F(b) \in A\}$는 공집합이 아니고 $F(B) = A$이다. $b \in B$이면 $b \preceq F(b) \preceq u$이므로 $B$는 위로 유계이고, 정규 (2)에 의해 $\sup A = \sup F(B) = F(\sup B) \in F(W)$이다. 따라서 $F(W)$는 닫혀 있다.
:::

## 예시와 반례

:::example[가산 서수의 극한 서수들]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 합시다. (4)의 (ii)에 의해 가산인 극한 서수 전체의 집합 $L$은 닫힌 비유계 집합입니다. [[ordinal-multiplication|서수의 곱]]의 (8)에 의해 $\beta$에 $\omega\beta$를 대응시키는 함수는 정규함수이므로 그 값 전체의 집합도 (5)에 의해 닫힌 비유계 집합입니다.
:::

:::counterexample[비유계이지만 닫혀 있지 않은 집합]
$W = H(\mathbb{N})$이 정칙이라 합시다. 다음 서수 전체의 집합은 비유계이지만 닫혀 있지 않습니다. $1, 2, 3, \dots$은 모두 다음 서수이지만 상한 $\omega$는 다음 서수가 아닙니다. 극한 서수 전체에서 $\omega \cdot \omega$ 하나만 뺀 집합도 닫혀 있지 않습니다. $\omega, \omega \cdot 2, \omega \cdot 3, \dots$의 상한이 빠졌기 때문입니다.
:::

:::counterexample[닫혀 있지만 비유계가 아닌 집합]
$w \in W$이면 $W_{\preceq w}$는 닫혀 있습니다. 이 집합의 공집합이 아닌 부분집합은 $w$를 상계로 가지므로 상한이 $w$ 이하입니다. 그러나 위로 유계입니다.
:::

## 확인 질문

:::check[극한 서수 전체에서 $\omega \cdot 2$ 하나를 뺀 집합은 $H(\mathbb{N})$에서 닫혀 있는가?]
닫혀 있습니다. $\omega \cdot 2$보다 작은 극한 서수는 $\omega$뿐이므로 $\omega \cdot 2$는 이 집합의 극한점이 아닙니다. 이 집합의 극한점은 모두 극한 서수이고 $\omega \cdot 2$가 아니므로 이 집합에 속하고, (3)에 의해 닫혀 있습니다.
:::

:::check[(2)를 $W = \mathbb{N}$, $n(x) = x + 1$에 쓸 수 있는가?]
쓸 수 없습니다. $\mathbb{N}$은 정칙이지만 비가산이 아니고 극한 원소가 없습니다. 증명에서는 열 $x_1 < x_2 < \cdots$의 상한이 $\mathbb{N}$에 없다는 데서 막힙니다.
:::
