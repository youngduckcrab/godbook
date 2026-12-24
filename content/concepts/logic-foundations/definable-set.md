---
title: 정의가능한 집합
title_en: Definable sets
aliases: [구조에서 정의가능한 집합, 매개변수로 정의가능, 정의가능한 함수, 자기동형사상과 정의가능성, definable set, definable with parameters, definable function, definable over a set]
kind: definition
field: logic-foundations
msc: ["03C07", "03C40"]
level: undergrad
summary: 구조의 정의역의 원소로 만든 유한 열의 집합이, 주어진 부분집합의 원소를 넣은 논리식 하나를 만족하는 열 전체일 때 그 부분집합 위에서 정의가능하다고 한다. 정의가능한 집합이 집합 연산과 사영에 닫혀 있다는 것, 매개변수를 고정하는 자기동형사상이 정의가능한 집합을 보존한다는 것, 가산 구조에 정의할 수 없는 부분집합이 있다는 것을 증명한다.
requires: [formula-with-parameters, quantifier-elimination, quantifier-free-formulas-and-embeddings, substructure, tarski-vaught-test, first-order-language, term-and-first-order-formula, structure-for-a-language, isomorphic-structures, satisfaction-depends-on-free-variables, string-of-symbols, strings-over-countable-alphabet-are-countable, formulas-of-countable-language-are-countable, operations-on-countable-sets, countably-infinite-set, cantors-theorem, finite-set, number-of-functions, function, image-and-preimage, set-operations, power-set, nonstandard-model-of-arithmetic, definable-relation-in-standard-model, tarski-undefinability-theorem, orders-and-graphs-as-structures, square-root-exists, order-properties-of-reals]
sources:
  - ref: mathlib4-model-theory
    loc: "Definable, definable_iff_exists_formula_sum, Definable.mono, definable_empty, definable_univ, Definable.inter, Definable.union, Definable.compl, Definable.preimage_comp, definable_iff_finitely_definable, Definable.image_comp, Definable.exists_of_finite, Definable.forall_of_finite, Definable₁, Definable.singleton_of_mem, DefinableFun, Term.definableFun_realize, Definable.preimage_map, DefinableFun.comp, Definability.lean:50–203, 235–287, 291–307, 442–449, 471–478, 508–539"
    checked: original
    note: "출처의 정의(52–53행)는 A 의 원소를 상수로 더한 언어의 논리식 하나를 만족하는 함수 α → M 전체로 정의가능한 집합을 정한다. 이 항목은 언어를 바꾸지 않고 A 의 원소의 열을 논리식의 뒤쪽 변수에 넣는다. definable_iff_exists_formula_sum(64행)이 두 말이 같다는 것이다. 86–169행이 (1)의 (i)과 (ii), 171행 preimage_comp 가 (iii), 236행 image_comp 와 272행 exists_of_finite 가 (iv)의 첫째 집합, 281행 forall_of_finite 가 둘째 집합, 189행 definable_iff_finitely_definable 이 (2)의 (i), 305행 singleton_of_mem 이 (2)의 (ii)의 원소 하나인 경우에 대응한다. 444행은 함수의 그래프가 정의가능할 때 함수를 정의가능하다고 하고, 473행은 항의 값, 509행은 정의가능한 함수에 의한 역상, 525행은 합성을 다룬다((3)). 이 항목의 (3)은 정의역이 정의가능한 부분집합인 함수에서 말한다."
  - ref: open-logic-project-text
    loc: "Isomorphic Structures 절, automorphism 의 정의와 연습문제, content/model-theory/basics/isomorphism.tex:119–128; Expressing Relations 절, 정의, 예와 연습문제, content/first-order-logic/models-theories/expressing-relations.tex:42–67, 90–119; Non-standard Models of Arithmetic 절의 연습문제, content/model-theory/basics/nonstandard-arithmetic.tex:194–226"
    checked: original
    note: "출처의 연습문제(124–128행)는 자기동형사상 h 와 정의가능한 부분집합 X 에서 X = {h(x) : x ∈ X} 임을 보이라는 것이고, 이 항목의 (4)의 (ii)에서 n = 1 이고 S 가 공집합인 경우이다. expressing-relations.tex:42–53 은 자유변수가 n 개인 논리식이 n자리 관계를 express 한다는 것을 할당으로 정의하며 매개변수를 두지 않는다. 55–67행의 예는 산술의 표준 모형에서 < 를 덧셈과 ∃ 로 나타내어 기호 < 가 없어도 됨을 보이고, 예시 '덧셈과 곱셈으로 정의하는 실수의 순서'가 실수에서 같은 일을 한다. 90–99행의 연습문제는 관계의 역관계와 합성을 나타내는 논리식을 찾으라는 것이고, (1)의 (iii)과 (iv)로 얻는다. 101–119행의 연습문제는 (ℕ, <)에서 한 점과 유한집합, 여집합이 유한인 집합을 정의하는 것이고, nonstandard-arithmetic.tex 의 연습문제는 그 밖의 정의가능한 부분집합이 없음을 보이라는 것이다."
  - ref: zambella-creche-model-theory
    loc: "Preliminaries and notation 장, Formulas 절, 정의가능한 집합과 Lemma rappresentazione formule con parametri, preliminaries.tex:300–307; Theories and elementarity 장, Embeddings and isomorphisms 절의 연습문제, elementarity.tex:743–752, 764–768; Saturation and homogeneity 장, The monster model 절, Remark rem_image_def_set 과 Proposition prop_inv_def, saturation.tex:356–388"
    checked: original
    note: "출처는 매개변수가 있는 논리식을 매개변수가 없는 논리식에 원소의 열을 넣은 것으로 나타내고 그것이 정하는 부분집합을 definable 이라 한다. 이 항목의 정의와 같은 꼴이다. Remark rem_image_def_set 은 자기동형사상으로 옮긴 집합이 같은 논리식에 옮긴 매개변수를 넣은 것임을 적으며, (4)의 (i)을 자기동형사상에 쓴 것이다. Proposition prop_inv_def 는 포화된 큰 모형에서는 A 를 고정하는 자기동형사상이 모두 보존하는 정의가능한 집합이 A 위에서 정의가능하다는 역까지 말하고, (4)의 (ii)는 한 방향만 말한다. 743–752행의 연습문제는 빈 언어에서 A 위에서 정의가능한 부분집합이 A 에 드는 유한집합이거나 여집합이 그런 것임을 보이라고 하며, 확인 질문 '(5)에서 $D$가 유한집합이면 정의가능하지 않은 부분집합이 있는가?'의 {0} 이 그 한 경우이다. 764–768행의 연습문제는 덧셈군의 언어로 본 정수에서 홀수 전체를 존재 논리식으로 정의할 수 없음을 보이라고 한다. 확인 질문 '정수의 순서에서 짝수 전체의 집합은 매개변수 없이 정의가능한가?'의 끝에서 덧셈으로 짝수 전체를 정의하는 것이 존재 논리식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘와 매개 상수는 [[first-order-language|1차 언어]]의 것이고, 항과 논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 구조, 정의역, 산술의 언어 $L_A$와 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, $\mathfrak{M} \models A[\vec{a}, \vec{c}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 원소의 길이 $n$인 열 전체의 집합 $D^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수]]의 것이다. 동형사상과 옮긴 열 $h \circ \vec{a}$는 [[isomorphic-structures|구조의 동형]]의 것이고, 자기동형사상은 [[tarski-vaught-test|타르스키–보트 판정]]의 것이며, $n$-항과 $t^{\mathfrak{M}}[\vec{a}]$는 [[substructure|부분구조와 매장]]의 것이다. 가산, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M}$은 정의역이 $D$인 $M$-구조, $S$는 $D$의 부분집합이고, 논리식은 $M$-논리식이며, $n$, $m$, $k$는 $0$ 이상인 정수이다.

