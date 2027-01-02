---
title: 혼자서 완전한 두 변수 연산은 둘뿐이다
title_en: Only Two Binary Operations Are Complete by Themselves
aliases: [혼자서 완전한 연산, NAND와 NOR의 유일성, sole sufficient operator]
kind: theorem
field: logic-foundations
msc: ["06E30", "03B05"]
level: undergrad
summary: 변수가 둘인 불 함수 열여섯 개 가운데 그것 하나만으로 모든 불 함수를 만들 수 있는 것은 NAND와 NOR 둘뿐이다. 변수가 하나인 불 함수에는 그런 것이 없다.
requires: [set, boolean-algebra, boolean-function, functionally-complete-set, nand-and-nor-are-complete, incomplete-sets-of-boolean-operations]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "#NANDuniversamthm, lec_03_computation.md:869–885, #norex, lec_03_computation.md:1175–1177, #majnotextwo, lec_03_computation.md:1171–1173"
    checked: original
    note: "NAND와 NOR이 저마다 완전하다는 것과, 부정한 값을 넣으면 값이 부정되는 연산들로는 모든 함수를 만들 수 없다는 것이 여기 있다. 나머지 2변수 함수는 완전하지 않은 연산의 집합에서 본 성질로 지운다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.6절 연습문제 1번의 (a)와 (b)의 답, S136.xml:144–203; 3.3절 소절 A Universal Operation, S33.xml:106–123, 연습문제 8번과 그 답, S33.xml:231–257"
    checked: original
    note: "2변수 불 함수 16개와 그 값을 모두 적는다. 예시 '열여섯 함수를 모두 나누기'는 같은 16개를 나눈 것이다. 3.3절은 NAND와 같은 연산인 Sheffer Stroke 하나로 나머지 연산을 모두 만들 수 있다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathrm{BF}_n$과 점은 [[boolean-function|불 함수의 불 대수]]의 것이고, 연산의 집합이 완전하다는 말은 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 것이다. 곧 변수에서 시작하여 그 연산만 거듭 적용해 모든 불 함수를 만들 수 있다는 뜻이다. $\mathrm{NAND} = (x_1 \wedge x_2)'$과 $\mathrm{NOR} = (x_1 \vee x_2)'$은 [[nand-and-nor-are-complete|NAND와 NOR은 혼자서 완전하다]]의 것이다. 다음이 성립한다.

1. $\omega \in \mathrm{BF}_2$일 때 $\{\omega\}$가 완전한 것은 정확히 $\omega = \mathrm{NAND}$이거나 $\omega = \mathrm{NOR}$일 때이다.
2. $\omega \in \mathrm{BF}_1$이면 $\{\omega\}$는 완전하지 않다.
3. $r \ge 1$이고 $\omega \in \mathrm{BF}_r$일 때 $\{\omega\}$가 완전하면 $\omega(0, \dots, 0) = 1$이고 $\omega(1, \dots, 1) = 0$이다.
:::

:::english
$\mathrm{BF}_n$ and points are as defined earlier, and so is completeness of a set of operations: every Boolean function can be built from the variables by repeatedly applying only those operations. $\mathrm{NAND} = (x_1 \wedge x_2)'$ and $\mathrm{NOR} = (x_1 \vee x_2)'$ are also as defined earlier. The following hold.

1. For $\omega \in \mathrm{BF}_2$, $\{\omega\}$ is complete precisely when $\omega = \mathrm{NAND}$ or $\omega = \mathrm{NOR}$.
2. If $\omega \in \mathrm{BF}_1$, then $\{\omega\}$ is not complete.
3. If $r \ge 1$, $\omega \in \mathrm{BF}_r$ and $\{\omega\}$ is complete, then $\omega(0, \dots, 0) = 1$ and $\omega(1, \dots, 1) = 0$.
:::

## 직관

$\mathrm{NAND}$처럼 혼자서 모든 것을 만드는 2변수 부품이 또 있을까요? 2변수 불 함수는 16개뿐이니 하나씩 살펴볼 수도 있지만, 값 네 개를 차례로 정해 가면 더 빠릅니다.

부품이 "아니다"를 만들 수 있으려면 입력이 모두 $1$일 때 $0$을, 모두 $0$일 때 $1$을 내놓아야 합니다. 그러지 않으면 모두 $1$인 입력에서 늘 $1$만 나오거나, 모두 $0$인 입력에서 늘 $0$만 나오기 때문입니다. 이것으로 값 두 개가 정해지고 $01$과 $10$에서의 값만 남습니다.

남은 두 값이 서로 다르면 그 함수는 입력 하나를 뒤집어 내놓을 뿐이고 다른 입력은 보지 않습니다. 그런 부품은 두 입력을 함께 쓰는 함수를 만들지 못합니다. 그러니 두 값은 같아야 하고, 둘 다 $1$이면 $\mathrm{NAND}$, 둘 다 $0$이면 $\mathrm{NOR}$입니다.

## 증명

:::idea
완전하지 않은 연산의 집합에서 본 성질, 곧 $1$을 지킨다, $0$을 지킨다, 자기쌍대이다를 차례로 써서 네 점에서의 값을 좁혀 갑니다.
:::

:::hint
$\omega(1, 1) = 1$이면 $\{\omega\}$로 만든 모든 함수가 무엇을 지키나요?
:::

:::hint
$\omega(0, 0) = 1$, $\omega(1, 1) = 0$이고 $\omega(0, 1) \ne \omega(1, 0)$이면 네 점을 뒤집은 점끼리 짝지어 값을 견주어 보세요.
:::

