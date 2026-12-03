---
title: 유일 인수분해 정역
title_en: Unique Factorization Domain
aliases: [UFD, 원소의 길이, unique factorization domain, factorial domain]
kind: definition
field: ring-theory
msc: ["13F15"]
level: undergrad
summary: 0 이 아니고 가역원이 아닌 모든 원소가 기약원 분해를 갖고 같은 원소의 두 기약원 분해가 늘 본질적으로 같은 정역을 유일 인수분해 정역이라 한다. 체는 유일 인수분해 정역이고, 유일 인수분해 정역에서는 0 이 아닌 원소의 길이(가역원이면 0, 아니면 기약원 분해의 길이)가 하나로 정해지며, 곱의 길이는 길이의 합이다. 0 이 아닌 비가역원은 그것을 나누는 기약원을 갖는다.
requires: [prime-number, well-ordering-principle, ring, integral-domain, field, polynomial-ring, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, rearranging-finite-products-in-a-commutative-ring, factorization-into-irreducibles]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, unique factorization domain 의 정의와 Example 18.9 (p.228), Theorem 18.15 의 증명 (p.230)"
    checked: original
    note: "출처의 정의(p.228)는 정역 D 가 ufd 인 것을 두 조건, 곧 0 이 아니고 가역원이 아닌 a 가 기약원들의 곱으로 쓰인다는 것과 a = p1 ⋯ pr = q1 ⋯ qs 이면 r = s 이고 pi 와 qπ(j) 가 연관원인 π ∈ Sr 가 있다는 것으로 적는다. 이 항목의 정의는 둘째 조건을 factorization-into-irreducibles 의 '본질적으로 같다'로 적은 것이다. Example 18.9(p.228)는 정수가 ufd 라는 것을 산술의 기본정리로 한 줄에 적는다. (1)–(3)을 진술한 명제는 출처에서 찾지 못했다(책 전체 검색: 'length of (a|the) factori|number of (irreducible|prime) factors' 0건, 'field is a ufd|fields are ufd' 0건, 'irreducible (factor|divisor)' 2건은 21장의 다항식 예. 18장의 연습문제를 처음부터 읽었다). (1)–(3)의 증명은 이 사이트가 썼다. (3)과 같은 사실을 Theorem 18.15 의 존재 증명(p.230)이 주 아이디얼 정역에서 'We have now shown that a is the product of two elements, one of which must be irreducible' 로 적는다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Definition 034S, algebra.tex:29412–29424"
    checked: original
    note: "출처의 정의는 이 항목의 정의와 같은 두 조건(0 이 아닌 비가역원의 기약원 분해가 있고, 두 분해가 permutation 과 연관원을 빼면 같다)이다. 출처의 환은 영환을 포함하지만 정의가 domain 에만 쓰인다."
  - ref: coykendall-gotti-atomicity
    loc: "1절 Introduction, p.2 의 목록 5–6 과 2.3절 Atomicity, ACCP, and Factorizations, p.7"
    checked: original
    note: "출처는 p.2 에서 UFD 를 '0 이 아닌 비가역원마다 소원들의 곱인 정역'으로 정의하고, 같은 목록의 half-factorial domain 을 '같은 원소의 두 기약원 분해가 늘 같은 길이를 갖는 atomic domain' 으로 적는다. p.7 에서는 모노이드의 분해와 그 길이(length)를 정의한다. 이 항목은 UFD 를 Judson 과 Stacks 의 꼴로 정의하고, 분해의 길이가 하나로 정해진다는 것을 써서 원소의 길이를 정한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson Thm 18.15 의 두 오식과 재배열 검색, 길이의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 기약원의 열, 기약원 분해와 그 길이, "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이고, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이다.

$D$가 **유일 인수분해 정역**(unique factorization domain, UFD)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) (분해가 있다) $0$이 아니고 가역원이 아닌 모든 $a \in D$가 기약원 분해를 갖는다.
- (ii) (분해는 하나뿐이다) $a \in D$이고 $p$와 $q$가 모두 $a$의 기약원 분해이면 $p$와 $q$는 본질적으로 같다.

다음이 성립한다.