**정의가능한 집합.** $X \subseteq D^{\{1, \dots, n\}}$라 하자. 정수 $k \ge 0$과 $(n + k)$-논리식 $A$와 $S$의 원소의 길이 $k$인 열 $\vec{c}$로서
$$
X = \{\vec{a} \in D^{\{1, \dots, n\}} : \mathfrak{M} \models A[\vec{a}, \vec{c}]\}
$$
인 것이 있을 때, $X$가 $\mathfrak{M}$에서 **$S$ 위에서 정의가능하다**(definable over $S$)고 하고, $A$와 $\vec{c}$가 $X$를 **정의한다**고 한다. $\vec{c}$의 원소는 매개변수로 쓴 원소이고, 알파벳의 기호인 매개 상수와 다르다. $D$ 위에서 정의가능하면 그냥 **정의가능하다**(definable)고 하고, $\emptyset$ 위에서 정의가능하면 **매개변수 없이 정의가능하다**고 한다. $\emptyset$의 원소의 열은 빈 열뿐이므로, 매개변수 없이 정의가능하다는 것은 $n$-논리식 $A$ 하나로 $X = \{\vec{a} : \mathfrak{M} \models A[\vec{a}]\}$라는 것이다.

$Y \subseteq D$에 대해서는, 길이 $1$인 열의 집합 $\{\langle a \rangle : a \in Y\}$가 $S$ 위에서 정의가능할 때 $Y$가 $S$ 위에서 정의가능하다고 한다.

**정의가능한 함수.** $X \subseteq D^{\{1, \dots, n\}}$이고 $F : X \to D$가 함수라 하자. $F$의 그래프에 해당하는 집합
$$
\begin{gathered}
\Gamma_F = \{\vec{a} \frown \langle F(\vec{a}) \rangle : \vec{a} \in X\} \\
\subseteq D^{\{1, \dots, n+1\}}
\end{gathered}
$$
이 $S$ 위에서 정의가능할 때 $F$가 $S$ 위에서 정의가능하다고 한다.

다음이 성립한다.

