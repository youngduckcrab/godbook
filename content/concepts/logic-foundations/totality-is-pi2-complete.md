---
title: 전역성은 Π⁰₂-완전이고 유한성은 Σ⁰₂-완전이다
title_en: Totality Is Pi-0-2-Complete and Finiteness Is Sigma-0-2-Complete
aliases: [전역성의 완전성, 유한성의 완전성, TOT is Pi^0_2-complete, FIN is Sigma^0_2-complete, totality is not computably enumerable]
kind: theorem
field: logic-foundations
msc: ["03D55", "03D25", "03D30"]
level: undergrad
proof: full
summary: Π⁰₂-집합 A 마다 원시 재귀 함수 σ 가 있어, x 가 A 의 원소이면 수 σ(x) 가 정하는 부분함수의 정의역은 전체이고 아니면 유한집합이다. 그래서 정의역이 전체인 수의 집합은 Π⁰₂-완전, 정의역이 유한집합인 수의 집합은 Σ⁰₂-완전이다. 두 수가 같은 부분함수를 정하는지의 물음도 Π⁰₂-완전이고, 이 집합들은 자신도 여집합도 계산 가능 열거 집합이 아니다.
requires: [index-sets-in-low-levels, complete-sets-in-the-arithmetical-hierarchy, domain-of-a-numbered-partial-function, arithmetical-hierarchy, decidable-set-and-relation, well-ordering-principle, mathematical-induction, more-many-one-complete-ce-sets, first-level-of-the-arithmetical-hierarchy, closure-of-the-arithmetical-hierarchy, s-m-n-theorem, kleene-normal-form-theorem, pairing-on-nonnegative-integers, many-one-reduction, notation-for-partial-recursive-functions, primitive-recursive-function, basic-primitive-recursive-functions, partial-recursive-function, computably-enumerable-set, finite-set, arithmetical-hierarchy-theorem, many-one-equivalence-and-join]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Theorem 3.11 앞의 설명과 Definition 3.15 뒤의 설명; 3.5.1절 The many-one degrees, Definition 3.5 앞의 설명; 3.5.2절 The Turing degrees, Figure 2 뒤의 설명; 3.2절 Non-Computable Functions and Undecidable Problems, 집합 Z, TOT, FIN 의 정의와 Proposition 3.1"
    checked: original
    note: "출처는 증명 없이 'INF is Σ⁰₂-complete, and TOT is Π⁰₂-complete' 라고 적는다. INF 의 뜻은 따로 적지 않는다. 출처의 FIN 은 정의역이 유한집합인 수 전체이고(3.2절), 같은 3.6.1절이 FIN 을 Σ⁰₂ 로 정의된다고 한다. 이 항목이 (3)에서 Σ⁰₂-완전이라고 보이는 것은 정의역이 유한집합인 쪽이고, 무한집합인 쪽은 Π⁰₂-완전이며 Σ⁰₂-집합이 아니다. 3.5.1절은 K 가 TOT 으로 다대일 환원되고 거꾸로는 되지 않는다고 말하고, 3.5.2절은 TOT 과 FIN 의 튜링 차수가 0″ 으로 같다고 적는다. (4)의 (i)의 집합은 3.2절의 Z(모든 n 에서 값이 0 인 함수의 수 전체)이고, 출처는 그곳에서 Z 의 특성함수가 계산 가능하지 않다고 적는다(Proposition 3.1)."
  - ref: open-logic-project-text
    loc: "Totality is Undecidable 절, content/computability/computability-theory/total.tex:19–58"
    checked: original
    note: "출처는 s-m-n 정리로 K 를 Tot 으로 환원해 Tot 이 계산 가능하지 않다는 것을 보이고(19–52행), 여담에서 Tot 이 계산 가능 열거 집합도 아니며 산술 위계의 더 위에 있다고 증명 없이 말한다(54–58행). (6)이 그 여담의 내용을 담는다. (1)은 K 대신 아무 Π⁰₂-집합이나 환원하도록 부분함수를 바꾼 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, $\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이며, $1$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다. $\Sigma^0_n$-집합과 $\Pi^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이고, $\Sigma^0_n$-완전과 $\Pi^0_n$-완전은 [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 것이다. $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이며, $\operatorname{Const}^1_0$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 유한집합과 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이다.

다음이 성립한다.

