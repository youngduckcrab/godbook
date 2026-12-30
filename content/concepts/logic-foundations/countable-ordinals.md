---
title: 가산 서수 전체의 집합
title_en: "The Set of Countable Ordinals"
aliases: [가산 서수, 첫 비가산 서수, ω₁, countable ordinals, first uncountable ordinal]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "자연수의 부분집합 위의 정렬의 순서형 전체 H(ℕ) 이 비가산이고, 그 원소 앞의 서수 전체는 언제나 가산이며, 이 두 성질이 H(ℕ) 의 순서를 순서동형까지 정한다는 것과, H(ℕ) 이 비가산 정렬집합 가운데 가장 짧다는 것을 선택 공리 없이 증명한다."
requires: [countably-infinite-set, order-type-in-a-hartogs-set, comparison-of-well-ordered-sets, nested-hartogs-sets, injections-and-surjections-compared, properties-of-cardinality-comparison, hartogs-theorem, order-preserving-map, natural-numbers-are-infinite, successor-limit-and-supremum-of-ordinals, comparability-of-well-orderable-sets, finite-ordinals-and-omega, pairing-of-natural-numbers, operations-on-countable-sets]
sources:
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:104–105"
    checked: original
    note: "출처는 첫 비가산 서수 ω₁ 이 가산 서수 전체의 집합이라고 적는다. (6)의 η 가 X 의 서수로서 그 자리에 있다."
  - ref: mathlib4-set-theory
    loc: "ω₁ 의 표기, countable_toType_of_lt_omega_one, countable_Iio_of_lt_omega_one, SetTheory/Cardinal/Aleph.lean:211–213, 538–544"
    checked: original
    note: "출처는 ω₁ 을 첫 비가산 서수로 부르고, 그보다 작은 서수 앞의 서수 전체가 가산임을 보인다. (2)의 첫 문장에 해당한다."
  - ref: open-logic-project-text
    loc: "The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:19–62"
    checked: original
    note: "예시 '자연수 위의 관계로 적은 가산 서수'의 뒤의 두 정렬은 출처의 보기와 같은 발상이다. 출처는 0 부터 시작하는 자연수에서 0 을 맨 뒤로 보낸 순서와 짝수 뒤에 홀수를 둔 순서를 든다."
  - ref: open-logic-project-text
    loc: "An Alternative Pairing Function 절, content/sets-functions-relations/size-of-sets/pairing-alt.tex:48–80"
    checked: original
    note: "출처는 자연수의 순서쌍 (n, m) 을 2^n (2m+1) 번째에 두어, 양의 정수를 2 로 나누어지는 횟수에 따라 행으로 나눈 표를 그린다. 2 로 나누어지는 횟수로 자연수를 세운 둘째 예시의 줄과 같은 나눔이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
가산, 비가산, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, $\operatorname{ot}_X$와 $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이며, "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. $H(\mathbb{N})$의 원소를 **가산 서수**(countable ordinal)라 부른다. 다음이 성립한다.

1. (비가산) $H(\mathbb{N})$은 비가산이다.
2. (가산 정렬집합의 순서형) $\alpha \in H(\mathbb{N})$이면 $H(\mathbb{N})_{\prec \alpha}$는 가산이고 $\operatorname{ot}_{\mathbb{N}}(H(\mathbb{N})_{\prec \alpha}) = \alpha$이다. 정렬집합 $W$가 가산이면 $\operatorname{ot}_{\mathbb{N}}(W) \in H(\mathbb{N})$이 정해진다. 따라서 정렬집합 $W$가 가산인 것은 정확히 $W$가 $H(\mathbb{N})$보다 짧을 때이다.
3. (특징) 정렬집합 $W$가 $H(\mathbb{N})$과 순서동형인 것은 정확히 $W$가 비가산이고 모든 $w \in W$에서 $W_{\prec w}$가 가산일 때이다.
4. (최대 원소가 없다) $H(\mathbb{N})$은 최대 원소를 갖지 않는다. 곧 $\alpha$가 가산 서수이면 가산 서수 $\alpha + 1$이 있다.
5. (가장 짧은 비가산 정렬집합) $W$가 비가산 정렬집합이면 $H(\mathbb{N})$은 $W$와 순서동형이거나 $W$보다 짧다. 따라서 $W$가 비가산이고 정렬할 수 있으면 $|H(\mathbb{N})| \le |W|$이다.
6. (더 큰 집합에서) $X$가 $|H(\mathbb{N})| \le |X|$인 집합이고 $\eta = \operatorname{ot}_X(H(\mathbb{N}))$이면, $\beta \in H(X)$에 대하여 $\beta \prec \eta$인 것은 정확히 $H(X)_{\prec \beta}$가 가산일 때이다. 또 $|\mathbb{N}| \le |X|$이고 $H(X)_{\prec \eta}$는 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{\mathbb{N},X}$의 상이며, $\eta$는 극한 서수이다.
:::

