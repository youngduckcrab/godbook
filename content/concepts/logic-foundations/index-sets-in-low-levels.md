---
title: 정의역에 관한 물음의 산술 위계에서의 자리
title_en: Where Questions about Domains Sit in the Arithmetical Hierarchy
aliases: [전역성과 유한성의 자리, 지표 집합의 자리, index sets in the arithmetical hierarchy, TOT, FIN, totality is Pi^0_2, finiteness is Sigma^0_2]
kind: proposition
field: logic-foundations
msc: ["03D55", "03D25"]
level: undergrad
proof: full
summary: 수 e 가 정하는 1자리 부분함수의 정의역이 공집합이라는 조건은 Π⁰₁, 전체라는 조건은 Π⁰₂, 유한집합이라는 조건은 Σ⁰₂, 무한집합이라는 조건은 Π⁰₂ 이다. 두 수가 같은 부분함수를 정한다는 조건과 정의역의 포함, 같음도 Π⁰₂ 이다. 수의 집합이 유한집합인 것은 정확히 상계가 있을 때라는 사실을 함께 보인다.
requires: [domain-of-a-numbered-partial-function, kleene-normal-form-theorem, kleene-t-predicate, arithmetical-hierarchy, closure-of-the-arithmetical-hierarchy, first-level-of-the-arithmetical-hierarchy, finite-set, subset-of-finite-set, adding-or-removing-an-element, pairing-on-nonnegative-integers, partial-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, mathematical-induction, computably-enumerable-set, decidable-set-and-relation]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.15 뒤의 설명; 3.2절 Non-Computable Functions and Undecidable Problems, 집합 K, Z, TOT, FIN 의 정의"
    checked: original
    note: "출처는 TOT 을 ∀y∃z τ₁(x, y, z) 로, FIN 을 ∃u∀y∀z(u < y → ¬τ₁(x, y, z)) 로 적어 각각 Π⁰₂, Σ⁰₂ 라 한다. (3)과 (4)가 이것이다. (4)의 증명은 같은 식을 쓰고, 유한하다는 것과 상계가 있다는 것이 같다는 것을 (1)로 따로 증명한다. 출처의 Z(값이 모두 0 인 함수의 수 전체)는 (5)의 뒤 문장에서 b 를 상수함수의 표기로 잡은 것이다."
  - ref: open-logic-project-text
    loc: "Totality is Undecidable 절, content/computability/computability-theory/total.tex:12–17; Rice's Theorem 절, content/computability/computability-theory/rice-theorem.tex:111–124"
    checked: original
    note: "(3)의 집합의 정의가 출처의 Tot 이다. 라이스 정리의 따름정리도 이 집합을 결정 불가능한 집합의 예로 든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, $\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이다. $\Sigma^0_n$-집합과 $\Pi^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이고, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이며, 유한집합과 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이고, $1$자리 표기가 아닌 수 $e$에서는 $\operatorname{dmn}(e) = \emptyset$이다.

다음이 성립한다.

1. (유한집합과 상계) $A \subseteq \mathbb{Z}_{\ge 0}$가 유한집합인 것은 정확히 $A$의 모든 원소 $x$에서 $x \le b$인 수 $b$가 있을 때이다. 특히 $\mathbb{Z}_{\ge 0}$은 무한집합이고, 모든 수 $m$에서 $\{x \in \mathbb{Z}_{\ge 0} : x < m\}$은 유한집합이다.
2. (공집합) $\{e : \operatorname{dmn}(e) = \emptyset\}$은 $\Pi^0_1$-집합이고, 여집합은 $\Sigma^0_1$-집합이다.
3. (전체) $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$은 $\Pi^0_2$-집합이고, 여집합은 $\Sigma^0_2$-집합이다.
4. (유한과 무한) $\{e : \operatorname{dmn}(e) \text{는 유한집합이다}\}$는 $\Sigma^0_2$-집합이고, $\{e : \operatorname{dmn}(e) \text{는 무한집합이다}\}$는 $\Pi^0_2$-집합이다.
5. (같은 부분함수) $\{\operatorname{pair}(a, b) : \llbracket a \rrbracket_1 = \llbracket b \rrbracket_1\}$은 $\Pi^0_2$-집합이다. 수 $b$를 고정한 $\{e : \llbracket e \rrbracket_1 = \llbracket b \rrbracket_1\}$도 $\Pi^0_2$-집합이다.
6. (정의역의 비교) $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) \subseteq \operatorname{dmn}(b)\}$와 $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) = \operatorname{dmn}(b)\}$는 $\Pi^0_2$-집합이다.
:::

