---
title: 초기 서수와 기수
title_en: "Initial Ordinals and Cardinals"
aliases: [초기 서수, 기수, 무한 기수, initial ordinal, cardinal, card_X]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "X 의 서수 가운데 앞에 선 서수들의 크기가 자기보다 작은 어느 서수의 것보다도 큰 것을 기수로 정하고, X 에 단사로 들어가는 정렬할 수 있는 집합마다 기수 하나를 짝지어 크기의 비교를 기수의 비교로 바꾼다. 무한 기수가 극한 서수라는 것과 기수들의 상한이 기수라는 것도 증명한다."
requires: [order-type-in-a-hartogs-set, comparing-cardinalities, equal-cardinality, well-ordered-set, finite-ordinals-and-omega, successor-limit-and-supremum-of-ordinals, countably-infinite-set, nested-hartogs-sets, properties-of-cardinality-comparison, consequences-of-cantor-bernstein, subset-of-finite-set, disjoint-union-count, well-orders-of-products-and-sums]
sources:
  - ref: open-logic-project-text
    loc: "Cardinals as Ordinals 절의 정의(defcardinalasordinal)와 보조정리 두 개(lem:CardinalsExist, lem:CardinalsBehaveRight), content/set-theory/cardinals/cardsasords.tex:12–16, 45–107"
    checked: original
    note: "출처는 집합과 크기가 같은 가장 작은 서수를 그 집합의 기수로 정한다. 출처의 그 절은 정렬 공리를 받아들여 모든 집합에 기수를 정한다. 여기서는 정렬할 수 있고 X 로 단사로 들어가는 집합에만 X 의 서수로 정했다. (1)과 (3)이 출처의 두 보조정리에 대응한다."
  - ref: open-logic-project-text
    loc: "Finite, Enumerable, Nonenumerable 절, content/set-theory/cardinals/classing.tex:29–35, 73–97, 131–140, 146–158"
    checked: original
    note: "출처의 유한 서수가 기수라는 따름정리, ω 가 기수라는 따름정리, 무한 기수가 극한 서수라는 따름정리, ω 가 유일한 가산 무한 기수라는 따름정리, 기수들의 합집합이 기수라는 명제가 (5), (6), (8)에 대응한다. 출처는 상한을 합집합으로 적는다."
  - ref: mathlib4-set-theory
    loc: "IsInitial, IsInitial.card_le_card, IsInitial.card_lt_card, isInitial_ord, isInitial_natCast, isInitial_omega0, isInitial_add_one, SetTheory/Cardinal/Aleph.lean:58–82, 91, 94"
    checked: original
    note: "출처는 크기가 같은 서수 가운데 가장 작은 것을 초기 서수라 부른다. (2)의 판정과 같은 조건이고, 두 정리 card_le_card 와 card_lt_card 가 (4)에 대응한다. 유한 서수와 ω 가 초기 서수라는 것은 (5)에, o + 1 이 초기 서수인 것은 o 가 유한할 때뿐이라는 isInitial_add_one 은 (6)과 반례 '다음 서수가 기수가 아닌 경우'에 대응한다."
  - ref: stacks-project-sets
    loc: "Cardinality 절(태그 000D), sets.tex:149–155, 174–176"
    checked: original
    note: "출처도 집합과 전단사가 있는 가장 작은 서수를 그 집합의 기수로 정하고, 기수들의 집합의 상한이 기수라고 증명 없이 적는다. (1)과 (8)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 집합이라 하자. $X$의 서수, $H(X)$의 순서, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $|A| \le |B|$와 $|A| < |B|$는 [[comparing-cardinalities|크기의 비교]], $|A| = |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 표기이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이고, 유한 서수 $n_X$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 극한 서수와 상한은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 것이다.

