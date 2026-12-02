---
title: 대칭군의 켤레류
title_en: Conjugacy Classes of the Symmetric Group
aliases: [S_n의 켤레류, 순환형과 켤레, 대칭군에서 켤레일 조건, conjugacy classes of S_n, conjugate permutations]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "유한집합 X 위의 두 치환이 대칭군 S_X 에서 켤레인 것은 정확히 순환형이 같을 때이다. 따라서 S_X 의 켤레류는 같은 순환형의 치환 전체이고, S_X 의 부분군이 정규부분군인 것은 정확히 원소마다 그와 순환형이 같은 치환을 모두 품을 때이다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, partition, prime-number, well-ordering-principle, group, group-basic-properties, power-in-a-group, subgroup, normal-subgroup, symmetric-group, order-of-symmetric-group, support-of-a-permutation, orbits-of-a-permutation, cycle-permutation, cycle-decomposition, conjugate-of-a-cycle, transposition-changes-orbit-count, parity-of-a-permutation, sign-of-a-permutation, alternating-group, conjugacy-class, cycle-type-of-a-permutation]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "14.2절 The Class Equation, Example 14.14 (p.171); 6.5절 Exercises, 연습문제 15 (p.79); 6.2절 Theorem 6.16 (p.77); 5.4절 Exercises, 연습문제 30, 31 (p.72–73)과 부록 B 의 힌트 5.4.30 (p.322); 14.5절 Exercises, 연습문제 5, 6, 7 (p.179), 21 (p.180); 부록 B 의 힌트 14.5.6 (p.328)"
    checked: original
    note: "출처 Example 14.14(p.171)는 같은 길이의 두 순환치환이 켤레라는 것(Theorem 6.16, p.77)에서 시작해, 'σ = σ₁σ₂⋯σ_r 이 순환 분해이고 σ_i 의 길이가 r_i 이면 σ 는 순환 분해가 같은 길이들을 갖는 모든 τ ∈ S_n 과 켤레이다' 라고 적고 증명은 적지 않는다. 출처는 이어서 S_n 의 켤레류의 개수가 n 을 양의 정수의 합으로 나누는 방법의 수라 하고 S₃ 의 예 3 = 1 + 1 + 1, 1 + 2, 3 을 든다. 역(켤레이면 순환형이 같다)과 동치 전체는 연습문제 6.5.15(p.79)이다. 이 항목의 (1)은 그 연습문제의 진술이고, 출처는 ⇐ 방향을 Example 14.14 에서 증명 없이 적고, 부록 B 에 6.5.15 의 힌트는 없다. 증명은 이 사이트가 썼다. ⇐ 방향은 순환치환끼리 한꺼번에 짝짓는 대신 원소가 둘 이상인 궤도의 개수에 대한 귀납으로 하여, 한 단계에 궤도 하나와 점 둘만 잡는다. 켤레류의 개수와 분할의 개수, 켤레류의 원소의 개수의 공식은 이 항목이 다루지 않는다. 출처 연습문제 5.4.30(p.72)은 길이 k 인 순환치환 τ 와 치환 σ 에서 στσ⁻¹ = (σ(a₁), …, σ(a_k)) 임과 같은 길이의 두 순환치환이 켤레임을 보이게 하고(힌트 p.322), 5.4.31(p.73)은 켤레 관계가 S_n 위의 동치관계임을 보이게 한다. 연습문제 14.5.7(p.179)은 S₅ 와 A₅ 의 류 방정식을 쓰게 하고, 14.5.21(p.180)은 위수 pⁿ 인 아벨군의 개수가 S_n 의 켤레류의 개수와 같음을 보이게 한다. (3)은 정규부분군의 판정(켤레류 항목의 (5))을 대칭군에 쓴 것이다. 예시 'S₄의 켤레류 다섯 개' 의 목록은 출처 연습문제 14.5.6 (a)(p.179)의 답으로 부록 B 의 힌트(p.328)가 적는 S₄ 의 켤레류 다섯 개, 류 방정식 1 + 3 + 6 + 6 + 8 = 24 와 같다. 반례 '순환형이 같지만 A₄에서는 켤레가 아닌 두 치환' 은 출처 연습문제 14.5.5 (a)(p.179)가 A₄ 의 켤레류를 구하게 하는 것과 같은 군을 다룬다. 확인 질문 '$X = \\{1, 2, 3, 4\\}$에서 같은 순환형의 치환 전체의 집합 가운데 $S_X$의 부분군인 것은 무엇인가?' 는 출처 연습문제 14.5.6 (a)의 S₄ 의 켤레류를 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처 연습 6.5.15 의 예에 고정점 6 이 빠진 것을 원문으로 대조, Example 14.14 가 증명 없이 적는 것 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$X$가 [[finite-set|유한집합]]이라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 켤레와 켤레류 $\operatorname{cl}(\sigma)$는 [[conjugacy-class|켤레류]], 순환형과 "순환형이 같다", $\operatorname{Orb}_k(\sigma)$는 [[cycle-type-of-a-permutation|치환의 순환형]], 짝치환과 홀치환은 [[parity-of-a-permutation|치환의 홀짝]]의 것이다. 켤레는 군 $S_X$에서의 켤레이다.

