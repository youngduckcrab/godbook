---
title: L-구조
title_en: Structure for a Language
aliases: [구조, M-구조, 해석, 구조의 정의역, 산술의 표준 모형, structure, interpretation, domain of a structure, standard model of arithmetic]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 어휘 M 의 구조는 공집합이 아닌 집합 D 와, M 의 k자리 항 기호마다 D 위의 길이 k 인 기호열에서 D 로의 함수를, k자리 관계 기호마다 길이 k 인 기호열의 집합을 주는 함수 I 의 쌍 (D, I)이다. 0자리 기호의 해석은 원소 하나와 같고, 구조는 집합으로 만든 쌍이며, 산술의 언어의 표준 모형 𝔑 은 0 이상인 정수 위의 구조이다.
requires: [first-order-language, term-and-first-order-formula, string-of-symbols, number-of-functions, function, cartesian-product, power-set, set-operations, set, prime-number, well-ordering-principle, even-and-odd]
sources:
  - ref: open-logic-project-text
    loc: "Structures for First-order Languages 절, 설명, Definition Structures, 산술의 언어와 집합론의 언어의 예, 빈 정의역에 관한 여담, content/first-order-logic/syntax-and-semantics/structures.tex:13–107"
    checked: original
    note: "출처의 Definition Structures(structures.tex:28–42)는 언어 L 의 구조를 공집합이 아닌 집합인 정의역 |M|, 상수 c 마다 원소 c^M ∈ |M|, 같음 기호가 아닌 n자리 술어 R 마다 관계 R^M ⊆ |M|^n, n자리 함수 기호 f 마다 함수 f^M : |M|^n → |M| 로 정의한다. 이 항목은 같은 정의를 어휘 M 에 대해 쓰고(매개 상수를 해석하는 L(𝔞)-구조도 한꺼번에 정의한다), 상수를 0자리 항 기호로 두므로 그 해석을 {ε} 에서 D 로의 함수로 주고 원소 c^𝔐 와 같다는 것을 (1)에 둔다. |M|^n 대신 D 위의 길이 k 인 기호열의 집합 D^{{1, …, k}} 를 쓰고, 구조를 쌍 (D, I)로 적는다. 정의역이 공집합이 아니라는 조건은 출처와 같다. 참고 '정의역이 공집합이 아닌 까닭'은 공집합이면 0자리 기호를 해석할 수 없고 할당이 없다는 것을 들고, 출처 94–107행의 여담은 공집합을 막은 결과로 ∃x(A(x) ∨ ¬A(x))가 타당해지고, 상수가 정의역의 원소를 가리키게 한 결과로 존재 일반화가 건전해진다는 것을 든다. 출처는 같음 기호를 구조가 해석하지 않는다는 것을 36행의 '(other than =)'으로 적고, 이 항목은 같음 기호가 어휘의 원소가 아니므로 해석하지 않는다고 적는다. 출처 44–65행의 예는 정의역 ℕ, 0, 다음 수, 덧셈, 곱셈, 작다 관계로 L_A 의 구조를 주고 '산술의 표준 모형'(standard model of arithmetic)이라 부른다. 이 항목의 (4)는 같은 구조를 정의역 ℤ_{≥0} 으로 적은 것이다(이 사이트의 ℕ 은 1 부터이다). 출처 67–72행은 L_A 의 다른 구조로 정의역을 정수 전체로 바꾼 것과 수와 상관없는 구조도 있다고 적는데, 예 '원소 둘인 $L_A$-구조'는 그런 구조 하나를 직접 적은 것이다. 출처 75–92행은 집합론의 언어의 구조로 사람의 집합과 '나이가 더 많다', ℕ 과 ≥, 유전적 유한 집합을 든다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 관계 기호, 자리수 $\operatorname{ar}$, 매개 상수, 언어 $L$과 $L(\mathfrak{a})$, 함수 기호 $f^k_n$과 관계 기호 $R^k_n$은 [[first-order-language|1차 언어]]의 것이다. 기호열, $X^*$, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$은 [[string-of-symbols|기호열]]의 것이고, $B^A$와 "길이 $k$인 열"은 [[number-of-functions|함수의 개수]]의 것이며, 함수와 그 같음은 [[function]]의 것이다. 아래에서 $M$은 어휘이다.

