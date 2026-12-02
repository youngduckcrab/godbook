---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 7, 9, 11 (p.71) — 문제 '원소가 다섯인 집합 위의 위수가 6인 치환'과 같은 종류(궤도의 크기로 대칭군과 교대군의 원소의 위수를 정하기). 출처는 S₇, A₇ 의 위수 전체, A₈ 의 위수 26, A₅ 의 순환 구조를 묻고, 이 문제는 원소가 다섯인 집합에서 위수가 6인 치환을 모두 정하고 그것이 홀치환임을 보인다"
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 18 (p.72) — 문제 '교대군의 중심'과 같은 발상(n ≥ 4 이면 교환되지 않는 짝치환을 찾는다). 출처는 A_n 이 아벨군이 아님을 보이게 하고, 이 문제는 항등치환이 아닌 모든 짝치환에 교환되지 않는 짝치환을 찾아 중심이 자명함을 보인다"
added: 2026-12-02
---

:::exercise[서로소인 세 순환치환의 곱의 거듭제곱]
$X = \{1, 2, \dots, 9\}$이고 $\sigma = (1\ 7)(3\ 8)(2\ 4\ 6\ 9\ 5) \in S_X$라 하자.

1. $\sigma$의 순환형과 $\operatorname{ord}(\sigma)$를 구하라.
2. $\sigma^2$과 $\sigma^5$를 각각 서로소인 순환치환의 곱으로 나타내고, 순환형과 위수를 구하라.
3. $\sigma^m = \sigma^{-1}$인 정수 $m$을 모두 구하라.
:::

:::solution
$\gamma_1 = (1\ 7)$, $\gamma_2 = (3\ 8)$, $\gamma_3 = (2\ 4\ 6\ 9\ 5)$로 두자. 세 순환치환에 쓰인 원소가 겹치지 않으므로 [[cycle-permutation|순환치환]]의 (6)에 의해 서로 다른 자리의 두 항은 서로소이고, $\sigma = \gamma_1\gamma_2\gamma_3$이다.