1. (켤레 판정) $\sigma, \tau \in S_X$가 켤레인 것은 정확히 $\sigma$와 $\tau$의 순환형이 같을 때이다.
2. (켤레류) 모든 $\sigma \in S_X$에서
   $$\begin{aligned} &\operatorname{cl}(\sigma) \\ &\quad = \{\tau \in S_X : \tau \text{와 } \sigma \text{의} \\ &\qquad\ \text{순환형이 같다}\} \end{aligned}$$
   이다. 특히 $\operatorname{cl}(i_X) = \{i_X\}$이다.
3. (정규부분군) $S_X$의 [[subgroup|부분군]] $N$이 $S_X$의 [[normal-subgroup|정규부분군]]인 것은 정확히 다음이 성립할 때이다: $\sigma \in N$이고 $\tau \in S_X$가 $\sigma$와 순환형이 같으면 $\tau \in N$이다.
4. (홀짝) 순환형이 같은 두 치환 $\sigma, \tau \in S_X$는 둘 다 짝치환이거나 둘 다 홀치환이다.
:::

:::english
Let $X$ be a finite set. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, conjugates and the conjugacy class $\operatorname{cl}(\sigma)$ as in the entry on conjugacy classes, the cycle type, "having the same cycle type" and $\operatorname{Orb}_k(\sigma)$ as in the entry on the cycle type of a permutation, and even and odd permutations as in the entry on the parity of a permutation. Conjugacy means conjugacy in the group $S_X$.

1. (Criterion for conjugacy) Elements $\sigma, \tau \in S_X$ are conjugate exactly when $\sigma$ and $\tau$ have the same cycle type.
2. (Conjugacy classes) For every $\sigma \in S_X$,
   $$\begin{aligned} &\operatorname{cl}(\sigma) = \{\tau \in S_X : \tau \text{ and } \sigma \\ &\quad \text{have the same} \\ &\quad \text{cycle type}\}. \end{aligned}$$
   In particular $\operatorname{cl}(i_X) = \{i_X\}$.
3. (Normal subgroups) A subgroup $N$ of $S_X$ is a normal subgroup of $S_X$ exactly when the following holds: if $\sigma \in N$ and $\tau \in S_X$ has the same cycle type as $\sigma$, then $\tau \in N$.
4. (Parity) Two permutations $\sigma, \tau \in S_X$ with the same cycle type are both even or both odd.
:::

## 직관

[[cycle-type-of-a-permutation|치환의 순환형]]의 비유로 말하면, 켤레 $\pi\sigma\pi^{-1}$은 학생들의 이름표를 바꿔 붙인 자리 바꾸기이므로 원탁의 모양, 곧 순환형이 같습니다. 이 항목은 거꾸로도 성립한다는 것을 보입니다. 원탁의 모양이 같은 두 자리 바꾸기가 있으면, 크기가 같은 원탁끼리 짝지어 한 원탁의 자리를 다른 원탁의 자리에 차례로 대응시키는 이름표 바꾸기 $\pi$가 있습니다.

