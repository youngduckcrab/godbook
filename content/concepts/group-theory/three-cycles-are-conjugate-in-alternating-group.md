---
title: 교대군에서 길이 3인 순환치환의 켤레
title_en: Conjugacy of 3-Cycles in the Alternating Group
aliases: [길이 3인 순환치환을 품는 정규부분군, 3-순환치환의 켤레, 3-순환치환을 품는 정규부분군, 3-cycles are conjugate in the alternating group, normal subgroup containing a 3-cycle]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "유한집합 X 위의 길이 3인 두 순환치환 ρ, μ 에 대하여 μ 는 교대군 A_X 의 원소로 ρ 나 ρ⁻¹ 을 켤레한 것이고, X 의 원소가 다섯 이상이면 ρ 자신을 켤레한 것이다. 따라서 A_X 의 정규부분군이 길이 3인 순환치환을 하나라도 품으면 그 정규부분군은 A_X 전체이다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, well-ordering-principle, group, group-basic-properties, finite-product-in-a-group, subgroup, normal-subgroup, conjugacy-class, symmetric-group, support-of-a-permutation, orbits-of-a-permutation, cycle-permutation, conjugate-of-a-cycle, parity-of-a-permutation, alternating-group, subgroup-generated-by-a-subset, products-of-three-cycles]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.2절 The Simplicity of the Alternating Group, Lemma 10.9 와 그 증명 (p.128), Lemma 10.8 (p.127); 6.2절 Lagrange's Theorem, Proposition 6.15 의 증명 (p.76–77), Theorem 6.16 과 그 증명 (p.77); 14.2절 The Class Equation, Example 14.12 (p.171); 10.4절 Exercises, 연습문제 1 (b) (p.130); 14.5절 Exercises, 연습문제 5 (a), 7 (p.179)"
    checked: original
    note: "출처 Lemma 10.9(p.128)는 n ≥ 3 에서 A_n 의 정규부분군 N 이 3-순환치환을 품으면 N = A_n 이라고 진술한다. 이것이 (3)이다. 출처의 증명은 i, j 를 고정한 (i, j, k) 꼴의 3-순환치환이 A_n 을 생성한다는 네 등식을 적고, N 이 (i, j, a) 를 품으면 켤레 [(i, j)(a, k)](i, j, a)²[(i, j)(a, k)]⁻¹ = (i, j, k) 로 (i, j, k) 꼴을 모두 얻는다. 이 켤레의 (i, j)(a, k) 는 k 가 i, j, a 와 다를 때만 뜻이 있고 그런 k 는 n ≥ 4 일 때만 있으므로 n = 3 에서는 이 증명이 돌지 않는다. 출처는 n = 3 을 따로 다루지 않고, 증명 끝의 'all of the 3-cycles (i, j, k) for 1 ≤ k ≤ n' 에서 k = i, j 이면 3-순환치환이 아니다. 또 첫 문단에서 i, j 를 고정한 뒤 둘째 문단은 N 이 (i, j, a) 꼴의 3-순환치환을 품는다고 하므로, i, j 를 N 의 3-순환치환에 맞춰 다시 잡는 셈이다. 이 항목은 (i, j, k) 꼴의 생성 등식과 (i, j)(a, k) 의 켤레를 쓰지 않는다. 출처 Theorem 6.16(p.77, 같은 길이의 두 순환치환은 S_n 에서 켤레이고 증명은 σ(a_i) = b_i 인 σ 를 쓴다)에 해당하는 순환치환의 켤레의 (2)로 얻은 치환이 홀치환이면 호환 하나를 곱해 짝치환으로 고쳐 (1), (2)를 얻고, 길이 3 인 순환치환 전체가 A_X 를 생성한다는 것(출처 Lemma 10.8, p.127)으로 (3)을 증명한다. 그래서 (3)은 원소가 셋이나 넷인 X 에서도 같은 증명으로 성립하고, 원소가 둘 이하이면 길이 3 인 순환치환이 없다. 출처 연습문제 14.5.7(p.179)은 S₅ 와 A₅ 의 류 방정식을 쓰게 하고, (2)는 A₅ 의 길이 3 인 순환치환이 모두 한 켤레류에 든다는 것을 준다. 예시 '$A_5$에서 $(1\\ 2\\ 3)$을 $(3\\ 5\\ 4)$로 보내는 짝치환' 은 출처 Theorem 6.16 의 증명이 σ(a_i) = b_i 로 켤레를 만드는 것과 같은 발상이다. 반례 '$A_4$에서 켤레가 아닌 $(1\\ 2\\ 3)$과 $(1\\ 3\\ 2)$' 는 출처 연습문제 14.5.5 (a)(p.179)가 묻는 A₄ 의 켤레류와 같은 대상이고, 출처 Proposition 6.15 의 증명(p.76–77)은 (1 2 3) 의 A₄ 안의 켤레 (1 2 4)(1 2 3)(1 2 4)⁻¹ = (2 4 3), (2 4 3)(1 2 3)(2 4 3)⁻¹ = (1 4 2) 를 계산한다. 확인 질문 '$X = \\{1, 2, 3\\}$이고 $\\rho = (1\\ 2\\ 3)$, $\\mu = (1\\ 3\\ 2)$일 때 (1)의 증명이 주는 $\\pi$는 무엇이고, 두 등식 가운데 어느 것이 성립하는가?' 의 두 순환치환은 출처 Example 14.12(p.171)가 S₃ 의 한 켤레류 {(1 2 3), (1 3 2)} 로 적는 것과 같은 대상이다. 확인 질문 '$X = \\{1, 2, 3, 4\\}$에서 $(1\\ 2\\ 3)$을 원소로 갖고 원소가 $12$개보다 적은 $A_4$의 부분군은 $A_4$의 정규부분군일 수 있는가?' 는 출처 Proposition 6.15 의 증명이 지표가 2 인(따라서 gHg⁻¹ = H 인) A₄ 의 부분군 H 가 3-순환치환을 하나 품으면 원소가 7 개 이상이 됨을 보이는 것과 같은 발상이고, 출처 연습문제 10.4.1 (b)(p.130)는 A₅ 의 {(1), (1 2 3), (1 3 2)} 가 정규부분군인지 묻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 13.4.20 대조, |X| ≤ 3 경계). 자기 검토에서 단원 글의 거짓 일반 문장 2건과 직관의 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$X$가 [[finite-set|유한집합]]이라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 길이 $3$인 순환치환과 호환은 [[cycle-permutation|순환치환]], 짝치환과 홀치환은 [[parity-of-a-permutation|치환의 홀짝]], 교대군 $A_X$는 [[alternating-group|교대군]]의 것이다. 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이고, 군 $A_X$에서 켤레라는 것은 [[conjugacy-class|켤레류]]의 뜻이다.

