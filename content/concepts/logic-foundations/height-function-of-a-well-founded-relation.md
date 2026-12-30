---
title: 정초 관계의 높이
title_en: "The Height Function of a Well-Founded Relation"
aliases: [높이 함수, 정초 관계의 높이 함수, 계수, 랭크, rank, rank function, height of a well-founded relation]
kind: theorem
field: logic-foundations
msc: ["03E20", "03E10"]
level: undergrad
proof: full
summary: "정초 관계가 주어진 집합의 원소마다 모든 앞 원소의 높이보다 큰 가장 작은 서수를 높이로 정한다. 이 서수들이 X 의 멱집합의 서수 안에서 모두 정해진다는 것을 하르톡스 정리로 보이고, 높이 전체가 시작 마디를 이룬다는 것과 다른 정렬집합으로 재어도 같은 높이가 나온다는 것을 증명한다."
requires: [set, subset, power-set, function, injective-surjective-bijective, comparing-cardinalities, properties-of-cardinality-comparison, partial-order, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, comparison-of-well-ordered-sets, well-orders-on-subsets, hartogs-theorem, order-type-in-a-hartogs-set, nested-hartogs-sets, extension-order-on-partial-functions, well-founded-relation, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega]
sources:
  - ref: mathlib4-set-theory
    loc: "WellFounded.rank, rank_eq, rank_lt_of_rel, mem_range_rank_of_le, WellFoundedLT.rank_strictMono, rank_eq_typein, SetTheory/Ordinal/Rank.lean:69–98"
    checked: original
    note: "출처도 rank 를 앞 원소들의 rank 보다 큰 가장 작은 서수라고 설명하고, 식으로는 앞 원소들의 rank 에 1 을 더한 서수들의 상한으로 적는다(rank_eq). 출처의 값은 모든 서수의 모임에 들고, 이 항목은 값을 𝒫(X) 의 서수로 잡는다. rank_lt_of_rel, mem_range_rank_of_le, rank_eq_typein 이 각각 (2)의 첫 문장, (3), (5)의 (iii)에 대응한다. 값이 모두 𝒫(X) 의 서수 안에서 정해진다는 것은 하르톡스 정리를 써서 이 항목에서 따로 증명했다."
  - ref: open-logic-project-text
    loc: "Rank, defnsetrank 부터 ordsetrankalpha 까지, content/set-theory/spine/rank.tex:13–110"
    checked: original
    note: "출처는 집합의 rank 를 누적 위계의 단계로 정하고, 원소들의 rank 보다 큰 가장 작은 서수라는 것을 ranksupstrict 에서 증명한다. 원소의 rank 가 더 작다는 rankmemberslower 는 (2)의 첫 문장에 대응한다. 이 항목은 그 성질을 정의로 삼아 임의의 정초 관계에 쓴다. 정렬집합과의 비교인 (4)는 이 항목에서 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정초 관계와 $\operatorname{pred}_E(x)$, $E$-닫힌 부분집합은 [[well-founded-relation|정초 관계]]의 것이다. $\mathcal{W}(X)$로 만든 집합 $H(X)$와 $X$의 서수, 순서형 $\operatorname{ot}_X$, 가장 작은 서수 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이며, $j_{X,Y}$는 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 것이다. 정렬집합의 부분집합에는 늘 제한한 순서를 준다.

$X$를 집합, $E$를 $X$ 위의 정초 관계라 하고 $H = H(\mathscr{P}(X))$로 쓰자. 곧 $H$는 $X$의 멱집합의 서수 전체의 집합이다.

1. (높이) 함수 $\rho : X \to H$로서, 모든 $x \in X$에서 집합
   $$
   \begin{aligned}
   \{&\alpha \in H : \text{모든 } y \in \operatorname{pred}_E(x) \\
   &\text{에서 } \rho(y) \prec \alpha\}
   \end{aligned}
   $$
   가 공집합이 아니고 $\rho(x)$가 그 최소 원소인 것이 정확히 하나 있다. 이 $\rho$를 $(X, E)$의 **높이 함수**(rank function)라 하고 $\rho(x)$를 $x$의 **높이**(rank)라 한다. 관계를 밝힐 때는 $\rho_E$로 쓴다.