다만 짝짓기를 한꺼번에 하면 원탁마다 "어느 원탁과 짝지을지", "어느 자리부터 맞출지"를 동시에 고르게 됩니다. 이 항목은 원탁을 하나씩 처리합니다. $\sigma$의 원탁 하나와 같은 크기의 $\tau$의 원탁 하나를 잡아 그 원탁끼리만 맞춘 뒤, 그 원탁을 치우고 남은 학생들에 대해 같은 일을 합니다. 혼자 앉지 않은 원탁의 개수가 하나 줄어드므로 귀납이 됩니다.

[[conjugacy-class|켤레류]]의 (6)은 순환치환 하나의 켤레류를 구했습니다. 이 항목은 그것을 모든 치환으로 넓힌 것입니다. 정규부분군은 켤레류를 통째로 품는 부분군이므로((3)), 순환형을 보면 $S_X$의 정규부분군을 찾기 쉬워집니다.

## 증명

:::idea
⇒는 [[cycle-type-of-a-permutation|치환의 순환형]]의 (4)이다. ⇐는 원소가 둘 이상인 $\sigma$의 궤도의 개수에 대한 귀납이다. 같은 크기의 궤도 하나씩을 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (2)로 맞추고, 그 궤도를 뺀 집합 위로 제한해 귀납 가정을 쓴 뒤, 그 궤도 위에서 항등인 치환으로 늘린다.
:::

:::hint
$O$가 $\sigma$의 궤도이고 $Y = X - O$이면, $Y$의 점의 궤도는 $O$와 다르므로 $O$와 서로소이고, 따라서 $\sigma$와 $\sigma^{-1}$은 $Y$를 $Y$로 보냅니다.
:::

:::hint
$\pi_1$이 $\sigma^{i-1}(x)$를 $\tau^{i-1}(y)$로 보내면($1 \le i \le k$), $\tau_1 = \pi_1^{-1}\tau\pi_1$은 $O = O_\sigma(x)$ 위에서 $\sigma$와 같습니다. $\tau^k(y) = y$를 쓰는 곳은 $i = k$일 때입니다.
:::

:::proof
궤도에 관한 사실은 [[orbits-of-a-permutation|치환의 궤도]]를 "궤도 항목", [[cycle-type-of-a-permutation|치환의 순환형]]을 "순환형 항목"이라 부르고 그 번호로 인용한다. 순환형이 같다는 것은 모든 자연수 $k$에서 두 정수가 같다는 것이므로, "순환형이 같다"는 반사적이고 대칭적이며 추이적이다.

**보조 사실 (R).** $X$가 유한집합, $\rho \in S_X$, $O \in \operatorname{Orb}(\rho)$, $Y = X - O$라 하자. 그러면 $\rho$를 $Y$로 [[adding-or-removing-an-element|제한]]한 함수 $\rho|_Y$는 $Y$에서 $Y$로의 전단사, 곧 $S_Y$의 원소이고, 모든 $z \in Y$에서 $O_{\rho|_Y}(z) = O_\rho(z)$이며, $\operatorname{Orb}(\rho|_Y) = \operatorname{Orb}(\rho) - \{O\}$이다. 따라서 $k = |O|$이면 $|\operatorname{Orb}_k(\rho|_Y)| = |\operatorname{Orb}_k(\rho)| - 1$이고, 자연수 $j \ne k$에서 $\operatorname{Orb}_j(\rho|_Y) = \operatorname{Orb}_j(\rho)$이다. 또 $|O| \ge 2$이면 $\mathcal{O}(\rho|_Y) = \mathcal{O}(\rho) - \{O\}$이다.

*(R)의 증명.* $z \in Y$이면 궤도 항목의 (1)에 의해 $z \in O_\rho(z)$이고 $z \notin O$이므로 $O_\rho(z) \ne O$이다. 궤도 항목의 (2)에 의해 궤도 전체는 $X$의 [[partition|분할]]이므로 $O_\rho(z) \cap O = \emptyset$, 곧 $O_\rho(z) \subseteq Y$이다. 궤도 항목의 (2)에 의해 $\rho(z) = \rho^1(z)$와 $\rho^{-1}(z)$는 $O_\rho(z)$에 있으므로 $Y$에 있다. 따라서 $\rho|_Y$는 $Y$에서 $Y$로의 함수이고, $\rho$가 단사이므로 단사이며, $w \in Y$이면 $\rho^{-1}(w) \in Y$이고 $\rho|_Y(\rho^{-1}(w)) = w$이므로 전사이다.

