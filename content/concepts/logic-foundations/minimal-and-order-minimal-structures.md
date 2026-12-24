---
title: 최소인 구조와 순서최소인 구조
title_en: Minimal and o-minimal structures
aliases: [최소 구조, 순서최소 구조, 정의가능한 집합이 단순한 구조, minimal structure, o-minimal structure]
kind: definition
field: logic-foundations
msc: ["03C64", "03C45"]
level: undergrad
summary: 정의가능한 부분집합이 유한집합과 여집합이 유한한 집합뿐인 무한 구조를 최소인 구조라 하고, 순서가 있는 구조에서 정의가능한 부분집합이 점과 열린구간의 유한 합집합뿐이면 순서최소인 구조라 한다. 무한집합은 최소이고, 끝점 없는 조밀 순서는 순서최소이지만 최소가 아니며, 라도 그래프는 최소가 아니다. 순서최소인 구조에서는 위로 유계인 정의가능한 집합마다 상한이 있다.
requires: [first-order-language, structure-for-a-language, formula-with-parameters, term-and-first-order-formula, quantifier-free-formulas-and-embeddings, definable-set, quantifier-elimination, quantifier-elimination-for-orders-and-graphs, orders-and-graphs-as-structures, dense-linear-order-without-endpoints, extension-axioms-for-graphs, sentences-about-size, partial-order, bounds-in-a-partially-ordered-set, finite-set, disjoint-union-count, subset-of-finite-set, rationals-are-dense, rational-and-irrational-numbers, sqrt2-is-irrational, square-root-exists]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Strongly minimal theories 장, Strong minimality 절, minimal structure 의 정의와 그 앞뒤 문단, geometry.tex:222–228; Invariant sets 장, Heirs and coheirs 절, Remark rk_coheir_stationary, invariant.tex:396–404; Theories and elementarity 장, Embeddings and isomorphisms 절의 연습문제, elementarity.tex:743–752, A nonstandard example 절, elementarity.tex:395–399, 연습문제 ex_dedekindcomplete, elementarity.tex:563–565"
    checked: original
    note: "출처는 'We say that M is a minimal structure if all its definable subsets of arity one are finite or cofinite.' 로 정의한다. 이 항목은 정의역이 무한집합이라는 조건을 정의에 넣었다. 바로 앞 문장은 유한집합과 여집합이 유한한 집합이 어느 구조에서나 정의가능하다고 적으며, (1)의 (i)이다. 출처는 이어서 최소라는 성질이 구조의 이론만으로 정해지지 않는다고 하고, 순서만 준 자연수를 예로 들어 초등 확대까지 모두 최소인 구조를 strongly minimal 이라 부른다. 이 항목은 그 개념과 예를 다루지 않는다. invariant.tex:401 은 T_dlo 에서 양화사 제거에 의해 정의가능한 부분집합이 유한 개의 구간의 합집합이라고 적고, (4)의 첫 부분이다. elementarity.tex:743–752 의 연습문제는 빈 언어에서 A 위에서 정의가능한 부분집합이 A 에 드는 유한집합이거나 여집합이 그런 것임을 보이라고 하며, (3)이 여기서 나온다. elementarity.tex:398 과 연습문제 ex_dedekindcomplete 는 실수의 초등 확대에서 위로 유계인 정의가능한 부분집합이 상한을 갖는다고 하고, (6)의 (i)이 순서최소인 구조에서 말하는 것과 결론이 같다. 이 항목은 그것을 구간의 모양에서 얻는다. 순서최소(o-minimal)의 정의는 이 사이트의 말로 적었다."
  - ref: open-logic-project-text
    loc: "Non-standard Models of Arithmetic 절의 연습문제, content/model-theory/basics/nonstandard-arithmetic.tex:194–226"
    checked: original
    note: "출처의 연습문제는 순서만 준 자연수에서 정의가능한 부분집합이 유한집합과 여집합이 유한한 집합뿐임을 보이라고 한다. 이 항목의 말로는 그 구조가 최소라는 것이다. 반례 '짝수를 표시한 정수의 순서'는 순서에 기호를 더해 그 밖의 집합이 정의되는 경우이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 구조, 정의역과 $\dot{<}$는 [[structure-for-a-language|L-구조]]의 것이다. 구조 $\mathfrak{M}$의 정의역의 부분집합이 정의가능하다는 것은 [[definable-set|정의가능한 집합]]의 뜻이고, 정의역의 원소를 매개변수로 써도 된다. 전순서집합과 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]]의 것이고, 위로 유계, 상한, 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 것이고, $T_{\mathrm{rg}}$는 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이며, 순서집합을 구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이다. 유한집합과 무한집합은 [[finite-set|유한집합]]의 것이다. 아래에서 $L$은 언어이고 $\mathfrak{M}$은 정의역이 $D$인 $L$-구조이다.