1. (전체이거나 유한집합이거나) $A$가 $\Pi^0_2$-집합이면 $1$자리 원시 재귀 함수 $\sigma$가 있어, 모든 수 $x$에서 $\sigma(x)$는 $1$자리 표기이고 다음이 성립한다.
   - $x \in A$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이다.
   - $x \notin A$이면 $\operatorname{dmn}(\sigma(x)) = \{u \in \mathbb{Z}_{\ge 0} : u < y_0\}$인 수 $y_0$이 있다. 이것은 유한집합이다.
2. (전역성) $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$은 $\Pi^0_2$-완전이고, 여집합은 $\Sigma^0_2$-완전이다.
3. (유한성) $\{e : \operatorname{dmn}(e) \text{는 유한집합이다}\}$는 $\Sigma^0_2$-완전이고, $\{e : \operatorname{dmn}(e) \text{는 무한집합이다}\}$는 $\Pi^0_2$-완전이다.
4. (같은 부분함수, 같은 정의역) 다음 세 집합은 $\Pi^0_2$-완전이다.
   - (i) $\{e : \llbracket e \rrbracket_1 = \operatorname{Const}^1_0\}$
   - (ii) $\{\operatorname{pair}(a, b) : \llbracket a \rrbracket_1 = \llbracket b \rrbracket_1\}$
   - (iii) $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) = \operatorname{dmn}(b)\}$
5. (공집합) $\{e : \operatorname{dmn}(e) = \emptyset\}$은 $\Pi^0_1$-완전이고, 여집합은 $\Sigma^0_1$-완전이다.
6. (계산 가능 열거 집합이 아니다) (2), (3), (4)의 집합은 어느 것도 계산 가능 열거 집합이 아니고, 그 여집합도 계산 가능 열거 집합이 아니다. 이 가운데 $\Pi^0_2$-완전인 것은 $\Sigma^0_2$-집합이 아니고, $\Sigma^0_2$-완전인 것은 $\Pi^0_2$-집합이 아니다.
:::

:::english
1. If $A$ is a $\Pi^0_2$-set, there is a $1$-place primitive recursive function $\sigma$ whose values are $1$-place notations such that $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$ for $x \in A$, and for $x \notin A$ there is a number $y_0$ with $\operatorname{dmn}(\sigma(x)) = \{u : u < y_0\}$, which is a finite set.
2. $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$ is $\Pi^0_2$-complete and its complement is $\Sigma^0_2$-complete.
3. $\{e : \operatorname{dmn}(e) \text{ is finite}\}$ is $\Sigma^0_2$-complete and $\{e : \operatorname{dmn}(e) \text{ is infinite}\}$ is $\Pi^0_2$-complete.
4. The sets $\{e : \llbracket e \rrbracket_1 = \operatorname{Const}^1_0\}$, $\{\operatorname{pair}(a, b) : \llbracket a \rrbracket_1 = \llbracket b \rrbracket_1\}$ and $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) = \operatorname{dmn}(b)\}$ are $\Pi^0_2$-complete.
5. $\{e : \operatorname{dmn}(e) = \emptyset\}$ is $\Pi^0_1$-complete and its complement is $\Sigma^0_1$-complete.
6. None of the sets in (2), (3), (4) is computably enumerable, and neither are their complements. The $\Pi^0_2$-complete ones are not $\Sigma^0_2$-sets and the $\Sigma^0_2$-complete ones are not $\Pi^0_2$-sets.
:::

## 직관

$A$가 $\Pi^0_2$-집합이면 $x \in A$는 "모든 $y$마다 $R(x, y, z)$인 $z$가 있다"입니다. $y = 0, 1, 2, \dots$를 차례로 시험해 본다고 합시다. $y$번째 시험은 $R(x, y, z)$인 $z$를 찾으면 통과입니다. 입력 $u$를 받으면 $0$번부터 $u$번까지의 시험을 모두 통과할 때까지 찾는 계산을 생각합니다. $x \in A$이면 어떤 $u$에서도 언젠가 끝납니다. $x \notin A$이면 통과하지 못하는 시험이 있고, 그 가운데 가장 작은 번호를 $y_0$이라 하면 $u \ge y_0$인 입력에서는 끝나지 않습니다. 그래서 정의역이 전체이거나 $y_0$보다 작은 수뿐이거나 둘 가운데 하나가 됩니다.