1. (닫혀 있음)
   - (i) $X, X' \subseteq D^{\{1, \dots, n\}}$이 $S$ 위에서 정의가능하면 $X \cap X'$, $X \cup X'$, $D^{\{1, \dots, n\}} - X$도 그러하다. $\emptyset$과 $D^{\{1, \dots, n\}}$은 매개변수 없이 정의가능하다.
   - (ii) $S \subseteq S' \subseteq D$이고 $X$가 $S$ 위에서 정의가능하면 $S'$ 위에서도 그러하다.
   - (iii) (자리 바꾸기) $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$이 함수이고 $X \subseteq D^{\{1, \dots, n\}}$이 $S$ 위에서 정의가능하면, $\langle b_{\sigma(1)}, \dots, b_{\sigma(n)} \rangle \in X$인 $\vec{b} \in D^{\{1, \dots, m\}}$ 전체의 집합도 그러하다. 그래서 $X \subseteq D^{\{1, \dots, n\}}$과 $Y \subseteq D^{\{1, \dots, m\}}$이 $S$ 위에서 정의가능하면 $\{\vec{a} \frown \vec{b} : \vec{a} \in X, \vec{b} \in Y\}$도 그러하다.
   - (iv) (사영) $X \subseteq D^{\{1, \dots, n+m\}}$이 $S$ 위에서 정의가능하면 다음 두 집합도 그러하다. 첫째는 어떤 $\vec{b} \in D^{\{1, \dots, m\}}$에서 $\vec{a} \frown \vec{b} \in X$인 $\vec{a} \in D^{\{1, \dots, n\}}$ 전체이고, 둘째는 모든 $\vec{b} \in D^{\{1, \dots, m\}}$에서 $\vec{a} \frown \vec{b} \in X$인 $\vec{a} \in D^{\{1, \dots, n\}}$ 전체이다.
   - (v) (원소 넣기) $X \subseteq D^{\{1, \dots, n+m\}}$이 $S$ 위에서 정의가능하고 $\vec{d}$가 $S$의 원소의 길이 $m$인 열이면 $\{\vec{a} \in D^{\{1, \dots, n\}} : \vec{a} \frown \vec{d} \in X\}$도 그러하다.
2. (매개변수)
   - (i) $X$가 $S$ 위에서 정의가능한 것은 정확히 $S$의 어떤 유한 부분집합 위에서 정의가능할 때이다.
   - (ii) $S$의 원소의 길이 $n$인 열로 이루어진 유한집합은 $S$ 위에서 정의가능하다. 특히 $D^{\{1, \dots, n\}}$의 모든 유한 부분집합은 정의가능하다.
3. (정의가능한 함수) $X \subseteq D^{\{1, \dots, n\}}$이라 하자.
   - (i) $F : X \to D$가 $S$ 위에서 정의가능하면 $X$와 $F(X)$도 그러하다.
   - (ii) $t$가 $n$-항이면, $\vec{a}$에서 값이 $t^{\mathfrak{M}}[\vec{a}]$인 함수 $D^{\{1, \dots, n\}} \to D$는 매개변수 없이 정의가능하다.
   - (iii) $F_1, \dots, F_m : X \to D$가 $S$ 위에서 정의가능하고($X$도 그러하다고 하자) $\vec{F}(\vec{a}) = \langle F_1(\vec{a}), \dots, F_m(\vec{a}) \rangle$로 쓰자. $Y \subseteq D^{\{1, \dots, m\}}$이 $S$ 위에서 정의가능하면 $\{\vec{a} \in X : \vec{F}(\vec{a}) \in Y\}$도 그러하다. $G : Y \to D$가 $S$ 위에서 정의가능하고 모든 $\vec{a} \in X$에서 $\vec{F}(\vec{a}) \in Y$이면, $\vec{a}$에서 값이 $G(\vec{F}(\vec{a}))$인 함수 $X \to D$도 그러하다.
4. (동형사상과 자기동형사상)
   - (i) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이고 $A$와 $\vec{c}$가 $\mathfrak{M}$에서 $X$를 정의하면, $A$와 $h \circ \vec{c}$는 $\mathfrak{M}'$에서 $\{h \circ \vec{a} : \vec{a} \in X\}$를 정의한다.
   - (ii) $h$가 모든 $c \in S$에서 $h(c) = c$인 $\mathfrak{M}$의 자기동형사상이고 $X \subseteq D^{\{1, \dots, n\}}$이 $S$ 위에서 정의가능하면, 모든 $\vec{a}$에서 $\vec{a} \in X$인 것은 정확히 $h \circ \vec{a} \in X$일 때이다. 따라서 $\{h \circ \vec{a} : \vec{a} \in X\} = X$이다. $Y \subseteq D$가 $S$ 위에서 정의가능하면 $h(Y) = Y$이다.
   - (iii) 모든 $a, b \in D$에 대하여 $h(a) = b$인 $\mathfrak{M}$의 자기동형사상 $h$가 있으면, $D$의 부분집합 가운데 매개변수 없이 정의가능한 것은 $\emptyset$과 $D$뿐이다.