**기수.** $\kappa \in H(X)$가 $X$의 **기수**(cardinal) 또는 **초기 서수**(initial ordinal)인 것은 정확히 $\alpha \prec \kappa$인 모든 $\alpha \in H(X)$에서 $|H(X)_{\prec \alpha}| < |H(X)_{\prec \kappa}|$일 때이다. $X$의 기수 $\kappa$가 **무한 기수**(infinite cardinal)인 것은 정확히 $H(X)_{\prec \kappa}$가 무한집합일 때이다.

**집합의 기수.** $A$가 정렬할 수 있는 집합이고 $|A| \le |X|$이면 $\{\alpha \in H(X) : |H(X)_{\prec \alpha}| = |A|\}$는 공집합이 아니다. 그 최소 원소를 $\operatorname{card}_X(A)$로 쓰고 $A$의 $X$에서의 **기수**라 한다. $A$를 정렬할 수 없거나 $|A| \le |X|$가 아니면 $\operatorname{card}_X(A)$를 정하지 않는다.

다음이 성립한다. (1)과 (3)에서 $A$, $B$는 정렬할 수 있는 집합이고 $|A| \le |X|$, $|B| \le |X|$이다.

1. (크기를 나타내는 가장 작은 서수) $\kappa = \operatorname{card}_X(A)$이면 $|H(X)_{\prec \kappa}| = |A|$이고 $\kappa$는 $X$의 기수이다. $\preceq_A$가 $A$ 위의 정렬 순서이면 $\kappa \preceq \operatorname{ot}_X(A, \preceq_A)$이고, 등호가 성립하는 정렬 순서 $\preceq_A$가 있다.
2. (기수의 판정) $\alpha \in H(X)$이면 $\operatorname{card}_X(H(X)_{\prec \alpha})$가 정해지고 $\operatorname{card}_X(H(X)_{\prec \alpha}) \preceq \alpha$이다. 여기서 등호가 성립하는 것은 정확히 $\alpha$가 $X$의 기수일 때이다. 따라서 $X$의 기수는 정렬할 수 있는 집합 $A$에 대한 $\operatorname{card}_X(A)$ 꼴의 서수이고, 그런 서수뿐이다.
3. (크기의 비교는 기수의 비교)
   - (i) $\operatorname{card}_X(A) = \operatorname{card}_X(B)$인 것은 정확히 $|A| = |B|$일 때이다.
   - (ii) $\operatorname{card}_X(A) \preceq \operatorname{card}_X(B)$인 것은 정확히 $|A| \le |B|$일 때이다.
   - (iii) $\operatorname{card}_X(A) \prec \operatorname{card}_X(B)$인 것은 정확히 $|A| < |B|$일 때이다.
4. (기수와 서수의 비교) $\kappa$가 $X$의 기수이고 $\alpha \in H(X)$이면, $\alpha \prec \kappa$인 것은 정확히 $|H(X)_{\prec \alpha}| < |H(X)_{\prec \kappa}|$일 때이고, $\kappa \preceq \alpha$인 것은 정확히 $|H(X)_{\prec \kappa}| \le |H(X)_{\prec \alpha}|$일 때이다.
5. (유한 서수와 $\omega$)
   - (i) $n$이 $0$ 이상인 정수이고 $n_X$가 정해지면 $n_X$는 $X$의 기수이다. $A$가 원소를 $n$개 갖고 $|A| \le |X|$이면 $\operatorname{card}_X(A) = n_X$이다.
   - (ii) $X$의 무한 기수가 있는 것은 정확히 $|\mathbb{N}| \le |X|$일 때이고, 그때 $\omega$가 가장 작은 무한 기수이다.
   - (iii) $|\mathbb{N}| \le |X|$이고 $C$가 정렬할 수 있는 집합이며 $|C| \le |X|$이면, $\operatorname{card}_X(C) = \omega$인 것은 정확히 $C$가 [[countably-infinite-set|가산 무한]]일 때이다.