$y$번째 시험의 결과를 입력 $y$에만 적어 두면 이렇게 되지 않습니다. 시험 하나에만 떨어졌다면 정의역은 전체에서 수 하나가 빠진 무한집합입니다. 전역성에는 그것으로 충분하지만 유한성에는 모자랍니다. 앞의 시험을 모두 다시 요구하는 것이 두 물음을 한 함수로 처리하는 요령입니다.

## 증명

:::idea
"$0$번부터 $u$번까지의 시험을 모두 통과한다"를 수 하나 $w$로 증인을 묶어 적으면, 정의역을 고르게 옮기는 명제로 $\sigma$를 얻는다. 나머지는 같은 $\sigma$를 두 집합에 쓰고, 값을 $0$으로 바꾼 부분함수로 (4)를 얻는 것이다.
:::

:::hint[(1)에서 $R$의 자리에 넣을 관계]
$S(x, u, w)$를 "$y \le u$인 모든 $y$마다 $R(x, y, z)$인 $z \le w$가 있다"로 둔다.
:::

:::proof
수가 정하는 부분함수의 정의역을 "DM", [[index-sets-in-low-levels|정의역에 관한 물음의 산술 위계에서의 자리]]를 "IX", 산술 위계의 단마다 있는 완전 집합을 "CS"로 줄여 번호를 인용한다.

**(1)** [[arithmetical-hierarchy|산술 위계]]의 (2)(ii)에 의해 $3$자리 재귀 관계 $R$이 있어, 모든 $x$에서 $x \in A$인 것은 정확히 모든 $y$마다 $R(x, y, z)$인 $z$가 있을 때이다.

*첫째, 관계를 정한다.* 수 $x$, $u$, $w$에서 $S(x, u, w)$를 "$y \le u$인 모든 $y$마다 $R(x, y, z)$인 $z \le w$가 있다"로 둔다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (6)을 $z$에 대해 한 번, $y$에 대해 한 번 쓰고 (3)으로 인자의 순서를 맞추면 $S$는 $3$자리 재귀 관계이다.

*둘째, $\sigma$를 얻는다.* DM의 (4)를 $m = 1$과 $S$에 쓰면 $1$자리 원시 재귀 함수 $\sigma$가 있어, 모든 $x$에서 $\sigma(x)$는 $1$자리 표기이고 $\operatorname{dmn}(\sigma(x)) = \{u : \exists w\, S(x, u, w)\}$이다.

