---
title: 부분순서와 전순서
title_en: Partial Order and Total Order
aliases: [부분순서, 부분순서집합, 전순서, 전순서집합, 선형순서, 엄격한 부분순서, 엄격한 전순서, 반대칭, 반대칭적, 비반사적, 비교 가능, 거꾸로 된 순서, partial order, partially ordered set, poset, total order, linear order, strict partial order, antisymmetric, irreflexive, comparable]
kind: definition
field: logic-foundations
msc: ["06A06"]
level: intro
summary: 반사적이고 반대칭적이고 추이적인 관계를 부분순서, 어느 두 원소도 비교할 수 있는 부분순서를 전순서라 하고, 엄격한 부분순서와의 대응, 삼분법, 부분집합으로의 제한, 거꾸로 된 순서, 정수·실수의 ≤ 와 멱집합의 ⊆ 가 부분순서라는 것을 증명한다.
requires: [set, subset, relation, properties-of-relations, cartesian-product, inverse-function, power-set, well-ordering-principle, real-order-axioms, order-properties-of-reals]
sources:
  - ref: open-logic-project-text
    loc: "Special Properties of Relations 절, content/sets-functions-relations/relations/special-properties.tex:38–42 (Anti-symmetry), 57–60 (Connectivity), 69–77 (Irreflexivity, Asymmetry); Orders 절, content/sets-functions-relations/relations/orders.tex:22–35 (Preorder, Partial order, Linear order), 82–90 (Strict order, Strict linear order), 104–146 (Proposition stricttopartial, partialtostrict); Operations on Relations 절, content/sets-functions-relations/relations/operations.tex:20–33 (inverse, restriction)"
    checked: original
    note: "출처는 부분순서를 '반사적이고 추이적인 관계(preorder)이면서 반대칭적인 것', 전순서(total order, linear order)를 '연결된(connected) 부분순서'로 정의하고, 연결됨을 'x ≠ y 이면 Rxy 이거나 Ryx' 로 적는다(special-properties.tex:57–60). 이 항목은 연결됨에 이름을 붙이지 않고 '어느 두 원소도 비교할 수 있다'로 쓴다. x = y 이면 반사성으로 비교할 수 있으므로 같은 조건이다. 출처는 엄격한 부분순서(strict order)를 비반사적·비대칭적(asymmetric)·추이적인 관계로 정의한다(orders.tex:82–85). 이 항목은 비반사적·추이적으로 정의하고 비대칭성((2)의 첫 문장)을 증명한다. 비대칭성에 이름은 붙이지 않았다. (2)는 출처의 Proposition stricttopartial(orders.tex:104–136, 증명 있음)과 같고, (1)(ii)는 Proposition partialtostrict(orders.tex:138–146)와 같다. 출처는 partialtostrict 의 증명을 연습문제(orders.tex:148–150)로 남기고, 이 항목은 증명을 썼다. (4)의 제한은 출처 Operations on Relations 절의 관계의 제한 R ∩ A²(operations.tex:28–29)와 같은 관계이고, (5)의 거꾸로 된 순서는 같은 곳의 역관계 R⁻¹(operations.tex:22–23)이다. 출처는 부분순서의 제한과 역관계가 다시 부분순서라는 것을 명제로 쓰지 않는다. (1)의 (iii)(iv)와 (3)의 삼분법과 부정은 출처의 relations 폴더에 명제로 없다(검색어 trichotomy, 'exactly one', converse, restrict, opposite, reverse 로 relations 폴더 전체를 찾고 orders.tex 와 special-properties.tex 를 처음부터 끝까지 읽었다). (6)의 (i)(ii)의 '≤ 의 엄격한 부분은 <' 와 (iii)의 ⊆ 와 ⊊ 의 짝은 출처 orders.tex:92–95 의 예('≤ is the linear order corresponding to the strict linear order <. ⊆ is the partial order corresponding to the strict order ⊊')와 같고, 출처는 정수·실수를 구별하지 않고 증명 없이 적는다. 반례 '정수의 작다는 관계'의 대상(< 와 그것으로 만든 ≤)도 이 예와 같다. (6)(iii)의 멱집합의 ⊆ 는 출처 orders.tex:53–59 의 예('An important partial order is the relation ⊆ on a set of sets')와 같고, 출처는 𝒫({a, b}) 로 전순서가 아님을 보인다. 예시 '성분마다 비교하는 순서'에서 전순서가 아님을 보이는 방법은 출처 orders.tex:53–59 의 {a} 와 {b} 의 예와 같은 발상이다. 반례 '제곱으로 비교하는 관계'는 출처 orders.tex:45–51 의 'no longer than' 관계(길이로 비교해 반대칭이 깨진다)와 같은 발상이다. 예시 '엄격한 부분순서에 대각선을 더하기'는 출처 orders.tex:98–100 의 '대각선 Id_A 를 더해 부분순서로 만든다(reflexive closure)'와 같은 만들기이다. 확인 질문 '$A = \\{1, 2, 3\\}$ 위의 관계 $R = \\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\\}$은 부분순서인가?'의 관계는 출처 연습문제 special-properties.tex:62–67 의 (b) '반사적이고 반대칭적인 관계'의 예가 되고, 출처 연습문제는 수와 집합 위의 관계를 쓰지 말라고 한다. '부분순서', '전순서', '반대칭', '엄격한 부분순서'는 이 사이트가 붙인 번역어이다."
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:451 (partially ordered set (P, ≤))"
    checked: original
    note: "출처는 부분순서집합을 (P, ≤) 로 적고 정의 없이 쓴다. 이 항목은 일반 부분순서를 실수·정수의 ≤ 와 구별하려고 ⪯ 로 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
