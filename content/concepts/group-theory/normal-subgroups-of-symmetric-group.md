---
title: 대칭군의 정규부분군
title_en: Normal Subgroups of the Symmetric Group
aliases: [S_n의 정규부분군, 대칭군의 정규부분군은 셋뿐이다, normal subgroups of S_n, normal subgroups of the symmetric group]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "유한집합 X 의 원소가 셋이거나 다섯 이상이면 대칭군 S_X 의 정규부분군은 항등치환만으로 된 부분군, 교대군 A_X, S_X 의 셋뿐이고 이 셋은 서로 다르다. 원소가 넷이면 이 셋이 아닌 정규부분군이 있고, 유한집합 X 에서 S_X 의 정규부분군이 이 셋 가운데 하나뿐인 것은 정확히 X 의 원소가 넷이 아닐 때이다."
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, group, group-basic-properties, subgroup, subgroup-examples, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, left-coset, lagrange-theorem, symmetric-group, cycle-permutation, parity-of-a-permutation, sign-of-a-permutation, alternating-group, solvable-group-examples, cycle-type-of-a-permutation, center-of-symmetric-group, products-of-three-cycles, simplicity-of-alternating-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.4절 Exercises, 연습문제 10 (p.131); 5.4절 Exercises, 연습문제 33, 35 (p.73); 13.2절 Solvable Groups, Example 13.19 (p.165); 10.1절 Factor Groups and Normal Subgroups, Example 10.2 (p.125), Example 10.5 (p.126); 10.2절 The Simplicity of the Alternating Group, Lemma 10.9 (p.128), Theorem 10.11 (p.129); 부록 B 의 힌트 10.4.1 (p.326); 10.3절 Reading Questions, 1–2 (p.130); 6.5절 Exercises, 연습문제 18 (p.79); 13.2절 Example 13.12 (p.162)"
    checked: original
    note: "출처 연습문제 10.4.10(p.131)은 지표가 2 인 부분군이 정규부분군임을 보이고 n ≥ 3 에서 S_n 이 단순군이 아님을 결론짓게 한다. (1)은 원소가 셋이거나 다섯 이상인 집합에서 S_X 의 정규부분군을 모두 적고, 증명은 교대군의 단순성(출처 Theorem 10.11, p.129)과 대칭군의 중심이 자명하다는 것(출처 연습문제 5.4.33, p.73)을 쓴다. 출처 연습문제 5.4.35(p.73)는 σ ∈ A_n, τ ∈ S_n 이면 τ⁻¹στ ∈ A_n 임을 보이라 하는데, 이것은 A_X 가 S_X 의 정규부분군이라는 것이다. (3)의 V 는 출처 Example 13.19(p.165)의 S₄ ⊃ A₄ ⊃ {(1), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} ⊃ {(1)} 에 나오고, 출처 연습문제 10.4.1 의 힌트(p.326)는 (a) 에서 S₄/A₄ 의 곱셈표를 적고 (c) 에서 D₄ 가 S₄ 의 정규부분군이 아니라고 적는다. 같은 V 는 Example 13.12(p.162)의 D₄ 의 부분정규열에도 나온다. 출처 연습문제 6.5.18(p.79, [G : H] = 2 이면 gH = Hg)은 10.4.10 과 같은 발상이다. 확인 질문 '$S_3$의 부분군 $\\{i, (1\\ 2)\\}$는 $S_3$의 정규부분군인가?' 는 출처 Example 10.2(p.125)가 (1 2 3)H 와 H(1 2 3) 을 비교해 H = {(1), (1 2)} 가 S₃ 의 정규부분군이 아님을 보이는 것과 같은 대상이고, 같은 예는 N = {(1), (1 2 3), (1 3 2)} 가 정규부분군이라고 적는다(출처 Example 10.5, p.126 도 이 N 을 쓴다). 출처 10.3절 Reading Questions 1–2(p.130)도 정삼각형의 대칭군에서 H = ⟨(1 2)⟩ 의 왼쪽·오른쪽 잉여류를 만들고 H 가 정규부분군인지 묻는다. 예시 '$S_6$에서 $(1\\ 2\\ 3)$을 원소로 갖는 정규부분군' 은 출처 Lemma 10.9(p.128)가 3-순환치환을 품는 A_n 의 정규부분군을 다루는 것과 같은 발상을 S_n 에서 쓴 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 13.4.20 대조, |X| ≤ 3 경계). 자기 검토에서 단원 글의 거짓 일반 문장 2건과 직관의 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$X$가 [[finite-set|유한집합]]이라 하자. $S_X$와 항등치환 $i_X$는 [[symmetric-group|대칭군]], 교대군 $A_X$와 $A_4$의 부분군 $V$는 [[alternating-group|교대군]]의 것과 그 (6)의 것이고, 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $\{i_X\}$, $A_X$, $S_X$는 언제나 $S_X$의 [[normal-subgroup|정규부분군]]이다(정규부분군의 (2)와 교대군의 (1)).

