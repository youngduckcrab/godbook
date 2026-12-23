---
title: 수체의 아이디얼 류군
title_en: The Ideal Class Group of a Number Field
aliases: [류군, 이데알 류군, 류수, 수체의 류군, class group, ideal class group, class number]
kind: definition
field: number-theory
msc: ["11R29"]
level: undergrad
summary: "수체 K 의 정수환의 영이 아닌 아이디얼의 류 전체 Cl_K 는 [I][J] = [IJ] 로 정한 곱셈으로 유한 아벨군이 된다. 항등원은 주 아이디얼의 류이고, 원소의 개수 |Cl_K| 를 류수라 한다. 모든 아이디얼의 류수제곱은 주 아이디얼이고, 류수가 1 인 것은 정수환이 주 아이디얼 정역일 때이다."
requires: [number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, ideal-classes-are-finite, cancellation-of-ideals, ideal, product-of-ideals, product-of-finitely-many-ideals, principal-ideal-domain, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, group, power-in-a-group, finite-product-in-a-group, order-of-an-element, order-divides-group-order, greatest-common-divisor, finite-set, number-of-elements-is-unique, quadratic-field, ideal-class-group, finiteness-of-class-group, class-group-of-q-sqrt-minus-5]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "12장 Ideal-Class Group and the Class Number, Definitions 와 Proposition 67 p.65, Proposition 68 과 그 뒤의 문단·Definitions·Theorem 69 p.66, 류수와 유일 인수분해에 관한 문장 p.69; 16장 Computing the Ideal-Class Group in Quadratic Fields, Example 2 의 결론 p.92"
    checked: original
    note: "출처는 {0} 을 포함한 모든 아이디얼의 류에서 {0} 의 류를 뺀 것을 C(R) 로 쓰고, Proposition 67 과 68 로 아벨군임을 얻어 ideal-class group 이라 하고 그 위수를 class number 라 한다. 이 항목의 정의와 같은 군이다. p.69 는 정수환이 유일 인수분해 정역인 것과 류수가 1 인 것이 같다고 적는다. (5)와 이어진다. p.92 는 √−5 를 붙인 체의 류수가 2 이고 주 아이디얼이 아닌 류가 2 와 1 + √−5 가 생성한 아이디얼의 류라는 것을 보인다. '류수가 1 인 체와 2 인 체'와 같은 예이다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Definition 7.1.1 p.77; Example 7.1.4 pp.78–79; 7.2절 p.83; 7.3절 More About Computing Class Groups, Example 7.3.4 p.85"
    checked: original
    note: "Definition 7.1.1 은 분수 아이디얼의 군을 주 분수 아이디얼의 부분군으로 나눈 몫군을 류군 C_K 라 한다. 이 항목은 분수 아이디얼 없이 정수환의 아이디얼의 류만 쓴다. 7.2절은 류수가 1 인 수체를 이야기한다. Example 7.1.4 와 7.3.4 는 √10 과 √−6 을 붙인 체의 류군을 셈하고, 류수는 둘 다 2 이다. '류수가 1 인 체와 2 인 체'와 같은 발상이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The class group 절 alg-NT/classgrp.tex:15–37, 예 [Ideal classes in ℚ(√−5)] :39–78, 류수에 관한 문단 :80–84, Computation of class numbers 절 alg-NT/classgrp.tex:661–664"
    checked: original
    note: "출처도 류군을 Cl_K 로 쓰고 분수 아이디얼의 몫군으로 정의한다. Computation of class numbers 절의 첫 정의가 류수를 Cl_K 의 위수로 정한다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/ClassNumber.lean: classNumber :82–84, classNumber_eq_one_iff :92–94"
    checked: original
    note: "차례로 류수의 정의와, 류수가 1 인 것은 정확히 정수환이 주 아이디얼 정역일 때라는 (5)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체는 [[number-field|수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. $\{0\}$이 아닌 아이디얼 전체의 집합 $\mathcal{I}_K$, 관계 $\sim$, 류 $[I]$는 [[ideal-classes-are-finite|정수환의 아이디얼의 류는 유한 개이다]]의 것이다. 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]], 유한 곱과 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고, 주 아이디얼은 [[ideal|아이디얼]], 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 것이다. 군은 [[group|군]], 군의 원소의 거듭제곱은 [[power-in-a-group|군의 거듭제곱]], 군의 원소의 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다.

