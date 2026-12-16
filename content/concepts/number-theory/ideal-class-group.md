---
title: 아이디얼 류군
title_en: Ideal Class Group
aliases: [류군, 아이디얼 류, ideal class group, class group, ideal class]
kind: theorem
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 {0} 이 아닌 아이디얼을 동치관계 αI = βJ 로 나눈 몫집합 Cl_d 는 [I][J] = [IJ] 로 아벨군이 된다. 항등원은 [𝒪_d] 이고 [I] 의 역원은 켤레 아이디얼의 류 [σ_d(I)] 이다. [I] 가 항등원인 것은 정확히 I 가 주 아이디얼일 때이고, 그래서 Cl_d 의 원소가 하나뿐인 것은 정확히 𝒪_d 가 주 아이디얼 정역일 때이다. 두 아이디얼이 같은 류에 드는 것은 정확히 Iσ_d(J) 가 주 아이디얼일 때이다.
requires: [equivalence-class, equivalence-classes-equal-iff-related, ideals-of-quadratic-integer-ring-are-lattices, operation-on-equivalence-classes, binary-operation, group, power-in-a-group, finite-product-in-a-group, principal-ideal-domain, ideal, product-of-ideals, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, ideal-generated-by-two-elements-in-quadratic-ring, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-norm-of-principal-ideal, ideal-norm-examples, product-with-conjugate-ideal, cancellation-and-divisibility-of-ideals, multiplicativity-of-ideal-norm, ideal-class-relation]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절, Example 3.1.7, p.43–44; 7.1절, Definition 7.1.1, p.77; Example 7.1.3, Example 7.1.4, p.78–79; 7.3절, Example 7.3.4, p.85; 20장 Exercises, 연습문제 43, p.208"
    checked: original
    note: "Definition 7.1.1 은 류군 C_K 를 분수 아이디얼의 군을 주 분수 아이디얼의 부분군으로 나눈 몫으로 정의하고, 그 뒤 문단은 완전열 0 → O_K^* → K^* → Div(O_K) → C_K → 0 을 적는다. 이 항목은 분수 아이디얼 없이 정수환의 {0} 이 아닌 아이디얼의 몫집합으로 정의하므로, 군이 된다는 것(특히 역원)을 따로 증명한다. Example 7.1.3 은 ℚ(i) 에서 '모든 아이디얼이 주 아이디얼이므로 C_K 는 자명하다'고 적고, 이것은 (2)의 한 방향을 쓴 것이다. Example 7.1.4 는 ℚ(√10) 에서 (2, √10) 의 제곱이 주 아이디얼 2O_K 이므로 그 류의 위수가 2 라고 적는다. Example 7.3.4 는 ℚ(√−6) 에서 p₂ = (2, √−6), p₃ = (3, √−6) 의 제곱이 2O_K, 3O_K 이므로 두 류의 위수가 2 를 나누고, 곱 p₂·p₃ = (√−6) 이 주 아이디얼이므로 두 류가 같다고 적는다. 이 항목의 예 'd = −5 에서 위수가 2 인 류' 는 d = −5 의 P 에서 P² 가 주 아이디얼임을 보이고, P 와 Q 의 류를 Pσ₋₅(Q) 가 주 아이디얼인지로 비교한다. Example 3.1.7 은 Sage 로 ℚ(√−23)(a² = −23) 에서 I = (2, a/2 − 1/2), J = I² = (4, a/2 + 3/2) 를 두고 I·J = (−a/2 − 3/2) 라고 출력한다. 이 I 는 반례 'd = −23 에서 켤레 아이디얼과 다른 류에 드는 아이디얼'의 σ₋₂₃(I)(표준 기저 (2, 1, 1))와 같은 아이디얼이다. 연습문제 43 은 ℚ(√−23) 의 류군을 Gal(K/ℚ) 위의 가군으로 보고 H⁰ 와 H¹ 을 구하라고 한다. 같은 체의 류군 위의 켤레의 작용을 다룬다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, 머리글 alg-NT/classgrp.tex:5–9; The class group 절, :15–38, :80–81; Lemma [Ideals divide their norms] 뒤 문단 :767–770; Computation of class numbers 절, Remark :665–667"
    checked: original
    note: "17–31행은 Cl_K = J_K/P_K 를 정의하고 이것을 class group 또는 ideal class group 이라 부르며 그 원소를 class 라 부른다. 이 항목의 이름 '아이디얼 류군'과 '아이디얼 류'는 이것을 옮긴 것이다. 80–81행은 모든 아이디얼이 주 아이디얼이면 Cl_K 가 자명하다고 적고, 7–9행은 류군이 O_K 가 PID 에서 얼마나 먼지를 잰다고 하며 류군이 자명하면 O_K 가 PID 라고 적는다. 665–667행의 Remark 는 Cl_K = 1 이면 O_K 가 PID 이고 UFD 라고 적는다. 이 항목의 (2)는 이 두 방향을 이차 수체에서 진술한 것이다. 767–770행은 갈루아 확대이면 Gal(K/ℚ) 의 원소 σ 에 대한 σ(b) 의 곱이 (n) 이라고 적는다. 이 항목이 [I] 의 역원을 [σ_d(I)] 로 보이는 근거 Iσ_d(I) = ι(n)𝒪_d 는 그 등식의 이차 수체판이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 비둘기집 어림의 증명 단계와 상수를 다시 따졌다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼, 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것, 아이디얼의 열의 곱 $I_1 \cdots I_r$과 거듭제곱 $I^k$는 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것이고, $\gamma I = \{\gamma x : x \in I\}$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다. $\mathcal{I}_d$와 관계 $\sim$는 [[ideal-class-relation|아이디얼의 동치]]의 것이다. 동치류와 몫집합은 [[equivalence-class|동치류]]와 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이고, 군, 아벨군, 항등원, 역원 $x^{-1}$은 [[group|군]]의 것, 군의 거듭제곱 $x^k$는 [[power-in-a-group|군의 거듭제곱]]의 것, 군의 원소의 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 뜻이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