:::english
Numbers are elements of $\mathbb{Z}_{\ge 0}$; if $e$ is not a $1$-place notation, then $\operatorname{dmn}(e) = \emptyset$.

1. A set $A \subseteq \mathbb{Z}_{\ge 0}$ is finite iff there is a number $b$ with $x \le b$ for all $x \in A$. In particular $\mathbb{Z}_{\ge 0}$ is infinite and $\{x : x < m\}$ is finite for every $m$.
2. $\{e : \operatorname{dmn}(e) = \emptyset\}$ is a $\Pi^0_1$-set and its complement is a $\Sigma^0_1$-set.
3. $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$ is a $\Pi^0_2$-set and its complement is a $\Sigma^0_2$-set.
4. $\{e : \operatorname{dmn}(e) \text{ is finite}\}$ is a $\Sigma^0_2$-set and $\{e : \operatorname{dmn}(e) \text{ is infinite}\}$ is a $\Pi^0_2$-set.
5. $\{\operatorname{pair}(a, b) : \llbracket a \rrbracket_1 = \llbracket b \rrbracket_1\}$ is a $\Pi^0_2$-set, and so is $\{e : \llbracket e \rrbracket_1 = \llbracket b \rrbracket_1\}$ for each fixed $b$.
6. $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) \subseteq \operatorname{dmn}(b)\}$ and $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) = \operatorname{dmn}(b)\}$ are $\Pi^0_2$-sets.
:::

## 직관

$x \in \operatorname{dmn}(e)$라는 조건은 "계산이 끝나는 단계 $s$가 있다"이므로 $\Sigma^0_1$입니다. 정의역 전체에 관한 물음은 이 조건 앞에 말을 더 붙여 얻습니다. "아무 데서도 정의되지 않는다"는 "모든 $x$와 모든 $s$에서 끝나지 않는다"라서 "모든"만 나오고, "모든 데서 정의된다"는 "모든 $x$마다 끝나는 $s$가 있다"라서 "모든" 뒤에 "어떤"이 나옵니다. 유한하다는 것은 언뜻 원소를 세어야 할 것 같지만, 수의 집합에서는 상계가 있다는 말로 바뀝니다. 그러면 "어떤 $b$가 있어, 그 위에서는 아무 데서도 정의되지 않는다"가 됩니다.

여기서 정하는 것은 위쪽 한계입니다. 이보다 아랫단에 들지 않는다는 것은 이 항목이 말하지 않습니다.

## 증명

:::idea
조건을 재귀 관계 앞에 "어떤"과 "모든"을 붙인 꼴로 적고, 산술 위계가 닫혀 있는 연산으로 단을 읽는다. 유한하다는 조건은 (1)로 상계가 있다는 조건으로 바꾼다.
:::

:::hint[(5)를 적는 법]
$\llbracket a \rrbracket_1$과 $\llbracket b \rrbracket_1$이 같다는 것은 그래프가 같다는 것이다. 그래프에 드는 조건은 $\Sigma^0_1$이고, 두 조건이 함께 참이거나 함께 거짓이라는 것은 $\Delta^0_2$이다.
:::