1. (원소가 셋이거나 다섯 이상) $|X| = 3$이거나 $|X| \ge 5$이면 $S_X$의 정규부분군은 $\{i_X\}$, $A_X$, $S_X$의 셋뿐이고, 이 셋은 서로 다르다.
2. (원소가 둘 이하) $|X| \le 2$이면 $A_X = \{i_X\}$이고 $S_X$의 정규부분군은 $\{i_X\}$와 $S_X$뿐이다.
3. (원소가 넷) $|X| = 4$이고 $h : X \to \{1, 2, 3, 4\}$가 [[injective-surjective-bijective|전단사]]이며 $\Phi_h : S_4 \to S_X$가 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 옮기기, 곧 각 $f \in S_4$에 $h^{-1} \circ f \circ h$를 대응시키는 함수라 하자. 그러면 $\Phi_h(V)$는 $S_X$의 정규부분군이고 $\{i_X\}$, $A_X$, $S_X$의 어느 것과도 다르다.
4. (판정) $S_X$의 모든 정규부분군이 $\{i_X\}$, $A_X$, $S_X$ 가운데 하나인 것은 정확히 $|X| \ne 4$일 때이다.
:::

:::english
Let $X$ be a finite set. The group $S_X$ and the identity permutation $i_X$ are as in the entry on the symmetric group, the alternating group $A_X$ and the subgroup $V$ of $A_4$ are as in the entry on the alternating group and its item (6), and the number of elements $|X|$ is as in the entry on the number of elements. The subgroups $\{i_X\}$, $A_X$ and $S_X$ are always normal subgroups of $S_X$ (item (2) of the entry on normal subgroups and item (1) of the entry on the alternating group).

1. (Three, or at least five, elements) If $|X| = 3$ or $|X| \ge 5$, then the normal subgroups of $S_X$ are exactly the three subgroups $\{i_X\}$, $A_X$, $S_X$, and these three are distinct.
2. (At most two elements) If $|X| \le 2$, then $A_X = \{i_X\}$ and the normal subgroups of $S_X$ are exactly $\{i_X\}$ and $S_X$.
3. (Four elements) Let $|X| = 4$, let $h : X \to \{1, 2, 3, 4\}$ be a bijection, and let $\Phi_h : S_4 \to S_X$ be the transfer of (3) in the entry on the cycle type of a permutation, that is, the function sending each $f \in S_4$ to $h^{-1} \circ f \circ h$. Then $\Phi_h(V)$ is a normal subgroup of $S_X$ different from each of $\{i_X\}$, $A_X$, $S_X$.
4. (Criterion) Every normal subgroup of $S_X$ is one of $\{i_X\}$, $A_X$, $S_X$ exactly when $|X| \ne 4$.
:::

## 직관

