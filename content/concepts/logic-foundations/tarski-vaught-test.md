---
title: 타르스키–보트 판정
title_en: The Tarski–Vaught test
aliases: [타르스키–보트 판정법, 타르스키 보트 판정, Tarski-Vaught test, Tarski-Vaught criterion]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 구조의 부분집합이 초등 부분구조의 정의역인 것은 큰 구조에서 해가 있는 조건마다 그 부분집합 안에도 해가 있다는 것과 같다. 작은 구조에서의 만족을 따지지 않고 큰 구조만 보고 판정할 수 있다. 자기동형으로 해를 옮기는 충분조건도 얻어 유리수의 순서가 실수의 순서의 초등 부분구조임을 보인다.
requires: [elementary-substructure, substructure, quantifier-free-formulas-and-embeddings, formula-with-parameters, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, isomorphic-structures, finite-set, orders-and-graphs-as-structures, rationals-are-dense]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, The Tarski-Vaught test 절, Lemma lem_TarskiVaught 와 증명, elementarity.tex:1040–1107; Embeddings and isomorphisms 절, Example expl_ordini_elem, elementarity.tex:710–721, 연습문제, elementarity.tex:743–752, 778–780"
    checked: original
    note: "출처의 진술은 A ⊆ N 에 대하여 A 가 초등 부분구조의 정의역인 것과, A 의 원소를 넣은 변수 하나의 논리식 φ(x)마다 N ⊨ ∃x φ(x)이면 A 에 해가 있는 것이 같다는 것이다((1)). 증명의 길도 같다. 출처는 닫혀 있다는 것을 식 fa = x 로 보이고, 논리식의 구조에 대한 귀납에서 존재 양화사만 다룬다. 이 항목은 묶는 변수의 번호를 맞추는 단계와 전칭 양화사의 단계를 함께 적는다. Example expl_ordini_elem 의 뒤쪽 절반(718–720행)은 구간 (0, 1) 이 (0, 2) 의 초등 부분구조라는 것을, 유한집합을 고정하는 동형사상으로 보인다. (2)와 예시 '유리수의 순서와 실수의 순서'가 비슷한 발상이고, (2)는 자기동형사상과 (1)을 쓴다. 743–752행의 연습문제는 기호가 없는 언어에서 정의가능한 집합을 정하라고 하고, 모든 전단사가 자기동형사상이라는 것을 힌트로 준다. 예시 '기호가 없는 언어의 무한집합'과 같은 발상이다. 778–780행의 연습문제는 0 을 뺀 실수의 순서가 실수의 순서의 초등 부분구조임을 보이라고 하는데, (2)로 보일 수 있는 종류이다."
  - ref: mathlib4-model-theory
    loc: "Embedding.isElementary_of_exists, ElementaryMaps.lean:243–277; Substructure.isElementary_of_exists, ElementarySubstructures.lean:126–132"
    checked: original
    note: "출처의 앞의 정리는 매장에 대한 판정의 충분 방향이고((3)), 뒤의 정리는 부분구조에 대한 것이다. 둘 다 처음부터 매장이나 부분구조라고 가정한다. (1)은 부분집합이라는 것만 가정하고 닫혀 있다는 것을 조건에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘와 항 기호는 [[first-order-language|1차 언어]]의 것이고, $M$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이다. $n$-논리식과 $\mathfrak{M} \models A[\vec{a}, b]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 동형사상과 옮긴 열 $h \circ \vec{a}$는 [[isomorphic-structures|구조의 동형]]의 것이며, $\mathfrak{M}$에서 $\mathfrak{M}$으로의 동형사상을 $\mathfrak{M}$의 **자기동형사상**(automorphism)이라 한다. 매장과 $\mathfrak{M}[B]$는 [[substructure|부분구조와 매장]]의 것이고, 초등 매장과 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 아래에서 $M$은 어휘이고 $\mathfrak{M} = (D, I)$는 $M$-구조이다.