6. (무한 기수는 극한 서수) $X$의 무한 기수는 모두 극한 서수이다.
7. (집합을 키우기) $|X| \le |Y|$이고 $j = j_{X,Y}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수라 하자.
   - (i) $\kappa \in H(X)$가 $X$의 기수인 것은 정확히 $j(\kappa)$가 $Y$의 기수일 때이고, $\kappa$가 $X$의 무한 기수인 것은 정확히 $j(\kappa)$가 $Y$의 무한 기수일 때이다.
   - (ii) $A$가 정렬할 수 있는 집합이고 $|A| \le |X|$이면 $j(\operatorname{card}_X(A)) = \operatorname{card}_Y(A)$이다.
   - (iii) $\mu$가 $Y$의 기수이고 $|H(Y)_{\prec \mu}| \le |X|$이면 $\mu = j(\kappa)$인 $X$의 기수 $\kappa$가 있다.

   따라서 $\alpha$와 $j(\alpha)$를 같은 글자로 쓰는 그 항목의 (7)의 약속 아래에서, 기수라는 말과 $A$의 기수는 $X$에서 말하나 $Y$에서 말하나 같다.
8. (기수들의 상한) $\mathcal{K} \subseteq H(X)$의 원소가 모두 $X$의 기수이고 $\mathcal{K}$가 $H(X)$에서 위로 유계이면 $\sup \mathcal{K}$는 $X$의 기수이다.
9. (가장 큰 기수) $X$를 정렬할 수 있으면 $\operatorname{card}_X(X)$는 $X$의 기수 가운데 가장 크다.
:::

:::english
Let $X$ be a set. The ordinals of $X$, the order on $H(X)$, $\operatorname{ot}_X$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals. The notations $|A| \le |B|$, $|A| < |B|$, $|A| = |B|$, well-orderability, the finite ordinals $n_X$, $\omega$, limit ordinals and suprema are as in the earlier entries.

**Cardinals.** An ordinal $\kappa \in H(X)$ is a **cardinal** of $X$, or an **initial ordinal** of $X$, exactly when $|H(X)_{\prec \alpha}| < |H(X)_{\prec \kappa}|$ for every $\alpha \in H(X)$ with $\alpha \prec \kappa$. A cardinal $\kappa$ of $X$ is an **infinite cardinal** exactly when $H(X)_{\prec \kappa}$ is infinite.

**The cardinal of a set.** If $A$ is a well-orderable set with $|A| \le |X|$, then $\{\alpha \in H(X) : |H(X)_{\prec \alpha}| = |A|\}$ is nonempty. Its least element is written $\operatorname{card}_X(A)$ and called the **cardinal** of $A$ in $X$. If $A$ is not well-orderable, or if $|A| \le |X|$ fails, then $\operatorname{card}_X(A)$ is not defined.

The following hold. In (1) and (3), $A$ and $B$ are well-orderable sets with $|A| \le |X|$ and $|B| \le |X|$.

1. (The least ordinal of a given size) If $\kappa = \operatorname{card}_X(A)$, then $|H(X)_{\prec \kappa}| = |A|$ and $\kappa$ is a cardinal of $X$. If $\preceq_A$ is a well-order on $A$, then $\kappa \preceq \operatorname{ot}_X(A, \preceq_A)$, and equality holds for some well-order $\preceq_A$.
2. (Criterion) If $\alpha \in H(X)$, then $\operatorname{card}_X(H(X)_{\prec \alpha})$ is defined and $\operatorname{card}_X(H(X)_{\prec \alpha}) \preceq \alpha$, with equality exactly when $\alpha$ is a cardinal of $X$. Hence the cardinals of $X$ are exactly the ordinals of the form $\operatorname{card}_X(A)$ with $A$ well-orderable.
3. (Comparing sizes is comparing cardinals)
   - (i) $\operatorname{card}_X(A) = \operatorname{card}_X(B)$ exactly when $|A| = |B|$.
   - (ii) $\operatorname{card}_X(A) \preceq \operatorname{card}_X(B)$ exactly when $|A| \le |B|$.
   - (iii) $\operatorname{card}_X(A) \prec \operatorname{card}_X(B)$ exactly when $|A| < |B|$.