**최소인 구조.** $D$가 무한집합이고, 정의가능한 모든 $Y \subseteq D$에 대하여 $Y$가 유한집합이거나 $D - Y$가 유한집합일 때 $\mathfrak{M}$을 **최소인 구조**(minimal structure)라 한다. 정의가능한 집합이 가장 적다는 뜻이고, 순서집합의 최소 원소나 부분구조의 크기와는 관계없는 말이다.

**끝점이 정의역 안에 있는 열린구간.** $(D, \preceq)$가 공집합이 아닌 전순서집합이라 하자. $a, b \in D$일 때
$$
\begin{gathered}
\{x \in D : a \prec x \prec b\}, \\
\{x \in D : a \prec x\}, \\
\{x \in D : x \prec b\}, \quad D
\end{gathered}
$$
꼴의 집합을 $(D, \preceq)$의 **끝점이 $D$ 안에 있는 열린구간**이라 한다. 이 항목에서는 줄여서 $D$의 열린구간이라 하고 공집합인 것도 넣는다. 위로나 아래로 한계가 없는 것에는 그쪽 끝점이 없다. 한계가 있으면 그 끝점은 $D$의 원소여야 한다. $D$의 유한 부분집합 하나와 유한 개의 $D$의 열린구간의 합집합 전체의 집합을 $\mathcal{U}(D, \preceq)$로 쓴다. 열린구간은 $0$개여도 되므로 $\emptyset$과 모든 유한 부분집합이 $\mathcal{U}(D, \preceq)$의 원소이다.

**순서최소인 구조.** $L$이 $\dot{<}$를 원소로 갖고, $\dot{<}$의 해석이 $D$ 위의 어떤 전순서 $\preceq$의 엄격한 부분이며($\{\langle a, b \rangle : a \prec b\}$), 정의가능한 모든 $Y \subseteq D$가 $\mathcal{U}(D, \preceq)$의 원소일 때 $\mathfrak{M}$을 **순서최소인 구조**(o-minimal structure)라 한다. $L$에 다른 기호가 있어도 된다. 한 낱말로 쓰며, "최소인 구조 가운데 순서가 있는 것"이라는 뜻이 아니다.

다음이 성립한다.

1. (언제나 정의가능한 집합)
   - (i) $D$의 유한 부분집합과, 여집합이 유한한 부분집합은 정의가능하다. 따라서 $D$가 무한집합일 때 $\mathfrak{M}$이 최소인 것은 정의가능한 $D$의 부분집합이 정확히 이것들일 때이다.
   - (ii) $\dot{<} \in L$의 해석이 $D$ 위의 전순서 $\preceq$의 엄격한 부분이면 $\mathcal{U}(D, \preceq)$의 모든 원소는 정의가능하다. 따라서 $\mathfrak{M}$이 순서최소인 것은 정의가능한 $D$의 부분집합 전체의 집합이 $\mathcal{U}(D, \preceq)$일 때이다.
