---
title: 실수값 지표
title_en: Real-Valued Characters of a Finite Abelian Group
aliases: [실수값인 1차원 지표, 값이 ±1 인 지표, 이차 지표, real-valued characters, real characters of abelian groups]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한 아벨군의 1차원 지표 λ 에서, 값이 모두 실수인 것, 켤레가 자기 자신인 것, 제곱이 모든 값이 1 인 지표인 것, 값이 모두 1 이나 −1 인 것은 서로 같다. 그런 지표는 값이 ±1 인 정수값 준동형 하나로 쓰이고, 그런 지표 전체는 지표군의 부분군이다. 실수값이 아닌 지표는 자기 켤레와 다르고 모든 값이 1 인 지표와도 다르다. 원소의 개수가 홀수인 군의 실수값 지표는 모든 값이 1 인 것뿐이다.
requires: [group, subgroup, subgroup-criteria, power-in-a-group, complex-field, complex-conjugate, power-of-a-complex-number, roots-of-unity, even-and-odd, function-space-on-a-finite-set, character-of-a-representation, linear-characters, dual-group-of-finite-abelian-group, characters-of-finite-abelian-groups, complex-orthonormal-examples, number-groups, integers-modulo-n]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–361 (p.19); 7절 Changes in mathematical method, main.tex:1035–1040 (p.50–51)"
    checked: original
    note: "출처(main.tex:357–361, p.19)는 디리클레 지표를 세 부류, 곧 주 지표, 'characters that take only real values (i.e. 0 or ±1), other than the principal character', 'characters that take at least one complex value' 로 나눈다. 둘째 부류의 '실수값이면 값이 0 이나 ±1' 을 디리클레 지표가 아닌 유한 아벨군의 1차원 지표로 옮기면 이 항목의 (1)에서 (i)과 (iv)가 같다는 것이다(1차원 지표의 값은 0 이 아니므로 0 은 빠진다). 셋째 부류의 이름 'complex' 는 이 항목이 쓰지 않는다. 이 사이트에서 모든 1차원 지표는 복소수값이고, 셋째 부류를 '실수값이 아닌 지표' 라 부른다. 출처(main.tex:1035–1040, p.50–51)는 표기의 예로 법 k 의 지표 전체 C 를 자명 지표의 집합 C_triv, 'the set of real characters' C_real, 'the set of complex characters' C_complex 로 나누어 합을 세 조각으로 쪼개는 식을 적는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
$G$는 유한 아벨군이고 $e$가 그 항등원이다. 지표군 $\widehat{G}$, $u_G$와 그 성질의 번호는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이고, 군 $\widehat{G}$에서의 곱과 거듭제곱 $\lambda^2 = \lambda\lambda$는 점마다 곱으로 계산한 것이다. 함수 $\iota$, 실수인 복소수와 $\iota(\mathbb{R})$는 [[complex-field|복소수체]], 켤레 $\overline{z}$와 $\overline{\lambda}$는 [[complex-conjugate|켤레복소수]]와 [[linear-characters|1차원 지표]]의 것이다. 부분군은 [[subgroup|부분군]], 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다.

**실수값 지표.** $\lambda \in \widehat{G}$의 값 $\lambda(g)$가 모든 $g \in G$에서 실수인 복소수이면, 곧 $\lambda(g) \in \iota(\mathbb{R})$이면, $\lambda$를 $G$의 **실수값 지표**(real-valued character)라 한다.

다음이 성립한다.

1. (판정) $\lambda \in \widehat{G}$이면 다음 넷은 서로 같다.
   - (i) $\lambda$는 실수값 지표이다.
   - (ii) $\overline{\lambda} = \lambda$이다.
   - (iii) 군 $\widehat{G}$에서 $\lambda^2 = u_G$이다. 곧 모든 $g \in G$에서 $\lambda(g)^2 = 1$이다.
   - (iv) 모든 $g \in G$에서 $\lambda(g) = 1$이거나 $\lambda(g) = -1$이다.
