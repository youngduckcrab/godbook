---
title: 알레프
title_en: "Aleph Numbers"
aliases: [알레프 수, ℵ₀, ℵ₁, aleph number, alephs]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "X 의 무한 기수를 작은 것부터 서수로 번호 매긴 것이 알레프이다. 번호 매기기가 순서동형사상이고 X 를 키워도 번호가 바뀌지 않는다는 것, 다음 번호가 다음 기수이고 극한 번호에서는 상한이라는 것, 모든 정수 n ≥ 0 에 대하여 ℵ_n 을 담은 H(Y) 가 있다는 것을 증명한다."
requires: [order-type-in-a-hartogs-set, initial-ordinals, next-cardinal-after-a-well-orderable-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, nested-hartogs-sets, countably-infinite-set, normal-functions-on-well-ordered-sets, comparison-of-well-ordered-sets, order-preserving-map, subset-of-finite-set, strictly-order-preserving-maps-on-well-ordered-sets, countable-ordinals]
sources:
  - ref: open-logic-project-text
    loc: "The Continuum Hypothesis 절의 알레프의 정의와 이어지는 두 명제, content/set-theory/card-arithmetic/ch.tex:18–81"
    checked: original
    note: "출처는 모든 서수 위의 초한 재귀로 알레프를 정한다. ω 에서 시작해 다음 번호에서는 다음 기수, 극한 번호에서는 합집합을 잡는다. 여기서는 H(X) 안의 무한 기수에 순서형으로 번호를 매기는 것을 정의로 하고, 출처의 세 규칙을 (3), (4), (5)로 증명한다. 둘째 명제(64–81)는 무한 기수마다 ℵ_γ 인 γ 가 하나뿐이라는 것이고 (1)에 해당한다."
  - ref: mathlib4-set-theory
    loc: "le_omega_self, omega_zero, isNormal_omega, range_omega, succ_aleph, isNormal_aleph, aleph_limit, range_aleph, lt_aleph_one_iff, SetTheory/Cardinal/Aleph.lean:236–260, 446, 462–465, 507, 528"
    checked: original
    note: "출처도 무한한 초기 서수를 순서대로 세는 함수로 ω_o 를 정한다. 번호가 기수보다 크지 않다는 것, 0 번이 ω 라는 것, 정규함수라는 것, 다음 번호가 다음 기수라는 것이 차례로 (6), (3), (5), (4)에 대응한다. range_omega 와 range_aleph 는 (1)에, lt_aleph_one_iff 는 (7)의 (i)에 대응한다."
  - ref: stacks-project-sets
    loc: "Cardinality 절(태그 000D), sets.tex:155–162"
    checked: original
    note: "출처는 첫 무한 기수 ω 를 ℵ₀ 로 쓰고, ℵ₁ 을 ℵ₀ 의 다음 기수로 정하며 ℵ₁ = ω₁ 이라고 적는다. (7)의 (i)이 그 등식에 대응한다."
  - ref: open-logic-project-text
    loc: "ℵ-Fixed Points 절, alephfixed 와 그 증명, content/set-theory/card-arithmetic/fix.tex:13–46"
    checked: original
    note: "출처는 κ = ℵ_κ 인 기수 κ 가 있음을 알레프를 되풀이한 값들의 합집합으로 증명한다. (6)의 α 와 ℵ_α 의 비교에서 등호가 성립하는 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 집합이라 하자. $X$의 서수, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $X$의 무한 기수와 $\operatorname{card}_X(A)$는 [[initial-ordinals|초기 서수와 기수]], 다음 기수 $\kappa^{+}$는 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (4)의 것이다. $\alpha + 1$, 극한 서수, 상한은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], $\omega$와 $n_X$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. $X$의 무한 기수 전체의 집합을 $\operatorname{Inf}(X)$로 쓰고 $H(X)$의 순서를 제한한 순서를 준다.