**정의.** $K$가 수체라 하자. 류 전체의 집합
$$
\operatorname{Cl}_K = \mathcal{I}_K / {\sim}
$$
위의 연산으로서 모든 $I, J \in \mathcal{I}_K$에서
$$
[I]\,[J] = [IJ]
$$
인 것이 정확히 하나 있다. 이 연산을 갖춘 $\operatorname{Cl}_K$를 $K$의 **아이디얼 류군**(ideal class group) 또는 줄여서 **류군**이라 하고, 원소의 개수 $|\operatorname{Cl}_K|$를 $K$의 **류수**(class number)라 한다.

다음이 성립한다. 아래에서 $I$, $J$는 $\mathcal{I}_K$의 원소이다.

1. (유한 아벨군) $\operatorname{Cl}_K$는 유한 아벨군이다. 항등원은 $[\mathcal{O}_K]$이다. $IJ$가 주 아이디얼이면 $[J] = [I]^{-1}$이고, 그런 $J$는 언제나 있다.
2. (항등원과 같은 류) $[I]$가 항등원인 것은 정확히 $I$가 주 아이디얼일 때이다. $[I] = [J]$인 것은 정확히 $0$이 아닌 $\alpha, \beta \in \mathcal{O}_K$가 있어 $\alpha I = \beta J$일 때이다.
3. (원소를 품는 아이디얼과 역원) $\alpha \in I$이고 $\alpha \ne 0$이면 $\alpha\mathcal{O}_K = IL$인 $L \in \mathcal{I}_K$가 정확히 하나 있고 $[L] = [I]^{-1}$이다.
4. (유한 곱) $r$이 $0$ 이상인 정수이고 $I_1, \dots, I_r \in \mathcal{I}_K$이면 $I_1 \cdots I_r \in \mathcal{I}_K$이고 $[I_1 \cdots I_r] = [I_1] \cdots [I_r]$이다. 특히 $0$ 이상인 정수 $k$에서 $[I^k] = [I]^k$이다.
5. (류수가 $1$일 때) $|\operatorname{Cl}_K| = 1$인 것은 정확히 $\mathcal{O}_K$가 주 아이디얼 정역일 때이다.
6. (거듭제곱과 류수) $I^{|\operatorname{Cl}_K|}$는 주 아이디얼이다. $k$가 $|\operatorname{Cl}_K|$와 서로소인 자연수이고 $I^k$가 주 아이디얼이면 $I$는 주 아이디얼이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $\operatorname{Cl}_K$는 [[ideal-class-group|이차 수체의 정수환의 아이디얼 류군]] $\operatorname{Cl}_d$와 같은 군이고 류수도 같다.
:::

:::english
Number fields, $\mathcal{O}_K$, the set $\mathcal{I}_K$ of nonzero ideals, the relation $\sim$, ideal classes $[I]$, finite products and powers of ideals, principal ideal domains, and groups are as in the corresponding entries.

**Definition.** Let $K$ be a number field. On the set of all ideal classes
$$
\operatorname{Cl}_K = \mathcal{I}_K / {\sim}
$$
there is exactly one operation with
$$
[I]\,[J] = [IJ]
$$
for all $I, J \in \mathcal{I}_K$. The set $\operatorname{Cl}_K$ with this operation is the **ideal class group**, or **class group**, of $K$, and the number $|\operatorname{Cl}_K|$ of its elements is the **class number** of $K$.

Below $I$ and $J$ are elements of $\mathcal{I}_K$.

1. (Finite abelian group) $\operatorname{Cl}_K$ is a finite abelian group with identity $[\mathcal{O}_K]$. If $IJ$ is principal, then $[J] = [I]^{-1}$, and such a $J$ always exists.
2. (Identity and equal classes) $[I]$ is the identity exactly when $I$ is principal. $[I] = [J]$ exactly when $\alpha I = \beta J$ for some nonzero $\alpha, \beta \in \mathcal{O}_K$.
3. (Elements of an ideal and inverses) If $\alpha \in I$ and $\alpha \ne 0$, there is exactly one $L \in \mathcal{I}_K$ with $\alpha\mathcal{O}_K = IL$, and $[L] = [I]^{-1}$.
4. (Finite products) If $r \ge 0$ is an integer and $I_1, \dots, I_r \in \mathcal{I}_K$, then $I_1 \cdots I_r \in \mathcal{I}_K$ and $[I_1 \cdots I_r] = [I_1] \cdots [I_r]$. In particular $[I^k] = [I]^k$ for every integer $k \ge 0$.
5. (Class number one) $|\operatorname{Cl}_K| = 1$ exactly when $\mathcal{O}_K$ is a principal ideal domain.
6. (Powers and the class number) $I^{|\operatorname{Cl}_K|}$ is principal. If $k$ is a positive integer coprime to $|\operatorname{Cl}_K|$ and $I^k$ is principal, then $I$ is principal.
7. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then $\operatorname{Cl}_K$ is the same group as the ideal class group $\operatorname{Cl}_d$ of the quadratic ring of integers, and the class numbers agree.
:::