5. (개수) $S$가 가산이면, $D^{\{1, \dots, n\}}$의 부분집합 가운데 $S$ 위에서 정의가능한 것 전체의 집합은 가산이다. 따라서 $D$가 가산 무한이면 $D$의 부분집합 가운데 정의가능하지 않은 것이 있다.
6. (양화사를 제거하는 이론의 모형) $M$이 언어이고 $\mathfrak{M}$이 [[quantifier-elimination|양화사를 제거하는]] $M$-이론의 모형이라 하자. $X \subseteq D^{\{1, \dots, n\}}$이 $(n + k)$-논리식과 $S$의 원소의 길이 $k$인 열 $\vec{c}$로 정의되면, 같은 $k$와 $\vec{c}$에서 [[quantifier-free-formulas-and-embeddings|양화사 없는]] $(n+k)$-논리식 $A$가 있어 $A$와 $\vec{c}$가 $X$를 정의한다.
7. (산술의 표준 모형) $k$자리 관계 $R \subseteq (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$에 대하여 다음은 서로 동치이다.
   - (가) $R$은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 뜻으로 $\mathfrak{N}$에서 정의가능하다.
   - (나) $R$은 이 항목의 뜻으로 $\mathfrak{N}$에서 매개변수 없이 정의가능하다.
   - (다) $R$은 이 항목의 뜻으로 $\mathfrak{N}$에서 정의가능하다.

   $\mathbb{Z}_{\ge 0}$의 부분집합에서도 같다.
:::

:::english
Let $M$ be a vocabulary, $\mathfrak{M}$ an $M$-structure with domain $D$, and $S \subseteq D$; formulas are $M$-formulas and $n, m, k \ge 0$ are integers.

**Definable sets.** A set $X \subseteq D^{\{1, \dots, n\}}$ is **definable over $S$** in $\mathfrak{M}$ if there are an integer $k \ge 0$, an $(n + k)$-formula $A$ and a sequence $\vec{c}$ of length $k$ of elements of $S$ with $X = \{\vec{a} \in D^{\{1, \dots, n\}} : \mathfrak{M} \models A[\vec{a}, \vec{c}]\}$; then $A$ and $\vec{c}$ are said to **define** $X$. The entries of $\vec{c}$ are elements used as parameters; they are not the parameter symbols of the alphabet. A set definable over $D$ is called **definable**, and a set definable over $\emptyset$ is called **definable without parameters**. Since the only sequence of elements of $\emptyset$ is the empty one, the latter means $X = \{\vec{a} : \mathfrak{M} \models A[\vec{a}]\}$ for a single $n$-formula $A$. A set $Y \subseteq D$ is called definable over $S$ if the set $\{\langle a \rangle : a \in Y\}$ of sequences of length $1$ is.

**Definable functions.** Let $X \subseteq D^{\{1, \dots, n\}}$ and let $F : X \to D$ be a function. $F$ is called definable over $S$ if the set $\Gamma_F = \{\vec{a} \frown \langle F(\vec{a}) \rangle : \vec{a} \in X\} \subseteq D^{\{1, \dots, n+1\}}$ corresponding to its graph is.

The following hold.

1. (Closure properties)
   - (i) If $X, X' \subseteq D^{\{1, \dots, n\}}$ are definable over $S$, so are $X \cap X'$, $X \cup X'$ and $D^{\{1, \dots, n\}} - X$. The sets $\emptyset$ and $D^{\{1, \dots, n\}}$ are definable without parameters.
   - (ii) If $S \subseteq S' \subseteq D$ and $X$ is definable over $S$, then it is definable over $S'$.
   - (iii) (Rearranging places) If $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$ is a function and $X \subseteq D^{\{1, \dots, n\}}$ is definable over $S$, then so is the set of all $\vec{b} \in D^{\{1, \dots, m\}}$ with $\langle b_{\sigma(1)}, \dots, b_{\sigma(n)} \rangle \in X$. Hence if $X \subseteq D^{\{1, \dots, n\}}$ and $Y \subseteq D^{\{1, \dots, m\}}$ are definable over $S$, so is $\{\vec{a} \frown \vec{b} : \vec{a} \in X, \vec{b} \in Y\}$.
   - (iv) (Projection) If $X \subseteq D^{\{1, \dots, n+m\}}$ is definable over $S$, so are the set of $\vec{a} \in D^{\{1, \dots, n\}}$ with $\vec{a} \frown \vec{b} \in X$ for some $\vec{b} \in D^{\{1, \dots, m\}}$, and the set of $\vec{a} \in D^{\{1, \dots, n\}}$ with $\vec{a} \frown \vec{b} \in X$ for all $\vec{b} \in D^{\{1, \dots, m\}}$.
   - (v) (Inserting elements) If $X \subseteq D^{\{1, \dots, n+m\}}$ is definable over $S$ and $\vec{d}$ is a sequence of length $m$ of elements of $S$, then $\{\vec{a} \in D^{\{1, \dots, n\}} : \vec{a} \frown \vec{d} \in X\}$ is definable over $S$.
2. (Parameters)
   - (i) $X$ is definable over $S$ if and only if it is definable over some finite subset of $S$.
   - (ii) A finite set of sequences of length $n$ of elements of $S$ is definable over $S$. In particular every finite subset of $D^{\{1, \dots, n\}}$ is definable.
3. (Definable functions) Let $X \subseteq D^{\{1, \dots, n\}}$.
   - (i) If $F : X \to D$ is definable over $S$, so are $X$ and $F(X)$.
   - (ii) If $t$ is an $n$-term, the function $D^{\{1, \dots, n\}} \to D$ with value $t^{\mathfrak{M}}[\vec{a}]$ at $\vec{a}$ is definable without parameters.
   - (iii) Let $F_1, \dots, F_m : X \to D$ be definable over $S$ (and suppose $X$ is, too), and write $\vec{F}(\vec{a}) = \langle F_1(\vec{a}), \dots, F_m(\vec{a}) \rangle$. If $Y \subseteq D^{\{1, \dots, m\}}$ is definable over $S$, so is $\{\vec{a} \in X : \vec{F}(\vec{a}) \in Y\}$. If $G : Y \to D$ is definable over $S$ and $\vec{F}(\vec{a}) \in Y$ for all $\vec{a} \in X$, then the function $X \to D$ with value $G(\vec{F}(\vec{a}))$ at $\vec{a}$ is definable over $S$.
4. (Isomorphisms and automorphisms)
   - (i) If $h$ is an isomorphism of $\mathfrak{M}$ onto $\mathfrak{M}'$ and $A$, $\vec{c}$ define $X$ in $\mathfrak{M}$, then $A$, $h \circ \vec{c}$ define $\{h \circ \vec{a} : \vec{a} \in X\}$ in $\mathfrak{M}'$.
   - (ii) If $h$ is an automorphism of $\mathfrak{M}$ with $h(c) = c$ for all $c \in S$ and $X \subseteq D^{\{1, \dots, n\}}$ is definable over $S$, then for all $\vec{a}$, $\vec{a} \in X$ if and only if $h \circ \vec{a} \in X$. Hence $\{h \circ \vec{a} : \vec{a} \in X\} = X$. If $Y \subseteq D$ is definable over $S$, then $h(Y) = Y$.
   - (iii) If for all $a, b \in D$ there is an automorphism $h$ of $\mathfrak{M}$ with $h(a) = b$, then the only subsets of $D$ definable without parameters are $\emptyset$ and $D$.
5. (Counting) If $S$ is countable, the set of all subsets of $D^{\{1, \dots, n\}}$ definable over $S$ is countable. Hence if $D$ is countably infinite, some subset of $D$ is not definable.
6. (Models of theories with quantifier elimination) Let $M$ be a language and $\mathfrak{M}$ a model of an $M$-theory with quantifier elimination. If $X \subseteq D^{\{1, \dots, n\}}$ is defined by an $(n + k)$-formula and a sequence $\vec{c}$ of length $k$ of elements of $S$, then for the same $k$ and $\vec{c}$ there is a quantifier-free $(n+k)$-formula $A$ such that $A$ and $\vec{c}$ define $X$.
7. (The standard model of arithmetic) For a $k$-place relation $R \subseteq (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$ the following are equivalent.
   - (a) $R$ is definable in $\mathfrak{N}$ in the sense of the entry on relations definable in $\mathfrak{N}$.
   - (b) $R$ is definable in $\mathfrak{N}$ without parameters in the sense of this entry.
   - (c) $R$ is definable in $\mathfrak{N}$ in the sense of this entry.

   The same holds for subsets of $\mathbb{Z}_{\ge 0}$.
:::

## 직관

구조 안에서 논리식 하나는 조건이고, 조건을 만족하는 것들은 집합을 이룹니다. 어떤 집합이 이렇게 나오는지 묻는 것이 정의가능성입니다. 논리의 기호는 집합의 연산에 맞습니다. "그리고", "또는", "아니다"는 교집합, 합집합, 여집합이고, "어떤 $y$가 있다"는 $y$축 방향으로 그림자를 떨어뜨리는 사영입니다.

조건을 적을 때 구조의 원소를 몇 개 골라 써도 되는지에 따라 답이 달라집니다. 실수의 순서만 가지고는 어떤 수도 다른 수와 구별할 수 없어서 "양수"를 말할 수 없지만, $0$이 어느 것인지 알려 주면 "$0$보다 크다"로 말할 수 있습니다.

정의할 수 있다는 것은 논리식을 보여 주면 됩니다. 정의할 수 없다는 것은 어떻게 보일까요? 구조를 자기 자신으로 옮기는 자기동형사상은 논리식의 참을 바꾸지 않습니다. 그래서 자기동형사상으로 옮겼을 때 달라지는 집합은 정의할 수 없습니다. 다만 거꾸로는 성립하지 않습니다. 모든 자기동형사상이 보존하는데 정의할 수 없는 집합도 있습니다.

## 성질의 증명

:::proof
**(1)** 먼저 다음을 보인다. $X$가 $A$와 길이 $k$인 $\vec{c}$로, $X'$이 $A'$과 길이 $k'$인 $\vec{c}'$으로 정의되면, 두 집합을 정의하는 열을 $\vec{c} \frown \vec{c}'$ 하나로 잡을 수 있다. $A$는 [[formula-with-parameters|원소를 넣은 논리식]]의 (3)에 의해 $(n + k + k')$-논리식이고 $A$와 $\vec{c} \frown \vec{c}'$은 $X$를 정의한다. $i \le n$에서 $\sigma(i) = i$, $1 \le j \le k'$에서 $\sigma(n + j) = n + k + j$인 함수 $\sigma : \{1, \dots, n + k'\} \to \{1, \dots, n + k + k'\}$을 잡으면, 같은 항목의 (6)의 (ii)에 의해 $\mathfrak{M} \models A'_\sigma[\vec{a}, \vec{c}, \vec{c}']$은 $\mathfrak{M} \models A'[\vec{a}, \vec{c}']$과 같은 조건이므로 $A'_\sigma$와 $\vec{c} \frown \vec{c}'$은 $X'$을 정의한다.