**알레프.** $\kappa \in \operatorname{Inf}(X)$이면 $\operatorname{Inf}(X)_{\prec \kappa} \subseteq H(X)_{\prec \kappa}$이므로 $\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa})$가 정해진다. $\alpha \in H(X)$에 대하여 $\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa}) = \alpha$인 $\kappa \in \operatorname{Inf}(X)$는 많아야 하나이다. 그런 $\kappa$가 있으면 "$\aleph_\alpha$가 $H(X)$에 있다"고 하고 그 $\kappa$를 $\aleph_\alpha$(aleph $\alpha$, **알레프**)로 쓴다. 곧 $\aleph_\alpha$는 자기보다 작은 무한 기수들의 순서형이 $\alpha$인 무한 기수이다. $\aleph_\alpha$가 $H(X)$에 있는 $\alpha \in H(X)$ 전체의 집합을 $D_X$로 쓴다.

다음이 성립한다.

1. (무한 기수에 번호 매기기) $D_X$는 $H(X)$의 시작 마디이고, $\alpha$에 $\aleph_\alpha$를 대응시키는 함수는 $D_X$에서 $\operatorname{Inf}(X)$로의 순서동형사상이다. 따라서 $X$의 무한 기수는 저마다 정확히 하나의 $\alpha \in H(X)$에 대하여 $\aleph_\alpha$이다. $A$가 정렬할 수 있는 무한집합이고 $|A| \le |X|$이면 $\operatorname{card}_X(A) = \aleph_\alpha$인 $\alpha \in H(X)$가 정확히 하나 있다.
2. (집합을 키워도 같은 번호) $|X| \le |Y|$이고 $j = j_{X,Y}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수라 하자.
   - (i) $\alpha \in D_X$이면 $j(\alpha) \in D_Y$이고 $\aleph_{j(\alpha)} = j(\aleph_\alpha)$이다.
   - (ii) $\beta \in D_Y$이고 $|H(Y)_{\prec \aleph_\beta}| \le |X|$이면 $\beta = j(\alpha)$인 $\alpha \in D_X$가 있다.

   따라서 $\alpha$와 $j(\alpha)$를 같은 글자로 쓰는 약속 아래에서 $\aleph_\alpha$는 $X$에서 말하나 $Y$에서 말하나 같은 서수이다.
3. ($\aleph_0$) $0 \in D_X$인 것은 정확히 $|\mathbb{N}| \le |X|$일 때이고, 그때 $\aleph_0 = \omega$이다. $|\mathbb{N}| \le |X|$이고 $A$가 정렬할 수 있는 집합이며 $|A| \le |X|$이면, $\operatorname{card}_X(A) = \aleph_0$인 것은 정확히 [[countably-infinite-set|가산 무한 집합]]의 줄임 표기로 $|A| = \aleph_0$일 때, 곧 $A$가 가산 무한일 때이다. 그 줄임 표기의 $\aleph_0$는 대상이 아니고, 이 항목의 $\aleph_0$는 $H(X)$의 원소이다. $0$이 아닌 $\alpha$에 대하여 $|A| = \aleph_\alpha$라는 표기는 쓰지 않고 $\operatorname{card}_X(A) = \aleph_\alpha$로 쓴다.
4. (다음 번호는 다음 기수) $\alpha \in D_X$라 하자.
   - (i) $\alpha + 1 \in D_X$인 것은 정확히 $\aleph_\alpha$의 다음 기수가 $H(X)$에 있을 때이고, 그때 $\aleph_{\alpha + 1} = (\aleph_\alpha)^{+}$이다.
   - (ii) $V = H(X)_{\prec \aleph_\alpha}$라 하자. $|X| \le |Y|$이고 $|H(V)| \le |Y|$이면 $\aleph_{\alpha + 1}$이 $H(Y)$에 있고, $\aleph_{\alpha + 1} = \operatorname{ot}_Y(H(V))$이며 $|H(Y)_{\prec \aleph_{\alpha + 1}}| = |H(V)|$이다. $X$를 정렬할 수 있으면 $Y = H(X)$로 둘 수 있다.
5. (극한 번호)
   - (i) $\lambda \in D_X$가 극한 서수이면 $\aleph_\lambda = \sup \{\aleph_\alpha : \alpha \prec \lambda\}$이다. 따라서 $\alpha$에 $\aleph_\alpha$를 대응시키는 함수는 $D_X$에서 $H(X)$로의 [[normal-functions-on-well-ordered-sets|정규함수]]이다.
   - (ii) $\lambda \in H(X)$가 극한 서수이고 $\alpha \prec \lambda$인 모든 $\alpha$가 $D_X$에 속하며 $\{\aleph_\alpha : \alpha \prec \lambda\}$가 $H(X)$에서 위로 유계이면 $\lambda \in D_X$이다.
