---
title: 슈페히트 표현의 교대군으로의 제한
title_en: Restriction of Specht Representations to the Alternating Group
aliases: [교대군의 기약 표현, Aₙ 의 기약 지표, irreducible characters of the alternating group, restriction from Sn to An]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: λ 가 자기켤레가 아니면 슈페히트 표현 S^λ 를 교대군 Aₙ 으로 제한해도 기약이고, λ 와 켤레 분할의 제한은 같은 지표를 갖는다. λ 가 자기켤레이면 제한은 차원이 같은 서로 다른 두 기약 표현으로 갈라진다. Aₙ 의 기약 지표는 이렇게 모두 한 번씩 얻는다.
requires: [symmetric-group, alternating-group, integer-partition, young-diagram, specht-representation, standard-young-tableau, irreducible-characters, regular-representation-decomposition, restriction-of-characters, conjugacy-classes-in-a-subgroup-of-index-two, class-function, restriction-to-a-subgroup-of-index-two, sign-twist-of-specht-representation, irreducible-representations-of-symmetric-group, standard-basis-theorem, character-table-of-a4, hook-length-formula-examples, branching-rule-for-symmetric-groups, specht-representation-examples]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "Chapter 14. Restriction of a Representation, Proposition 14.2 (p.65), Theorem 14.3 (pp.65–66), Corollary 14.4 (p.66); 14.1. Character Table of A5 (pp.66–68)"
    checked: original
    note: "출처 Corollary 14.4 는 왼쪽 잉여류가 둘인 부분군('index 2')으로 제한한 기약 지표가, 그 부분군 밖에 0 이 아닌 값이 있으면 기약이고 없으면 두 기약 지표의 합이라는 것이다. 출처는 이것을 S₅ 와 A₅ 에 쓰고, 이 항목은 S_n 과 A_n 에 쓰면서 어느 경우인지를 분할로 읽는다. H 의 모든 기약 지표가 G 의 기약 지표의 제한에 나타난다는 것은 Proposition 14.2 이다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.18. The sign-twist of an Sn-representation, Theorem 5.18.13 (p.557)"
    checked: original
    note: "이 항목이 쓰는 'χ^{λ′} = sgn·χ^λ' 의 근거이다. 증명은 '부호를 곱한 슈페히트 표현과 켤레 분할' 항목에 있다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, A₄ 의 지표표 (pp.40–41), Example 3.15 와 A₅ 에 관한 설명 (pp.41–42)"
    checked: original
    note: "출처는 A₅ 의 두 3차원 표현 가운데 하나가 다른 하나를 S₅ 의 (12)로 켤레를 취하는 자기동형으로 비튼 것이고, 두 지표는 길이 5 인 순환치환의 두 켤레류의 값이 서로 바뀐 것이라고 적는다. (2)의 (ii)에서 n = 5, λ = (3, 1²)인 경우이다. '$n = 3$과 $n = 4$'에 나오는 A₄ 의 네 지표는 p.41 의 표에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $n \ge 2$인 정수이다. $S_n$은 [[symmetric-group|대칭군]], $A_n$과 짝치환·홀치환은 [[alternating-group|교대군]]의 것이다. $n$의 [[integer-partition|분할]] $\lambda$의 켤레 분할 $\lambda'$과 자기켤레는 [[young-diagram|영 그림과 켤레 분할]], 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]], $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\psi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 제한 $\chi^\lambda|_{A_n}$은 [[restriction-of-characters|제한한 지표]], 켤레류 $\operatorname{cl}_{S_n}(h)$, $\operatorname{cl}_{A_n}(h)$는 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 것이다. $S^\lambda$를 $A_n$으로 제한한 표현의 지표는 $\chi^\lambda|_{A_n}$이다.