다음이 성립한다. $\rho$는 (1)의 함수이고 $x, y \in X$이다.

2. (높이의 비교) $y E x$이면 $\rho(y) \prec \rho(x)$이다. $\alpha \in H$이면, $\rho(x) \preceq \alpha$인 것은 정확히 모든 $y \in \operatorname{pred}_E(x)$에서 $\rho(y) \prec \alpha$일 때이다. 곧 $\alpha \prec \rho(x)$인 것은 정확히 $\alpha \preceq \rho(y)$인 $y \in \operatorname{pred}_E(x)$가 있을 때이다. 특히 $\rho(x) = 0$인 것은 정확히 $\operatorname{pred}_E(x) = \emptyset$일 때이다.
3. (빈틈이 없다) $\rho(X) = H_{\prec \theta}$인 $\theta \in H$가 정확히 하나 있다. 곧 높이로 나오는 서수보다 작은 서수는 모두 높이로 나온다.
4. (정렬집합과의 비교)
   - (i) $B$가 정렬집합이면, 모든 $y \in \operatorname{pred}_E(x)$에서 $H_{\prec \rho(y)}$가 $B$보다 짧은 것은 정확히 $B$가 $H_{\prec \rho(x)}$보다 짧지 않을 때이다.
   - (ii) $(V, \preceq_V)$가 정렬집합이고 $f : X \to V$가 함수이며 $y E x$인 모든 $x, y \in X$에서 $f(y) \prec_V f(x)$라 하자. 그러면 모든 $x \in X$에서 $H_{\prec \rho(x)}$는 $V_{\prec_V f(x)}$와 순서동형이거나 $V_{\prec_V f(x)}$보다 짧다.
5. (다른 정렬집합으로 재기)
   - (i) $(V, \preceq_V)$가 정렬집합이고 $f : X \to V$가 함수이며, 모든 $x \in X$에서 $f(x)$가 "모든 $y \in \operatorname{pred}_E(x)$에서 $f(y) \prec_V v$"인 $v \in V$ 가운데 최소 원소라 하자. 그러면 모든 $x \in X$에서 $V_{\prec_V f(x)}$와 $H_{\prec \rho(x)}$는 순서동형이다.
   - (ii) (닫힌 부분집합) $D$가 $E$-닫힌 부분집합이고 $\rho_D : D \to H(\mathscr{P}(D))$가 정초 관계 $E \cap (D \times D)$의 높이 함수이면, 모든 $x \in D$에서 $\rho(x) = j_{\mathscr{P}(D), \mathscr{P}(X)}(\rho_D(x))$이다. 곧 $\rho(x)$와 $\rho_D(x)$는 앞에 선 서수들의 모양이 같다.
   - (iii) (정렬) $\preceq$가 $X$ 위의 정렬 순서이고 $E$가 그 엄격한 부분이면 $\rho(x) = \operatorname{ot}_{\mathscr{P}(X)}(X_{\prec x})$이다.
:::

:::english
Let $E$ be a well-founded relation on $X$ and let $H = H(\mathscr{P}(X))$, the well-ordered set of ordinals of the power set of $X$.

