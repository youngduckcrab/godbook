---
title: 공종도
title_en: "Cofinality"
aliases: [공종 부분집합, 공종, cofinal subset, cofinal, cf]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬집합의 공종 부분집합 가운데 가장 짧은 것의 순서형을 공종도로 정한다. 공종도가 순서형으로 정해지고 집합 X 를 키워도 바뀌지 않는다는 것, 빈 집합에서 0, 최대 원소가 있으면 1, 그 밖에는 ω 이상인 극한 서수라는 것을 증명한다."
requires: [well-ordered-set, bounds-in-a-partially-ordered-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, comparing-cardinalities, nested-hartogs-sets, order-preserving-map, well-orders-of-products-and-sums]
sources:
  - ref: stacks-project-sets
    loc: "Cofinality 절(태그 000E), sets.tex:178–190"
    checked: original
    note: "출처의 공종 부분집합의 정의와 같고, 공종도도 출처처럼 공종 부분집합의 순서형 가운데 가장 작은 서수로 정했다. 출처는 서수의 공종도만 정한다. 여기서는 정렬집합 W 의 공종도를 집합 X 의 서수로 정하고 X 를 바꾸어도 같다는 것을 (5)로 증명했다."
  - ref: afp-cofinality-delta-system
    loc: "cf 의 정의와 cf_succ, cf_zero_iff, cf_eq_one_iff, ordertype_in_cf_imp_not_cofinal, Limit_cf, cf_nat, Cofinality.thy:181, 249, 297, 317, 351, 1024, 1137"
    checked: original
    note: "출처도 공종 부분집합의 순서형의 최소로 공종도를 정한다. 공종도가 0, 1 인 경우와 극한 서수의 공종도가 극한 서수라는 정리가 (6)에, 순서형이 공종도보다 작은 부분집합은 공종이 아니라는 정리(ordertype_in_cf_imp_not_cofinal)가 (3)에 대응한다. 예시 '$\\omega$와 $\\omega + 1$'은 출처의 cf_nat 과 cf_succ 와 같은 대상이다."
  - ref: mathlib4-set-theory
    loc: "cof, cof_eq_zero_iff, cof_eq_one_iff, aleph0_le_cof, OrderIso.cof_congr, SetTheory/Cardinal/Cofinality/Basic.lean:34, 58, 74, 151, 179; cof_add_one, cof_omega0, SetTheory/Cardinal/Cofinality/Ordinal.lean:103, 130"
    checked: original
    note: "출처는 공종도를 공종 부분집합의 크기의 최소, 곧 기수로 정한다. (4)와 (6)이 앞의 정리들에 대응한다. 예시 '$\\omega$와 $\\omega + 1$'은 cof_omega0, cof_add_one 과 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정렬집합과 제한한 순서는 [[well-ordered-set|정렬집합]]의 것이고, 엄격한 상계, 위로 유계, 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $X$의 서수, $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], 다음 서수와 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], 유한 서수 $1$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]]의 것이다. 정렬집합의 부분집합에는 늘 제한한 순서를 준다.

**공종 부분집합.** $(W, \preceq)$가 정렬집합이고 $D \subseteq W$라 하자. $D$가 $W$에서 **공종**(cofinal)인 것은 정확히 모든 $w \in W$에 대하여 $w \preceq d$인 $d \in D$가 있을 때이다. 이때 $D$를 $W$의 **공종 부분집합**이라 한다.

**공종도.** $W$가 정렬집합이고 $X$가 $|W| \le |X|$인 집합이라 하자($X = W$로 둘 수 있다). $W$는 $W$에서 공종이므로 $\{\operatorname{ot}_X(D) : D \text{는 } W \text{의 공종 부분집합}\}$은 $H(X)$의 공집합이 아닌 부분집합이다. 그 최소 원소를 $W$의 **공종도**(cofinality)라 하고 $\operatorname{cf}_X(W)$로 쓴다. $\alpha \in H(X)$의 공종도는 $\operatorname{cf}(\alpha) = \operatorname{cf}_X(H(X)_{\prec \alpha})$로 정한다. 둘 다 $X$의 서수이다.

다음이 성립한다. $W$는 정렬집합이고 $|W| \le |X|$이다.