1. (켤레이거나 역원의 켤레) $\rho$와 $\mu$가 $S_X$의 길이 $3$인 순환치환이면, $\pi\rho\pi^{-1} = \mu$이거나 $\pi\rho^{-1}\pi^{-1} = \mu$인 $\pi \in A_X$가 있다.
2. (원소가 다섯 이상) $|X| \ge 5$이고 $\rho$와 $\mu$가 $S_X$의 길이 $3$인 순환치환이면 $\pi\rho\pi^{-1} = \mu$인 $\pi \in A_X$가 있다. 곧 길이 $3$인 두 순환치환은 군 $A_X$에서 켤레이다.
3. (정규부분군) $N$이 $A_X$의 [[normal-subgroup|정규부분군]]이고 $S_X$의 길이 $3$인 순환치환을 하나라도 원소로 가지면 $N = A_X$이다.
:::

:::english
Let $X$ be a finite set. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, $3$-cycles and transpositions are as in the entry on cycles, even and odd permutations are as in the entry on the parity of a permutation, and the alternating group $A_X$ is as in the entry on the alternating group. The number of elements $|X|$ is as in the entry on the number of elements, and conjugacy in the group $A_X$ is as in the entry on conjugacy classes.

1. (Conjugate, or conjugate to the inverse) If $\rho$ and $\mu$ are $3$-cycles in $S_X$, then there is $\pi \in A_X$ with $\pi\rho\pi^{-1} = \mu$ or $\pi\rho^{-1}\pi^{-1} = \mu$.
2. (At least five elements) If $|X| \ge 5$ and $\rho$ and $\mu$ are $3$-cycles in $S_X$, then there is $\pi \in A_X$ with $\pi\rho\pi^{-1} = \mu$. That is, any two $3$-cycles are conjugate in the group $A_X$.
3. (Normal subgroups) If $N$ is a normal subgroup of $A_X$ that contains at least one $3$-cycle of $S_X$, then $N = A_X$.
:::