1. (타르스키–보트 판정) $B$가 $D$의 부분집합이라 하자. $B$가 공집합이 아니라는 것도, 항 기호에 대해 닫혀 있다는 것도 가정하지 않는다. 다음 둘은 동치이다.
   - (가) $B$는 $\mathfrak{M}$의 초등 부분구조의 정의역이다.
   - (나) 모든 정수 $n \ge 0$과 $(n+1)$-논리식인 모든 $M$-논리식 $A$와 $B$의 원소의 길이 $n$인 모든 열 $\vec{a}$에 대하여, $\mathfrak{M} \models (\exists x_{n+1} A)[\vec{a}]$이면 $\mathfrak{M} \models A[\vec{a}, b]$인 $b \in B$가 있다.

   이때 그 초등 부분구조는 $\mathfrak{M}[B]$이다.
2. (자기동형으로 옮기기) $B \subseteq D$이고, $B$의 모든 유한 부분집합 $F$와 모든 $d \in D$에 대하여 $\mathfrak{M}$의 자기동형사상 $h$로서 모든 $a \in F$에서 $h(a) = a$이고 $h(d) \in B$인 것이 있다고 하자. 그러면 $B$는 $\mathfrak{M}$의 초등 부분구조의 정의역이다.
3. (매장판) $\mathfrak{K}$가 정의역이 $E$인 $M$-구조이고 $h$가 $\mathfrak{K}$에서 $\mathfrak{M}$으로의 매장이면 다음 둘은 동치이다.
   - (가) $h$는 초등 매장이다.
   - (나) 모든 정수 $n \ge 0$과 $(n+1)$-논리식인 모든 $M$-논리식 $A$와 $E$의 원소의 길이 $n$인 모든 열 $\vec{a}$에 대하여, $\mathfrak{M} \models (\exists x_{n+1} A)[h \circ \vec{a}]$이면 $\mathfrak{M} \models A[h \circ \vec{a}, h(c)]$인 $c \in E$가 있다.
:::

:::english
Let $M$ be a vocabulary and $\mathfrak{M} = (D, I)$ an $M$-structure. An isomorphism from $\mathfrak{M}$ to $\mathfrak{M}$ is called an **automorphism** of $\mathfrak{M}$.

1. (Tarski–Vaught test) Let $B$ be a subset of $D$; it is assumed neither that $B$ is nonempty nor that it is closed under the term symbols. The following are equivalent.
   - (a) $B$ is the domain of an elementary substructure of $\mathfrak{M}$.
   - (b) For all integers $n \ge 0$, all $M$-formulas $A$ that are $(n+1)$-formulas and all sequences $\vec{a}$ in $B$ of length $n$: if $\mathfrak{M} \models (\exists x_{n+1} A)[\vec{a}]$, then $\mathfrak{M} \models A[\vec{a}, b]$ for some $b \in B$.

   That elementary substructure is then $\mathfrak{M}[B]$.
2. (Moving by automorphisms) Let $B \subseteq D$, and suppose that for every finite subset $F$ of $B$ and every $d \in D$ there is an automorphism $h$ of $\mathfrak{M}$ with $h(a) = a$ for all $a \in F$ and $h(d) \in B$. Then $B$ is the domain of an elementary substructure of $\mathfrak{M}$.
3. (For embeddings) Let $\mathfrak{K}$ be an $M$-structure with domain $E$ and $h$ an embedding of $\mathfrak{K}$ into $\mathfrak{M}$. The following are equivalent.
   - (a) $h$ is an elementary embedding.
   - (b) For all integers $n \ge 0$, all $M$-formulas $A$ that are $(n+1)$-formulas and all sequences $\vec{a}$ in $E$ of length $n$: if $\mathfrak{M} \models (\exists x_{n+1} A)[h \circ \vec{a}]$, then $\mathfrak{M} \models A[h \circ \vec{a}, h(c)]$ for some $c \in E$.
:::

## 직관

초등 부분구조인지를 정의대로 확인하려면 작은 구조와 큰 구조에서 만족을 각각 따져 견주어야 합니다. 이 판정은 큰 구조에서의 만족만 봅니다. $B$의 원소로 적은 조건이 큰 구조에서 해를 가지면 $B$ 안에도 해가 있는지만 확인하면 됩니다. $B$ 안의 해가 처음의 해와 같을 필요는 없습니다.