집합, 부분집합, 곱집합, 관계는 [[set]], [[subset]], [[cartesian-product]], [[relation]]의 것이고, 반사적·추이적은 [[properties-of-relations|반사적, 대칭적, 추이적 관계 항목]]의 것이다. $A$가 집합이고 $R$이 $A$ 위의 관계일 때 다음 두 성질을 더 정의한다.

- $R$이 **반대칭적**(antisymmetric)인 것은 정확히 모든 $x, y \in A$에 대하여 $x R y$이고 $y R x$이면 $x = y$일 때이다.
- $R$이 **비반사적**(irreflexive)인 것은 정확히 모든 $x \in A$에 대하여 $x R x$가 성립하지 않을 때이다.

**부분순서.** 집합 $P$ 위의 관계 $\preceq$가 **부분순서**(partial order)인 것은 정확히 $\preceq$가 반사적이고 반대칭적이고 추이적일 때이다. 집합 $P$와 $P$ 위의 부분순서 $\preceq$의 쌍 $(P, \preceq)$를 **부분순서집합**(partially ordered set)이라 하고, 순서가 문맥에서 분명하면 $P$라고만 쓴다. 부분순서집합 $(P, \preceq)$와 $x, y \in P$에 대하여 다음 기호와 용어를 쓴다.

- $x \prec y$는 "$x \preceq y$이고 $x \ne y$"를 뜻한다. 관계 $\{(x, y) \in P \times P : x \prec y\}$를 $\preceq$의 **엄격한 부분**이라 하고 같은 기호 $\prec$로 쓴다.
- $x \succeq y$는 $y \preceq x$를, $x \succ y$는 $y \prec x$를 뜻한다.
- $x$와 $y$가 **비교 가능**(comparable)한 것은 정확히 $x \preceq y$이거나 $y \preceq x$일 때이다.
- $\preceq$가 **전순서**(total order, linear order)인 것은 정확히 $\preceq$가 부분순서이고 $P$의 어느 두 원소도 비교 가능할 때이다. 이때 $(P, \preceq)$를 **전순서집합**(totally ordered set)이라 한다.

**엄격한 부분순서.** 집합 $A$ 위의 관계 $R$이 **엄격한 부분순서**(strict partial order)인 것은 정확히 $R$이 비반사적이고 추이적일 때이다. 엄격한 부분순서 $R$이 **엄격한 전순서**(strict total order)인 것은 정확히 $x \ne y$인 모든 $x, y \in A$에 대하여 $x R y$이거나 $y R x$일 때이다.

다음이 성립한다. (1), (3)–(5)에서 $(P, \preceq)$는 부분순서집합이고 $x, y, z \in P$이다.

1. (엄격한 부분의 성질)
   - (i) $x \preceq y$인 것은 정확히 $x \prec y$이거나 $x = y$일 때이다.
   - (ii) $\prec$는 $P$ 위의 엄격한 부분순서이다. 곧 $x \prec x$는 성립하지 않고, $x \prec y$이고 $y \prec z$이면 $x \prec z$이다.
   - (iii) $x \prec y$와 $y \preceq x$는 함께 성립하지 않는다. 특히 $x \prec y$와 $y \prec x$는 함께 성립하지 않는다.
   - (iv) (섞인 추이성) $x \preceq y$이고 $y \prec z$이면 $x \prec z$이다. $x \prec y$이고 $y \preceq z$이면 $x \prec z$이다.