정규부분군 $N$을 교대군과 겹치는 부분 $N \cap A_X$로 들여다봅니다. 이 부분은 교대군의 정규부분군이므로, 교대군이 단순군이면 $\{i_X\}$이거나 $A_X$ 전체입니다. $A_X$ 전체를 품으면 $A_X$가 $S_X$의 절반이므로 $N$은 $A_X$이거나 $S_X$입니다. $\{i_X\}$뿐이면 $N$의 원소는 부호로 서로 구별되어 원소가 둘 이하이고, 원소가 둘이면 항등치환이 아닌 그 원소가 모든 켤레에서 자기 자신으로 가므로 대칭군의 중심에 들어 모순입니다.

그래서 쓰이는 것은 교대군이 단순군이라는 것과 대칭군의 중심이 $\{i_X\}$라는 것 두 가지입니다. 원소가 넷이면 교대군이 단순군이 아니고, 실제로 서로소인 두 호환의 곱 셋과 항등치환이 이루는 정규부분군이 하나 더 있습니다((3)). 원소가 둘 이하이면 $S_X$의 원소가 둘 이하라 부분군이 $\{i_X\}$와 $S_X$뿐입니다.

## 증명

:::idea
$S_X$의 정규부분군 $N$에서 $N \cap A_X$는 $A_X$의 정규부분군이다. $A_X$가 단순군이면 이것은 $\{i_X\}$이거나 $A_X$이고, 앞의 경우는 부호와 중심으로, 뒤의 경우는 지표 $2$로 정리한다.
:::

:::hint
$N \cap A_X = \{i_X\}$이면, 부호가 같은 $N$의 두 원소 $\sigma$, $\sigma'$에서 $\sigma'^{-1}\sigma$는 어디에 들어갈까요?
:::

:::hint
$A_X \subseteq N$이면 $[S_X : A_X] = 2$를 $[S_X : N]$과 $[N : A_X]$의 곱으로 나눠 보세요.
:::

:::proof
**(1)** $|X| = 3$이거나 $|X| \ge 5$이고 $N$이 $S_X$의 정규부분군이라 하자. [[simplicity-of-alternating-group|교대군의 단순성]]의 (3)에 의해 $A_X$는 단순군이다. [[alternating-group|교대군]]의 (1)에 의해 $A_X$는 $S_X$의 부분군이므로, [[normal-subgroup|정규부분군]]의 (6)에 의해 $M = A_X \cap N$은 군 $A_X$의 정규부분군이다. 단순군의 정의에 의해 $M = \{i_X\}$이거나 $M = A_X$이다.

*$M = A_X$인 경우.* $A_X \subseteq N$이고, $A_X$와 $N$은 $S_X$의 부분군이므로 [[subgroup|부분군]]의 (6)에 의해 $A_X$는 군 $N$의 부분군이다. $X$는 유한집합이고 $|X| \ge 3$이므로 $X$에 서로 다른 두 원소가 있어, 교대군의 (2)에 의해 $[S_X : A_X] = 2$이다. [[lagrange-theorem|라그랑주 정리]]의 (3)을 $K = A_X$, $H = N$에 쓰면 $2 = [S_X : A_X] = [S_X : N] \cdot [N : A_X]$이다. 두 지표는 양의 정수이고 곱이 $2$이므로 둘 다 $2$의 양의 약수이고, [[prime-number|소수]]의 진술에 의해 $1$ 또는 $2$이다. $1 \cdot 1 \ne 2$이므로 둘 가운데 하나는 $1$이다.

- $[N : A_X] = 1$이면 라그랑주 정리의 (1)에 의해 $|N| = |A_X|$이고, $A_X \subseteq N$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $N = A_X$이다.
- $[S_X : N] = 1$이면 같은 까닭으로 $|N| = |S_X|$이고 $N \subseteq S_X$이므로 $N = S_X$이다.