## 직관

정수환에 주 아이디얼이 아닌 아이디얼이 얼마나 있을까요? 하나하나 세면 무한히 많을 수 있습니다. 그래서 수를 곱해 서로 옮겨지는 아이디얼을 하나로 묶습니다. 묶고 나면 유한 개의 류만 남고, 그 가운데 하나가 주 아이디얼의 류입니다. 류가 하나뿐이면 모든 아이디얼이 주 아이디얼이고, 류가 많을수록 주 아이디얼 정역에서 멀리 있습니다.

류끼리는 곱할 수 있습니다. 류의 원소를 아무거나 하나씩 잡아 곱한 뒤 그 류를 보면 되는데, 어느 것을 잡아도 결과가 같다는 것이 곱과의 호환입니다. 게다가 어떤 아이디얼이든 알맞은 아이디얼을 곱하면 주 아이디얼이 되므로 모든 류에 역원이 있습니다. 그래서 류 전체는 단순한 집합이 아니라 유한 아벨군입니다.

군이라는 사실은 곧바로 쓸모가 있습니다. (6)이 그 보기입니다. $I^k$가 주 아이디얼인데 $k$가 류수와 서로소라면, 군에서 $[I]$의 위수는 $k$도 나누고 류수도 나누므로 $1$입니다. 아이디얼 $I$를 들여다보지 않고도 $I$가 주 아이디얼임을 압니다.

## 증명

:::idea
연산이 정해지는 것은 곱이 $\sim$와 호환된다는 것입니다. 역원은 앞 항목의 "곱해서 주 아이디얼로"에서 나옵니다. 나머지는 유한군의 원소의 위수에 관한 사실을 옮겨 적은 것입니다.
:::

:::hint
$I^k$와 $I^{|\operatorname{Cl}_K|}$가 모두 주 아이디얼이면 $[I]$의 위수에 대해 무엇을 알 수 있을까요?
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓴다. 정수환의 아이디얼의 류는 유한 개이다를 이 증명에서 "류의 항목"이라 부른다.

**정의와 (1), (2)** 류의 항목의 (1)과 (3)에 의해 $\sim$는 $\mathcal{I}_K$ 위의 동치관계이고 아이디얼의 곱은 $\sim$와 호환되는 $\mathcal{I}_K$ 위의 연산이다. [[operation-on-equivalence-classes|동치류 위의 연산]]의 (2)에 의해 정의의 연산이 정확히 하나 있다. 아이디얼의 곱은 결합법칙과 교환법칙을 만족하고 $I\mathcal{O} = I$이므로(아이디얼의 곱의 (4)), 동치류 위의 연산의 (4)의 (i), (ii)에 의해 이 연산도 결합법칙과 교환법칙을 만족하고 $[\mathcal{O}]$가 항등원이다.