2. (엄격한 부분순서에서 부분순서로) $R$이 집합 $A$ 위의 엄격한 부분순서이면 $x R y$와 $y R x$는 어떤 $x, y \in A$에서도 함께 성립하지 않는다. 관계
   $$
   \begin{aligned}
   R^{+} = \{&(x, y) \in A \times A : \\
   &x R y \text{ 또는 } x = y\}
   \end{aligned}
   $$
   는 $A$ 위의 부분순서이고, $R^{+}$의 엄격한 부분은 $R$ 자신이다. $R$이 엄격한 전순서이면 $R^{+}$는 전순서이다. 거꾸로 부분순서 $\preceq$는 그 엄격한 부분 $\prec$로 만든 $\prec^{+}$와 같다((1)의 (i)). 곧 부분순서와 엄격한 부분순서는 엄격한 부분을 잡는 것과 $R^{+}$를 만드는 것으로 서로 하나씩 짝지어진다.
3. (전순서와 삼분법) $\preceq$가 전순서인 것은 정확히 모든 $x, y \in P$에 대하여 $x \prec y$, $x = y$, $y \prec x$ 가운데 정확히 하나가 성립할 때이다. 또 $\preceq$가 전순서이면 다음이 성립한다.
   - (i) $\prec$는 엄격한 전순서이다.
   - (ii) "$x \preceq y$"가 성립하지 않는 것은 정확히 $y \prec x$일 때이고, "$x \prec y$"가 성립하지 않는 것은 정확히 $y \preceq x$일 때이다.
4. (부분집합으로의 제한) $Q \subseteq P$이면 $\preceq_Q = \{(x, y) \in Q \times Q : x \preceq y\}$는 $Q$ 위의 부분순서이고, $x, y \in Q$에서 $x \preceq_Q y$인 것은 정확히 $x \preceq y$일 때이며 $\preceq_Q$의 엄격한 부분으로 $x \prec_Q y$인 것은 정확히 $x \prec y$일 때이다. $\preceq$가 전순서이면 $\preceq_Q$도 전순서이다. 이 $\preceq_Q$를 $\preceq$를 $Q$로 **제한한 순서**라 하고, 혼동이 없으면 같은 기호 $\preceq$로 써서 $(Q, \preceq)$라 한다.
5. (거꾸로 된 순서) $\preceq$의 역관계 $\succeq = \{(x, y) \in P \times P : y \preceq x\}$는 $P$ 위의 부분순서이고 그 엄격한 부분은 $\succ$이다. $\preceq$가 전순서이면 $\succeq$도 전순서이다. $(P, \succeq)$를 $(P, \preceq)$의 **거꾸로 된 순서**라 한다. 두 원소가 $\succeq$로 비교 가능한 것은 정확히 $\preceq$로 비교 가능할 때이다.
6. (이미 있는 순서)
   - (i) [[well-ordering-principle|정렬 원리]]의 정수의 $\le$는 $\mathbb{Z}$ 위의 전순서이고 그 엄격한 부분은 정수의 $<$이다. (4)에 의해 이것을 $\mathbb{N}$으로 제한한 $(\mathbb{N}, \le)$도 전순서집합이고 그 엄격한 부분은 $<$이다.
   - (ii) [[real-order-axioms]]의 실수의 $\le$는 $\mathbb{R}$ 위의 전순서이고 그 엄격한 부분은 실수의 $<$이다.
   - (iii) $X$가 집합이면 $\{(A, B) \in \mathscr{P}(X) \times \mathscr{P}(X) : A \subseteq B\}$는 [[power-set|멱집합]] $\mathscr{P}(X)$ 위의 부분순서이다. 이것을 $\subseteq$로 쓰고 $(\mathscr{P}(X), \subseteq)$라 한다. 그 엄격한 부분은 "$A \subseteq B$이고 $A \ne B$"이다. (4)에 의해 $X$의 부분집합들의 집합 $\mathcal{A} \subseteq \mathscr{P}(X)$마다 $(\mathcal{A}, \subseteq)$도 부분순서집합이다.
:::

:::english
Sets, subsets, Cartesian products, and relations are as usual; reflexive and transitive are as defined earlier. For a relation $R$ on a set $A$ we define two more properties.