6. (번호는 기수보다 크지 않다) $\alpha \in D_X$이면 $\alpha \preceq \aleph_\alpha$이고 $\aleph_\alpha$는 극한 서수이다.
7. (유한한 번호)
   - (i) $|H(\mathbb{N})| \le |Y|$이면 $\aleph_1$이 $H(Y)$에 있고 $\aleph_1 = \operatorname{ot}_Y(H(\mathbb{N}))$이며, $\beta \in H(Y)$가 $\beta \prec \aleph_1$인 것은 정확히 $H(Y)_{\prec \beta}$가 가산일 때이다. 또 $A$가 정렬할 수 있는 집합이고 $|A| \le |Y|$이면, $A$가 비가산인 것은 정확히 $\aleph_1 \preceq \operatorname{card}_Y(A)$일 때이다.
   - (ii) $0$ 이상인 모든 정수 $n$에 대하여, $\aleph_n$이 $H(Y)$에 있는 정렬할 수 있는 집합 $Y$가 있다. 여기서 첨자 $n$은 유한 서수 $n_Y$이다.
:::

:::english
Let $X$ be a set. The ordinals of $X$, $\operatorname{ot}_X$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals; infinite cardinals and $\operatorname{card}_X(A)$ are as in the entry on initial ordinals; the successor cardinal $\kappa^{+}$ is that of (4) of the entry on the very next size; $\alpha + 1$, limit ordinals, suprema, $\omega$ and $n_X$ are as before. The set of all infinite cardinals of $X$ is written $\operatorname{Inf}(X)$ and carries the restriction of the order of $H(X)$.

**Alephs.** If $\kappa \in \operatorname{Inf}(X)$, then $\operatorname{Inf}(X)_{\prec \kappa} \subseteq H(X)_{\prec \kappa}$, so $\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa})$ is defined. For $\alpha \in H(X)$ there is at most one $\kappa \in \operatorname{Inf}(X)$ with $\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa}) = \alpha$. If there is one, we say that "$\aleph_\alpha$ exists in $H(X)$" and write $\aleph_\alpha$ (**aleph** $\alpha$) for this $\kappa$. Thus $\aleph_\alpha$ is the infinite cardinal for which the infinite cardinals below it have order type $\alpha$. The set of all $\alpha \in H(X)$ such that $\aleph_\alpha$ exists in $H(X)$ is written $D_X$.

The following hold.

1. (Numbering the infinite cardinals) $D_X$ is an initial segment of $H(X)$, and $\alpha$ going to $\aleph_\alpha$ is an order isomorphism from $D_X$ onto $\operatorname{Inf}(X)$. Hence each infinite cardinal of $X$ is $\aleph_\alpha$ for exactly one $\alpha \in H(X)$. If $A$ is an infinite well-orderable set with $|A| \le |X|$, then $\operatorname{card}_X(A) = \aleph_\alpha$ for exactly one $\alpha \in H(X)$.
2. (The same number in a larger set) Let $|X| \le |Y|$ and let $j = j_{X,Y}$ be the map of the entry on enlarging the set.
   - (i) If $\alpha \in D_X$, then $j(\alpha) \in D_Y$ and $\aleph_{j(\alpha)} = j(\aleph_\alpha)$.
   - (ii) If $\beta \in D_Y$ and $|H(Y)_{\prec \aleph_\beta}| \le |X|$, then $\beta = j(\alpha)$ for some $\alpha \in D_X$.

   Hence, under the convention of writing $\alpha$ and $j(\alpha)$ with the same letter, $\aleph_\alpha$ is the same ordinal whether read in $X$ or in $Y$.