$z \in Y$이고 $i \ge 0$이 정수이면 $(\rho|_Y)^i(z) = \rho^i(z)$이다. $i = 0$이면 둘 다 $z$이고, $i$에서 성립하면 [[power-in-a-group|군의 거듭제곱]]의 (2)와 $\rho^i(z) \in O_\rho(z) \subseteq Y$에 의해
$$\begin{aligned} (\rho|_Y)^{i+1}(z) &= \rho|_Y\bigl((\rho|_Y)^i(z)\bigr) \\ &= \rho(\rho^i(z)) = \rho^{i+1}(z) \end{aligned}$$
이다([[mathematical-induction|수학적 귀납법]]). [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)에 의해 궤도는 $0$ 이상의 지수의 거듭제곱의 값 전체이므로 $O_{\rho|_Y}(z) = O_\rho(z)$이다. 따라서 $\operatorname{Orb}(\rho|_Y) = \{O_\rho(z) : z \in Y\}$이다. 이 집합의 원소는 위에서 본 대로 $O$가 아닌 $\rho$의 궤도이다. 거꾸로 $O' \in \operatorname{Orb}(\rho)$이고 $O' \ne O$이면 $O' = O_\rho(w)$인 $w$가 있고, $w \in O$이면 궤도 항목의 (2)에 의해 $O' = O$가 되므로 $w \in Y$이고 $O' = O_{\rho|_Y}(w)$이다. 따라서 $\operatorname{Orb}(\rho|_Y) = \operatorname{Orb}(\rho) - \{O\}$이다. 원소의 개수에 관한 주장은 $O \in \operatorname{Orb}_k(\rho)$이므로 [[adding-or-removing-an-element|원소 하나를 빼기]]의 (b)에서, 그리고 $j \ne k$이면 $O \notin \operatorname{Orb}_j(\rho)$인 것에서 나온다. $\mathcal{O}$에 관한 주장도 같다.

**(1)의 ⇒.** $\tau = \pi\sigma\pi^{-1}$이면 순환형 항목의 (4)에 의해 $\sigma$와 $\tau$는 순환형이 같다.

**(1)의 ⇐.** 정수 $m \ge 0$에 대하여 다음 명제를 $P(m)$이라 하자.

> 모든 유한집합 $X$와 모든 $\sigma, \tau \in S_X$에 대하여, $\sigma$와 $\tau$의 순환형이 같고 $|\mathcal{O}(\sigma)| = m$이면 $\pi\sigma\pi^{-1} = \tau$인 $\pi \in S_X$가 있다.

[[cycle-decomposition|순환 분해]]의 (2)에 의해 $\mathcal{O}(\sigma)$는 유한집합이므로 모든 $\sigma$가 어떤 $m$에 해당한다. 모든 $m$에서 $P(m)$이 참임을 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*$m = 0$.* 순환 분해의 (2)에 의해 $\sigma = i_X$이다. 순환형 항목의 (6)에 의해 $k \ge 2$이면 $|\operatorname{Orb}_k(\tau)| = |\operatorname{Orb}_k(i_X)| = 0$이다. $\mathcal{O}(\tau)$에 원소 $O'$이 있으면 순환 분해의 (1)에 의해 $k = |O'| \ge 2$이고 $O' \in \operatorname{Orb}_k(\tau)$이므로 어긋난다. 따라서 $|\mathcal{O}(\tau)| = 0$이고 순환 분해의 (2)에 의해 $\tau = i_X$이다. $\pi = i_X$로 두면 된다.

*$P(m)$에서 $P(m + 1)$로.* $P(m)$을 가정하고, $X$가 유한집합, $\sigma, \tau \in S_X$의 순환형이 같고 $|\mathcal{O}(\sigma)| = m + 1$이라 하자.