4. (Cardinals against ordinals) If $\kappa$ is a cardinal of $X$ and $\alpha \in H(X)$, then $\alpha \prec \kappa$ exactly when $|H(X)_{\prec \alpha}| < |H(X)_{\prec \kappa}|$, and $\kappa \preceq \alpha$ exactly when $|H(X)_{\prec \kappa}| \le |H(X)_{\prec \alpha}|$.
5. (Finite ordinals and $\omega$)
   - (i) If $n \ge 0$ is an integer and $n_X$ is defined, then $n_X$ is a cardinal of $X$. If $A$ has $n$ elements and $|A| \le |X|$, then $\operatorname{card}_X(A) = n_X$.
   - (ii) $X$ has an infinite cardinal exactly when $|\mathbb{N}| \le |X|$, and then $\omega$ is the least infinite cardinal.
   - (iii) If $|\mathbb{N}| \le |X|$ and $C$ is a well-orderable set with $|C| \le |X|$, then $\operatorname{card}_X(C) = \omega$ exactly when $C$ is countably infinite.
6. (Infinite cardinals are limits) Every infinite cardinal of $X$ is a limit ordinal.
7. (Enlarging the set) Let $|X| \le |Y|$ and let $j = j_{X,Y}$ be the map of the entry on enlarging the set.
   - (i) $\kappa \in H(X)$ is a cardinal of $X$ exactly when $j(\kappa)$ is a cardinal of $Y$, and an infinite cardinal of $X$ exactly when $j(\kappa)$ is an infinite cardinal of $Y$.
   - (ii) If $A$ is well-orderable and $|A| \le |X|$, then $j(\operatorname{card}_X(A)) = \operatorname{card}_Y(A)$.
   - (iii) If $\mu$ is a cardinal of $Y$ with $|H(Y)_{\prec \mu}| \le |X|$, then $\mu = j(\kappa)$ for some cardinal $\kappa$ of $X$.

   Hence, under the convention (7) of that entry of writing $\alpha$ and $j(\alpha)$ with the same letter, being a cardinal and the cardinal of $A$ mean the same in $X$ as in $Y$.
8. (Suprema of cardinals) If every element of $\mathcal{K} \subseteq H(X)$ is a cardinal of $X$ and $\mathcal{K}$ is bounded above in $H(X)$, then $\sup \mathcal{K}$ is a cardinal of $X$.
9. (The largest cardinal) If $X$ is well-orderable, then $\operatorname{card}_X(X)$ is the largest cardinal of $X$.
:::

## 직관

서수는 줄의 모양이고, 크기는 그 줄에 선 원소가 얼마나 많은지입니다. 원소를 하나 늘려도 크기는 그대로인데 모양은 바뀌는 일이 무한집합에서는 흔합니다. $\mathbb{N}$을 크기순으로 세운 줄 끝에 하나를 더 세우면 순서형은 $\omega + 1$로 달라지지만, 줄에 선 원소의 집합은 여전히 가산 무한입니다.

그래서 크기가 같은 줄들 가운데 가장 짧은 것을 그 크기의 이름표로 삼습니다. 그것이 초기 서수, 곧 기수입니다. 기수 $\kappa$에 이르면 앞에 선 서수의 수가 그전의 어느 자리에서보다 많아집니다.

크기를 기수로 바꾸면 좋은 점은 비교가 쉬워진다는 것입니다. $|A| \le |B|$는 단사가 있느냐는 물음이지만, (3)에 의해 이것은 한 정렬집합 $H(X)$ 안의 두 원소의 순서를 묻는 것과 같습니다. 정렬집합에서는 최소 원소와 상한을 쓸 수 있으므로 "더 큰 것 가운데 가장 작은 크기" 같은 말도 할 수 있게 됩니다.

이 강의의 기수에도 집합 $X$가 붙어 다닙니다. $X$로 단사로 들어가지 않거나 정렬할 수 없는 집합에는 $X$에서의 기수가 없습니다.

