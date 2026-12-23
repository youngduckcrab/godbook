---
title: 정수환의 아이디얼의 류는 유한 개이다
title_en: Finiteness of Ideal Classes in a Number Field
aliases: [아이디얼의 류의 유한성, 류수의 유한성, 수체의 아이디얼의 동치, equivalence of ideals, finiteness of the class number, finiteness of the ideal class group]
kind: theorem
field: number-theory
msc: ["11R29", "11R04"]
level: undergrad
summary: "수체 K 의 정수환의 영이 아닌 두 아이디얼 I, J 는 0 이 아닌 α, β 로 αI = βJ 가 될 때 동치이다. 이것은 곱과 호환되는 동치관계이고, 수체마다 자연수 q 가 있어 모든 아이디얼은 q 를 품는 아이디얼과 동치이다. q 를 품는 아이디얼은 유한 개이므로 류도 유한 개이다."
requires: [number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, norm-of-an-ideal, hurwitz-approximation-lemma, integral-domain, ideal, product-of-ideals, splitting-fields-in-complex-numbers, equivalence-relation, equivalence-class, operation-on-equivalence-classes, binary-operation, finite-set, image-of-finite-set, well-ordering-principle, factorial, quadratic-field, ideal-class-relation, ideal-norm-examples]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "12장 Ideal-Class Group and the Class Number, 동치의 정의·Proposition 65·Lemma 66·Proposition 67 p.65, 영 아이디얼의 류에 관한 문장과 Theorem 69 p.66, 그 증명 p.67"
    checked: original
    note: "출처의 관계는 {0} 을 포함한 모든 아이디얼 위에 있고, 류군을 만들 때 {0} 의 류를 뺀다. 이 항목은 처음부터 {0} 을 뺀다. Proposition 65 는 (1), Lemma 66 은 (2), Proposition 67 의 (i)은 (3)이다. Proposition 65 와 67 의 증명은 연습문제로 남겨져 있다. Theorem 69 의 증명은 노름의 절댓값이 가장 작은 원소 β 를 잡고 M! 을 품는 아이디얼과 동치임을 보이는 것으로, (5)와 (6)의 증명은 그 길을 따른다. p.66 은 영 아이디얼의 류가 영 아이디얼 하나로 이루어진다고 적는다. '{0} 까지 넣고 같은 정의를 쓰면 {0} 과 동치인 아이디얼은 무엇일까요?'와 겹친다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/ClassNumber/Finite.lean: exists_min :116–117, exists_mk0_eq_mk0 :272–306, mkMMem_surjective :317–323, fintypeOfAdmissibleOfAlgebraic :325–344"
    checked: original
    note: "exists_min 은 영이 아닌 아이디얼에 노름이 가장 작은 원소가 있다는 것이고, exists_mk0_eq_mk0 이 (5), 류군의 유한성이 (6)에 해당한다. 출처는 후르비츠의 어림에 나오는 배수를 모두 곱한 원소를 q 자리에 쓰고, 아이디얼의 소거와 나눔을 이미 아는 환에서 진술한다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Definition 7.1.1 p.77, Theorem 7.1.2 p.78; 7.3절 More About Computing Class Groups, Example 7.3.4 p.85"
    checked: original
    note: "출처는 분수 아이디얼의 군을 주 분수 아이디얼의 부분군으로 나눈 몫군으로 류군을 정의하고, 그 유한성을 격자와 부피의 어림으로 보인다. (6)과 같은 결론을 다른 길로 얻는 것이다. Example 7.3.4 는 √−6 을 붙인 체에서 노름이 2 와 3 인 두 아이디얼이 주 아이디얼은 아니지만 같은 류에 든다는 것을 보인다. '√−5 를 붙인 체에서 동치인 두 아이디얼'과 같은 발상이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The class group 절 alg-NT/classgrp.tex:15–37, 예 [Ideal classes in ℚ(√−5)] :39–78, The class group is finite 절, Corollary [Finiteness of class group] alg-NT/classgrp.tex:628–659"
    checked: original
    note: "출처도 분수 아이디얼로 류군을 정의하고, 류마다 노름이 정해진 한계 이하인 아이디얼이 있다는 것에서 유한성을 얻는다. 이 항목은 노름의 한계 대신 정해진 자연수 q 를 품는다는 조건을 쓴다. 39–78행의 예는 √−5 를 붙인 체의 주 아이디얼이 아닌 아이디얼을 격자의 모양으로 견준다. '√−5 를 붙인 체에서 동치인 두 아이디얼'의 P 와 같은 아이디얼이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체는 [[number-field|수체]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 아이디얼과 주 아이디얼은 [[ideal|아이디얼]], 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]], $\gamma I$와 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. $\iota$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, 동치관계와 동치류는 [[equivalence-relation|동치관계]]와 [[equivalence-class|동치류]], 몫집합과 연산의 호환은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다.