:::proof
[[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", 산술 위계를 "AH"로 줄여 번호를 인용한다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀 관계이므로 재귀 관계이다([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)). 수가 정하는 부분함수의 정의역의 (1)에 의해 $x \in \operatorname{dmn}(e)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이다. 그래서 AH의 (2)(i)에 의해
$$
P = \{\langle e, x \rangle : x \in \operatorname{dmn}(e)\} \in \Sigma^0_1(2)
$$
이고, AH의 (3)에 의해 $P(e, x)$가 아닌 $\langle e, x \rangle$ 전체는 $\Pi^0_1(2)$의 원소이다.

**(1)** $b$가 있다고 하자. $A \subseteq \{0\} \cup \{1, \dots, b\}$이고, 오른쪽은 유한집합과 원소의 개수의 (F2)와 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$는 유한집합이다. 거꾸로 $A$가 원소를 $n$개 가지면 그런 $b$가 있다는 것을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $A = \emptyset$이고 $b = 0$이 조건을 만족한다. $A$가 원소를 $n + 1$개 가지면 $A$는 공집합이 아니므로 $a \in A$를 잡을 수 있고, 원소 하나를 더하거나 빼기의 (b)에 의해 $A - \{a\}$는 원소를 $n$개 갖는다. 귀납 가정의 수를 $b'$이라 하면 $b' + a$가 $A$의 조건을 만족한다. $\mathbb{Z}_{\ge 0}$에서는 $b + 1 \le b$가 아니므로 그런 $b$가 없고, $\{x : x < m\}$에서는 $b = m$이 조건을 만족한다.

**(2)** $\operatorname{dmn}(e) \ne \emptyset$인 것은 정확히 $P(e, x)$인 $x$가 있을 때이므로 CL의 (3)에 의해 $\Sigma^0_1$이고, 여집합은 AH의 (3)이다.

**(3)** $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}$인 것은 정확히 모든 $x$에서 $P(e, x)$일 때이다. $P \in \Sigma^0_1(2)$이므로 정의에 의해 $\Pi^0_2$이고, 여집합은 AH의 (3)이다.

**(4)** (1)에 의해 $\operatorname{dmn}(e)$가 유한집합인 것은 정확히, 어떤 $b$가 있어 모든 $x$에서 "$x \le b$이거나 $P(e, x)$가 아니다"일 때이다. "$x \le b$"는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 재귀 관계이므로 자리를 더한 $\langle e, b, x \rangle$의 관계로 보아 CL의 (1)과 (2)에 의해 $\Pi^0_1(3)$에 들고, "$P(e, x)$가 아니다"도 CL의 (1)에 의해 그렇다. CL의 (4)에 의해 합집합이 $\Pi^0_1(3)$에 들고, CL의 (3)에 의해 "모든 $x$"를 붙인 것은 $\Pi^0_1(2)$에 든다. "어떤 $b$"를 붙이면 정의에 의해 $\Sigma^0_2(1)$이다. 무한집합이라는 것은 유한집합이 아니라는 것이므로 AH의 (3)을 쓴다.

**(5)** $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의되고 그 값이 $y$인 $\langle e, x, y \rangle$ 전체를 $G$라 하자. 클리니 표준형 정리의 (1)에 의해 $G(e, x, y)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$이고 $\mathrm{U}(s) = y$인 $s$가 있을 때이다. $\mathrm{U}$는 클리니의 T 관계의 (1)에 의해 원시 재귀 함수이므로 "$\mathrm{T}_1(e, x, s)$이고 $\mathrm{U}(s) = y$"는 $4$자리 재귀 관계이고(재귀 관계와 결정가능 집합의 (2)와 (3)), $G \in \Sigma^0_1(3)$이다. $\llbracket a \rrbracket_1 = \llbracket b \rrbracket_1$인 것은 정확히 모든 $x$, $y$에서 다음 둘 가운데 하나가 성립할 때이다.
- $G(a, x, y)$이고 $G(b, x, y)$이다.
- $G(a, x, y)$가 아니고 $G(b, x, y)$가 아니다.

앞의 것은 $\Sigma^0_1(4)$에, 뒤의 것은 $\Pi^0_1(4)$에 들고(CL의 (1)과 (4), AH의 (3)), CL의 (2)에 의해 둘 다 $\Pi^0_2(4)$에 든다. CL의 (4)와 (3)에 의해 합집합에 "모든 $y$", "모든 $x$"를 붙인 $\langle a, b \rangle$의 관계는 $\Pi^0_2(2)$에 든다. 이 관계를 $E$라 하면 $\operatorname{pair}(a, b)$ 전체의 집합은 $E(\operatorname{left}(z), \operatorname{right}(z))$인 $z$ 전체이다(0 이상인 정수의 짝짓기의 (2)). $\operatorname{left}$, $\operatorname{right}$는 같은 항목의 (4)와 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이므로 CL의 (1)에 의해 이것은 $\Pi^0_2$-집합이다. $b$를 고정한 것은 $E$의 둘째 자리에 상수함수를 넣은 것이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)) 역시 CL의 (1)이다.