2. (연산에 대해 닫혀 있다) $(D, \preceq)$가 공집합이 아닌 전순서집합이고 $X, Y \in \mathcal{U}(D, \preceq)$이면 $X \cup Y$, $X \cap Y$, $D - X$도 $\mathcal{U}(D, \preceq)$의 원소이다.
3. (무한집합) 언어 $\emptyset$에서 정의역이 무한집합인 모든 구조는 최소이다.
4. (조밀 순서) $T_{\mathrm{dlo}}$의 모든 모형은 순서최소이고 최소가 아니다. 특히 $(\mathbb{Q}, \le)$와 $(\mathbb{R}, \le)$를 $L_<$-구조로 본 것이 그러하다.
5. (라도 그래프) $T_{\mathrm{rg}}$의 모든 모형은 최소가 아니다. $u$가 정의역의 원소이면 $u$와 인접한 원소 전체의 집합은 무한집합이고 여집합도 무한집합이다.
6. (정의가능한 집합의 상한) $\mathfrak{M}$이 순서최소이고 $\preceq$가 그 순서이며 $X \subseteq D$가 정의가능하다고 하자.
   - (i) $X$가 공집합이 아니고 위로 유계이면 $X$는 $(D, \preceq)$에서 상한을 갖는다. $X$가 공집합이 아니고 아래로 유계이면 하한을 갖는다.
   - (ii) $X$가 무한집합이면 $X$는 무한집합인 $D$의 열린구간을 포함한다.
7. (정의할 수 없는 집합) $L_<$-구조로 본 $(\mathbb{Q}, \le)$에서 $\{q \in \mathbb{Q} : q < \sqrt{2}\}$는 정의가능하지 않고, $L_<$-구조로 본 $(\mathbb{R}, \le)$에서 $\mathbb{Z}$와 $\mathbb{Q}$는 정의가능하지 않다. 매개변수를 써도 그렇다.
:::

:::english
Let $L$ be a language and $\mathfrak{M}$ an $L$-structure with domain $D$. Definable subsets may use elements of $D$ as parameters.

**Minimal structures.** If $D$ is infinite and for every definable $Y \subseteq D$ either $Y$ or $D - Y$ is finite, then $\mathfrak{M}$ is called a **minimal structure**.

**Open intervals with endpoints in the domain.** Let $(D, \preceq)$ be a nonempty linearly ordered set. For $a, b \in D$, the sets
$$
\begin{gathered}
\{x \in D : a \prec x \prec b\}, \\
\{x \in D : a \prec x\}, \\
\{x \in D : x \prec b\}, \quad D
\end{gathered}
$$
are called the **open intervals with endpoints in $D$**; in this entry we call them open intervals of $D$, and we include empty ones. An endpoint, if there is one, must be an element of $D$. We write $\mathcal{U}(D, \preceq)$ for the set of all unions of one finite subset of $D$ and finitely many (possibly zero) open intervals of $D$.

**O-minimal structures.** If $\dot{<} \in L$ is interpreted as the strict part of some linear order $\preceq$ on $D$ and every definable $Y \subseteq D$ belongs to $\mathcal{U}(D, \preceq)$, then $\mathfrak{M}$ is called an **o-minimal structure**. The language $L$ may have other symbols.

1. (Sets that are always definable)
   - (i) Finite subsets of $D$ and subsets with finite complement are definable. Hence, for infinite $D$, $\mathfrak{M}$ is minimal if and only if these are exactly the definable subsets of $D$.
   - (ii) If $\dot{<} \in L$ is interpreted as the strict part of a linear order $\preceq$ on $D$, then all elements of $\mathcal{U}(D, \preceq)$ are definable. Hence $\mathfrak{M}$ is o-minimal if and only if the set of definable subsets of $D$ is $\mathcal{U}(D, \preceq)$.
2. (Closure under operations) If $(D, \preceq)$ is a nonempty linearly ordered set and $X, Y \in \mathcal{U}(D, \preceq)$, then $X \cup Y$, $X \cap Y$ and $D - X$ belong to $\mathcal{U}(D, \preceq)$.
3. (Infinite sets) In the language $\emptyset$ every structure with infinite domain is minimal.
4. (Dense orders) Every model of $T_{\mathrm{dlo}}$ is o-minimal and not minimal. In particular this holds for $(\mathbb{Q}, \le)$ and $(\mathbb{R}, \le)$ as $L_<$-structures.
5. (The Rado graph) No model of $T_{\mathrm{rg}}$ is minimal. If $u$ is an element of the domain, then the set of all elements adjacent to $u$ is infinite and so is its complement.
6. (Suprema of definable sets) Let $\mathfrak{M}$ be o-minimal with order $\preceq$ and let $X \subseteq D$ be definable.
   - (i) If $X$ is nonempty and bounded above, then $X$ has a supremum in $(D, \preceq)$. If $X$ is nonempty and bounded below, then it has an infimum.
   - (ii) If $X$ is infinite, then $X$ contains an infinite open interval of $D$.