:::english
Countable, uncountable and countably infinite are as in the entry on countably infinite sets, $\operatorname{ot}_X$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals, and "shorter" is as in the comparison theorem. The elements of $H(\mathbb{N})$ are called *countable ordinals*. The following hold.

1. (Uncountable) $H(\mathbb{N})$ is uncountable.
2. (Order types of countable well-ordered sets) If $\alpha \in H(\mathbb{N})$, then $H(\mathbb{N})_{\prec \alpha}$ is countable and $\operatorname{ot}_{\mathbb{N}}(H(\mathbb{N})_{\prec \alpha}) = \alpha$. If a well-ordered set $W$ is countable, then $\operatorname{ot}_{\mathbb{N}}(W) \in H(\mathbb{N})$ is defined. Hence a well-ordered set $W$ is countable exactly when $W$ is shorter than $H(\mathbb{N})$.
3. (Characterization) A well-ordered set $W$ is order-isomorphic to $H(\mathbb{N})$ exactly when $W$ is uncountable and $W_{\prec w}$ is countable for every $w \in W$.
4. (No greatest element) $H(\mathbb{N})$ has no greatest element. That is, if $\alpha$ is a countable ordinal, there is a countable ordinal $\alpha + 1$.
5. (The shortest uncountable well-ordered set) If $W$ is an uncountable well-ordered set, then $H(\mathbb{N})$ is order-isomorphic to $W$ or shorter than $W$. Hence $|H(\mathbb{N})| \le |W|$ for every uncountable well-orderable set $W$.
6. (Inside a larger set) If $|H(\mathbb{N})| \le |X|$ and $\eta = \operatorname{ot}_X(H(\mathbb{N}))$, then for $\beta \in H(X)$ we have $\beta \prec \eta$ exactly when $H(X)_{\prec \beta}$ is countable. Moreover $|\mathbb{N}| \le |X|$, the set $H(X)_{\prec \eta}$ is the image of the map $j_{\mathbb{N},X}$ of the entry on enlarging the set, and $\eta$ is a limit ordinal.
:::

## 직관

자연수로 만들 수 있는 정렬의 모양은 많습니다. 유한한 모양이 있고, 자연수를 크기순으로 세운 $\omega$, 그 뒤에 하나를 더 세운 모양, $\omega$ 모양의 줄 둘을 이은 모양, 그런 줄을 무한히 많이 이은 모양이 있습니다. 이 모양들을 모두 모아 짧은 것부터 세운 줄이 $H(\mathbb{N})$입니다.

줄의 어느 자리에서 뒤를 돌아보아도 앞에 선 서수는 가산입니다. 그런데 줄 전체는 가산이 아닙니다. 줄 전체가 가산이라면 그것도 자연수로 만들 수 있는 모양이라 자기 자신 안의 한 자리에 서 있어야 하기 때문입니다. (3)은 이 두 성질, 곧 전체는 비가산이고 앞부분은 모두 가산이라는 것이 $H(\mathbb{N})$의 모양을 완전히 정한다는 것입니다.

보통의 교재는 비가산인 가장 작은 서수를 $\omega_1$로 씁니다. $H(\mathbb{N})$은 그 $\omega_1$보다 작은 서수 전체와 같은 모양이고, (6)의 $\eta$가 더 큰 집합 $X$의 서수로서 $\omega_1$의 자리에 있습니다.