**정의.** 아이디얼의 동치의 (1)에 의해 $\sim$는 $\mathcal{I}_d$ 위의 동치관계이다. 그 몫집합
$$
\operatorname{Cl}_d = \mathcal{I}_d/{\sim}
$$
의 원소를 $\mathcal{O}_d$의 **아이디얼 류**(ideal class)라 하고, $I \in \mathcal{I}_d$의 동치류를 $[I]$로 쓴다. 이 기호 $[I]$는 아이디얼의 노름 $[\mathcal{O}_d : I]$나 좌표벡터와 다른 것이고, 늘 대괄호 안에 아이디얼 하나만 쓴다. 아이디얼의 동치의 (3)에 의해 아이디얼의 곱은 $\mathcal{I}_d$ 위의 이항연산으로서 $\sim$와 호환되므로, 동치류 위의 연산의 (2)에 의해 $\operatorname{Cl}_d$ 위의 이항연산으로서 모든 $I, J \in \mathcal{I}_d$에서
$$
[I]\,[J] = [IJ]
$$
인 것이 정확히 하나 있다. 이 연산을 갖춘 $\operatorname{Cl}_d$를 $\mathcal{O}_d$의 **아이디얼 류군**(ideal class group)이라 한다.

다음이 성립한다. 아래에서 $I$, $J$는 $\mathcal{I}_d$의 원소이다.

1. (아벨군) $\operatorname{Cl}_d$는 아벨군이다. 항등원은 $[\mathcal{O}_d]$이다. $\sigma_d(I) \in \mathcal{I}_d$이고 $[I]$의 역원은 $[\sigma_d(I)]$이다. 곧
   $$
   [I]^{-1} = [\sigma_d(I)]
   $$
   이다.
