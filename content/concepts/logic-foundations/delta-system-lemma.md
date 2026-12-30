---
title: 델타계 보조정리
title_en: "The Delta System Lemma"
aliases: [델타계, 해바라기 보조정리, delta system, sunflower, Δ-system lemma]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합으로 번호 붙은 유한집합의 족에서, 둘씩의 교집합이 모두 같은 비유계인 부분족을 선택함수 없이 찾는다. 가산 서수 전체의 집합이 정칙이면, 그만큼 많은 유한집합의 모임이 같은 크기의 델타계를 포함함을 얻는다."
requires: [closed-unbounded-set, regular-and-singular-cardinals, well-ordered-set, finite-set, order-type-in-a-hartogs-set, comparing-cardinalities, adding-or-removing-an-element, closure-points-and-fixed-points, regularity-of-the-next-cardinal, countable-ordinals, next-cardinal-after-a-well-orderable-set]
sources:
  - ref: afp-cofinality-delta-system
    loc: "delta_system_Aleph1, delta_system_uncountable, Delta_System.thy:19–214, 216–228"
    checked: original
    note: "앞의 정리는 유한집합 ℵ₁ 개의 모임을, 뒤의 정리는 유한집합의 비가산 모임을 다루고 둘 다 크기가 ℵ₁ 인 델타계를 얻는다. (3)이 이 정리들에 대응한다. 원소의 개수를 고정하고, 많은 집합에 드는 점이 있으면 빼고 없으면 서로소인 집합을 차례로 고르는 뼈대가 (2)의 증명과 같다. 출처는 선택 공리를 쓴다. 번호가 정렬집합 W 의 원소이고 전체 집합 Y 에 가정이 없는 꼴로 넓히고, 둘째 경우에 닫힌 점으로 번호를 정해 고르는 자리를 없앤 것은 이 항목에서 한 일이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
비유계는 [[closed-unbounded-set|닫힌 비유계 집합]]의 것이고, 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 유한집합과 원소의 개수는 [[finite-set|유한집합과 원소의 개수]], $H(\mathbb{N})$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]의 것이다.

**델타계.** $Y$와 $J$가 집합이고 $A : J \to \mathscr{P}(Y)$가 함수라 하자. $R \subseteq Y$이고 $i \ne j$인 모든 $i, j \in J$에서 $A_i \cap A_j = R$이면, 족 $(A_i)_{i \in J}$를 **뿌리**(root)가 $R$인 **델타계**(delta system)라 한다. $R = \emptyset$이면 이것은 $A_i$들이 둘씩 서로소라는 뜻이다. $i \ne j$이고 $A_i = A_j$인 것도 허용하며, 그때 $A_i = R$이다.

다음이 성립한다. $(W, \preceq)$는 비가산인 정칙 정렬집합이고 $Y$는 집합이다. $Y$를 정렬할 수 있다고 가정하지 않는다.

1. (델타계 보조정리) $A : W \to \mathscr{P}(Y)$가 함수이고 모든 $i \in W$에서 $A_i$가 유한집합이면, 비유계인 $J \subseteq W$와 유한집합 $R \subseteq Y$가 있어 $(A_i)_{i \in J}$가 뿌리가 $R$인 델타계이다.
2. (비유계인 부분에서 시작하기) $n$이 $0$ 이상인 정수이고 $J_0 \subseteq W$가 비유계이며, $A : J_0 \to \mathscr{P}(Y)$의 모든 값 $A_i$가 원소를 $n$개 갖는 집합이면, 비유계인 $J \subseteq J_0$과 유한집합 $R \subseteq Y$가 있어 $(A_i)_{i \in J}$가 뿌리가 $R$인 델타계이다.
3. (유한집합들의 집합에서) $H(\mathbb{N})$이 정칙이라 하자. $\mathbb{R}$을 정렬할 수 있으면 그렇다. $\mathcal{F} \subseteq \mathscr{P}(Y)$의 원소가 모두 유한집합이고 $|H(\mathbb{N})| \le |\mathcal{F}|$이면, $|\mathcal{D}| = |H(\mathbb{N})|$인 $\mathcal{D} \subseteq \mathcal{F}$와 유한집합 $R \subseteq Y$가 있어 $A \ne B$인 모든 $A, B \in \mathcal{D}$에서 $A \cap B = R$이다. $\mathcal{F}$가 비가산이고 정렬할 수 있으면 $|H(\mathbb{N})| \le |\mathcal{F}|$이다.
:::