1. (공종이 아닌 부분집합) $D \subseteq W$가 $W$에서 공종이 아닌 것은 정확히 $D$의 엄격한 상계가 $W$에 있을 때이다. $W$에 최대 원소가 없으면, $D$가 공종이 아닌 것은 정확히 $D$가 $W$에서 위로 유계일 때이다. $m$이 $W$의 최대 원소이면, $D$가 공종인 것은 정확히 $m \in D$일 때이다.
2. (겹친 부분집합) $E \subseteq D \subseteq W$이고 $D$가 $W$에서 공종이면, $E$가 $D$에서 공종인 것은 정확히 $E$가 $W$에서 공종일 때이다.
3. (가장 짧은 공종 부분집합) $\operatorname{ot}_X(D) = \operatorname{cf}_X(W)$인 공종 부분집합 $D$가 있고, 모든 공종 부분집합 $D$에서 $\operatorname{cf}_X(W) \preceq \operatorname{ot}_X(D)$이다. 특히 $\operatorname{cf}_X(W) \preceq \operatorname{ot}_X(W)$이고, $\alpha \in H(X)$이면 $\operatorname{cf}(\alpha) \preceq \alpha$이다.
4. (순서형이 정한다) $W'$이 $W$와 순서동형인 정렬집합이면 $\operatorname{cf}_X(W') = \operatorname{cf}_X(W)$이다. 따라서 $\alpha = \operatorname{ot}_X(W)$이면 $\operatorname{cf}_X(W) = \operatorname{cf}(\alpha)$이다.
5. (집합을 키우기) $|X| \le |Y|$이고 $j = j_{X,Y}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수이면 $j(\operatorname{cf}_X(W)) = \operatorname{cf}_Y(W)$이고, $\alpha \in H(X)$이면 $j(\operatorname{cf}(\alpha)) = \operatorname{cf}(j(\alpha))$이다. 따라서 $\alpha$와 $j(\alpha)$를 같은 글자로 쓰는 그 항목의 (7)의 약속 아래에서 공종도는 $X$를 어떻게 잡아도 같다. $X$를 밝힐 필요가 없으면 $\operatorname{cf}(W)$로 쓴다.
6. (세 갈래의 값)
   - (i) $\operatorname{cf}_X(W) = 0$인 것은 정확히 $W = \emptyset$일 때이다.
   - (ii) $\operatorname{cf}_X(W) = 1$인 것은 정확히 $W$에 최대 원소가 있을 때이다.
   - (iii) $W$가 공집합이 아니고 최대 원소를 갖지 않으면, $|\mathbb{N}| \le |X|$이고 $\operatorname{cf}_X(W)$는 $\omega$ 이상인 극한 서수이다.

   따라서 $\alpha \in H(X)$이면 $\alpha = 0$일 때 $\operatorname{cf}(\alpha) = 0$, $\alpha$가 다음 서수일 때 $\operatorname{cf}(\alpha) = 1$이고, $\alpha$가 극한 서수일 때 $\operatorname{cf}(\alpha)$는 $\omega$ 이상인 극한 서수이다.
:::

:::english
Well-ordered sets, bounds, ordinals of $X$, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$, successor and limit ordinals, the finite ordinal $1$, $\omega$ and $|A| \le |B|$ are as in the earlier entries. Subsets of a well-ordered set always carry the restricted order.

**Cofinal subsets.** Let $(W, \preceq)$ be a well-ordered set and $D \subseteq W$. Then $D$ is **cofinal** in $W$ if and only if for every $w \in W$ there is $d \in D$ with $w \preceq d$. In this case $D$ is called a **cofinal subset** of $W$.

**Cofinality.** Let $W$ be a well-ordered set and $X$ a set with $|W| \le |X|$ (one may take $X = W$). Since $W$ is cofinal in $W$, the set $\{\operatorname{ot}_X(D) : D \text{ is a cofinal subset of } W\}$ is a nonempty subset of $H(X)$. Its least element is called the **cofinality** of $W$ and is written $\operatorname{cf}_X(W)$. The cofinality of $\alpha \in H(X)$ is defined by $\operatorname{cf}(\alpha) = \operatorname{cf}_X(H(X)_{\prec \alpha})$. Both are ordinals of $X$.

The following hold. Here $W$ is a well-ordered set with $|W| \le |X|$.