- $R$ is **antisymmetric** exactly when, for all $x, y \in A$, $x R y$ and $y R x$ imply $x = y$.
- $R$ is **irreflexive** exactly when $x R x$ fails for every $x \in A$.

**Partial orders.** A relation $\preceq$ on a set $P$ is a **partial order** exactly when it is reflexive, antisymmetric, and transitive. A pair $(P, \preceq)$ of a set $P$ and a partial order $\preceq$ on $P$ is a **partially ordered set**; when the order is clear from context we write just $P$. For a partially ordered set $(P, \preceq)$ and $x, y \in P$ we use the following notation and terms.

- $x \prec y$ means "$x \preceq y$ and $x \ne y$". The relation $\{(x, y) \in P \times P : x \prec y\}$ is called the **strict part** of $\preceq$ and is also denoted $\prec$.
- $x \succeq y$ means $y \preceq x$, and $x \succ y$ means $y \prec x$.
- $x$ and $y$ are **comparable** exactly when $x \preceq y$ or $y \preceq x$.
- $\preceq$ is a **total order** (or linear order) exactly when it is a partial order and any two elements of $P$ are comparable. Then $(P, \preceq)$ is a **totally ordered set**.

**Strict partial orders.** A relation $R$ on a set $A$ is a **strict partial order** exactly when it is irreflexive and transitive. A strict partial order $R$ is a **strict total order** exactly when, for all $x, y \in A$ with $x \ne y$, $x R y$ or $y R x$.

The following hold. In (1) and (3)–(5), $(P, \preceq)$ is a partially ordered set and $x, y, z \in P$.

1. (Properties of the strict part)
   - (i) $x \preceq y$ exactly when $x \prec y$ or $x = y$.
   - (ii) $\prec$ is a strict partial order on $P$: $x \prec x$ never holds, and $x \prec y$ and $y \prec z$ imply $x \prec z$.
   - (iii) $x \prec y$ and $y \preceq x$ never hold together. In particular, $x \prec y$ and $y \prec x$ never hold together.
   - (iv) (Mixed transitivity) If $x \preceq y$ and $y \prec z$, then $x \prec z$. If $x \prec y$ and $y \preceq z$, then $x \prec z$.
2. (From strict partial orders to partial orders) If $R$ is a strict partial order on a set $A$, then $x R y$ and $y R x$ never hold together for $x, y \in A$. The relation
   $$
   \begin{aligned}
   R^{+} = \{&(x, y) \in A \times A : \\
   &x R y \text{ or } x = y\}
   \end{aligned}
   $$
   is a partial order on $A$, and the strict part of $R^{+}$ is $R$ itself. If $R$ is a strict total order, then $R^{+}$ is a total order. Conversely, a partial order $\preceq$ equals $\prec^{+}$ built from its strict part $\prec$ (by (1)(i)). Thus partial orders and strict partial orders correspond one-to-one, via taking the strict part and forming $R^{+}$.
3. (Total orders and trichotomy) $\preceq$ is a total order exactly when, for all $x, y \in P$, exactly one of $x \prec y$, $x = y$, $y \prec x$ holds. Moreover, if $\preceq$ is a total order, then:
   - (i) $\prec$ is a strict total order;
   - (ii) "$x \preceq y$" fails exactly when $y \prec x$, and "$x \prec y$" fails exactly when $y \preceq x$.
4. (Restriction to a subset) If $Q \subseteq P$, then $\preceq_Q = \{(x, y) \in Q \times Q : x \preceq y\}$ is a partial order on $Q$; for $x, y \in Q$, $x \preceq_Q y$ exactly when $x \preceq y$, and for its strict part, $x \prec_Q y$ exactly when $x \prec y$. If $\preceq$ is a total order, so is $\preceq_Q$. We call $\preceq_Q$ the **restriction** of $\preceq$ to $Q$ and, when no confusion arises, denote it by the same symbol, writing $(Q, \preceq)$.
5. (Reverse order) The inverse relation $\succeq = \{(x, y) \in P \times P : y \preceq x\}$ of $\preceq$ is a partial order on $P$, and its strict part is $\succ$. If $\preceq$ is a total order, so is $\succeq$. We call $(P, \succeq)$ the **reverse order** of $(P, \preceq)$. Two elements are comparable under $\succeq$ exactly when they are comparable under $\preceq$.
6. (Orders already present)
   - (i) The order $\le$ on the integers is a total order on $\mathbb{Z}$, and its strict part is $<$ on the integers. By (4), its restriction $(\mathbb{N}, \le)$ is a totally ordered set whose strict part is $<$.
   - (ii) The order $\le$ on the real numbers is a total order on $\mathbb{R}$, and its strict part is $<$ on the real numbers.
   - (iii) If $X$ is a set, then $\{(A, B) \in \mathscr{P}(X) \times \mathscr{P}(X) : A \subseteq B\}$ is a partial order on the power set $\mathscr{P}(X)$. We denote it by $\subseteq$ and write $(\mathscr{P}(X), \subseteq)$. Its strict part is "$A \subseteq B$ and $A \ne B$". By (4), $(\mathcal{A}, \subseteq)$ is a partially ordered set for every set $\mathcal{A} \subseteq \mathscr{P}(X)$ of subsets of $X$.