**구조.** 공집합이 아닌 집합 $D$와, 정의역이 $M$인 함수 $I$로서 다음을 만족하는 것의 순서쌍 $\mathfrak{M} = (D, I)$를 **$M$-구조**(structure)라 하고, $D$를 $\mathfrak{M}$의 **정의역**(domain), $I$를 $\mathfrak{M}$의 **해석**(interpretation)이라 한다.

- $M$의 $k$자리 항 기호 $f$에서 $I(f)$는 $D^{\{1, \dots, k\}}$에서 $D$로의 함수이다.
- $M$의 $k$자리 관계 기호 $R$에서 $I(R)$는 $D^{\{1, \dots, k\}}$의 부분집합이다.

여기서 $D^{\{1, \dots, k\}}$는 $D$ 위의 길이 $k$인 기호열 전체의 집합이고, $k = 0$이면 $\{\varepsilon\}$이다. 어휘가 언어 $L$이면 $L$-구조, $L(\mathfrak{a})$이면 $L(\mathfrak{a})$-구조라 한다. $L(\mathfrak{a})$-구조는 매개 상수를 모두 해석한다. "구조의 정의역"은 함수의 정의역과 같은 낱말이지만, $\mathfrak{M}$의 정의역이라 하면 늘 $D$를 뜻한다.

**해석의 표기.** $k \ge 1$인 $k$자리 항 기호 $f$와 관계 기호 $R$에서 $f^{\mathfrak{M}} = I(f)$, $R^{\mathfrak{M}} = I(R)$로 쓰고, $a_1, \dots, a_k \in D$에서 $I(f)(\langle a_1, \dots, a_k \rangle)$를 $f^{\mathfrak{M}}(a_1, \dots, a_k)$로 쓴다. $0$자리 항 기호 $c$(상수 기호이거나 매개 상수)에서는 원소 $I(c)(\varepsilon) \in D$를 $c^{\mathfrak{M}}$로 쓴다. 같음 기호 $\doteq$는 어휘의 원소가 아니므로 구조가 해석하지 않는다.

다음이 성립한다. 아래에서 $\mathfrak{M} = (D, I)$는 $M$-구조이다.

1. ($0$자리 기호의 해석) $\{\varepsilon\}$에서 $D$로의 함수는 정확히 $a \in D$의 $\{(\varepsilon, a)\}$이다. 그래서 $0$자리 항 기호 $c$에서 $I(c) = \{(\varepsilon, c^{\mathfrak{M}})\}$이고, $0$자리 항 기호의 해석을 주는 것은 $D$의 원소 하나를 주는 것과 같다.
2. (구조는 집합의 쌍) $k$자리 항 기호 $f$에서 $I(f) \in \mathscr{P}(D^* \times D)$이고, $k$자리 관계 기호 $R$에서 $I(R) \in \mathscr{P}(D^*)$이다. 그래서 $I$는 $M$에서 $\mathscr{P}(D^* \times D) \cup \mathscr{P}(D^*)$로의 함수이다. 두 $M$-구조 $(D, I)$와 $(D', I')$이 같은 것은 정확히 $D = D'$이고 $M$의 모든 원소 $\sigma$에서 $I(\sigma) = I'(\sigma)$일 때이다.
3. (빈 어휘) $M = \emptyset$이면 $M$-구조는 정확히 공집합이 아닌 집합 $D$의 $(D, \emptyset)$이다.
4. (산술의 표준 모형) $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$으로 쓰고, 상수 기호 $\dot{0} = f^0_1$, 한 자리 함수 기호 $\dot{s} = f^1_1$, 두 자리 함수 기호 $\dot{+} = f^2_1$, $\dot{\times} = f^2_2$, 두 자리 관계 기호 $\dot{<} = R^2_1$의 언어를 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$로 쓴다. 정의역이 $\mathbb{Z}_{\ge 0}$이고 $m, n \in \mathbb{Z}_{\ge 0}$에서
   $$
   \begin{gathered}
   \dot{0}^{\mathfrak{N}} = 0, \quad \dot{s}^{\mathfrak{N}}(n) = n + 1, \\
   \dot{+}^{\mathfrak{N}}(m, n) = m + n, \\
   \dot{\times}^{\mathfrak{N}}(m, n) = mn
   \end{gathered}
   $$
   이고 $\dot{<}^{\mathfrak{N}} = \{\langle m, n \rangle : m, n \in \mathbb{Z}_{\ge 0},\ m < n\}$인 $L_A$-구조 $\mathfrak{N}$이 있다. 이것을 **산술의 표준 모형**(standard model of arithmetic)이라 한다.
