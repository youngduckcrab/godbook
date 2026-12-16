---
title: 분해체의 중간체는 유한 개
title_en: A Splitting Field Has Finitely Many Intermediate Fields
aliases: [중간체의 유한성, 중간체의 개수, 분해체의 중간체, finitely many intermediate fields, finiteness of intermediate fields]
kind: theorem
field: field-theory
msc: ["12F10"]
level: undergrad
summary: "갈루아 기본정리의 설정에서 중간체 전체의 집합은 유한집합이고 그 원소의 개수는 2^[E:F] 이하이다. 중간체 L 아래의 중간체와 위의 중간체도 유한 개이고, 위의 것은 2^[E:L] 개 이하이다. 표수 0 인 체 위의 분해체와 ℂ 안의 분해체는 이 설정을 만족한다."
proof: full
requires: [set, power-set, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, divisibility, group, subgroup, ring, field, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, subfield, rational-numbers-field, square-root-exists, real-number-arithmetic, extension-field, simple-algebraic-extension, finite-extension-is-algebraic, field-extension-examples, splitting-field, separable-polynomial, splitting-fields-in-complex-numbers, automorphism-group-of-extension, fixed-field, order-of-galois-group, fundamental-theorem-of-galois-theory, galois-group-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "23.2절 The Fundamental Theorem, Example 23.21 과 Figure 23.22 (pp.299–300), Theorem 23.23 (p.300), Example 23.25 와 Figure 23.26 (pp.301–302); 21.5절 연습문제 4 (p.276)"
    checked: original
    note: "(1)의 증명이 쓰는 전단사는 출처 Theorem 23.23 (1)(p.300)의 대응, 곧 K 에 G(E/K) 를 대응시키는 사상이 'a bijection of subfields K of E containing F with the subgroups of G(E/F)' 라는 것이다. 출처는 이 정리를 표수 0 이거나 유한인 체 위의 유한 정규 확대에서 진술하고, 이 항목은 다항식환과 체 강의의 기본정리의 설정(분해체이고 모닉 기약 인수마다 근이 서로 다르다)에서 쓴다. 출처 Example 23.25(pp.301–302)는 x⁴ − 2 의 분해체 Q(⁴√2, i) 에 포함된 Q 의 확대의 격자를 Figure 23.26(a)(p.302)로 그리고 갈루아 군의 부분군의 격자와 견준다. 출처 Example 23.21 과 Figure 23.22(pp.299–300)는 Q(√3, √5) 의 부분체 Q, Q(√3), Q(√5), Q(√15), Q(√3, √5) 다섯을 갈루아 군 {id, σ, τ, µ} 의 부분군 다섯과 견준다. 예시 '$\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$의 중간체는 $5$개'는 같은 발상이다. 21.5절 연습문제 4(p.276)는 Q(⁴√3, i) 의 Q 위의 차수가 2 와 4 인 부분체를 모두 찾게 하는, 중간체를 늘어놓는 같은 종류의 물음이다."
  - ref: stacks-project-fields
    loc: "Primitive elements 절, Lemma 030N, fields.tex:2300–2352"
    checked: original
    note: "출처 Lemma 030N 은 유한 확대 E/F 에서 '(1) E/F has a primitive element' 와 '(2) there are finitely many subextensions E/K/F' 가 동치라고 진술하고, (1) ⇒ (2) 를, 중간체 K 위의 원시원 α 의 최소다항식 Q 의 계수가 K 를 생성하고 Q 는 α 의 F 위의 최소다항식 P 의 모닉 인수이므로 가능성이 유한 개라는 것으로 보인다(2311–2322). 그 증명은 'at most finitely many' 라고 말하고 개수의 상한을 수로 적지 않는다. 이 항목은 반대 순서로, 갈루아 대응과 부분군의 개수로 유한성을 먼저 얻는다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/FieldTheory/PrimitiveElement.lean:304 (finite_intermediateField_of_exists_primitive_element), :332 (exists_primitive_element_iff_finite_intermediateField)"
    checked: original
    note: "출처 :304 의 정리는 대수적 확대에서 원시원이 있으면 중간체가 유한 개라는 것이고, 그 증명은 원시원의 F 위의 최소다항식의 모닉 인수가 유한 개라는 것으로 Stacks Lemma 030N 의 (1) ⇒ (2) 와 같은 길이다. :332 는 '대수적이고 원시원이 있다' 와 '중간체가 유한 개이다' 가 동치라는 것이고, Stacks 030N 의 (1)과 (2)의 동치라는 표시가 붙어 있다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 부분체, 확대체, 유한 확대, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 표수 $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, 분해체는 [[splitting-field|분해체]]의 것이며, 모닉 기약 인수와 "근이 서로 다르다"는 [[separable-polynomial|근이 서로 다른 다항식]]의 것이다. 설정, $G = \operatorname{Aut}(E/F)$, 중간체 전체의 집합 $\mathcal{K}$와 부분군 전체의 집합 $\mathcal{G}$는 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 것이고, 중간체는 [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이고, 멱집합 $\mathscr{P}(A)$는 [[power-set|멱집합]]의 것이다.

$E$, $F$, $f$가 갈루아 이론의 기본정리의 설정을 만족하고 $G$, $\mathcal{K}$, $\mathcal{G}$가 그 설정의 것이라 하자.

1. (유한성과 상한) $\mathcal{G}$와 $\mathcal{K}$는 유한집합이고
   $$
   |\mathcal{K}| = |\mathcal{G}| \le 2^{[E : F]}
   $$
   이다.
2. (아래의 중간체와 위의 중간체) $L \in \mathcal{K}$라 하자.
   - (i) $\{K \in \mathcal{K} : K \subseteq L\}$은 유한집합이고 원소의 개수는 $|\mathcal{K}|$ 이하이다. 이 집합은 체 $L$의 부분체 $K$ 가운데 $F \subseteq K$인 것 전체의 집합과 같다.
   - (ii) $\{K \in \mathcal{K} : L \subseteq K\}$는 유한집합이고 원소의 개수는 $|\mathcal{K}|$ 이하이다.
3. (중간체를 밑체로) $L \in \mathcal{K}$이면 $E$, $L$, $f$도 기본정리의 설정을 만족한다. 그 설정의 중간체 전체의 집합, 곧 $E$의 부분체 $K$ 가운데 $L \subseteq K$인 것 전체의 집합은 (2)의 (ii)의 집합과 같고, 그 원소의 개수는 $2^{[E : L]}$ 이하이다.
4. (설정을 만족하는 경우)
   - (i) (표수 $0$) $E$가 체이고 $F$가 $E$의 부분체이며 $\operatorname{char} F = 0$이고, $f \in F[X]$가 영다항식이 아니며 $\deg f \ge 1$이고 $E$가 $F$ 위에서 $f$의 분해체이면, $E$, $F$, $f$는 기본정리의 설정을 만족한다.
   - (ii) ($\mathbb{C}$ 안의 분해체) $F$가 $\mathbb{C}$의 부분체이고 $f$, $R$, $F(R)$이 [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (3)의 것이면, $F(R)$, $F$, $f$는 기본정리의 설정을 만족한다.
:::

:::english
Fields are as in "Units and Fields", and subfields, extension fields, finite extensions and the degree $[E : F]$ are as in the entries on subfields and extension fields. The characteristic $\operatorname{char} F$ is as in the entry on the characteristic of a ring, splitting fields are as in the entry on splitting fields, and monic irreducible factors and "has distinct roots" are as in the entry on polynomials with distinct roots. The setting, $G = \operatorname{Aut}(E/F)$, the set $\mathcal{K}$ of all intermediate fields and the set $\mathcal{G}$ of all subgroups are as in the fundamental theorem of Galois theory, and intermediate fields are as in the entry on the order of the Galois group of a splitting field. Finite sets and the number of elements $|A|$ are as in the entries on finite sets and the number of elements, and the power set $\mathscr{P}(A)$ is as in the entry on power sets.

Let $E$, $F$, $f$ satisfy the setting of the fundamental theorem of Galois theory, and let $G$, $\mathcal{K}$, $\mathcal{G}$ be as in that setting.

1. (Finiteness and a bound) $\mathcal{G}$ and $\mathcal{K}$ are finite sets and
   $$
   |\mathcal{K}| = |\mathcal{G}| \le 2^{[E : F]}.
   $$
2. (Intermediate fields below and above) Let $L \in \mathcal{K}$.
   - (i) $\{K \in \mathcal{K} : K \subseteq L\}$ is a finite set with at most $|\mathcal{K}|$ elements. This set equals the set of all subfields $K$ of the field $L$ with $F \subseteq K$.
   - (ii) $\{K \in \mathcal{K} : L \subseteq K\}$ is a finite set with at most $|\mathcal{K}|$ elements.
3. (An intermediate field as the base field) If $L \in \mathcal{K}$, then $E$, $L$, $f$ also satisfy the setting of the fundamental theorem. The set of all intermediate fields of that setting, namely the set of all subfields $K$ of $E$ with $L \subseteq K$, equals the set in (2)(ii), and it has at most $2^{[E : L]}$ elements.
4. (Cases satisfying the setting)
   - (i) (Characteristic $0$) If $E$ is a field, $F$ is a subfield of $E$ with $\operatorname{char} F = 0$, $f \in F[X]$ is nonzero with $\deg f \ge 1$, and $E$ is a splitting field of $f$ over $F$, then $E$, $F$, $f$ satisfy the setting of the fundamental theorem.
   - (ii) (Splitting fields inside $\mathbb{C}$) If $F$ is a subfield of $\mathbb{C}$ and $f$, $R$, $F(R)$ are as in (3) of the entry on splitting fields inside the complex numbers, then $F(R)$, $F$, $f$ satisfy the setting of the fundamental theorem.
:::

## 직관

$E$와 $F$ 사이의 체는 처음 보기에 얼마든지 많을 수 있을 것 같습니다. 하지만 갈루아 이론의 기본정리는 중간체를 갈루아 군 $G$의 부분군과 하나씩 짝지어 줍니다. $G$는 원소가 $[E : F]$개인 유한군이고, 유한집합의 부분집합은 많아야 $2^{[E : F]}$개이므로 부분군도 그보다 많을 수 없습니다. 그래서 중간체도 그만큼을 넘지 못합니다.

이 상한은 넉넉한 어림입니다. 아래 예시의 $\mathbb{Q}(\sqrt{2}, \sqrt{5})$는 $[E : \mathbb{Q}] = 4$여서 상한이 $16$이지만 실제 중간체는 $5$개입니다. 부분군이 아닌 부분집합까지 모두 세었기 때문입니다. 이 단원에서 쓰는 것은 정확한 개수가 아니라 "유한 개"라는 사실입니다.

(2)와 (3)은 중간체 $L$을 하나 정했을 때, $L$ 아래에 있는 체와 $L$ 위에 있는 체도 유한 개라는 것입니다. 아래의 것은 $\mathcal{K}$의 부분집합이어서 바로 나오고, 위의 것은 $L$을 새 밑체로 삼아도 설정이 그대로 성립한다는 데서 나옵니다.

## 증명

:::idea
기본정리의 대응 $\mathcal{K} \to \mathcal{G}$가 전단사이고, $\mathcal{G}$는 원소가 $[E : F]$개인 집합의 멱집합의 부분집합이다. (2)는 $\mathcal{K}$의 부분집합이라는 것으로, (3)은 중간체 위에서도 설정이 성립한다는 것과 (1)로, (4)는 앞 강의의 두 항목으로 얻는다.
:::

:::proof
**1.** [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 (3)에 의해 $G$는 유한군이고 $|G| = [E : F]$이다. [[number-of-functions|함수의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(G)$는 유한집합이고 $|\mathscr{P}(G)| = 2^{[E : F]}$이다. $\mathcal{G} \subseteq \mathscr{P}(G)$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathcal{G}$는 유한집합이고 $|\mathcal{G}| \le 2^{[E : F]}$이다.

기본정리의 (1)에 의해 각 $H \in \mathcal{G}$에 $E^H$를 대응시키는 함수 $\mathcal{G} \to \mathcal{K}$는 전단사이다. $\mathcal{G}$가 원소를 $|\mathcal{G}|$개 가지므로 [[finite-set|유한집합]]의 (F4)에 의해 $\mathcal{K}$도 원소를 $|\mathcal{G}|$개 갖는다. 따라서 $\mathcal{K}$는 유한집합이고 $|\mathcal{K}| = |\mathcal{G}|$이다.

**2.** 두 집합은 모두 $\mathcal{K}$의 부분집합이므로, (1)과 유한집합의 부분집합의 (1)에 의해 유한집합이고 원소의 개수는 $|\mathcal{K}|$ 이하이다.

(i)의 둘째 문장을 보이자. $K \in \mathcal{K}$이고 $K \subseteq L$이면 $K$는 $E$의 부분체이고 $K \subseteq L$이므로, [[subfield|부분체]]의 (5)의 (i)에 의해 $K$는 체 $L$의 부분체이고 $F \subseteq K$이다. 거꾸로 $K$가 체 $L$의 부분체이고 $F \subseteq K$이면, $K \subseteq L \subseteq E$이고 같은 (5)의 (i)에 의해 $K$는 $E$의 부분체이므로 $K \in \mathscr{P}(E)$이고 $K \in \mathcal{K}$, $K \subseteq L$이다.

**3.** [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (2)에 의해 $E$는 $L$ 위에서도 $f$의 분해체이고 $f$의 $L$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다. $L$은 $E$의 부분체이고, $F \subseteq L$이므로 $f \in F[X] \subseteq L[X]$는 $L[X]$의 원소로 보아도 영다항식이 아니고 차수가 $\deg f \ge 1$이다([[subfield|부분체]]의 (3)의 (iv)). 따라서 $E$, $L$, $f$는 기본정리의 설정을 만족한다.

그 설정의 중간체 전체의 집합은 $\{K \in \mathscr{P}(E) : K \text{는 } E \text{의 부분체이고 } L \subseteq K\}$이다. 그런 $K$는 $F \subseteq L \subseteq K$이므로 $K \in \mathcal{K}$이고 $L \subseteq K$이다. 거꾸로 $K \in \mathcal{K}$이고 $L \subseteq K$이면 $K$는 이 집합의 원소이다. 따라서 두 집합은 같다. (1)을 $E$, $L$, $f$에 쓰면 이 집합의 원소의 개수는 $2^{[E : L]}$ 이하이다.

**4.** (i) $E$가 $F$ 위에서 $f$의 분해체이므로 $f$는 $E$에서 분해되고, $f$는 영다항식이 아니며 $\deg f \ge 1$이다. 따라서 $F$, $E$, $f$는 [[separable-polynomial|근이 서로 다른 다항식]]의 (3)의 설정을 만족하고, $\operatorname{char} F = 0$이므로 그 (5)에 의해 $f$의 $F$ 위의 모닉 기약 인수마다 $E$에서 근이 서로 다르다. 이것으로 기본정리의 설정의 조건이 모두 성립한다.

(ii) [[splitting-fields-in-complex-numbers|복소수 안의 분해체]]의 (3)의 (ii)에 의해 $F(R)$은 $\mathbb{C}$의 부분체이고 $F \subseteq F(R)$이므로, 부분체의 (5)의 (i)에 의해 $F$는 체 $F(R)$의 부분체이다. 같은 (3)의 (iii)에 의해 $F(R)$은 $F$ 위에서 $f$의 분해체이고, (iv)에 의해 $f$의 $F$ 위의 모닉 기약 인수마다 $F(R)$에서 근이 서로 다르다. $f$는 영다항식이 아니고 $\deg f \ge 1$이다. 따라서 $F(R)$, $F$, $f$는 기본정리의 설정을 만족한다.
:::

## 예시와 반례

:::example[$\mathbb{Q}(\sqrt{2}, \sqrt{5})$의 중간체는 $5$개]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$와 $f = (X^2 - 2)(X^2 - 5)$는 [[galois-group-examples|갈루아 군의 예]]의 설정의 것입니다. 그 (1)에 의해 $E$는 $\mathbb{Q}$ 위에서 $f$의 분해체입니다. [[characteristic-of-a-ring|환의 표수]]의 (4)에 의해 $\operatorname{char} \mathbb{R} = 0$이고, $\mathbb{Q}$는 $1$을 포함하는 $\mathbb{R}$의 부분환이므로 같은 항목의 (5)의 (iii)에 의해 $\operatorname{char} \mathbb{Q} = 0$입니다. $E$는 $\mathbb{R}$의 부분체이고 $\mathbb{Q} \subseteq E$이므로 [[subfield|부분체]]의 (5)의 (i)에 의해 $\mathbb{Q}$는 $E$의 부분체입니다. 따라서 (4)의 (i)에 의해 $E$, $\mathbb{Q}$, $f$는 기본정리의 설정을 만족합니다.

[[field-extension-examples|체의 확대의 예]]의 (2)에 의해 $[E : \mathbb{Q}] = 4$이므로 (1)의 상한은 $2^4 = 16$입니다. 실제로는 갈루아 군의 예의 (4)에 의해 중간체는 정확히 다섯 개 $E$, $\mathbb{Q}(\sqrt{5})$, $\mathbb{Q}(\sqrt{2})$, $\mathbb{Q}(\sqrt{10})$, $\mathbb{Q}$이고, 같은 항목의 (3)에 의해 부분군도 정확히 다섯 개입니다. 이것은 (1)의 $|\mathcal{K}| = |\mathcal{G}| = 5 \le 16$과 맞습니다.
:::

:::example[중간체 $\mathbb{Q}(\sqrt{2})$ 아래와 위]
위 예시의 $E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$에서 $L = \mathbb{Q}(\sqrt{2})$로 둡시다. 다섯 중간체 가운데 $L$에 포함되는 것은 $\mathbb{Q}$와 $L$입니다. $L$을 포함하는 것은 $L$과 $E$입니다.

나머지가 해당하지 않는 까닭은 차수입니다. [[field-extension-examples|체의 확대의 예]]의 (1)에 의해 $a \in \{2, 5, 10\}$이면 $[\mathbb{Q}(\sqrt{a}) : \mathbb{Q}] = 2$이고, 그 (2)에 의해 $[E : \mathbb{Q}] = 4$입니다. $a \in \{5, 10\}$에서 $\mathbb{Q}(\sqrt{a}) \subseteq L$이면 [[extension-field|확대체]]의 (2)의 (iii)을 $L$ 안에서 써서 두 차수가 $2$로 같으므로 $\mathbb{Q}(\sqrt{a}) = L$이 되는데, 갈루아 군의 예의 (4)에 의해 다섯 중간체는 서로 다르므로 그럴 수 없습니다. 같은 까닭으로 $L \subseteq \mathbb{Q}(\sqrt{a})$도 아닙니다. $E \subseteq L$이면 $E = L$이 되어 역시 다섯이 서로 다르다는 것과 어긋납니다.

따라서 (2)의 (i)의 집합과 (ii)의 집합은 둘 다 원소가 $2$개입니다. 한편 체의 확대의 예의 (2)에 의해 $\sqrt{5}$의 $L$ 위의 최소다항식은 $X^2 - 5$이고, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (i)에 의해 $E = L(\sqrt{5})$이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[E : L] = 2$입니다. 따라서 (3)의 상한 $2^{[E : L]} = 4$는 실제 개수 $2$보다 큽니다.
:::

## 확인 질문

:::check[$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$의 부분체 가운데 $\mathbb{Q}$를 포함하는 것이 $17$개일 수 있는가?]
그럴 수 없습니다. 첫째 예시에서 본 것처럼 $E$, $\mathbb{Q}$, $f = (X^2 - 2)(X^2 - 5)$는 기본정리의 설정을 만족하고 $[E : \mathbb{Q}] = 4$이므로, 그런 부분체 전체의 집합 $\mathcal{K}$는 (1)에 의해 원소가 $2^4 = 16$개 이하입니다. 이 답은 중간체를 하나씩 찾지 않고도 나옵니다. 실제 개수 $5$는 [[galois-group-examples|갈루아 군의 예]]의 (4)가 줍니다.
:::

:::check[(1)의 상한을 얻을 때 부분군이라는 것을 썼는가?]
쓰지 않았습니다. 증명은 $\mathcal{G}$가 $\mathscr{P}(G)$의 부분집합이라는 것만 썼습니다. 그래서 상한 $2^{[E : F]}$에는 부분군이 아닌 부분집합, 예를 들어 공집합도 세어져 있습니다. [[group|군]]에는 항등원이 있어야 하므로 공집합은 군이 아니고, 따라서 [[subgroup|부분군]]이 아닙니다. 따라서 $\mathcal{G} \ne \mathscr{P}(G)$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 실제로는 $|\mathcal{K}| < 2^{[E : F]}$입니다.
:::