2. (정수값 함수로 쓰기) $\lambda$가 $G$의 실수값 지표이면 $\lambda = \iota \circ s$인 함수 $s : G \to \mathbb{Z}$가 정확히 하나 있다. 이 $s$의 값은 $1$이나 $-1$이고, $s(e) = 1$이며, 모든 $g, h \in G$에서 $s(gh) = s(g)s(h)$이다. 곧 모든 $g \in G$에서 $\lambda(g) = \iota(s(g))$이다.
3. (실수값이 아닌 지표) $\lambda \in \widehat{G}$가 실수값 지표가 아니면 $\overline{\lambda} \ne \lambda$이고, $\lambda \ne u_G$이며 $\overline{\lambda} \ne u_G$이다. 또 $\overline{\lambda}$도 실수값 지표가 아니다.
4. (원소의 개수가 홀수인 군) $|G|$가 홀수이면 $G$의 실수값 지표는 $u_G$ 하나뿐이다.
5. (부분군) $u_G$는 실수값 지표이고, $G$의 실수값 지표 전체의 집합은 군 $\widehat{G}$의 부분군이다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$. The character group $\widehat{G}$, $u_G$, products and powers $\lambda^2 = \lambda\lambda$ in $\widehat{G}$ (computed pointwise), $\iota$, real complex numbers and $\iota(\mathbb{R})$, conjugates $\overline{z}$ and $\overline{\lambda}$, subgroups, and even and odd numbers are those of the corresponding entries.

**Real-valued character.** If $\lambda \in \widehat{G}$ takes a real complex number $\lambda(g) \in \iota(\mathbb{R})$ at every $g \in G$, then $\lambda$ is called a **real-valued character** of $G$.

The following hold.

1. (Criteria) For $\lambda \in \widehat{G}$ the following four are equivalent.
   - (i) $\lambda$ is a real-valued character.
   - (ii) $\overline{\lambda} = \lambda$.
   - (iii) $\lambda^2 = u_G$ in the group $\widehat{G}$; that is, $\lambda(g)^2 = 1$ for every $g \in G$.
   - (iv) For every $g \in G$, $\lambda(g) = 1$ or $\lambda(g) = -1$.
2. (As an integer-valued function) If $\lambda$ is a real-valued character of $G$, there is exactly one function $s : G \to \mathbb{Z}$ with $\lambda = \iota \circ s$. Its values are $1$ or $-1$, $s(e) = 1$, and $s(gh) = s(g)s(h)$ for all $g, h \in G$; that is, $\lambda(g) = \iota(s(g))$ for all $g \in G$.
3. (Characters that are not real-valued) If $\lambda \in \widehat{G}$ is not real-valued, then $\overline{\lambda} \ne \lambda$, $\lambda \ne u_G$ and $\overline{\lambda} \ne u_G$. Moreover $\overline{\lambda}$ is not real-valued either.
4. (Groups of odd order) If $|G|$ is odd, the only real-valued character of $G$ is $u_G$.
5. (Subgroup) $u_G$ is real-valued, and the set of real-valued characters of $G$ is a subgroup of the group $\widehat{G}$.
:::

## 직관

1차원 지표의 값은 절댓값이 $1$인 복소수입니다. 절댓값이 $1$인 실수는 $1$과 $-1$뿐이므로, 실수값 지표는 값이 $\pm 1$인 지표입니다. 이런 지표는 켤레를 취해도 그대로이고, 거꾸로 켤레가 자기 자신이면 값이 모두 실수입니다. 지표군에서 켤레는 역원이므로, "켤레가 자기 자신"은 "자기 자신이 역원", 곧 제곱이 항등원이라는 것입니다.

(3)은 뒤 단원에서 쓰입니다. 실수값이 아닌 지표 $\lambda$는 켤레 $\overline{\lambda}$와 짝을 이루고 그 짝은 서로 다른 두 지표입니다. 그래서 실수값이 아닌 지표에 대한 어떤 성질이 켤레를 취해도 지켜지면, 그런 지표는 늘 둘씩 짝지어 나타납니다.

원소의 개수가 홀수인 군에서는 $\lambda(g)^{|G|} = 1$인데 $(-1)^{|G|} = -1$이므로 값 $-1$이 나올 수 없습니다. 그래서 실수값 지표는 모든 값이 $1$인 것뿐입니다.

## 증명

