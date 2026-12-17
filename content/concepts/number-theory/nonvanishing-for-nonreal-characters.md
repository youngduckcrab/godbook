---
title: 실수값이 아닌 지표의 L(1, χ) ≠ 0
title_en: Nonvanishing of L(1, χ) for Non-real Characters
aliases: ["실수값이 아닌 디리클레 지표에서 L(1, χ) 는 0 이 아니다", "복소 값을 갖는 지표의 L(1, χ)", "L(1, chi) is nonzero for non-real characters", nonvanishing for complex characters]
kind: theorem
field: number-theory
msc: ["11N13", "11M20"]
level: undergrad
summary: 법 q 의 실수값이 아닌 디리클레 지표 χ 에서 L(1, χ) ≠ 0 이다. L(1, χ) = 0 이면 χ 와 그 켤레가 서로 다른 두 원소로 Z_q 에 들어 Z_q 의 원소가 많아야 하나라는 것과 어긋난다. 따라서 주 지표가 아닌 지표 가운데 L(1, χ) = 0 인 것이 있다면 그것은 실수값 지표이고 Z_q 의 하나뿐인 원소이며, 주 지표가 아닌 실수값 지표에서 모두 L(1, χ) ≠ 0 이면 Z_q 는 공집합이다.
requires: [sum-over-a-finite-set, dirichlet-character, products-and-conjugates-of-dirichlet-characters, real-dirichlet-characters, dirichlet-l-value-at-one, dirichlet-characters-examples, dirichlet-l-values-examples, vanishing-l-values-at-most-one, l-value-of-character-mod-4]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414734, dchrisum0re"
    checked: original
    note: "dchrisum0re(set.mm:414734)는 주 지표가 아니고 X(n)/n 의 급수의 합이 0 인 지표(W 의 원소, 가정 dchrisum0.b 414729)가 실수값이라는 것이고, 주석(414730–414733)은 'Suppose X is a non-principal Dirichlet character with sum_ n e. NN , X ( n ) / n = 0 . Then X is a real character' 라 하며 이것을 Shapiro 의 책의 Lemma 9.4.4 의 일부라 적는다. 증명의 라벨 목록에 rpvmasum2(W 의 원소의 개수가 들어간 근사식)와 dchrinv(지표의 역원과 켤레) 가 있다. 이 항목의 (2)의 앞부분이 같은 내용이다. Shapiro 의 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–365 (p.19)"
    checked: original
    note: "출처는 주 지표가 아닌 지표를 실수값만 갖는 것(second class, 'take only real values (i.e. 0 or ±1)')과 'at least one complex value' 를 갖는 것(third class)으로 나누고(main.tex:359–361), 'For characters in the third class, that is, the characters that take on at least one complex value, the result is not difficult. For characters in the second class, the result is much harder' 라 적는다(main.tex:365). 출처의 이 대목은 s 가 1 로 갈 때의 L(s, χ) 의 극한을 말하고, 이 항목은 s = 1 의 L(1, χ) 만 다룬다."
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 3, main.tex:414–417 (p.7); §. 5, main.tex:608–688 (pp.11–12); §. 10, main.tex:1233–1245 (p.21)"
    checked: original
    note: "출처의 §. 5(main.tex:610–688, pp.11–12)는 법이 홀수인 소수 p 일 때 m 이 0 도 (p − 1)/2 도 아닌 L_m 의 극한이 0 이 아님을 보인다. 양수인 급수의 (p − 1) 배가 log(L_0 L_1 ⋯ L_{p−2}) 와 같다는 등식에서 오른쪽을 log L_0 + log L_{(p−1)/2} + log L_1 L_{p−2} + ⋯ 로 묶고, L_m 의 극한이 0 이면 짝 log L_m L_{p−1−m} 에서 −2 log(1/ϱ) 가 나와 log L_0 의 log(1/ϱ) 와 합쳐 −∞ 가 된다는 것이다. §. 3(main.tex:414–417, p.7)은 허수인 근 ω 를 그 켤레 1/ω 로 바꾸면 L 의 실수부 ψ(s) 는 그대로이고 허수부 χ(s) 는 부호만 바뀐다고 적는다. §. 10(main.tex:1233–1245, p.21)은 일반 법에서 셋째 부류의 L 에 같은 논법을 'together with its L' 로 쓴다. 출처는 s = 1 + ϱ 에서의 로그를 쓰고, 이 항목은 χ 와 그 켤레 지표가 Z_q 의 서로 다른 두 원소라는 것과 Z_q 의 원소가 많아야 하나라는 것으로 같은 짝짓기를 쓴다. 예시 '실수값 지표에 대해서는 말하지 않는다' 는 출처 §. 5 가 m 이 0 도 (p − 1)/2 도 아닌 L_m 만 이 논법으로 다루고(main.tex:612, p.11), ω = −1 에 대응하는 L_{(p−1)/2} 의 극한이 0 이 아니라는 것은 §. 4 에 맡기는 것(main.tex:661–662, p.12)과 같은 갈래이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 7 의 지표 부분합 T 와 |T|^2 를 다시 계산하고 Dirichlet 1837 의 5절과 6절을 번역본 원문으로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], 실수값 디리클레 지표와 실수값이 아닌 디리클레 지표는 [[real-dirichlet-characters|실수값 디리클레 지표]], $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], 집합 $Z_q$는 [[vanishing-l-values-at-most-one|L(1, χ) = 0 인 지표는 많아야 하나]]의 것이다.