:::

## 직관

부분순서는 "앞뒤를 정하는 규칙" 가운데 가장 느슨한 것입니다. 어떤 두 원소는 앞뒤가 정해지지 않아도 되고(비교할 수 없어도 되고), 정해진 것끼리는 모순이 없기만 하면 됩니다. 반사성은 "자기 자신은 자기 이하", 추이성은 "앞의 앞은 앞", 반대칭성은 "서로가 서로의 이하이면 같은 것"이라는 요구입니다.

가계도의 "조상이거나 자기 자신이다"를 떠올려 봅시다. 내가 할머니의 이하이고 할머니가 증조할머니의 이하이면 나는 증조할머니의 이하입니다(추이성). 그러나 나와 사촌은 어느 쪽도 다른 쪽의 조상이 아니므로 비교할 수 없습니다. 이 비유에서 "비교할 수 없는 두 원소가 있어도 된다"는 점이 부분순서의 정의에 그대로 맞아떨어지고, 사촌이 없도록 모든 두 원소가 비교되는 경우가 전순서입니다.

$\le$와 $<$처럼 같은 순서를 등호를 넣은 꼴과 뺀 꼴로 쓸 수 있습니다. (2)는 두 꼴이 같은 정보를 담고 있어서 어느 쪽으로 정의해도 된다는 것을 말합니다. 이 사이트는 등호를 넣은 $\preceq$를 기본으로 두고 $\prec$를 거기서 만듭니다.

같은 원소 $x$, $y$가 하나의 순서에서는 비교 가능하고 다른 순서에서는 비교할 수 없을 수 있으므로, "비교 가능"은 늘 어떤 순서에 대한 말입니다.

## 증명

:::idea
모든 성질은 세 조건(반사, 반대칭, 추이)과 $\prec$의 정의 "$\preceq$이고 같지 않다"를 경우마다 맞춰 보는 것으로 나옵니다. 반대칭성이 "같지 않다"를 지키는 데 쓰입니다.
:::

:::hint
(1)의 (ii)에서 $x \prec y$, $y \prec z$이면 추이성으로 $x \preceq z$입니다. $x = z$이면 어떤 두 관계가 함께 성립하는지 보세요.
:::

:::hint
(6)의 (i)에서 반대칭성은 [[well-ordering-principle|정렬 원리]]의 (L2), 추이성은 (Z6), 비교 가능성은 (Z5)입니다.
:::

:::proof
**1의 증명.** (i) $x \preceq y$라 하자. $x = y$이거나 $x \ne y$이고, 뒤의 경우 $\prec$의 정의에 의해 $x \prec y$이다. 거꾸로 $x \prec y$이면 정의에 의해 $x \preceq y$이고, $x = y$이면 반사성에 의해 $x \preceq x$, 곧 $x \preceq y$이다.

(ii) $x \prec x$이면 정의에 의해 $x \ne x$인데 이는 거짓이므로 $x \prec x$는 성립하지 않는다. 곧 $\prec$는 비반사적이다. $x \prec y$이고 $y \prec z$라 하자. $x \preceq y$, $y \preceq z$이므로 추이성에 의해 $x \preceq z$이다. $x = z$라고 하면 $z \preceq y$와 $y \preceq z$가 함께 성립하므로 반대칭성에 의해 $y = z$이고, 이는 $y \prec z$의 $y \ne z$에 어긋난다. 따라서 $x \ne z$이고 $x \prec z$이다.

(iii) $x \prec y$이고 $y \preceq x$라고 하자. $x \preceq y$이고 $y \preceq x$이므로 반대칭성에 의해 $x = y$인데, 이는 $x \prec y$의 $x \ne y$에 어긋난다. $y \prec x$이면 $y \preceq x$이므로 둘째 문장은 첫째 문장에서 나온다.