2. (항등원인 류와 주 아이디얼 정역) $[I] = [\mathcal{O}_d]$인 것은 정확히 $I$가 주 아이디얼일 때이다. 따라서 $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$, 곧 $\operatorname{Cl}_d$의 원소가 하나뿐인 것은 정확히 $\mathcal{O}_d$의 모든 아이디얼이 주 아이디얼일 때, 곧 $\mathcal{O}_d$가 주 아이디얼 정역일 때이다.
3. (같은 류의 판정) 다음 셋은 서로 동치이다.
   - (i) $[I] = [J]$.
   - (ii) $I \sim J$.
   - (iii) $I\,\sigma_d(J)$가 주 아이디얼이다.
4. (곱과 거듭제곱) $r$이 $0$ 이상인 정수이고 $I_1, \dots, I_r$이 모든 항이 $\mathcal{I}_d$에 드는 아이디얼의 열이면 $I_1 \cdots I_r \in \mathcal{I}_d$이고, $\operatorname{Cl}_d$에서
   $$
   [I_1 \cdots I_r] = [I_1] \cdots [I_r]
   $$
   이다. 오른쪽은 $j$번째 항이 $[I_j]$인 $\operatorname{Cl}_d$의 원소의 열의 곱이다($r = 0$이면 양쪽이 $[\mathcal{O}_d]$이다). 특히 $0$ 이상인 정수 $k$에 대하여 $I^k \in \mathcal{I}_d$이고 $[I^k] = [I]^k$이다.
5. (원소 배) $\gamma \in \mathcal{O}_d$이고 $\gamma \ne 0$이면 $[\gamma I] = [I]$이다.
:::

:::english
$\iota$, the convention of writing rationals in complex position and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Ideals and principal ideals $\alpha\mathcal{O}_d$ are as in the entry on ideals, the product $IJ$ of two ideals is as in the entry on products of ideals, and products $I_1 \cdots I_r$ of sequences of ideals and powers $I^k$ are as in the entry on finite products and powers of ideals. The norm $[\mathcal{O}_d : I]$ of an ideal is as in the entry on the norm of an ideal, the conjugate ideal $\sigma_d(I)$ is as in the entry on conjugate ideals, and $\gamma I = \{\gamma x : x \in I\}$ is as in the entry on ideals generated by two elements. $\mathcal{I}_d$ and the relation $\sim$ are as in the entry on equivalence of ideals. Equivalence classes and quotient sets are as in the entries on equivalence classes and on operations on equivalence classes; groups, abelian groups, identity elements and inverses $x^{-1}$ are as in the entry on groups, powers $x^k$ in a group as in the entry on powers in a group, and products of sequences of group elements as in the entry on finite products in a group. Principal ideal domains have their usual meaning.

**Setting.** $d$ is a squarefree integer different from $1$, and all ideals are ideals of $\mathcal{O}_d$.

**Definition.** By (1) of the entry on equivalence of ideals, $\sim$ is an equivalence relation on $\mathcal{I}_d$. An element of the quotient set
$$
\operatorname{Cl}_d = \mathcal{I}_d/{\sim}
$$
is called an **ideal class** of $\mathcal{O}_d$, and the equivalence class of $I \in \mathcal{I}_d$ is written $[I]$. The symbol $[I]$ is different from the norm $[\mathcal{O}_d : I]$ of an ideal and from coordinate vectors; only a single ideal is ever written inside the brackets. By (3) of the entry on equivalence of ideals, the product of ideals is a binary operation on $\mathcal{I}_d$ compatible with $\sim$, so by (2) of the entry on operations on equivalence classes there is exactly one binary operation on $\operatorname{Cl}_d$ with
$$
[I]\,[J] = [IJ]
$$
for all $I, J \in \mathcal{I}_d$. The set $\operatorname{Cl}_d$ with this operation is called the **ideal class group** of $\mathcal{O}_d$.

The following hold. Below, $I$ and $J$ are elements of $\mathcal{I}_d$.

1. (Abelian group) $\operatorname{Cl}_d$ is an abelian group with identity $[\mathcal{O}_d]$. We have $\sigma_d(I) \in \mathcal{I}_d$, and the inverse of $[I]$ is $[\sigma_d(I)]$; that is,
   $$
   [I]^{-1} = [\sigma_d(I)].
   $$