다음이 성립한다.

1. (실수값이 아닌 지표) $\chi \in \mathfrak{X}_q$가 실수값이 아닌 디리클레 지표이면 $\chi \ne \chi_0$이고 $L(1, \chi) \ne 0$이다.
2. ($L(1, \chi) = 0$인 지표) $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이며 $L(1, \chi) = 0$이면, $\chi$는 실수값 디리클레 지표이고 $Z_q = \{\chi\}$이다.
3. (실수값 지표로 줄이기) 주 지표가 아닌 법 $q$의 모든 실수값 디리클레 지표 $\chi$에서 $L(1, \chi) \ne 0$이면, $Z_q$는 공집합이다. 곧 $\chi \ne \chi_0$인 모든 $\chi \in \mathfrak{X}_q$에서 $L(1, \chi) \ne 0$이다.
:::

:::english
Let $q$ be a natural number.

1. If $\chi \in \mathfrak{X}_q$ is not real-valued, then $\chi \ne \chi_0$ and $L(1, \chi) \ne 0$.
2. If $\chi \in \mathfrak{X}_q$, $\chi \ne \chi_0$ and $L(1, \chi) = 0$, then $\chi$ is real-valued and $Z_q = \{\chi\}$.
3. If $L(1, \chi) \ne 0$ for every real-valued non-principal $\chi$ modulo $q$, then $Z_q$ is empty, i.e. $L(1, \chi) \ne 0$ for every $\chi \ne \chi_0$.
:::

## 직관

