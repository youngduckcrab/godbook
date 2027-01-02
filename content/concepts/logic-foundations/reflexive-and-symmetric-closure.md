---
title: 관계의 폐포, 반사 폐포와 대칭 폐포
title_en: Closures of a Relation, Reflexive and Symmetric Closure
aliases: [관계의 폐포, 반사 폐포, 대칭 폐포, 반사적 닫힘, 대칭적 닫힘, closure of a relation, reflexive closure, symmetric closure]
kind: definition
field: logic-foundations
msc: ["03E20"]
level: undergrad
summary: 관계 R을 포함하면서 정해진 성질을 갖는 관계 가운데 가장 작은 것을 그 성질에 대한 R의 폐포라 한다. 반사 폐포는 R에 대각선을 더한 것이고 대칭 폐포는 R에 역관계를 더한 것이다.
requires: [set, subset, set-operations, power-set, family-of-sets, cartesian-product, relation, properties-of-relations, equivalence-relation, inverse-function, partial-order, composition-of-relations]
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.5절 Closure Operations on Relations, 정의 Transitive Closure, S65.xml:12, 연습 5, S65.xml:327, 연습 8, S65.xml:367"
    checked: original
    note: "출처는 추이 폐포를 R 을 포함하는 가장 작은 추이적 관계로 정하고, 연습 5 에서 이를 본떠 반사 폐포와 대칭 폐포를 정하게 한다. 연습 5 의 답은 반사 폐포가 r 과 {(x, x) : x ∈ A}의 합집합이라고 적는다. 그것이 (3)이다. 연습 8 은 r 을 포함하는 추이적 관계 전체의 교집합이 추이 폐포임을 보이는 문제이고, (2)는 같은 논증을 교집합으로 보존되는 아무 성질에 대해 적은 것이다. 연습 8 의 문제는 교집합이라고 적고, 풀이는 식에 합집합 기호를 적은 뒤 모든 추이적 관계 s 에 쌍이 속한다는 것을 써서 논증한다. 이 항목은 성질을 A 위의 관계들의 집합으로 적는다. 예시 '부등호의 반사 폐포'는 연습 5(d)의 관계를 정수에서 다룬 것이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Logic/Relation.lean:389, ReflGen; 398, SymmGen; 641, reflGen_minimal"
    checked: original
    note: "ReflGen 은 반사 폐포, SymmGen 은 대칭 폐포이고, reflGen_minimal 은 (3)에서 반사 폐포가 가장 작다는 부분이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$A$는 집합이고 $R$, $S$, $T$는 $A$ 위의 [[relation|관계]], 곧 $A \times A$의 부분집합이다. $i_A = \{(x, x) : x \in A\}$와 역관계 $R^{-1}$은 [[inverse-function|역관계와 역함수]]의 것이다.

**성질에 대한 폐포.** 관계의 성질은 그 성질을 갖는 관계를 모두 모은 집합으로 정해진다. 그래서 $A \times A$의 부분집합들의 집합 $\mathcal{Q} \subseteq \mathscr{P}(A \times A)$를 "$A$ 위의 관계의 성질"로 본다. $T$가 $R$의 **$\mathcal{Q}$-폐포**($\mathcal{Q}$-closure)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- $T \in \mathcal{Q}$이고 $R \subseteq T$이다.
- $S \in \mathcal{Q}$이고 $R \subseteq S$인 모든 $S$에서 $T \subseteq S$이다.

곧 $R$을 포함하고 성질 $\mathcal{Q}$를 갖는 관계 가운데 가장 작은 것이다. $\mathcal{Q}$가 반사적인 관계 전체이면 **반사 폐포**(reflexive closure), 대칭적인 관계 전체이면 **대칭 폐포**(symmetric closure), 추이적인 관계 전체이면 **추이 폐포**(transitive closure)라 한다. 위상공간의 폐포와는 다른 말이다.

다음이 성립한다.