3. ($\aleph_0$) $0 \in D_X$ exactly when $|\mathbb{N}| \le |X|$, and then $\aleph_0 = \omega$. If $|\mathbb{N}| \le |X|$ and $A$ is a well-orderable set with $|A| \le |X|$, then $\operatorname{card}_X(A) = \aleph_0$ exactly when $|A| = \aleph_0$ in the abbreviation of the entry on countably infinite sets, that is, when $A$ is countably infinite. In that abbreviation $\aleph_0$ is not an object, whereas here $\aleph_0$ is an element of $H(X)$. For $\alpha$ other than $0$ we do not write $|A| = \aleph_\alpha$; we write $\operatorname{card}_X(A) = \aleph_\alpha$.
4. (The next number is the next cardinal) Let $\alpha \in D_X$.
   - (i) $\alpha + 1 \in D_X$ exactly when $\aleph_\alpha$ has a successor cardinal in $H(X)$, and then $\aleph_{\alpha + 1} = (\aleph_\alpha)^{+}$.
   - (ii) Let $V = H(X)_{\prec \aleph_\alpha}$. If $|X| \le |Y|$ and $|H(V)| \le |Y|$, then $\aleph_{\alpha + 1}$ exists in $H(Y)$, $\aleph_{\alpha + 1} = \operatorname{ot}_Y(H(V))$ and $|H(Y)_{\prec \aleph_{\alpha + 1}}| = |H(V)|$. If $X$ is well-orderable, one may take $Y = H(X)$.
5. (Limit numbers)
   - (i) If $\lambda \in D_X$ is a limit ordinal, then $\aleph_\lambda = \sup \{\aleph_\alpha : \alpha \prec \lambda\}$. Hence $\alpha$ going to $\aleph_\alpha$ is a normal function from $D_X$ to $H(X)$.
   - (ii) If $\lambda \in H(X)$ is a limit ordinal, every $\alpha \prec \lambda$ belongs to $D_X$, and $\{\aleph_\alpha : \alpha \prec \lambda\}$ is bounded above in $H(X)$, then $\lambda \in D_X$.
6. (The number does not exceed the cardinal) If $\alpha \in D_X$, then $\alpha \preceq \aleph_\alpha$, and $\aleph_\alpha$ is a limit ordinal.
7. (Finite numbers)
   - (i) If $|H(\mathbb{N})| \le |Y|$, then $\aleph_1$ exists in $H(Y)$ and $\aleph_1 = \operatorname{ot}_Y(H(\mathbb{N}))$, and for $\beta \in H(Y)$ we have $\beta \prec \aleph_1$ exactly when $H(Y)_{\prec \beta}$ is countable. Moreover, if $A$ is a well-orderable set with $|A| \le |Y|$, then $A$ is uncountable exactly when $\aleph_1 \preceq \operatorname{card}_Y(A)$.
   - (ii) For every integer $n \ge 0$ there is a well-orderable set $Y$ such that $\aleph_n$ exists in $H(Y)$. Here the index $n$ is the finite ordinal $n_Y$.
:::

## 직관

$H(X)$ 안의 무한 기수들만 골라 작은 것부터 세우면 다시 정렬집합이 됩니다. 정렬집합의 원소에는 서수로 번호를 붙일 수 있습니다. 어떤 무한 기수 앞에 무한 기수가 하나도 없으면 $0$번, 하나만 있으면 $1$번이고, 앞에 선 무한 기수들의 순서형이 $\alpha$이면 $\alpha$번입니다. $\alpha$번 무한 기수가 $\aleph_\alpha$입니다.

$$
\begin{aligned}
&0,\ 1,\ 2,\ \dots,\ \aleph_0 = \omega,\ \omega + 1,\ \dots, \\
&\aleph_1,\ \aleph_1 + 1,\ \dots,\ \aleph_2,\ \dots
\end{aligned}
$$

이 줄에서 $\aleph_0$과 $\aleph_1$ 사이에 있는 서수들은 앞에 선 서수가 가산 무한 개인 서수들입니다. 크기로 보면 아무 일도 일어나지 않는 긴 구간이고, 크기가 커지는 자리마다 알레프가 하나씩 서 있습니다.