*셋째, 증인을 하나로 묶을 수 있다.* 모든 $x$, $u$에서 다음이 성립한다. 이것을 (가)라 하자.
$$
\begin{gathered}
u \in \operatorname{dmn}(\sigma(x)) \text{인 것은 정확히} \\
y \le u \text{인 모든 } y \text{마다} \\
R(x, y, z) \text{인 } z \text{가 있을 때이다.}
\end{gathered}
$$
$S(x, u, w)$인 $w$가 있으면 오른쪽이 성립한다. 거꾸로 오른쪽이 성립하면 $S(x, u, w)$인 $w$가 있다는 것을 $u$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $u = 0$이면 $R(x, 0, z)$인 $z$를 $w$로 둔다. $u + 1$에서 오른쪽이 성립하면 $u$에서도 성립하므로 귀납 가정에 의해 $S(x, u, w')$인 $w'$이 있고, $R(x, u + 1, z')$인 $z'$이 있다. $w = w' + z'$으로 두면 $w' \le w$이고 $z' \le w$이므로 $S(x, u + 1, w)$이다.

*넷째, $x \in A$인 경우.* 모든 $y$마다 $R(x, y, z)$인 $z$가 있으므로 (가)의 오른쪽이 모든 $u$에서 성립하고 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이다.

*다섯째, $x \notin A$인 경우.* $R(x, y, z)$인 $z$가 없는 수 $y$가 있다. [[well-ordering-principle|정렬 원리]]에 의해 그런 $y$ 가운데 가장 작은 것을 $y_0$이라 하자. $u < y_0$이면 $y \le u$인 모든 $y$가 $y < y_0$이므로 $R(x, y, z)$인 $z$가 있고, (가)에 의해 $u \in \operatorname{dmn}(\sigma(x))$이다. $u \ge y_0$이면 $y = y_0$에서 (가)의 오른쪽이 성립하지 않으므로 $u \notin \operatorname{dmn}(\sigma(x))$이다. 따라서 $\operatorname{dmn}(\sigma(x)) = \{u : u < y_0\}$이고, IX의 (1)에 의해 유한집합이다. $y_0 = 0$이면 $\emptyset$이다.

**(2), (3)** IX의 (3)에 의해 (2)의 앞 집합은 $\Pi^0_2$-집합이고, IX의 (4)에 의해 정의역이 무한집합인 $e$ 전체도 $\Pi^0_2$-집합이다. $A$가 $\Pi^0_2$-집합이라 하고 (1)의 $\sigma$를 잡자. IX의 (1)에 의해 $\mathbb{Z}_{\ge 0}$은 무한집합이므로 유한집합 $\{u : u < y_0\}$과 다르다. 그래서 다음 세 조건은 서로 동치이다.
- $x \in A$이다.
- $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이다.
- $\operatorname{dmn}(\sigma(x))$는 무한집합이다.

$\sigma$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이므로 $A$를 두 집합 각각으로 환원한다([[many-one-reduction|다대일 환원]]). $A$는 임의의 $\Pi^0_2$-집합이었으므로 두 집합은 $\Pi^0_2$-완전이다. 여집합에 관한 것은 CS의 (2)이다.

**(4)** $\operatorname{Const}^1_0$은 재귀 함수이므로 클리니 표준형 정리의 (3)에 의해 $\llbracket b_0 \rrbracket_1 = \operatorname{Const}^1_0$인 $1$자리 표기 $b_0$이 있고, $\operatorname{dmn}(b_0) = \mathbb{Z}_{\ge 0}$이다. IX의 (5)와 (6)에 의해 세 집합은 모두 $\Pi^0_2$-집합이다. (i)은 IX의 (5)에서 $b = b_0$으로 둔 것이다.

$A$가 $\Pi^0_2$-집합이라 하고 (1)의 $\sigma$를 잡자. $u \in \operatorname{dmn}(\sigma(x))$일 때 $\langle x, u \rangle$에서 정의되고 값이 $0$인 $2$자리 부분함수를 $h$라 하자. $h$의 그래프는 "$u \in \operatorname{dmn}(\sigma(x))$이고 $v = 0$"인 $\langle x, u, v \rangle$ 전체이다. 앞의 조건은 $\exists w\, S(x, u, w)$이므로 $\Sigma^0_1(2)$에 들고 뒤의 조건은 재귀 관계이므로, [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1), (2), (4)에 의해 그래프는 $\Sigma^0_1(3)$에 든다. [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (5)에 의해 $h$는 부분 재귀 함수이다. [[s-m-n-theorem|s-m-n 정리]]의 (5)를 $m = n = 1$로 쓰면 $1$자리 원시 재귀 함수 $\sigma'$이 있어, 모든 $x$에서 $\llbracket \sigma'(x) \rrbracket_1$은 정확히 $u \in \operatorname{dmn}(\sigma(x))$인 $\langle u \rangle$에서 정의되고 값은 $0$이다. 그래서 $\llbracket \sigma'(x) \rrbracket_1 = \operatorname{Const}^1_0$인 것은 정확히 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$일 때, 곧 정확히 $x \in A$일 때이다. $\sigma'$은 $A$를 (i)의 집합으로 환원하고, $x$에서 값이 $\operatorname{pair}(\sigma'(x), b_0)$인 함수는 $A$를 (ii)의 집합으로 환원한다. $\operatorname{dmn}(\sigma(x)) = \operatorname{dmn}(b_0)$인 것은 정확히 $x \in A$일 때이므로, 값이 $\operatorname{pair}(\sigma(x), b_0)$인 함수는 $A$를 (iii)의 집합으로 환원한다. 두 함수는 0 이상인 정수의 짝짓기의 (4)에 의해 재귀 함수의 합성이고, $\operatorname{pair}(a, b)$가 (ii)나 (iii)의 집합에 드는 것이 $a$, $b$의 조건으로 정해지는 것은 같은 항목의 (2)이다.

**(5)** [[more-many-one-complete-ce-sets|다대일로 완전한 계산 가능 열거 집합의 예]]의 (3)에 의해 $\{e : \operatorname{dmn}(e) \ne \emptyset\}$은 다대일로 완전하므로 CS의 (5)에 의해 $\Sigma^0_1$-완전이고, CS의 (2)에 의해 여집합은 $\Pi^0_1$-완전이다.

**(6)** 이 집합들은 $\Sigma^0_2$-완전이거나 $\Pi^0_2$-완전이므로 CS의 (3)에 의해 $\Sigma^0_1$-집합도 $\Pi^0_1$-집합도 아니다. 산술 위계의 첫째 단의 (1)에 의해 이것은 자신도 여집합도 계산 가능 열거 집합이 아니라는 것이다. 뒤 문장도 CS의 (3)이다.
:::

## 예시와 반례

:::example[시험이 처음부터 떨어지는 경우]
$R(x, y, z)$를 "$z \cdot z = x + y$"라 합시다. $x \in A$라는 것은 모든 $y$에서 $x + y$가 제곱수라는 것이므로 $A = \emptyset$입니다. $x = 0$이면 $y = 0$과 $y = 1$은 통과하고($z = 0$, $z = 1$) $y = 2$에서 처음 떨어지므로 $y_0 = 2$이고 $\operatorname{dmn}(\sigma(0)) = \{0, 1\}$입니다. $x = 2$이면 $y = 0$에서 떨어지므로 $y_0 = 0$이고 $\operatorname{dmn}(\sigma(2)) = \emptyset$입니다. $x = 3$이면 $y = 0$에서 떨어져 역시 공집합입니다. $y = 1$에서는 $z = 2$로 통과하지만, 앞의 시험에 떨어졌으므로 $1$은 정의역에 들지 않습니다.
:::

:::example[전역성에 관한 물음은 계산 가능 열거 집합의 표로 적히지 않는다]
(6)에 의해 $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\} = \{x : \exists y\, Q(x, y)\}$인 $2$자리 재귀 관계 $Q$는 없습니다. 정지 집합은 여집합만 이렇게 적을 수 없었는데, 전역인 $\llbracket e \rrbracket_1$의 수 전체는 자신도 여집합도 이렇게 적을 수 없습니다.
:::

:::counterexample[시험을 따로따로 적으면]
$S(x, u, w)$ 대신 "$R(x, u, w)$"를 써서 $\tau(x)$를 얻으면 $\operatorname{dmn}(\tau(x))$는 $R(x, u, w)$인 $w$가 있는 $u$ 전체입니다. 이 $\tau$도 $A$를 전역성으로 환원합니다. 그러나 유한성에는 쓸 수 없습니다. $R(x, y, z)$를 "$y \ne x$"라 하면 $y = x$에서 늘 떨어지므로 $A = \emptyset$인데, $\operatorname{dmn}(\tau(x)) = \mathbb{Z}_{\ge 0} - \{x\}$는 [[index-sets-in-low-levels|정의역에 관한 물음의 산술 위계에서의 자리]]의 (1)에 의해 무한집합입니다. 상계 $b$가 있다면 $b + 1$과 $b + 2$ 가운데 $x$가 아닌 것이 원소여서 $b$ 이하라는 것과 어긋나기 때문입니다.
:::

## 확인 질문

:::check[$\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$과 $\{e : \operatorname{dmn}(e) \text{는 무한집합이다}\}$는 다대일 동치인가?]
그렇습니다. 다대일 동치는 서로에게 환원된다는 것입니다([[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]). 둘 다 $\Pi^0_2$-완전이므로 서로에게 환원됩니다. 두 집합이 같다는 뜻은 아닙니다. 정의역이 짝수 전체인 $e$는 뒤의 집합에만 듭니다.
:::

:::check[정의역이 유한집합이 아니라는 것을 확인하는 방법으로 "원소를 하나씩 계속 찾아낸다"를 쓰면 왜 모자란가?]
어느 때까지 찾아낸 원소는 늘 유한 개이고, 그때까지의 결과는 유한집합인 정의역에서도 똑같이 나올 수 있습니다. (6)은 이것이 방법의 탓이 아니라고 말합니다. 정의역이 무한집합인 수 전체는 계산 가능 열거 집합이 아니므로, 증인 하나를 찾아 확인하는 방법은 어떻게 고쳐도 없습니다.
:::

:::check[(1)에서 $\Pi^0_2$-집합을 $\Sigma^0_2$-집합으로 바꾸어도 되는가?]
안 됩니다. 그러면 모든 $\Sigma^0_2$-집합이 $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$으로 환원되고, 이 집합이 $\Pi^0_2$-집합이므로 모든 $\Sigma^0_2$-집합이 $\Pi^0_2$-집합이 됩니다. [[arithmetical-hierarchy-theorem|산술 위계 정리]]의 (2)와 어긋납니다.
:::