*$M = \{i_X\}$인 경우.* [[sign-of-a-permutation|치환의 부호]]의 (1)에 의해 $\operatorname{sgn} : S_X \to \{1, -1\}$은 준동형이고, 그 (2)에 의해 그 핵은 $A_X$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (9)에 의해 $\operatorname{sgn}$을 $N$으로 제한한 준동형 $\operatorname{sgn}|_N : N \to \{1, -1\}$의 핵은 $A_X \cap N = \{i_X\}$이고, 그 (3)에 의해 $\operatorname{sgn}|_N$은 단사이다. 따라서 [[number-of-elements-is-unique|원소의 개수]]의 (3)에 의해 $N$은 원소를 $2$개 이하로 갖는다.

$N \ne \{i_X\}$라 해 보자. $N$의 원소 $\tau \ne i_X$가 있고, $N$은 원소 $i_X$와 $\tau$를 가지므로 원소가 정확히 $2$개이고 $N = \{i_X, \tau\}$이다(유한집합의 부분집합의 (2)). $\pi \in S_X$이면 $N$이 정규부분군이므로 $\pi\tau\pi^{-1} \in N$이다. $\pi\tau\pi^{-1} = i_X$이면 [[group-basic-properties|군의 기본 성질]]의 (7)(소거법칙)에 의해 $\tau = i_X$가 되어 어긋나므로 $\pi\tau\pi^{-1} = \tau$, 곧 $\pi\tau = \tau\pi$이다. 따라서 $\tau$는 $S_X$의 모든 원소와 교환되어 [[subgroup-examples|부분군의 예]]의 (5)의 중심 $Z(S_X)$에 속한다. $|X| \ge 3$이므로 [[center-of-symmetric-group|대칭군의 중심]]의 (3)에 의해 $Z(S_X) = \{i_X\}$이고, $\tau = i_X$가 되어 어긋난다. 따라서 $N = \{i_X\}$이다.