:::

:::english
Let $M$ be a vocabulary. An **$M$-structure** is a pair $\mathfrak{M} = (D, I)$ where $D$ is a non-empty set (the **domain**) and $I$ is a function on $M$ (the **interpretation**) such that $I(f)$ is a function from $D^{\{1, \dots, k\}}$ to $D$ for each $k$-place term symbol $f$ of $M$, and $I(R)$ is a subset of $D^{\{1, \dots, k\}}$ for each $k$-place relation symbol $R$ of $M$; here $D^{\{1, \dots, k\}}$ is the set of strings of length $k$ over $D$, which is $\{\varepsilon\}$ for $k = 0$. We write $f^{\mathfrak{M}} = I(f)$ and $R^{\mathfrak{M}} = I(R)$ for $k \ge 1$, and $c^{\mathfrak{M}} = I(c)(\varepsilon) \in D$ for a $0$-place term symbol $c$. The identity symbol is not interpreted by a structure. Then:

1. A function from $\{\varepsilon\}$ to $D$ is exactly $\{(\varepsilon, a)\}$ for some $a \in D$; so $I(c) = \{(\varepsilon, c^{\mathfrak{M}})\}$.
2. $I$ is a function from $M$ to $\mathscr{P}(D^* \times D) \cup \mathscr{P}(D^*)$, and two $M$-structures are equal iff they have the same domain and the same value at each symbol.
3. The $\emptyset$-structures are exactly the pairs $(D, \emptyset)$ with $D \ne \emptyset$.
4. With $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$ and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$, there is an $L_A$-structure $\mathfrak{N}$ with domain $\mathbb{Z}_{\ge 0}$ interpreting $\dot{0}$, $\dot{s}$, $\dot{+}$, $\dot{\times}$, $\dot{<}$ by $0$, the successor $n + 1$, addition, multiplication and the strict order; it is called the **standard model of arithmetic**.
:::

## 직관

1차 언어의 기호는 뜻이 없는 기호입니다. 구조는 그 기호들에 뜻을 줍니다. 정의역 $D$는 양화사 $\forall$, $\exists$가 훑는 대상의 모임이고, 함수 기호는 $D$ 위의 연산으로, 관계 기호는 $D$의 원소들 사이의 관계로, 상수 기호와 매개 상수는 $D$의 원소로 해석합니다. 같은 언어 $L_A$라도 $\mathfrak{N}$처럼 수의 덧셈과 곱셈으로 해석할 수도 있고, 예 '원소 둘인 $L_A$-구조'처럼 전혀 다르게 해석할 수도 있습니다.

연산과 관계의 인자를 $D$의 원소의 순서쌍이 아니라 길이 $k$인 기호열로 받는 것은 자리수가 몇이든 한 가지 모양으로 다루려는 것입니다. 그래서 $\dot{<}^{\mathfrak{N}}$의 원소 $\langle 1, 2 \rangle$은 순서쌍 $(1, 2)$가 아니라 $1$에서 $1$, $2$에서 $2$를 값으로 갖는 길이 $2$인 기호열입니다. $0$자리 항 기호는 인자가 없으므로 그 해석은 빈 기호열 하나에서의 값, 곧 원소 하나입니다((1)).

(2)는 구조가 집합으로 만든 대상이라는 것입니다. 이 강의는 "모든 구조"를 말하지만 구조 전체의 집합을 만들지는 않습니다. "모든 구조에서 ○○이다"는 언제나 "어떤 구조든 ○○이다"라는 전칭 명제입니다.

## 성질의 증명

:::proof
**(1)** [[number-of-functions|함수의 개수]]의 (1)에 의해 $D^{\emptyset} = \{\emptyset\}$이고, 빈 기호열 $\varepsilon$은 공집합이므로 $D^{\{1, \dots, 0\}} = \{\varepsilon\}$이다. [[function]]에 의해 $\{\varepsilon\}$에서 $D$로의 함수는 $\{\varepsilon\} \times D$의 부분집합으로서 $\varepsilon$에 짝지어진 원소가 정확히 하나인 것이므로, 어떤 $a \in D$의 $\{(\varepsilon, a)\}$이다. 거꾸로 $a \in D$이면 $\{(\varepsilon, a)\}$는 그런 함수이다. $I(c)$가 $\{(\varepsilon, a)\}$이면 $a = I(c)(\varepsilon) = c^{\mathfrak{M}}$이다.