1. There is exactly one function $\rho : X \to H$ such that for every $x \in X$ the set $\{\alpha \in H : \rho(y) \prec \alpha \text{ for all } y \in \operatorname{pred}_E(x)\}$ is nonempty and $\rho(x)$ is its least element. It is called the **rank function** of $(X, E)$, and $\rho(x)$ the **rank** of $x$.
2. If $y E x$, then $\rho(y) \prec \rho(x)$. For $\alpha \in H$, $\rho(x) \preceq \alpha$ if and only if $\rho(y) \prec \alpha$ for all $y \in \operatorname{pred}_E(x)$. In particular $\rho(x) = 0$ if and only if $\operatorname{pred}_E(x) = \emptyset$.
3. There is exactly one $\theta \in H$ with $\rho(X) = H_{\prec \theta}$.
4. (i) For a well-ordered set $B$, $H_{\prec \rho(y)}$ is shorter than $B$ for all $y \in \operatorname{pred}_E(x)$ if and only if $B$ is not shorter than $H_{\prec \rho(x)}$. (ii) If $V$ is well-ordered and $f : X \to V$ satisfies $f(y) \prec_V f(x)$ whenever $y E x$, then $H_{\prec \rho(x)}$ is isomorphic to or shorter than $V_{\prec_V f(x)}$ for all $x$.
5. (i) If $V$ is well-ordered and $f : X \to V$ is such that $f(x)$ is the least $v \in V$ with $f(y) \prec_V v$ for all $y \in \operatorname{pred}_E(x)$, for every $x$, then $V_{\prec_V f(x)}$ and $H_{\prec \rho(x)}$ are isomorphic for all $x$. (ii) If $D$ is $E$-closed and $\rho_D$ is the rank function of $E \cap (D \times D)$, then $\rho(x) = j_{\mathscr{P}(D), \mathscr{P}(X)}(\rho_D(x))$ for $x \in D$. (iii) If $E$ is the strict part of a well-order on $X$, then $\rho(x) = \operatorname{ot}_{\mathscr{P}(X)}(X_{\prec x})$.
:::

## 직관

정초 관계에서는 앞 원소가 없는 원소부터 시작해 한 층씩 올라갈 수 있습니다. 앞 원소가 없는 원소는 $0$층, 앞 원소가 모두 $0$층에 있고 하나 이상 있는 원소는 $1$층에 놓습니다. 앞 원소의 층이 모두 유한한 번호이면서 끝없이 커지면 그 번호를 모두 지난 첫 자리, 곧 $\omega$층에 놓습니다. 층의 번호가 서수이고, 이 번호가 높이입니다. 두 원소를 $E$로 비교할 수 없어도 높이는 늘 비교할 수 있습니다.

규칙은 분명하지만 한 가지를 확인해야 합니다. 앞 원소들의 높이보다 큰 서수가 정말 있을까요? 모든 서수를 한꺼번에 놓고 말하면 이 물음은 치환 공리로 풀립니다. 여기서는 서수를 $H(\mathscr{P}(X))$ 안에서만 말하므로, 이 집합이 넉넉하다는 것을 보여야 합니다. 층 $t$에 그 층에 놓인 원소 전체의 집합을 짝지으면 서로 다른 층에는 서로 다른 부분집합이 짝지어집니다. 그래서 층의 번호 전체는 $\mathscr{P}(X)$로 단사로 들어가고, [[hartogs-theorem|하르톡스 정리]]에 의해 $H(\mathscr{P}(X))$ 전체일 수 없습니다. 층의 번호는 빈틈없이 놓이므로 그 뒤에 자리가 남아 있습니다.

멱집합 대신 $X$를 쓰려고 하면, 층의 번호를 $X$에 넣기 위해 층마다 원소를 하나씩 골라야 합니다. 멱집합에는 층에 놓인 원소 전체를 그대로 넣으면 되므로 고를 것이 없습니다.

(4)와 (5)는 높이가 $\mathscr{P}(X)$를 잡은 방법에 기대지 않는다는 것을 말합니다. 앞 원소보다 늘 크기만 하면 되는 함수 가운데 높이가 가장 아끼는 것이고, 아끼는 방법으로 재면 어느 정렬집합에서 재어도 앞에 놓인 자리의 모양이 같습니다.

[[mirsky-theorem|높이와 미르스키의 정리]]에서 유한 부분순서집합의 원소의 높이는 사슬의 원소의 개수로 세어 $1$부터 시작합니다. 이 항목의 높이는 $0$부터 시작합니다.

## 증명

:::idea
값이 정해지지 않는 경우를 $\emptyset$으로 나타내어, $H$의 부분집합을 값으로 갖는 함수를 $E$-재귀로 정의합니다. 값으로 나온 서수 전체 $T$는 $H$의 시작 마디이고 $\mathscr{P}(X)$로 단사로 들어가므로 $H$보다 작습니다. 그래서 $T$의 엄격한 상계가 늘 있고, 값이 $\emptyset$인 원소는 없습니다.
:::

