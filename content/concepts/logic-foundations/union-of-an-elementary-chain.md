---
title: 초등 사슬의 합집합
title_en: Unions of elementary chains
aliases: [초등 사슬, 부분구조의 사슬, 초등 사슬 정리, elementary chain, union of a chain of structures, Tarski's elementary chain theorem]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 차례로 다음 것의 부분구조인 구조의 열에는 모두를 부분구조로 갖는 합집합 구조가 하나 정해진다. 차례로 초등 부분구조이면 각 항은 합집합의 초등 부분구조이다. 초등이 아닌 사슬에서도 전칭 양화사 뒤에 존재 양화사가 오는 꼴의 문장은 합집합에서 보존되지만 다른 꼴의 문장은 그렇지 않을 수 있다.
requires: [elementary-substructure, tarski-vaught-test, substructure, quantifier-free-formulas-and-embeddings, formula-with-parameters, theory-and-elementary-equivalence, first-order-language, term-and-first-order-formula, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, sequence-of-sets, well-ordering-principle, orders-and-graphs-as-structures, mathematical-induction]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Elementary chains 절, Lemma lem_el_chain 과 증명, 그 뒤의 첫 연습문제, elementarity.tex:1214–1271"
    checked: original
    note: "출처는 순서수로 번호를 붙인 구조의 사슬에서 합집합을 정의하고, 초등 사슬의 각 항이 합집합의 초등 부분구조임을 논리식의 구조에 대한 귀납으로 증명한다. 이 항목은 자연수로 번호를 붙인 열만 다루고, 합집합의 해석이 잘 정해진다는 것을 따로 증명한다((1), (2)). 1267–1271행의 연습문제가 모든 항이 한 구조의 초등 부분구조이면 합집합도 그러하다는 (4)이다. 출처는 이 연습문제에 보조정리 lem_el_chain 이 필요하지 않다고 적는데, 이 항목은 (2)에서 바로 끌어낸다."
  - ref: mathlib4-model-theory
    loc: "DirectLimit, instStructureDirectLimit, of, Equiv_iSup, DirectLimit.lean:153–155, 228–278, 459–472"
    checked: original
    note: "출처는 매장으로 이어진 구조들의 직접극한에 해석을 주고, 부분구조가 커지는 열에서 직접극한이 합집합인 부분구조와 동형임을 보인다. 이 항목의 (1)은 부분집합의 합집합만 다루므로 몫을 만들지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘는 [[first-order-language|1차 언어]]의 것이고, 구조, 정의역, 해석은 [[structure-for-a-language|L-구조]]의 것이다. 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 부분구조는 [[substructure|부분구조와 매장]]의 것이고, 양화사 없는 논리식과 $Q x_{n+1} \cdots Q x_{n+m} B$는 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이며, 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 집합열과 $\bigcup_{k=1}^{\infty}$는 [[sequence-of-sets|집합열과 그 합집합·교집합]]의 것이다.

**부분구조의 사슬.** $M$이 어휘, $X$가 집합이고, 자연수 $k$마다 정의역 $D_k$가 $X$의 부분집합인 $M$-구조 $\mathfrak{M}_k = (D_k, I_k)$가 $k$의 함수로 주어져 있다고 하자. 모든 자연수 $k$에서 $\mathfrak{M}_k$가 $\mathfrak{M}_{k+1}$의 부분구조이면 $(\mathfrak{M}_k)$를 **부분구조의 사슬**이라 하고, 모든 자연수 $k$에서 $\mathfrak{M}_k$가 $\mathfrak{M}_{k+1}$의 초등 부분구조이면 **초등 사슬**(elementary chain)이라 한다. 초등 사슬은 부분구조의 사슬이다. 순서집합의 사슬이나 단체 복합체의 사슬과 다른 말이고, 여기서는 구조의 열이 통째로 주어진 것만 다룬다.

다음이 성립한다. $(\mathfrak{M}_k)$는 부분구조의 사슬이고 $D_\infty = \bigcup_{k=1}^{\infty} D_k$이다.

1. (합집합) $j \le k$이면 $\mathfrak{M}_j$는 $\mathfrak{M}_k$의 부분구조이다. $D_\infty$의 원소의 유한 열은 어떤 자연수 $m$에서 $D_m$의 원소의 열이다. 정의역이 $D_\infty$이고 모든 $\mathfrak{M}_k$를 부분구조로 갖는 $M$-구조가 정확히 하나 있다. 이것을 사슬의 **합집합**이라 하고 $\mathfrak{M}_\infty = (D_\infty, I_\infty)$로 쓴다. $M$의 $k$자리 항 기호 $f$와 $w \in D_m^{\{1, \dots, k\}}$에서 $I_\infty(f)(w) = I_m(f)(w)$이고, 관계 기호 $R$에서 $I_\infty(R) = \bigcup_{m=1}^{\infty} I_m(R)$이다.
2. (초등 사슬) $(\mathfrak{M}_k)$가 초등 사슬이면, $j \le k$일 때 $\mathfrak{M}_j$는 $\mathfrak{M}_k$의 초등 부분구조이고, 모든 $\mathfrak{M}_k$는 $\mathfrak{M}_\infty$의 초등 부분구조이다. 특히 $\mathfrak{M}_\infty \equiv \mathfrak{M}_1$이고, $\mathfrak{M}_1$이 $M$-문장의 집합 $T$의 모형이면 $\mathfrak{M}_\infty$도 그러하다.
3. (합집합에서 보존되는 문장) $n, m \ge 0$이 정수이고 $B$가 양화사 없는 $(n + m)$-논리식이라 하자. $M$-문장
   $$
   \forall x_1 \cdots \forall x_n\, (\exists x_{n+1} \cdots \exists x_{n+m} B)
   $$
   이 모든 $\mathfrak{M}_k$에서 참이면 $\mathfrak{M}_\infty$에서 참이다. 그래서 $T$의 모든 원소가 이런 꼴이고 모든 $\mathfrak{M}_k$가 $T$의 모형이면 $\mathfrak{M}_\infty$는 $T$의 모형이다. 여기서는 초등 사슬일 것을 요구하지 않는다.
4. (한 구조 안의 사슬) $\mathfrak{M}'$이 $M$-구조이고 모든 $\mathfrak{M}_k$가 $\mathfrak{M}'$의 초등 부분구조이면, $(\mathfrak{M}_k)$는 초등 사슬이고 $\mathfrak{M}_\infty$는 $\mathfrak{M}'$의 초등 부분구조이다.
5. (초등이 아니면) 모든 $\mathfrak{M}_k$가 서로 동형이지만 $\mathfrak{M}_\infty \equiv \mathfrak{M}_1$이 아닌, $L_<$-구조의 부분구조의 사슬이 있다.
:::

:::english
**Chains of substructures.** Let $M$ be a vocabulary and $X$ a set, and suppose that for every natural number $k$ an $M$-structure $\mathfrak{M}_k = (D_k, I_k)$ with $D_k \subseteq X$ is given, as a function of $k$. If $\mathfrak{M}_k$ is a substructure of $\mathfrak{M}_{k+1}$ for every $k$, $(\mathfrak{M}_k)$ is a **chain of substructures**; if $\mathfrak{M}_k$ is an elementary substructure of $\mathfrak{M}_{k+1}$ for every $k$, it is an **elementary chain**. Only sequences given as a whole are considered.

Let $(\mathfrak{M}_k)$ be a chain of substructures and $D_\infty = \bigcup_{k=1}^{\infty} D_k$.

1. (The union) If $j \le k$, then $\mathfrak{M}_j$ is a substructure of $\mathfrak{M}_k$. Every finite sequence in $D_\infty$ is a sequence in $D_m$ for some $m$. There is exactly one $M$-structure with domain $D_\infty$ that has every $\mathfrak{M}_k$ as a substructure. It is called the **union** of the chain and written $\mathfrak{M}_\infty = (D_\infty, I_\infty)$. For a $k$-ary term symbol $f$ and $w \in D_m^{\{1, \dots, k\}}$ we have $I_\infty(f)(w) = I_m(f)(w)$, and $I_\infty(R) = \bigcup_{m=1}^{\infty} I_m(R)$ for relation symbols $R$.
2. (Elementary chains) If $(\mathfrak{M}_k)$ is an elementary chain, then $\mathfrak{M}_j$ is an elementary substructure of $\mathfrak{M}_k$ for $j \le k$, and every $\mathfrak{M}_k$ is an elementary substructure of $\mathfrak{M}_\infty$. In particular $\mathfrak{M}_\infty \equiv \mathfrak{M}_1$, and if $\mathfrak{M}_1$ is a model of a set $T$ of $M$-sentences, so is $\mathfrak{M}_\infty$.
3. (Sentences preserved by unions) Let $n, m \ge 0$ be integers and $B$ a quantifier-free $(n + m)$-formula. If the $M$-sentence $\forall x_1 \cdots \forall x_n (\exists x_{n+1} \cdots \exists x_{n+m} B)$ is true in every $\mathfrak{M}_k$, it is true in $\mathfrak{M}_\infty$. Hence if all elements of $T$ have this form and every $\mathfrak{M}_k$ is a model of $T$, then $\mathfrak{M}_\infty$ is a model of $T$. The chain is not required to be elementary here.
4. (Chains inside one structure) If $\mathfrak{M}'$ is an $M$-structure and every $\mathfrak{M}_k$ is an elementary substructure of $\mathfrak{M}'$, then $(\mathfrak{M}_k)$ is an elementary chain and $\mathfrak{M}_\infty$ is an elementary substructure of $\mathfrak{M}'$.
5. (Without elementarity) There is a chain of substructures of $L_<$-structures in which all $\mathfrak{M}_k$ are isomorphic to one another but $\mathfrak{M}_\infty \equiv \mathfrak{M}_1$ fails.
:::

## 직관

커지는 구조의 열이 있으면, 원소를 모두 모은 집합 위에 해석을 정하고 싶어집니다. 함수의 값을 물을 때 넣는 원소는 유한 개이므로, 그 원소들이 모두 들어 있는 항이 있습니다. 그 항에서 값을 읽으면 됩니다. 어느 항에서 읽어도 값이 같다는 것은 앞의 것이 뒤의 것의 부분구조이기 때문입니다.

합집합에서 무엇이 참인지는 더 조심해야 합니다. "모든 원소에 대해 더 작은 원소가 있다"는 말은 어느 항에서도 거짓이면서 합집합에서 참일 수 있습니다. 항이 커질 때마다 없던 원소가 새로 들어와 말의 참을 바꾸기 때문입니다. 초등 사슬에서는 이런 일이 없습니다. 합집합에서 어떤 원소가 해이면 그 원소는 어떤 뒤의 항에 들어 있고, 초등이라는 가정이 그 해가 있다는 사실을 앞의 항으로 되돌려 줍니다.

## 증명

:::idea
(1)은 유한 개의 원소가 한 항에 모두 든다는 것이다. (2)는 모든 $k$에서 한꺼번에 하는 논리식에 대한 귀납이다. 존재 양화사에서 해가 뒤의 항에 있을 때 초등이라는 가정을 쓴다. (3)은 존재 논리식이 위로 간다는 것이다.
:::

:::hint
(2)의 귀납에서 $\mathfrak{M}_\infty \models \exists x E[s]$의 해 $b$가 $D_k$에 들지 않으면, $b$가 드는 $D_m$을 써서 무엇을 말할 수 있는가?
:::

:::proof
**(1)** 첫 문장은 $k$에 대한 귀납과 [[substructure|부분구조와 매장]]의 (3)에서 나온다. 특히 $j \le k$이면 $D_j \subseteq D_k$이다. $a \in D_\infty$에 $a \in D_m$인 가장 작은 자연수 $m$을 $m(a)$로 쓰자([[well-ordering-principle|정렬 원리]]). $D_\infty$의 원소의 길이 $l$인 열 $\langle a_1, \dots, a_l \rangle$은, $m$을 $1, m(a_1), \dots, m(a_l)$ 가운데 가장 큰 것으로 잡으면 $D_m$의 원소의 열이다. $l = 0$이면 $m = 1$이다.

해석을 정한다. $f$가 $k$자리 항 기호이고 $w \in D_\infty^{\{1, \dots, k\}}$이면, $w$가 $D_m$의 원소의 열인 가장 작은 $m$에서 $I_\infty(f)(w) = I_m(f)(w)$로 둔다. $w$가 $D_{m'}$의 원소의 열이면 $m \le m'$이고 $\mathfrak{M}_m$이 $\mathfrak{M}_{m'}$의 부분구조이므로 $I_{m'}(f)(w) = I_m(f)(w) = I_\infty(f)(w)$이다. $k$자리 관계 기호 $R$에서 $I_\infty(R) = \bigcup_{m=1}^{\infty} I_m(R)$로 둔다. $D_1 \ne \emptyset$이므로 $(D_\infty, I_\infty)$는 $M$-구조이다.

$\mathfrak{M}_j$가 부분구조임을 보인다. 항 기호의 조건은 방금 보았다. $w \in D_j^{\{1, \dots, k\}}$이고 $w \in I_\infty(R)$이면 $w \in I_l(R)$인 $l$이 있다. $j \le l$이면 $\mathfrak{M}_j$가 $\mathfrak{M}_l$의 부분구조이므로, $l < j$이면 $\mathfrak{M}_l$이 $\mathfrak{M}_j$의 부분구조이므로 $w \in I_j(R)$이다. 거꾸로는 $I_j(R) \subseteq I_\infty(R)$이다.

$(D_\infty, J)$도 모든 $\mathfrak{M}_k$를 부분구조로 갖는다고 하자. $D_\infty$ 위의 길이 $k$인 열 $w$는 어떤 $D_m$의 원소의 열이고, 부분구조의 조건에 의해 $J(f)(w) = I_m(f)(w) = I_\infty(f)(w)$이며, $w \in J(R)$, $w \in I_m(R)$, $w \in I_\infty(R)$는 같은 조건이다. 그래서 $J = I_\infty$이다.

**(2)** 첫 문장은 $k$에 대한 귀납과 [[elementary-substructure|초등 부분구조와 초등 매장]]의 (3)에서 나온다. 다음을 $M$-논리식 $A$에 대한 귀납으로 보인다.

모든 자연수 $k$와 $D_k$ 위의 모든 할당 $s$에서, $\mathfrak{M}_k \models A[s]$인 것은 정확히 $\mathfrak{M}_\infty \models A[s]$일 때이다.

$A$가 원자 논리식이면 (1)과 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (2)에서 나오고, 연결사에서는 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (iii), (iv)에서 나온다. $A = \exists x E$라 하자. $\mathfrak{M}_k \models A[s]$이면 $\mathfrak{M}_k \models E[s[b/x]]$인 $b \in D_k$가 있고, 귀납 가정에 의해 $\mathfrak{M}_\infty \models E[s[b/x]]$이므로 $\mathfrak{M}_\infty \models A[s]$이다. 거꾸로 $\mathfrak{M}_\infty \models E[s[b/x]]$인 $b \in D_\infty$가 있다고 하자. $b \in D_m$이고 $k \le m$인 $m$을 잡으면 $s[b/x]$는 $D_m$ 위의 할당이므로, $\mathfrak{M}_m$에 대한 귀납 가정에 의해 $\mathfrak{M}_m \models E[s[b/x]]$이고 $\mathfrak{M}_m \models A[s]$이다. $\mathfrak{M}_k$는 $\mathfrak{M}_m$의 초등 부분구조이고 $s$는 $D_k$ 위의 할당이므로 초등 부분구조와 초등 매장의 (1)에 의해 $\mathfrak{M}_k \models A[s]$이다. $A = \forall x E$이면 $\mathfrak{M} \models A[s]$인 것은 $\mathfrak{M} \models (\neg E)[s[b/x]]$인 $b$가 정의역에 없을 때이다. $E$에 대한 귀납 가정에서 $\neg E$에 대한 같은 주장이 나오므로, $\exists x \neg E$에 대한 방금의 논증을 쓰면 된다.

$A$가 $n$-논리식이고 $\vec{a}$가 $D_k$의 원소의 열이면 $s(x_i) = a_i$인 $D_k$ 위의 할당을 잡아 초등 부분구조의 조건을 얻는다. 끝 문장은 초등 부분구조와 초등 매장의 (2)의 (i)이다.

**(3)** $A = \exists x_{n+1} \cdots \exists x_{n+m} B$는 $n$-논리식이다(양화사 없는 논리식과 매장의 (4)의 (i)). $\vec{a}$가 $D_\infty$의 원소의 길이 $n$인 열이면 (1)에 의해 어떤 $D_l$의 원소의 열이다. 문장이 $\mathfrak{M}_l$에서 참이므로 [[formula-with-parameters|원소를 넣은 논리식]]의 (4)의 (ii)에 의해 $\mathfrak{M}_l \models A[\vec{a}]$이고, 양화사 없는 논리식과 매장의 (4)의 (ii)를 $\mathfrak{M}_l$의 $\mathfrak{M}_\infty$로의 포함에 쓰면 $\mathfrak{M}_\infty \models A[\vec{a}]$이다. $\vec{a}$는 아무것이나였으므로 문장은 $\mathfrak{M}_\infty$에서 참이다.

**(4)** $D_k \subseteq D_{k+1}$이므로 초등 부분구조와 초등 매장의 (3)에 의해 $\mathfrak{M}_k$는 $\mathfrak{M}_{k+1}$의 초등 부분구조이다. $\vec{a}$가 $D_\infty$의 원소의 길이 $n$인 열이고 $A$가 $n$-논리식이면, $\vec{a}$가 $D_m$의 원소의 열인 $m$에서 $\mathfrak{M}_\infty \models A[\vec{a}]$, $\mathfrak{M}_m \models A[\vec{a}]$, $\mathfrak{M}' \models A[\vec{a}]$는 (2)와 가정에 의해 같은 조건이다. $D_\infty$는 $\mathfrak{M}'$의 정의역의 부분집합이므로 $\mathfrak{M}_\infty$는 $\mathfrak{M}'$의 초등 부분구조이다.

**(5)** $X = \mathbb{Z}$, $D_k = \{a \in \mathbb{Z} : a \ge -k\}$에 보통의 순서를 주면 부분구조의 사슬이고 $a$를 $a - 1$로 보내는 함수는 $\mathfrak{M}_k$에서 $\mathfrak{M}_{k+1}$로의 동형사상이다. $\mathfrak{M}_\infty = (\mathbb{Z}, <)$에는 최소 원소가 없고 $\mathfrak{M}_1$에는 있으므로, 문장 $\exists x_1 \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$의 참이 다르다.
:::

## 예시와 반례

:::example[눈금을 반씩 줄이는 순서]
$D_k = \{a / 2^k : a \in \mathbb{Z}\}$에 보통의 순서를 줍시다. $\mathfrak{M}_k$는 모두 $(\mathbb{Z}, <)$와 동형이고 부분구조의 사슬입니다. $\mathfrak{M}_k$에서는 $0$의 바로 다음 원소가 $1/2^k$이지만 $\mathfrak{M}_{k+1}$에는 그 사이에 $1/2^{k+1}$이 있으므로 초등 사슬이 아닙니다. 합집합에서는 다른 두 원소 사이에 늘 원소가 있습니다. "최대 원소가 없다"는 문장은 (3)의 꼴이고 모든 $\mathfrak{M}_k$에서 참이므로 합집합에서도 참입니다. "바로 다음 원소가 있는 원소가 있다"는 문장은 모든 $\mathfrak{M}_k$에서 참이고 합집합에서 거짓입니다.
:::

:::example[유리수의 열린구간]
$D_k = \{q \in \mathbb{Q} : -k < q < k\}$에 보통의 순서를 줍시다. [[tarski-vaught-test|타르스키–보트 판정]]의 (2)로 $\mathfrak{M}_k$가 $(\mathbb{Q}, <)$의 초등 부분구조임을 확인할 수 있습니다. $D_k$의 유한 부분집합 $F$와 $D_k$ 밖의 유리수 $d$가 주어지면, 조각마다 일차식이고 유리수를 유리수로 보내는 순증가하는 전단사로 $F$를 고정하고 $d$를 $D_k$ 안으로 옮기면 됩니다. 그래서 (4)에 의해 $(\mathfrak{M}_k)$는 초등 사슬이고 그 합집합 $(\mathbb{Q}, <)$는 이것과 어긋나지 않습니다.
:::

:::counterexample[이웃한 두 항만 초등 동치인 사슬]
(5)의 사슬에서 이웃한 두 항은 동형이므로 초등 동치입니다. 초등 부분구조가 아닌 까닭은 원소를 넣은 논리식에 있습니다. $-k$는 $\mathfrak{M}_k$의 최소 원소이지만 $\mathfrak{M}_{k+1}$의 최소 원소가 아닙니다. (2)의 가정을 "$\mathfrak{M}_k$가 $\mathfrak{M}_{k+1}$의 부분구조이고 둘이 초등 동치이다"로 약하게 하면 결론이 거짓이 됩니다.
:::

## 확인 질문

:::check[(2)의 귀납을 $k$ 하나를 고정하고 할 수 있는가?]
할 수 없습니다. 존재 양화사의 단계에서 해 $b$가 $D_k$ 밖에 있으면 $b$가 드는 $\mathfrak{M}_m$에 귀납 가정을 씁니다. 그래서 귀납 가정은 모든 $k$에 대한 주장이어야 합니다.
:::

:::check[어느 번호부터 $\mathfrak{M}_k$가 모두 같으면 합집합은 무엇인가?]
$k \ge N$에서 $\mathfrak{M}_k = \mathfrak{M}_N$이면 $D_\infty = D_N$이고, 정의역이 $D_N$인 부분구조는 하나뿐이므로 $\mathfrak{M}_\infty = \mathfrak{M}_N$입니다. 정의역이 유한한 구조로 된 초등 사슬은 언제나 이런 경우입니다. 유한한 정의역에서는 초등 부분구조가 자신뿐이므로 모든 항이 같습니다.
:::

:::check[(3)의 문장 앞에 존재 양화사를 하나 더 붙이면 (3)의 증명은 어디에서 막히는가?]
문장이 $\exists x_1 \forall x_2 \cdots$ 꼴이면 $\mathfrak{M}_k$마다 $x_1$에 넣을 원소가 있지만 그 원소는 $k$에 따라 달라질 수 있습니다. $\mathfrak{M}_k$에서 고른 원소가 뒤의 항에서도 같은 일을 한다는 보장이 없어서, 합집합에서 쓸 원소 하나를 얻지 못합니다. (5)의 최소 원소가 바로 그렇습니다.
:::