## 직관

[[conjugate-of-a-cycle|순환치환의 켤레]]에 의해 $\pi(a\ b\ c)\pi^{-1} = (\pi(a)\ \pi(b)\ \pi(c))$입니다. 켤레는 점의 이름을 $\pi$로 바꿔 부르는 일이므로, 길이 $3$인 순환치환은 대칭군 $S_X$ 안에서 모두 서로 켤레입니다. 교대군 $A_X$ 안에서는 이름을 바꾸는 $\pi$를 짝치환으로만 써야 합니다. 자리 바꾸기에 비유하면, 아무 자리 바꾸기나 허락되던 것이 짝수 번의 맞바꿈으로 되는 것만 허락되는 셈입니다.

처음 찾은 $\pi$가 홀치환이면 호환 하나를 오른쪽에 곱해 짝치환으로 고칩니다. 이때 그 호환이 $(a\ b\ c)$를 바꾸지 않아야 합니다. $(a\ b\ c)$가 움직이지 않는 두 점을 맞바꾸는 호환이면 바꾸지 않지만, 그런 두 점이 있으려면 원소가 다섯 이상이어야 합니다((2)). 원소가 넷 이하이면 그런 두 점이 없으므로 증명은 대신 $(b\ c)$를 곱합니다. $(b\ c)$로 켤레하면 $(a\ c\ b)$가 $(a\ b\ c)$로 바뀝니다. 그래서 (1)에는 "$\rho$이거나 $\rho^{-1}$"이 남고, 원소가 넷이면 실제로 $\rho$만으로는 되지 않는 경우가 있습니다(반례 '$A_4$에서 켤레가 아닌 $(1\ 2\ 3)$과 $(1\ 3\ 2)$').

정규부분군은 켤레에 대해 닫혀 있고 역원도 품으므로, 길이 $3$인 순환치환 $\rho$를 하나 품으면 $\rho$와 $\rho^{-1}$의 켤레, 곧 (1)에 의해 길이 $3$인 순환치환을 모두 품습니다. 그런데 [[products-of-three-cycles|길이 3인 순환치환의 곱]]에 의해 길이 $3$인 순환치환 전체가 $A_X$를 생성하므로 그 정규부분군은 $A_X$ 전체입니다((3)). (3)은 원소가 셋이나 넷인 $X$에서도 성립합니다.

## 증명

:::idea
$\rho = (a\ b\ c)$를 $\mu$로 보내는 치환 $\pi_0$이 홀치환이면 $\pi_0(b\ c)$나, 원소가 다섯 이상일 때 $\{a, b, c\}$ 밖의 두 점 $d$, $e$로 만든 $\pi_0(d\ e)$로 바꾼다. 정규부분군은 이렇게 얻은 길이 $3$인 순환치환을 모두 품고, 그것들이 $A_X$를 생성한다.
:::

:::hint
$(b\ c)\,\rho^{-1}\,(b\ c)^{-1}$과 $(d\ e)\,\rho\,(d\ e)^{-1}$을 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)로 계산해 보세요.
:::

:::hint
(3)에서는 $N$이 $S_X$의 부분군이기도 하다는 것과, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)를 함께 씁니다.
:::

:::proof
$S_X$의 곱은 합성이고, 넷 이상의 원소의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 (3)(일반 결합법칙)에 의해 괄호 없이 쓴다. [[alternating-group|교대군]]의 (1)에 의해 $A_X$는 $S_X$의 부분군이므로, [[subgroup|부분군]]의 (1)–(3)에 의해 군 $A_X$ 안의 곱, 항등원, 역원은 $S_X$의 것과 같다.