첫째, 궤도를 하나씩 잡는다. $\mathcal{O}(\sigma) \ne \emptyset$이므로 $O \in \mathcal{O}(\sigma)$가 있고, 순환 분해의 (1)에 의해 $k = |O| \ge 2$이다. $O \in \operatorname{Orb}_k(\sigma)$이므로 $|\operatorname{Orb}_k(\tau)| = |\operatorname{Orb}_k(\sigma)| \ge 1$이고, $O' \in \operatorname{Orb}_k(\tau)$가 있다. $x \in O$, $y \in O'$을 잡는다. 궤도 항목의 (2)에 의해 $O = O_\sigma(x)$, $O' = O_\tau(y)$이고, 그 (6)에 의해 $\sigma^0(x), \dots, \sigma^{k-1}(x)$는 서로 다르며 $O = \{\sigma^i(x) : 0 \le i \le k - 1\}$, $\sigma^k(x) = x$이고, $\tau$와 $y$에서도 같다.

둘째, 그 궤도끼리 맞춘다. $a_i = \sigma^{i-1}(x)$, $b_i = \tau^{i-1}(y)$($1 \le i \le k$)는 각각 서로 다른 원소이므로, [[conjugate-of-a-cycle|순환치환의 켤레]]의 (2)에 의해 모든 $i$에서 $\pi_1(a_i) = b_i$인 $\pi_1 \in S_X$가 있다. $\tau_1 = \pi_1^{-1}\tau\pi_1$로 둔다. $1 \le i \le k$이면 군의 거듭제곱의 (2)에 의해 $\tau(\tau^{i-1}(y)) = \tau^i(y)$이므로
$$\tau_1(a_i) = \pi_1^{-1}(\tau(b_i)) = \pi_1^{-1}(\tau^i(y))$$
이다. $i \le k - 1$이면 $\tau^i(y) = b_{i+1} = \pi_1(a_{i+1})$이므로 $\tau_1(a_i) = a_{i+1} = \sigma(a_i)$이다. $i = k$이면 $\tau^k(y) = y = b_1 = \pi_1(a_1)$이므로 $\tau_1(a_k) = a_1 = x = \sigma^k(x) = \sigma(a_k)$이다. 따라서 모든 $z \in O$에서 $\tau_1(z) = \sigma(z)$이다. 또 [[group-basic-properties|군의 기본 성질]]의 (5)에 의해 $\tau_1 = \pi_1^{-1}\tau(\pi_1^{-1})^{-1}$이므로 순환형 항목의 (4)에 의해 $\tau_1$은 $\tau$와, 따라서 $\sigma$와 순환형이 같다.

$O$는 $\tau_1$의 궤도이다. 실제로 정수 $i \ge 0$에서 $\tau_1^i(x) = \sigma^i(x)$이다($i = 0$이면 둘 다 $x$이고, $i$에서 성립하면 $\sigma^i(x) \in O$이므로 $\tau_1^{i+1}(x) = \tau_1(\sigma^i(x)) = \sigma(\sigma^i(x)) = \sigma^{i+1}(x)$). 호환을 곱하면 궤도의 개수가 하나 바뀐다의 (1)에 의해 $O_{\tau_1}(x) = O_\sigma(x) = O$이다.

셋째, 나머지에 귀납 가정을 쓴다. $Y = X - O$로 두면 $Y$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). (R)을 $\rho = \sigma$와 $\rho = \tau_1$에 쓰면 $\sigma|_Y, \tau_1|_Y \in S_Y$이고, 모든 자연수 $j$에서 $|\operatorname{Orb}_j(\sigma|_Y)|$와 $|\operatorname{Orb}_j(\tau_1|_Y)|$는 같은 수 $|\operatorname{Orb}_j(\sigma)| = |\operatorname{Orb}_j(\tau_1)|$에서 $j = k$일 때만 $1$을 뺀 것이므로 서로 같다. 곧 $\sigma|_Y$와 $\tau_1|_Y$는 순환형이 같다. 또 $|\mathcal{O}(\sigma|_Y)| = |\mathcal{O}(\sigma) - \{O\}| = m$이다. $P(m)$에 의해 $\rho\,\sigma|_Y\,\rho^{-1} = \tau_1|_Y$인 $\rho \in S_Y$가 있다.

