---
title: 정칙과 특이
title_en: "Regular and Singular Cardinals"
aliases: [정칙 기수, 특이 기수, 정칙 정렬집합, regular cardinal, singular cardinal]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "공종도가 자기 순서형과 같은 무한 정렬집합을 정칙이라 하고 무한 기수를 정칙 기수와 특이 기수로 나눈다. 정칙인 것을 공종 부분집합의 모양과 크기로 판정하고, 정칙인 줄보다 작은 집합을 그보다 적게 모으면 여전히 작다는 것과 공종도가 언제나 정칙 기수라는 것을 증명한다."
requires: [cofinality, order-type-in-a-hartogs-set, initial-ordinals, finite-ordinals-and-omega, well-ordered-set, finite-set, comparing-cardinalities, equal-cardinality, nested-hartogs-sets, cofinality-by-cofinal-functions, comparison-of-well-ordered-sets, cantor-bernstein-theorem, unions-of-subsets-of-a-well-ordered-set, sums-and-finite-sequences-of-infinite-cardinals, natural-numbers-are-infinite, well-orders-of-products-and-sums]
sources:
  - ref: mathlib4-set-theory
    loc: "IsRegular, isRegular_cof, isRegular_aleph0, card_iUnion_lt_iff_forall_of_isRegular, IsSingular, isRegular_or_isSingular, SetTheory/Cardinal/Regular.lean:40, 71, 79, 160, 234, 282"
    checked: original
    note: "출처도 무한하고 자기 공종도와 같은 기수를 정칙, 정칙이 아닌 무한 기수를 특이라 한다. isRegular_cof 가 (5), isRegular_aleph0 이 (4), 합집합의 정리가 (3)의 (iv)에 대응한다. 여기서는 정렬집합에도 정칙이라는 말을 쓰고, 합집합의 정리를 한 정렬집합의 부분집합들에 대하여 단사를 고르지 않고 증명했다."
  - ref: afp-cofinality-delta-system
    loc: "ordertype_in_cf_imp_not_cofinal, cf_idemp, regular_is_Card, InfCard_cf, cf_nat, Cofinality.thy:351, 977, 1008, 1044, 1137"
    checked: original
    note: "공종도와 같은 서수가 기수라는 정리가 (1)의 (d)에, 공종도의 공종도가 자기 자신이라는 정리가 (5)에, ω 의 공종도가 (4)에 대응한다. ordertype_in_cf_imp_not_cofinal 은 순서형이 공종도보다 작은 부분집합이 공종이 아니라는 정리이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