7. (Sets that are not definable) In $(\mathbb{Q}, \le)$ as an $L_<$-structure the set $\{q \in \mathbb{Q} : q < \sqrt{2}\}$ is not definable, and in $(\mathbb{R}, \le)$ as an $L_<$-structure $\mathbb{Z}$ and $\mathbb{Q}$ are not definable, even with parameters.
:::

## 직관

구조에 기호가 있으면 그것으로 어떤 집합들은 반드시 그릴 수 있습니다. 원소 하나하나를 짚을 수 있으므로 유한집합은 언제나 그려지고, 순서가 있으면 자로 끊듯 구간도 그려집니다. 최소인 구조와 순서최소인 구조는 이렇게 어쩔 수 없이 그려지는 것 말고는 아무것도 그릴 수 없는 구조입니다. 그림판에 점과 선분만 있는 셈입니다.

그래서 이런 구조에서는 논리식이 아무리 복잡해도 그것이 정의하는 직선 위의 집합은 단순합니다. 유리수의 순서에는 $\sqrt{2}$ 자리에 틈이 있지만, 틈에서 끊은 집합은 끝점으로 쓸 유리수가 없어 정의할 수 없습니다. 정의가능한 집합만 보면 유리수의 순서에도 틈이 보이지 않습니다.

## 성질의 증명

(4)에서는 [[quantifier-elimination-for-orders-and-graphs|조밀 순서와 라도 그래프의 양화사 제거]]로 양화사 없는 논리식만 보면 되고, 그런 논리식이 정의하는 집합이 $\mathcal{U}(D, \preceq)$에 든다는 것은 (2)에서 나온다. (6)은 열린구간 하나의 상한을 구한 뒤 유한 개를 모으고, (7)은 (6)을 쓴다.

:::proof
**(1)** (i) 유한 부분집합은 [[definable-set|정의가능한 집합]]의 (2)의 (ii)에 의해, 여집합이 유한한 집합은 같은 항목의 (1)의 (i)에 의해 정의가능하다. (ii) $a, b \in D$이면 네 꼴의 집합은 차례로 논리식 $x_2 \mathrel{\dot{<}} x_1 \land x_1 \mathrel{\dot{<}} x_3$과 $\langle a, b \rangle$, $x_2 \mathrel{\dot{<}} x_1$과 $\langle a \rangle$, $x_1 \mathrel{\dot{<}} x_2$와 $\langle b \rangle$, $\top$과 빈 열로 정의된다. 유한 부분집합도 정의가능하고, 정의가능한 집합의 유한 합집합은 같은 항목의 (1)의 (i)에 의해 정의가능하다.

**(2)** 원소가 하나인 집합 $\{c\}$와 $D$의 열린구간을 이 증명에서 조각이라 하자. $\mathcal{U}(D, \preceq)$의 원소는 정확히 유한 개($0$개여도 된다)의 조각의 합집합이므로 $X \cup Y$는 $\mathcal{U}(D, \preceq)$의 원소이다.

두 조각의 교집합은 공집합이거나 조각이다. 한쪽이 $\{c\}$이면 교집합은 $\emptyset$이거나 $\{c\}$이다. 둘 다 열린구간이면 교집합은 $a \prec x$ 꼴의 조건 많아야 둘과 $x \prec b$ 꼴의 조건 많아야 둘로 정해진다. $a \prec x$이고 $a' \prec x$라는 것은 $a$, $a'$ 가운데 크거나 같은 것보다 $x$가 크다는 것이고, $x \prec b$ 꼴에서도 같으므로 교집합은 $D$의 열린구간이다. 교집합은 합집합에 대해 분배되므로 $X \cap Y$는 유한 개의 조각의 합집합이다.