**정의.** $K$가 수체라 하자. $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼 전체의 집합을 $\mathcal{I}_K$로 쓴다. $I, J \in \mathcal{I}_K$에 대하여
$$
\alpha I = \beta J
$$
인 $0$이 아닌 $\alpha, \beta \in \mathcal{O}_K$가 있을 때 $I$와 $J$가 **동치**(equivalent)라 하고 $I \sim J$로 쓴다.

다음이 성립한다. 아래에서 $I$, $I'$, $J$, $J'$은 $\mathcal{I}_K$의 원소이다.

1. (동치관계) $\sim$는 $\mathcal{I}_K$ 위의 동치관계이다. $I$의 동치류를 $I$의 **류**(ideal class)라 하고 $[I]$로 쓴다.
2. (주 아이디얼) $I \sim \mathcal{O}_K$인 것은 정확히 $I$가 주 아이디얼일 때이다.
3. (곱과 호환) $IJ \in \mathcal{I}_K$이다. $I \sim I'$이고 $J \sim J'$이면 $IJ \sim I'J'$이다. 곧 $\mathcal{I}_K$ 위의 곱은 $\sim$와 호환된다.
4. (원소 배) $\gamma \in \mathcal{O}_K$이고 $\gamma \ne 0$이면 $\gamma I \in \mathcal{I}_K$이고 $\gamma I \sim I$이다.
5. (정해진 수를 품는 아이디얼) $K$의 정수 기저 하나에 대하여 $M$이 [[hurwitz-approximation-lemma|수체의 원소를 정수환의 원소로 어림하기]]의 자연수이고 $q = M!$이라 하자. 모든 $I \in \mathcal{I}_K$에 대하여 $I \sim J$이고 $\iota(q) \in J$인 $J \in \mathcal{I}_K$가 있다.
6. (유한성) 몫집합 $\mathcal{I}_K / {\sim}$, 곧 류 전체의 집합은 유한집합이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $\mathcal{I}_K$와 $\sim$는 [[ideal-class-relation|아이디얼의 동치]]의 $\mathcal{I}_d$와 $\sim$이다.
:::

:::english
Number fields, $\operatorname{Nm}_K$, $\mathcal{O}_K$, ideals, products of ideals, $\gamma I$, the norm of an ideal, equivalence relations and compatibility of operations are as in the corresponding entries.

**Definition.** Let $K$ be a number field and let $\mathcal{I}_K$ be the set of nonzero ideals of $\mathcal{O}_K$. Two ideals $I, J \in \mathcal{I}_K$ are **equivalent**, written $I \sim J$, if there are nonzero $\alpha, \beta \in \mathcal{O}_K$ with
$$
\alpha I = \beta J .
$$

Below $I$, $I'$, $J$, $J'$ are elements of $\mathcal{I}_K$.