## 증명

:::idea
"$|A| \le |\mathbb{N}|$"과 "$A$는 가산이다"가 같은 말이므로, 순서형과 하르톡스 정리의 진술에서 $X = \mathbb{N}$으로 두고 읽으면 (1)과 (2)가 됩니다. (3)과 (5)는 비교 정리의 세 경우를 하나씩 지워서 얻습니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호이다. 집합 $A$가 가산인 것은 정확히 $|A| \le |\mathbb{N}|$일 때이고([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)), 가산이 아닌 집합은 비가산이다. 따라서 $|A| = |B|$이거나 $|B| \le |A|$일 때 $A$가 가산이면 $B$도 가산이다([[properties-of-cardinality-comparison|크기 비교의 성질]]의 (1)과 (3)).

**1의 증명.** [[hartogs-theorem|하르톡스 정리]]의 (3)에 의해 $|H(\mathbb{N})| \le |\mathbb{N}|$이 성립하지 않으므로 $H(\mathbb{N})$은 가산이 아니다.

**2의 증명.** 첫 문장은 순서형 (3)에서 $X = \mathbb{N}$으로 둔 것이다. $W$가 가산이면 $|W| \le |\mathbb{N}|$이므로 $\operatorname{ot}_{\mathbb{N}}(W)$가 정해진다. 마지막 문장은 순서형 (7)에서 $X = \mathbb{N}$으로 둔 것이다.

**3의 증명.** $W$가 $H(\mathbb{N})$과 순서동형이라 하고 $\varphi : W \to H(\mathbb{N})$을 순서동형사상이라 하자. $|W| = |H(\mathbb{N})|$이므로 (1)에 의해 $W$는 비가산이다. $w \in W$이면 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (iv)에 의해 $\varphi(W_{\prec w}) = H(\mathbb{N})_{\prec \varphi(w)}$이고 (2)에 의해 이것이 가산이므로 $W_{\prec w}$도 가산이다.

거꾸로 $W$가 비가산이고 모든 $W_{\prec w}$가 가산이라 하자. $W$가 $H(\mathbb{N})$보다 짧으면 (2)에 의해 $W$가 가산이 되어 모순이다. $H(\mathbb{N})$이 $W$보다 짧으면 $H(\mathbb{N})$이 어떤 $W_{\prec w}$와 순서동형이어서 $H(\mathbb{N})$이 가산이 되는데, 이는 (1)에 어긋난다. 비교 (4)의 (iv)에 의해 $W$와 $H(\mathbb{N})$은 순서동형이다.