(i) 위와 같이 열을 하나로 맞춘 뒤 $A \land A'$, $A \lor A'$, $\neg A$를 쓴다(원소를 넣은 논리식의 (2)의 (i)). $\emptyset$과 $D^{\{1, \dots, n\}}$은 $\bot$과 $\top$이 정의한다.

(ii) $S$의 원소의 열은 $S'$의 원소의 열이다.

(iii) $X$가 $A$와 길이 $k$인 $\vec{c}$로 정의된다고 하자. $i \le n$에서 $\tau(i) = \sigma(i)$, $1 \le j \le k$에서 $\tau(n + j) = m + j$인 함수 $\tau : \{1, \dots, n + k\} \to \{1, \dots, m + k\}$를 잡으면 $\mathfrak{M} \models A_\tau[\vec{b}, \vec{c}]$는 $\mathfrak{M} \models A[b_{\sigma(1)}, \dots, b_{\sigma(n)}, \vec{c}]$와 같은 조건이다. 둘째 문장의 집합은 $D^{\{1, \dots, n+m\}}$의 원소 가운데 처음 $n$개의 열이 $X$에 드는 것 전체와 나머지 $m$개의 열이 $Y$에 드는 것 전체의 교집합이다.

(iv) $m = 1$일 때를 보이면 $m$에 대한 귀납으로 나온다($m = 0$이면 두 집합은 $X$이다). $X \subseteq D^{\{1, \dots, n+1\}}$이 $A$와 길이 $k$인 $\vec{c}$로 정의된다고 하자. $i \le n$에서 $\tau(i) = i$, $\tau(n + 1) = n + k + 1$, $1 \le j \le k$에서 $\tau(n + 1 + j) = n + j$인 $\{1, \dots, n + 1 + k\}$에서 자신으로의 함수 $\tau$를 잡으면 $\mathfrak{M} \models A_\tau[\vec{a}, \vec{c}, b]$는 $\mathfrak{M} \models A[\vec{a}, b, \vec{c}]$와 같은 조건이다. 원소를 넣은 논리식의 (2)의 (ii)에 의해 $(n + k)$-논리식 $\exists x_{n+k+1} A_\tau$와 $\vec{c}$가 첫째 집합을, $\forall x_{n+k+1} A_\tau$와 $\vec{c}$가 둘째 집합을 정의한다.