[[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 $L(1, \overline{\chi})$는 $L(1, \chi)$의 켤레이므로, $L(1, \chi) = 0$이면 $L(1, \overline{\chi})$도 $0$입니다. 실수값이 아닌 지표는 그 켤레와 다른 지표이므로, 그런 지표 하나의 $L(1, \chi)$가 $0$이면 $Z_q$에 서로 다른 두 원소가 생깁니다. [[vanishing-l-values-at-most-one|L(1, χ) = 0 인 지표는 많아야 하나]]의 (2)가 이것을 막습니다. 그것이 (1)입니다.

실수값 지표는 자기 자신의 켤레라서 이 짝짓기로는 둘이 되지 않습니다. 그래서 이 항목은 실수값 지표에 대해서는 아무것도 말하지 않고, (2)와 (3)은 남은 일이 "주 지표가 아닌 실수값 지표에서 $L(1, \chi) \ne 0$"을 보이는 것뿐이라는 것을 진술로 적어 둡니다.

## 증명

:::idea
$L(1, \chi) = 0$이라고 하면 $\chi$와 $\overline{\chi}$가 둘 다 $Z_q$에 들고 서로 다르므로 $Z_q$의 원소가 둘 이상입니다.
:::

:::hint
$E \subseteq A$인 유한집합이면 $|E| \le |A|$입니다. 서로 다른 두 대상의 집합 $\{\chi, \psi\}$는 원소가 두 개입니다.
:::

:::proof
유한집합 위의 실수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "집합 합의"로 인용한다. 먼저 다음을 보인다.

**(가)** $\chi, \psi \in Z_q$이고 $\chi \ne \psi$이면 모순이다. 실제로 $\{\chi\} \cap \{\psi\} = \emptyset$이므로 집합 합의 (5)의 (i)에 의해 $E = \{\chi, \psi\}$는 $|E| = 1 + 1 = 2$인 유한집합이고, $E \subseteq Z_q$이다. 집합 합의 (5)의 (iii)을 $Z_q$ 위의 상수함수 $1$과 부분집합 $E$에 쓰고 (4)의 (iv)를 쓰면 $|E| \le |Z_q|$이므로 $2 \le |Z_q|$이다. 이것은 [[vanishing-l-values-at-most-one|L(1, χ) = 0 인 지표는 많아야 하나]]의 (2)와 어긋난다.

**(1).** $\chi$가 실수값이 아닌 디리클레 지표이면 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (3)에 의해 $\overline{\chi} \ne \chi$이고 $\chi \ne \chi_0$이다. 그래서 $L(1, \chi)$가 정해진다. $L(1, \chi) = 0$이라고 하자. 그러면 $\chi \in Z_q$이고, L(1, χ) = 0 인 지표는 많아야 하나의 (1)에 의해 $\overline{\chi} \in Z_q$이다. $\overline{\chi} \ne \chi$이므로 (가)에 의해 모순이다. 따라서 $L(1, \chi) \ne 0$이다.

**(2).** $\chi \ne \chi_0$이고 $L(1, \chi) = 0$이므로 $\chi \in Z_q$이다. $\chi$가 실수값이 아닌 디리클레 지표라면 (1)에 의해 $L(1, \chi) \ne 0$이어서 어긋나므로, $\chi$는 실수값 디리클레 지표이다. $\psi \in Z_q$이면 $\psi \ne \chi$일 때 (가)에 의해 모순이므로 $\psi = \chi$이다. 따라서 $Z_q = \{\chi\}$이다.

**(3).** $\chi \in Z_q$라고 하자. 그러면 $\chi \ne \chi_0$이고 $L(1, \chi) = 0$이므로 (2)에 의해 $\chi$는 주 지표가 아닌 실수값 디리클레 지표이고, 가정에 의해 $L(1, \chi) \ne 0$이어서 어긋난다. 따라서 $Z_q$는 공집합이고, $Z_q$의 정의에 의해 $\chi \ne \chi_0$인 모든 $\chi \in \mathfrak{X}_q$에서 $L(1, \chi) \ne 0$이다.
:::

## 예시와 반례

:::example[법 5 의 실수값이 아닌 두 지표]
[[dirichlet-characters-examples|디리클레 지표의 예]]의 (3)에 의해 $2$에서의 값이 $i$인 법 $5$의 지표와 $-i$인 지표는 실수값이 아닌 디리클레 지표이고 서로의 켤레입니다. (1)에 의해 둘 다 $L(1, \chi) \ne 0$입니다. [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (4)는 같은 결론을 부분합 $T_\chi(3)$의 계산으로 얻습니다.
:::

:::example[실수값 지표에 대해서는 말하지 않는다]
법 $3$의 주 지표가 아닌 지표는 실수값 디리클레 지표이고(디리클레 지표의 예의 (1)), 그 켤레는 자기 자신입니다. 그래서 $L(1, \chi) = 0$이라고 해도 $Z_3$에는 원소가 하나뿐이라 L(1, χ) = 0 인 지표는 많아야 하나의 (2)와 어긋나지 않고, 이 항목은 이 지표의 $L(1, \chi)$에 대해 결론을 내지 않습니다. 이 지표의 $L(1, \chi) \ne 0$은 L(1, χ) 의 예의 (1)이 부분합으로 따로 보입니다.
:::

:::example[주 지표는 실수값 지표이다]
주 지표 $\chi_0$는 실수값 디리클레 지표입니다([[real-dirichlet-characters|실수값 디리클레 지표]]의 (4)). (1)의 가정을 만족하지 않으며, $L(1, \chi_0)$는 정해지지 않습니다.
:::

## 역사와 맥락

디리클레는 1837년 논문에서 법이 소수일 때 실수가 아닌 값을 갖는 지표의 $L$을 그 켤레의 $L$과 짝지어, 그 곱의 로그를 주 지표 쪽 $L$의 로그와 맞세우는 논법으로 이 경우를 처리했습니다. 디리클레 정리의 증명에서 $L(1, \chi) \ne 0$을 보이는 일은 지금도 흔히 실수값이 아닌 지표와 실수값 지표의 두 경우로 나뉩니다. Avigad 와 Morris 는 앞의 경우를 어렵지 않다고, 뒤의 경우를 훨씬 어렵다고 적습니다. Metamath 의 set.mm 은 $L(1, \chi) = 0$인 주 지표가 아닌 지표가 실수값이라는 것을 정리로 두고, 그 증명에서 그런 지표의 개수가 들어간 근사식과 지표의 켤레를 씁니다.

## 확인 질문

:::check[(1)의 증명에서 $\overline{\chi} \ne \chi$는 어디에 쓰입니까?]
$\chi$와 $\overline{\chi}$가 $Z_q$의 서로 다른 두 원소라는 데 쓰입니다. 실수값 지표에서는 $\overline{\chi} = \chi$라 $Z_q$에 원소가 하나만 생기고, L(1, χ) = 0 인 지표는 많아야 하나의 (2)와 어긋나지 않습니다.
:::

:::check[$q = 4$이면 (3)의 가정은 무엇입니까?]
법 $4$의 주 지표가 아닌 지표는 하나이고 실수값입니다(디리클레 지표의 예의 (2)). 그래서 (3)의 가정은 그 지표에서 $L(1, \chi) \ne 0$이라는 것이고, [[l-value-of-character-mod-4|법 4 의 지표의 L(1, χ)]]의 (2)에 의해 $L(1, \chi) = \pi/4 \ne 0$이므로 성립합니다.
:::
