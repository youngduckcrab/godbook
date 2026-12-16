---
title: 원시원
title_en: Primitive Element
aliases: [원시원, 확대의 원시원, 단순 확대의 생성원, primitive element, primitive element of a field extension]
kind: definition
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "체 E 의 부분체 F 에 대하여, F 위에서 대수적이고 E = F(γ) 인 γ 를 E 의 F 위의 원시원이라 한다. 원시원이 있는 것은 E 가 F 의 단순 확대인 것과 같고, 원시원의 차수는 [E : F] 이며, 유한 확대에서는 차수가 [E : F] 인 원소가 정확히 원시원이다. 밑체를 키워도 원시원은 원시원이다."
requires: [real-number-arithmetic, ring, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, rational-numbers-field, square-root-exists, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, tower-law, finite-extension-is-algebraic, field-extension-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Theorem 23.13 앞의 primitive element 의 정의와 예 (pp.296–297); 21.1절 Extension Fields, 단순 확대의 정의 (p.262), Example 21.20 (p.266); 21.5절 연습문제 2(h) (p.276)"
    checked: original
    note: "출처는 p.297 에서 E = F(α) 인 α ∈ E 를 primitive element 라 부른다. 출처의 F(α) 는 p.262 에서 F 와 α 를 포함하는 가장 작은 체로 정의되어 α 가 대수적이 아니어도 쓰이고, 이 항목은 단순 대수적 확대의 (1)에 따라 F(γ) 를 대수적인 γ 에만 쓰므로 원시원의 정의에 '대수적' 을 넣었다. (1)의 단순 확대는 출처 p.262 의 'If E = F(α) for some α ∈ E, then E is a simple extension of F' 와 같은 말이다. (3)의 차수로 하는 판정은 출처 Example 21.20(p.266)이 [Q(√3 + √5) : Q] = 4 와 기저로 Q(√3, √5) = Q(√3 + √5) 를 보이는 것과 같은 방법이다. 예시 '$\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$의 원시원 $\\sqrt{2} + \\sqrt{5}$' 는 출처 p.297 의 Q(√3, √5) = Q(√3 + √5) 와 Example 21.20, 21.5절 연습문제 22(p.277, Q(√3, √7) = Q(√3 + √7))와 같은 발상이다. 반례 '$\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$에서 원시원이 아닌 $\\sqrt{2}$'의 둘째 문단(√2 + √5 가 Q(√2) 위의 원시원이기도 하다)은 21.5절 연습문제 2(h)(p.276)가 Q(√2 + √5) 의 Q(√5) 위의 기저와 차수를 묻는 것과 같은 대상이다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Field Extension Basics 절의 Simple and Generated Extensions 소절: Definition 'Simple Extension, Primitive Element'(def-simple-extension), source/main.ptx:19242–19251; Example(exe-sqrt2-primitive), 19253–19258; Remark, 19260–19265; Example(exe-qsqrt2sqrt3), 19282–19304; 같은 절의 앞 소절의 Example 'Degrees of Common Extensions'(exe-degrees-of-common-extensions), 19152–19158"
    checked: original
    note: "출처는 L = F(α) 인 α ∈ L 을 그 확대의 primitive element 라 부르고(19245–19246), 원시원이 하나로 정해지지 않는다고 적는다(19262–19263). 출처의 예 exe-sqrt2-primitive 는 √2 와 b ≠ 0 인 a + b√2 가 Q(√2) 의 원시원이라는 것이고, 확인 질문 '차수가 소수인 유한 확대에서 밑체 밖의 원소는 원시원인가?' 는 그 예를 차수가 소수인 확대로 넓힌 것이다. 예시 '$\\mathbb{Q}(\\sqrt{2}, \\sqrt{5})$의 원시원 $\\sqrt{2} + \\sqrt{5}$' 는 출처 exe-qsqrt2sqrt3 의 √2 + √3 이 Q(√2, √3) 의 원시원이라는 예와 같은 발상이다. 예시 '세제곱근을 붙인 체의 원시원 $c^2$'의 체 Q(c) 는 출처 exe-degrees-of-common-extensions(19156)가 [Q[∛2] : Q] = 3 이라고 적는 체와 같은 대상이다."
  - ref: stacks-project-fields
    loc: "Primitive elements 절(section-primitive-element, 태그 09HZ), fields.tex:2293–2298"
    checked: original
    note: "출처는 유한 확대 E/F 에서 E = F(α) 인 α 를 primitive element of E over F 라 부른다. 이 항목의 이름 'E 의 F 위의 원시원' 은 이 말을 옮긴 것이다. 이 항목은 E 가 유한 확대라는 것을 정의에 두지 않고 (2)로 이끌어 낸다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 부분체, 확대체, 유한 확대, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 대수적, 원소의 $F$ 위의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 원소 하나를 붙인 체 $F(\gamma)$와 단순 확대는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 것이다.

**원시원.** $E$가 체이고 $F$가 $E$의 부분체라 하자. $\gamma \in E$가 **$E$의 $F$ 위의 원시원**(primitive element of $E$ over $F$)인 것은 정확히 $\gamma$가 $F$ 위에서 대수적이고 $E = F(\gamma)$일 때이다.

다음이 성립한다. 아래에서 $E$는 체이고 $F$는 $E$의 부분체이다.

1. (단순 확대) $E$의 $F$ 위의 원시원이 있는 것은 정확히 $E$가 $F$의 단순 확대일 때이다.
2. (차수) $\gamma$가 $E$의 $F$ 위의 원시원이면, $E$는 $F$의 유한 확대이고 $[E : F]$는 $\gamma$의 $F$ 위의 차수이다.
3. (차수로 하는 판정) $E$가 $F$의 유한 확대이고 $\gamma \in E$이면, $\gamma$는 $F$ 위에서 대수적이다. 또 $\gamma$가 $E$의 $F$ 위의 원시원인 것은 정확히 $\gamma$의 $F$ 위의 차수가 $[E : F]$일 때이다.
4. (밑체의 원소) $\gamma \in F$이면 $\gamma$는 $F$ 위에서 대수적이고 $F(\gamma) = F$이다. 따라서 $F$의 원소가 $E$의 $F$ 위의 원시원인 것은 정확히 $E = F$일 때이고, $E = F$이면 $F$의 모든 원소가 $E$의 $F$ 위의 원시원이다.
5. (밑체를 키우기) $K$가 $E$의 부분체이고 $F \subseteq K$이며 $\gamma$가 $E$의 $F$ 위의 원시원이면, $\gamma$는 $E$의 $K$ 위의 원시원이다.
:::

:::english
Fields are as in "Units and Fields", and subfields, extension fields, finite extensions and the degree $[E : F]$ are as in the entries on subfields and extension fields. Algebraic elements and the degree of an element over $F$ are as in the entry on algebraic elements and minimal polynomials, and the field $F(\gamma)$ obtained by adjoining one element and simple extensions are as in (1) of the entry on simple algebraic extensions.

**Primitive elements.** Let $E$ be a field and $F$ a subfield of $E$. An element $\gamma \in E$ is a **primitive element of $E$ over $F$** exactly when $\gamma$ is algebraic over $F$ and $E = F(\gamma)$.

The following hold. Below, $E$ is a field and $F$ is a subfield of $E$.

1. (Simple extensions) $E$ has a primitive element over $F$ exactly when $E$ is a simple extension of $F$.
2. (Degree) If $\gamma$ is a primitive element of $E$ over $F$, then $E$ is a finite extension of $F$ and $[E : F]$ is the degree of $\gamma$ over $F$.
3. (Criterion by degree) If $E$ is a finite extension of $F$ and $\gamma \in E$, then $\gamma$ is algebraic over $F$. Moreover, $\gamma$ is a primitive element of $E$ over $F$ exactly when the degree of $\gamma$ over $F$ is $[E : F]$.
4. (Elements of the base field) If $\gamma \in F$, then $\gamma$ is algebraic over $F$ and $F(\gamma) = F$. Hence an element of $F$ is a primitive element of $E$ over $F$ exactly when $E = F$, and if $E = F$, then every element of $F$ is a primitive element of $E$ over $F$.
5. (Enlarging the base field) If $K$ is a subfield of $E$ with $F \subseteq K$ and $\gamma$ is a primitive element of $E$ over $F$, then $\gamma$ is a primitive element of $E$ over $K$.
:::

## 직관

원시원은 확대체 전체를 원소 하나로 만들어 내는 "씨앗"입니다. 열쇠 하나로 건물의 모든 문이 열리듯이, $F$의 원소와 $\gamma$ 하나만으로 더하고 빼고 곱하고 나누어 $E$의 모든 원소를 얻을 수 있으면 $\gamma$가 원시원입니다. 비유의 "모든 문"은 정의의 $E = F(\gamma)$에, "열쇠 하나"는 붙이는 원소가 $\gamma$ 하나라는 것에 해당합니다.

원소를 붙인 체는 언제나 $E$ 안에 있으므로, 원시원인지는 크기만 재면 압니다. $E$가 $F$의 유한 확대이면 $F(\gamma)$는 $E$ 안의 체이고 그 차수는 $\gamma$의 차수이므로, 그 차수가 $[E : F]$에 닿을 때 정확히 $F(\gamma)$가 $E$ 전체가 됩니다((3)). 밑체 $F$의 원소를 붙이면 아무것도 늘지 않으므로, 그런 원소는 $E = F$일 때만 원시원입니다((4)).

"원시"라는 낱말은 이 사이트에서 여러 뜻으로 쓰입니다. 원시원은 체의 확대를 하나로 만드는 원소입니다. [[roots-of-unity|1 의 n제곱근]]의 원시 $n$제곱근은 1 의 $n$제곱근의 곱셈군의 생성원이고, [[primitive-root-modulo-n|법 n의 원시근]]은 법 $n$의 단원군의 생성원이 되는 정수입니다. [[primitive-polynomial|원시 다항식]]은 계수의 최대공약수가 1 인 정수 계수 다항식이고, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 원시함수는 도함수가 주어진 함수인 함수입니다. 이 다섯은 서로 다른 개념입니다.

## 증명

:::idea
(1), (2), (4), (5)는 단순 대수적 확대의 정의와 성질을 옮긴 것이고, (3)은 $F(\gamma) \subseteq E$에서 차수가 같으면 두 체가 같다는 것이다.
:::

:::proof
**1.** [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $E$가 $F$의 단순 확대인 것은 $E = F(\alpha)$인 $\alpha \in E$가 있을 때이고, $F(\alpha)$는 $F$ 위에서 대수적인 $\alpha$에 대해서만 정의된다. 따라서 그런 $\alpha$는 정의의 두 조건을 만족하는 원시원이고, 거꾸로 원시원 $\gamma$가 있으면 $E = F(\gamma)$이므로 $E$는 단순 확대이다.

**2.** 단순 대수적 확대의 (3)의 (iii)에 의해 $F(\gamma)$는 $F$의 유한 확대이고 $[F(\gamma) : F]$는 $\gamma$의 $F$ 위의 차수이다. $E = F(\gamma)$이므로 결론이 나온다.

**3.** [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)에 의해 $\gamma$는 $F$ 위에서 대수적이다. 단순 대수적 확대의 (1)에 의해 $F(\gamma)$는 $E$의 부분체이고 $F \subseteq F(\gamma)$이며, 그 (3)의 (iii)에 의해 $[F(\gamma) : F]$는 $\gamma$의 $F$ 위의 차수이다. [[extension-field|확대체]]의 (2)의 (iii)을 $K = F(\gamma)$에 쓰면 $[F(\gamma) : F] = [E : F]$인 것은 정확히 $F(\gamma) = E$일 때이다. 따라서 $\gamma$의 차수가 $[E : F]$인 것은 정확히 $E = F(\gamma)$일 때, 곧 $\gamma$가 원시원일 때이다.

**4.** $\gamma \in F$이면 $X - \gamma \in F[X]$는 영다항식이 아니고 $\gamma$를 근으로 가지므로 $\gamma$는 $F$ 위에서 대수적이다. 단순 대수적 확대의 (4)에 의해 $F(\gamma) = F$이다. 따라서 $\gamma \in F$가 원시원인 것, 곧 $E = F(\gamma)$인 것은 정확히 $E = F$일 때이다. $E = F$이면 이것은 $F$의 모든 원소에서 성립한다.

**5.** 단순 대수적 확대의 (6)에 의해 $\gamma$는 $K$ 위에서 대수적이고 $F(\gamma) \subseteq K(\gamma)$이다. $K(\gamma)$는 $E$의 부분체이므로 $E = F(\gamma) \subseteq K(\gamma) \subseteq E$이고, $E = K(\gamma)$이다.
:::

## 예시와 반례

:::example[$\mathbb{Q}(\sqrt{2}, \sqrt{5})$의 원시원 $\sqrt{2} + \sqrt{5}$]
$\mathbb{Q}$, $\sqrt{2}$, $\sqrt{5}$와 $\mathbb{R}$의 부분체 $E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$는 [[field-extension-examples|체의 확대의 예]]의 것입니다. 그 (3)에 의해 $\gamma = \sqrt{2} + \sqrt{5}$는 $\mathbb{Q}$ 위에서 대수적이고 $\mathbb{Q}(\gamma) = E$입니다. 따라서 $\gamma$는 $E$의 $\mathbb{Q}$ 위의 원시원입니다. (2)에 의해 $[E : \mathbb{Q}]$는 $\gamma$의 차수 $4$이고, 이것은 체의 확대의 예의 (2)의 $[E : \mathbb{Q}] = 4$와 맞습니다.
:::

:::example[세제곱근을 붙인 체의 원시원 $c^2$]
[[field-extension-examples|체의 확대의 예]]의 (4)에 의해 $c^3 = 2$이고 $1 < c < 2$인 실수 $c$가 있고, $E = \mathbb{Q}(c)$는 $[E : \mathbb{Q}] = 3$인 $\mathbb{R}$의 부분체입니다. $c^2 = cc \in E$이고, $E$가 $\mathbb{Q}$의 유한 확대이므로 (3)에 의해 $c^2$은 $\mathbb{Q}$ 위에서 대수적입니다.

[[real-number-arithmetic|실수의 계산 법칙]]의 결합법칙과 $c^3 = (cc)c = 2$에 의해 $(c^2)(c^2) = \bigl((cc)c\bigr)c = 2c$이므로 $c = \tfrac{1}{2}(c^2)(c^2)$입니다. [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $\mathbb{Q}(c^2)$는 $\mathbb{Q}$와 $c^2$을 포함하는 부분체이므로 $\tfrac{1}{2} \in \mathbb{Q}$와 $c^2$의 곱인 $c$를 원소로 갖고, 같은 (1)을 $c$에 쓰면 $E = \mathbb{Q}(c) \subseteq \mathbb{Q}(c^2)$입니다. 거꾸로 $c^2 \in E$이므로 같은 (1)에 의해 $\mathbb{Q}(c^2) \subseteq E$입니다. 따라서 $E = \mathbb{Q}(c^2)$이고 $c^2$은 $E$의 $\mathbb{Q}$ 위의 원시원입니다. (2)에 의해 $c^2$의 $\mathbb{Q}$ 위의 차수는 $3$입니다.
:::

:::counterexample[$\mathbb{Q}(\sqrt{2}, \sqrt{5})$에서 원시원이 아닌 $\sqrt{2}$]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$라 합시다. $\sqrt{2} \in E$이고 $\sqrt{2} \notin \mathbb{Q}$이지만, [[field-extension-examples|체의 확대의 예]]의 (1)($2$는 소수)에 의해 $\sqrt{2}$의 $\mathbb{Q}$ 위의 차수는 $2$이고, 같은 항목의 (2)에 의해 $[E : \mathbb{Q}] = 4$입니다. $2 \ne 4$이므로 (3)에 의해 $\sqrt{2}$는 $E$의 $\mathbb{Q}$ 위의 원시원이 아닙니다. 곧 밑체에 속하지 않는다는 것만으로는 원시원이 되지 않습니다.

한편 (5)를 $K = \mathbb{Q}(\sqrt{2})$에 쓰면, 위 예시의 $\sqrt{2} + \sqrt{5}$는 $E$의 $\mathbb{Q}(\sqrt{2})$ 위의 원시원이기도 합니다. 원시원인지는 밑체에 따라 달라질 수 있는 성질입니다.
:::

## 확인 질문

:::check[$E = F$일 때 $0$은 $E$의 $F$ 위의 원시원인가?]
그렇습니다. $0 \in F$이고 $E = F$이므로 (4)에 의해 $F$의 모든 원소, 특히 $0$이 원시원입니다. 실제로 $F(0) = F = E$입니다. $E \ne F$이면 (4)에 의해 $0$은 원시원이 아닙니다.
:::

:::check[차수가 소수인 유한 확대에서 밑체 밖의 원소는 원시원인가?]
그렇습니다. $E$가 $F$의 유한 확대이고 $[E : F]$가 소수이며 $\gamma \in E$, $\gamma \notin F$라 합시다. (3)에 의해 $\gamma$는 $F$ 위에서 대수적이고, [[tower-law|차수의 곱셈 공식]]의 (6)의 둘째 문장에 의해 $E = F(\gamma)$이므로 $\gamma$는 원시원입니다. 예를 들어 [[field-extension-examples|체의 확대의 예]]의 (4)의 $\mathbb{Q}(c)$는 차수가 $3$이므로 $c + 1$도 그 원시원입니다($c + 1 \in \mathbb{Q}$이면 $c = (c + 1) - 1 \in \mathbb{Q}$이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (4)에 의해 $\mathbb{Q}(c) = \mathbb{Q}$가 되어 [[extension-field|확대체]]의 (2)의 (ii)의 $[\mathbb{Q}(c) : \mathbb{Q}] = 1$이 $3$과 어긋납니다).
:::