왜 존재 양화사만 보아도 될까요? 양화사 없는 논리식의 참은 부분구조로 가도 바뀌지 않고, 연결사는 참과 거짓을 정해진 방식으로 합칠 뿐입니다. 참이 달라질 수 있는 곳은 $x$가 정의역을 도는 양화사뿐인데, 조건 (나)는 큰 정의역을 도는 것과 $B$를 도는 것이 같은 결과를 준다는 말입니다. 전칭 양화사는 부정에 같은 조건을 쓴 것입니다.

(나)는 $B$가 구조의 정의역이 될 수 있다는 것까지 줍니다. "$f$의 값과 같은 것"도 해를 갖는 조건이기 때문입니다.

## 증명

:::idea
(1)의 어려운 방향에서는 먼저 $B$가 닫혀 있음을 특별한 논리식으로 보여 $\mathfrak{M}[B]$를 얻는다. 그다음 값이 모두 $B$에 드는 할당에서 두 구조의 만족이 같음을 논리식에 대한 귀납으로 보인다. 양화사의 단계에서는 묶는 변수 $x_j$의 번호 $j$가 무엇이든 (나)를 쓸 수 있도록 변수의 자리를 바꾼다.
:::

:::hint
$k$자리 항 기호 $f$와 $B$의 원소의 열 $w$에 대하여, 해가 $f$의 값 하나뿐인 $(k+1)$-논리식을 찾아 보라.
:::

:::hint
$\mathfrak{M} \models \neg E[s[b/x_j]]$인 $b$를 $D$에서 찾았을 때 $B$에서도 찾을 수 있으면, $\forall x_j E$에 대해 무엇을 알 수 있는가?
:::

:::proof
**(1)** (가)이면 (나)이다. $\mathfrak{K}$가 정의역이 $B$인 초등 부분구조이고 $\mathfrak{M} \models (\exists x_{n+1} A)[\vec{a}]$이면 $\mathfrak{K} \models (\exists x_{n+1} A)[\vec{a}]$이다. [[formula-with-parameters|원소를 넣은 논리식]]의 (2)의 (ii)에 의해 $\mathfrak{K} \models A[\vec{a}, b]$인 $b \in B$가 있고, 다시 초등 부분구조의 조건에 의해 $\mathfrak{M} \models A[\vec{a}, b]$이다.

(나)라 하자. $n = 0$, $A = (x_1 \doteq x_1)$로 두면 $D \ne \emptyset$이므로 $\mathfrak{M} \models \exists x_1\, x_1 \doteq x_1$이고, (나)에 의해 $B \ne \emptyset$이다. $f$가 $M$의 $k$자리 항 기호이고 $w \in B^{\{1, \dots, k\}}$이면, $n = k$, $A = (f x_1 \dots x_k \doteq x_{k+1})$에서 $I(f)(w) \in D$가 해이므로 (나)에 의해 해 $b \in B$가 있다. 해는 $b = I(f)(w)$뿐이므로 $I(f)(w) \in B$이다. 곧 $B$는 $\mathfrak{M}$의 항 기호에 대해 닫혀 있고, [[substructure|부분구조와 매장]]의 (1)에 의해 $\mathfrak{K} = \mathfrak{M}[B]$가 있다.

다음을 보인다. $E$가 $M$-논리식이고 $j \in \mathbb{N}$이며 $s$가 $B$ 위의 할당이면,
$$
\begin{aligned}
&\mathfrak{M} \models E[s[d/x_j]] \\
&\quad \text{인 } d \in D \text{가 있으면} \\
&\mathfrak{M} \models E[s[b/x_j]] \\
&\quad \text{인 } b \in B \text{가 있다}
\end{aligned} \qquad (\ast)
$$
이다. $\exists x_j E$가 $n$-논리식이고 $n \ge j$인 $n$을 잡고 $\vec{a} = \langle s(x_1), \dots, s(x_n) \rangle$이라 하자. 가정은 $\mathfrak{M} \models (\exists x_j E)[s]$, 곧 $\mathfrak{M} \models (\exists x_j E)[\vec{a}]$라는 것이다. 원소를 넣은 논리식의 (7)에 의해, $E$는 $n$-논리식이고, $\sigma(j) = n + 1$이고 $j$가 아닌 $i \le n$에서 $\sigma(i) = i$인 $\sigma : \{1, \dots, n\} \to \{1, \dots, n + 1\}$에 대하여 $E' = E_\sigma$는 $(n+1)$-논리식이며 $\mathfrak{M} \models (\exists x_{n+1} E')[\vec{a}]$이다. $\vec{a}$는 $B$의 원소의 열이므로 (나)에 의해 $\mathfrak{M} \models E'[\vec{a}, b]$인 $b \in B$가 있다. 같은 항목의 (6)의 (ii)에 의해, 이것은 $j$째 자리가 $b$이고 $j$가 아닌 $i$째 자리가 $s(x_i)$인 길이 $n$인 열에서 $E$가 만족된다는 것이다. 그 열은 $s[b/x_j]$가 $x_1, \dots, x_n$에서 갖는 값들이므로 $\mathfrak{M} \models E[s[b/x_j]]$이다.