(v) $X$가 $A$와 $\vec{c}$로 정의되면 $\mathfrak{M} \models A[\vec{a}, \vec{d}, \vec{c}]$가 조건이므로 $A$와 $\vec{d} \frown \vec{c}$가 이 집합을 정의한다.

**(2)** (i) $\vec{c}$에 나오는 원소는 유한 개이다. 역은 (1)의 (ii)이다. (ii) $\vec{d}$가 $S$의 원소의 길이 $n$인 열이면 $\bigwedge_{i=1}^{n} x_i \doteq x_{n+i}$와 $\vec{d}$가 $\{\vec{d}\}$를 정의한다. 유한집합은 $\emptyset$에서 이런 집합을 하나씩 합집합하여 얻으므로 (1)의 (i)을 쓴다.

**(3)** (i) $X$는 $\Gamma_F$의 (1)의 (iv)의 첫째 집합($m = 1$)이다. $F(X)$에 해당하는 집합 $\{\langle b \rangle : b \in F(X)\}$는, (1)의 (iii)으로 $\Gamma_F$의 자리를 바꾼 집합 $\{\langle b \rangle \frown \vec{a} : \vec{a} \frown \langle b \rangle \in \Gamma_F\}$의 (1)의 (iv)의 첫째 집합이다.

(ii) $(n+1)$-논리식 $t \doteq x_{n+1}$이 그래프를 정의한다.