(iv) $x \preceq y$이고 $y \prec z$라 하자. 추이성에 의해 $x \preceq z$이다. $x = z$라고 하면 $y \prec x$이고 $x \preceq y$인데 이는 (iii)에 어긋난다. 따라서 $x \prec z$이다. $x \prec y$이고 $y \preceq z$라 하자. 추이성에 의해 $x \preceq z$이다. $x = z$라고 하면 $x \prec y$이고 $y \preceq x$인데 이는 (iii)에 어긋난다. 따라서 $x \prec z$이다.

**2의 증명.** $R$이 $A$ 위의 엄격한 부분순서라 하자. $x R y$이고 $y R x$라고 하면 추이성에 의해 $x R x$인데, 이는 비반사성에 어긋난다. 따라서 둘은 함께 성립하지 않는다.

$R^{+}$가 부분순서임을 보인다. 모든 $x \in A$에서 $x = x$이므로 $x R^{+} x$이다(반사성). $x R^{+} y$이고 $y R^{+} x$이며 $x \ne y$라고 하자. $x \ne y$이므로 $R^{+}$의 정의에 의해 $x R y$이고 $y R x$인데, 이는 위에서 보인 것에 어긋난다. 따라서 $x = y$이다(반대칭성). $x R^{+} y$이고 $y R^{+} z$라 하자. $x = y$이면 $y R^{+} z$가 곧 $x R^{+} z$이다. $y = z$이면 $x R^{+} y$가 곧 $x R^{+} z$이다. 남은 경우는 $x R y$이고 $y R z$인 경우이고, $R$의 추이성에 의해 $x R z$이므로 $x R^{+} z$이다(추이성).

$R^{+}$의 엄격한 부분이 $R$임을 보인다. $x R y$이면 $x R^{+} y$이고, $x = y$라고 하면 $x R x$가 되어 비반사성에 어긋나므로 $x \ne y$이다. 거꾸로 $x R^{+} y$이고 $x \ne y$이면 $R^{+}$의 정의에 의해 $x R y$이다.

$R$이 엄격한 전순서라 하자. $x, y \in A$에서 $x = y$이면 $x R^{+} y$이고, $x \ne y$이면 $x R y$이거나 $y R x$이므로 $x R^{+} y$이거나 $y R^{+} x$이다. 따라서 $R^{+}$는 전순서이다. 마지막 문장의 $\preceq = \prec^{+}$는 (1)의 (i)를 $\prec^{+}$의 정의와 나란히 놓은 것이다.

**3의 증명.** $\preceq$가 전순서라 하고 $x, y \in P$라 하자. $x = y$이면 (1)의 (ii)에 의해 $x \prec y$도 $y \prec x$도 성립하지 않는다. $x \ne y$이면 $x \preceq y$이거나 $y \preceq x$이므로 $x \prec y$이거나 $y \prec x$이고, (1)의 (iii)에 의해 둘은 함께 성립하지 않는다. 따라서 세 경우 가운데 정확히 하나가 성립한다. 거꾸로 모든 $x, y$에서 세 경우 가운데 하나가 성립하면, 각 경우에 (1)의 (i)에 의해 $x \preceq y$이거나 $y \preceq x$이므로 $\preceq$는 전순서이다.

$\preceq$가 전순서라 하자. (i) (1)의 (ii)에 의해 $\prec$는 엄격한 부분순서이고, $x \ne y$이면 삼분법에 의해 $x \prec y$이거나 $y \prec x$이다. (ii) "$x \preceq y$"가 성립하지 않으면 (1)의 (i)에 의해 $x \prec y$도 $x = y$도 아니므로 삼분법에 의해 $y \prec x$이다. 거꾸로 $y \prec x$이면 (1)의 (iii)에 의해 $x \preceq y$는 성립하지 않는다. "$x \prec y$"가 성립하지 않으면 삼분법에 의해 $x = y$이거나 $y \prec x$이므로 (1)의 (i)에 의해 $y \preceq x$이다. 거꾸로 $y \preceq x$이면 (1)의 (iii)에 의해 $x \prec y$는 성립하지 않는다.