## 증명

:::idea
$\beta \preceq \alpha$이면 $\beta$ 앞의 서수들은 $\alpha$ 앞의 서수들의 부분집합이므로 크기는 서수를 따라 줄어들지 않습니다. 기수는 크기가 실제로 커지는 자리이고, 여기서 (1)–(4)가 나옵니다. (6)은 무한집합에 원소 하나를 더해도 크기가 그대로라는 것이고, (7)은 집합을 키울 때 서수 앞의 줄이 그대로 옮겨진다는 것입니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "키움 (n)"은 [[nested-hartogs-sets|집합을 키울 때의 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "크기 (n)"은 [[properties-of-cardinality-comparison|크기 비교의 성질]], "따름 (n)"은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름정리]]의 번호이다. $\alpha \in H(X)$에 대하여 $S_\alpha = H(X)_{\prec \alpha}$로 쓴다. 순서형 (3)에 의해 $S_\alpha$는 $|S_\alpha| \le |X|$인 정렬집합이고 $\operatorname{ot}_X(S_\alpha) = \alpha$이다. $\beta \preceq \alpha$이면 $S_\beta \subseteq S_\alpha$이므로 크기 (4)에 의해 $|S_\beta| \le |S_\alpha|$이다.

**정의가 뜻을 갖는다는 것.** $A$ 위의 정렬 순서 $\preceq_A$를 잡고 $\alpha = \operatorname{ot}_X(A, \preceq_A)$라 하자. 순서형 (4)에 의해 $A$는 $S_\alpha$와 순서동형이므로 $|S_\alpha| = |A|$이다. 따라서 $\{\alpha \in H(X) : |S_\alpha| = |A|\}$는 공집합이 아니고, $H(X)$가 정렬집합이므로 최소 원소를 갖는다. 이 집합은 $\preceq_A$를 써서 정한 것이 아니므로 최소 원소는 $\preceq_A$와 무관하다.

**1의 증명.** $|S_\kappa| = |A|$는 정의이다. $\beta \prec \kappa$이면 $|S_\beta| \le |S_\kappa|$이고, $\kappa$가 최소이므로 $|S_\beta| \ne |A| = |S_\kappa|$이다. 곧 $|S_\beta| < |S_\kappa|$이므로 $\kappa$는 기수이다. 위에서 본 것처럼 $\operatorname{ot}_X(A, \preceq_A)$는 $\{\alpha : |S_\alpha| = |A|\}$에 속하므로 $\kappa \preceq \operatorname{ot}_X(A, \preceq_A)$이다. 끝으로 전단사 $f : A \to S_\kappa$를 잡고 [[well-ordered-set|정렬집합]]의 (5)의 (ii)로 $S_\kappa$의 순서를 $A$로 당겨 오면, $A$는 그 정렬 순서로 $S_\kappa$와 순서동형이다. 이때 순서형은 $\operatorname{ot}_X(S_\kappa) = \kappa$이다.

**2의 증명.** $S_\alpha$는 정렬할 수 있고 $|S_\alpha| \le |X|$이므로 $\operatorname{card}_X(S_\alpha)$가 정해진다. $\alpha$는 $\{\beta : |S_\beta| = |S_\alpha|\}$에 속하므로 $\operatorname{card}_X(S_\alpha) \preceq \alpha$이다. $\alpha$가 기수이면 $\beta \prec \alpha$인 $\beta$는 모두 $|S_\beta| \ne |S_\alpha|$이므로 이 집합의 최소 원소는 $\alpha$이다. 거꾸로 $\operatorname{card}_X(S_\alpha) = \alpha$이면 (1)에 의해 $\alpha$는 기수이다. 마지막 문장은 이것과 (1)에서 나온다.

**3의 증명.** $\kappa = \operatorname{card}_X(A)$, $\lambda = \operatorname{card}_X(B)$라 하자. (1)에 의해 $|S_\kappa| = |A|$, $|S_\lambda| = |B|$이다.