공종 부분집합과 공종도 $\operatorname{cf}_X(W)$, $\operatorname{cf}(\alpha)$는 [[cofinality|공종도]]의 것이고, $\operatorname{ot}_X$와 $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], $X$의 기수와 무한 기수는 [[initial-ordinals|초기 서수와 기수]], $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 무한집합은 [[finite-set|유한집합과 원소의 개수]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다.

**정칙 정렬집합.** $W$가 정렬집합이고 $X$가 $|W| \le |X|$인 집합이라 하자. $W$가 **정칙**(regular)인 것은 정확히 $W$가 무한집합이고 $\operatorname{cf}_X(W) = \operatorname{ot}_X(W)$일 때이다. [[cofinality|공종도]]의 (5)에 의해 이 조건은 $X$를 어떻게 잡아도 같다.

**정칙 기수와 특이 기수.** $\kappa$가 $X$의 무한 기수라 하자. $\kappa$가 **정칙 기수**(regular cardinal)인 것은 정확히 $\operatorname{cf}(\kappa) = \kappa$일 때이고, **특이 기수**(singular cardinal)인 것은 정확히 $\operatorname{cf}(\kappa) \ne \kappa$일 때이다. 유한한 기수는 정칙이라고도 특이하다고도 하지 않는다.

다음이 성립한다. $W$는 정렬집합이고 $|W| \le |X|$이다.

1. (정칙인 것의 다른 말) $W$가 무한집합이면 다음 넷은 서로 같다.
   - (a) $W$는 정칙이다.
   - (b) $W$의 모든 공종 부분집합은 $W$와 순서동형이다.
   - (c) 모든 $w \in W$에서 $|W_{\prec w}| < |W|$이고, $W$의 모든 공종 부분집합 $D$에서 $|D| = |W|$이다.
   - (d) $\operatorname{ot}_X(W)$는 $X$의 정칙 기수이다.
2. (바꾸어 넣기) $W'$이 $W$와 순서동형인 정렬집합이면, $W$가 정칙인 것은 정확히 $W'$이 정칙일 때이다. $\kappa$가 $X$의 무한 기수이면, $\kappa$가 정칙 기수인 것은 정확히 $H(X)_{\prec \kappa}$가 정칙일 때이다. 또 $|X| \le |Y|$이고 $j_{X,Y}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수이면, $\kappa$가 $X$의 정칙 기수인 것은 정확히 $j_{X,Y}(\kappa)$가 $Y$의 정칙 기수일 때이다.
3. (정칙 정렬집합의 성질) $W$가 정칙이라 하자.
   - (i) $W$에는 최대 원소가 없다.
   - (ii) $D \subseteq W$이면 "$D$가 $W$에서 공종이 아니다", "$D$가 $W$에서 위로 유계이다", "$|D| < |W|$이다"는 서로 같다.
   - (iii) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$이면, 모든 함수 $f : I \to W$에 대하여 $f(I)$의 엄격한 상계와 상한이 $W$에 있다.
   - (iv) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$라 하자. $Z$가 정렬집합이고 $A : I \to \mathscr{P}(Z)$가 함수이며 모든 $i \in I$에서 값 $A_i$가 $|A_i| < |W|$이면 $|\bigcup_{i \in I} A_i| < |W|$이다.
4. ($\mathbb{N}$과 $\omega$) $(\mathbb{N}, \le)$은 정칙이다. $|\mathbb{N}| \le |X|$이면 $\omega$는 $X$의 정칙 기수이다.
5. (공종도는 정칙 기수) $W$가 공집합이 아니고 최대 원소를 갖지 않으면 $\operatorname{cf}_X(W)$는 $X$의 정칙 기수이다.
6. (특이 기수의 다른 말) $\kappa$가 $X$의 무한 기수이고 $K = H(X)_{\prec \kappa}$라 하면 다음 셋은 서로 같다.
   - (a) $\kappa$는 특이 기수이다.
   - (b) $\operatorname{cf}(\kappa) \prec \kappa$이다.
   - (c) 정렬할 수 있는 집합 $I$와 함수 $A : I \to \mathscr{P}(K)$가 있어 $|I| < |K|$이고, 모든 $i \in I$에서 $|A_i| < |K|$이며, $K = \bigcup_{i \in I} A_i$이다.
:::

:::english
Cofinal subsets, $\operatorname{cf}_X(W)$, $\operatorname{cf}(\alpha)$, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$, cardinals and infinite cardinals of $X$, $\omega$, well-orderability, infinite sets and the notations for sizes are as in the earlier entries.

**Regular well-ordered sets.** Let $W$ be a well-ordered set and $X$ a set with $|W| \le |X|$. Then $W$ is **regular** if and only if $W$ is infinite and $\operatorname{cf}_X(W) = \operatorname{ot}_X(W)$. By (5) of the entry on cofinality this condition does not depend on $X$.

**Regular and singular cardinals.** Let $\kappa$ be an infinite cardinal of $X$. Then $\kappa$ is a **regular cardinal** if and only if $\operatorname{cf}(\kappa) = \kappa$, and a **singular cardinal** if and only if $\operatorname{cf}(\kappa) \ne \kappa$. A finite cardinal is called neither regular nor singular.

The following hold. Here $W$ is a well-ordered set with $|W| \le |X|$.

1. (Equivalent forms of regularity) If $W$ is infinite, the following four are equivalent.
   - (a) $W$ is regular.
   - (b) Every cofinal subset of $W$ is order-isomorphic to $W$.
   - (c) $|W_{\prec w}| < |W|$ for every $w \in W$, and $|D| = |W|$ for every cofinal subset $D$ of $W$.
   - (d) $\operatorname{ot}_X(W)$ is a regular cardinal of $X$.
2. (Replacement) If $W'$ is a well-ordered set order-isomorphic to $W$, then $W$ is regular if and only if $W'$ is. If $\kappa$ is an infinite cardinal of $X$, then $\kappa$ is a regular cardinal if and only if $H(X)_{\prec \kappa}$ is regular. If $|X| \le |Y|$ and $j_{X,Y}$ is the map of the entry on enlarging the set, then $\kappa$ is a regular cardinal of $X$ if and only if $j_{X,Y}(\kappa)$ is a regular cardinal of $Y$.
3. (Properties of regular well-ordered sets) Let $W$ be regular.
   - (i) $W$ has no greatest element.
   - (ii) For $D \subseteq W$, the statements "$D$ is not cofinal in $W$", "$D$ is bounded above in $W$" and "$|D| < |W|$" are equivalent.
   - (iii) If $I$ is a well-orderable set with $|I| < |W|$, then for every function $f : I \to W$ the image $f(I)$ has a strict upper bound and a supremum in $W$.
   - (iv) Let $I$ be a well-orderable set with $|I| < |W|$. If $Z$ is a well-ordered set and $A : I \to \mathscr{P}(Z)$ is a function whose values $A_i$ satisfy $|A_i| < |W|$ for every $i \in I$, then $|\bigcup_{i \in I} A_i| < |W|$.
4. ($\mathbb{N}$ and $\omega$) $(\mathbb{N}, \le)$ is regular. If $|\mathbb{N}| \le |X|$, then $\omega$ is a regular cardinal of $X$.
5. (Cofinalities are regular cardinals) If $W$ is nonempty and has no greatest element, then $\operatorname{cf}_X(W)$ is a regular cardinal of $X$.
6. (Equivalent forms of singularity) If $\kappa$ is an infinite cardinal of $X$ and $K = H(X)_{\prec \kappa}$, the following three are equivalent.
   - (a) $\kappa$ is a singular cardinal.
   - (b) $\operatorname{cf}(\kappa) \prec \kappa$.
   - (c) There are a well-orderable set $I$ and a function $A : I \to \mathscr{P}(K)$ such that $|I| < |K|$, $|A_i| < |K|$ for every $i \in I$, and $K = \bigcup_{i \in I} A_i$.
:::

## 직관

유한집합을 유한 개 모으면 유한집합입니다. 자연수 전체를 만들려면 무한히 많이 모으거나 무한한 것을 섞어야 합니다. 작은 것을 적게 모아서는 이를 수 없다는 이 성질을 더 큰 무한으로 옮긴 것이 정칙입니다.

특이 기수는 그렇지 않은 기수입니다. 자기보다 작은 집합을 자기보다 적은 개수만 모아서 만들 수 있습니다. (6)이 그 말입니다. 줄로 보면, 줄의 길이보다 훨씬 적은 걸음으로 끝에 다가갈 수 있다는 것입니다.

정칙이라는 말은 줄에 대해서도 쓰고 기수에 대해서도 씁니다. (1)의 (d)와 (2)는 두 말이 서로 옮겨진다는 것입니다. 정칙인 줄의 순서형은 저절로 기수가 됩니다. 정리를 쓸 때는 주로 줄에 대한 (3)을 쓰고, 이름을 붙일 때는 기수를 씁니다.

(3)의 (iv)에서도 집합마다 단사를 고르지 않습니다. $A_i$는 정렬집합의 부분집합이라 $W$의 어느 앞마디와 모양이 같은지가 정해지고, 그 앞마디들이 $W$의 한 자리 아래에 모두 들어갑니다. $I$가 $W$보다 작아서 자리들이 끝까지 가지 못하기 때문입니다.

## 증명

:::idea
정칙이라는 등식을 공종 부분집합의 모양과 크기로 옮깁니다. 공종도가 기수이므로 크기만으로 비교할 수 있습니다. 합집합의 크기는 $A_i$의 모양을 나타내는 $W$의 자리들을 한 자리 아래로 모은 다음, 정렬집합의 부분집합들의 합집합에 관한 정리로 누릅니다.
:::

:::proof
"공종 (n)"은 [[cofinality|공종도]], "함수 (n)"은 [[cofinality-by-cofinal-functions|공종 함수와 공종도]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호이다.

**1의 증명.** $W$가 무한집합이라 하고 $\kappa = \operatorname{ot}_X(W)$, $\gamma = \operatorname{cf}_X(W)$라 하자. $|H(X)_{\prec \kappa}| = |W|$이다(순서형 (4)).

(a)이면 (d): $\kappa = \gamma$는 함수 (4)에 의해 $X$의 기수이고, $H(X)_{\prec \kappa}$가 무한집합이므로 무한 기수이다. 공종 (4)에 의해 $\operatorname{cf}(\kappa) = \gamma = \kappa$이다. (d)이면 (a): 공종 (4)에 의해 $\gamma = \operatorname{cf}(\kappa) = \kappa$이다.

(a)이면 (b): $D$가 공종이면 공종 (3)과 순서형 (5)에 의해 $\kappa = \gamma \preceq \operatorname{ot}_X(D) \preceq \kappa$이다. 따라서 $\operatorname{ot}_X(D) = \operatorname{ot}_X(W)$이고 순서형 (1)에 의해 $D$와 $W$는 순서동형이다.

(b)이면 (a): 공종 (3)의, 순서형이 $\gamma$인 공종 부분집합이 $W$와 순서동형이므로 $\gamma = \kappa$이다.

(a)이면 (c): 이미 본 것처럼 (d)와 (b)가 성립하므로 $\kappa$는 기수이고 공종 부분집합 $D$에서 $|D| = |W|$이다. $w \in W$이고 $\beta = \operatorname{ot}_X(W_{\prec w})$이면 $W_{\prec w}$는 $W$보다 짧으므로 $\beta \prec \kappa$이고, 기수의 정의에 의해 $|W_{\prec w}| = |H(X)_{\prec \beta}| < |H(X)_{\prec \kappa}| = |W|$이다.

(c)이면 (a): $\beta \prec \kappa$이면 순서형 (4)에 의해 $\beta = \operatorname{ot}_X(W_{\prec w})$인 $w \in W$가 있고 $|H(X)_{\prec \beta}| = |W_{\prec w}| < |W| = |H(X)_{\prec \kappa}|$이다. 따라서 $\kappa$는 기수이다. 순서형이 $\gamma$인 공종 부분집합 $D$에서 $|H(X)_{\prec \gamma}| = |D| = |W| = |H(X)_{\prec \kappa}|$이다. $\kappa$가 기수이므로 기수 (4)에 의해 $\kappa \preceq \gamma$이고, 공종 (3)에 의해 $\gamma \preceq \kappa$이다. 따라서 $\gamma = \kappa$이다.

**2의 증명.** $W$와 $W'$이 순서동형이면 $|W| = |W'|$이므로 한쪽이 무한집합이면 다른 쪽도 그렇고, 순서형과 공종도가 서로 같다(순서형 (1), 공종 (4)). $\kappa$가 무한 기수이면 $H(X)_{\prec \kappa}$는 무한집합이고 그 순서형은 $\kappa$, 공종도는 $\operatorname{cf}(\kappa)$이다. $j = j_{X,Y}$라 하자. 기수 (7)의 (i)에 의해 $\kappa$가 $X$의 무한 기수인 것은 정확히 $j(\kappa)$가 $Y$의 무한 기수일 때이고, 공종 (5)에 의해 $\operatorname{cf}(j(\kappa)) = j(\operatorname{cf}(\kappa))$이며 $j$는 단사이다.

**3의 증명.** (i) $W$에 최대 원소가 있다면 공종 (1)에 의해 원소 하나로 된 공종 부분집합이 있고, (1)의 (b)에 의해 $W$의 원소가 하나가 되어 무한집합이라는 데 어긋난다.

(ii) (i)과 공종 (1)에 의해 처음 둘은 서로 같다. $D$가 공종이면 (1)의 (c)에 의해 $|D| = |W|$이므로 $|D| < |W|$가 아니다. $D$가 공종이 아니면 공종 (1)에 의해 $D \subseteq W_{\prec w}$인 $w \in W$가 있고 $|D| \le |W_{\prec w}| < |W|$이다. 여기서 $|D| = |W|$라면 $|W| \le |W_{\prec w}|$가 되어 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|W_{\prec w}| = |W|$이므로 모순이다. 따라서 $|D| < |W|$이다.

(iii) $|H(X)_{\prec \operatorname{cf}_X(W)}| = |H(X)_{\prec \operatorname{ot}_X(W)}| = |W|$이므로 함수 (6)을 쓸 수 있다.

(iv) $i \in I$라 하고 $A_i$에 $Z$의 순서를 제한한 순서를 주자. $W$가 $A_i$와 순서동형이거나 $A_i$보다 짧으면 $|W| \le |A_i|$이고, $|A_i| \le |W|$이므로 칸토어–베른슈타인 정리에 의해 $|A_i| = |W|$가 되어 가정에 어긋난다. 따라서 비교 (4)의 (iv)에 의해 $A_i$는 $W$보다 짧고, $A_i$가 $W_{\prec f(i)}$와 순서동형인 $f(i) \in W$가 비교 (1)에 의해 정확히 하나 있다. 이렇게 정한 함수 $f : I \to W$에 (iii)을 쓰면 모든 $i \in I$에서 $f(i) \prec b$인 $b \in W$가 있다.

$V = W_{\prec b}$라 하자. 비교 (4)의 (v)에 의해 $W_{\prec f(i)}$는 $V$보다 짧으므로 $A_i$도 $V$보다 짧고, 비교 (4)의 (iv)에 의해 $V$는 $A_i$보다 짧지 않다. [[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]의 (2)에 의해 $|\bigcup_{i \in I} A_i| \le |I \times V|$이다. $|I| < |W|$이고 (1)의 (c)에 의해 $|V| < |W|$이므로 [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (4)에 의해 $|I \times V| < |W|$이다. 합집합의 크기가 $|W|$와 같다면 $|W| \le |I \times V|$가 되어 다시 칸토어–베른슈타인 정리에 어긋나므로 $|\bigcup_{i \in I} A_i| < |W|$이다.

**4의 증명.** $\mathbb{N}$은 무한집합이고([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]) 공집합이 아니며 최대 원소를 갖지 않는 가산집합이므로 함수 (7)에 의해 $\operatorname{cf}_X(\mathbb{N}) = \omega = \operatorname{ot}_X(\mathbb{N}, \le)$이다. $X = \mathbb{N}$으로 두면 첫 문장이고, 둘째 문장은 (1)의 (d)이다.

**5의 증명.** $\gamma = \operatorname{cf}_X(W)$는 함수 (4)에 의해 무한 기수이고 함수 (3)에 의해 $\operatorname{cf}(\gamma) = \gamma$이다.

**6의 증명.** 공종 (3)에 의해 $\operatorname{cf}(\kappa) \preceq \kappa$이므로 (a)와 (b)는 서로 같다.

(b)이면 (c): $D$를 순서형이 $\operatorname{cf}(\kappa)$인 $K$의 공종 부분집합이라 하고, $I = D$, $d \in D$에서 $A_d = K_{\prec d} = H(X)_{\prec d}$라 하자. $\kappa$가 기수이므로 $|D| = |H(X)_{\prec \operatorname{cf}(\kappa)}| < |K|$이고 $|A_d| < |K|$이다. 무한 기수는 극한 서수이므로(기수 (6)) $K$에는 최대 원소가 없다. $x \in K$이면 $x \prec y$인 $y \in K$와 $y \preceq d$인 $d \in D$가 있으므로 $x \in A_d$이다. 곧 $K = \bigcup_{d \in D} A_d$이다.

(c)이면 (a): $\kappa$가 정칙 기수라면 (2)에 의해 $K$는 정칙이다. $W = Z = K$로 둔 (3)의 (iv)에 의해 $|K| < |K|$가 되어 모순이다.
:::

## 예시와 반례

:::example[유한집합과 $\mathbb{N}$]
(4)와 (3)의 (iv)를 $W = \mathbb{N}$으로 읽으면, 정렬집합 $Z$의 유한 부분집합을 유한 개 합치면 유한집합이라는 익숙한 사실입니다. $|A| < |\mathbb{N}|$인 것은 정확히 $A$가 유한집합일 때이기 때문입니다. (3)의 (ii)는 $\mathbb{N}$의 부분집합이 위로 유계인 것과 유한집합인 것이 같다는 말입니다.
:::

:::counterexample[공종 부분집합의 크기만 보면]
(1)의 (c)에서 앞의 조건을 빼면 (a)와 같지 않습니다. $\mathbb{N}$에 짝수를 모두 세운 뒤 홀수를 세우는 순서, 곧 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 순서를 줍시다. 이 줄에는 최대 원소가 없으므로 공종 부분집합은 모두 무한집합이고, $\mathbb{N}$의 무한 부분집합은 $\mathbb{N}$과 크기가 같습니다. 그러나 홀수 전체는 순서형이 $\omega$인 공종 부분집합이어서 이 줄과 순서동형이 아닙니다. 그래서 이 줄은 정칙이 아닙니다. $1$ 앞에 짝수가 모두 있어 앞의 조건이 깨집니다.
:::

:::counterexample[$I$의 크기에 가정이 없으면]
(3)의 (iv)에서 $|I| < |W|$를 빼면 성립하지 않습니다. $W = Z = I = \mathbb{N}$이고 $A_n = \{n\}$이면 $A_n$은 모두 유한집합이지만 합집합은 $\mathbb{N}$입니다.
:::

## 확인 질문

:::check[$\omega + 1$ 모양의 정렬집합은 왜 정칙이 아닌가?]
최대 원소가 있기 때문입니다. 공종도는 $1$이고 순서형은 $\omega + 1$이므로 다릅니다. (3)의 (i)로도 알 수 있습니다.
:::

:::check[원소가 $1$개인 정렬집합은 공종도와 순서형이 둘 다 $1$이다. 정칙인가?]
아닙니다. 정의에서 $W$가 무한집합일 것을 요구합니다. 이 요구가 없으면 (3)의 (i)이 깨집니다. 원소가 $2$개 이상인 유한 정렬집합은 공종도가 $1$이고 순서형은 $1$이 아니므로 등식부터 성립하지 않습니다.
:::