조각의 여집합은 $\mathcal{U}(D, \preceq)$의 원소이다. $\preceq$가 전순서이므로 $D - \{c\} = \{x : x \prec c\} \cup \{x : c \prec x\}$이다. $a \prec x$가 거짓인 $x$ 전체의 집합은 $\{x : x \prec a\} \cup \{a\}$이고, $x \prec b$가 거짓인 $x$ 전체의 집합은 $\{x : b \prec x\} \cup \{b\}$이다. 열린구간의 여집합은 이런 집합 많아야 둘의 합집합이고, $D$의 여집합은 $\emptyset$이다. 유한 개의 조각의 합집합의 여집합은 여집합들의 교집합이므로 앞의 것에 의해 $\mathcal{U}(D, \preceq)$의 원소이다. 조각이 $0$개이면 여집합은 $D$이다.

**(3)** 정의역 $D$가 무한집합이고 언어가 $\emptyset$이면 [[sentences-about-size|크기를 말하는 문장]]의 (8)에 의해 구조는 $\Gamma_\infty$의 모형이고, [[quantifier-elimination-for-orders-and-graphs|조밀 순서와 라도 그래프의 양화사 제거]]의 (1)의 (iii)에 의해 $\Gamma_\infty$는 양화사를 제거한다. $Y \subseteq D$가 정의가능하면 정의가능한 집합의 (6)에 의해 $k \ge 0$과 양화사 없는 $(1 + k)$-논리식 $A$와 $D$의 원소의 열 $\langle c_1, \dots, c_k \rangle$이 $Y$를 정의한다. 유한집합이거나 여집합이 유한한 $D$의 부분집합 전체의 집합을 $\mathcal{F}$라 하자. $\mathcal{F}$는 여집합에 대해 닫혀 있고, 유한집합의 부분집합과 두 유한집합의 합집합이 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1), [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)) 교집합과 합집합에 대해서도 닫혀 있다.