번호 매기기는 두 규칙을 따릅니다. 번호가 $1$ 커지면 바로 다음 기수로 가고, 극한 번호에서는 그때까지의 기수들의 상한으로 갑니다. 흔히는 이 두 규칙으로 모든 서수에 대하여 알레프를 정합니다. 여기서는 $H(X)$ 안에 이미 있는 무한 기수들에 번호를 붙이는 쪽을 정의로 삼았고, 두 규칙은 (4)와 (5)에서 증명합니다. 그래서 $\aleph_\alpha$를 쓸 때에는 그것이 어느 $H(X)$에 있는지를 먼저 확인합니다.

## 증명

:::idea
무한 기수 $\kappa$에 $\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa})$를 짝지은 함수는 엄격하게 순서를 지키고 상이 시작 마디입니다. (1)이 이것이고, 나머지는 이 순서동형사상으로 $\operatorname{Inf}(X)$의 최소 원소, 다음 원소, 상한을 번호 쪽에서 읽은 것입니다. (7)의 (ii)는 $Y$를 $H(Y)$로 바꿀 때마다 알레프가 하나씩 더 생긴다는 것입니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "키움 (n)"은 [[nested-hartogs-sets|집합을 키울 때의 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "다음 크기 (n)"은 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 번호이다. $\alpha \in H(X)$에 대하여 $S_\alpha = H(X)_{\prec \alpha}$로, $\kappa \in \operatorname{Inf}(X)$에 대하여 $t(\kappa) = \operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa})$로 쓴다. $\kappa$가 $X$의 무한 기수이고 $\mu$가 $\kappa \preceq \mu$인 $X$의 기수이면, $S_\kappa \subseteq S_\mu$이므로 $\mu$도 무한 기수이다.

**정의가 뜻을 갖는다는 것.** $\operatorname{Inf}(X)$는 정렬집합 $H(X)$의 부분집합이므로 정렬집합이다. $\kappa \in \operatorname{Inf}(X)$이면 $|\operatorname{Inf}(X)_{\prec \kappa}| \le |S_\kappa| \le |X|$이므로 $t(\kappa)$가 정해진다. $\kappa, \kappa' \in \operatorname{Inf}(X)$이고 $\kappa \prec \kappa'$이면 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (4)의 (v)에 의해 $\operatorname{Inf}(X)_{\prec \kappa}$는 $\operatorname{Inf}(X)_{\prec \kappa'}$보다 짧고, 순서형 (2)에 의해 $t(\kappa) \prec t(\kappa')$이다. 따라서 $t$는 엄격하게 순서를 지키는 함수이고, $t(\kappa) = \alpha$인 $\kappa$는 많아야 하나이다.