이제 모든 $M$-논리식 $A$와 $B$ 위의 모든 할당 $s$에서 $\mathfrak{K} \models A[s]$인 것이 정확히 $\mathfrak{M} \models A[s]$일 때임을 $A$에 대한 귀납으로 보인다([[term-and-first-order-formula|항과 1차 논리식]]의 (2)). 원자 논리식에서는 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (2)이고, 연결사에서는 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (iii), (iv)이다. $A = \exists x_j E$이면, $\mathfrak{K} \models A[s]$인 것은 $\mathfrak{K} \models E[s[b/x_j]]$인 $b \in B$가 있을 때이고, $s[b/x_j]$도 $B$ 위의 할당이므로 귀납 가정에 의해 이것은 $\mathfrak{M} \models E[s[b/x_j]]$인 $b \in B$가 있을 때이다. $(\ast)$에 의해 이것은 $\mathfrak{M} \models E[s[d/x_j]]$인 $d \in D$가 있을 때, 곧 $\mathfrak{M} \models A[s]$일 때이다. $A = \forall x_j E$이면, 같은 방법으로 $\mathfrak{K} \models A[s]$인 것은 $\mathfrak{M} \models (\neg E)[s[b/x_j]]$인 $b \in B$가 없을 때이고, $\neg E$에 쓴 $(\ast)$에 의해 이것은 그런 $d \in D$가 없을 때, 곧 $\mathfrak{M} \models A[s]$일 때이다.

$A$가 $n$-논리식이고 $\vec{a}$가 $B$의 원소의 열이면 $1 \le i \le n$에서 $s(x_i) = a_i$인 $B$ 위의 할당 $s$를 잡아 초등 부분구조의 조건을 얻는다. 초등 부분구조는 부분구조이고 정의역이 $B$인 부분구조는 하나뿐이므로 끝 문장이 성립한다.

**(2)** (1)의 (나)를 보인다. $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $B$의 원소의 열이고 $\mathfrak{M} \models A[\vec{a}, d]$인 $d \in D$가 있다고 하자. $F = \{a_1, \dots, a_n\}$과 $d$에 대한 $h$를 잡으면, 원소를 넣은 논리식의 (9)의 (ii)에 의해 $\mathfrak{M} \models A[h(a_1), \dots, h(a_n), h(d)]$, 곧 $\mathfrak{M} \models A[\vec{a}, h(d)]$이고 $h(d) \in B$이다.