**(2)** [[string-of-symbols|기호열]]의 정의에 의해 $D$ 위의 길이 $k$인 기호열은 $D^*$의 원소이므로 $D^{\{1, \dots, k\}} \subseteq D^*$이다. $I(f)$는 함수이므로 $D^{\{1, \dots, k\}} \times D$의 부분집합이고, 따라서 $D^* \times D$의 부분집합, 곧 $\mathscr{P}(D^* \times D)$의 원소이다([[power-set|멱집합]]). $I(R) \subseteq D^{\{1, \dots, k\}} \subseteq D^*$이므로 $I(R) \in \mathscr{P}(D^*)$이다. $M$의 원소는 항 기호이거나 관계 기호이므로([[first-order-language|1차 언어]]의 어휘의 정의) $I$의 값은 모두 [[set-operations|합집합]] $\mathscr{P}(D^* \times D) \cup \mathscr{P}(D^*)$에 든다. 끝 문장은 [[cartesian-product|곱집합]]에서 두 순서쌍이 같은 것은 성분이 각각 같을 때라는 것과, $I$와 $I'$이 정의역이 $M$인 함수이므로 [[function]]의 함수의 같음에 의해 $I = I'$인 것이 정확히 모든 $\sigma \in M$에서 $I(\sigma) = I'(\sigma)$일 때라는 것이다.

**(3)** $M = \emptyset$이면 정의역이 $\emptyset$인 함수는 공함수 $\emptyset$ 하나뿐이고, 조건은 $M$의 원소마다의 것이므로 비어 있다.

**(4)** 정수의 계산과 순서는 [[even-and-odd]]에서 받아들인 사실(정수의 합과 곱은 정수이다), [[prime-number]]의 (Z3), [[well-ordering-principle]]의 (Z6)–(Z8)과 그 항목에서 받아들인 계산 법칙으로 다룬다. $m, n \in \mathbb{Z}_{\ge 0}$이라 하자. $0 \le n$이므로 (Z7)에 의해 $1 \le n + 1$이고, (Z8)의 $0 < 1$과 (Z6)에 의해 $0 < n + 1$이다. $0 \le m$이므로 (Z7)에 의해 $n \le m + n$이고, $0 \le n$과 (Z6)에 의해 $0 \le m + n$이다. $n = 0$이면 $mn = 0$이고, $n > 0$이면 $0 \le m$과 (Z3)에 의해 $0 = 0 \cdot n \le mn$이다. 그래서 $n + 1$, $m + n$, $mn$은 $\mathbb{Z}_{\ge 0}$의 원소이다. 이제 $\dot{0}$에 $\{(\varepsilon, 0)\}$을, $\dot{s}$에 $\langle n \rangle$에서 $n + 1$을 값으로 갖는 함수를, $\dot{+}$와 $\dot{\times}$에 $\langle m, n \rangle$에서 $m + n$과 $mn$을 값으로 갖는 함수를, $\dot{<}$에 위의 집합을 대응시키는 함수를 $I$라 하자. [[string-of-symbols|기호열]]의 (2)에 의해 길이 $1$, $2$인 기호열은 각각 $\langle n \rangle$, $\langle m, n \rangle$으로 하나씩 쓰이므로 이 대응은 $\mathbb{Z}_{\ge 0}^{\{1\}}$과 $\mathbb{Z}_{\ge 0}^{\{1, 2\}}$ 위의 함수를 정하고, 위에서 본 것에 의해 그 값은 $\mathbb{Z}_{\ge 0}$에 있다. $\dot{<}^{\mathfrak{N}}$은 $\mathbb{Z}_{\ge 0}^{\{1, 2\}}$의 부분집합이다. $0 \in \mathbb{Z}_{\ge 0}$이므로 정의역은 공집합이 아니다. 따라서 $\mathfrak{N} = (\mathbb{Z}_{\ge 0}, I)$는 $L_A$-구조이다.
:::

## 예시와 반례