:::english
Unboundedness, regular well-ordered sets, well-orderability, finite sets and numbers of elements, $H(\mathbb{N})$ and the notations for sizes are as in the earlier entries.

**Delta systems.** Let $Y$ and $J$ be sets and $A : J \to \mathscr{P}(Y)$ a function. If $R \subseteq Y$ and $A_i \cap A_j = R$ for all $i, j \in J$ with $i \ne j$, the family $(A_i)_{i \in J}$ is called a **delta system** with **root** $R$. If $R = \emptyset$, this means that the $A_i$ are pairwise disjoint. It is allowed that $A_i = A_j$ for $i \ne j$, and then $A_i = R$.

The following hold. Here $(W, \preceq)$ is an uncountable regular well-ordered set and $Y$ is a set. We do not assume that $Y$ is well-orderable.

1. (Delta system lemma) If $A : W \to \mathscr{P}(Y)$ is a function and $A_i$ is finite for every $i \in W$, there are an unbounded $J \subseteq W$ and a finite set $R \subseteq Y$ such that $(A_i)_{i \in J}$ is a delta system with root $R$.
2. (Starting from an unbounded part) If $n$ is an integer that is at least $0$, $J_0 \subseteq W$ is unbounded and every value $A_i$ of $A : J_0 \to \mathscr{P}(Y)$ has exactly $n$ elements, there are an unbounded $J \subseteq J_0$ and a finite set $R \subseteq Y$ such that $(A_i)_{i \in J}$ is a delta system with root $R$.
3. (For a set of finite sets) Suppose $H(\mathbb{N})$ is regular. This is the case if $\mathbb{R}$ is well-orderable. If every element of $\mathcal{F} \subseteq \mathscr{P}(Y)$ is finite and $|H(\mathbb{N})| \le |\mathcal{F}|$, there are $\mathcal{D} \subseteq \mathcal{F}$ with $|\mathcal{D}| = |H(\mathbb{N})|$ and a finite set $R \subseteq Y$ such that $A \cap B = R$ for all $A, B \in \mathcal{D}$ with $A \ne B$. If $\mathcal{F}$ is uncountable and well-orderable, then $|H(\mathbb{N})| \le |\mathcal{F}|$.
:::

## 직관

유한집합을 아주 많이 모아 놓으면, 그 가운데 아주 많은 것이 해바라기 모양으로 놓인다는 정리입니다. 가운데에 공통 부분 $R$이 있고, 거기서 꽃잎이 하나씩 뻗어 나가며 꽃잎끼리는 겹치지 않습니다.

찾는 방법은 두 갈래입니다. 어떤 점 $y$가 아주 많은 집합에 들어 있으면 $y$를 가운데 부분에 넣고 그 집합들에서 $y$를 지웁니다. 집합이 작아졌으므로 같은 일을 되풀이하면 됩니다. 그런 점이 하나도 없으면 점마다 그 점이 든 집합들은 어느 자리 뒤로는 나오지 않습니다. 그러면 충분히 띄엄띄엄 집합을 뽑아서, 앞에서 뽑은 집합의 점들이 뒤에서 뽑은 집합에 다시 나오지 않게 할 수 있습니다. 이때 가운데 부분은 비어 있습니다.

띄엄띄엄 뽑는 자리는 닫힌 점에서 읽습니다. 한 집합의 점들이 더 나오지 않게 되는 자리를 함수로 적고 그 함수의 닫힌 점을 모으면, 이웃한 닫힌 점 사이에서 집합을 하나씩 뽑을 수 있습니다. 뽑는 집합은 닫힌 점 뒤의 첫 번째 것으로 정해지므로 고를 필요가 없습니다.