1. (Subsets that are not cofinal) A subset $D \subseteq W$ is not cofinal in $W$ if and only if $D$ has a strict upper bound in $W$. If $W$ has no greatest element, $D$ is not cofinal if and only if $D$ is bounded above in $W$. If $m$ is the greatest element of $W$, $D$ is cofinal if and only if $m \in D$.
2. (Nested subsets) If $E \subseteq D \subseteq W$ and $D$ is cofinal in $W$, then $E$ is cofinal in $D$ if and only if $E$ is cofinal in $W$.
3. (A shortest cofinal subset) There is a cofinal subset $D$ with $\operatorname{ot}_X(D) = \operatorname{cf}_X(W)$, and $\operatorname{cf}_X(W) \preceq \operatorname{ot}_X(D)$ for every cofinal subset $D$. In particular $\operatorname{cf}_X(W) \preceq \operatorname{ot}_X(W)$, and $\operatorname{cf}(\alpha) \preceq \alpha$ for $\alpha \in H(X)$.
4. (Determined by the order type) If $W'$ is a well-ordered set order-isomorphic to $W$, then $\operatorname{cf}_X(W') = \operatorname{cf}_X(W)$. Hence if $\alpha = \operatorname{ot}_X(W)$, then $\operatorname{cf}_X(W) = \operatorname{cf}(\alpha)$.
5. (Enlarging the set) If $|X| \le |Y|$ and $j = j_{X,Y}$ is the map of the entry on enlarging the set, then $j(\operatorname{cf}_X(W)) = \operatorname{cf}_Y(W)$, and $j(\operatorname{cf}(\alpha)) = \operatorname{cf}(j(\alpha))$ for $\alpha \in H(X)$. Hence, under the convention (7) of that entry of writing $\alpha$ and $j(\alpha)$ with the same letter, the cofinality does not depend on $X$. When $X$ need not be specified we write $\operatorname{cf}(W)$.
6. (Values in the three cases)
   - (i) $\operatorname{cf}_X(W) = 0$ if and only if $W = \emptyset$.
   - (ii) $\operatorname{cf}_X(W) = 1$ if and only if $W$ has a greatest element.
   - (iii) If $W$ is nonempty and has no greatest element, then $|\mathbb{N}| \le |X|$ and $\operatorname{cf}_X(W)$ is a limit ordinal that is at least $\omega$.

   Hence for $\alpha \in H(X)$: $\operatorname{cf}(\alpha) = 0$ if $\alpha = 0$, $\operatorname{cf}(\alpha) = 1$ if $\alpha$ is a successor ordinal, and $\operatorname{cf}(\alpha)$ is a limit ordinal that is at least $\omega$ if $\alpha$ is a limit ordinal.
:::

## 직관

끝이 없는 사다리를 오른다고 합시다. 모든 칸을 밟을 필요는 없습니다. 어느 높이를 정해도 언젠가 그 높이 이상에 이르기만 하면 됩니다. 그렇게 밟은 칸들이 공종 부분집합이고, 가장 짧은 계획으로 밟은 칸들의 줄 모양이 공종도입니다.

사다리에 맨 위 칸이 있으면 그 칸 하나만 밟으면 됩니다. 그래서 최대 원소가 있는 정렬집합의 공종도는 $1$입니다. 맨 위 칸이 없으면 유한 번으로는 모자라므로 공종도는 $\omega$부터 시작합니다. 자연수를 세 칸씩 건너뛰어도, 제곱수만 밟아도 줄의 모양은 $\omega$입니다.

공종도가 재는 것은 줄의 길이가 아니라 끝에 다가가는 데 드는 걸음입니다. 아주 긴 줄의 뒤에 $\omega$ 모양의 줄을 이어 놓으면 전체는 길어도 뒤쪽의 $\omega$만 밟아 끝에 다가갈 수 있습니다.

이 강의의 서수에는 집합 $X$가 붙어 있으므로 공종도도 $X$의 서수로 정했습니다. (5)는 $X$를 키워도 값이 달라지지 않는다는 것이고, 그래서 대개 $X$를 적지 않습니다.

## 증명

:::idea
공종이 아니라는 말을 뒤집으면 엄격한 상계가 됩니다. 순서동형사상은 공종 부분집합을 공종 부분집합으로 옮기므로 공종도는 순서형으로 정해지고, 최대 원소가 없는 정렬집합의 공종 부분집합에도 최대 원소가 없으므로 공종도가 극한 서수가 됩니다.
:::

:::proof
"순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "키움 (n)"은 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 번호이다.