(i) $|A| = |B|$이면 $\kappa$와 $\lambda$는 같은 집합의 최소 원소이다. $\kappa = \lambda$이면 $|A| = |S_\kappa| = |B|$이다.

(ii) $\kappa \preceq \lambda$이면 $|S_\kappa| \le |S_\lambda|$이므로 $|A| \le |B|$이다. $\kappa \preceq \lambda$가 아니면 $\lambda \prec \kappa$이고, $\kappa$가 기수이므로 $|S_\lambda| < |S_\kappa|$, 곧 $|B| < |A|$이다. 따름 (2)에 의해 $|A| \le |B|$는 성립하지 않는다.

(iii) $\kappa \prec \lambda$인 것은 정확히 $\kappa \preceq \lambda$이고 $\kappa \ne \lambda$일 때이고, $|A| < |B|$인 것은 정확히 $|A| \le |B|$이고 $|A| \ne |B|$일 때이다. (i)과 (ii)를 합친다.

**4의 증명.** $\alpha \prec \kappa$이면 기수의 정의에 의해 $|S_\alpha| < |S_\kappa|$이다. $\kappa \preceq \alpha$이면 $|S_\kappa| \le |S_\alpha|$이다. $H(X)$의 순서는 전순서이므로 두 경우 가운데 정확히 하나가 성립하고, 따름 (2)에 의해 두 결론은 함께 성립하지 않는다. 따라서 두 역도 성립한다.

**5의 증명.** (i) $\alpha \prec n_X$라 하자. 유한 (1)에 의해 $S_{n_X}$는 원소를 $n$개 갖고, $S_\alpha \subseteq S_{n_X}$이며 $\alpha \in S_{n_X} - S_\alpha$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 의해 $S_{n_X}$에서 $S_\alpha$로의 단사는 없으므로 따름 (2)에 의해 $|S_\alpha| < |S_{n_X}|$이다. 곧 $n_X$는 기수이다. $A$가 원소를 $n$개 갖고 $|A| \le |X|$라 하자. $|\{1, \dots, n\}| = |A| \le |X|$이므로 $n_X$가 정해지고, $\{1, \dots, n\}$의 순서를 당겨 오면 $A$를 정렬할 수 있다. $|S_{n_X}| = |A|$이므로 (2)와 (3)의 (i)에 의해 $n_X = \operatorname{card}_X(S_{n_X}) = \operatorname{card}_X(A)$이다.

(ii) $\kappa$가 무한 기수이면 $S_\kappa$는 무한 정렬집합이므로 유한 (4)의 (i)에 의해 $|\mathbb{N}| \le |S_\kappa| \le |X|$이다. 거꾸로 $|\mathbb{N}| \le |X|$라 하자. 유한 (3)의 (ii)에 의해 $\alpha \in H(X)$에서 $S_\alpha$가 무한집합인 것은 정확히 $\omega \preceq \alpha$일 때이다. 따라서 $S_\omega$는 무한집합이고, $\alpha \prec \omega$이면 $S_\alpha$는 유한집합이어서 $|S_\alpha| \ne |S_\omega|$이고 $|S_\alpha| < |S_\omega|$이다. 곧 $\omega$는 무한 기수이다. $\kappa$가 무한 기수이면 $S_\kappa$가 무한집합이므로 $\omega \preceq \kappa$이다.

(iii) $\omega = \operatorname{ot}_X(\mathbb{N}, \le)$이므로 순서형 (4)에 의해 $|S_\omega| = |\mathbb{N}|$이고, (2)에 의해 $\omega = \operatorname{card}_X(S_\omega)$이다. (3)의 (i)에 의해 $\operatorname{card}_X(C) = \omega$인 것은 정확히 $|C| = |\mathbb{N}|$일 때이다.