1. (체) [[field|체]]는 유일 인수분해 정역이다.
2. (원소의 길이) $D$가 유일 인수분해 정역이고 $a \in D$, $a \ne 0$이라 하자. $a \in D^{\times}$이면 $0$을, $a \notin D^{\times}$이면 $a$의 기약원 분해의 길이를 $a$의 **길이**(length)라 한다. 이 수는 $0$ 이상인 정수로서 하나로 정해진다. $0$에는 길이를 정하지 않는다. $0$이 아닌 $a, a', b \in D$에 대하여 다음이 성립한다.
   - (i) $a$의 길이가 $0$인 것은 정확히 $a$가 가역원일 때이고, $a$의 길이가 $1$인 것은 정확히 $a$가 기약원일 때이다.
   - (ii) $a$와 $a'$이 연관원이면 두 길이는 같다.
   - (iii) $ab$의 길이는 $a$의 길이와 $b$의 길이의 합이다.
   - (iv) $p$가 기약원이고 $a = p\,a'$이면 $a$의 길이는 $a'$의 길이보다 $1$ 크다.
3. (기약원 인수) $D$가 유일 인수분해 정역이고 $a \in D$가 $0$이 아니고 가역원이 아니면, $p \mid a$인 기약원 $p \in D$가 있다.
:::

:::english
Let $D$ be an integral domain. Units and $D^{\times}$ are those of the entry on units and fields, and associates and irreducible elements are those of the entry on divisibility in integral domains. Sequences of irreducibles, factorizations into irreducibles and their lengths, and "essentially equal" are those of the entry on factorization into irreducibles, and divisibility $a \mid b$ is that of (6) of the entry on polynomial rings.

$D$ is a **unique factorization domain** (UFD) precisely when both of the following conditions hold.

- (i) (Factorizations exist) Every nonzero $a \in D$ that is not a unit has a factorization into irreducibles.
- (ii) (Factorizations are unique) If $a \in D$ and $p$ and $q$ are both factorizations into irreducibles of $a$, then $p$ and $q$ are essentially equal.

The following hold.

1. (Fields) A field is a unique factorization domain.
2. (Length of an element) Let $D$ be a unique factorization domain and $a \in D$, $a \ne 0$. The **length** of $a$ is $0$ if $a \in D^{\times}$, and the length of a factorization into irreducibles of $a$ if $a \notin D^{\times}$. This is a well-defined integer $\ge 0$. No length is assigned to $0$. For nonzero $a, a', b \in D$ the following hold.
   - (i) The length of $a$ is $0$ precisely when $a$ is a unit, and it is $1$ precisely when $a$ is irreducible.
   - (ii) If $a$ and $a'$ are associates, then their lengths are equal.
   - (iii) The length of $ab$ is the sum of the length of $a$ and the length of $b$.
   - (iv) If $p$ is irreducible and $a = p\,a'$, then the length of $a$ is one more than the length of $a'$.
3. (Irreducible factors) If $D$ is a unique factorization domain and $a \in D$ is nonzero and not a unit, then there is an irreducible $p \in D$ with $p \mid a$.
:::

## 직관

산술의 기본정리는 $2$ 이상인 정수가 소수들의 곱으로 쓰이고, 그 쓰는 방법이 순서를 빼면 하나뿐이라는 것입니다. **유일 인수분해 정역**은 이 두 성질, 곧 "분해가 있다"와 "분해는 하나뿐이다"를 정역에서 그대로 요구한 것입니다. 소수 자리에는 기약원이, "순서를 빼면 같다" 자리에는 [[factorization-into-irreducibles|기약원 분해]]의 "본질적으로 같다"(순서와 가역원 배를 빼면 같다)가 들어갑니다.

두 조건은 서로 다른 일을 합니다. (i)은 쪼개고 또 쪼개는 일이 언젠가 기약원에서 멈춘다는 것이고, (ii)는 어떻게 쪼개든 마지막에 남는 조각들이 같다는 것입니다. 레고 블록으로 만든 성을 분해하는 일에 빗대면, (i)은 더 쪼갤 수 없는 낱개 블록까지 분해할 수 있다는 것이고, (ii)는 어느 쪽부터 떼어 내든 남는 낱개 블록의 종류와 개수가 같다는 것입니다.

