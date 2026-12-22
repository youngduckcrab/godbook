---
title: 다대일 동치와 두 집합의 결합
title_en: Many-One Equivalence and the Join of Two Sets
aliases: [다대일 동치, 두 집합의 결합, m-동치, many-one equivalence, m-degree, join of two sets, disjoint union of sets]
kind: proposition
field: logic-foundations
msc: ["03D30"]
level: undergrad
proof: full
summary: 서로 다대일 환원되는 두 집합을 다대일 동치라 한다. 다대일 동치는 동치관계이고, 다대일로 완전한 집합은 정확히 정지 집합과 다대일 동치인 집합이다. A 를 짝수에, B 를 홀수에 옮겨 적은 집합 join(A, B) 는 A 와 B 가 함께 환원되는 집합 가운데 가장 쉬운 것이다. 정지 집합과 그 여집합을 결합한 집합은 자신도 여집합도 계산 가능 열거 집합이 아니다.
requires: [many-one-reduction, many-one-complete-ce-set, halting-problem, decidable-set-and-relation, computably-enumerable-set, equivalence-relation, basic-primitive-recursive-functions, primitive-recursive-function, division-and-primes-are-primitive-recursive, partial-recursive-function, complement-of-halting-set-not-ce]
sources:
  - ref: open-logic-project-text
    loc: "Reducibility 절, content/computability/computability-theory/reducibility.tex:50–61"
    checked: original
    note: "출처는 다대일 환원의 정의에 이어, A 와 B 가 서로 환원될 때 다대일 동치라 하고 A ≡_m B 로 쓴다."
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Definition 3.5–3.7, Proposition 3.6; 3.5.2절 The Turing degrees, A ⊕ B 를 정의하는 곳"
    checked: original
    note: "출처는 다대일 동치류를 다대일 차수라 부르고, 두 차수에 최소상계가 있다고 증명 없이 적는다(Proposition 3.6 의 vi). (3)은 그 최소상계가 되는 집합을 준다. 계산 가능 열거 집합의 차수 가운데 K 의 차수가 가장 크다는 v 가 (2)에, 결정가능 집합의 차수에 대한 ii, iii 이 예시 '결정가능 집합의 다대일 동치'에 해당한다. 3.5.2절은 A ⊕ B = {2n : n ∈ A} ∪ {2n + 1 : n ∈ B} 를 effective join 이라 부르는데, 이 항목의 join(A, B) 와 같은 집합이다. 출처는 A 와 B 가 계산 가능 열거 집합이면 A ⊕ B 도 그렇다고 적고((4)의 한 방향), 이것을 튜링 차수의 최소상계를 주는 데 쓴다. 이 항목은 차수를 정의하지 않는다."
  - ref: mathlib4-reducibility
    loc: "Reduce.lean:130–152, 249–269"
    checked: original
    note: "ManyOneEquiv 가 동치관계라는 것과, 두 술어의 서로소 합에 대해 disjoin_left, disjoin_right, disjoin_le 가 있다. 뒤의 셋이 (3)에 해당한다. 출처의 서로소 합은 합의 형 위의 술어이고, 이 항목은 짝수와 홀수로 수의 집합을 만든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이고, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 동치관계는 [[equivalence-relation|동치관계]]의 것이다. $A, B, C \subseteq \mathbb{Z}_{\ge 0}$이다.

**다대일 동치.** $A \le_{\mathrm{m}} B$이고 $B \le_{\mathrm{m}} A$일 때 $A$와 $B$가 **다대일 동치**(many-one equivalent)라 하고 $A \equiv_{\mathrm{m}} B$로 쓴다.

**결합.**
$$
\begin{aligned}
\operatorname{join}(A, B) = {}&\{2a : a \in A\} \\
&\cup \{2b + 1 : b \in B\}
\end{aligned}
$$
를 $A$와 $B$의 **결합**(join)이라 한다. 그래서 모든 수 $x$에서 $2x \in \operatorname{join}(A, B)$인 것은 정확히 $x \in A$일 때이고, $2x + 1 \in \operatorname{join}(A, B)$인 것은 정확히 $x \in B$일 때이다.

다음이 성립한다.