**(3)** [[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)의 (iii)에 의해 (가)는 $h(E)$가 $\mathfrak{M}$의 초등 부분구조의 정의역이라는 것과 같다. $h(E)$의 원소의 열은 $h \circ \vec{a}$ 꼴이고 $h(E)$의 원소는 $h(c)$ 꼴이므로, (나)는 $B = h(E)$에 대한 (1)의 (나)이다.
:::

## 예시와 반례

:::example[유리수의 순서와 실수의 순서]
$\mathfrak{M} = (\mathbb{R}, <)$, $B = \mathbb{Q}$에서 (2)의 가정을 확인해 봅시다. 유리수 $q_1 < \dots < q_m$의 집합 $F$와 실수 $d$가 주어졌다고 합시다. $d$가 $F$의 원소이면 항등함수를 씁니다. $q_i < d < q_{i+1}$이면 $q_i$와 $q_{i+1}$ 사이의 유리수 $r$를 잡고([[rationals-are-dense|유리수의 조밀성]]), 이 구간 밖에서는 항등함수이고 $[q_i, d]$를 $[q_i, r]$로, $[d, q_{i+1}]$을 $[r, q_{i+1}]$로 일차식으로 보내는 함수를 씁니다. 이것은 $\mathbb{R}$에서 $\mathbb{R}$로의 순증가하는 전단사이고 $q_1, \dots, q_m$을 고정하며 $d$를 $r$로 보냅니다. $d > q_m$이면 $q_m$보다 큰 유리수 $r$를 잡아 $x \ge q_m$에서 $x$를 $q_m + \frac{r - q_m}{d - q_m}(x - q_m)$으로 보내고, $d < q_1$이면 대칭으로 합니다. $F$가 공집합이면 $x$를 $x - d$로 보내는 함수로 충분합니다. 따라서 $(\mathbb{Q}, <)$는 $(\mathbb{R}, <)$의 초등 부분구조입니다. 상한이 있다는 성질은 원소가 아니라 부분집합에 대한 말이라 이 결과와 어긋나지 않습니다.
:::

:::example[기호가 없는 언어의 무한집합]
$M = \emptyset$이고 $D$가 무한집합이면, $D$의 모든 무한 부분집합 $B$가 초등 부분구조의 정의역입니다. 어휘가 공집합이면 $D$에서 $D$로의 모든 전단사가 자기동형사상입니다. $F \subseteq B$가 유한하고 $d \in D$일 때, $d \in B$이면 항등함수를, 아니면 $F$에 들지 않는 $b \in B$를 하나 잡아 $d$와 $b$를 맞바꾸는 함수를 씁니다. $B$가 공집합이 아닌 유한집합이면 초등 부분구조의 정의역이 아닙니다. 정의역의 원소의 개수가 문장으로 드러나기 때문입니다.
:::

:::counterexample[정수의 순서에서 짝수 전체]
$\mathfrak{M} = (\mathbb{Z}, <)$, $B = 2\mathbb{Z}$, $A = (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2)$, $\vec{a} = \langle 0, 2 \rangle$로 둡시다. $\mathfrak{M}$에서 해는 $1$뿐이고 $B$의 원소가 아니므로 (나)가 깨집니다. $n = 0$인 경우만 보아서는 이것을 알 수 없습니다. 변수가 하나인 논리식 $A$가 $\mathfrak{M}$에서 해 $d$를 가지면, $d$만큼 옮기는 자기동형사상에 의해 $0$도 해이고 $0 \in B$이기 때문입니다.
:::

## 확인 질문

:::check[(1)의 (나)에서 $\mathfrak{M} \models A[\vec{a}, b]$를 $\mathfrak{M}[B] \models A[\vec{a}, b]$로 바꾸면 무엇이 달라지는가?]
$B$가 닫혀 있다는 것을 미리 알아야 말이 되는 조건이 되고, 작은 구조에서의 만족을 따져야 합니다. 닫혀 있는 $B$에서 바꾼 조건은 "$\exists x_{n+1} A$ 꼴의 논리식이 $\mathfrak{M}$에서 성립하면 $\mathfrak{M}[B]$에서도 성립한다"는 말인데, 이것은 판정하려는 것의 절반을 그대로 요구하는 셈입니다. 처음 조건의 쓸모는 $\mathfrak{M}$에서의 만족만 본다는 데 있습니다.
:::

:::check[$B = \emptyset$이면 (나)의 어느 경우가 깨지는가?]
공집합의 원소의 길이 $n$인 열은 $n = 0$일 때의 빈 열뿐이므로 $n = 0$인 경우만 남습니다. $A = (x_1 \doteq x_1)$은 $\mathfrak{M}$에서 해를 갖지만 $B$에는 해가 없습니다.
:::

:::check[(2)에서 자기동형사상 하나가 모든 $F$와 $d$에 대해 한꺼번에 있어야 하는가?]
아닙니다. $F$와 $d$마다 달라도 됩니다. 증명에서는 논리식 $A$와 열 $\vec{a}$와 해 $d$가 하나씩 주어졌을 때 그에 맞는 자기동형사상 하나만 씁니다. 하나의 $h$가 $B$ 전체를 고정하면서 모든 $d$를 $B$로 보내는 일은, $h$가 단사이므로 $B = D$일 때에만 가능합니다.
:::