**1의 증명.** $D$가 공종이 아닌 것은 $w \preceq d$인 $d \in D$가 하나도 없는 $w \in W$가 있다는 것이다. $\preceq$는 전순서이므로 이것은 모든 $d \in D$에서 $d \prec w$라는 것, 곧 $w$가 $D$의 엄격한 상계라는 것이다. 엄격한 상계는 상계이므로 이때 $D$는 위로 유계이다. $W$에 최대 원소가 없고 $u$가 $D$의 상계이면, $u$가 최대 원소가 아니므로 $u \prec w$인 $w \in W$가 있고 $w$는 $D$의 엄격한 상계이다. $m$이 $W$의 최대 원소라 하자. $m \in D$이면 모든 $w \in W$에서 $w \preceq m$이므로 $D$는 공종이다. $D$가 공종이면 $m \preceq d$인 $d \in D$가 있고, $d \preceq m$이므로 $d = m$이다.

**2의 증명.** $E$가 $W$에서 공종이면 $D \subseteq W$이므로 $D$에서도 공종이다. $E$가 $D$에서 공종이라 하자. $w \in W$이면 $w \preceq d$인 $d \in D$가 있고, $d \preceq e$인 $e \in E$가 있으므로 $w \preceq e$이다.

**3의 증명.** 첫 문장은 최소 원소의 정의이다. $W$가 $W$에서 공종이므로 $\operatorname{cf}_X(W) \preceq \operatorname{ot}_X(W)$이다. $W = H(X)_{\prec \alpha}$로 두면 순서형 (3)에 의해 $\operatorname{cf}(\alpha) \preceq \alpha$이다.