:::idea
(1)은 (i)⇒(ii)⇒(iii)⇒(iv)⇒(i)의 고리입니다. 실수인 복소수는 켤레와 같고, 지표군에서 켤레가 역원이며, $z^2 = 1$인 복소수는 $\pm 1$이고, $\pm 1$은 실수입니다. (2)는 $\iota$가 단사라는 것, (4)는 $\lambda(g)^{|G|} = 1$, (5)는 유한군의 부분군 판정입니다.
:::

:::hint
- 복소수 $z$가 실수인 복소수인 것은 정확히 $\overline{z} = z$일 때입니다([[complex-conjugate|켤레복소수]]의 (4)).
- $\mu_2 = \{1, -1\}$입니다([[roots-of-unity|1 의 거듭제곱근]]의 (5)).
- 유한군의 공집합이 아닌 부분집합이 곱에 닫혀 있으면 부분군입니다([[subgroup-criteria|부분군 판정법]]의 (4)).
:::

:::proof
아래에서 $\lambda \in \widehat{G}$이다.

**1의 증명.** *(i)⇒(ii).* 모든 $g$에서 $\lambda(g)$는 실수인 복소수이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\lambda(g)} = \lambda(g)$, 곧 $\overline{\lambda}(g) = \lambda(g)$이다. 값마다 비교해 $\overline{\lambda} = \lambda$이다.

