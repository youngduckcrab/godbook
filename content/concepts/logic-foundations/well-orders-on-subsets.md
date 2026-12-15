---
title: 부분집합 위의 정렬 전체
title_en: Well-Orders on Subsets of a Set
aliases: [부분집합 위의 정렬, 같은 순서형, 순서형의 집합, 하르톡스 집합, well-orders on subsets, same order type, Hartogs set]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: intro
proof: full
summary: "집합 X 의 부분집합 S 와 S 위의 정렬 순서 R 의 쌍 (S, R) 전체의 집합 𝒲(X) 를 분리 공리로 정하고, 그 위의 \"같은 순서형\"(순서동형)이 동치관계임을 보여 동치류 전체의 집합 H(X) 를 정의하며, \"짧다\"로 H(X) 에 준 관계가 대표에 기대지 않는 전순서임을 증명한다."
requires: [set, subset, set-operations, cartesian-product, power-set, finite-set, number-of-elements-is-unique, relation, function, injective-surjective-bijective, image-and-preimage, inverse-function, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, equivalence-classes-form-a-partition, partition, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, comparison-of-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Comparability and Hartogs' Lemma 절, Lemma HartogsLemma 의 증명, content/set-theory/choice/hartogs.tex:16–35"
    checked: original
    note: "출처는 B ⊆ A 이고 R ⊆ B² 이면 ⟨B, R⟩ ⊆ V_{rank(A)+4} 라는 것을 근거로, 분리 공리로 C = {⟨B, R⟩ ∈ V_{rank(A)+5} : B ⊆ A 이고 ⟨B, R⟩ 은 정렬} 을 정하고(hartogs.tex:17–24), 치환 공리로 C 의 원소들의 순서형(서수) 전체의 집합 α 를 만든다(25–29). 이 항목의 𝒲(X) 는 같은 쌍들을 계층 V_α 대신 𝒫(X) × 𝒫(X × X) 안에서 분리로 모은 것이고, H(X) 는 순서형을 서수로 대표하는 대신 '같은 순서형'의 동치류로 모은 것이다. 출처가 'β = ordtype(B, R) for some B ⊆ R' 라고 적은 곳(32–33)은 C 의 정의(22)에 비추어 B ⊆ A 를 뜻한다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. OL 오식 세 곳 원문 대조, 짝수 꺼내기 예와 |𝒲(X)|·|H(X)| 재계산."
added: 2026-12-15
---

:::statement
곱집합, 멱집합, 관계는 [[cartesian-product|곱집합]], [[power-set|멱집합]], [[relation|관계]]의 것이고, 정렬 순서와 정렬집합은 [[well-ordered-set|정렬집합]], 제한한 순서는 [[partial-order|부분순서와 전순서]]의 (4)의 것이며, 순서동형사상과 "순서동형이다"는 [[order-preserving-map|순서를 지키는 함수와 순서동형]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. 아래에서 $X$는 집합이다.

**부분집합 위의 정렬 전체.**

$$
\begin{aligned}
\mathcal{W}(X) = \{&(S, R) \in \mathscr{P}(X) \\
&\qquad \times \mathscr{P}(X \times X) : \\
&R \subseteq S \times S \text{ 이고 } R \text{는} \\
&S \text{ 위의 정렬 순서}\}
\end{aligned}
$$

로 쓴다. $(S, R) \in \mathcal{W}(X)$이면 $(S, R)$을 순서 $R$을 준 정렬집합으로 보고, $x, y \in S$에서 $(x, y) \in R$을 $x \preceq_R y$로, $R$의 엄격한 부분을 $\prec_R$로 쓴다. $T \subseteq S$에는 제한한 순서 $R \cap (T \times T)$를 준다. $a \in S$이면

$$
\begin{aligned}
&(S, R)_{\prec a} \\
&\quad = \bigl(S_{\prec_R a},\ R \cap (S_{\prec_R a} \times S_{\prec_R a})\bigr)
\end{aligned}
$$

로 쓴다. 여기서 $S_{\prec_R a} = \{x \in S : x \prec_R a\}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 기호이다.

**같은 순서형.** $p, q \in \mathcal{W}(X)$가 **같은 순서형**(same order type)이라는 것은 정확히 $p$와 $q$가 순서동형일 때이고, 이것을 $p \sim_X q$로 쓴다. 곧 $\sim_X$는 집합 $\mathcal{W}(X)$ 위의 관계

$$
\begin{aligned}
\{&(p, q) \in \mathcal{W}(X) \times \mathcal{W}(X) : \\
&p \text{와 } q \text{가 순서동형}\}
\end{aligned}
$$

이다. $p \in \mathcal{W}(X)$의 $\sim_X$에 대한 [[equivalence-class|동치류]]를 $[p]$로 쓰고, 동치류 전체의 집합을

$$
H(X) = \{[p] : p \in \mathcal{W}(X)\}
$$

로 쓴다. $H(X)$의 원소는 $\mathcal{W}(X)$의 부분집합이므로 $H(X) \subseteq \mathscr{P}(\mathcal{W}(X))$이다.

**$H(X)$ 위의 순서.** $\alpha, \beta \in H(X)$에 대하여 $\alpha \prec_H \beta$인 것은 정확히 $p$가 $q$보다 짧은 $p \in \alpha$와 $q \in \beta$가 있을 때이고, $\alpha \preceq_H \beta$인 것은 정확히 $\alpha \prec_H \beta$이거나 $\alpha = \beta$일 때이다. $X$가 분명하므로 $H$에 $X$를 붙이지 않는다.

다음이 성립한다.

1. ($\mathcal{W}(X)$의 원소)
   - (i) $(\emptyset, \emptyset) \in \mathcal{W}(X)$이다.
   - (ii) $(S, R) \in \mathcal{W}(X)$이고 $T \subseteq S$이면 $\bigl(T, R \cap (T \times T)\bigr) \in \mathcal{W}(X)$이다. 특히 $a \in S$이면 $(S, R)_{\prec a} \in \mathcal{W}(X)$이다.
2. (정렬집합을 옮겨 넣기) $(W, \preceq)$가 정렬집합이면, $(W, \preceq)$와 순서동형인 $p \in \mathcal{W}(X)$가 있는 것은 정확히 $W$에서 $X$로의 단사가 있을 때이다. 단사 $g : W \to X$가 있으면 $S = g(W)$와
   $$
   \begin{aligned}
   R_g = \{&(u, v) \in S \times S : \\
   &g^{-1}(u) \preceq g^{-1}(v)\}
   \end{aligned}
   $$
   에 대하여 $(S, R_g) \in \mathcal{W}(X)$이고 $g : W \to S$는 $(W, \preceq)$에서 $(S, R_g)$로의 순서동형사상이다. 여기서 $g^{-1}$은 전단사 $g : W \to S$의 역함수이다.
3. (같은 순서형) $\sim_X$는 $\mathcal{W}(X)$ 위의 [[equivalence-relation|동치관계]]이다. 따라서 $H(X)$는 $\mathcal{W}(X)$의 [[partition|분할]]이고, $p, q \in \mathcal{W}(X)$이면 $[p] = [q]$인 것은 정확히 $p \sim_X q$일 때이다. $\mathcal{W}(X) \ne \emptyset$이므로 $H(X) \ne \emptyset$이다.
4. (대표에 기대지 않는다) $\alpha, \beta \in H(X)$이고 $p, p' \in \alpha$, $q, q' \in \beta$이면, $p$가 $q$보다 짧은 것은 정확히 $p'$이 $q'$보다 짧을 때이다. 따라서 $p, q \in \mathcal{W}(X)$이면 $[p] \prec_H [q]$인 것은 정확히 $p$가 $q$보다 짧을 때이다.
5. ($H(X)$의 전순서) $\preceq_H$는 $H(X)$ 위의 전순서이고 그 엄격한 부분은 $\prec_H$이다. 곧 $\alpha, \beta, \gamma \in H(X)$이면 다음이 성립한다.
   - (i) $\alpha \prec_H \alpha$가 아니다.
   - (ii) $\alpha \prec_H \beta$이고 $\beta \prec_H \gamma$이면 $\alpha \prec_H \gamma$이다.
   - (iii) $\alpha \prec_H \beta$, $\alpha = \beta$, $\beta \prec_H \alpha$ 가운데 정확히 하나가 성립한다.
:::

:::english
Products, power sets and relations are as defined earlier; well-orders and well-ordered sets, restricted orders, order isomorphisms, "order-isomorphic" and "shorter" are as in the earlier entries. Let $X$ be a set.

**Well-orders on subsets.** Let $\mathcal{W}(X)$ be the set of $(S, R) \in \mathscr{P}(X) \times \mathscr{P}(X \times X)$ such that $R \subseteq S \times S$ and $R$ is a well-order on $S$. For $(S, R) \in \mathcal{W}(X)$ we regard $(S, R)$ as a well-ordered set, write $x \preceq_R y$ for $(x, y) \in R$ and $\prec_R$ for its strict part, and give $T \subseteq S$ the restricted order $R \cap (T \times T)$. For $a \in S$, $(S, R)_{\prec a} = (S_{\prec_R a}, R \cap (S_{\prec_R a} \times S_{\prec_R a}))$.

**Same order type.** $p, q \in \mathcal{W}(X)$ have the same order type, $p \sim_X q$, exactly when they are order-isomorphic; $\sim_X$ is a relation on the set $\mathcal{W}(X)$. Write $[p]$ for the equivalence class of $p$ and $H(X) = \{[p] : p \in \mathcal{W}(X)\} \subseteq \mathscr{P}(\mathcal{W}(X))$.

**The order on $H(X)$.** For $\alpha, \beta \in H(X)$, $\alpha \prec_H \beta$ exactly when some $p \in \alpha$ is shorter than some $q \in \beta$, and $\alpha \preceq_H \beta$ exactly when $\alpha \prec_H \beta$ or $\alpha = \beta$.

The following hold.

1. (Elements of $\mathcal{W}(X)$) (i) $(\emptyset, \emptyset) \in \mathcal{W}(X)$. (ii) If $(S, R) \in \mathcal{W}(X)$ and $T \subseteq S$ then $(T, R \cap (T \times T)) \in \mathcal{W}(X)$; in particular $(S, R)_{\prec a} \in \mathcal{W}(X)$ for $a \in S$.
2. (Transferring a well-ordered set) A well-ordered set $(W, \preceq)$ is order-isomorphic to some $p \in \mathcal{W}(X)$ exactly when there is an injection $W \to X$. If $g : W \to X$ is injective, $S = g(W)$ and $R_g = \{(u, v) \in S \times S : g^{-1}(u) \preceq g^{-1}(v)\}$, then $(S, R_g) \in \mathcal{W}(X)$ and $g : W \to S$ is an order isomorphism.
3. (Same order type) $\sim_X$ is an equivalence relation on $\mathcal{W}(X)$. Hence $H(X)$ is a partition of $\mathcal{W}(X)$, $[p] = [q]$ exactly when $p \sim_X q$, and $H(X) \ne \emptyset$.
4. (Independence of representatives) If $p, p' \in \alpha$ and $q, q' \in \beta$, then $p$ is shorter than $q$ exactly when $p'$ is shorter than $q'$. So $[p] \prec_H [q]$ exactly when $p$ is shorter than $q$.
5. (A total order) $\preceq_H$ is a total order on $H(X)$ with strict part $\prec_H$: (i) never $\alpha \prec_H \alpha$; (ii) $\alpha \prec_H \beta$ and $\beta \prec_H \gamma$ imply $\alpha \prec_H \gamma$; (iii) exactly one of $\alpha \prec_H \beta$, $\alpha = \beta$, $\beta \prec_H \alpha$ holds.
:::

## 직관

"모든 정렬집합"을 원소로 하는 집합은 이 사이트에서 만들지 않습니다. 그 대신 $X$의 부분집합 위에 놓인 정렬만 모읍니다. 이것은 이미 있는 집합 $\mathscr{P}(X) \times \mathscr{P}(X \times X)$ 안에서 조건 하나로 고르는 것이므로 분리 공리로 충분합니다. (2)에 의해 $X$에 단사로 들어가는 정렬집합은 모두 $\mathcal{W}(X)$의 어떤 원소와 모양이 같으므로, 모양만 따지면 $\mathcal{W}(X)$가 그런 정렬집합을 빠짐없이 대표합니다.

$\mathcal{W}(X)$에는 같은 모양의 정렬이 여럿 들어 있습니다. 예를 들어 $X$의 서로 다른 두 원소 하나씩으로 된 정렬 $(\{x\}, \{(x, x)\})$와 $(\{y\}, \{(y, y)\})$는 다른 원소이지만 순서동형입니다. 모양이 같은 것끼리 묶은 동치류가 $H(X)$의 원소이고, 동치류 하나가 "모양 하나"입니다. 2단원의 "순서동형이다"는 모든 부분순서집합에 걸친 말이어서 동치관계라 부르지 않았지만, 여기서는 집합 $\mathcal{W}(X)$ 위의 관계이므로 동치관계이고 동치류를 쓸 수 있습니다.

두 모양 가운데 어느 쪽이 짧은지는 대표를 무엇으로 잡아도 같고((4)), 비교 정리에 의해 서로 다른 두 모양은 늘 한쪽이 짧습니다. 그래서 $H(X)$는 짧은 모양에서 긴 모양으로 한 줄로 늘어섭니다((5)). 이 줄이 정렬되어 있고 $X$에 단사로 들어가지 않을 만큼 길다는 것은 이 단원의 다음 항목인 하르톡스 정리에서 봅니다.

## 증명

:::proof
아래에서 "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호이다.

**1의 증명.** (i) $\emptyset \in \mathscr{P}(X)$, $\emptyset \in \mathscr{P}(X \times X)$, $\emptyset \subseteq \emptyset \times \emptyset$이고, 정렬 (3)에 의해 $\emptyset$은 $\emptyset$ 위의 정렬 순서이다.

(ii) $T \subseteq S \subseteq X$이므로 $T \in \mathscr{P}(X)$이고 $R \cap (T \times T) \subseteq T \times T \subseteq X \times X$이다. 순서 (4)에 의해 $R \cap (T \times T)$는 $R$을 $T$로 제한한 순서이고, 정렬 (4)에 의해 정렬 순서이다. $a \in S$이면 $S_{\prec_R a} \subseteq S$이므로 $T = S_{\prec_R a}$로 둔 것이다.

**2의 증명.** 단사 $g : W \to X$가 있으면 $S = g(W) \subseteq X$이고, 정렬 (5)의 (iii)에 의해 $R_g$는 $S$ 위의 정렬 순서이며 $g : W \to S$는 $(W, \preceq)$에서 $(S, R_g)$로의 순서동형사상이다. $R_g \subseteq S \times S \subseteq X \times X$이므로 $(S, R_g) \in \mathcal{W}(X)$이다. 거꾸로 $h$가 $(W, \preceq)$에서 $(S, R)$로의 순서동형사상이고 $(S, R) \in \mathcal{W}(X)$이면, $h$는 단사이고 $S \subseteq X$이므로 $h$를 $X$로 가는 함수로 본 것은 단사이다.

**3의 증명.** 동형 (5)의 세 성질이 $\sim_X$의 반사성, 대칭성, 추이성이다. 따라서 $\sim_X$는 동치관계이고, [[equivalence-classes-form-a-partition|동치류는 분할을 이룬다]]에 의해 $H(X)$는 $\mathcal{W}(X)$의 분할이며, [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $[p] = [q]$인 것은 정확히 $p \sim_X q$일 때이다. (1)의 (i)에 의해 $\mathcal{W}(X) \ne \emptyset$이므로 $[(\emptyset, \emptyset)] \in H(X)$이다.

**4의 증명.** $p, p' \in \alpha$이므로 [[equivalence-class|동치류]]의 정의에 의해 $p \sim_X p'$이고, 같은 까닭으로 $q \sim_X q'$이다. 곧 $p$와 $p'$, $q$와 $q'$이 각각 순서동형이므로 비교 (4)의 (ii)에 의해 $p$가 $q$보다 짧은 것은 정확히 $p'$이 $q'$보다 짧을 때이다. $p \in [p]$, $q \in [q]$이므로, $[p] \prec_H [q]$이면 짧은 대표의 쌍이 있고 앞 문장에 의해 $p$가 $q$보다 짧다. 거꾸로 $p$가 $q$보다 짧으면 정의에 의해 $[p] \prec_H [q]$이다.

**5의 증명.** $\alpha = [p]$, $\beta = [q]$, $\gamma = [r]$인 $p, q, r \in \mathcal{W}(X)$를 잡는다. (i) $[p] \prec_H [p]$이면 (4)에 의해 $p$가 $p$보다 짧아 비교 (4)의 (i)에 어긋난다. (ii) (4)에 의해 $p$가 $q$보다, $q$가 $r$보다 짧으므로 비교 (4)의 (iii)에 의해 $p$가 $r$보다 짧고, $[p] \prec_H [r]$이다. (iii) 비교 (4)의 (iv)에 의해 "$p$와 $q$가 순서동형", "$p$가 $q$보다 짧다", "$q$가 $p$보다 짧다" 가운데 정확히 하나가 성립하고, (3)과 (4)에 의해 이 셋은 차례로 $[p] = [q]$, $[p] \prec_H [q]$, $[q] \prec_H [p]$이다.

(i)과 (ii)에 의해 $\prec_H$는 $H(X)$ 위의 엄격한 부분순서이고, $\preceq_H$는 순서 (2)의 $\prec_H^{+}$이므로 부분순서이며 그 엄격한 부분은 $\prec_H$이다. (iii)에 의해 서로 다른 두 원소는 비교 가능하므로 $\preceq_H$는 전순서이다.
:::

## 예시와 반례

:::example[원소가 없는 집합과 원소 하나인 집합]
$X = \emptyset$이면 $\mathscr{P}(X) \times \mathscr{P}(X \times X) = \{(\emptyset, \emptyset)\}$이므로 $\mathcal{W}(\emptyset) = \{(\emptyset, \emptyset)\}$이고 $H(\emptyset) = \{\{(\emptyset, \emptyset)\}\}$는 원소가 하나입니다. $X = \{x\}$이면 $\mathcal{W}(X)$의 원소는 $(\emptyset, \emptyset)$과 $(\{x\}, \{(x, x)\})$ 둘입니다. $S = \{x\}$ 위의 관계 가운데 정렬 순서는 반사성 때문에 $\{(x, x)\}$뿐이기 때문입니다. 두 원소는 원소의 개수가 달라 순서동형이 아니므로 $H(\{x\})$의 원소는 둘이고, $(\emptyset, \emptyset) = (\{x\}, \{(x, x)\})_{\prec x}$가 뒤의 것보다 짧으므로 $[(\emptyset, \emptyset)] \prec_H [(\{x\}, \{(x, x)\})]$입니다.
:::

:::example[원소 둘인 집합]
$X = \{x, y\}$($x \ne y$)이면 $\mathcal{W}(X)$의 원소는 $(\emptyset, \emptyset)$, $(\{x\}, \{(x, x)\})$, $(\{y\}, \{(y, y)\})$와, $X$ 위의 두 정렬 "$x$가 앞"과 "$y$가 앞"을 준 $(X, R)$ 둘로 모두 다섯입니다. $x$를 $y$로 보내는 함수는 $(\{x\}, \{(x, x)\})$에서 $(\{y\}, \{(y, y)\})$로의 순서동형사상이고, $x$와 $y$를 맞바꾸는 함수는 두 정렬 $(X, R)$ 사이의 순서동형사상입니다. 원소의 개수가 다른 두 정렬 사이에는 전단사가 없습니다. 그래서 $H(X)$의 원소는 원소 $0$개, $1$개, $2$개인 정렬의 동치류 셋이고, 이 차례로 $\prec_H$에 대해 커집니다. 앞의 것이 뒤의 것의 $(S, R)_{\prec a}$와 같은 꼴이기 때문입니다.
:::

## 확인 질문

:::check[$(S, R) \in \mathcal{W}(X)$이고 $T \subseteq S$이면 $[(T, R \cap (T \times T))] \preceq_H [(S, R)]$인가?]
그렇습니다. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (5)의 마지막 문장에 의해 $(T, R \cap (T \times T))$는 $(S, R)$와 순서동형이거나 $(S, R)$보다 짧고, (3)과 (4)에 의해 이것은 $[(T, R \cap (T \times T))] = [(S, R)]$이거나 $[(T, R \cap (T \times T))] \prec_H [(S, R)]$라는 것입니다.
:::