(iii) 길이 $n + m$인 열 $\vec{a} \frown \vec{b}$ 가운데, $1 \le i \le m$인 모든 $i$에서 $\vec{a} \frown \langle b_i \rangle \in \Gamma_{F_i}$이고 $\vec{a} \in X$, $\vec{b} \in Y$인 것 전체의 집합 $Z$는 (1)의 (i)과 (iii)에 의해 $S$ 위에서 정의가능하다. 첫째 집합은 $Z$의 (1)의 (iv)의 첫째 집합이다. 합성의 그래프는 $\vec{a} \in X$이고 $c = G(\vec{F}(\vec{a}))$인 $\vec{a} \frown \langle c \rangle$ 전체이다. 이것은 $\vec{a} \frown \vec{b} \in Z$이고 $\vec{b} \frown \langle c \rangle \in \Gamma_G$인 $\vec{a} \frown \langle c \rangle \frown \vec{b}$ 전체의 집합에 (1)의 (iv)를 쓴 것이고, 앞의 집합은 (1)의 (i)과 (iii)에 의해 정의가능하다.

**(4)** (i) 원소를 넣은 논리식의 (9)의 (ii)에 의해 $\mathfrak{M} \models A[\vec{a}, \vec{c}]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}, h \circ \vec{c}]$일 때이다. $h$가 전단사이므로 $\mathfrak{M}'$의 정의역의 원소의 길이 $n$인 열은 모두 하나뿐인 $\vec{a}$의 $h \circ \vec{a}$이다.

(ii) $\mathfrak{M}' = \mathfrak{M}$이고 $h \circ \vec{c} = \vec{c}$인 경우이므로 $\mathfrak{M} \models A[\vec{a}, \vec{c}]$인 것은 정확히 $\mathfrak{M} \models A[h \circ \vec{a}, \vec{c}]$일 때이다. 둘째 문장은 (i)이 준다. 마지막 문장은 $n = 1$인 경우이다.

(iii) $Y \subseteq D$가 매개변수 없이 정의가능하고 $a \in Y$이면, 모든 $b \in D$에서 $h(a) = b$인 자기동형사상 $h$에 (ii)를 $S = \emptyset$으로 써서 $b \in Y$를 얻는다.