1. (유일성) $R$의 $\mathcal{Q}$-폐포는 있으면 하나뿐이다. $R \in \mathcal{Q}$이면 $R$의 $\mathcal{Q}$-폐포는 $R$이다. $R \subseteq S$이고 $R$, $S$의 $\mathcal{Q}$-폐포가 각각 $R'$, $S'$이면 $R' \subseteq S'$이다.
2. (있을 조건) $A \times A \in \mathcal{Q}$이고, $\mathcal{Q}$의 공집합이 아닌 모든 부분집합 $\mathcal{T}$에서 교집합 $\bigcap \mathcal{T}$가 $\mathcal{Q}$에 속한다고 하자. 그러면 모든 $R$에 $\mathcal{Q}$-폐포가 있고, 그것은 $R$을 포함하는 $\mathcal{Q}$의 원소 전체의 교집합이다. 반사적인 관계, 대칭적인 관계, 추이적인 관계, [[equivalence-relation|동치관계]] 전체의 집합은 각각 이 가정을 만족한다.
3. (반사 폐포) $R$의 반사 폐포는 $R \cup i_A$이다. 이것을 $\operatorname{rc}(R)$로 쓴다.
4. (대칭 폐포) $R$의 대칭 폐포는 $R \cup R^{-1}$이다. 이것을 $\operatorname{sy}(R)$로 쓴다.
5. (순서를 바꾸어도 된다) $\operatorname{rc}(\operatorname{sy}(R)) = \operatorname{sy}(\operatorname{rc}(R)) = R \cup R^{-1} \cup i_A$이고, 이것은 $R$을 포함하는 반사적이고 대칭적인 관계 가운데 가장 작다.
:::

:::english
Let $A$ be a set and let $R$, $S$, $T$ be relations on $A$, that is, subsets of $A \times A$. The set $i_A = \{(x, x) : x \in A\}$ and the inverse relation $R^{-1}$ are as defined earlier.

**Closure with respect to a property.** A property of relations is determined by the set of all relations that have it. So we regard a set $\mathcal{Q} \subseteq \mathscr{P}(A \times A)$ of subsets of $A \times A$ as a "property of relations on $A$". We say that $T$ is the **$\mathcal{Q}$-closure** of $R$ exactly when both of the following hold.

- $T \in \mathcal{Q}$ and $R \subseteq T$.
- $T \subseteq S$ for every $S$ with $S \in \mathcal{Q}$ and $R \subseteq S$.

That is, $T$ is the smallest relation that contains $R$ and has the property $\mathcal{Q}$. If $\mathcal{Q}$ consists of all reflexive relations we speak of the **reflexive closure**, if it consists of all symmetric relations of the **symmetric closure**, and if it consists of all transitive relations of the **transitive closure**. This is a different notion from the closure in a topological space.

The following hold.

1. (Uniqueness) If $R$ has a $\mathcal{Q}$-closure, it has only one. If $R \in \mathcal{Q}$, then the $\mathcal{Q}$-closure of $R$ is $R$. If $R \subseteq S$ and $R$, $S$ have $\mathcal{Q}$-closures $R'$, $S'$ respectively, then $R' \subseteq S'$.
2. (A condition for existence) Suppose that $A \times A \in \mathcal{Q}$ and that the intersection $\bigcap \mathcal{T}$ belongs to $\mathcal{Q}$ for every non-empty subset $\mathcal{T}$ of $\mathcal{Q}$. Then every $R$ has a $\mathcal{Q}$-closure, and it is the intersection of all elements of $\mathcal{Q}$ that contain $R$. The sets of all reflexive relations, of all symmetric relations, of all transitive relations and of all equivalence relations each satisfy this assumption.
3. (Reflexive closure) The reflexive closure of $R$ is $R \cup i_A$. We write it $\operatorname{rc}(R)$.
4. (Symmetric closure) The symmetric closure of $R$ is $R \cup R^{-1}$. We write it $\operatorname{sy}(R)$.
5. (The order does not matter) $\operatorname{rc}(\operatorname{sy}(R)) = \operatorname{sy}(\operatorname{rc}(R)) = R \cup R^{-1} \cup i_A$, and this is the smallest relation that contains $R$ and is both reflexive and symmetric.
:::

## 직관

어떤 도시의 길이 모두 일방통행이라고 합시다. 모든 길을 양방향으로 바꾸되 새로 까는 길은 가장 적게 하고 싶습니다. 할 일은 분명합니다. 길마다 반대 방향을 하나씩 더하면 됩니다. 꼭 필요한 것만 더했으므로 이보다 적게는 할 수 없습니다. 이것이 대칭 폐포 $R \cup R^{-1}$입니다.

폐포는 이런 "성질을 갖출 때까지, 꼭 필요한 것만 더하기"를 아무 성질에나 적용한 말입니다. 그런데 꼭 필요한 것만 더한 결과가 늘 있는 것은 아닙니다. 아무리 더해도 그 성질이 생기지 않을 수도 있고, 더하는 방법이 여럿인데 그 가운데 가장 작은 것이 없을 수도 있습니다. (2)는 이런 일이 없다고 말해 주는 조건입니다. 전체 관계 $A \times A$가 그 성질을 가지면 적어도 하나는 있고, 교집합이 그 성질을 지키면 모두 겹친 부분이 가장 작은 것이 됩니다. 아래의 두 반례는 이 두 가정이 하나씩 깨진 경우입니다.