**4의 증명.** $\mathbb{N}$은 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]) [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (4)에 의해 $H(\mathbb{N})$에는 최대 원소가 없다.

**5의 증명.** $W$가 비가산이므로 (2)에 의해 $W$는 $H(\mathbb{N})$보다 짧지 않다. 비교 (4)의 (iv)에 의해 $H(\mathbb{N})$은 $W$와 순서동형이거나 $W$보다 짧다. 어느 경우에나 [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (1)의 (i)과 (ii)에 의해 $|H(\mathbb{N})| \le |W|$이다.

**6의 증명.** $\beta \in H(X)$라 하자. 순서형 (3)에 의해 $\beta = \operatorname{ot}_X(H(X)_{\prec \beta})$이므로, 순서형 (2)에 의해 $\beta \prec \eta$인 것은 정확히 $H(X)_{\prec \beta}$가 $H(\mathbb{N})$보다 짧을 때이고, (2)에 의해 이것은 정확히 $H(X)_{\prec \beta}$가 가산일 때이다. $H(\mathbb{N})$은 비가산이므로 무한집합이고 정렬집합이므로 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{N}| \le |H(\mathbb{N})| \le |X|$이다. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (2)에 의해 $j_{\mathbb{N},X}$의 상은 $|H(X)_{\prec \beta}| \le |\mathbb{N}|$인 $\beta \in H(X)$ 전체이고, 방금 보인 것에 의해 이것은 $H(X)_{\prec \eta}$이다. $H(\mathbb{N})$은 공집합이 아니고 (4)에 의해 최대 원소를 갖지 않으므로 다음 서수, 극한 서수, 상한의 (5)의 (ii)에 의해 $\eta$는 극한 서수이다.
:::

## 예시와 반례

:::example[자연수 위의 관계로 적은 가산 서수]
$\mathbb{N}$ 위의 정렬 순서마다 가산 서수가 하나씩 나옵니다. $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이고, 보통의 순서는 $\omega$를 줍니다. $1$을 맨 뒤로 보낸 순서 $2, 3, 4, \dots, 1$은 $\omega + 1$을 줍니다. 짝수 뒤에 홀수를 둔 순서 $2, 4, 6, \dots, 1, 3, 5, \dots$에서는 $1$ 앞의 원소 전체의 순서형이 $\omega$이고 그 뒤에도 원소가 있으므로 순서형이 $\omega$보다 큽니다. 이 정렬에는 최대 원소가 없어서 순서형은 극한 서수이고, $\omega + 1$보다도 큽니다($3$ 앞의 원소 전체의 순서형이 $\omega + 1$입니다).
:::

:::example[$2$로 나누어지는 횟수로 세운 자연수]
자연수 $m$을 $2$로 거듭 나눌 수 있는 횟수를 먼저 견주고, 횟수가 같으면 크기를 견주어 세웁니다. 그러면 줄은
$$
\begin{aligned}
&1, 3, 5, 7, \dots, \\
&2, 6, 10, 14, \dots, \\
&4, 12, 20, 28, \dots, \\
&8, 24, 40, 56, \dots
\end{aligned}
$$
의 첫째 줄, 둘째 줄, 셋째 줄, …을 차례로 이은 것입니다. $m = 2^{k-1}(2l - 1)$을 $(k, l)$로 보내는 함수가 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 역함수이고, 이 순서는 $\mathbb{N} \times \mathbb{N}$의 사전식 순서를 이 전단사로 당겨 온 것이므로 정렬 순서입니다. $2, 4, 8, 16, \dots$이 모두 극한 원소이므로 극한 원소가 많아야 하나인 앞 예시의 세 정렬과는 순서형이 다릅니다. 모두 $\mathbb{N}$ 위의 정렬이므로 순서형은 가산 서수입니다.
:::

:::counterexample[맨 뒤에 점을 붙인 비가산 정렬집합]
(3)에서 "모든 $W_{\prec w}$가 가산"이라는 조건은 뺄 수 없습니다. $H(\mathbb{N})$ 뒤에 원소 하나를 이어 붙인 정렬집합 $U$는 비가산이지만, 최대 원소 앞의 원소 전체가 $H(\mathbb{N})$과 순서동형이어서 비가산입니다. $U$에는 최대 원소가 있고 $H(\mathbb{N})$에는 없으므로 둘은 순서동형이 아닙니다.
:::

## 확인 질문

:::check[가산 서수 $\alpha$보다 큰 가산 서수는 몇 개 있는가?]
비가산으로 많습니다. $C = \{\beta \in H(\mathbb{N}) : \alpha \prec \beta\}$가 가산이라면, $H(\mathbb{N})_{\prec \alpha} \cup \{\alpha\} = H(\mathbb{N})_{\prec \alpha + 1}$도 (4)와 (2)에 의해 가산이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (5)에 의해 두 가산집합의 합집합 $H(\mathbb{N})$이 가산이 되어 (1)에 어긋납니다. 어느 가산 서수 앞에도 가산 개만 있고 뒤에는 늘 비가산으로 많이 남습니다.
:::

:::check[$H(\mathbb{N})$의 순서형을 $\operatorname{ot}_{\mathbb{N}}(H(\mathbb{N}))$으로 쓸 수 있는가?]
쓸 수 없습니다. $|H(\mathbb{N})| \le |\mathbb{N}|$이 아니므로 정해지지 않습니다. $H(\mathbb{N})$의 순서형을 말하려면 (6)처럼 $H(\mathbb{N})$이 단사로 들어가는 집합 $X$를 잡아야 합니다. $X = H(\mathbb{N})$으로 잡아도 됩니다.
:::