1. (Equivalence relation) $\sim$ is an equivalence relation on $\mathcal{I}_K$. The equivalence class of $I$ is called the **ideal class** of $I$ and written $[I]$.
2. (Principal ideals) $I \sim \mathcal{O}_K$ exactly when $I$ is principal.
3. (Compatibility with products) $IJ \in \mathcal{I}_K$. If $I \sim I'$ and $J \sim J'$, then $IJ \sim I'J'$; that is, multiplication on $\mathcal{I}_K$ is compatible with $\sim$.
4. (Multiples) If $\gamma \in \mathcal{O}_K$ and $\gamma \ne 0$, then $\gamma I \in \mathcal{I}_K$ and $\gamma I \sim I$.
5. (Ideals containing a fixed number) Let $M$ be the positive integer of Hurwitz's approximation lemma for some integral basis of $K$, and let $q = M!$. For every $I \in \mathcal{I}_K$ there is $J \in \mathcal{I}_K$ with $I \sim J$ and $\iota(q) \in J$.
6. (Finiteness) The quotient set $\mathcal{I}_K / {\sim}$ of all ideal classes is finite.
7. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then $\mathcal{I}_K$ and $\sim$ are the $\mathcal{I}_d$ and $\sim$ defined for the quadratic ring of integers.
:::

## 직관

두 아이디얼이 동치라는 것은 $0$이 아닌 수를 곱하는 것만으로 서로 옮겨진다는 뜻입니다. 모양은 같고 크기와 방향만 다른 두 격자를 생각하면 됩니다. 정수환 전체와 모양이 같은 아이디얼이 바로 주 아이디얼입니다. 그러니 류가 몇 개인지는 정수환 안에 서로 다른 모양의 아이디얼이 몇 가지 있는지를 셉니다.

류가 유한 개라는 것은 어떻게 알 수 있을까요? 아이디얼 $I$에서 노름의 절댓값이 가장 작은 원소 $\beta$를 잡아 봅시다. 정수라면 $I$의 모든 원소가 $\beta$의 배수일 것입니다. 일반 정수환에서는 그렇지 않지만, 앞의 어림 보조정리에 의해 $I$의 원소는 $M$ 이하의 어떤 수를 곱하면 $\beta$의 배수가 됩니다. 그래서 $q = M!$배를 하면 $I$ 전체가 $\beta\mathcal{O}_K$ 안에 들어갑니다.

$\iota(q)I$를 $\beta$로 나누면 $I$와 모양이 같은 아이디얼이 나오고, 그 아이디얼은 $\iota(q)$를 품습니다. $q$는 $I$와 상관없이 수체만으로 정해졌고, $\iota(q)$를 품는 아이디얼은 유한 개입니다. 무한히 많은 아이디얼이 유한 개의 모양으로 모입니다.

## 증명

:::idea
(1)–(4)는 등식에 $0$이 아닌 원소를 곱하는 계산입니다. 핵심은 (5)입니다. $I$에서 노름의 절댓값이 가장 작은 $\beta$를 잡고 어림 보조정리를 $\alpha \in I$와 $\beta$에 쓰면, 나머지 $\iota(t)\alpha - \omega\beta$는 $I$에 들면서 노름이 더 작으므로 $0$입니다. $t$가 $q = M!$을 나누므로 $\iota(q)\alpha$는 모두 $\beta$의 배수입니다.
:::

:::hint
$\iota(q)I \subseteq \beta\mathcal{O}_K$를 얻었다면, $\iota(q)I = \beta J$인 아이디얼 $J$를 어떻게 정하면 될까요? $\beta$ 자신이 $I$에 든다는 것도 써 보세요.
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓴다. 정수환의 아이디얼과 노름의 (2)의 (iv)에 의해, $0$이 아닌 $\gamma \in \mathcal{O}$와 $I, J \in \mathcal{I}_K$에 대하여 $(\gamma\mathcal{O})I = \gamma I$이고 $(\gamma I)J = \gamma(IJ)$이며, $\gamma I = \gamma J$이면 $I = J$이다. 또 $\gamma, \delta \in \mathcal{O}$이면 $\gamma(\delta I) = (\gamma\delta)I = \delta(\gamma I)$이다. $\mathcal{O}$는 정역이므로([[integral-domain|영인자와 정역]]) $0$이 아닌 두 원소의 곱은 $0$이 아니다.

**(4)** 정수환의 아이디얼과 노름의 (2)의 (i)에 의해 $\gamma I \in \mathcal{I}_K$이다. $1 \cdot (\gamma I) = \gamma \cdot I$이므로 $\gamma I \sim I$이다.