원자 $(1 + k)$-논리식 $B$와 $\langle c_1, \dots, c_k \rangle$이 정의하는 집합은 $\mathcal{F}$의 원소이다. $B$는 $\bot$이거나 $x_i \doteq x_j$ 꼴이고, 정의되는 집합은 $x_1$이 $B$에 나오지 않으면 $\emptyset$이나 $D$, $B$가 $x_1 \doteq x_1$이면 $D$, $x_1$과 $x_{i+1}$ 사이의 등식이면 $\{c_i\}$이기 때문이다. $\neg$, $\land$, $\lor$, $\to$로 이은 논리식이 정의하는 집합은 여집합, 교집합, 합집합으로 얻으므로, [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (1)의 귀납에 의해 양화사 없는 모든 $(1+k)$-논리식이 $\langle c_1, \dots, c_k \rangle$과 함께 정의하는 집합은 $\mathcal{F}$의 원소이다. 따라서 $Y \in \mathcal{F}$이다.

**(4)** $\mathfrak{M}$이 $T_{\mathrm{dlo}}$의 모형이고 전순서집합 $(D, \preceq)$를 본 것이라 하자. 양화사 제거에 의해 (3)에서와 같이 양화사 없는 $(1+k)$-논리식과 열 $\langle c_1, \dots, c_k \rangle$만 보면 된다. 원자 논리식이 정의하는 집합은 (3)의 것과, $x_1$과 $x_{i+1}$을 견주는 $\{x : x \prec c_i\}$, $\{x : c_i \prec x\}$, 그리고 $x_1 \mathrel{\dot{<}} x_1$의 $\emptyset$이고, 모두 $\mathcal{U}(D, \preceq)$의 원소이다. (2)와 같은 귀납에 의해 정의가능한 모든 집합이 $\mathcal{U}(D, \preceq)$의 원소이다. 따라서 $\mathfrak{M}$은 순서최소이다.

$a \in D$를 잡으면 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 (6)의 (iii)과 (2)의 (ii)에 의해 $\{x : a \prec x\}$와 $\{x : x \prec a\}$는 무한집합이다. 앞의 것은 정의가능하고 여집합이 뒤의 것을 포함하므로, $\mathfrak{M}$은 최소가 아니다. $(\mathbb{Q}, \le)$와 $(\mathbb{R}, \le)$는 같은 항목의 (6)의 (i)에 의해 끝점 없는 조밀 순서이다.

**(5)** $u$가 $T_{\mathrm{rg}}$의 모형의 정의역의 원소이면, [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (3)에 의해 $(\{u\}, \emptyset)$에 맞는 꼭짓점 전체의 집합과 $(\emptyset, \{u\})$에 맞는 꼭짓점 전체의 집합은 모두 무한집합이다. 앞의 것은 $u$와 인접한 원소 전체의 집합이고 논리식 $x_1 \mathrel{\tilde{R}} x_2$와 $\langle u \rangle$로 정의된다. 뒤의 것은 그 여집합의 부분집합이다. 따라서 모형은 최소가 아니다.

**(6)** (i) (1)과 순서최소의 정의에 의해 $X$는 유한 개의 조각의 합집합이고, 공집합인 조각은 버린다. $X \ne \emptyset$이므로 조각이 하나 이상 남는다. $X$의 상계는 조각마다의 상계이다. 위로 유계이고 공집합이 아닌 조각 $C$가 상한을 가짐을 보인다. $C$에 최대 원소가 있으면 그것이 상한이다. 최대 원소가 없다고 하자. $C$는 한 점이 아니므로 $D$의 열린구간이다. $u$가 $C$의 상계이면 $u \notin C$이다($u \in C$이면 $u$가 최대 원소이다). $x \in C$를 하나 잡으면 $x \preceq u$이므로, $C$를 정하는 조건 가운데 $a \prec x$ 꼴은 $u$에서도 성립한다. 따라서 $C$를 정하는 조건에 $x \prec b$ 꼴이 있고 $u \prec b$가 거짓이다. 곧 $b \preceq u$이다. $b$는 $C$의 상계이므로 $b$가 $C$의 상한이다.

조각이 유한 개이므로 이 상한들 가운데 가장 큰 것 $s$가 있다. $s$는 $X$의 상계이고, $X$의 상계는 모든 조각의 상계이므로 $s$ 이상이다. 따라서 $s$는 $X$의 상한이다. 하한은 거꾸로 된 순서에 같은 논법을 쓴다. $D$의 열린구간은 거꾸로 된 순서에서도 $D$의 열린구간이다.

(ii) $X$가 유한 개의 조각의 합집합이고 무한집합이면, 두 유한집합의 합집합은 유한집합이므로 조각 가운데 무한집합인 것이 있다. 그것은 한 점이 아니므로 $D$의 열린구간이다.

**(7)** (4)에 의해 두 구조는 순서최소이다. $E = \{q \in \mathbb{Q} : q < \sqrt{2}\}$라 하자. $1 < 2 < 4$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 < \sqrt{2} < 2$이고, $1 \in E$이고 $2$는 $E$의 상계이다. $s \in \mathbb{Q}$이면 [[sqrt2-is-irrational|√2는 무리수이다]]에 의해 $s \ne \sqrt{2}$이다. $s < \sqrt{2}$이면 [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $s < q < \sqrt{2}$인 $q \in E$가 있어 $s$는 $E$의 상계가 아니고, $\sqrt{2} < s$이면 $\sqrt{2} < q < s$인 유리수 $q$가 $s$보다 작은 $E$의 상계이다. 따라서 $E$는 $(\mathbb{Q}, \le)$에서 상한을 갖지 않고, (6)의 (i)에 의해 정의가능하지 않다.

$\mathbb{R}$에서 $\mathbb{Z}$나 $\mathbb{Q}$가 정의가능하다고 하면, 둘 다 무한집합이므로 (6)의 (ii)에 의해 무한집합인 $\mathbb{R}$의 열린구간을 포함한다. 그 구간의 두 원소 $x < y$를 잡으면 $x$와 $y$ 사이의 실수가 모두 그 구간에 들고, 따라서 유리수이다. 그러나 $x - \sqrt{2} < r < y - \sqrt{2}$인 유리수 $r$를 유리수의 조밀성의 (2)로 잡으면 $r + \sqrt{2}$는 $x$와 $y$ 사이에 있고, 유리수의 조밀성의 (1)에 의해 유리수가 아니다($r + \sqrt{2}$가 유리수이면 $\sqrt{2}$도 유리수이다). 이것은 모순이다.
:::

## 예시와 반례

:::example[유한 개의 부등식으로 만든 집합]
$(\mathbb{Q}, \le)$에서 논리식 $\bigl(x_1 \mathrel{\dot{<}} x_2 \lor \neg\, x_1 \mathrel{\dot{<}} x_3\bigr) \land \neg\, x_1 \doteq x_4$와 $\langle 0, 1, 5 \rangle$가 정의하는 집합은 $\{q : q < 0\} \cup \{q : 1 \le q\}$에서 $5$를 뺀 것입니다. 점과 $\mathbb{Q}$의 열린구간으로 적으면 $\{q : q < 0\}$, $\{1\}$, $\{q : 1 < q < 5\}$, $\{q : 5 < q\}$의 합집합입니다. 이 집합은 무한집합이고 여집합도 무한집합입니다.
:::

:::example[정의역이 유한한 전순서집합]
$D$가 유한집합이면 모든 부분집합이 유한 개의 점의 합집합이므로, $\dot{<}$를 전순서로 해석한 구조는 언제나 순서최소입니다. 이런 구조는 최소인 구조가 아닙니다. 최소인 구조의 정의는 정의역이 무한집합일 것을 요구하기 때문입니다.
:::

:::counterexample[한 자리 관계 기호로 반씩 나누기]
언어에 한 자리 관계 기호 $\tilde{P}$ 하나가 있고 정의역이 $\mathbb{Z}$이며 $\tilde{P}$의 해석이 짝수 전체인 구조는 최소가 아닙니다. $\tilde{P} x_1$이 정의하는 집합도 여집합도 무한집합입니다. (3)은 언어가 $\emptyset$이라는 것을 씁니다. 기호를 더하면 정의가능한 집합이 늘어날 수 있습니다.
:::

:::counterexample[짝수를 표시한 정수의 순서]
정의역이 $\mathbb{Z}$이고 $\dot{<}$를 보통의 순서로, 한 자리 관계 기호 $\tilde{P}$를 짝수 전체로 해석한 구조는 순서최소가 아닙니다. 짝수 전체는 정의가능한 무한집합입니다. 그런데 $\mathbb{Z}$의 무한집합인 열린구간은 어떤 정수보다 큰 정수를 모두 품거나 어떤 정수보다 작은 정수를 모두 품으므로 홀수도 품습니다. 짝수 전체는 그런 구간을 포함하지 않으므로 (6)의 (ii)에 어긋납니다.
:::

## 확인 질문

:::check[끝점을 $D$ 밖에서도 잡게 하면 $(\mathbb{Q}, \le)$에서 무엇이 달라지는가?]
$\{q \in \mathbb{Q} : q < \sqrt{2}\}$도 구간으로 치게 됩니다. 이 집합은 (7)에 의해 정의가능하지 않으므로, 그렇게 하면 "정의가능한 집합은 정확히 점과 구간의 유한 합집합"이라는 (1)의 (ii)의 등식이 깨집니다. 끝점이 정의역 안에 있어야 매개변수로 넣어 구간을 정의할 수 있습니다.
:::

:::check[$T_{\mathrm{dlo}}$의 모형에서 매개변수 없이 정의가능한 정의역의 부분집합은 무엇인가?]
$\emptyset$과 정의역 전체뿐입니다. 매개변수가 없으면 (4)의 증명에서 $k = 0$이고, 양화사 없는 $1$-논리식은 $\bot$, $x_1 \doteq x_1$, $x_1 \mathrel{\dot{<}} x_1$을 연결사로 이은 것입니다. 이것들은 모든 원소에서 참이거나 모든 원소에서 거짓입니다.
:::

:::check[(6)의 (i)을 $(\mathbb{Q}, \le)$에 쓰면 $\mathbb{Q}$의 공집합이 아니고 위로 유계인 모든 부분집합이 상한을 갖는다는 결론이 나오는가?]
나오지 않습니다. (6)의 (i)은 정의가능한 부분집합에 대해서만 말합니다. $\{q \in \mathbb{Q} : q < \sqrt{2}\}$에는 $\mathbb{Q}$에서 상한이 없고, 바로 그래서 이 집합이 정의가능하지 않다는 것을 알 수 있습니다.
:::