## 증명

:::idea
원소의 개수 $n$에 대한 귀납법입니다. 비유계로 많은 $A_i$에 드는 점이 있으면 그 점을 빼고, 없으면 $u(y)$를 $y$가 든 $A_i$의 번호들의 가장 작은 상계로 정해 닫힌 점으로 $J$를 만듭니다.
:::

:::hint
비유계로 많은 $A_i$에 드는 점이 없다고 합시다. $i$에 대하여 $A_i$의 점들이 다시 나타나는 번호를 모두 넘는 자리 $v(i)$를 정하고, $i$ 다음에 뽑을 번호를 $v(i)$보다 뒤에서 잡아 보세요.
:::

:::proof
"닫힘 (n)"은 [[closed-unbounded-set|닫힌 비유계 집합]]의 번호이다. $w \in W$와 비유계인 $J_0 \subseteq W$에 대하여 $w \preceq j$인 $j \in J_0$이 있다. 그 가운데 가장 작은 것을 $p(w)$로 쓴다.

**2의 증명.** $n$에 대한 귀납법으로, 모든 비유계인 $J_0 \subseteq W$와 $A : J_0 \to \mathscr{P}(Y)$에 대하여 보인다.

$n = 0$이면 모든 $A_i = \emptyset$이므로 $J = J_0$, $R = \emptyset$으로 둔다.

$n \ge 1$이고 $n - 1$에서 성립한다고 하자. $y \in Y$에 대하여 $J_y = \{i \in J_0 : y \in A_i\}$라 하자.

*어떤 $y \in Y$에서 $J_y$가 비유계인 경우.* 그런 $y$를 하나 잡는다. $i \in J_y$에 $A_i - \{y\}$를 대응시키는 함수의 값은 모두 원소를 $n - 1$개 갖는다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]). 귀납 가정에 의해 비유계인 $J \subseteq J_y$와 유한집합 $R'$이 있어 $i \ne j$인 모든 $i, j \in J$에서 $(A_i - \{y\}) \cap (A_j - \{y\}) = R'$이다. $y \in A_i \cap A_j$이므로 $A_i \cap A_j = R' \cup \{y\}$이다. $R = R' \cup \{y\}$로 둔다.

*모든 $y \in Y$에서 $J_y$가 비유계가 아닌 경우.* $y \in Y$마다 $J_y$는 위로 유계이고, 그 상계 가운데 가장 작은 것을 $u(y)$라 하자. $i \in J_0$이면 $\{u(y) : y \in A_i\}$는 $W$의 유한 부분집합이고 $n \ge 1$이므로 공집합이 아니다. 그 최대 원소를 $v(i)$라 하자. $h : W \to W$를 $h(w) = v(p(w))$로 정하고 $D = \operatorname{Cl}(h)$라 하자. [[closure-points-and-fixed-points|닫힌 점과 고정점]]의 (1)에 의해 $D$는 비유계이다. $J = \{p(d) : d \in D\}$로 둔다.