**(1)** $1 \cdot I = 1 \cdot I$이므로 $I \sim I$이다. $\alpha I = \beta J$이면 $\beta J = \alpha I$이므로 대칭이다. $\alpha I = \beta J$이고 $\gamma J = \delta L$이면
$$
\begin{aligned}
(\gamma\alpha) I &= \gamma(\beta J) = \beta(\gamma J) \\
&= (\beta\delta) L
\end{aligned}
$$
이고 $\gamma\alpha \ne 0$, $\beta\delta \ne 0$이므로 $I \sim L$이다.

**(2)** $I = \gamma\mathcal{O}$이면 $I \ne \{0\}$이므로 $\gamma \ne 0$이고, (4)에 의해 $I \sim \mathcal{O}$이다. 거꾸로 $\alpha I = \beta\mathcal{O}$이고 $\alpha, \beta \ne 0$이라 하자. $\beta \in \alpha I$이므로 $\beta = \alpha\gamma$인 $\gamma \in I$가 있다. $\alpha I = \alpha(\gamma\mathcal{O})$이고 $\gamma \ne 0$이므로 $I = \gamma\mathcal{O}$이다.

**(3)** $x \in I$, $y \in J$이고 둘 다 $0$이 아니면 $xy \in IJ$이고 $xy \ne 0$이므로 $IJ \in \mathcal{I}_K$이다. $\alpha I = \alpha' I'$이고 $\beta J = \beta' J'$이며 네 원소가 모두 $0$이 아니라 하자. 앞의 등식들과 곱의 교환법칙에 의해 $(\alpha\beta)(IJ) = (\alpha I)(\beta J)$이고 $(\alpha'\beta')(I'J') = (\alpha' I')(\beta' J')$이다. 두 식의 오른쪽이 같으므로 $IJ \sim I'J'$이다. 따라서 $\mathcal{I}_K$ 위의 [[binary-operation|이항연산]]인 곱은 동치류 위의 연산의 뜻에서 $\sim$와 호환된다.

**(5)** [[units-of-a-number-field|수체의 가역원]]의 (3)의 (iii)에 의해 $0$이 아닌 $x \in \mathcal{O}$의 $|\operatorname{Nm}_K(x)|$는 자연수이다. $I \ne \{0\}$이므로 자연수의 집합 $\{|\operatorname{Nm}_K(x)| : x \in I,\ x \ne 0\}$은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $\mu$를 갖는다. $\beta \in I$, $\beta \ne 0$, $|\operatorname{Nm}_K(\beta)| = \mu$인 $\beta$를 하나 잡자.

$\alpha \in I$라 하자. 어림 보조정리의 (3)에 의해 $1 \le t \le M$인 정수 $t$와 $\omega \in \mathcal{O}$가 있어 $\rho = \iota(t)\alpha - \omega\beta$는 $|\operatorname{Nm}_K(\rho)| < \mu$를 만족한다. $\rho \in I$이므로 $\mu$의 뜻에 의해 $\rho = 0$이다. 곧 $\iota(t)\alpha = \omega\beta$이다. [[factorial|계승]]의 2에 의해 $t$는 $q = M!$을 나누므로 $\iota(q)\alpha$는 $\beta$의 배수이다. 따라서 $\iota(q)I \subseteq \beta\mathcal{O}$이다.

이제
$$
J = \{x \in \mathcal{O} : \beta x \in \iota(q)I\}
$$
로 두자. $\iota(q)I$는 아이디얼이므로 $J$는 아이디얼이다. $J$의 정의에 의해 $\beta J \subseteq \iota(q)I$이다. 거꾸로 $y \in \iota(q)I$이면 $y \in \beta\mathcal{O}$이므로 $y = \beta x$인 $x \in \mathcal{O}$가 있고, $x \in J$이다. 따라서 $\beta J = \iota(q)I$이다. $\beta \in I$이므로 $\beta \cdot \iota(q) \in \iota(q)I$이고 $\iota(q) \in J$이다. 특히 $J \ne \{0\}$이다. $\beta \ne 0$이고 $\iota(q) \ne 0$이므로 $I \sim J$이다.