**4의 증명.** $\preceq_Q$는 $Q \times Q$의 부분집합이므로 $Q$ 위의 관계이다. $x, y \in Q$이면 정의에 의해 $(x, y) \in \preceq_Q$인 것은 정확히 $x \preceq y$일 때이다. 반사성, 반대칭성, 추이성은 모두 $Q$의 원소에 대한 조건이고 $Q$의 원소는 $P$의 원소이므로, $\preceq$의 세 성질을 $Q$의 원소에 쓰면 $\preceq_Q$의 세 성질이 된다. 엄격한 부분은 $x \preceq_Q y$이고 $x \ne y$인 것, 곧 $x \preceq y$이고 $x \ne y$인 것이므로 $x \prec y$와 같다. $\preceq$가 전순서이면 $Q$의 두 원소는 $P$의 원소로서 $\preceq$로 비교 가능하므로 $\preceq_Q$로도 비교 가능하다.

**5의 증명.** $\succeq$는 [[inverse-function|역관계]]의 정의에 따라 $\preceq$의 역관계이고, $x, y \in P$에서 $x \succeq y$인 것은 정확히 $y \preceq x$일 때이다. 반사성: $x \preceq x$이므로 $x \succeq x$이다. 반대칭성: $x \succeq y$이고 $y \succeq x$이면 $y \preceq x$이고 $x \preceq y$이므로 $\preceq$의 반대칭성에 의해 $x = y$이다. 추이성: $x \succeq y$이고 $y \succeq z$이면 $z \preceq y$이고 $y \preceq x$이므로 $z \preceq x$, 곧 $x \succeq z$이다. 엄격한 부분은 "$x \succeq y$이고 $x \ne y$", 곧 "$y \preceq x$이고 $y \ne x$"이므로 $y \prec x$, 곧 $x \succ y$와 같다. $x$와 $y$가 $\succeq$로 비교 가능한 것은 $y \preceq x$이거나 $x \preceq y$인 것이므로 $\preceq$로 비교 가능한 것과 같다. 따라서 $\preceq$가 전순서이면 $\succeq$도 전순서이다.

**6의 증명.** (i) 정수 $a$, $b$, $c$에 대하여, [[well-ordering-principle|정렬 원리]]의 정의에 의해 $a \le b$는 "$a < b$ 또는 $a = b$"이다. 반사성: $a = a$이므로 $a \le a$이다. 반대칭성은 같은 항목의 (L2), 추이성은 (Z6)의 둘째 문장이다. 비교 가능성: (Z5)에 의해 $a < b$, $a = b$, $b < a$ 가운데 하나가 성립하므로 $a \le b$이거나 $b \le a$이다. 엄격한 부분: $a < b$이면 $a \le b$이고, (Z5)의 "정확히 하나"에 의해 $a = b$가 아니므로 $a \ne b$이다. 거꾸로 $a \le b$이고 $a \ne b$이면 $\le$의 정의에 의해 $a < b$이다. 따라서 $\le$의 엄격한 부분은 $<$이다. $\mathbb{N} \subseteq \mathbb{Z}$이므로 (4)에 의해 $(\mathbb{N}, \le)$는 전순서집합이고 그 엄격한 부분은 $<$를 $\mathbb{N}$의 원소에 쓴 것이다.

(ii) 실수 $a$, $b$, $c$에 대하여, [[real-order-axioms]]의 정의에 의해 $a \le b$는 "$a < b$이거나 $a = b$"이다. [[order-properties-of-reals]]의 (1)의 (iv)에 의해 $a \le a$이고 $a \le b$이거나 $b \le a$이며, (1)의 (ii)가 반대칭성, (1)의 (v)의 셋째 문장이 추이성이다. 엄격한 부분: $a < b$이면 $a \le b$이고 (1)의 (i)에 의해 $a \ne b$이다. 거꾸로 $a \le b$이고 $a \ne b$이면 정의에 의해 $a < b$이다.

(iii) $A$, $B$, $C \in \mathscr{P}(X)$라 하자. 반사성: $A$의 모든 원소는 $A$의 원소이므로 [[subset]]의 정의에 의해 $A \subseteq A$이다. 반대칭성: $A \subseteq B$이고 $B \subseteq A$이면 $A$의 원소는 모두 $B$의 원소이고 $B$의 원소는 모두 $A$의 원소이므로 두 집합의 원소가 정확히 일치하고, [[set]]의 정의에 의해 $A = B$이다. 추이성: $A \subseteq B$이고 $B \subseteq C$이면 대상 $x$가 $x \in A$일 때 $x \in B$이고 따라서 $x \in C$이므로 $A \subseteq C$이다. 엄격한 부분은 $\prec$의 정의 그대로 "$A \subseteq B$이고 $A \ne B$"이다. 마지막 문장은 $\mathcal{A} \subseteq \mathscr{P}(X)$에 (4)를 쓴 것이다.
:::