(3)과 (4)는 답을 한 번에 적을 수 있는 쉬운 경우입니다. 추이 폐포는 한 번에 끝나지 않을 수 있습니다. 쌍을 더하면 새로 이어지는 길이 생겨 또 더해야 할 때가 있기 때문입니다.

:::remark[(1), (2)의 증명]
**(1)** $T$와 $T'$이 모두 $R$의 $\mathcal{Q}$-폐포이면, $T'$은 $R$을 포함하는 $\mathcal{Q}$의 원소이므로 $T \subseteq T'$이고, 역할을 바꾸면 $T' \subseteq T$이다. 따라서 $T = T'$이다. $R \in \mathcal{Q}$이면 $R$은 첫째 조건을 만족하고, $R \subseteq S$인 모든 $S$에서 $R \subseteq S$이므로 둘째 조건도 만족한다. 끝으로 $R \subseteq S \subseteq S'$이고 $S' \in \mathcal{Q}$이므로 $R'$의 둘째 조건에 의해 $R' \subseteq S'$이다.

**(2)** $\mathcal{T}$를 $R \subseteq S$인 $S \in \mathcal{Q}$ 전체의 집합이라 하자. $A \times A \in \mathcal{T}$이므로 $\mathcal{T}$는 공집합이 아니고, 가정에 의해 $T = \bigcap \mathcal{T}$는 $\mathcal{Q}$에 속한다. 모든 $S \in \mathcal{T}$에서 $R \subseteq S$이므로 [[family-of-sets|집합족의 합집합과 교집합]]의 (2)에 의해 $R \subseteq T$이고, 같은 항목의 (1)에 의해 모든 $S \in \mathcal{T}$에서 $T \subseteq S$이다. 곧 $T$는 $R$의 $\mathcal{Q}$-폐포이다.

네 성질이 가정을 만족하는 것을 본다. $A \times A$는 모든 순서쌍을 담으므로 반사적이고 대칭적이고 추이적이며, 따라서 동치관계이다. $\mathcal{T}$가 공집합이 아니고 $T = \bigcap \mathcal{T}$라 하자. $\mathcal{T}$의 원소가 모두 반사적이면 $x \in A$마다 $(x, x)$가 모든 $S \in \mathcal{T}$에 속하므로 $(x, x) \in T$이다. 모두 대칭적이면, $(x, y) \in T$일 때 모든 $S \in \mathcal{T}$에서 $(x, y) \in S$이고 따라서 $(y, x) \in S$이므로 $(y, x) \in T$이다. 모두 추이적이면, $(x, y), (y, z) \in T$일 때 모든 $S \in \mathcal{T}$에서 두 쌍이 $S$에 속하고 따라서 $(x, z) \in S$이므로 $(x, z) \in T$이다. 모두 동치관계이면 세 경우를 합쳐 $T$도 동치관계이다.
:::

:::remark[(3)–(5)의 증명]
[[composition-of-relations|관계의 합성]]의 (7)에 의해 반사적인 것은 $i_A$를 포함하는 것과 같고, 대칭적인 것은 역관계가 자신에 포함되는 것과 같다.

**(3)** $R \cup i_A$는 $i_A$를 포함하므로 반사적이고 $R$을 포함한다. $S$가 반사적이고 $R \subseteq S$이면 $i_A \subseteq S$이므로 $R \cup i_A \subseteq S$이다.

**(4)** $(x, y) \in R \cup R^{-1}$이면, $(x, y) \in R$일 때 $(y, x) \in R^{-1}$이고, $(x, y) \in R^{-1}$일 때 $(y, x) \in R$이다. 어느 경우에나 $(y, x) \in R \cup R^{-1}$이므로 이 관계는 대칭적이다. $R$을 포함하는 것은 분명하다. $S$가 대칭적이고 $R \subseteq S$라 하자. $(y, x) \in R^{-1}$이면 $(x, y) \in R \subseteq S$이므로 $(y, x) \in S$이다. 곧 $R^{-1} \subseteq S$이고, 따라서 $R \cup R^{-1} \subseteq S$이다.

**(5)** (3)과 (4)에 의해 $\operatorname{rc}(\operatorname{sy}(R)) = (R \cup R^{-1}) \cup i_A$이다. 또 $\operatorname{sy}(\operatorname{rc}(R)) = (R \cup i_A) \cup (R \cup i_A)^{-1}$이고, 순서쌍을 뒤집는 것은 합집합의 원소마다 하는 일이며 $(i_A)^{-1} = i_A$이므로 $(R \cup i_A)^{-1} = R^{-1} \cup i_A$이다. 그러므로 두 관계는 모두 $U = R \cup R^{-1} \cup i_A$이다. $U$는 첫째 꼴에서 반사적이고 둘째 꼴에서 대칭적이며 $R$을 포함한다. $S$가 반사적이고 대칭적이며 $R \subseteq S$이면 (4)에 의해 $\operatorname{sy}(R) \subseteq S$이고, (3)을 $\operatorname{sy}(R)$에 쓰면 $U = \operatorname{rc}(\operatorname{sy}(R)) \subseteq S$이다.
:::