**6의 증명.** $\kappa$가 무한 기수라 하자. $S_\kappa \ne \emptyset$이므로 $\kappa \ne 0$이다. 상한 (2)에 의해 $\kappa$가 다음 서수가 아님을 보이면 된다. $\kappa = \beta + 1$이라 하자. 상한 (1)에 의해 $S_\kappa = S_\beta \cup \{\beta\}$이다. $S_\beta$가 유한집합이면 $S_\kappa$도 유한집합이므로([[disjoint-union-count|합집합의 원소의 개수]]의 (3)) $S_\beta$는 무한 정렬집합이고, 유한 (4)의 (i)에 의해 단사 $a : \mathbb{N} \to S_\beta$가 있다. 함수 $g : S_\kappa \to S_\beta$를
$$
g(x) =
\begin{cases}
a(1) & (x = \beta) \\
a(k + 1) & (x = a(k)) \\
x & (\text{그 밖})
\end{cases}
$$
로 정하자. 둘째 줄의 $k$는 자연수이다. $a$가 단사이므로 $g$는 정해진다. 첫 두 경우의 값은 $a(\mathbb{N})$에 들고 서로 다르며, 셋째 경우의 값은 $a(\mathbb{N})$에 들지 않으므로 $g$는 단사이다. 따라서 $|S_\kappa| \le |S_\beta|$이다. 그런데 $\beta \prec \kappa$이고 $\kappa$가 기수이므로 $|S_\beta| < |S_\kappa|$이고, 이는 따름 (2)에 어긋난다.

**7의 증명.** $\beta \in H(Y)$에 대하여 $T_\beta = H(Y)_{\prec \beta}$로 쓰자. 키움 (2)에 의해 $\alpha \in H(X)$이면 $j$는 $S_\alpha$를 $T_{j(\alpha)}$로 옮기는 순서동형사상을 준다. 따라서 $|S_\alpha| = |T_{j(\alpha)}|$이고, $\beta \prec j(\kappa)$인 $\beta \in H(Y)$는 $\alpha \prec \kappa$인 $\alpha$에 대한 $j(\alpha)$ 꼴이다.

(i) 방금 본 것에 의해 "모든 $\alpha \prec \kappa$에서 $|S_\alpha| < |S_\kappa|$"와 "모든 $\beta \prec j(\kappa)$에서 $|T_\beta| < |T_{j(\kappa)}|$"는 같은 조건이다. $|S_\kappa| = |T_{j(\kappa)}|$이므로 무한집합이라는 조건도 같다.

(ii) $\kappa = \operatorname{card}_X(A)$라 하자. (i)에 의해 $j(\kappa)$는 $Y$의 기수이고 $|T_{j(\kappa)}| = |S_\kappa| = |A|$이다. $|A| \le |X| \le |Y|$이므로 $Y$에서의 (2)와 (3)의 (i)에 의해 $j(\kappa) = \operatorname{card}_Y(T_{j(\kappa)}) = \operatorname{card}_Y(A)$이다.

(iii) 키움 (2)에 의해 $|T_\mu| \le |X|$이면 $\mu = j(\kappa)$인 $\kappa \in H(X)$가 있고, (i)에 의해 $\kappa$는 기수이다.

**8의 증명.** 상한 (3)의 (i)에 의해 $s = \sup \mathcal{K}$가 있다. $\alpha \prec s$라 하자. 상한 (3)의 (ii)에 의해 $\alpha \prec \kappa$인 $\kappa \in \mathcal{K}$가 있고 $\kappa \preceq s$이다. $\kappa$가 기수이므로 $|S_\alpha| < |S_\kappa| \le |S_s|$이고, 따름 (4)의 (i)에 의해 $|S_\alpha| < |S_s|$이다. $\mathcal{K} = \emptyset$이면 $s = 0$이고 $\alpha \prec s$인 $\alpha$가 없다.

**9의 증명.** $|X| \le |X|$이고 $X$를 정렬할 수 있으므로 $\operatorname{card}_X(X)$가 정해지고, (1)에 의해 이것은 기수이다. $\kappa$가 $X$의 기수이면 $|S_\kappa| \le |X|$이므로 (2)와 (3)의 (ii)에 의해 $\kappa = \operatorname{card}_X(S_\kappa) \preceq \operatorname{card}_X(X)$이다.
:::