2. (The identity class and principal ideal domains) $[I] = [\mathcal{O}_d]$ if and only if $I$ is a principal ideal. Hence $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$, that is, $\operatorname{Cl}_d$ has only one element, if and only if every ideal of $\mathcal{O}_d$ is principal, that is, if and only if $\mathcal{O}_d$ is a principal ideal domain.
3. (Criterion for the same class) The following three are equivalent.
   - (i) $[I] = [J]$.
   - (ii) $I \sim J$.
   - (iii) $I\,\sigma_d(J)$ is a principal ideal.
4. (Products and powers) If $r$ is an integer with $r \ge 0$ and $I_1, \dots, I_r$ is a sequence of ideals all of whose terms lie in $\mathcal{I}_d$, then $I_1 \cdots I_r \in \mathcal{I}_d$ and, in $\operatorname{Cl}_d$,
   $$
   [I_1 \cdots I_r] = [I_1] \cdots [I_r].
   $$
   The right side is the product of the sequence of elements of $\operatorname{Cl}_d$ whose $j$th term is $[I_j]$ (if $r = 0$, both sides are $[\mathcal{O}_d]$). In particular, for every integer $k \ge 0$ we have $I^k \in \mathcal{I}_d$ and $[I^k] = [I]^k$.
5. (Multiples by elements) If $\gamma \in \mathcal{O}_d$ and $\gamma \ne 0$, then $[\gamma I] = [I]$.
:::

## 직관

아이디얼끼리는 곱할 수 있지만 나눌 수는 없습니다. $\mathcal{I}_d$에서 $IJ = \mathcal{O}_d$이면 노름의 곱셈성에 의해 $[\mathcal{O}_d : I]\,[\mathcal{O}_d : J] = 1$이므로 $I = \mathcal{O}_d$이고, 따라서 $\mathcal{O}_d$가 아닌 아이디얼에는 곱해서 $\mathcal{O}_d$가 되는 짝이 없습니다. 그런데 "수를 곱해서 같아지는 것"을 같게 보면 사정이 달라집니다. 켤레 아이디얼과의 곱 $I\,\sigma_d(I)$는 $\mathcal{O}_d$가 아니라 $\iota(n)\mathcal{O}_d$이지만, 주 아이디얼은 모두 $\mathcal{O}_d$와 같게 보므로 류에서는 $[I][\sigma_d(I)]$가 항등원이 됩니다. 그래서 역원을 가진 군이 생깁니다.

류군은 "주 아이디얼이 아닌 것이 얼마나 있는가"를 재는 군입니다. 모든 아이디얼이 주 아이디얼이면 모든 류가 $[\mathcal{O}_d]$ 하나로 뭉쳐 원소가 하나뿐인 군이 되고, 거꾸로도 그렇습니다. 원소가 많을수록 주 아이디얼에서 먼 아이디얼이 많다는 뜻입니다.

(3)은 두 아이디얼이 같은 류에 드는지를 아이디얼 하나가 주 아이디얼인지의 질문으로 바꿉니다. $[J]$의 역원이 $[\sigma_d(J)]$이므로 $[I] = [J]$는 $[I][J]^{-1} = [I\sigma_d(J)]$가 항등원이라는 것과 같습니다. 주 아이디얼인지는 노름이 맞는 원소가 있는지로 따질 수 있으므로, 이 판정은 계산에 쓰기 좋습니다.

## 증명

:::idea
결합법칙, 교환법칙, 항등원은 아이디얼의 곱에서 몫집합으로 그대로 내려온다. $\mathcal{I}_d$는 곱에 대해 군이 아니므로 역원은 내려오지 않고, 켤레 아이디얼과의 곱이 주 아이디얼이라는 것으로 직접 보인다. 나머지는 "주 아이디얼 = $\mathcal{O}_d$와 동치"를 쓴다.
:::

:::hint
$[I][\sigma_d(I)] = [I\sigma_d(I)]$이고, $I\sigma_d(I)$는 자연수로 생성한 주 아이디얼이다. (3)에서는 $[J]^{-1} = [\sigma_d(J)]$를 양쪽에 곱해 보라.
:::