**4의 증명.** $\varphi : W \to W'$을 순서동형사상이라 하자. $|W'| = |W|$이므로 $\operatorname{cf}_X(W')$이 정해진다. $w \preceq d$인 것은 정확히 $\varphi(w) \preceq \varphi(d)$일 때이고 $\varphi$가 전단사이므로, $D \subseteq W$가 $W$에서 공종인 것은 정확히 $\varphi(D)$가 $W'$에서 공종일 때이다. $W'$의 부분집합은 모두 $\varphi(D)$ 꼴이고, $D$와 $\varphi(D)$는 순서동형이므로([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (i)) 순서형 (1)에 의해 순서형이 같다. 따라서 공종도를 정하는 두 집합이 같다. $\alpha = \operatorname{ot}_X(W)$이면 순서형 (4)에 의해 $W$와 $H(X)_{\prec \alpha}$는 순서동형이다.

**5의 증명.** 키움 (1)에 의해 $W$의 모든 부분집합 $D$에서 $j(\operatorname{ot}_X(D)) = \operatorname{ot}_Y(D)$이다. $j$가 엄격하게 순서를 지키므로(키움 (2)) $\{\operatorname{ot}_X(D)\}$의 최소 원소의 $j$에 의한 값은 $\{\operatorname{ot}_Y(D)\}$의 최소 원소이다. $\alpha \in H(X)$이면 키움 (2)에 의해 $H(X)_{\prec \alpha}$와 $H(Y)_{\prec j(\alpha)}$는 순서동형이다. 따라서 (4)에 의해
$$
\begin{aligned}
\operatorname{cf}(j(\alpha)) &= \operatorname{cf}_Y(H(Y)_{\prec j(\alpha)}) \\
&= \operatorname{cf}_Y(H(X)_{\prec \alpha}) \\
&= j(\operatorname{cf}(\alpha))
\end{aligned}
$$
이다.

**6의 증명.** (i) $W = \emptyset$이면 부분집합은 $\emptyset$뿐이고 순서형은 $0$이다. $W \ne \emptyset$이면 $\emptyset$은 $W$에서 공종이 아니므로 공종 부분집합은 모두 공집합이 아니고, 순서형 (6)에 의해 그 순서형은 $0$이 아니다.

(ii) $m$이 $W$의 최대 원소이면 (1)에 의해 $\{m\}$은 공종이고, 원소를 $1$개 가지므로 유한 (1)에 의해 그 순서형은 $1$이다. 따라서 $\operatorname{cf}_X(W) \preceq 1$이다. (i)에 의해 $\operatorname{cf}_X(W) \ne 0$이고, $1$보다 작은 서수는 $0$뿐이므로(유한 (1)) $\operatorname{cf}_X(W) = 1$이다. 거꾸로 $\operatorname{cf}_X(W) = 1$이면 순서형이 $1$인 공종 부분집합은 유한 (1)에 의해 원소가 하나이다. 그것을 $\{d\}$라 하면 모든 $w \in W$에서 $w \preceq d$이므로 $d$는 $W$의 최대 원소이다.

(iii) $D$를 $\operatorname{ot}_X(D) = \operatorname{cf}_X(W)$인 공종 부분집합이라 하자. $D \ne \emptyset$이다. $D$에 최대 원소 $d$가 있다면, $w \in W$마다 $w \preceq d'$인 $d' \in D$가 있고 $d' \preceq d$이므로 $w \preceq d$이다. 그러면 $d$가 $W$의 최대 원소가 되어 가정에 어긋난다. 따라서 $D$에는 최대 원소가 없고, 상한 (5)의 (ii)에 의해 $\operatorname{cf}_X(W)$는 극한 서수이다.

공집합이 아닌 유한 전순서집합에는 최대 원소가 있으므로(거꾸로 된 순서에 [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 쓴다) $D$는 무한집합이다. 유한 (4)의 (i)에 의해 $|\mathbb{N}| \le |D| \le |X|$이고, $\omega$는 가장 작은 극한 서수이므로(유한 (3)의 (ii)) $\omega \preceq \operatorname{cf}_X(W)$이다.

서수에 관한 문장은 $W = H(X)_{\prec \alpha}$로 둔 것이다. 순서형 (3)에 의해 이 정렬집합의 순서형은 $\alpha$이므로, 상한 (5)에 의해 최대 원소가 있는 것은 정확히 $\alpha$가 다음 서수일 때이고, 공집합이 아니며 최대 원소가 없는 것은 정확히 $\alpha$가 극한 서수일 때이다.
:::

## 예시와 반례

:::example[$\omega$와 $\omega + 1$]
$X = \mathbb{N}$이라 합시다. $\omega$는 극한 서수이므로 (6)에 의해 $\omega \preceq \operatorname{cf}(\omega)$이고, (3)에 의해 $\operatorname{cf}(\omega) \preceq \omega$입니다. 따라서 $\operatorname{cf}(\omega) = \omega$입니다. $\omega + 1$은 다음 서수이므로 $\operatorname{cf}(\omega + 1) = 1$입니다. 서수가 커졌는데 공종도는 작아졌습니다.
:::

:::example[짝수 뒤에 홀수를 둔 줄]
$\mathbb{N}$에 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 순서 $\preceq_2$를 줍시다. 짝수를 크기순으로 모두 세운 다음 홀수를 크기순으로 세운 줄입니다. 홀수 전체의 집합은 공종입니다. $x$가 짝수이면 $x \preceq_2 1$이고, $x$가 홀수이면 $x \preceq_2 x$이기 때문입니다. 홀수 전체는 크기순으로 서 있으므로 순서형이 $\omega$입니다. 이 줄에는 최대 원소가 없으므로 (6)과 (3)에 의해 공종도는 $\omega$입니다. 줄 전체도 공종 부분집합이지만 그 순서형은 $\omega$가 아닙니다.
:::

:::counterexample[원소가 많아도 공종이 아닌 부분집합]
위의 줄 $(\mathbb{N}, \preceq_2)$에서 짝수 전체의 집합은 무한집합이지만 공종이 아닙니다. $1$이 이 집합의 엄격한 상계입니다. 거꾸로 $(\mathbb{N}, \preceq_2)$의 맨 뒤에 원소 하나를 더 붙인 줄에서는 그 원소 하나로 된 집합이 공종입니다. 공종인지는 원소의 개수가 아니라 얼마나 뒤까지 가는지로 정해집니다.
:::

## 확인 질문

:::check[공종도가 $2$인 정렬집합이 있는가?]
없습니다. (6)에 의해 공종도는 $0$이거나, $1$이거나, $\omega$ 이상입니다. 원소가 $2$개인 정렬집합은 최대 원소를 가지므로 공종도가 $1$입니다.
:::

:::check[$(\mathbb{N}, \le)$의 공종 부분집합은 정확히 어떤 집합인가?]
무한 부분집합입니다. $\mathbb{N}$에는 최대 원소가 없으므로 (1)에 의해 $D \subseteq \mathbb{N}$이 공종이 아닌 것은 위로 유계일 때, 곧 $D \subseteq \{1, \dots, n\}$인 $n$이 있을 때이고, 그러면 $D$는 유한집합입니다. 거꾸로 공집합이 아닌 유한집합은 최대 원소가 상계이고, 공집합은 아무 원소나 상계입니다.
:::