## 예시와 반례

:::example[작은 집합의 기수]
$X = \{1, 2, 3\}$이면 $X$의 서수는 $0$, $1$, $2$, $3$이고 (5)의 (i)에 의해 넷 모두 기수입니다. 유한한 범위에서는 서수와 기수의 구별이 없습니다.

$X = \mathbb{N}$이면 $X$의 기수는 유한 서수들과 $\omega$입니다. $\kappa$가 $\mathbb{N}$의 무한 기수이면 $H(\mathbb{N})_{\prec \kappa}$는 무한집합이고 $\mathbb{N}$으로 단사로 들어가므로 가산 무한이고, (2)와 (5)의 (iii)에 의해 $\kappa = \omega$이기 때문입니다. $H(\mathbb{N})$은 비가산이지만 그 안의 무한 기수는 하나뿐입니다. (9)와도 맞습니다. $\operatorname{card}_{\mathbb{N}}(\mathbb{N}) = \omega$가 가장 큰 기수입니다.
:::

:::counterexample[다음 서수가 기수가 아닌 경우]
$\omega + 1 \in H(\mathbb{N})$을 봅시다. $H(\mathbb{N})_{\prec \omega + 1} = H(\mathbb{N})_{\prec \omega} \cup \{\omega\}$는 가산 무한이므로 $\omega \prec \omega + 1$인데도 앞에 선 서수들의 크기가 같습니다. 따라서 $\omega + 1$은 기수가 아니고, $\operatorname{card}_{\mathbb{N}}(H(\mathbb{N})_{\prec \omega + 1}) = \omega$입니다. (2)의 부등호가 엄격한 경우입니다.
:::

:::counterexample[극한 서수가 기수가 아닌 경우]
(6)의 역은 성립하지 않습니다. $\mathbb{N}$에서 짝수를 모두 앞에, 홀수를 모두 뒤에 두고 각각 크기순으로 세운 정렬을 생각합시다([[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)). 이 정렬에는 최대 원소가 없으므로 그 순서형 $\alpha \in H(\mathbb{N})$은 극한 서수입니다. 그런데 이 정렬은 $(\mathbb{N}, \le)$와 순서동형이 아니므로 $\alpha \ne \omega$이고, $H(\mathbb{N})_{\prec \alpha}$는 가산 무한입니다. 앞의 예시에 의해 $\mathbb{N}$의 무한 기수는 $\omega$뿐이므로 $\alpha$는 기수가 아닙니다.
:::

## 확인 질문

:::check[$X$가 무한집합이고 $|\mathbb{N}| \le |X|$가 아니면 $X$의 기수는 무엇인가?]
$X$의 서수가 모두 유한 서수이므로([[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (ii)) (5)의 (i)에 의해 $X$의 서수가 모두 기수이고, 무한 기수는 없습니다. 이런 $X$는 정렬할 수 없으므로 $\operatorname{card}_X(X)$는 정해지지 않고 (9)도 이 $X$에는 쓸 수 없습니다. 실제로 이때 가장 큰 기수가 없습니다. 이런 $X$가 있다고 말하는 것은 아닙니다.
:::

:::check[$|A| \le |X|$이고 $\operatorname{ot}_X(A, \preceq_A) = \omega + 1$이면 $\operatorname{card}_X(A)$는 무엇인가?]
$A$는 $H(X)_{\prec \omega + 1} = H(X)_{\prec \omega} \cup \{\omega\}$와 크기가 같으므로 가산 무한입니다. (5)의 (iii)에 의해 $\operatorname{card}_X(A) = \omega$입니다. 같은 집합 $A$를 다르게 세우면 순서형은 $\omega$가 될 수도 있지만, (1)에 의해 $\omega$보다 작은 순서형은 나오지 않습니다.
:::