(ii) 덕분에 분해의 길이, 곧 조각의 개수는 원소마다 하나로 정해집니다. 이것을 원소의 **길이**라 부르면, 곱하면 길이가 더해지므로((2)의 (iii)) 길이는 정수의 소인수의 개수처럼 쓰입니다. 기약원 하나를 떼어 낼 때마다 길이가 정확히 $1$ 줄어든다는 것((2)의 (iv))은 길이에 대한 귀납법의 발판이 됩니다.

## 증명

:::idea
(1)은 조건이 공허하다는 것이다. (2)는 (ii)로 길이가 하나로 정해지고, 가역원을 곱하는 것과 두 분해를 이어 붙이는 것([[factorization-into-irreducibles|기약원 분해]]의 (3), (4))으로 길이를 센다. (3)은 분해의 첫 항이다.
:::

:::hint
(2)의 (iii)은 $a$와 $b$ 가운데 가역원이 있는지로 경우를 나누세요. 둘 다 가역원이 아니면 $ab$도 가역원이 아님을 먼저 보입니다.
:::

:::proof
**쓰는 사실.** "분해의 ($n$)"은 [[factorization-into-irreducibles|기약원 분해]]의 ($n$), "나눔의 ($n$)"은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 ($n$)이다. [[field|가역원과 체]]의 (1)에 의해 $D^{\times}$는 곱셈에 대한 군이다. 정수의 계산과 순서는 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7), [[prime-number]]의 (Z1)을 쓴다.

**1.** $F$가 체라 하자. 체는 정역이다([[field|가역원과 체]]의 (3)). 체의 정의에 의해 $0$이 아닌 원소는 모두 가역원이므로, $0$이 아니고 가역원이 아닌 원소가 없어 (i)이 성립한다. $a \in F$가 기약원 분해를 가지면 분해의 (2)에 의해 $a$는 $0$이 아니고 가역원이 아닌데 그런 원소가 없으므로, 기약원 분해를 갖는 원소가 없고 (ii)가 성립한다.

**2.** $a \ne 0$이고 $a \notin D^{\times}$이면 (i)에 의해 $a$의 기약원 분해가 있고, 두 분해 $p$(길이 $r$)와 $q$(길이 $s$)는 (ii)에 의해 본질적으로 같으므로 $r = s$이다. 따라서 길이는 하나로 정해지고, $1$ 이상인 정수이다. $a \in D^{\times}$이면 길이는 $0$이다. 그래서 $a$가 가역원이 아니면 길이는 $1$ 이상이므로 $0$이 아니다.

(i) 앞 문장에 의해 길이가 $0$인 것은 정확히 $a \in D^{\times}$일 때이다. $a$가 기약원이면 $a \ne 0$, $a \notin D^{\times}$이고, 분해의 (5)에 의해 길이 $1$인 열 $a$가 $a$의 기약원 분해이므로 길이는 $1$이다. 거꾸로 길이가 $1$이면 $a$는 가역원이 아니고, 길이 $1$인 기약원 분해 $q_1$이 있어 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)에 의해 $a = q_1$이므로 $a$는 기약원이다.

(ii) $a' = ua$이고 $u \in D^{\times}$라 하자. $a \in D^{\times}$이면 $a' = ua \in D^{\times}$이고, $a' \in D^{\times}$이면 $a = u^{-1}a' \in D^{\times}$이다. 따라서 둘 다 가역원이어서 길이가 $0$이거나, 둘 다 가역원이 아니다. 뒤의 경우 $a$의 기약원 분해 $p$(길이 $r$)에 분해의 (3)을 $k = 1$과 $u$로 쓰면 $ua = a'$의 길이 $r$인 기약원 분해가 나오므로 $a'$의 길이도 $r$이다.