**1의 증명.** $D_X$는 $t$의 상이고, $\alpha$에 $\aleph_\alpha$를 대응시키는 함수는 $t : \operatorname{Inf}(X) \to D_X$의 역함수이다. $t$는 전순서집합에서 가는 엄격하게 순서를 지키는 함수이므로 $D_X$로의 순서동형사상이고([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (1)의 (iii)), 그 역함수도 순서동형사상이다. $D_X$가 시작 마디임을 보이자. $\beta \prec t(\kappa)$라 하자. $W = \operatorname{Inf}(X)_{\prec \kappa}$에 순서형 (4)를 쓰면 $\operatorname{ot}_X(W_{\prec \mu}) = \beta$인 $\mu \in W$가 있고, $W_{\prec \mu} = \operatorname{Inf}(X)_{\prec \mu}$이므로 $\beta = t(\mu) \in D_X$이다. $A$가 정렬할 수 있는 무한집합이고 $|A| \le |X|$이면 기수 (1)에 의해 $\operatorname{card}_X(A)$는 기수이고 그 앞의 서수들은 $A$와 크기가 같으므로 무한집합이다. 곧 $\operatorname{card}_X(A) \in \operatorname{Inf}(X)$이다.

**2의 증명.** $\kappa \in \operatorname{Inf}(X)$라 하자. 먼저
$$
j\bigl(\operatorname{Inf}(X)_{\prec \kappa}\bigr) = \operatorname{Inf}(Y)_{\prec j(\kappa)}
$$
임을 보인다. $j$는 엄격하게 순서를 지키고 기수 (7)의 (i)에 의해 무한 기수를 무한 기수로 보내므로 왼쪽은 오른쪽에 포함된다. $\mu \in \operatorname{Inf}(Y)$이고 $\mu \prec j(\kappa)$라 하자. 키움 (2)에 의해 $\mu = j(\kappa')$인 $\kappa' \prec \kappa$가 있고, 기수 (7)의 (i)에 의해 $\kappa' \in \operatorname{Inf}(X)$이다.

따라서 $j$는 $\operatorname{Inf}(X)_{\prec \kappa}$에서 $\operatorname{Inf}(Y)_{\prec j(\kappa)}$로의 순서동형사상을 주고, 키움 (1)에 의해
$$
\begin{aligned}
&\operatorname{ot}_Y\bigl(\operatorname{Inf}(Y)_{\prec j(\kappa)}\bigr) \\
&\quad = \operatorname{ot}_Y\bigl(\operatorname{Inf}(X)_{\prec \kappa}\bigr) \\
&\quad = j\bigl(\operatorname{ot}_X(\operatorname{Inf}(X)_{\prec \kappa})\bigr)
\end{aligned}
$$
이다. (i)은 여기서 $\kappa = \aleph_\alpha$로 둔 것이다. (ii) $\mu = \aleph_\beta \in \operatorname{Inf}(Y)$이고 $|H(Y)_{\prec \mu}| \le |X|$이면 기수 (7)의 (iii)과 (i)에 의해 $\mu = j(\kappa)$인 $\kappa \in \operatorname{Inf}(X)$가 있다. $\kappa = \aleph_\alpha$라 하면 (i)에 의해 $\aleph_{j(\alpha)} = j(\aleph_\alpha) = \aleph_\beta$이므로 $\beta = j(\alpha)$이다.

**3의 증명.** $D_X$는 $H(X)$의 시작 마디이므로 $0 \in D_X$인 것은 정확히 $D_X \ne \emptyset$, 곧 $\operatorname{Inf}(X) \ne \emptyset$일 때이다. 기수 (5)의 (ii)에 의해 이것은 정확히 $|\mathbb{N}| \le |X|$일 때이고, 그때 $\operatorname{Inf}(X)$의 최소 원소는 $\omega$이다. $\operatorname{Inf}(X)_{\prec \omega} = \emptyset$이므로 $t(\omega) = 0$이고 $\aleph_0 = \omega$이다. 셋째 문장은 기수 (5)의 (iii)이다.

**4의 증명.** (i) $S_{\aleph_\alpha}$는 무한집합이고 $|S_{\aleph_\alpha}| \le |X|$이므로 $X$는 무한집합이다. 유한집합으로의 단사가 있는 집합은 유한집합이기 때문이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 상한 (4)에 의해 $\alpha + 1 \in H(X)$가 있다. $\aleph_\alpha$보다 큰 $X$의 기수는 모두 무한 기수이므로 어떤 $\beta \in D_X$에 대한 $\aleph_\beta$이고, (1)에 의해 $\aleph_\alpha \prec \aleph_\beta$인 것은 정확히 $\alpha \prec \beta$, 곧 $\alpha + 1 \preceq \beta$일 때이다. 따라서 $\aleph_\alpha$보다 큰 기수가 있으면 $D_X$가 시작 마디이므로 $\alpha + 1 \in D_X$이고, 그런 기수 가운데 가장 작은 것은 $\aleph_{\alpha + 1}$이다. 거꾸로 $\alpha + 1 \in D_X$이면 $\aleph_{\alpha + 1}$이 $\aleph_\alpha$보다 큰 기수이다.

(ii) $j = j_{X,Y}$라 하자. 기수 (2)에 의해 $\aleph_\alpha = \operatorname{card}_X(V)$이고, 기수 (7)의 (ii)와 (2)에 의해 $\operatorname{card}_Y(V) = j(\aleph_\alpha) = \aleph_{j(\alpha)}$이다. 다음 크기 (4)의 (i)에 의해 $H(Y)$에 $\aleph_{j(\alpha)}$의 다음 기수가 있고 그것은 $\operatorname{ot}_Y(H(V))$이며 그 앞의 서수들은 $H(V)$와 크기가 같다. $Y$에서 (i)을 쓰면 이 기수가 $\aleph_{j(\alpha) + 1}$이고, 키움 (6)의 (i)에 의해 $j(\alpha) + 1 = j(\alpha + 1)$이므로 $\alpha$와 $j(\alpha)$를 같은 글자로 쓰면 $\aleph_{\alpha + 1}$이다.

$X$를 정렬할 수 있고 $Y = H(X)$라 하자. 다음 크기 (1)에 의해 $|X| \le |H(X)|$이다. $|V| \le |X|$이고 $j_{V,X} : H(V) \to H(X)$는 단사이므로 $|H(V)| \le |H(X)|$이다.

**5의 증명.** (i) $A = \{\aleph_\alpha : \alpha \prec \lambda\}$라 하자. (1)에 의해 $\alpha \prec \lambda$이면 $\alpha \in D_X$이고 $\aleph_\alpha \prec \aleph_\lambda$이다. 따라서 $A$는 위로 유계이고 $s = \sup A$는 $s \preceq \aleph_\lambda$이다. $\lambda \ne 0$이므로 $\aleph_0 \preceq s$이고, 기수 (8)에 의해 $s$는 기수이므로 $s$는 무한 기수이다. $s = \aleph_\beta$라 하면 $\beta \preceq \lambda$이다. $\beta \prec \lambda$이면 상한 (2)에 의해 $\beta + 1 \prec \lambda$이고 $\aleph_\beta \prec \aleph_{\beta + 1} \preceq s = \aleph_\beta$가 되어 모순이다. 따라서 $\beta = \lambda$이고 $s = \aleph_\lambda$이다.

$D_X$는 정렬집합이고, $D_X$가 $H(X)$의 시작 마디이므로 $\lambda \in D_X$보다 작은 $D_X$의 원소 전체는 $S_\lambda$이다. 따라서 $D_X$의 극한 원소는 $D_X$에 속하는 극한 서수이다. (1)에 의해 $\alpha$에 $\aleph_\alpha$를 대응시키는 함수는 엄격하게 순서를 지키므로, 방금 보인 등식에 의해 정규함수이다.

(ii) $s = \sup \{\aleph_\alpha : \alpha \prec \lambda\}$라 하자. (i)에서처럼 $s$는 무한 기수이므로 $s = \aleph_\mu$인 $\mu \in D_X$가 있다. $\alpha \prec \lambda$이면 $\alpha + 1 \prec \lambda$이고 $\aleph_\alpha \prec \aleph_{\alpha + 1} \preceq \aleph_\mu$이므로 $\alpha \prec \mu$이다. $\mu \prec \lambda$이면 $\mu \prec \mu$가 되므로 $\lambda \preceq \mu$이다. $D_X$는 시작 마디이므로 $\lambda \in D_X$이다.

**6의 증명.** $D_X$는 정렬집합 $H(X)$의 시작 마디이고 $\alpha$에 $\aleph_\alpha$를 대응시키는 함수는 $D_X$에서 $H(X)$로의 엄격하게 순서를 지키는 함수이다. [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합에서 엄격하게 순서를 지키는 함수]]의 (1)에 의해 $\alpha \preceq \aleph_\alpha$이다. $\aleph_\alpha$는 무한 기수이므로 기수 (6)에 의해 극한 서수이다.

**7의 증명.** (i) 다음 크기 (1)에 의해 $|\mathbb{N}| \le |H(\mathbb{N})| \le |Y|$이므로 (3)에 의해 $\aleph_0 = \omega$가 $H(Y)$에 있다. 다음 크기 (6)에 의해 $\omega^{+} = \operatorname{ot}_Y(H(\mathbb{N}))$이 $H(Y)$에 있고, 유한 (2)에 의해 $0 + 1 = 1_Y$이므로 (4)의 (i)에 의해 $\aleph_1 = \omega^{+}$이다. $\beta$에 관한 문장은 [[countable-ordinals|가산 서수 전체의 집합]]의 (6)이다. 순서형 (4)에 의해 $|H(Y)_{\prec \aleph_1}| = |H(\mathbb{N})|$이고 $\aleph_1$은 기수이므로, 기수 (2)와 (3)의 (i)에 의해 $\operatorname{card}_Y(H(\mathbb{N})) = \aleph_1$이다. 다음 크기 (6)에 의해 $A$가 비가산인 것은 정확히 $|H(\mathbb{N})| \le |A|$일 때이고, 기수 (3)의 (ii)에 의해 이것은 정확히 $\aleph_1 \preceq \operatorname{card}_Y(A)$일 때이다.

(ii) $n$에 대한 귀납법으로 보인다. $n = 0$이면 (3)에 의해 $Y = \mathbb{N}$으로 둔다. $Y$를 정렬할 수 있고 $\aleph_n$이 $H(Y)$에 있다고 하자. (4)의 (ii)에서 $X$와 $Y$를 각각 $Y$와 $H(Y)$로 두면, $\alpha = n_Y$에 대한 $\aleph_{\alpha + 1}$이 $H(H(Y))$에 있다. 유한 (2)와 (5)에 의해 이 첨자는 유한 서수 $(n + 1)_{H(Y)}$이다. $H(Y)$는 정렬집합이다.
:::

## 예시와 반례

:::example[$H(\mathbb{N})$으로 키우면 알레프가 둘이다]
$X = \mathbb{N}$이면 $\mathbb{N}$의 무한 기수는 $\omega$뿐이므로 $D_{\mathbb{N}} = \{0\}$입니다. 실제로 $\kappa$가 $\mathbb{N}$의 기수이면 $\kappa \preceq \operatorname{card}_{\mathbb{N}}(\mathbb{N}) = \omega$입니다.

$X = H(\mathbb{N})$이라 합시다. (7)의 (i)에 의해 $\aleph_1$이 $H(X)$에 있고 $\aleph_1 = \operatorname{card}_X(X)$입니다. $X$를 정렬할 수 있으므로 이것이 $X$의 가장 큰 기수이고, $D_X = \{0, 1\}$입니다. 한 번 더 키운 $H(H(\mathbb{N}))$에서는 $\aleph_2$가 더해집니다.
:::

:::counterexample[알레프가 하나도 없는 경우]
$X$가 유한집합이면 $H(X)$의 서수 앞에는 서수가 유한 개뿐이므로 $\operatorname{Inf}(X) = \emptyset$이고 $D_X = \emptyset$입니다. (1)은 이때 공집합에서 공집합으로의 순서동형사상을 말합니다. $H(X)$에 $0$과 $1$이 있어도 $\aleph_0$과 $\aleph_1$은 없습니다. 첨자가 있다는 것과 그 첨자의 알레프가 있다는 것은 다릅니다.
:::

:::counterexample[$\aleph_1$보다 작은 무한 서수가 기수가 아닌 경우]
$X = H(\mathbb{N})$에서 $\omega + 1$은 $\aleph_0 \prec \omega + 1 \prec \aleph_1$인 서수이지만 알레프가 아닙니다. $\aleph_0$의 다음 서수와 $\aleph_0$의 다음 기수를 섞으면 (4)의 (i)을 $\aleph_1 = \aleph_0 + 1$로 잘못 읽게 됩니다. $+ 1$은 첨자에 붙습니다.
:::

## 확인 질문

:::check[$H(X)$에 $\aleph_3$이 있으면 $\aleph_2$도 있는가?]
있습니다. (1)에 의해 $D_X$는 $H(X)$의 시작 마디이므로 $3 \in D_X$이면 $2 \in D_X$입니다. $\aleph_3$보다 작은 무한 기수들의 순서형이 $3$이므로 그런 기수가 셋 있고, 그것이 $\aleph_0$, $\aleph_1$, $\aleph_2$입니다.
:::

:::check[(5)의 (ii)에서 "위로 유계"라는 가정은 왜 필요한가?]
$H(X)$에서 상한을 잡기 위해서입니다. $H(X)$의 부분집합이 상한을 갖는 것은 정확히 위로 유계일 때입니다. 이 항목은 모든 $n$에 대한 $\aleph_n$이 한 $H(X)$ 안에 위로 유계로 들어 있는 $X$가 있는지를 다루지 않습니다. (7)의 (ii)의 $Y$는 $n$마다 다르게 잡은 것입니다.
:::