:::example[원소 둘인 $L_A$-구조]
정의역 $D = \{0, 1\}$에서 $a, b \in D$마다
$$
\begin{gathered}
\dot{0}^{\mathfrak{M}} = 0, \quad \dot{s}^{\mathfrak{M}}(a) = 1 - a, \\
\dot{\times}^{\mathfrak{M}}(a, b) = ab
\end{gathered}
$$
로 두고, $\dot{+}^{\mathfrak{M}}(a, b)$는 $a = b$이면 $0$, $a \ne b$이면 $1$로 두며, $\dot{<}^{\mathfrak{M}} = \{\langle 0, 1 \rangle\}$로 두면 $L_A$-구조 $\mathfrak{M}$이 됩니다. 값이 모두 $D$에 있으므로 해석의 조건을 만족합니다. 이 구조에서 $\dot{s}^{\mathfrak{M}}(\dot{s}^{\mathfrak{M}}(0)) = 0$이어서, $\mathfrak{N}$에서와 달리 "다음 수"를 두 번 하면 처음으로 돌아옵니다.
:::

:::example[원소 하나인 정의역]
$D = \{1\}$이면 모든 $k \ge 0$에서 $D^{\{1, \dots, k\}}$는 원소가 하나뿐입니다(모든 자리의 값이 $1$인 기호열). 그래서 $k$자리 항 기호의 해석은 그 하나를 $1$로 보내는 함수뿐이고, $k$자리 관계 기호의 해석은 $\emptyset$이거나 그 원소 하나의 집합입니다. 예를 들어 $L_A$-구조로 정의역이 $\{1\}$인 것은 $\dot{<}$의 해석에 따라 정확히 두 개입니다.
:::

:::counterexample[빼기는 $\mathbb{Z}_{\ge 0}$ 위의 해석이 아니다]
정의역을 $\mathbb{Z}_{\ge 0}$으로 두고 $\dot{+}$를 $\langle m, n \rangle$에서 $m - n$을 값으로 갖는 대응으로 해석하려 하면 $\langle 0, 1 \rangle$에서의 값이 $-1$이어서 $\mathbb{Z}_{\ge 0}$에 없습니다. 이 대응은 $\mathbb{Z}_{\ge 0}^{\{1, 2\}}$에서 $\mathbb{Z}_{\ge 0}$으로의 함수가 아니므로 해석이 될 수 없습니다. 해석은 정의역 안에서 닫혀 있어야 합니다.
:::

:::remark[정의역이 공집합이 아닌 까닭]
정의역으로 공집합을 허락하면 두 가지가 어긋납니다. 어휘에 $0$자리 항 기호 $c$가 있으면 $\{\varepsilon\}$에서 $\emptyset$으로의 함수가 없으므로([[number-of-functions|함수의 개수]]의 (1)) $c$를 해석할 수 없습니다. 또 변수 전체의 집합에서 $\emptyset$으로의 함수도 없으므로 변수에 값을 줄 방법이 없고, 다음 항목에서 할당으로 정의하는 만족이 모든 논리식에서 같은 결과를 냅니다. 이 강의는 출처와 같이 공집합을 정의역으로 쓰지 않습니다.
:::

## 확인 질문

:::check[상수 기호 하나의 어휘 $\{f^0_1\}$ 의 구조로 정의역이 $\{1, 2\}$ 인 것은 몇 개인가?]
두 개입니다. (1)에 의해 해석은 $\{(\varepsilon, 1)\}$이거나 $\{(\varepsilon, 2)\}$이고, (2)에 의해 해석이 다르면 다른 구조입니다.
:::

:::check[한 자리 관계 기호 하나의 어휘 $\{R^1_1\}$ 의 구조로 정의역이 $\{1, 2\}$ 인 것은 몇 개인가?]
네 개입니다. $D^{\{1\}} = \{\langle 1 \rangle, \langle 2 \rangle\}$이고 해석은 그 부분집합이므로 $\emptyset$, $\{\langle 1 \rangle\}$, $\{\langle 2 \rangle\}$, $\{\langle 1 \rangle, \langle 2 \rangle\}$입니다.
:::

:::check[$\mathfrak{N}$ 에서 $\langle 2, 1 \rangle \in \dot{<}^{\mathfrak{N}}$ 인가?]
아닙니다. $\langle 2, 1 \rangle = \langle m, n \rangle$이면 [[string-of-symbols|기호열]]의 (2)에 의해 $m = 2$, $n = 1$이고 $2 < 1$이 아니기 때문입니다.
:::