넷째, 늘려서 맞춘다. $z \in Y$이면 $\hat\rho(z) = \rho(z)$, $z \in O$이면 $\hat\rho(z) = z$로 함수 $\hat\rho : X \to X$를 정한다. $\rho$는 $Y$에서 $Y$로의 전단사이고 $\hat\rho$는 $O$ 위에서 항등이므로, $\hat\rho$는 $Y$의 점을 $Y$의 점으로, $O$의 점을 $O$의 점으로 보내며 단사이고 전사이다. 곧 $\hat\rho \in S_X$이다. $\hat\rho\sigma = \tau_1\hat\rho$임을 본다. $z \in O$이면 궤도 항목의 (2)에 의해 $\sigma(z) \in O$이므로 $\hat\rho(\sigma(z)) = \sigma(z) = \tau_1(z) = \tau_1(\hat\rho(z))$이다. $z \in Y$이면 (R)에 의해 $\sigma(z) \in Y$이고, $\rho\,\sigma|_Y = \tau_1|_Y\,\rho$이므로
$$\begin{aligned} \hat\rho(\sigma(z)) &= \rho(\sigma|_Y(z)) = \tau_1|_Y(\rho(z)) \\ &= \tau_1(\hat\rho(z)) \end{aligned}$$
이다. 따라서 $\hat\rho\sigma\hat\rho^{-1} = \tau_1$이고, $\pi = \pi_1\hat\rho$로 두면 군의 기본 성질의 (6)의 $(ab)^{-1} = b^{-1}a^{-1}$에 의해
$$\begin{aligned} \pi\sigma\pi^{-1} &= \pi_1(\hat\rho\sigma\hat\rho^{-1})\pi_1^{-1} \\ &= \pi_1\tau_1\pi_1^{-1} = \tau \end{aligned}$$
이다. 이로써 $P(m + 1)$이 성립한다.

**(2)** 켤레류 항목의 정의에 의해 $\tau \in \operatorname{cl}(\sigma)$인 것은 정확히 $\sigma$와 $\tau$가 켤레일 때이고, (1)에 의해 이것은 순환형이 같을 때이다. $\tau$가 $i_X$와 순환형이 같으면 위의 $m = 0$의 경우에서 본 대로 $\tau = i_X$이므로 $\operatorname{cl}(i_X) = \{i_X\}$이다.

**(3)** [[conjugacy-class|켤레류]]의 (5)에 의해 $N$이 정규부분군인 것은 정확히 모든 $\sigma \in N$에서 $\operatorname{cl}(\sigma) \subseteq N$일 때이고, (2)에 의해 이것은 진술의 조건과 같다.