**(5)** $S$가 가산이면 $S$의 원소의 유한 열 전체의 집합 $S^*$는 가산이고([[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)), $M$-논리식 전체의 집합도 가산이다([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (1)). [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)과 (1)에 의해, $k$가 $\vec{c}$의 길이일 때 $A$가 $(n + k)$-논리식인 순서쌍 $(A, \vec{c})$ 전체의 집합은 가산이다. $S$ 위에서 정의가능한 집합 전체는 $(A, \vec{c})$에 그것이 정의하는 집합을 짝짓는 함수의 상이므로 같은 항목의 (2)에 의해 가산이다.

$D$가 가산 무한이고 $D$의 부분집합이 모두 정의가능하다고 하자. 방금 보인 것을 $S = D$, $n = 1$에 쓰면 $\mathscr{P}(D)$는 가산이다. $a$에 $\{a\}$를 짝짓는 함수가 $D$에서 $\mathscr{P}(D)$로의 단사이므로 $\mathscr{P}(D)$는 무한집합이고, 따라서 가산 무한이다. 그러면 $D$에서 $\mathscr{P}(D)$로의 전단사가 있어 [[cantors-theorem|칸토어 정리]]와 어긋난다.

**(6)** $T$가 그 이론이고 $X$가 $A_0$과 $\vec{c}$로 정의된다고 하자. $T$에서 $A_0$과 동치이고 양화사 없는 $(n + k)$-논리식 $A$를 잡으면, $\mathfrak{M}$이 $T$의 모형이므로 $A$와 $\vec{c}$도 $X$를 정의한다.

**(7)** $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-논리식 $A$는 $k$-논리식이다. 숫자항의 값은 $\underline{n}^{\mathfrak{N}} = n$이므로([[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)) 원소를 넣은 논리식의 (5)의 (i)에 의해 $\mathfrak{N} \models A(\underline{\vec{n}})$인 것은 정확히 $\mathfrak{N} \models A[\vec{n}]$일 때이다. 이것이 (가)와 (나)가 같다는 것이다. (나)이면 (1)의 (ii)에 의해 (다)이다. (다)라 하고 $R$이 $(k + l)$-논리식 $A$와 길이 $l$인 $\vec{c}$로 정의된다고 하자. $\{\vec{c}\}$는 $l$-논리식 $\bigwedge_{i=1}^{l} x_i \doteq \underline{c_i}$로 매개변수 없이 정의되고, $R$은 $\mathfrak{N} \models A[\vec{n}, \vec{b}]$이고 $\vec{b} \in \{\vec{c}\}$인 $\vec{n} \frown \vec{b}$ 전체의 집합의 (1)의 (iv)의 첫째 집합이다. 이 집합은 (1)의 (i)과 (iii)에 의해 매개변수 없이 정의가능하므로 (나)가 성립한다. 부분집합에 대한 말은 두 항목에서 모두 $1$자리인 경우로 정한 것이다.
:::

## 예시와 반례

:::example[실수의 순서에서 양수]
$(\mathbb{R}, <)$를 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 $L_<$-구조로 봅시다. 실수 $r$를 더하는 함수는 순서를 지키는 전단사이므로 자기동형사상이고, 모든 $a$, $b$에서 $r = b - a$를 더하면 $a$가 $b$로 갑니다. (4)의 (iii)에 의해 $\mathbb{R}$의 부분집합 가운데 매개변수 없이 정의가능한 것은 $\emptyset$과 $\mathbb{R}$뿐입니다. 양수 전체는 논리식 $x_2 \mathrel{\dot{<}} x_1$과 $\vec{c} = \langle 0 \rangle$으로 $\{0\}$ 위에서 정의가능합니다. 그러나 $\{1\}$은 $\{0\}$ 위에서 정의가능하지 않습니다. $a$를 $2a$로 보내는 함수는 $0$을 고정하는 자기동형사상인데 $1$을 $2$로 옮기기 때문입니다.
:::

:::counterexample[실수의 순서에서 덧셈]
$(\mathbb{R}, <)$에서 두 실수를 더하는 함수는 매개변수 없이 정의가능하지 않습니다. $a \le 0$이면 $h(a) = a$, $a > 0$이면 $h(a) = 2a$인 함수 $h$는 순서를 지키는 전단사이므로 자기동형사상입니다. $\langle 1, -1, 0 \rangle$은 덧셈의 그래프에 들지만, $h$로 옮긴 $\langle 2, -1, 0 \rangle$은 $2 + (-1) = 1$이므로 들지 않습니다. (4)의 (ii)에 의해 이 그래프는 정의가능하지 않습니다.
:::

:::example[덧셈과 곱셈으로 정의하는 실수의 순서]
$L_A$의 두 기호로 된 언어 $\{\dot{+}, \dot{\times}\}$에서, 정의역이 $\mathbb{R}$이고 두 기호를 덧셈과 곱셈으로 해석한 구조를 봅시다. 여기서는 순서가 매개변수 없이 정의가능합니다. 실수 $a$, $b$에서 $a < b$인 것은 정확히 $b - a$가 $0$이 아닌 실수의 제곱일 때입니다([[square-root-exists|제곱근의 존재]]의 (1), [[order-properties-of-reals|실수의 순서의 성질]]의 (5)). 또 $c = 0$인 것은 정확히 $c + c = c$일 때입니다. 그래서
$$
\begin{aligned}
\exists x_3 \bigl(&\neg\, x_3 \mathbin{\dot{+}} x_3 \doteq x_3 \\
&\land\ x_1 \mathbin{\dot{+}} (x_3 \mathbin{\dot{\times}} x_3) \doteq x_2\bigr)
\end{aligned}
$$
가 $a < b$인 $\langle a, b \rangle$ 전체를 정의합니다. 언어에 순서 기호가 없어도 순서를 말할 수 있는 구조입니다.
:::

:::counterexample[참인 산술 문장의 괴델 수]
$\mathfrak{N}$에서 참인 $L_A$-문장의 괴델 수 전체의 집합은 [[tarski-undefinability-theorem|타르스키 정리]]의 (1)에 의해 $\mathfrak{N}$에서 정의가능하지 않습니다. (7)에 의해 매개변수를 써도 정의할 수 없습니다. 이 집합은 자기동형사상으로는 찾을 수 없습니다. $\mathfrak{N}$의 자기동형사상은 $\dot{0}$과 $\dot{s}$의 해석을 지키므로 모든 숫자항의 값, 곧 모든 원소를 고정하고, 따라서 항등함수뿐입니다. 모든 부분집합이 자기동형사상으로 보존되지만 정의가능한 것은 그 일부입니다.
:::

## 확인 질문

:::check[(5)에서 $D$가 유한집합이면 정의가능하지 않은 부분집합이 있는가?]
없습니다. $D$의 부분집합은 모두 유한집합이므로 (2)의 (ii)에 의해 정의가능합니다. 다만 매개변수 없이는 정의하지 못할 수 있습니다. 언어가 $\emptyset$이고 $D = \{0, 1\}$이면 $0$과 $1$을 맞바꾸는 함수가 자기동형사상이므로 $\{0\}$은 매개변수 없이 정의가능하지 않습니다.
:::

:::check[정수의 순서에서 짝수 전체의 집합은 매개변수 없이 정의가능한가?]
아닙니다. $(\mathbb{Z}, <)$를 $L_<$-구조로 보면 정수 $r$를 더하는 함수가 모두 자기동형사상이므로, (4)의 (iii)에 의해 매개변수 없이 정의가능한 부분집합은 $\emptyset$과 $\mathbb{Z}$뿐입니다. 언어에 덧셈을 넣은 구조에서는 "$x_1$은 어떤 원소와 자기 자신의 합이다"가 짝수 전체를 정의합니다. 정의가능하다는 말은 언어와 함께 정해집니다.
:::

:::check[양화사를 제거하는 이론의 모형에서 정의가능한 집합의 사영은 왜 양화사 없이 정의되는가?]
사영은 (1)의 (iv)에 의해 정의가능하고, (6)에 의해 정의가능한 집합은 모두 양화사 없는 논리식으로 정의되기 때문입니다. 양화사 없는 논리식은 원자 논리식을 연결사로 이은 것이므로, 이런 모형에서는 원자 논리식이 정의하는 집합들만 알면 정의가능한 집합의 모양을 모두 알게 됩니다.
:::