1. *순환형.* [[cycle-type-of-a-permutation|치환의 순환형]]의 (2)에 의해, $k \ge 2$에서 $|\operatorname{Orb}_k(\sigma)|$는 길이가 $k$인 $\gamma_i$의 개수이므로 $|\operatorname{Orb}_2(\sigma)| = 2$, $|\operatorname{Orb}_5(\sigma)| = 1$이고 그 밖의 $k \ge 2$에서는 $0$이다. 순환치환의 (2)에 의해 세 받침은 $\{1, 7\}$, $\{3, 8\}$, $\{2, 4, 5, 6, 9\}$이고, [[support-of-a-permutation|치환의 받침]]의 (5)의 (ii)에 의해 $\operatorname{supp} \sigma$는 그 합집합 $X$이다. 순환형의 (1)에 의해 $|\operatorname{Orb}_1(\sigma)| = |X - \operatorname{supp} \sigma| = 0$이다. 곧 순환형은 원소가 $2$개인 궤도 둘, $5$개인 궤도 하나이고 고정점은 없다.

   *위수.* [[order-of-a-permutation|치환의 위수]]의 (3)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{2, 2, 5\} = \operatorname{lcm}\{2, 5\}$이다. $\gcd(2, 5) = 1$이므로 [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{ord}(\sigma) = 2 \cdot 5 = 10$이다.

2. 치환의 받침의 (5)의 (iv)에 의해, $x \in \operatorname{supp} \gamma_i$이면 모든 정수 $m$에서 $\sigma^m(x) = \gamma_i^m(x)$이다. 순환치환의 (5)에 의해 $\gamma_1^2 = \gamma_2^2 = i_X$이고, (4)에 의해 $\gamma_3^5 = i_X$이다.

   *$\sigma^2$.* $x \in \{1, 7, 3, 8\}$이면 $\sigma^2(x) = x$이다. $\gamma_3$은 $2 \to 4 \to 6 \to 9 \to 5 \to 2$로 보내므로 $\gamma_3^2$은 $2 \to 6$, $6 \to 5$, $5 \to 4$, $4 \to 9$, $9 \to 2$로 보낸다. 따라서
   $$
   \sigma^2 = (2\ 6\ 5\ 4\ 9)
   $$
   이고, 이것은 길이 $5$인 순환치환이다. 순환형의 (6)에 의해 그 순환형은 원소가 $5$개인 궤도 하나와 고정점 $4$개이고, 순환치환의 (4)에 의해 $\operatorname{ord}(\sigma^2) = 5$이다.

   *$\sigma^5$.* $x \in \{2, 4, 5, 6, 9\}$이면 $\sigma^5(x) = \gamma_3^5(x) = x$이다. [[laws-of-exponents|지수법칙]]의 (1)에 의해 $\gamma_1^5 = (\gamma_1^2)^2\gamma_1 = \gamma_1$이므로($\gamma_1^4 = (\gamma_1^2)^2$는 지수법칙의 (2)) $\sigma^5(1) = 7$, $\sigma^5(7) = 1$이고, 같은 방법으로 $\sigma^5(3) = 8$, $\sigma^5(8) = 3$이다. [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (2)에 의해 $(1\ 7)(3\ 8)$의 값이 이와 같으므로
   $$
   \sigma^5 = (1\ 7)(3\ 8)
   $$
   이다. 순환형의 (2)와 (1)에 의해 그 순환형은 원소가 $2$개인 궤도 둘과 고정점 $5$개이고, 치환의 위수의 (3)에 의해 $\operatorname{ord}(\sigma^5) = \operatorname{lcm}\{2, 2\} = \operatorname{lcm}\{2\} = 2$이다(최소공배수의 (4)의 (i)).

3. [[order-of-an-element|원소의 위수]]의 (8)에 의해 $\sigma^m = \sigma^{-1}$인 것은 정확히 $\sigma^{m-(-1)} = \sigma^{m+1} = i_X$일 때이고, 원소의 위수의 (2)와 1에 의해 이것은 정확히 $10 \mid m + 1$일 때이다. 따라서 구하는 $m$은 정수 $t$에 대한 $m = 10t - 1$, 곧 $\dots, -11, -1, 9, 19, \dots$이다.
:::

:::exercise[원소가 다섯인 집합 위의 위수가 6인 치환]
$X$가 원소를 $5$개 갖는 유한집합이고 $\sigma \in S_X$라 하자.

1. $\operatorname{ord}(\sigma) = 6$인 것은 정확히 $\sigma$의 궤도가 둘뿐이고 그 하나는 원소가 $3$개, 다른 하나는 원소가 $2$개일 때임을 보여라.
2. 위수가 $6$인 $S_X$의 원소는 모두 홀치환임을 보여라. 따라서 $A_X$에는 위수가 $6$인 원소가 없다. 또 $S_X$에 위수가 $6$인 원소가 있음을 보여라.
:::

:::solution
1. *($\Rightarrow$)* $\operatorname{ord}(\sigma) = 6$이라 하자. [[order-of-a-permutation|치환의 위수]]의 (1)을 $m = 6$에 쓰면 $\sigma^6 = i_X$이므로 $\sigma$의 모든 궤도 $O$에서 $|O| \mid 6$이다. [[cycle-type-of-a-permutation|치환의 순환형]]의 (1)에 의해 원소가 $5$개보다 많은 궤도는 없다. $6$의 양의 약수는 $1, 2, 3, 6$이므로([[prime-number|소수]]의 진술에 의해 양의 약수는 $6$ 이하이고 $4$, $5$는 $6$을 나누지 않는다) 모든 궤도의 원소의 개수는 $1$, $2$, $3$ 가운데 하나이다.

   - 원소가 $3$개인 궤도가 없다고 하자. 그러면 모든 궤도의 원소의 개수가 $1$이나 $2$이므로 $2$를 나누고, 치환의 위수의 (1)에 의해 $\sigma^2 = i_X$이다. [[order-of-an-element|원소의 위수]]의 정의에 의해 $\operatorname{ord}(\sigma) \le 2$가 되어 $6$이라는 것에 어긋난다. 따라서 원소가 $3$개인 궤도 $O$가 있다.
   - 원소가 $2$개인 궤도가 없다고 하자. 그러면 모든 궤도의 원소의 개수가 $1$이나 $3$이므로 $3$을 나누고, 같은 방법으로 $\sigma^3 = i_X$, $\operatorname{ord}(\sigma) \le 3$이 되어 어긋난다. 따라서 원소가 $2$개인 궤도 $O'$이 있다.

   $|O| \ne |O'|$이므로 $O \ne O'$이고, [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 궤도 전체는 $X$의 [[partition|분할]]이므로 분할의 조건 3에 의해 $O \cap O' = \emptyset$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|O \cup O'| = 5$이고, $O \cup O' \subseteq X$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $O \cup O' = X$이다. 이제 $P$가 $\sigma$의 궤도이면 분할의 조건 1에 의해 $P$는 원소 $y$를 갖고, $y$는 $O$나 $O'$에 든다. $y \in O$이면 $P \cap O \ne \emptyset$이므로 분할의 조건 3에 의해 $P = O$이고, 같은 방법으로 $y \in O'$이면 $P = O'$이다. 따라서 $\sigma$의 궤도는 $O$와 $O'$ 둘뿐이다.

   *($\Leftarrow$)* 궤도가 원소 $3$개인 것과 $2$개인 것 둘뿐이면, $X \ne \emptyset$이므로 치환의 위수의 (2)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{3, 2\}$이다. $\gcd(3, 2) = 1$이므로 [[least-common-multiple|최소공배수]]의 (5)에 의해 이것은 $6$이다.

2. $\operatorname{ord}(\sigma) = 6$이면 1에 의해 $|\operatorname{Orb}(\sigma)| = 2$이고 $|X| - |\operatorname{Orb}(\sigma)| = 5 - 2 = 3$은 홀수이다. [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\sigma$는 짝치환이 아니고, 따라서 홀치환이다. [[alternating-group|교대군]]의 정의에 의해 $\sigma \notin A_X$이다. $A_X$의 원소의 위수는 원소의 위수의 (9)에 의해 군 $A_X$에서 정하든 $S_X$에서 정하든 같으므로, $A_X$에는 위수가 $6$인 원소가 없다.

   *있다는 것.* [[finite-set|유한집합]]의 정의에 의해 전단사 $g : \{1, \dots, 5\} \to X$가 있고, $a_i = g(i)$로 두면 $a_1, \dots, a_5$는 서로 다르다. [[cycle-permutation|순환치환]]의 (6)에 의해 $(a_1\ a_2\ a_3)$과 $(a_4\ a_5)$는 서로소이므로, 치환의 위수의 (3)에 의해 $\operatorname{ord}\bigl((a_1\ a_2\ a_3)(a_4\ a_5)\bigr) = \operatorname{lcm}\{3, 2\} = 6$이다.
:::

:::exercise[치환과 그 역치환의 켤레]
$X$가 유한집합이라 하자.

1. 모든 $\sigma \in S_X$에서 $\sigma$와 $\sigma^{-1}$은 군 $S_X$에서 켤레임을 보여라.
2. $X = \{1, 2, 3, 4, 5\}$이고 $\sigma = (1\ 2\ 3\ 4\ 5)$일 때 $\pi\sigma\pi^{-1} = \sigma^{-1}$인 $\pi$를 $A_5$에서 하나 찾아라.
:::

:::solution
1. [[orbits-of-a-permutation|치환의 궤도]]의 (3)에 의해 모든 $x \in X$에서 $O_{\sigma^{-1}}(x) = O_\sigma(x)$이므로
   $$
   \begin{aligned}
   \operatorname{Orb}(\sigma^{-1}) &= \{O_{\sigma^{-1}}(x) : x \in X\} \\
   &= \{O_\sigma(x) : x \in X\} = \operatorname{Orb}(\sigma)
   \end{aligned}
   $$
   이다([[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 기호). 따라서 [[cycle-type-of-a-permutation|치환의 순환형]]의 정의에 의해 모든 자연수 $k$에서 $\operatorname{Orb}_k(\sigma^{-1}) = \operatorname{Orb}_k(\sigma)$이고, $\sigma$와 $\sigma^{-1}$은 순환형이 같다. [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)에 의해 둘은 $S_X$에서 켤레이다. ($X = \emptyset$이어도 이 논의는 그대로 성립하고, 그때 $\sigma = \sigma^{-1} = i_X$이다.)

2. [[cycle-permutation|순환치환]]의 (1)에 의해 $\sigma^{-1} = (5\ 4\ 3\ 2\ 1)$이다. $\pi = (1\ 5)(2\ 4)$로 두자. 순환치환의 (6)에 의해 두 호환은 서로소이고, [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (2)에 의해 $\pi$는 $1, 2, 3, 4, 5$를 차례로 $5, 4, 3, 2, 1$로 보낸다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해
   $$
   \begin{aligned}
   \pi\sigma\pi^{-1} &= (\pi(1)\ \pi(2)\ \pi(3)\ \pi(4)\ \pi(5)) \\
   &= (5\ 4\ 3\ 2\ 1) = \sigma^{-1}
   \end{aligned}
   $$
   이다. [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 두 호환은 홀치환이고, (4)에 의해 그 곱 $\pi$는 짝치환이므로 $\pi \in A_5$이다.
:::

:::exercise[교대군의 중심]
$X$가 유한집합이라 하자. 중심은 [[subgroup-examples|부분군의 예]]의 (5)의 것이다.

1. $|X| \ge 4$이면 $Z(A_X) = \{i_X\}$임을 보여라.
2. $|X| = 3$이면 $Z(A_X) = A_X$이고 이것은 원소가 $3$개임을 보여라. 또 $|X| \le 2$이면 $Z(A_X) = A_X = \{i_X\}$임을 보여라. 따라서 $Z(A_X) = \{i_X\}$인 것은 정확히 $|X| \ne 3$일 때이다.
:::

:::solution
1. $i_X$는 $A_X$의 모든 원소와 교환되므로 $i_X \in Z(A_X)$이다. $\sigma \in A_X$이고 $\sigma \ne i_X$라 하자. 두 함수가 다르므로 $\sigma(a) \ne a$인 $a \in X$가 있고, $b = \sigma(a)$로 두면 $a \ne b$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $X - \{a, b\}$는 원소를 $|X| - 2 \ge 2$개 가지므로 서로 다른 두 원소 $c$, $d$를 갖는다(원소가 $k \ge 2$개이면 [[finite-set|유한집합]]의 정의의 전단사 $g : \{1, \dots, k\} \to X - \{a, b\}$에서 $g(1) \ne g(2)$이다). $b$, $c$, $d$는 서로 다르므로 $\rho = (b\ c\ d)$는 길이 $3$인 [[cycle-permutation|순환치환]]이고, [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 짝치환이므로 $\rho \in A_X$이다. $a \notin \{b, c, d\}$이므로 순환치환의 표기의 정의에 의해 $\rho(a) = a$이고 $\rho(b) = c$이다. 따라서
   $$
   \begin{aligned}
   (\sigma\rho)(a) &= \sigma(a) = b, \\
   (\rho\sigma)(a) &= \rho(b) = c
   \end{aligned}
   $$
   이고 $b \ne c$이므로 $\sigma\rho \ne \rho\sigma$이다. 곧 $\sigma \notin Z(A_X)$이다. 따라서 $Z(A_X) = \{i_X\}$이다.

2. *$|X| = 3$.* [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_X| = 3! = 6$이다. $X$에는 서로 다른 두 원소가 있으므로 [[alternating-group|교대군]]의 (2)에 의해 $2 \cdot |A_X| = 6$, 곧 $|A_X| = 3$이다. $3$은 소수이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $A_X$는 순환군이고, [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 아벨군이다. 부분군의 예의 (5)에 의해 $Z(A_X) = A_X$이고, 이것은 원소가 $3$개이므로 $\{i_X\}$가 아니다.

   *$|X| \le 2$.* [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $A_X = \{i_X\}$이다. $Z(A_X) \subseteq A_X$이고 $i_X \in Z(A_X)$이므로 $Z(A_X) = \{i_X\} = A_X$이다.

   1과 함께 보면, $Z(A_X) = \{i_X\}$인 것은 $|X| \le 2$이거나 $|X| \ge 4$일 때, 곧 정확히 $|X| \ne 3$일 때이다. [[center-of-symmetric-group|대칭군의 중심]]의 (3)에서는 예외가 $|X| = 2$였던 것과 비교해 보라.
:::

:::exercise[호환이나 길이 3인 순환치환을 품는 정규부분군]
$X$가 유한집합이고 $N$이 $S_X$의 정규부분군이라 하자.

1. $N$이 호환을 하나라도 원소로 가지면 $N = S_X$임을 보여라.
2. $N$이 길이 $3$인 순환치환을 하나라도 원소로 가지면 $A_X \subseteq N$이고, $N = A_X$이거나 $N = S_X$임을 보여라.
:::

:::solution
1. $\tau \in N$이 호환이고 $\tau'$이 $S_X$의 아무 호환이라 하자. [[cycle-type-of-a-permutation|치환의 순환형]]의 (6)을 $k = 2$에 쓰면, $\tau$와 $\tau'$은 둘 다 원소가 $2$개인 궤도가 $1$개, 원소가 $1$개인 궤도가 $|X| - 2$개이고 다른 크기의 궤도가 없다. 따라서 둘은 순환형이 같고, [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (3)에 의해 $\tau' \in N$이다. 곧 $S_X$의 호환 전체의 집합 $T$는 $N$에 포함된다. [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)에 의해 $S_X = \langle T \rangle$이고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle T \rangle \subseteq N$이므로 $N = S_X$이다.

2. 1과 같은 방법으로, 순환형의 (6)을 $k = 3$에 쓰면 길이 $3$인 순환치환은 모두 순환형이 같으므로 대칭군의 켤레류의 (3)에 의해 길이 $3$인 순환치환 전체의 집합 $C$가 $N$에 포함된다. 길이 $3$인 순환치환의 곱의 (3)에 의해 $A_X = \langle C \rangle$이고, 부분집합으로 생성한 부분군의 (2)에 의해 $A_X \subseteq N$이다.

   *홀치환이 있는 경우.* $N$에 홀치환 $\omega$가 있다고 하자. $\rho \in S_X$가 홀치환이면 [[parity-of-a-permutation|치환의 홀짝]]의 (4)에 의해 $\omega^{-1}$은 홀치환이고 $\omega^{-1}\rho$는 짝치환이므로 $\omega^{-1}\rho \in A_X \subseteq N$이다. $N$은 부분군이므로 $\rho = \omega(\omega^{-1}\rho) \in N$이다. 치환의 홀짝의 (2)에 의해 $S_X$의 모든 원소는 짝치환이거나 홀치환이므로 $S_X \subseteq N$, 곧 $N = S_X$이다.

   *홀치환이 없는 경우.* $N$의 모든 원소가 짝치환이므로 $N \subseteq A_X$이고, 위와 합쳐 $N = A_X$이다.
:::

:::exercise[S₄에서 켤레로 닫혀 있는 집합 {i} ∪ C]
$X = \{1, 2, 3, 4\}$이고 $i$는 그 항등치환, $C$는 [[alternating-group|교대군]]의 (5)의 집합(길이 $3$인 순환치환 여덟 개)이며 $M = \{i\} \cup C$라 하자.

1. $\sigma \in M$이고 $\tau \in S_4$가 $\sigma$와 순환형이 같으면 $\tau \in M$임을 보여라.
2. $M$은 $S_4$의 부분군이 아님을 보여라. 곧 [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (3)의 판정은 부분군에 대한 것이고, 부분군이라는 가정 없이는 정규부분군을 얻지 못한다.
3. $M$을 포함하는 $S_4$의 정규부분군 가운데 가장 작은 것은 $A_4$임을 보여라.
:::

:::solution
1. $\sigma = i$이면 대칭군의 켤레류의 (1)에 의해 $\tau$는 $i$와 켤레이고, 그 (2)에 의해 $\operatorname{cl}(i) = \{i\}$이므로 $\tau = i \in M$이다. $\sigma \in C$이면 대칭군의 켤레류의 (1)에 의해 $\tau = \pi\sigma\pi^{-1}$인 $\pi \in S_4$가 있다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $\tau$는 길이 $3$인 순환치환이고, 교대군의 (8)에 의해 $\tau \in C \subseteq M$이다.

2. $(1\ 2\ 3)$과 $(1\ 2\ 4)$는 $C$의 원소이다. 곱 $(1\ 2\ 3)(1\ 2\ 4)$는 $(1\ 2\ 4)$를 먼저 적용하므로
   $$
   \begin{gathered}
   1 \to 2 \to 3, \quad 2 \to 4 \to 4, \\
   3 \to 3 \to 1, \quad 4 \to 1 \to 2
   \end{gathered}
   $$
   이고, 이것은 $(1\ 3)(2\ 4)$의 값과 같다. $(1\ 3)(2\ 4)$는 교대군의 (5)의 $D$의 원소이고, 거기에 적은 열두 치환은 서로 다르므로 $(1\ 3)(2\ 4)$는 $i$도 $C$의 원소도 아니다. 곧 $M$의 두 원소의 곱이 $M$에 없으므로 $M$은 [[subgroup|부분군]]이 아니다. 1에 의해 $M$은 대칭군의 켤레류의 (3)의 조건을 만족하지만 부분군이 아니므로 정규부분군이 아니다.

3. 교대군의 (1)에 의해 $A_4$는 $S_4$의 정규부분군이다. $i$는 짝치환이고 $C$의 원소는 [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 짝치환이므로 $M \subseteq A_4$이다. 거꾸로 $N$이 $M$을 포함하는 $S_4$의 정규부분군이면 $C \subseteq N$이고, [[products-of-three-cycles|길이 3인 순환치환의 곱]]의 (3)과 교대군의 (8)에 의해 $A_4 = \langle C \rangle$이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $A_4 \subseteq N$이다. 따라서 $A_4$가 가장 작은 것이다.
:::