$J \subseteq J_0$이다. $w \in W$이면 $w \prec d$인 $d \in D$가 있고 $w \prec d \preceq p(d) \in J$이므로 $J$는 비유계이다. $i, j \in J$이고 $i \ne j$라 하자. $i = p(d)$, $j = p(d')$인 $d, d' \in D$를 잡으면 $d \ne d'$이다. $d \prec d'$이라 해도 된다. $d'$이 $h$의 닫힌 점이므로 $v(i) = v(p(d)) = h(d) \prec d' \preceq p(d') = j$이다. $y \in A_i$이면 $u(y) \preceq v(i) \prec j$이므로 $j \notin J_y$이고, 곧 $y \notin A_j$이다. 따라서 $A_i \cap A_j = \emptyset$이다. $R = \emptyset$으로 둔다.

**1의 증명.** $k \in \mathbb{N}$에 대하여 $I_k$를 $A_i$가 원소를 $k - 1$개 갖는 $i \in W$ 전체의 집합이라 하자. $W = \bigcup_{k \in \mathbb{N}} I_k$이다. $I_k$가 모두 비유계가 아니라면 $I_k$의 가장 작은 상계를 $b(k)$로 하는 열 $b : \mathbb{N} \to W$가 있고, 닫힘 (1)의 (ii)에 의해 모든 $k$에서 $b(k) \prec t$인 $t \in W$가 있다. 어떤 $k$에서 $t \in I_k$이므로 $t \preceq b(k) \prec t$가 되어 모순이다. 따라서 어떤 $k$에서 $I_k$가 비유계이다. $J_0 = I_k$, $n = k - 1$로 두고 (2)를 쓴다.

**3의 증명.** [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (3)의 (ii)에 의해 $\mathbb{R}$을 정렬할 수 있으면 $H(\mathbb{N})$은 정칙이다. $H(\mathbb{N})$은 비가산이므로([[countable-ordinals|가산 서수]]의 (1)) $W = H(\mathbb{N})$으로 둘 수 있다. $|W| \le |\mathcal{F}|$이므로 단사 $A : W \to \mathcal{F}$가 있다. (1)의 $J$와 $R$을 잡고 $\mathcal{D} = \{A_i : i \in J\}$라 하자. $A$가 단사이므로 $|\mathcal{D}| = |J|$이고, 닫힘 (1)의 (iii)에 의해 $|J| = |W|$이다. $\mathcal{D}$의 서로 다른 두 원소는 $i \ne j$인 $A_i$, $A_j$이므로 교집합이 $R$이다. 마지막 문장은 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (6)이다.
:::

## 예시와 반례

:::example[이웃한 서수]
$W$가 비가산인 정칙 정렬집합이고 $Y = W$, $A_i = \{\min W, i, i^{+}\}$라 합시다. $J$를 극한 원소 전체의 집합으로 잡으면 $i \prec j$인 $i, j \in J$에서 $i^{+} \prec j$이므로 $A_i \cap A_j = \{\min W\}$입니다. 뿌리가 $\{\min W\}$인 델타계입니다. $W$ 전체에서는 $A_i \cap A_{i^{+}}$에 $i^{+}$가 들어 있어 델타계가 아닙니다.
:::

:::counterexample[자연수에서]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산이고, (1)이 성립하지 않습니다. $A_n = \{1, \dots, n\}$이라 합시다. $a < b < c$이면 $A_a \cap A_b = A_a$이고 $A_b \cap A_c = A_b$이므로 원소가 셋 이상인 $J$에서는 델타계가 되지 않습니다. 원소의 개수가 $n$마다 달라서, 개수가 같은 것들을 비유계로 많이 모으는 (1)의 첫걸음이 막힙니다.
:::

:::counterexample[유한집합이라는 조건이 없으면]
$Y = W$이고 $A_i = W_{\preceq i}$이면 $i \prec j$일 때 $A_i \cap A_j = A_i$입니다. $i \prec j \prec k$이면 $A_i \cap A_j = A_i \ne A_j = A_j \cap A_k$이므로, 비유계인 $J$에서 델타계가 되지 않습니다.
:::

## 확인 질문

:::check[모든 $A_i$가 같은 집합 $B$이면 (1)의 $J$와 $R$은 무엇인가?]
$J = W$, $R = B$로 둘 수 있습니다. 번호가 다른 두 집합이 같아도 된다고 했으므로 이것도 델타계입니다. (3)에서는 $A$를 단사로 잡아 이런 경우를 없앴습니다.
:::

:::check[(2)의 증명에서 $y$를 하나 잡는 것은 선택함수를 쓰는 것인가?]
아닙니다. 있다는 것을 아는 원소 하나를 잡는 일이고, 귀납법의 한 단계에서 한 번만 합니다. 선택함수가 필요한 것은 집합들의 족에서 원소를 한꺼번에 정하는 함수를 만들 때입니다. 둘째 경우의 $p$, $u$, $v$는 최소 원소와 최대 원소로 정해집니다.
:::