:::proof
**쓰는 사실.** 줄여서 "동치의 (n)"은 [[ideal-class-relation|아이디얼의 동치]]의 (n)이다. "같은 동치류"는 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]으로, $I, J \in \mathcal{I}_d$에 대하여 $[I] = [J]$인 것은 정확히 $I \sim J$일 때라는 것이다. "연산의 (4)"는 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (4)의 (i), (ii)이다.

**(1)** 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]]의 (4)의 (i), (iii)에 의해 교환법칙과 결합법칙을 만족하고, (4)의 (iv)와 (i)에 의해 모든 아이디얼 $I$에서 $I\mathcal{O}_d = I = \mathcal{O}_d I$이다. $\mathcal{O}_d \ne \{0\}$이므로 $\mathcal{O}_d \in \mathcal{I}_d$이고, 따라서 $\mathcal{O}_d$는 $\mathcal{I}_d$ 위의 곱의 항등원이다. 연산의 (4)의 (i), (ii)에 의해 $\operatorname{Cl}_d$의 연산은 결합법칙과 교환법칙을 만족하고 $[\mathcal{O}_d]$가 항등원이다.

역원: $I \in \mathcal{I}_d$이면 [[conjugate-ideal|켤레 아이디얼]]의 (1)에 의해 $\sigma_d(I)$는 아이디얼이고 $\{0\}$이 아니므로 $\sigma_d(I) \in \mathcal{I}_d$이다. $n = [\mathcal{O}_d : I]$로 두면 [[product-with-conjugate-ideal|켤레 아이디얼과의 곱]]의 (1)에 의해 $I\,\sigma_d(I) = \iota(n)\mathcal{O}_d$이고, 이것은 주 아이디얼이므로 동치의 (2)에 의해 $I\,\sigma_d(I) \sim \mathcal{O}_d$이다. 같은 동치류에 의해
$$
[I]\,[\sigma_d(I)] = [I\,\sigma_d(I)] = [\mathcal{O}_d]
$$
이고, 교환법칙에 의해 $[\sigma_d(I)]\,[I] = [\mathcal{O}_d]$이다. $\operatorname{Cl}_d$의 모든 원소는 어떤 $I \in \mathcal{I}_d$에 대한 $[I]$이므로 모든 원소에 역원이 있다. 따라서 $\operatorname{Cl}_d$는 아벨군이고, 역원이 하나뿐이므로 $[I]^{-1} = [\sigma_d(I)]$이다.

**(2)** 같은 동치류에 의해 $[I] = [\mathcal{O}_d]$인 것은 정확히 $I \sim \mathcal{O}_d$일 때이고, 동치의 (2)에 의해 이것은 정확히 $I$가 주 아이디얼일 때이다.

$\mathcal{O}_d$의 모든 아이디얼이 주 아이디얼이라 하자. $\operatorname{Cl}_d$의 원소는 어떤 $I \in \mathcal{I}_d$에 대한 $[I]$이고, $I$가 주 아이디얼이므로 $[I] = [\mathcal{O}_d]$이다. 따라서 $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$이다. 거꾸로 $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$이고 $I$가 아이디얼이라 하자. $I = \{0\}$이면 $I = 0 \cdot \mathcal{O}_d$는 주 아이디얼이다. $I \ne \{0\}$이면 $I \in \mathcal{I}_d$이고 $[I] \in \operatorname{Cl}_d$이므로 $[I] = [\mathcal{O}_d]$이고, 앞 문단에 의해 $I$는 주 아이디얼이다.