1. (동치관계) $\equiv_{\mathrm{m}}$은 $\mathbb{Z}_{\ge 0}$의 부분집합 전체 위의 동치관계이다. $A \equiv_{\mathrm{m}} B$이면 $\mathbb{Z}_{\ge 0} - A \equiv_{\mathrm{m}} \mathbb{Z}_{\ge 0} - B$이고, $A$가 결정가능 집합인 것은 정확히 $B$가 결정가능 집합일 때이며, $A$가 계산 가능 열거 집합인 것은 정확히 $B$가 계산 가능 열거 집합일 때이다.
2. (완전한 집합) $A$가 다대일로 완전한 것은 정확히 $A \equiv_{\mathrm{m}} \mathrm{K}$일 때이다. 따라서 다대일로 완전한 집합은 모두 서로 다대일 동치이다.
3. (둘이 함께 환원되는 가장 쉬운 집합) $A \le_{\mathrm{m}} \operatorname{join}(A, B)$이고 $B \le_{\mathrm{m}} \operatorname{join}(A, B)$이다. $A \le_{\mathrm{m}} C$이고 $B \le_{\mathrm{m}} C$이면 $\operatorname{join}(A, B) \le_{\mathrm{m}} C$이다.
4. (결합의 성질) $\operatorname{join}(A, B)$가 결정가능 집합인 것은 정확히 $A$, $B$가 둘 다 결정가능 집합일 때이고, 계산 가능 열거 집합인 것은 정확히 $A$, $B$가 둘 다 계산 가능 열거 집합일 때이다. 또
   $$
   \begin{aligned}
   &\mathbb{Z}_{\ge 0} - \operatorname{join}(A, B) \\
   &= \operatorname{join}(\mathbb{Z}_{\ge 0} - A, \mathbb{Z}_{\ge 0} - B)
   \end{aligned}
   $$
   이다.
5. (정지 집합과 여집합의 결합) $J = \operatorname{join}(\mathrm{K}, \mathbb{Z}_{\ge 0} - \mathrm{K})$로 두면 $J$도 $\mathbb{Z}_{\ge 0} - J$도 계산 가능 열거 집합이 아니고, $J \equiv_{\mathrm{m}} \mathbb{Z}_{\ge 0} - J$이다.
:::

:::english
$\le_{\mathrm{m}}$ is as in "many-one reduction", many-one completeness is as in "many-one complete computably enumerable set", and the halting set $\mathrm{K}$ is as in "the halting problem". Decidable sets are as in "recursive relations and decidable sets", computably enumerable sets as in "computably enumerable set", and equivalence relations as in "equivalence relation". Let $A, B, C \subseteq \mathbb{Z}_{\ge 0}$.

**Many-one equivalence.** When $A \le_{\mathrm{m}} B$ and $B \le_{\mathrm{m}} A$, we say that $A$ and $B$ are **many-one equivalent** and write $A \equiv_{\mathrm{m}} B$.

**Join.** The set $\operatorname{join}(A, B) = \{2a : a \in A\} \cup \{2b + 1 : b \in B\}$ is called the **join** of $A$ and $B$. Thus for all numbers $x$, $2x \in \operatorname{join}(A, B)$ exactly when $x \in A$, and $2x + 1 \in \operatorname{join}(A, B)$ exactly when $x \in B$.

The following hold.

1. (Equivalence relation) $\equiv_{\mathrm{m}}$ is an equivalence relation on the set of all subsets of $\mathbb{Z}_{\ge 0}$. If $A \equiv_{\mathrm{m}} B$, then $\mathbb{Z}_{\ge 0} - A \equiv_{\mathrm{m}} \mathbb{Z}_{\ge 0} - B$, $A$ is decidable exactly when $B$ is decidable, and $A$ is computably enumerable exactly when $B$ is computably enumerable.
2. (Complete sets) $A$ is many-one complete exactly when $A \equiv_{\mathrm{m}} \mathrm{K}$. Hence all many-one complete sets are many-one equivalent to one another.
3. (The easiest set to which both reduce) $A \le_{\mathrm{m}} \operatorname{join}(A, B)$ and $B \le_{\mathrm{m}} \operatorname{join}(A, B)$. If $A \le_{\mathrm{m}} C$ and $B \le_{\mathrm{m}} C$, then $\operatorname{join}(A, B) \le_{\mathrm{m}} C$.
4. (Properties of the join) $\operatorname{join}(A, B)$ is decidable exactly when $A$ and $B$ are both decidable, and computably enumerable exactly when $A$ and $B$ are both computably enumerable. Moreover, $\mathbb{Z}_{\ge 0} - \operatorname{join}(A, B) = \operatorname{join}(\mathbb{Z}_{\ge 0} - A, \mathbb{Z}_{\ge 0} - B)$.
5. (The join of the halting set and its complement) Let $J = \operatorname{join}(\mathrm{K}, \mathbb{Z}_{\ge 0} - \mathrm{K})$. Then neither $J$ nor $\mathbb{Z}_{\ge 0} - J$ is computably enumerable, and $J \equiv_{\mathrm{m}} \mathbb{Z}_{\ge 0} - J$.
:::

## 직관