**(6)** $\operatorname{dmn}(a) \subseteq \operatorname{dmn}(b)$인 것은 정확히 모든 $x$에서 "$P(a, x)$가 아니거나 $P(b, x)$이다"일 때이다. 두 조건은 $\Pi^0_1(3)$과 $\Sigma^0_1(3)$에 들므로 CL의 (2)와 (4)에 의해 합집합은 $\Pi^0_2(3)$에 들고, CL의 (3)에 의해 "모든 $x$"를 붙인 것도 $\Pi^0_2(2)$에 든다. 같다는 것은 $a$와 $b$를 바꾼 조건과의 교집합이므로 CL의 (1)과 (4)에 의해 $\Pi^0_2(2)$에 든다. $\operatorname{pair}$로 묶는 것은 (5)와 같다.
:::

## 예시와 반례

:::example[$1$자리 표기가 아닌 수]
$0$은 빈 기호열의 부호이고 $1$자리 표기가 아니므로 $\operatorname{dmn}(0) = \emptyset$입니다. $0$은 (2)와 (4)의 앞 집합에 들고 (3)의 집합에는 들지 않습니다. 또 (5)의 집합에서 $0$은 $1$자리 표기가 아닌 다른 모든 수와 짝을 이룹니다. 모두 어디에서도 정의되지 않는 부분함수를 정하기 때문입니다.
:::

:::example[정의역이 결정가능 집합이다]
$\{e : \operatorname{dmn}(e) \text{는 결정가능 집합이다}\}$는 $\Sigma^0_3$-집합입니다. [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (1)과 (2)에 의해, [[computably-enumerable-set|계산 가능 열거 집합]] $\operatorname{dmn}(e)$가 결정가능 집합인 것은 정확히 그 여집합도 계산 가능 열거 집합일 때이고, 수가 정하는 부분함수의 정의역의 (2)에 의해 이것은 정확히 $\operatorname{dmn}(d)$가 $\operatorname{dmn}(e)$의 여집합인 수 $d$가 있을 때입니다. 여집합이라는 것은 모든 $x$에서 "$P(d, x)$이고 $P(e, x)$가 아니거나, $P(d, x)$가 아니고 $P(e, x)$이다"라는 것이므로 (5)의 증명처럼 $\Pi^0_2(2)$에 들고, "어떤 $d$"를 붙이면 $\Sigma^0_3$입니다.
:::

:::counterexample[상계를 $100$으로 미리 정해 두면]
"$\operatorname{dmn}(e)$의 원소가 모두 $100$ 이하이다"는 "모든 $x$와 $s$에서, $x \le 100$이거나 $\mathrm{T}_1(e, x, s)$가 아니다"이므로 $\Pi^0_1$-집합을 줍니다. 상계를 미리 정해 주면 "어떤 $b$"가 필요 없습니다. 그러나 이 집합은 (4)의 집합보다 작습니다. $\{101\}$은 유한집합이고 계산 가능 열거 집합이므로 어떤 $e$의 $\operatorname{dmn}(e)$이지만, 이 $e$는 빠집니다. $100$을 어떤 수로 바꾸어도 마찬가지입니다.
:::

## 확인 질문

:::check[(5)에서 "모든 $x$에서 $\llbracket a \rrbracket_1(x) = \llbracket b \rrbracket_1(x)$"라고 적지 않은 까닭은 무엇인가?]
$\langle x \rangle$에서 정의되지 않는 쪽이 있으면 이 등식은 뜻이 없습니다. 부분함수가 같다는 것은 정의되는 곳이 같고 거기서 값이 같다는 것이므로, 정의되지 않는 곳까지 말할 수 있는 그래프로 적었습니다. 그래프에서는 $\langle x \rangle$에서 정의되지 않는다는 것이 "모든 $y$에서 $G(a, x, y)$가 아니다"로 나타납니다.
:::

:::check[$\{e : \operatorname{dmn}(e) \text{의 원소는 하나뿐이다}\}$는 어느 단에 드는가?]
"원소가 있다"는 (2)에 의해 $\Sigma^0_1$이고, "원소가 둘 이상은 아니다"는 "모든 $x$, $y$에서, $x = y$이거나 $P(e, x)$가 아니거나 $P(e, y)$가 아니다"이므로 $\Pi^0_1$입니다. 산술 위계가 닫혀 있는 연산의 (2)와 (4)에 의해 두 조건은 모두 $\Delta^0_2$-집합을 주고 교집합도 그렇습니다. (4)의 "유한집합이다"와 달리 "어떤 $b$"로 시작할 필요가 없습니다.
:::