*셋이 서로 다르다.* 전단사 $g : \{1, \dots, |X|\} \to X$를 잡으면([[finite-set|유한집합]]의 정의) $g(1)$, $g(2)$, $g(3)$은 서로 다르다. $(g(1)\ g(2)\ g(3))$은 [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 짝치환이고 [[cycle-permutation|순환치환]]의 (2)에 의해 $i_X$가 아니므로 $A_X \ne \{i_X\}$이다. 호환 $(g(1)\ g(2))$는 치환의 홀짝의 (3)에 의해 홀치환이고 그 (2)에 의해 짝치환이 아니므로 $A_X \ne S_X$이다. $A_X \ne \{i_X\}$이므로 $S_X \ne \{i_X\}$이다.

**(2)** $|X| \le 2$이면 [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $A_X = \{i_X\}$이다. [[symmetric-group|대칭군]]의 (2), (3)에 의해 $S_X$는 원소를 $1$개 또는 $2$개 갖는다. $N$이 $S_X$의 부분군이면 라그랑주 정리의 (1)에 의해 $|N|$은 $|S_X|$의 양의 약수이고, $|S_X|$가 $1$ 또는 $2$이므로 소수의 진술에 의해 $|N| = 1$이거나 $|N| = |S_X|$이다. $i_X \in N$이므로 유한집합의 부분집합의 (2)에 의해 앞의 경우 $N = \{i_X\}$, 뒤의 경우 $N = S_X$이다. 두 부분군은 정규부분군의 (2)에 의해 정규부분군이다.

**(3)** [[solvable-group-examples|가해군의 예]]의 (3)에 의해 $V$는 $S_4$의 정규부분군이다. 치환의 순환형의 (3)을 $\{1, 2, 3, 4\}$와 그 위의 $S_4$, 전단사 $h$에 쓴다. (3)의 (i)에 의해 $\Phi_h$는 [[group-isomorphism|동형사상]]이므로 전사이고 $\Phi_h(S_4) = S_X$이다. (3)의 (v)를 $H = S_4$, $K = V$에 쓰면 $\Phi_h(V)$는 군 $\Phi_h(S_4) = S_X$의 정규부분군이다.

교대군의 단순성의 (2)에 의해 $\Phi_h(V) \ne \{i_X\}$이고 $\Phi_h(V) \ne A_X$이다. 교대군의 (6)에 의해 $V \subseteq A_4$이므로 $\Phi_h(V) \subseteq \Phi_h(A_4)$이고, 치환의 순환형의 (3)의 (iv)에 의해 $\Phi_h(A_4) = A_X$이다. (1)의 셋이 서로 다르다는 증명은 $|X| \ge 3$만 썼으므로 $A_X \ne S_X$이고, 따라서 $\Phi_h(V) \subseteq A_X$에서 $\Phi_h(V) \ne S_X$이다.

**(4)** $|X|$는 $0$ 이상인 정수이므로 소수의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $|X| \le 2$, $|X| = 3$, $|X| = 4$, $|X| \ge 5$ 가운데 하나이다. $|X| = 4$이면 [[finite-set|유한집합]]의 (F2), (F5)에 의해 전단사 $h : X \to \{1, 2, 3, 4\}$가 있고, (3)의 $\Phi_h(V)$는 셋 가운데 어느 것도 아닌 정규부분군이다. $|X| \ne 4$이면 (1) 또는 (2)에 의해 모든 정규부분군이 셋 가운데 하나이다.
:::

## 예시와 반례

:::example[$S_6$에서 $(1\ 2\ 3)$을 원소로 갖는 정규부분군]
$X = \{1, \dots, 6\}$이고 $N$이 $S_6$의 정규부분군이며 $(1\ 2\ 3) \in N$이라 합시다. $(1\ 2\ 3)$은 항등치환이 아니므로 $N \ne \{i\}$이고, (1)에 의해 $N = A_6$이거나 $N = S_6$입니다. 두 경우가 모두 일어납니다. $(1\ 2\ 3)$은 짝치환이므로 $A_6$의 원소이고, $S_6$의 원소이기도 합니다. $N$에 홀치환, 예를 들어 $(1\ 2)$가 있는지가 둘을 가릅니다.
:::

:::counterexample[원소가 넷인 집합에서 막히는 단계]
$X = \{1, 2, 3, 4\}$이고 $h$가 항등함수이면 $\Phi_h(V) = V$이고, (3)에 의해 $V$는 $\{i\}$, $A_4$, $S_4$가 아닌 $S_4$의 정규부분군입니다. (1)의 증명을 $N = V$에 따라가면 $M = A_4 \cap V = V$인데, [[simplicity-of-alternating-group|교대군의 단순성]]의 (2)에 의해 $A_4$는 단순군이 아니고 $V$는 $\{i\}$도 $A_4$도 아닙니다. 증명이 교대군의 단순성을 쓰는 첫 단계에서 막힙니다.
:::

## 확인 질문

:::check[$S_3$의 부분군 $\{i, (1\ 2)\}$는 $S_3$의 정규부분군인가?]
아닙니다. (1)에 의해 $S_3$의 정규부분군은 $\{i\}$, $A_3$, $S_3$이고, [[alternating-group|교대군]]의 (4)와 (7)에 의해 이것들의 원소는 각각 $1$개, $3$개, $6$개입니다. $\{i, (1\ 2)\}$는 원소가 $2$개이므로 셋 가운데 어느 것과도 같지 않습니다. 실제로 $(1\ 3)(1\ 2)(1\ 3)^{-1} = (3\ 2)$는 이 부분군에 들지 않습니다([[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)).
:::

:::check[$X = \{1, \dots, 5\}$이고 $N$이 $S_5$의 정규부분군이며 $(1\ 2)(3\ 4\ 5) \in N$이면 $N$은 무엇인가?]
$S_5$입니다. $\sigma = (1\ 2)(3\ 4\ 5)$의 궤도는 $\{1, 2\}$, $\{3, 4, 5\}$이고 $5 - 2 = 3$이 홀수이므로 [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\sigma$는 홀치환입니다. 따라서 $\sigma \ne i$이고 $\sigma \notin A_5$이므로 $N$은 $\{i\}$도 $A_5$도 아니고, (1)에 의해 $N = S_5$입니다.
:::