$A \le_{\mathrm{m}} B$를 "$A$는 $B$보다 어렵지 않다"로 읽으면, $A \equiv_{\mathrm{m}} B$는 "둘은 똑같이 어렵다"입니다. (2)는 다대일로 완전한 집합이 모두 정지 집합과 똑같이 어렵다고 말합니다. 그래서 완전한 집합의 예를 여럿 찾아도 어려운 정도로는 새로운 것이 나오지 않습니다.

두 책의 내용을 한 권에 담는 방법으로, 왼쪽 면에는 첫째 책을, 오른쪽 면에는 둘째 책을 베껴 쓰는 것이 있습니다. $\operatorname{join}(A, B)$가 그렇게 만든 집합입니다. 짝수 자리에 $A$가, 홀수 자리에 $B$가 적혀 있습니다. 어느 쪽 책에 대한 물음이든 이 한 권에 물을 수 있고((3)의 앞), 한 권에 대한 물음은 면을 보고 두 책 가운데 하나에 대한 물음으로 바꿀 수 있습니다((3)의 뒤).

(5)는 이 구성으로 만든 낯선 집합입니다. 왼쪽에 $\mathrm{K}$를, 오른쪽에 그 여집합을 적으면, 책 전체는 원소를 하나씩 찾아 적을 수도 없고 원소가 아닌 것을 하나씩 찾아 적을 수도 없습니다. $\mathrm{K}$는 적어도 앞의 일은 할 수 있었습니다.

## 증명

:::idea
모두 다대일 환원의 번호 붙은 사실을 모은 것이고, 새로 만드는 함수는 짝수와 홀수에서 다르게 정한 함수와 $2x$, $2x + 1$뿐이다.
:::

:::hint
(3)의 뒷부분에서는 $x$가 짝수인지에 따라 $x$의 절반에 두 환원 가운데 하나를 쓴다.
:::

:::proof
[[many-one-reduction|다대일 환원]]을 "MR"로 줄여 번호를 인용한다.

**(1)** 반사와 추이는 MR의 (1)이고, 대칭은 정의가 $A$와 $B$에 대해 대칭이라는 것이다. 나머지는 차례로 MR의 (2), (3), (4)를 두 방향으로 쓴 것이다.

**(2)** $A$가 다대일로 완전하면 다대일로 완전한 계산 가능 열거 집합의 (4)에 의해 $\mathrm{K} \le_{\mathrm{m}} A$이고, 같은 항목의 (1)에 의해 $\mathrm{K}$가 다대일로 완전하므로 $A \le_{\mathrm{m}} \mathrm{K}$이다. 거꾸로 $A \equiv_{\mathrm{m}} \mathrm{K}$이면 $\mathrm{K}$가 계산 가능 열거 집합이므로(정지 문제의 (1)) MR의 (4)에 의해 $A$도 계산 가능 열거 집합이고, $\mathrm{K} \le_{\mathrm{m}} A$이므로 같은 항목의 (4)에 의해 $A$는 다대일로 완전하다. 마지막 문장은 (1)의 추이와 대칭이다.

**(3)** $x$를 $2x$로, $x$를 $2x + 1$로 보내는 함수는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)와 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이고, 정의에서 본 대로 $A$와 $B$를 결합으로 환원한다. $f$가 $A$를 $C$로, $g$가 $B$를 $C$로 환원한다고 하자. $\operatorname{quo}(2, x)$와 $\operatorname{rem}(2, x)$는 $x$를 $2$로 나눈 몫과 나머지이고 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)에 의해 원시 재귀 함수이다.
$$
\begin{aligned}
&h(x) = \\
&\begin{cases}
f(\operatorname{quo}(2, x)) & (\operatorname{rem}(2, x) = 0) \\
g(\operatorname{quo}(2, x)) & (\operatorname{rem}(2, x) \ne 0)
\end{cases}
\end{aligned}
$$
인 $h$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)와 재귀 관계와 결정가능 집합의 (3), (4)에 의해 재귀 함수이다. $x = 2u$이면 $h(x) = f(u)$이므로 $h(x) \in C$인 것은 정확히 $u \in A$, 곧 $x \in \operatorname{join}(A, B)$일 때이다. $x = 2u + 1$이면 $h(x) = g(u)$이므로 같은 까닭으로 $h(x) \in C$인 것은 정확히 $u \in B$, 곧 $x \in \operatorname{join}(A, B)$일 때이다.

**(4)** 결합이 결정가능 집합이거나 계산 가능 열거 집합이면 (3)의 앞부분과 MR의 (3), (4)에 의해 $A$, $B$도 그렇다. 거꾸로를 보인다. $A$, $B$가 결정가능 집합이면 $\{1\}$로 환원하는 함수로 $\chi_A$, $\chi_B$를 쓸 수 있으므로(재귀 관계와 결정가능 집합) (3)의 뒷부분에 의해 $\operatorname{join}(A, B) \le_{\mathrm{m}} \{1\}$이고, MR의 (5), (3)에 의해 결합은 결정가능 집합이다. $A$, $B$가 계산 가능 열거 집합이면 $A \le_{\mathrm{m}} \mathrm{K}$, $B \le_{\mathrm{m}} \mathrm{K}$이므로(다대일로 완전한 계산 가능 열거 집합의 (1)) (3)의 뒷부분과 MR의 (4)에 의해 결합은 계산 가능 열거 집합이다.