## 예시와 반례

:::example[성분마다 비교하는 순서]
$P = \mathbb{N} \times \mathbb{N}$ 위에서 $(a, b) \preceq (c, d)$를 "$a \le c$이고 $b \le d$"로 정합니다(부등호는 정수의 순서). 이것은 부분순서입니다. 반사성은 $a \le a$, $b \le b$에서, 반대칭성은 성분마다 [[well-ordering-principle|정렬 원리]]의 (L2)를 써서 $a = c$, $b = d$를 얻는 것에서, 추이성은 성분마다 (Z6)에서 나옵니다.

전순서는 아닙니다. $(1, 2)$와 $(2, 1)$을 보면 $1 \le 2$이지만 $2 \le 1$은 아니므로 $(1, 2) \preceq (2, 1)$이 아니고, 같은 까닭으로 $(2, 1) \preceq (1, 2)$도 아닙니다. 두 원소는 비교할 수 없습니다. 엄격한 부분에서는 $(1, 1) \prec (1, 2)$입니다. 첫째 성분은 같고 둘째 성분만 커졌지만 두 쌍이 다르므로 $\prec$가 성립합니다.
:::

:::example[엄격한 부분순서에 대각선을 더하기]
$A = \{1, 2, 3\}$ 위의 관계 $R = \{(1, 3), (2, 3)\}$을 봅시다. $(x, x)$ 꼴의 쌍이 없으므로 비반사적입니다. $x R y$이고 $y R z$인 경우는 $y$가 첫째 성분인 쌍이 $R$에 있어야 하는데 $y = 3$을 첫째 성분으로 하는 쌍이 없으므로 그런 경우가 없고, 추이성은 저절로 성립합니다. 따라서 $R$은 엄격한 부분순서입니다.

(2)에 의해 $R^{+} = \{(1, 1), (2, 2), (3, 3), (1, 3), (2, 3)\}$은 부분순서입니다. $1$과 $2$는 $(1, 2) \notin R^{+}$, $(2, 1) \notin R^{+}$이므로 비교할 수 없고, 따라서 $R^{+}$는 전순서가 아닙니다.
:::

:::counterexample[제곱으로 비교하는 관계]
$\mathbb{Z}$ 위에서 $x R y$를 "$x^2 \le y^2$"로 정합니다(정수 $x^2 = xx$와 $y^2$를 정수의 순서로 비교합니다). $x^2 \le x^2$이므로 반사적이고, $x^2 \le y^2$이고 $y^2 \le z^2$이면 [[well-ordering-principle|정렬 원리]]의 (Z6)에 의해 $x^2 \le z^2$이므로 추이적입니다. 그러나 $1^2 = (-1)^2 = 1$이므로 $1 R (-1)$이고 $(-1) R 1$인데 $1 \ne -1$이어서 반대칭적이 아닙니다. 그래서 이 관계는 부분순서가 아닙니다. 서로 다른 두 원소의 제곱이 같아 서로가 서로의 "이하"가 된 것이 반대칭성을 깨뜨렸습니다.
:::

:::counterexample[정수의 작다는 관계]
$\mathbb{Z}$ 위의 $<$는 $1 < 1$이 거짓이므로 반사적이 아니고, 따라서 부분순서가 아닙니다. $<$는 엄격한 부분순서이고, (6)의 (i)에 의해 그것으로 만든 $<^{+}$가 $\le$입니다.
:::

## 확인 질문

:::check[$A = \{1, 2, 3\}$ 위의 관계 $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$은 부분순서인가?]
아닙니다. 반사적이고, 서로 다른 $x$, $y$에서 $x R y$와 $y R x$가 함께 성립하는 쌍이 없으므로 반대칭적이기도 합니다. 그러나 $1 R 2$이고 $2 R 3$인데 $(1, 3) \notin R$이므로 추이적이 아닙니다.
:::

:::check[원소가 하나인 집합 $\{a\}$ 위의 부분순서는 몇 개인가?]
하나입니다. $\{a\}$ 위의 관계는 $\{a\} \times \{a\} = \{(a, a)\}$의 부분집합이므로 $\emptyset$과 $\{(a, a)\}$ 둘뿐입니다. $\emptyset$은 $a R a$가 성립하지 않아 반사적이 아닙니다. $\{(a, a)\}$는 반사적이고, 반대칭성과 추이성은 쓰이는 원소가 모두 $a$이므로 성립합니다. 이 순서는 전순서이기도 합니다.
:::