:::hint
$t \in T$에 "높이가 $t$인 원소 전체의 집합"을 대응시키는 함수는 왜 단사인가요? 이 함수가 $H$ 전체에서 정의되어 있다면 하르톡스 정리에 어긋납니다.
:::

:::proof
"정초 (n)"은 [[well-founded-relation|정초 관계]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호이다. $H$가 정렬집합이라는 것은 [[hartogs-theorem|하르톡스 정리]]의 (1)이다. $\beta \prec \alpha$이면 [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $(H_{\prec \alpha})_{\prec \beta} = H_{\prec \beta}$이고, 다른 정렬집합에서도 같다. 비교 (4)의 (iv)에 의해 두 정렬집합은 순서동형이거나 하나가 다른 하나보다 짧고, 이 가운데 하나만 성립한다. 비교 (4)의 (ii)에 의해 "짧다"에서 정렬집합을 순서동형인 것으로 바꾸어도 되고, (4)의 (iii)에 의해 "짧다"는 이어진다. 따라서 $A$가 $B$보다 짧고 $C$가 $B$와 순서동형이거나 $B$가 $C$보다 짧으면 $A$는 $C$보다 짧다. 이 사실들은 따로 적지 않고 쓴다.

**1의 증명.** *재귀.* $\operatorname{dom} h = \operatorname{pred}_E(x)$인 $x \in X$와 $h \in \operatorname{Par}(X, \mathscr{P}(H))$의 쌍 $(x, h)$에 대하여

$$
\begin{aligned}
U(h) = \{&\alpha \in H : \text{모든 } y \in \operatorname{dom} h \\
&\text{에서 } h(y) = \{t\},\ t \prec \alpha \\
&\text{인 } t \in H \text{가 있다}\}
\end{aligned}
$$

로 두고, $U(h) \ne \emptyset$이면 $G(x, h) = \{\min U(h)\}$, $U(h) = \emptyset$이면 $G(x, h) = \emptyset$으로 정한다. 정초 (2)를 $Y = \mathscr{P}(H)$에 쓰면 모든 $x$에서 $\Phi(x) = G(x, \Phi|_{\operatorname{pred}_E(x)})$인 함수 $\Phi : X \to \mathscr{P}(H)$가 있다. $\Phi(x)$는 원소가 하나인 집합이거나 $\emptyset$이다. $U_x = U(\Phi|_{\operatorname{pred}_E(x)})$로 쓰고

$$
\begin{aligned}
T = \{&t \in H : \Phi(x) = \{t\} \\
&\text{인 } x \in X \text{가 있다}\}
\end{aligned}
$$

로 두자.

*$T$는 $H$의 시작 마디이다.* $P$를 "$\Phi(x) = \{t\}$이면 $H_{\prec t} \subseteq T$"인 $x \in X$ 전체의 집합이라 하고 정초 (1)을 쓰자. $\operatorname{pred}_E(x) \subseteq P$이고 $\Phi(x) = \{t\}$, $\alpha \prec t$라 하자. $t = \min U_x$이므로 $\alpha \notin U_x$이고, $U_x \ne \emptyset$이므로 모든 $y \in \operatorname{pred}_E(x)$에서 $\Phi(y) = \{t_y\}$인 $t_y \in H$가 있다. $\alpha \notin U_x$이므로 $t_y \prec \alpha$가 아닌, 곧 $\alpha \preceq t_y$인 $y \in \operatorname{pred}_E(x)$가 있다. $\alpha = t_y$이면 $\alpha \in T$이고, $\alpha \prec t_y$이면 $y \in P$이므로 $\alpha \in T$이다. 따라서 $x \in P$이고, $P = X$이다. 이것은 $T$의 원소보다 작은 $H$의 원소가 모두 $T$에 속한다는 것이다.

*$T \ne H$이다.* $t \in T$에 $\{x \in X : \Phi(x) = \{t\}\}$를 대응시키는 함수 $T \to \mathscr{P}(X)$를 보자. 값은 공집합이 아니고, 그 원소 $x$에서 $\Phi(x) = \{t\}$로 $t$가 정해지므로 이 함수는 단사이다. $T = H = H(\mathscr{P}(X))$이면 하르톡스 정리의 (3)에 어긋난다. 따라서 $T$는 $H$의 진부분 시작 마디이고, [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (1)에 의해 $T = H_{\prec \theta}$인 $\theta \in H$가 정확히 하나 있다.

*$\Phi(x) = \emptyset$인 $x$는 없다.* 있다고 하고 그런 $x$ 전체의 집합의 $E$-극소 원소 $m$을 잡자. $y \in \operatorname{pred}_E(m)$이면 $\Phi(y) \ne \emptyset$이므로 $\Phi(y) = \{t\}$인 $t \in T$가 있고 $t \prec \theta$이다. 따라서 $\theta \in U_m$이고 $U_m \ne \emptyset$이므로 $\Phi(m) \ne \emptyset$이 되어 모순이다.

*존재와 유일성.* $\Phi(x)$의 하나뿐인 원소를 $\rho(x)$라 하자. $U_x$는 진술의 집합이고 $\rho(x) = \min U_x$이므로 $\rho$는 조건을 만족한다. $\rho'$도 조건을 만족하고 $\rho(x) \ne \rho'(x)$인 $x$가 있다고 하자. 그런 $x$ 전체의 집합의 $E$-극소 원소 $m$을 잡으면 $\operatorname{pred}_E(m)$에서 $\rho$와 $\rho'$의 값이 같으므로 $m$에 대한 진술의 두 집합이 같고, 그 최소 원소인 $\rho(m)$과 $\rho'(m)$이 같다. 이는 모순이다.

**2의 증명.** (1)의 집합을 $U_x$라 하자. $\rho(x) \in U_x$이므로 $y E x$이면 $\rho(y) \prec \rho(x)$이다. $\alpha \in U_x$이면 $\rho(x) = \min U_x \preceq \alpha$이다. 거꾸로 $\rho(x) \preceq \alpha$이면 모든 $y \in \operatorname{pred}_E(x)$에서 $\rho(y) \prec \rho(x) \preceq \alpha$이므로 $\alpha \in U_x$이다. 셋째 문장은 이것의 부정이다. $\rho(x) = 0$이면 $\rho(y) \prec 0$인 $y$가 없으므로 $\operatorname{pred}_E(x) = \emptyset$이다. $\operatorname{pred}_E(x) = \emptyset$이면 $U_x = H$이고 $\rho(x) = \min H = 0$이다.

**3의 증명.** (1)의 증명에서 $\rho(X) = T = H_{\prec \theta}$이고, 그런 $\theta$는 하나뿐이다.

**4의 증명.** (i) *어떤 $\beta \in H$에 대하여 $B$와 $H_{\prec \beta}$가 순서동형일 때.* $\alpha \in H$이면 순서형 (3)과 (2)에 의해 $H_{\prec \alpha}$가 $H_{\prec \beta}$보다 짧은 것은 정확히 $\alpha \prec \beta$일 때이다. 따라서 "모든 $y \in \operatorname{pred}_E(x)$에서 $H_{\prec \rho(y)}$가 $B$보다 짧다"는 "모든 $y \in \operatorname{pred}_E(x)$에서 $\rho(y) \prec \beta$"와 같고, (2)에 의해 이것은 $\rho(x) \preceq \beta$, 곧 $\beta \prec \rho(x)$가 아니라는 것이며, 다시 $B$가 $H_{\prec \rho(x)}$보다 짧지 않다는 것과 같다.

*그런 $\beta$가 없을 때.* $B$는 $H$보다 짧지 않으므로 $H$는 $B$와 순서동형이거나 $B$보다 짧다. 비교 (4)의 (v)에 의해 $\alpha \in H$마다 $H_{\prec \alpha}$는 $H$보다 짧으므로 $B$보다 짧다. 따라서 두 조건이 모두 성립한다.

(ii) $P$를 결론이 성립하는 $x$ 전체의 집합이라 하고 $\operatorname{pred}_E(x) \subseteq P$라 하자. $y \in \operatorname{pred}_E(x)$이면 $H_{\prec \rho(y)}$는 $V_{\prec_V f(y)}$와 순서동형이거나 그보다 짧고, $f(y) \prec_V f(x)$이므로 $V_{\prec_V f(y)}$는 $V_{\prec_V f(x)}$보다 짧다. 따라서 $H_{\prec \rho(y)}$는 $V_{\prec_V f(x)}$보다 짧다. (i)을 $B = V_{\prec_V f(x)}$에 쓰면 $B$는 $H_{\prec \rho(x)}$보다 짧지 않고 $x \in P$이다. 정초 (1)에 의해 $P = X$이다.

**5의 증명.** (i) $f(x)$ 자신이 진술의 조건을 만족하는 $v$이므로 $y E x$이면 $f(y) \prec_V f(x)$이다. $P$를 결론이 성립하는 $x$ 전체의 집합이라 하고 $\operatorname{pred}_E(x) \subseteq P$라 하자. (4)의 (ii)에 의해, $V_{\prec_V f(x)}$와 $H_{\prec \rho(x)}$가 순서동형이 아니면 $H_{\prec \rho(x)}$가 $V_{\prec_V f(x)}$보다 짧다. 이때 $H_{\prec \rho(x)}$와 $V_{\prec_V v}$가 순서동형인 $v \prec_V f(x)$가 있다. $v$는 $f(x)$보다 작으므로 $f(y) \prec_V v$가 아닌, 곧 $v \preceq_V f(y)$인 $y \in \operatorname{pred}_E(x)$가 있다. 그러면 $V_{\prec_V v}$는 $V_{\prec_V f(y)}$와 순서동형이거나 그보다 짧다. 한편 $y \in P$이므로 $V_{\prec_V f(y)}$는 $H_{\prec \rho(y)}$와 순서동형이고, (2)에 의해 $\rho(y) \prec \rho(x)$이므로 이것은 $H_{\prec \rho(x)}$보다, 따라서 $V_{\prec_V v}$보다 짧다. 두 결론은 함께 성립할 수 없다. 그러므로 $x \in P$이고 $P = X$이다.

(ii) 정초 (4)의 (ii)에 의해 $E \cap (D \times D)$는 정초이고 $x \in D$의 앞 원소의 집합은 $\operatorname{pred}_E(x)$ 그대로이다. 따라서 $\rho|_D : D \to H$는 $V = H$로 둔 (i)의 조건을 $(D, E \cap (D \times D))$에서 만족하고, $x \in D$이면 $H_{\prec \rho(x)}$와 $H(\mathscr{P}(D))_{\prec \rho_D(x)}$는 순서동형이다. $\mathscr{P}(D) \subseteq \mathscr{P}(X)$이므로 $|\mathscr{P}(D)| \le |\mathscr{P}(X)|$이고, 순서형 (3)과 (1), $j$의 정의에 의해

$$
\begin{aligned}
\rho(x) &= \operatorname{ot}_{\mathscr{P}(X)}(H_{\prec \rho(x)}) \\
&= \operatorname{ot}_{\mathscr{P}(X)}\bigl(H(\mathscr{P}(D))_{\prec \rho_D(x)}\bigr) \\
&= j_{\mathscr{P}(D), \mathscr{P}(X)}(\rho_D(x))
\end{aligned}
$$

이다.

(iii) $V = X$이고 $f$가 항등함수이면 (i)의 조건이 성립한다. 모든 $y \in X_{\prec x}$에서 $y \prec v$인 $v$로 $x$ 자신이 있고, $v \prec x$이면 $v \in X_{\prec x}$이면서 $v \prec v$가 아니므로 $v$는 그런 원소가 아니기 때문이다. 따라서 $X_{\prec x}$와 $H_{\prec \rho(x)}$는 순서동형이다. $x$를 $\{x\}$로 보내는 함수가 단사이므로 $|X_{\prec x}| \le |X| \le |\mathscr{P}(X)|$이고, 순서형 (1)과 (3)에 의해 $\operatorname{ot}_{\mathscr{P}(X)}(X_{\prec x}) = \rho(x)$이다.
:::

## 예시와 반례

:::example[원소가 넷인 관계]
$X = \{a, b, c, d\}$이고 $E = \{(a, b), (b, c), (a, d)\}$라 합시다. $\operatorname{pred}_E(a) = \emptyset$, $\operatorname{pred}_E(b) = \{a\}$, $\operatorname{pred}_E(c) = \{b\}$, $\operatorname{pred}_E(d) = \{a\}$입니다. 이 관계는 정초이고, $n_{\mathscr{P}(X)}$를 [[finite-ordinals-and-omega|유한 서수와 ω]]의 유한 서수라 하면 $\rho(a) = 0$이고 $\rho(b) = \rho(d) = 1_{\mathscr{P}(X)}$, $\rho(c) = 2_{\mathscr{P}(X)}$입니다. $b$와 $d$는 $E$로 이어지지 않지만 높이가 같습니다. (3)의 $\theta$는 $3_{\mathscr{P}(X)}$입니다.
:::

:::example[앞 원소가 없는 관계와 빈 집합]
$E = \emptyset$이면 모든 $x \in X$에서 $\operatorname{pred}_E(x) = \emptyset$이므로 $\rho(x) = 0$입니다. $X \ne \emptyset$이면 $\rho(X) = \{0\}$이고 $\theta$는 $0$의 [[successor-limit-and-supremum-of-ordinals|다음 서수]]입니다. $X = \emptyset$이면 $\rho$는 빈 함수이고 $\rho(X) = \emptyset = H_{\prec 0}$이므로 $\theta = 0$입니다.
:::

:::counterexample[앞 원소보다 크기만 한 함수는 높이가 아닐 수 있다]
$X = \{a, b\}$, $E = \{(a, b)\}$이고 $V = \mathbb{N}$, $f(a) = 5$, $f(b) = 9$라 합시다. $a E b$이고 $f(a) < f(b)$이므로 (4)의 (ii)의 가정이 성립하지만, $V_{< f(a)} = \{1, 2, 3, 4\}$는 $H_{\prec \rho(a)} = \emptyset$과 순서동형이 아닙니다. (5)의 (i)에는 $f(x)$가 가장 작다는 가정이 있어야 합니다. 이 가정을 만족하는 $f : X \to \mathbb{N}$은 $f(a) = 1$, $f(b) = 2$ 하나입니다.
:::

## 확인 질문

:::check[$\rho(y) \prec \rho(x)$이면 $y E x$인가?]
아닐 수 있습니다. 앞의 원소가 넷인 관계에서 $\rho(d) \prec \rho(c)$이지만 $d E c$가 아닙니다. (2)는 $y E x$에서 $\rho(y) \prec \rho(x)$로 가는 방향만 말합니다. 다만 $\rho(d) \prec \rho(c)$이면 $\rho(d) \preceq \rho(y)$인 $c$의 앞 원소 $y$가 있고, 여기서는 $y = b$입니다.
:::

:::check[$\rho(X)$가 $H$ 전체일 수 있는가?]
없습니다. (3)에 의해 $\rho(X) = H_{\prec \theta}$이고 $\theta$는 $H_{\prec \theta}$에 속하지 않습니다. 높이로 나오는 서수마다 그 높이인 원소들의 집합을 대응시키면 $\rho(X)$에서 $\mathscr{P}(X)$로의 단사가 되는데, $H = H(\mathscr{P}(X))$에서 $\mathscr{P}(X)$로의 단사는 없기 때문입니다.
:::

:::check[자연수에 보통의 순서를 주면 자연수 $n$의 높이는 얼마인가?]
$E$가 $<$이면 (5)의 (iii)에 의해 $\rho(n) = \operatorname{ot}_{\mathscr{P}(\mathbb{N})}(\{1, \dots, n - 1\})$이므로 유한 서수 $(n - 1)_{\mathscr{P}(\mathbb{N})}$입니다. $\rho(1) = 0$이고, $\rho(\mathbb{N}) = H_{\prec \omega}$이므로 $\theta = \omega$입니다.
:::