수 $2u$가 결합에 들지 않는 것은 정확히 $u \in \mathbb{Z}_{\ge 0} - A$일 때이고, $2u + 1$이 결합에 들지 않는 것은 정확히 $u \in \mathbb{Z}_{\ge 0} - B$일 때이다. 수는 모두 이 두 꼴 가운데 하나이므로 마지막 등식이 성립한다.

**(5)** [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 (4)에 의해 $J$는 계산 가능 열거 집합이 아니다. (4)의 등식에 의해 $\mathbb{Z}_{\ge 0} - J = \operatorname{join}(\mathbb{Z}_{\ge 0} - \mathrm{K}, \mathrm{K})$이고 같은 까닭으로 이것도 계산 가능 열거 집합이 아니다. (3)의 앞부분을 $\mathbb{Z}_{\ge 0} - J$에 쓰면 $\mathbb{Z}_{\ge 0} - \mathrm{K}$와 $\mathrm{K}$가 둘 다 $\mathbb{Z}_{\ge 0} - J$로 환원되므로, (3)의 뒷부분에 의해 $J \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - J$이다. MR의 (2)에 의해 $\mathbb{Z}_{\ge 0} - J \le_{\mathrm{m}} J$이기도 하다.
:::

## 예시와 반례

:::example[작은 집합의 결합]
$A = \{0, 3\}$, $B = \{1, 2\}$이면
$$
\begin{aligned}
\operatorname{join}(A, B) &= \{0, 6\} \cup \{3, 5\} \\
&= \{0, 3, 5, 6\}
\end{aligned}
$$
입니다. $\operatorname{join}(B, A) = \{2, 4\} \cup \{1, 7\} = \{1, 2, 4, 7\}$이므로 두 결합은 다른 집합입니다. 그래도 (3)을 두 번 쓰면 $\operatorname{join}(A, B) \equiv_{\mathrm{m}} \operatorname{join}(B, A)$입니다.
:::

:::example[결정가능 집합의 다대일 동치]
[[many-one-reduction|다대일 환원]]의 (5)에 의해 $\emptyset$과 다대일 동치인 집합은 $\emptyset$뿐이고, $\mathbb{Z}_{\ge 0}$과 다대일 동치인 집합은 $\mathbb{Z}_{\ge 0}$뿐입니다. 나머지 결정가능 집합은 모두 서로 다대일 동치입니다. $\{0\}$, 짝수인 수 전체, 소수 전체가 다대일 환원으로는 구별되지 않습니다.
:::

:::counterexample[합집합은 결합을 대신하지 못한다]
(3)에서 $\operatorname{join}(A, B)$를 $A \cup B$로 바꾸면 거짓이 됩니다. $A = \mathrm{K}$, $B = \mathbb{Z}_{\ge 0} - \mathrm{K}$이면 $A \cup B = \mathbb{Z}_{\ge 0}$이고, 다대일 환원의 (5)에 의해 $\mathbb{Z}_{\ge 0}$으로 환원되는 집합은 $\mathbb{Z}_{\ge 0}$뿐이므로 $\mathrm{K}$는 $A \cup B$로 환원되지 않습니다. 합집합에서는 원소가 $A$에서 왔는지 $B$에서 왔는지가 지워집니다.
:::

## 확인 질문

:::check[A 가 다대일로 완전하고 B 가 계산 가능 열거 집합이면 join(A, B) 도 다대일로 완전한가?]
그렇습니다. (4)에 의해 $\operatorname{join}(A, B)$는 계산 가능 열거 집합이고 (3)에 의해 $A \le_{\mathrm{m}} \operatorname{join}(A, B)$이므로, [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (3)을 쓰면 됩니다. $B = \emptyset$이어도 됩니다.
:::

:::check[서로 다대일 동치인 두 집합의 합집합은 그 둘과 다대일 동치인가?]
아닐 수 있습니다. $A = \{0\}$, $B = \mathbb{Z}_{\ge 0} - \{0\}$은 둘 다 결정가능 집합이고 $\emptyset$도 $\mathbb{Z}_{\ge 0}$도 아니므로 다대일 동치입니다. 그런데 $A \cup B = \mathbb{Z}_{\ge 0}$은 어느 쪽과도 다대일 동치가 아닙니다.
:::