[[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $[I] = [J]$인 것은 정확히 $I \sim J$일 때이고, 이것이 (2)의 둘째 문장이다. 특히 $[I] = [\mathcal{O}]$인 것은 정확히 $I \sim \mathcal{O}$일 때, 곧 류의 항목의 (2)에 의해 $I$가 주 아이디얼일 때이다. 이로써 (2)를 얻는다.

$IJ$가 주 아이디얼이면 $[I][J] = [IJ] = [\mathcal{O}]$이므로 $[J]$는 $[I]$의 역원이다. [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]]의 (4)에 의해 그런 $J \in \mathcal{I}_K$가 언제나 있다. 따라서 $\operatorname{Cl}_K$는 아벨군이고, 류의 항목의 (6)에 의해 유한하다.

**(3)** $\alpha\mathcal{O} \subseteq I$이므로 소거와 나눔의 (6)에 의해 $\alpha\mathcal{O} = IL$인 아이디얼 $L$이 정확히 하나 있고 $L \ne \{0\}$이다. $IL$은 주 아이디얼이므로 (1)에 의해 $[L] = [I]^{-1}$이다.

**(4)** 아이디얼의 유한 곱과 거듭제곱의 (10)에 의해 $I_1 \cdots I_r \in \mathcal{I}_K$이다. 등식은 $r$에 대한 귀납으로 보인다. $r = 0$이면 양쪽이 $[\mathcal{O}]$이다. $r$에서 성립하면
$$
\begin{aligned}
&[I_1 \cdots I_{r+1}] \\
&\quad = [I_1 \cdots I_r]\,[I_{r+1}] \\
&\quad = [I_1] \cdots [I_r]\,[I_{r+1}]
\end{aligned}
$$
이므로 $r + 1$에서도 성립한다. 모든 항이 $I$인 경우가 둘째 문장이다.

**(5)** (2)에 의해 $\operatorname{Cl}_K$의 원소가 $[\mathcal{O}]$뿐인 것은 정확히 $\mathcal{I}_K$의 모든 원소가 주 아이디얼일 때이다. $\{0\} = 0\mathcal{O}$은 언제나 주 아이디얼이고 $\mathcal{O}$는 정역이므로, 이것은 $\mathcal{O}$가 주 아이디얼 정역이라는 것과 같다.

**(6)** $c = |\operatorname{Cl}_K|$라 하자. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $[I]^c$는 항등원이고, (4)에 의해 $[I^c] = [I]^c$이므로 (2)에 의해 $I^c$는 주 아이디얼이다. $I^k$가 주 아이디얼이면 $[I]^k$도 항등원이다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $[I]$의 위수는 $c$와 $k$를 모두 나눈다. $c$와 $k$가 서로소이므로 위수는 $1$이고, 원소의 위수의 (1)에 의해 $[I]$는 항등원이다. (2)에 의해 $I$는 주 아이디얼이다.

**(7)** 류의 항목의 (7)에 의해 $\mathcal{I}_K = \mathcal{I}_d$이고 두 관계 $\sim$가 같다. 두 연산은 모두 $[I][J] = [IJ]$로 정해지므로 같다. 류수는 두 곳에서 모두 이 군의 원소의 개수이다([[finiteness-of-class-group|아이디얼 류군의 유한성]]).
:::

## 예시와 반례

:::example[류수가 1 인 체와 2 인 체]
$K = \iota(\mathbb{Q})$이면 모든 아이디얼이 주 아이디얼이므로 $|\operatorname{Cl}_K| = 1$입니다. $K = \iota(\mathbb{Q})(\sqrt{-5})$이면 (7)과 [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (3)에 의해 $|\operatorname{Cl}_K| = 2$이고, 항등원이 아닌 류는 $P = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$의 류입니다.
:::

:::example[지수가 류수와 서로소일 때]
$K = \iota(\mathbb{Q})(\sqrt{-5})$의 아이디얼 $I$에 대하여 $I^3$이 주 아이디얼이라고 합시다. 류수 $2$와 $3$은 서로소이므로 (6)에 의해 $I$가 주 아이디얼입니다. 직접 볼 수도 있습니다. $I^2$은 (6)의 앞부분에 의해 언제나 주 아이디얼이므로 $[I]^3 = [I]^2[I] = [I]$입니다.
:::

:::counterexample[지수가 류수와 서로소가 아닐 때]
(6)에서 서로소라는 가정을 빼면 결론이 성립하지 않을 수 있습니다. 위의 $P$는 $P^2 = \iota(2)\mathcal{O}_K$가 주 아이디얼이지만 $P$ 자신은 주 아이디얼이 아닙니다. 이때 $k = 2$이고 류수도 $2$입니다.
:::

## 확인 질문

:::check[류의 곱을 정할 때 류마다 아이디얼을 하나씩 미리 골라 둘 필요가 있을까요?]
없습니다. $[I][J] = [IJ]$에서 $I$와 $J$를 같은 류의 다른 아이디얼로 바꾸어도 오른쪽이 같다는 것이 곱과의 호환입니다. 그래서 고르는 방법을 정하지 않고도 연산이 하나로 정해집니다. 류의 역원도 마찬가지입니다. $IJ$가 주 아이디얼인 $J$는 여럿이지만 그 류는 모두 같습니다.
:::

:::check[노름이 서로 다른 두 아이디얼이 같은 류에 들 수 있을까요?]
있습니다. $0$이 아니고 가역원이 아닌 $\gamma \in \mathcal{O}_K$를 잡으면 $\gamma I$는 $I$와 같은 류에 들지만, 노름은 $|\operatorname{Nm}_K(\gamma)|$배로 커집니다. 류는 아이디얼의 크기를 잊어버립니다.
:::

:::check[모든 류의 위수가 1 이거나 2 이면, I 의 5제곱이 주 아이디얼일 때 I 에 대해 무엇을 알 수 있을까요?]
$[I]^2$이 항등원이므로 $[I]^5 = [I]$이고, $I^5$이 주 아이디얼이면 $[I]$가 항등원입니다. 따라서 $I$는 주 아이디얼입니다.
:::