(iii) $D$는 정역이므로 $ab \ne 0$이다. $a \in D^{\times}$이면 $ab$와 $b$는 연관원이므로 (ii)에 의해 $ab$의 길이는 $b$의 길이, 곧 $0$ + ($b$의 길이)이다. $b \in D^{\times}$이면 $ab = ba$이고 같은 이유로 $ab$의 길이는 $a$의 길이 + $0$이다. 이제 $a$, $b$가 모두 가역원이 아니라 하자. $ab \in D^{\times}$이면 $w = (ab)^{-1}$에 대하여 $a(bw) = 1 = (bw)a$이므로 $a \in D^{\times}$가 되어 어긋난다. 따라서 $ab \notin D^{\times}$이다. $a$의 기약원 분해 $p$(길이 $r$)와 $b$의 기약원 분해 $q$(길이 $s$)를 이어 붙이면 분해의 (4)에 의해 $ab$의 길이 $r + s$인 기약원 분해이므로 $ab$의 길이는 $r + s$이다.

(iv) $a \ne 0$이므로 $a' \ne 0$이다($a' = 0$이면 $a = p \cdot 0 = 0$). (iii)에 의해 $a = pa'$의 길이는 $p$의 길이와 $a'$의 길이의 합이고, (i)에 의해 $p$의 길이는 $1$이다.

**3.** (i)에 의해 $a$의 기약원 분해 $p_1, \dots, p_r$($r \ge 1$)이 있다. [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (3)에 의해 $p_1 \mid p_1 \cdots p_r = a$이고, $p_1$은 기약원이다. $\blacksquare$
:::

## 예시와 반례

:::example[체 $\mathbb{R}$에서의 길이]
$\mathbb{R}$은 체이므로([[field|가역원과 체]]의 (4)) (1)에 의해 유일 인수분해 정역입니다. $\mathbb{R}^{\times} = \mathbb{R} - \{0\}$이므로([[field|가역원과 체]]의 (2)의 (ii)) $0$이 아닌 모든 실수의 길이는 $0$이고, (2)의 (i)에 의해 $\mathbb{R}$에는 길이가 $1$인 원소, 곧 기약원이 없습니다. 정역 $\mathbb{Z}$에서 기약원인 $2$([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii))도 $\mathbb{R}$에서는 길이가 $0$입니다.
:::

:::example[길이의 계산]
$D$가 유일 인수분해 정역이고 $p$, $q$가 $D$의 기약원이며 $u \in D^{\times}$라 합시다. (2)의 (i)에 의해 $p$, $q$의 길이는 $1$이고 $u$의 길이는 $0$입니다. (2)의 (iii)을 두 번 쓰면 $p\,p$의 길이는 $1 + 1 = 2$이고 $(p\,p)\,q$의 길이는 $2 + 1 = 3$입니다. (2)의 (ii)에 의해 $u\,((p\,p)\,q)$의 길이도 $3$입니다. 곧 이 원소의 기약원 분해는 모두 길이가 $3$입니다.
:::

:::counterexample[$0$에 길이를 주면 곱의 규칙이 깨진다]
유일 인수분해 정역 $D$에 기약원 $p$가 있다고 합시다. $0$에도 어떤 정수 $\ell$을 길이로 주고 (2)의 (iii)이 $0$에서도 성립하기를 바라면, $0 = 0 \cdot p$이므로 $\ell = \ell + 1$이 되어야 하는데 이런 정수는 없습니다. 그래서 (2)는 길이를 $0$이 아닌 원소에만 정합니다. (2)의 (iv)에서 $a \ne 0$을 가정한 것도 이 때문입니다.
:::

## 확인 질문

:::check[유일 인수분해 정역에서 길이가 $2$인 원소 $a$와 기약원 $p$가 $a = p\,a'$을 만족하면 $a'$은 어떤 원소인가?]
(2)의 (iv)에 의해 $a'$의 길이는 $2 - 1 = 1$이고, (2)의 (i)에 의해 $a'$은 기약원입니다.
:::

:::check[유일 인수분해 정역의 두 원소 $a$, $b$가 $0$이 아니고 $ab$가 가역원이면 $a$와 $b$에 대해 무엇을 알 수 있는가?]
(2)의 (i)에 의해 $ab$의 길이는 $0$이고, (2)의 (iii)에 의해 그것은 $a$의 길이와 $b$의 길이의 합입니다. 길이는 $0$ 이상인 정수이므로 두 길이가 모두 $0$이고, (2)의 (i)에 의해 $a$와 $b$는 모두 가역원입니다.
:::