[[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 정역이므로, 주 아이디얼 정역의 정의에 의해 $\mathcal{O}_d$의 모든 아이디얼이 주 아이디얼인 것은 정확히 $\mathcal{O}_d$가 주 아이디얼 정역일 때이다.

**(3)** (i)과 (ii)가 동치인 것은 같은 동치류이다.

(i) ⇒ (iii): (1)에 의해 $\sigma_d(J) \in \mathcal{I}_d$이고 $[\sigma_d(J)] = [J]^{-1}$이다. $[I] = [J]$이면
$$
\begin{aligned}
[I\,\sigma_d(J)] &= [I]\,[\sigma_d(J)] \\
&= [J]\,[J]^{-1} = [\mathcal{O}_d]
\end{aligned}
$$
이고, (2)에 의해 $I\,\sigma_d(J)$는 주 아이디얼이다.

(iii) ⇒ (i): 동치의 (3)에 의해 $I\,\sigma_d(J) \in \mathcal{I}_d$이고, 주 아이디얼이므로 (2)에 의해 $[I\,\sigma_d(J)] = [\mathcal{O}_d]$이다. 군의 계산으로
$$
\begin{aligned}
[I] &= [I]\,\bigl([\sigma_d(J)]\,[J]\bigr) \\
&= [I\,\sigma_d(J)]\,[J] \\
&= [\mathcal{O}_d]\,[J] = [J]
\end{aligned}
$$
이다. 첫 등식은 $[\sigma_d(J)][J] = [\mathcal{O}_d]$가 항등원이라는 것이고, 둘째 등식은 결합법칙과 류의 곱의 정의이다.

**(4)** $r$에 대한 귀납법으로 보인다. $r = 0$이면 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 정의에 의해 빈 곱은 $\mathcal{O}_d \in \mathcal{I}_d$이고, [[finite-product-in-a-group|군의 유한 곱]]의 정의에 의해 빈 곱은 항등원 $[\mathcal{O}_d]$이므로 양쪽이 같다. 길이 $r$인 열에서 성립한다고 하고 길이 $r + 1$인 열 $I_1, \dots, I_{r+1}$을 보자. 아이디얼의 유한 곱의 (2)에 의해 $I_1 \cdots I_{r+1} = (I_1 \cdots I_r)\,I_{r+1}$이고, 귀납 가정에 의해 $I_1 \cdots I_r \in \mathcal{I}_d$이므로 동치의 (3)에 의해 $I_1 \cdots I_{r+1} \in \mathcal{I}_d$이다. 류의 곱의 정의, 귀납 가정, 군의 유한 곱의 (2)에 의해
$$
\begin{aligned}
[I_1 \cdots I_{r+1}] &= [I_1 \cdots I_r]\,[I_{r+1}] \\
&= \bigl([I_1] \cdots [I_r]\bigr)\,[I_{r+1}] \\
&= [I_1] \cdots [I_{r+1}]
\end{aligned}
$$
이다. 거듭제곱: $I^k$는 모든 항이 $I$인 길이 $k$인 열의 곱이므로 방금 보인 것에 의해 $I^k \in \mathcal{I}_d$이고 $[I^k]$는 모든 항이 $[I]$인 길이 $k$인 열의 곱이며, 군의 유한 곱의 (6)에 의해 그 곱은 $[I]^k$이다.

**(5)** 동치의 (4)에 의해 $\gamma I \in \mathcal{I}_d$이고 $\gamma I \sim I$이므로, 같은 동치류에 의해 $[\gamma I] = [I]$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 위수가 2 인 류]
$d = -5$에서 [[ideal-norm-examples|아이디얼의 노름의 예]]의 $P$ = 아이디얼 $(2, 1 + \sqrt{-5})$와 $Q$ = 아이디얼 $(3, 1 + \sqrt{-5})$를 봅시다. 그 항목의 (2)에 의해 $P$는 주 아이디얼이 아니므로 (2)에 의해 $[P] \ne [\mathcal{O}_{-5}]$입니다. 그 항목의 (4)에 의해 $P^2 = \iota(2)\mathcal{O}_{-5}$는 주 아이디얼이므로
$$
[P]^2 = [P^2] = [\mathcal{O}_{-5}]
$$
입니다. 따라서 $[P]$는 항등원이 아니면서 제곱이 항등원인 원소이고, $[P]^{-1} = [P]$입니다. (1)에 의해 $[P]^{-1} = [\sigma_{-5}(P)]$이기도 한데, 그 항목의 (1)에 의해 $\sigma_{-5}(P) = P$이므로 맞습니다.

같은 항목의 (4)에 의해 $P\,\sigma_{-5}(Q) = (1 - \sqrt{-5})\mathcal{O}_{-5}$는 주 아이디얼이므로, (3)에 의해 $[P] = [Q]$입니다.
:::

:::counterexample[d = −23 에서 켤레 아이디얼과 다른 류에 드는 아이디얼]
$[\sigma_d(I)]$는 $[I]$의 역원이지만 $[I]$ 자신과 같다고는 할 수 없습니다. $d = -23 \equiv 1 \pmod 4$이면 $k = -6$이고, $\theta = \frac{1 + \sqrt{-23}}{2}$로 두면 좌표가 $(m, n)$인 원소의 노름은 $m^2 + mn + 6n^2$입니다. $\operatorname{Nm}_{-23}(\theta) = 6$은 $2$의 배수이므로 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(2, 0, 1)$인 아이디얼 $I$가 있고, [[conjugate-ideal|켤레 아이디얼]]의 (4)에 의해 $\sigma_{-23}(I)$의 표준 기저는 $(2, 1, 1)$이므로 $\sigma_{-23}(I) \ne I$입니다.

(3)에 의해 $[I] = [\sigma_{-23}(I)]$인 것은 정확히 $I\,\sigma_{-23}(\sigma_{-23}(I)) = I^2$이 주 아이디얼일 때입니다. 노름의 곱셈성에 의해 $[\mathcal{O}_{-23} : I^2] = 4$이므로, $I^2 = \alpha\mathcal{O}_{-23}$이면 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{-23}(\alpha)| = 4$입니다. $4(m^2 + mn + 6n^2) = (2m + n)^2 + 23n^2$이므로 $m^2 + mn + 6n^2 = 4$이면 $23n^2 \le 16$에서 $n = 0$이고 $m = \pm 2$, 곧 $\alpha = \pm 2$입니다. 그러면 $I^2 = \iota(2)\mathcal{O}_{-23}$인데, [[product-with-conjugate-ideal|켤레 아이디얼과의 곱]]의 (1)에 의해 $I\,\sigma_{-23}(I) = \iota(2)\mathcal{O}_{-23}$이기도 하므로 $II = I\,\sigma_{-23}(I)$이고, [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (1)의 (ii)에 의해 $I = \sigma_{-23}(I)$가 되어 어긋납니다. 따라서 $I^2$은 주 아이디얼이 아니고 $[I] \ne [\sigma_{-23}(I)]$입니다.
:::

## 확인 질문

:::check[I 가 주 아이디얼이 아닐 때 I 와 σ_d(I) 의 곱은 주 아이디얼인가?]
그렇습니다. 켤레 아이디얼과의 곱의 (1)에 의해 $I\,\sigma_d(I) = \iota(n)\mathcal{O}_d$($n = [\mathcal{O}_d : I]$)는 언제나 주 아이디얼입니다. 이것이 (1)에서 $[\sigma_d(I)]$가 $[I]$의 역원이 되는 까닭이고, $I$가 주 아이디얼인지와 상관이 없습니다. 위의 $d = -5$의 $P$에서는 $P\,\sigma_{-5}(P) = P^2 = \iota(2)\mathcal{O}_{-5}$입니다.
:::

:::check[d = −5 에서 Q 와 σ₋₅(Q) 는 같은 류에 드는가?]
듭니다. 위의 예에서 $[Q] = [P]$이고 $[P]^2 = [\mathcal{O}_{-5}]$이므로 $[Q]^{-1} = [P]^{-1} = [P] = [Q]$이고, (1)에 의해 $[\sigma_{-5}(Q)] = [Q]^{-1} = [Q]$입니다. (3)으로 보면 $Q\,\sigma_{-5}(\sigma_{-5}(Q)) = Q^2$이 주 아이디얼이라는 뜻이고, 실제로 $Q^2 = \bigl(2 - \sqrt{-5}\bigr)\mathcal{O}_{-5}$입니다. 위의 반례처럼 이런 일이 늘 일어나지는 않습니다.
:::