**준비.** $\rho$가 길이 $3$인 순환치환이면 [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 $\rho$는 짝치환이므로 $\rho \in A_X$이다. 또 [[cycle-permutation|순환치환]]의 (1)에 의해 $\rho = (a\ b\ c)$일 때 $\rho^{-1} = (c\ b\ a)$이다.

**(1)** $\rho = (a\ b\ c)$이고 $\mu = (x\ y\ z)$라 하자. 곧 $a$, $b$, $c$는 서로 다르고 $x$, $y$, $z$도 서로 다르다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (2)에 의해 $\pi_0(a) = x$, $\pi_0(b) = y$, $\pi_0(c) = z$인 $\pi_0 \in S_X$가 있고 $\pi_0\rho\pi_0^{-1} = \mu$이다. 치환의 홀짝의 (2)에 의해 $\pi_0$은 짝치환이거나 홀치환이다.

$\pi_0$이 짝치환이면 $\pi = \pi_0 \in A_X$이고 $\pi\rho\pi^{-1} = \mu$이다.

$\pi_0$이 홀치환이라 하자. $b \ne c$이므로 $\tau = (b\ c)$는 호환이고, 치환의 홀짝의 (3)에 의해 홀치환이다. $\pi = \pi_0\tau$로 두면 치환의 홀짝의 (4)에 의해 $\pi$는 짝치환이므로 $\pi \in A_X$이다. 순환치환의 켤레의 (1)에 의해
$$\begin{aligned} \tau\rho^{-1}\tau^{-1} &= (\tau(c)\ \ \tau(b)\ \ \tau(a)) \\ &= (b\ c\ a) \end{aligned}$$
이다. 여기서 $\tau(c) = b$, $\tau(b) = c$는 순환치환의 표기의 정의이고, $a \ne b$, $a \ne c$이므로 $\tau(a) = a$이다. 순환치환의 (3)(돌려 적기)에 의해 $(a\ b\ c) = (b\ c\ a)$이므로 $\tau\rho^{-1}\tau^{-1} = \rho$이다. [[group-basic-properties|군의 기본 성질]]의 (6)에 의해 $\pi^{-1} = \tau^{-1}\pi_0^{-1}$이므로
$$\begin{aligned} \pi\rho^{-1}\pi^{-1} &= \pi_0\,(\tau\rho^{-1}\tau^{-1})\,\pi_0^{-1} \\ &= \pi_0\rho\pi_0^{-1} = \mu \end{aligned}$$
이다.

**(2)** $|X| \ge 5$라 하고 $\rho = (a\ b\ c)$, $\mu$, $\pi_0$을 (1)의 증명과 같이 둔다. $\pi_0$이 짝치환이면 (1)의 증명과 같다. $\pi_0$이 홀치환이라 하자.

$A = \{a, b, c\}$로 두면 순환치환의 (2)에 의해 $|A| = 3$이다. $A \subseteq X$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $X - A$는 유한집합이고 $|X - A| = |X| - 3$이며, $|X| \ge 5$이므로 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 정수의 계산 법칙에 의해 $m = |X - A| \ge 2$이다. [[finite-set|유한집합]]의 정의에 의해 전단사 $g : \{1, \dots, m\} \to X - A$가 있고, $m \ge 2$이므로 $1, 2 \in \{1, \dots, m\}$이다. $d = g(1)$, $e = g(2)$로 두면 $g$가 단사이므로 $d \ne e$이고, $d, e \notin A$이다.

$\tau = (d\ e)$는 호환이므로 홀치환이고, $\pi = \pi_0\tau$는 (1)의 증명과 같은 까닭으로 짝치환이다. 순환치환의 켤레의 (1)에 의해 $\tau\rho\tau^{-1} = (\tau(a)\ \tau(b)\ \tau(c))$이고, $a$, $b$, $c$는 $d$와도 $e$와도 다르므로 $\tau$는 이 셋을 고정한다. 따라서 $\tau\rho\tau^{-1} = (a\ b\ c) = \rho$이고, 군의 기본 성질의 (6)에 의해
$$\begin{aligned} \pi\rho\pi^{-1} &= \pi_0\,(\tau\rho\tau^{-1})\,\pi_0^{-1} \\ &= \pi_0\rho\pi_0^{-1} = \mu \end{aligned}$$
이다. 곧 $\rho$와 $\mu$는 군 $A_X$에서 켤레이다([[conjugacy-class|켤레류]]의 켤레의 정의).

**(3)** $\rho \in N$이 길이 $3$인 순환치환이라 하자. $N$은 $A_X$의 부분군이므로 부분군의 (2)에 의해 $\rho^{-1} \in N$이다. $C$를 $S_X$의 길이 $3$인 순환치환 전체의 집합이라 하고 $\mu \in C$라 하자. (1)에 의해 $\pi \in A_X$가 있어 $\mu = \pi\rho\pi^{-1}$이거나 $\mu = \pi\rho^{-1}\pi^{-1}$이다. $N$은 $A_X$의 정규부분군이고 $\pi \in A_X$, $\rho, \rho^{-1} \in N$이므로 [[normal-subgroup|정규부분군]]의 정의에 의해 두 경우 모두 $\mu \in N$이다. 따라서 $C \subseteq N$이다.

$N$은 군 $A_X$의 부분군이고 $A_X$는 $S_X$의 부분군이므로, 부분군의 (6)에 의해 $N$은 $S_X$의 부분군이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $S_X$에서 만든 $\langle C \rangle$는 $N$에 포함되고, [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $\langle C \rangle = A_X$이다. 따라서 $A_X \subseteq N$이고, $N \subseteq A_X$이므로 $N = A_X$이다.
:::

## 예시와 반례

:::example[$A_5$에서 $(1\ 2\ 3)$을 $(3\ 5\ 4)$로 보내는 짝치환]
$X = \{1, 2, 3, 4, 5\}$, $\rho = (1\ 2\ 3)$, $\mu = (3\ 5\ 4)$라 합시다. (2)의 증명을 따라갑니다. $\pi_0(1) = 3$, $\pi_0(2) = 5$, $\pi_0(3) = 4$, $\pi_0(4) = 1$, $\pi_0(5) = 2$인 치환 $\pi_0$은 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $\pi_0\rho\pi_0^{-1} = (3\ 5\ 4)$를 만족합니다. $\pi_0$의 궤도는 $\{1, 3, 4\}$와 $\{2, 5\}$의 두 개이고 $5 - 2 = 3$은 홀수이므로, [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\pi_0$은 홀치환입니다.

$\{1, 2, 3\}$ 밖의 두 점 $4$, $5$로 $\pi = \pi_0(4\ 5)$를 만들면 $\pi(4) = \pi_0(5) = 2$, $\pi(5) = \pi_0(4) = 1$이고 나머지 값은 $\pi_0$과 같습니다. 곧 $\pi$는 $1 \to 3 \to 4 \to 2 \to 5 \to 1$로 보내는 $(1\ 3\ 4\ 2\ 5)$이고, 궤도가 하나뿐이라 $5 - 1 = 4$가 짝수이므로 짝치환입니다. 그리고 $\pi\rho\pi^{-1} = (\pi(1)\ \pi(2)\ \pi(3)) = (3\ 5\ 4)$입니다.
:::

:::counterexample[$A_4$에서 켤레가 아닌 $(1\ 2\ 3)$과 $(1\ 3\ 2)$]
$X = \{1, 2, 3, 4\}$이면 $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 군 $A_4$에서 켤레가 아닙니다. 그래서 (2)의 "$|X| \ge 5$"는 $|X| = 4$로 낮출 수 없습니다.

$\pi \in S_4$이고 $\pi(1\ 2\ 3)\pi^{-1} = (1\ 3\ 2)$라 합시다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $(\pi(1)\ \pi(2)\ \pi(3)) = (1\ 3\ 2)$입니다. 왼쪽의 순환치환은 $\pi(1)$을 $\pi(2)$로, $\pi(2)$를 $\pi(3)$으로 보내고, 오른쪽의 $(1\ 3\ 2)$는 $1 \to 3$, $3 \to 2$, $2 \to 1$로 보내며 $4$를 고정합니다. 두 치환은 같으므로 받침도 같고([[cycle-permutation|순환치환]]의 (2)에 의해 $\{\pi(1), \pi(2), \pi(3)\} = \{1, 2, 3\}$), $\pi(2)$는 $(1\ 3\ 2)$가 $\pi(1)$을 보내는 곳, $\pi(3)$은 $(1\ 3\ 2)$가 $\pi(2)$를 보내는 곳입니다. 따라서 $\pi(1) \in \{1, 2, 3\}$에 따라

- $\pi(1) = 1$이면 $\pi(2) = 3$, $\pi(3) = 2$,
- $\pi(1) = 2$이면 $\pi(2) = 1$, $\pi(3) = 3$,
- $\pi(1) = 3$이면 $\pi(2) = 2$, $\pi(3) = 1$

입니다. 어느 경우든 $\pi$는 $\{1, 2, 3\}$을 $\{1, 2, 3\}$으로 보내고 단사이므로 $\pi(4) \notin \{1, 2, 3\}$, 곧 $\pi(4) = 4$입니다. 따라서 $\pi$는 각각 $(2\ 3)$, $(1\ 2)$, $(1\ 3)$이고 모두 호환, 곧 홀치환이므로([[parity-of-a-permutation|치환의 홀짝]]의 (3)) $\pi \notin A_4$입니다. 대칭군 $S_4$에서는 $(2\ 3)$으로 켤레입니다. (1)이 말하는 것은 $\pi = i$로 $(1\ 3\ 2) = i\,(1\ 2\ 3)^{-1}\,i^{-1}$이라는 것입니다.
:::

## 확인 질문

:::check[$X = \{1, 2, 3\}$이고 $\rho = (1\ 2\ 3)$, $\mu = (1\ 3\ 2)$일 때 (1)의 증명이 주는 $\pi$는 무엇이고, 두 등식 가운데 어느 것이 성립하는가?]
$\pi_0(1) = 1$, $\pi_0(2) = 3$, $\pi_0(3) = 2$인 $\pi_0$은 $(2\ 3)$이고 홀치환입니다. 증명대로 $\tau = (b\ c) = (2\ 3)$을 곱하면 [[cycle-permutation|순환치환]]의 (5)에 의해 $\pi = (2\ 3)(2\ 3) = i_X$입니다. 성립하는 것은 $\pi\rho^{-1}\pi^{-1} = \rho^{-1} = (3\ 2\ 1) = (1\ 3\ 2) = \mu$입니다(순환치환의 (1)과 (3)).

$\pi\rho\pi^{-1} = \mu$인 $\pi \in A_3$은 없습니다. [[alternating-group|교대군]]의 (4)에 의해 $A_3 = \{i_X, \rho, \rho^{-1}\}$입니다. $i_X\rho = \rho = \rho i_X$, $\rho\rho = \rho\rho$, $\rho^{-1}\rho = i_X = \rho\rho^{-1}$이므로 이 세 원소는 모두 $\rho$와 교환되고, $\pi\rho\pi^{-1} = \rho\pi\pi^{-1} = \rho \ne \mu$입니다.
:::

:::check[$X = \{1, 2, 3, 4\}$에서 $(1\ 2\ 3)$을 원소로 갖고 원소가 $12$개보다 적은 $A_4$의 부분군은 $A_4$의 정규부분군일 수 있는가?]
없습니다. 그런 부분군이 $A_4$의 정규부분군이면 (3)에 의해 $A_4$ 전체인데, [[alternating-group|교대군]]의 (5)에 의해 $|A_4| = 12$이므로 원소가 $12$개보다 적다는 것에 어긋납니다. (2)와 달리 (3)은 원소가 넷인 집합에서도 쓸 수 있습니다.
:::