*(ii)⇒(iii).* [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (1)에 의해 $\lambda\overline{\lambda} = u_G$이므로, $\overline{\lambda} = \lambda$를 넣어 $\lambda^2 = \lambda\lambda = u_G$이다. 점마다 곱의 정의에 의해 이것은 모든 $g$에서 $\lambda(g)\lambda(g) = 1$이라는 것이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (1)에 의해 $\lambda(g)^2 = \lambda(g)\lambda(g)$이다.

*(iii)⇒(iv).* 모든 $g$에서 $\lambda(g)^2 = 1$이므로 $\lambda(g) \in \mu_2$이고([[roots-of-unity|1 의 거듭제곱근]]의 정의), 그 (5)에 의해 $\mu_2 = \{1, -1\}$이다.

*(iv)⇒(i).* $1 = \iota(1)$이고 $-1 = \iota(-1)$이므로([[complex-field|복소수체]]의 (2)의 (i)) 모든 값이 $\iota(\mathbb{R})$에 있다.

**2의 증명.** (1)에 의해 모든 $g$에서 $\lambda(g) = \iota(1)$이거나 $\lambda(g) = \iota(-1)$이다. $g$에서의 값이 $\lambda(g) = \iota(1)$이면 $1$, $\lambda(g) = \iota(-1)$이면 $-1$인 함수 $s : G \to \mathbb{Z}$를 정한다. $\iota(1) = 1 \ne -1 = \iota(-1)$이므로 두 경우는 겹치지 않고, $s$는 함수이며 $\lambda = \iota \circ s$이다. $s' : G \to \mathbb{Z}$도 $\lambda = \iota \circ s'$이면 모든 $g$에서 $\iota(s(g)) = \iota(s'(g))$이고, 복소수체의 (2)에 의해 $\iota$는 단사이므로 $s(g) = s'(g)$이다. 따라서 $s$는 하나뿐이다.

$\iota(s(e)) = \lambda(e) = 1 = \iota(1)$이므로(지표군의 (3)의 (i)) $s(e) = 1$이다. $g, h \in G$이면 $\lambda$가 준동형이고 $\iota$가 환 준동형이므로 $\iota(s(gh)) = \lambda(gh) = \lambda(g)\lambda(h) = \iota(s(g))\iota(s(h)) = \iota(s(g)s(h))$이고, $\iota$가 단사이므로 $s(gh) = s(g)s(h)$이다.

**3의 증명.** $\lambda$가 실수값 지표가 아니면 (1)에서 (i)과 (ii)가 같으므로 $\overline{\lambda} \ne \lambda$이다. $u_G$의 값은 모두 $1 = \iota(1)$이므로 $u_G$는 실수값 지표이고, 따라서 $\lambda \ne u_G$이다. $\overline{\lambda}$가 실수값 지표라고 하면 (1)에 의해 $\overline{\overline{\lambda}} = \overline{\lambda}$이고, 켤레복소수의 (1)의 $\overline{\overline{z}} = z$를 값마다 써서 $\overline{\overline{\lambda}} = \lambda$이므로 $\lambda = \overline{\lambda}$가 되어 앞의 결론에 어긋난다. 따라서 $\overline{\lambda}$는 실수값 지표가 아니고, 같은 까닭으로 $\overline{\lambda} \ne u_G$이다.

**4의 증명.** $|G|$가 홀수이고 $\lambda$가 실수값 지표라 하자. [[even-and-odd|짝수와 홀수]]의 정의에 의해 $|G| = 2m + 1$인 정수 $m \ge 0$이 있다. $g \in G$에서 (1)에 의해 $\lambda(g) = 1$이거나 $-1$이다. $\lambda(g) = -1$이면 복소수의 거듭제곱의 (3)의 (i)에 의해 $\lambda(g)^{|G|} = \bigl((-1)^2\bigr)^m(-1) = 1^m(-1) = -1$인데, 지표군의 (3)의 (iii)에 의해 $\lambda(g)^{|G|} = 1$이고 $1 \ne -1$이므로 모순이다. 따라서 모든 $g$에서 $\lambda(g) = 1$이고 $\lambda = u_G$이다. $u_G$가 실수값 지표라는 것은 (3)의 증명에서 보았다.

**5의 증명.** 실수값 지표 전체의 집합을 $R$라 하자. (3)의 증명에서 $u_G \in R$이므로 $R \ne \emptyset$이다. $\lambda, \lambda' \in R$이면 모든 $g$에서 $(\lambda\lambda')(g) = \lambda(g)\lambda'(g)$는 두 실수인 복소수의 곱이므로 실수인 복소수이다(복소수체의 (2)의 (iii)에서 $\iota(\mathbb{R})$는 부분환이다). 따라서 $\lambda\lambda' \in R$이다. 지표군의 (2)에 의해 $\widehat{G}$는 유한군이므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $R$는 $\widehat{G}$의 부분군이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 넷인 순환군의 실수값 지표]
$G = \mathbb{Z}_4$이면 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\widehat{G} = \{\lambda_0, \lambda_1, \lambda_2, \lambda_3\}$이고 $\lambda_k([j]) = \omega_4^{jk}$이며, [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$입니다. $\lambda_2([j]) = i^{2j} = (-1)^j$는 $[0], [1], [2], [3]$에서 값이 $1, -1, 1, -1$이라 실수값 지표이고, $\lambda_1$은 $\lambda_1([1]) = i$라 실수값 지표가 아닙니다. (3)에 맞게 $\overline{\lambda_1} \ne \lambda_1$이고, $\overline{\lambda_1}([1]) = \overline{i} = -i$입니다. $\lambda_0 = u_G$도 실수값 지표이고, $\lambda_2^2 = u_G$이므로 $\{\lambda_0, \lambda_2\}$는 곱에 닫혀 있어 (5)의 부분군의 원소입니다.
:::

:::counterexample[곱이 실수값 지표여도 두 지표가 실수값 지표일 필요는 없다]
(5)는 실수값 지표끼리의 곱이 실수값 지표라는 것입니다. 거꾸로는 성립하지 않습니다. 위의 $\mathbb{Z}_4$에서 $\lambda_1\overline{\lambda_1} = u_G$는 실수값 지표이지만 $\lambda_1$과 $\overline{\lambda_1}$은 둘 다 실수값 지표가 아닙니다((3)). 그래서 이 $\mathbb{Z}_4$에서 실수값이 아닌 지표 전체의 집합 $\{\lambda_1, \overline{\lambda_1}\}$은 곱에 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[$G = \{e\}$이면 (1)의 넷은 어떻게 되는가?]
$\widehat{G} = \{u_G\}$이고([[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (6)) $u_G(e) = 1$이므로 넷 모두 성립합니다. $|G| = 1$은 홀수이므로 (4)와도 맞습니다.
:::

:::check[(2)의 $s$는 군 $G$에서 어떤 군으로의 준동형인가?]
값이 $\{1, -1\}$에 있고 $s(gh) = s(g)s(h)$이므로, $s$는 곱셈으로 군인 $\{1, -1\}$로의 준동형입니다. $\lambda = \iota \circ s$이므로 지표 $\lambda$와 준동형 $s$는 서로를 정합니다. 1차원 지표 항목에서 부호 $\operatorname{sgn}$과 $\iota \circ \operatorname{sgn}$을 구별한 것과 같은 방식입니다.
:::