1. ($\lambda \ne \lambda'$이면 기약으로 남는다) $\lambda \ne \lambda'$이면 $\chi^\lambda|_{A_n} \in \operatorname{Irr}(A_n)$이고 $\chi^{\lambda'}|_{A_n} = \chi^\lambda|_{A_n}$이다. 이 지표의 $d$는 $f^\lambda$이다.
2. ($\lambda = \lambda'$이면 둘로 갈라진다) $\lambda = \lambda'$이면 $\chi^\lambda|_{A_n} = \psi_1 + \psi_2$인 서로 다른 $\psi_1, \psi_2 \in \operatorname{Irr}(A_n)$이 차례를 빼고 한 가지로 정해진다. 이 둘은 다음을 만족한다.
   - (i) $f^\lambda$는 짝수이고 $d_{\psi_1} = d_{\psi_2} = f^\lambda / 2$이다.
   - (ii) 모든 홀치환 $x \in S_n$과 모든 $h \in A_n$에서 $\psi_2(h) = \psi_1(x^{-1}hx)$이고 $\psi_1(h) = \psi_2(x^{-1}hx)$이다.
   - (iii) $h \in A_n$이고 $\operatorname{cl}_{A_n}(h) = \operatorname{cl}_{S_n}(h)$이면 $\psi_1(h) = \psi_2(h)$이고 $2\psi_1(h) = \chi^\lambda(h)$이다.
3. (겹침) $\lambda$, $\mu$가 $n$의 분할이고 $\mu \ne \lambda$, $\mu \ne \lambda'$이면 $\langle \chi^\lambda|_{A_n}, \chi^\mu|_{A_n} \rangle_{A_n} = 0$이다. 여기서 [[class-function|내적]]은 군 $A_n$에서의 것이다.
4. (전부) $\operatorname{Irr}(A_n)$의 모든 원소는, $\lambda \ne \lambda'$인 $\lambda$의 $\chi^\lambda|_{A_n}$이거나 $\lambda = \lambda'$인 $\lambda$에서 (2)로 얻는 두 지표 가운데 하나이다. 그런 $\lambda$는 켤레 분할로 바꾸는 것을 빼면 하나로 정해진다.
5. (개수) $n$의 분할의 개수를 $p$, 자기켤레인 $n$의 분할의 개수를 $s$라 하면 $p - s$는 짝수이고
   $$
   |\operatorname{Irr}(A_n)| = \frac{p - s}{2} + 2s
   $$
   이다.
:::

:::english
$n$ is an integer with $n \ge 2$. $S_n$ is the symmetric group, and $A_n$ and even and odd permutations are those of the entry on alternating groups. For a partition $\lambda$ of $n$, the conjugate partition $\lambda'$ and the notion of self-conjugate are those of the entry on Young diagrams, the Specht representation $S^\lambda$ and its character $\chi^\lambda$ are those of the entry on polytabloids and Specht representations, and $f^\lambda$ is the number of standard Young tableaux. $\operatorname{Irr}(G)$ is the set of irreducible characters, $d_\psi$ is as in the decomposition of the regular representation, the restriction $\chi^\lambda|_{A_n}$ is that of the entry on restricted characters, and the conjugacy classes $\operatorname{cl}_{S_n}(h)$, $\operatorname{cl}_{A_n}(h)$ are those of the entry on conjugacy classes in a subgroup with two left cosets. The character of the restriction of $S^\lambda$ to $A_n$ is $\chi^\lambda|_{A_n}$.

1. (Irreducible when $\lambda \ne \lambda'$) If $\lambda \ne \lambda'$ then $\chi^\lambda|_{A_n} \in \operatorname{Irr}(A_n)$ and $\chi^{\lambda'}|_{A_n} = \chi^\lambda|_{A_n}$. For this character $d$ equals $f^\lambda$.
2. (Splits in two when $\lambda = \lambda'$) If $\lambda = \lambda'$ then there are distinct $\psi_1, \psi_2 \in \operatorname{Irr}(A_n)$ with $\chi^\lambda|_{A_n} = \psi_1 + \psi_2$, unique up to order. They satisfy the following.
   - (i) $f^\lambda$ is even and $d_{\psi_1} = d_{\psi_2} = f^\lambda / 2$.
   - (ii) For all odd $x \in S_n$ and all $h \in A_n$, $\psi_2(h) = \psi_1(x^{-1}hx)$ and $\psi_1(h) = \psi_2(x^{-1}hx)$.
   - (iii) If $h \in A_n$ and $\operatorname{cl}_{A_n}(h) = \operatorname{cl}_{S_n}(h)$ then $\psi_1(h) = \psi_2(h)$ and $2\psi_1(h) = \chi^\lambda(h)$.
3. (Overlaps) If $\lambda$, $\mu$ are partitions of $n$ with $\mu \ne \lambda$ and $\mu \ne \lambda'$ then $\langle \chi^\lambda|_{A_n}, \chi^\mu|_{A_n} \rangle_{A_n} = 0$, where the inner product is that of the group $A_n$.
4. (All of them) Every element of $\operatorname{Irr}(A_n)$ is either $\chi^\lambda|_{A_n}$ for some $\lambda \ne \lambda'$, or one of the two characters given by (2) for some $\lambda = \lambda'$. Such a $\lambda$ is unique up to replacing it by its conjugate.
5. (Number) Let $p$ be the number of partitions of $n$ and $s$ the number of self-conjugate partitions of $n$. Then $p - s$ is even and $|\operatorname{Irr}(A_n)| = \frac{p - s}{2} + 2s$.
:::

## 직관

$A_n$은 짝치환만 모은 군이므로, $A_n$에서는 부호가 보이지 않습니다. $\chi^\lambda$와 $\operatorname{sgn}\chi^\lambda$는 짝치환에서 같은 값을 갖고, 뒤의 것은 켤레 분할 $\lambda'$의 지표입니다. 그래서 $\lambda$와 $\lambda'$이 다르면 $S_n$의 두 기약 지표가 $A_n$에서 하나로 겹칩니다.

$\lambda = \lambda'$이면 겹칠 상대가 자기 자신입니다. 이때 $\chi^\lambda$는 모든 홀치환에서 $0$입니다. $\chi^\lambda$의 값의 제곱의 합은 $n!$이어야 하는데 그것이 전부 짝치환에 몰려 있으므로, 원소가 절반인 $A_n$에서 평균을 내면 노름이 $1$이 아니라 $2$가 됩니다. 노름이 $2$인 지표는 서로 다른 두 기약 지표의 합입니다. 두 조각은 홀치환 하나로 켤레를 취하면 서로 바뀝니다.

## 증명

:::idea
$[S_n : A_n] = 2$이므로 기약 지표의 제한에 관한 일반 정리가 있다. 그 정리에서 두 경우를 가르는 조건은 부호를 곱해도 지표가 그대로인지이고, 부호를 곱하는 것은 분할을 켤레로 바꾸는 것이다. 개수는 켤레끼리 묶어서 센다.
:::

:::hint
- $S_n$과 $A_n$에서, 부분군 안에서 $1$이고 밖에서 $-1$인 함수는 무엇인가?
- $\operatorname{cl}_{A_n}(h) = \operatorname{cl}_{S_n}(h)$이면 $h$와 $x^{-1}hx$는 $A_n$에서 켤레이다.
:::

:::proof
교대군의 (2)에 의해 $[S_n : A_n] = 2$이고 $S_n - A_n$은 홀치환 전체이다. [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]을 $G = S_n$, $H = A_n$으로 쓴다. 아래에서 '제한 정리'는 이 항목을 가리킨다. 그 함수 $\varepsilon_{A_n}$은 짝치환에서 $1$, 홀치환에서 $-1$이므로 $\operatorname{sgn}$이다. [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 $n$의 모든 분할 $\lambda$에서
$$
\varepsilon_{A_n}\chi^\lambda = \operatorname{sgn}\chi^\lambda = \chi^{\lambda'}
$$
이다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)에 의해 $\chi^\lambda \in \operatorname{Irr}(S_n)$이고, 분할이 다르면 지표도 다르며, $\operatorname{Irr}(S_n)$의 원소는 모두 이 꼴이다. [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $\chi^\lambda$의 $d$는 $f^\lambda$이다. $S^\lambda$를 제한한 표현의 지표가 $\chi^\lambda|_{A_n}$이라는 것은 제한한 지표의 (1)이다.

**1의 증명.** $\lambda \ne \lambda'$이면 $\varepsilon_{A_n}\chi^\lambda = \chi^{\lambda'} \ne \chi^\lambda$이다. 제한 정리의 (3)에 의해 $\chi^\lambda|_{A_n} \in \operatorname{Irr}(A_n)$이고, (2)에 의해 $\chi^{\lambda'}|_{A_n} = \chi^\lambda|_{A_n}$이다. $d$는 항등치환에서의 값이므로 제한해도 $f^\lambda$이다.

**2의 증명.** $\lambda = \lambda'$이면 $\varepsilon_{A_n}\chi^\lambda = \chi^\lambda$이므로 제한 정리의 (4)를 쓸 수 있다. 두 지표가 있다는 것과 (ii)는 그 (4)의 첫 문장과 (ii), 차례를 뺀 유일성은 (iii), (i)은 (i)이다.

(iii)을 보인다. $n \ge 2$이므로 홀치환 $x = (1\ 2)$가 있다. $x^{-1}hx \in \operatorname{cl}_{S_n}(h) = \operatorname{cl}_{A_n}(h)$이고 $\psi_1$은 $A_n$의 켤레류 위에서 상수이므로, (ii)에 의해 $\psi_2(h) = \psi_1(x^{-1}hx) = \psi_1(h)$이다. 따라서 $\chi^\lambda(h) = \psi_1(h) + \psi_2(h) = 2\psi_1(h)$이다.

**3의 증명.** $\chi^\mu \ne \chi^\lambda$이고 $\chi^\mu \ne \chi^{\lambda'} = \varepsilon_{A_n}\chi^\lambda$이므로, 제한 정리의 (5)에 의해 내적은 $0$이다.

**4의 증명.** $\psi \in \operatorname{Irr}(A_n)$이라 하자. 제한 정리의 (6)에 의해 $\langle \chi^\lambda|_{A_n}, \psi \rangle_{A_n} = 1$인 $n$의 분할 $\lambda$가 있고, $\chi^\lambda|_{A_n}$이 기약이면 $\psi = \chi^\lambda|_{A_n}$, 아니면 $\psi$는 (2)의 두 지표 가운데 하나이다. (1)과 (2)에 의해 앞의 경우는 $\lambda \ne \lambda'$, 뒤의 경우는 $\lambda = \lambda'$일 때이다.

$\mu$도 그런 분할이면 $\chi^\lambda|_{A_n}$과 $\chi^\mu|_{A_n}$은 모두 $\psi$를 포함하는 기약 지표의 합이다. 곧 두 제한은 각각 $\operatorname{Irr}(A_n)$의 원소 하나이거나 서로 다른 둘의 합이고, 그 가운데 $\psi$가 있다. $\operatorname{Irr}(A_n)$은 정규직교이므로 두 제한의 내적은 $1$ 이상이다. (3)에 의해 $\mu = \lambda$이거나 $\mu = \lambda'$이다.

**5의 증명.** 영 그림과 켤레 분할의 (3)의 (ii)에 의해 $\lambda$를 $\lambda'$으로 보내는 것은 $n$의 분할 전체의 전단사이고 두 번 하면 처음으로 돌아온다. 그러므로 자기켤레가 아닌 분할 $p - s$개는 두 원소의 집합 $\{\lambda, \lambda'\}$들로 겹치지 않게 나뉜다. 따라서 $p - s$는 짝수이고 이런 집합은 $(p - s)/2$개이다. (4)에 의해 $\operatorname{Irr}(A_n)$의 원소는, 이런 집합 하나에서 (1)로 하나씩, 자기켤레 분할 하나에서 (2)로 둘씩 나오고, 서로 다른 데서 나온 것은 다르다. 개수를 더하면 진술의 식이다.
:::

## 예시와 반례

:::example[$n = 3$과 $n = 4$]
$3$의 분할은 $(3)$, $(2, 1)$, $(1^3)$이고 자기켤레인 것은 $(2, 1)$입니다. $(3)$과 $(1^3)$은 $A_3$에서 같은 지표 $u_{A_3}$이 되고, $2$차원 표현 $S^{(2, 1)}$은 서로 다른 두 $1$차원 표현으로 갈라집니다. 개수는 $(3 - 1)/2 + 2 = 3$입니다.

$4$의 분할은 다섯이고 자기켤레인 것은 $(2, 2)$입니다. 개수는 $(5 - 1)/2 + 2 = 4$입니다. [[character-table-of-a4|A₄ 의 지표표]]의 이름으로 $\chi^{(4)}$와 $\chi^{(1^4)}$의 제한은 $\lambda_0$, $\chi^{(3, 1)}$과 $\chi^{(2, 1^2)}$의 제한은 $3$차원 지표 $\chi$, $\chi^{(2, 2)}$의 제한은 $\lambda_1 + \lambda_2$입니다. 길이 $3$인 순환치환에서 $\omega + \omega^2 = -1$이고, 이것이 $\chi^{(2, 2)}$의 값입니다.
:::

:::example[$n = 7$의 차원]
$7$의 분할은 $15$개이고 자기켤레인 것은 $(4, 1^3)$ 하나입니다. $f^{(4, 1^3)} = C(6, 3) = 20$이므로([[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (1)) $A_7$에는 $10$차원 기약 표현이 둘 있고, 이 둘은 홀치환으로 켤레를 취하면 서로 바뀝니다. $A_7$의 기약 지표는 모두 $(15 - 1)/2 + 2 = 9$개입니다.
:::

:::counterexample[$\lambda \ne \lambda'$인데 $S_4$로의 제한은 기약이 아닌 $S^{(3, 2)}$]
$(3, 2)' = (2^2, 1) \ne (3, 2)$이므로 $S^{(3, 2)}$를 $A_5$로 제한하면 기약입니다. 그러나 $S_5$의 부분군 $S_4$로 제한하면 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]에 의해 $S^{(2, 2)}$와 $S^{(3, 1)}$의 직합과 동형입니다. $[S_5 : S_4] = 5$이므로 이 항목의 정리를 쓸 수 있는 부분군이 아닙니다.
:::

:::counterexample[갈라지는 켤레류에서는 값이 절반이 아닌 $\chi^{(2, 1)}$]
$n = 3$이고 $h = (1\ 2\ 3)$이면 $\operatorname{cl}_{S_3}(h) = \{h, h^{-1}\}$이지만 $A_3$은 아벨군이므로 $\operatorname{cl}_{A_3}(h) = \{h\}$입니다. $\chi^{(2, 1)}(h) = -1$의 절반은 $-1/2$이지만, 두 조각의 $h$에서의 값은 $1$이 아닌 두 세제곱근 $\omega$와 $\omega^2$입니다. (2)의 (iii)의 가정이 필요합니다.
:::

## 확인 질문

:::check[$n = 2$이면 이 정리는 무엇을 말하나요?]
$2$의 분할은 $(2)$와 $(1^2)$이고 서로 켤레입니다. $p = 2$, $s = 0$이므로 $A_2$의 기약 지표는 하나이고, $A_2$는 원소가 하나인 군이므로 맞습니다.
:::

:::check[$n = 1$은 왜 뺐나요?]
$A_1 = S_1$이어서 왼쪽 잉여류가 하나뿐입니다. $(1)$은 자기켤레이지만 $S^{(1)}$은 $1$차원이라 둘로 갈라질 수 없습니다. $p = s = 1$을 (5)의 식에 넣으면 $2$가 되어 실제 개수 $1$과 맞지 않습니다.
:::

:::check[$S_n$의 $1$차원 지표 $u_{S_n}$과 $\operatorname{sgn}$은 $A_n$에서 어떻게 되나요?]
$\chi^{(n)} = u_{S_n}$이고 $\chi^{(1^n)} = \operatorname{sgn}$입니다([[specht-representation-examples|슈페히트 표현의 예]]의 (1), (2)). $n \ge 2$이면 $(n)$과 $(1^n)$은 서로 다르고 서로 켤레이므로, (1)에 의해 두 제한은 같은 지표 $u_{A_n}$입니다.
:::