:::proof
"불완전 ($k$)"는 [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 ($k$)를 가리킨다.

**(3)의 증명.** $\omega(1, \dots, 1) = 1$이면 $\omega$는 $1$을 지키고, $\omega(0, \dots, 0) = 0$이면 $\omega$는 $0$을 지킨다. 어느 쪽이든 불완전 (3)에 의해 $\{\omega\}$는 완전하지 않다. 따라서 $\{\omega\}$가 완전하면 $\omega(1, \dots, 1) = 0$이고 $\omega(0, \dots, 0) = 1$이다.

**(1)의 증명.** $\{\mathrm{NAND}\}$와 $\{\mathrm{NOR}\}$은 완전하다([[nand-and-nor-are-complete|NAND와 NOR은 혼자서 완전하다]]의 (3)).

거꾸로 $\omega \in \mathrm{BF}_2$이고 $\{\omega\}$가 완전하다고 하자. (3)에 의해 $\omega(0, 0) = 1$이고 $\omega(1, 1) = 0$이다. $\omega(0, 1) \ne \omega(1, 0)$이라고 가정하자. 값은 $0$과 $1$뿐이므로 $\omega(1, 0) = \omega(0, 1)'$이고 $\omega(0, 1) = \omega(1, 0)'$이다. 또 $\omega(1, 1) = \omega(0, 0)'$이고 $\omega(0, 0) = \omega(1, 1)'$이다. 모든 항을 뒤집으면 $00$과 $11$, $01$과 $10$이 서로 바뀌므로 이것은 $\omega$가 자기쌍대라는 것이고, 불완전 (3)에 의해 $\{\omega\}$가 완전하지 않게 되어 모순이다. 따라서 $\omega(0, 1) = \omega(1, 0)$이다.

이 값이 $1$이면 $\omega$는 $11$에서만 $0$이므로 $\omega = \mathrm{NAND}$이고, $0$이면 $\omega$는 $00$에서만 $1$이므로 $\omega = \mathrm{NOR}$이다.

**(2)의 증명.** $\mathrm{BF}_1$의 원소 $\omega$의 정의역은 점 $0$과 $1$ 둘뿐이다. $\omega(0) = \omega(1)$이면 $T = \emptyset$, $c = \omega(0)$으로, $\omega(1) = \omega(0)'$이면 $T = \{1\}$, $c = \omega(0)$으로 $\omega$는 아핀이다. 불완전 (3)에 의해 $\{\omega\}$는 완전하지 않다.
:::

## 예시와 반례

:::example[열여섯 함수를 모두 나누기]
2변수 불 함수를 $00$과 $11$에서의 값으로 나누면 네 무리이고, 무리마다 $01$과 $10$에서의 값에 따라 네 개씩 있습니다.

| $\omega(0, 0)$ | $\omega(1, 1)$ | 함수 | 혼자서 완전하지 않은 까닭 |
|:---:|:---:|---|---|
| $0$ | $1$ | $x_1 \wedge x_2$, $x_1$, $x_2$, $x_1 \vee x_2$ | $0$도 $1$도 지킨다 |
| $1$ | $1$ | $1$, $x_1' \vee x_2$, $x_1 \vee x_2'$, $(x_1 \oplus x_2)'$ | $1$을 지킨다 |
| $0$ | $0$ | $0$, $x_1 \wedge x_2'$, $x_1' \wedge x_2$, $x_1 \oplus x_2$ | $0$을 지킨다 |
| $1$ | $0$ | $x_1'$, $x_2'$ | 자기쌍대이다 |
| $1$ | $0$ | $\mathrm{NAND}$, $\mathrm{NOR}$ | (완전하다) |

함수의 수는 $4 + 4 + 4 + 2 + 2 = 16$입니다.
:::

:::counterexample[변수가 셋이면 다른 것도 있다]
(1)은 변수가 둘인 연산에 대한 것입니다. $\omega = (x_1 \wedge x_2 \wedge x_3)' \in \mathrm{BF}_3$은 $\mathrm{NAND}$도 $\mathrm{NOR}$도 아니지만 $\{\omega\}$는 완전합니다. $\omega(x_1, x_2, x_2) = (x_1 \wedge x_2)' = \mathrm{NAND}$이므로 $\mathrm{NAND}$를 만들 수 있고, $\{\mathrm{NAND}\}$가 완전하기 때문입니다([[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (3)).
:::

## 확인 질문

:::check[(3)의 거꾸로도 성립할까요? 곧 모두 0인 점에서 1, 모두 1인 점에서 0이면 혼자서 완전할까요?]
아닙니다. $\mathrm{BF}_2$의 $x_1'$은 $00$에서 $1$, $11$에서 $0$이지만 완전하지 않습니다. 변수를 모두 실제로 쓰는 예도 있습니다. 세 값의 다수결을 뒤집은 $\mathrm{MAJ}'$은 $000$에서 $1$, $111$에서 $0$이지만, 세 값을 모두 뒤집으면 값이 뒤집히므로 자기쌍대이고, [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 (3)에 의해 혼자서는 완전하지 않습니다.
:::

:::check[두 연산을 쓰는 경우도 살펴봅시다. $\{\mathrm{XOR}, \mathrm{IMP}\}$처럼 NAND도 NOR도 들어 있지 않으면서 완전한 집합이 있다는 것은 (1)과 어긋날까요?]
어긋나지 않습니다. (1)은 원소가 하나인 집합만 말합니다. $\mathrm{XOR}$은 $0$을 지키고 $\mathrm{IMP}$는 $1$을 지키므로 저마다 혼자서는 완전하지 않지만, 둘이 함께 지키는 것이 없으면 합쳐서 완전할 수 있습니다. 실제로 $\mathrm{NOT} = \mathrm{IMP}(x_1, \mathrm{XOR}(x_1, x_1))$입니다.
:::