**(6)** $\iota(q) \in J$인 $J \in \mathcal{I}_K$ 전체의 집합 $S$는 정수환의 아이디얼과 노름의 (5)의 (i)에 의해 [[finite-set|유한집합]]이다. $J \in S$에 $[J]$를 대응시키는 함수 $S \to \mathcal{I}_K / {\sim}$는 (5)에 의해 전사이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $\mathcal{I}_K / {\sim}$는 유한집합이다.

**(7)** 수체의 정수환의 (9)에 의해 $\mathcal{O}_K = \mathcal{O}_d$이고, 두 정의의 문장이 같다.
:::

## 예시와 반례

:::example[√−5 를 붙인 체에서 동치인 두 아이디얼]
$K = \iota(\mathbb{Q})(\sqrt{-5})$에서 $P = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$, $Q = \iota(3)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$라 합시다. 둘 다 주 아이디얼이 아닙니다([[ideal-norm-examples|아이디얼 노름의 예]]의 (2)). 그런데
$$
(1 + \sqrt{-5})P = \iota(2)Q
$$
입니다. 왼쪽은 $2 + 2\sqrt{-5}$와 $-4 + 2\sqrt{-5}$로, 오른쪽은 $6$과 $2 + 2\sqrt{-5}$로 생성되고, $6$은 왼쪽 두 생성원의 차입니다. 따라서 $P \sim Q$입니다. 노름이 $2$와 $3$으로 달라도 동치일 수 있습니다.
:::

:::counterexample[동치이지만 어느 쪽도 다른 쪽의 원소 배가 아닌 경우]
위의 $P \sim Q$에서 $Q = \gamma P$인 $\gamma \in \mathcal{O}_K$는 없습니다. 있다면 노름에서 $3 = |\operatorname{Nm}_K(\gamma)| \cdot 2$가 되어야 합니다. $P = \gamma Q$인 $\gamma$도 같은 까닭으로 없습니다. 그래서 동치를 정의할 때 양쪽에 원소를 곱합니다.
:::

:::example[유리수체에서]
$K = \iota(\mathbb{Q})$이면 $\{0\}$이 아닌 아이디얼은 모두 $\iota(m\mathbb{Z})$ 꼴의 주 아이디얼이므로 류는 하나입니다. 어림 보조정리의 확인 질문에서 본 대로 $M = 2$이고 $q = 2$입니다. (5)는 모든 아이디얼이 $\iota(2)$를 품는 두 아이디얼 $\iota(\mathbb{Z})$, $\iota(2\mathbb{Z})$ 가운데 하나와 동치라고 말합니다. 이 둘도 서로 동치입니다. (5)의 아이디얼 $J$는 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[{0} 까지 넣고 같은 정의를 쓰면 {0} 과 동치인 아이디얼은 무엇일까요?]
$\alpha\{0\} = \beta J$이면 $\beta J = \{0\}$이고, $\beta \ne 0$이므로 $J = \{0\}$입니다. $\{0\}$은 혼자서 류 하나를 이룹니다. 어떤 아이디얼을 곱해도 $\{0\}$이므로 이 류에는 곱셈의 역이 있을 수 없습니다. 류에 군의 구조를 주려면 미리 빼 두어야 합니다.
:::

:::check[(5)의 증명에서 M 대신 M! 을 쓴 까닭은 무엇일까요?]
$\alpha$마다 어림 보조정리가 주는 $t$가 다를 수 있습니다. $M!$은 $1$부터 $M$까지의 모든 수로 나누어떨어지므로 $\alpha$에 상관없이 $\iota(M!)\alpha \in \beta\mathcal{O}_K$입니다. $M$을 곱하는 것으로는 $t$가 $M$의 약수가 아닐 때 이 결론을 얻지 못합니다.
:::

:::check[정수환이 주 아이디얼 정역이면 류는 몇 개일까요?]
하나입니다. (2)에 의해 모든 $I \in \mathcal{I}_K$가 $\mathcal{O}_K$와 동치입니다. 거꾸로 류가 하나이면 모든 $I$가 $\mathcal{O}_K$와 동치이므로 다시 (2)에 의해 주 아이디얼입니다. $\{0\}$은 $0\mathcal{O}_K$이므로 언제나 주 아이디얼입니다.
:::