## 예시와 반례

:::example[세 원소 위의 폐포]
$A = \{1, 2, 3\}$, $R = \{(1, 1), (1, 2), (3, 2)\}$라 합시다.

- 반사 폐포: 빠진 대각선 $(2, 2)$, $(3, 3)$을 더합니다. $\operatorname{rc}(R) = \{(1, 1), (2, 2), (3, 3), (1, 2), (3, 2)\}$입니다.
- 대칭 폐포: $R^{-1} = \{(1, 1), (2, 1), (2, 3)\}$을 더합니다. $\operatorname{sy}(R) = \{(1, 1), (1, 2), (2, 1), (2, 3), (3, 2)\}$입니다.
- 둘 다: $\operatorname{rc}(\operatorname{sy}(R))$은 대칭 폐포에 $(2, 2)$, $(3, 3)$을 더한 $7$개의 쌍입니다.
:::

:::example[부등호의 반사 폐포]
$\mathbb{Z}$ 위의 $<$의 반사 폐포는 $\{(x, y) : x < y \text{ 또는 } x = y\}$, 곧 $\le$입니다. 대칭 폐포는 $\{(x, y) : x < y \text{ 또는 } y < x\}$이고, 이것은 $x \ne y$라는 관계입니다. [[partial-order|부분순서와 전순서]]의 (6)에 의해 $\le$는 $\mathbb{Z}$ 위의 전순서이고 $<$는 그 엄격한 부분이므로, 같은 항목의 (3)에 의해 $x < y$, $x = y$, $y < x$ 가운데 정확히 하나가 성립하기 때문입니다.
:::

:::counterexample[비반사적이라는 성질과 반대칭적이라는 성질]
폐포가 없는 성질도 있습니다. 비반사적이라는 것과 반대칭적이라는 것은 [[partial-order|부분순서와 전순서]]의 뜻입니다.

- 비반사적: $(1, 1) \in R$이면 $R$을 포함하는 관계에도 $(1, 1)$이 있으므로 비반사적인 것이 없습니다.
- 반대칭적: $R = \{(1, 2), (2, 1)\}$을 포함하는 관계는 $(1, 2)$와 $(2, 1)$을 함께 가지므로 반대칭적일 수 없습니다.

두 성질 모두 쌍을 더할수록 지키기 어려워집니다. $A$의 원소가 $2$개 이상이면 $A \times A$가 이 성질들을 갖지 않으므로 (2)의 첫째 가정이 깨집니다.
:::

:::counterexample[가장 작은 것이 없는 성질]
$A = \{1, 2\}$이고 $\mathcal{Q}$가 "모든 $x, y \in A$에서 $x S y$이거나 $y S x$"인 관계 $S$ 전체의 집합이라 합시다. $A \times A \in \mathcal{Q}$이지만 $R = i_A$의 $\mathcal{Q}$-폐포는 없습니다. $S_1 = i_A \cup \{(1, 2)\}$와 $S_2 = i_A \cup \{(2, 1)\}$은 모두 $\mathcal{Q}$에 속하고 $R$을 포함합니다. 폐포 $T$가 있다면 $T \subseteq S_1 \cap S_2 = i_A$이어야 하는데, $i_A$에는 $(1, 2)$도 $(2, 1)$도 없어 $i_A \notin \mathcal{Q}$입니다. $i_A$의 부분집합도 같은 까닭으로 $\mathcal{Q}$에 속하지 않습니다. 여기서는 (2)의 둘째 가정이 깨집니다.
:::

## 확인 질문

:::check[$A = \{1, 2, 3\}$ 위의 $R = \emptyset$의 반사 폐포, 대칭 폐포, 추이 폐포를 구하라.]
반사 폐포는 $\emptyset \cup i_A = i_A$입니다. 대칭 폐포는 $\emptyset \cup \emptyset^{-1} = \emptyset$입니다. 공집합은 두 쌍을 이을 일이 없어 추이적이므로 (1)에 의해 추이 폐포도 $\emptyset$입니다.
:::

:::check[$R$의 대칭 폐포가 반사적이면 $R$도 반사적인가?]
그렇습니다. $x \in A$이면 $(x, x) \in R \cup R^{-1}$입니다. $(x, x) \in R^{-1}$은 $(x, x)$를 뒤집은 $(x, x)$가 $R$에 속한다는 뜻이므로, 어느 경우에나 $(x, x) \in R$입니다. 대칭 폐포는 대각선을 새로 만들지 않습니다.
:::