**(4)** (1)에 의해 $\tau = \pi\sigma\pi^{-1}$인 $\pi$가 있고, [[sign-of-a-permutation|치환의 부호]]의 (3)에 의해 $\operatorname{sgn} \tau = \operatorname{sgn} \sigma$이다. 부호의 (2)와 [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 둘 다 짝치환이거나 둘 다 홀치환이다.
:::

## 예시와 반례

:::example[S₄의 켤레류 다섯 개]
$X = \{1, 2, 3, 4\}$라 합시다. (2)에 의해 $S_4$의 켤레류는 순환형마다 하나씩입니다. 궤도의 크기로 나누면 다음 다섯 가지가 나옵니다.

- 모든 궤도가 원소 $1$개: $i$뿐입니다((2)의 $\operatorname{cl}(i_X) = \{i_X\}$). 원소 $1$개.
- 원소 $2$개인 궤도 하나와 고정점 둘: [[cycle-permutation|순환치환]]의 (8)에 의해 호환입니다. 호환 $(a\ b)$는 받침 $\{a, b\}$로 정해지므로(순환치환의 (2), (5)) $(1\ 2)$, $(1\ 3)$, $(1\ 4)$, $(2\ 3)$, $(2\ 4)$, $(3\ 4)$의 원소 $6$개.
- 원소 $3$개인 궤도 하나와 고정점 하나: 순환치환의 (8)에 의해 길이 $3$인 순환치환이고, [[alternating-group|교대군]]의 (8)에 의해 그 (5)의 $C$, 원소 $8$개.
- 원소 $2$개인 궤도 둘: $|X| - |\operatorname{Orb}| = 4 - 2 = 2$가 짝수이므로 [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 짝치환이고, 교대군의 (5)에 의해 $\{i\} \cup C \cup D$에 속합니다. $i$도 $C$의 원소도 원소 $2$개인 궤도를 갖지 않으므로 $D$에 속하고, 거꾸로 $D$의 세 원소는 이 순환형입니다. 원소 $3$개.
- 원소 $4$개인 궤도 하나: 그 궤도는 $X$ 자체이고([[subset-of-finite-set|유한집합의 부분집합]]의 (2)), 순환치환의 (8)에 의해 길이 $4$인 순환치환입니다.

이 다섯 경우가 모든 치환을 덮습니다. 궤도는 $X$의 분할이고 원소가 $4$개 이하입니다. 원소 $4$개인 궤도가 있으면 다섯째 경우입니다. 원소 $3$개인 궤도가 있으면 남은 한 점의 궤도는 그 점 하나뿐이므로 셋째 경우입니다. 둘 다 아니고 원소 $2$개인 궤도가 있으면, 남은 두 점의 궤도는 그 두 점의 집합이거나 각 점 하나뿐이므로 넷째나 둘째 경우입니다. 원소가 둘 이상인 궤도가 없으면 첫째 경우입니다. 따라서 켤레류는 이 다섯 개이고, $S_4$의 분할을 이루며, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_4| = 24$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 길이 $4$인 순환치환은 $24 - 1 - 6 - 8 - 3 = 6$개입니다.
:::

:::counterexample[순환형이 같지만 A₄에서는 켤레가 아닌 두 치환]
(1)은 $S_X$ 안의 켤레를 말합니다. 더 작은 군 안에서는 순환형이 같아도 켤레가 아닐 수 있습니다. $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 둘 다 길이 $3$인 순환치환이므로 $S_4$에서 켤레입니다. 그런데 $\pi(1\ 2\ 3)\pi^{-1} = (1\ 3\ 2)$인 $\pi \in S_4$를 모두 찾아봅시다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 왼쪽은 $(\pi(1)\ \pi(2)\ \pi(3))$이고, 이것이 $(1\ 3\ 2)$와 같으므로 받침을 비교하면 $\{\pi(1), \pi(2), \pi(3)\} = \{1, 2, 3\}$, 따라서 $\pi(4) = 4$입니다. 또 $\pi(2)$는 $(1\ 3\ 2)$가 $\pi(1)$을 보내는 곳이고 $\pi(3)$은 $\pi(2)$를 보내는 곳입니다. $\pi(1) = 1, 2, 3$에 따라 $\pi$는 $(2\ 3)$, $(1\ 2)$, $(1\ 3)$이고, 셋 다 호환이므로 홀치환입니다. 따라서 그런 $\pi$는 $A_4$에 없고, $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 $A_4$에서 켤레가 아닙니다.
:::

## 확인 질문

:::check[$S_5$에서 $(1\ 2)(3\ 4)$와 켤레인 것은 $(1\ 3)(2\ 5)$와 $(1\ 2\ 3)(4\ 5)$ 가운데 어느 것인가?]
$(1\ 3)(2\ 5)$입니다. $(1\ 2)(3\ 4)$와 $(1\ 3)(2\ 5)$는 둘 다 원소가 $2$개인 궤도 둘과 고정점 하나를 가지므로 순환형이 같고, (1)에 의해 켤레입니다. $(1\ 2\ 3)(4\ 5)$는 원소가 $3$개인 궤도를 가지므로 순환형이 다르고 켤레가 아닙니다.
:::

:::check[$X = \{1, 2, 3, 4\}$에서 같은 순환형의 치환 전체의 집합 가운데 $S_X$의 부분군인 것은 무엇인가?]
$\{i_X\}$ 하나뿐입니다. 부분군은 항등원 $i_X$를 품고, (2)에 의해 $i_X$와 순환형이 같은 치환은 $i_X$뿐이므로, $i_X$를 품는 순환형의 집합은 $\{i_X\}$뿐입니다. $\{i_X\}$는 부분군입니다.
:::
