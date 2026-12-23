---
title: 대칭군의 켤레류의 크기와 중심화 부분군
title_en: Sizes of conjugacy classes and centralizers in the symmetric group
aliases: [대칭군의 켤레류의 크기, 대칭군의 중심화 부분군, 중심화 부분군의 위수, centralizer in the symmetric group, size of a conjugacy class of the symmetric group]
kind: theorem
field: group-theory
msc: ["20B30", "05A15"]
level: undergrad
summary: 순환형의 분할이 λ 인 치환과 교환되는 치환의 개수는 λ 의 항들의 곱과 같은 항의 개수의 계승들의 곱이고, 그런 치환은 n! 을 이 수로 나눈 개수만큼 있다. 항이 서로 다르면 중심화 부분군은 궤도마다 돌리기만 하는 치환으로 이루어지고, 그것이 교대군에 포함되는 것은 항이 모두 홀수이고 서로 다를 때이다.
requires: [finite-set, number-of-elements-is-unique, injective-surjective-bijective, integer-partition, symmetric-group, order-of-symmetric-group, power-in-a-group, cycle-permutation, support-of-a-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, cycle-type-of-a-permutation, cycle-decomposition, conjugacy-class, partitions-and-cycle-types, centralizer-and-normalizer, orbit-stabilizer-theorem, lagrange-theorem, parity-of-a-permutation, sign-of-a-permutation, alternating-group, finite-product-in-a-group, number-of-functions, finite-product, rearranging-a-finite-product, prime-power-divisors, factorial-from-zero, congruence-modulo-n, partition, sum-over-a-finite-set-in-an-abelian-group, conjugacy-classes-of-s5-and-a5, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, Theorem 4.46 의 증명 (p.61); 4.15 The Frobenius character formula, Theorem 4.47 의 증명 (p.62)"
    checked: original
    note: "출처는 길이 m 인 순환이 i_m 개인 치환 g 의 중심화 부분군의 위수가 ∏ m^{i_m} i_m! 이라는 것을 'it is easy to see' 라 하고 그 군을 S_{i_m} 과 (ℤ/mℤ)^{i_m} 의 반직곱들의 곱으로 적는다(p.61). (1)의 등식이다. p.62 는 켤레류의 크기를 n!/∏ m^{i_m} i_m! 로 쓴다. (2)의 등식이다. 이 항목의 증명은 반직곱을 쓰지 않고 치환 h 를 '궤도를 옮기는 방법' 과 '궤도마다 고른 점의 상' 의 짝으로 센다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.5. Cauchy product, Hall inner product, self-duality, Proposition 2.5.15 (pp.63–64), Remark 2.5.16 (p.64)"
    checked: original
    note: "기호 z_λ 는 출처 Proposition 2.5.15 의 것이고, 이 항목의 정의와 같은 수이다. Remark 2.5.16 은 z_λ 가 순환형이 λ 인 치환의 S_n 에서의 중심화 부분군의 크기라고 적고 증명은 다른 두 책을 가리킨다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $n = |X| \ge 0$이라 하자. $S_X$, $i_X$, $S_n$은 [[symmetric-group|대칭군]], 거듭제곱 $\sigma^a$($a \in \mathbb{Z}$)는 [[power-in-a-group|군의 거듭제곱]], 켤레류 $\operatorname{cl}(\sigma)$는 [[conjugacy-class|켤레류]], 중심화 부분군 $C_{S_X}(\sigma) = \{h \in S_X : h\sigma = \sigma h\}$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 교대군 $A_X$, $A_n$은 [[alternating-group|교대군]], 궤도는 [[orbits-of-a-permutation|치환의 궤도]], 원소가 둘 이상인 궤도 전체의 집합 $\mathcal{O}(\sigma)$와 순환치환 $\sigma_O$는 [[cycle-decomposition|순환 분해]], $\sigma$의 순환형의 분할 $\lambda(\sigma)$는 [[partitions-and-cycle-types|순환형의 분할]]의 것이다. 수의 분할과 $m_k(\lambda)$는 [[integer-partition|수의 분할과 합성열]], 계승은 [[factorial-from-zero|0부터의 계승]]($0! = 1$), $k^m$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]($k^0 = 1$), 정수의 열의 곱은 [[finite-product|유한 곱]]의 것이다.

$\lambda$가 $n$의 분할이고 $n \ge 1$이면 $k$번째 항이 $k^{m_k(\lambda)} \cdot m_k(\lambda)!$인 길이 $n$인 열의 곱을 $z_\lambda$로 쓴다. $n = 0$이면 $z_\emptyset = 1$로 정한다. $n \ge 1$이고 $\ell = \ell(\lambda)$이면
$$
\begin{aligned}
z_\lambda = {}&(\lambda_1 \lambda_2 \cdots \lambda_\ell) \\
&\cdot \bigl(m_1(\lambda)!\, m_2(\lambda)! \cdots m_n(\lambda)!\bigr)
\end{aligned}
$$
이다.

다음이 성립한다. 아래에서 $\sigma \in S_X$이고 $\lambda = \lambda(\sigma)$이다.

1. (중심화 부분군의 위수) $|C_{S_X}(\sigma)| = z_\lambda$이다.
2. (켤레류의 크기) $|\operatorname{cl}(\sigma)| \cdot z_\lambda = n!$이다. 곧 $n$의 분할 $\mu$마다 순환형의 분할이 $\mu$인 $S_X$의 치환은 $n!/z_\mu$개이다. 여기서 $n!/z_\mu$는 $q \cdot z_\mu = n!$인 단 하나의 정수 $q$이다.
3. (궤도마다 돌리는 치환) 각 궤도 $O \in \operatorname{Orb}(\sigma)$에 정수 $a_O$를 정하고, $O \in \operatorname{Orb}(\sigma)$이고 $y \in O$일 때 $h(y) = \sigma^{a_O}(y)$인 함수 $h : X \to X$를 잡는다.
   - (i) $h \in C_{S_X}(\sigma)$이고, $\mathcal{O}(\sigma)$의 원소를 겹치지 않게 모두 늘어놓은 열이 $O_1, \dots, O_m$($m \ge 0$)이면 $h = \sigma_{O_1}^{a_{O_1}} \cdots \sigma_{O_m}^{a_{O_m}}$이다.
   - (ii) $\lambda$의 항이 서로 다르면 $C_{S_X}(\sigma)$의 모든 원소는 (i)의 꼴이다. 이때 $n \ge 1$이면 $|C_{S_X}(\sigma)| = \lambda_1 \lambda_2 \cdots \lambda_\ell$이다.
4. (교대군에 포함되는 경우) $C_{S_X}(\sigma) \subseteq A_X$인 것은 정확히 $\lambda$의 항이 모두 홀수이고 서로 다를 때이다. 이 조건은 $C_{S_X}(\sigma)$에 홀치환이 없다는 것과 같다.
5. (작은 경우) $3 \le n \le 6$일 때 $n$의 분할 $\lambda$마다 $z_\lambda$와, 순환형의 분할이 $\lambda$인 $S_n$의 치환의 개수 $c_\lambda = n!/z_\lambda$는 다음과 같다.
   - $n = 3$과 $n = 4$:
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (3) & 3 & 2 \\
     (2, 1) & 2 & 3 \\
     (1^3) & 6 & 1
     \end{array}
     $$
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (4) & 4 & 6 \\
     (3, 1) & 3 & 8 \\
     (2^2) & 8 & 3 \\
     (2, 1^2) & 4 & 6 \\
     (1^4) & 24 & 1
     \end{array}
     $$
   - $n = 5$와 $n = 6$:
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (5) & 5 & 24 \\
     (4, 1) & 4 & 30 \\
     (3, 2) & 6 & 20 \\
     (3, 1^2) & 6 & 20 \\
     (2^2, 1) & 8 & 15 \\
     (2, 1^3) & 12 & 10 \\
     (1^5) & 120 & 1
     \end{array}
     $$
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (6) & 6 & 120 \\
     (5, 1) & 5 & 144 \\
     (4, 2) & 8 & 90 \\
     (4, 1^2) & 8 & 90 \\
     (3^2) & 18 & 40 \\
     (3, 2, 1) & 6 & 120 \\
     (3, 1^3) & 18 & 40 \\
     (2^3) & 48 & 15 \\
     (2^2, 1^2) & 16 & 45 \\
     (2, 1^4) & 48 & 15 \\
     (1^6) & 720 & 1
     \end{array}
     $$

$c_\lambda$는 이 항목의 (5)에서만 쓰는 이름이다. $S_5$의 줄은 [[conjugacy-classes-of-s5-and-a5|S₅와 A₅의 켤레류]]의 (1)이 센 것과 같은 수이다. 증명에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (L3)을 쓰고, 정수끼리의 합과 곱이 정수라는 것과 짝수와 홀수에 관한 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $X$ be a finite set and $n = |X| \ge 0$. $S_X$, $i_X$, $S_n$, powers $\sigma^a$ ($a \in \mathbb{Z}$), conjugacy classes $\operatorname{cl}(\sigma)$, the centralizer $C_{S_X}(\sigma) = \{h \in S_X : h\sigma = \sigma h\}$, the alternating groups $A_X$, $A_n$, orbits, the set $\mathcal{O}(\sigma)$ of orbits with at least two elements with the cycles $\sigma_O$, and the cycle type $\lambda(\sigma)$ as a partition are those of their entries. Integer partitions and $m_k(\lambda)$ are as in the entry on integer partitions, factorials are those starting from $0$ ($0! = 1$), $k^m$ is as in the entry on divisors of prime powers ($k^0 = 1$), and products of sequences of integers are finite products.

If $\lambda$ is a partition of $n$ and $n \ge 1$, we write $z_\lambda$ for the product of the sequence of length $n$ whose $k$th term is $k^{m_k(\lambda)} \cdot m_k(\lambda)!$. For $n = 0$ we put $z_\emptyset = 1$. If $n \ge 1$ and $\ell = \ell(\lambda)$, then
$$
\begin{aligned}
z_\lambda = {}&(\lambda_1 \lambda_2 \cdots \lambda_\ell) \\
&\cdot \bigl(m_1(\lambda)!\, m_2(\lambda)! \cdots m_n(\lambda)!\bigr)
\end{aligned}
$$

The following hold, where $\sigma \in S_X$ and $\lambda = \lambda(\sigma)$.

1. (Order of the centralizer) $|C_{S_X}(\sigma)| = z_\lambda$.
2. (Size of the conjugacy class) $|\operatorname{cl}(\sigma)| \cdot z_\lambda = n!$. That is, for each partition $\mu$ of $n$ there are $n!/z_\mu$ permutations in $S_X$ whose cycle type as a partition is $\mu$. Here $n!/z_\mu$ is the only integer $q$ with $q \cdot z_\mu = n!$.
3. (Permutations rotating each orbit) Fix an integer $a_O$ for each orbit $O \in \operatorname{Orb}(\sigma)$ and let $h : X \to X$ be the function with $h(y) = \sigma^{a_O}(y)$ for $O \in \operatorname{Orb}(\sigma)$ and $y \in O$.
   - (i) $h \in C_{S_X}(\sigma)$, and if $O_1, \dots, O_m$ ($m \ge 0$) is a sequence listing all elements of $\mathcal{O}(\sigma)$ without repetition, then $h = \sigma_{O_1}^{a_{O_1}} \cdots \sigma_{O_m}^{a_{O_m}}$.
   - (ii) If the parts of $\lambda$ are distinct, every element of $C_{S_X}(\sigma)$ has the form in (i). In this case, if $n \ge 1$, then $|C_{S_X}(\sigma)| = \lambda_1 \lambda_2 \cdots \lambda_\ell$.
4. (When it lies in the alternating group) $C_{S_X}(\sigma) \subseteq A_X$ holds exactly when all parts of $\lambda$ are odd and distinct. This condition is the same as saying that $C_{S_X}(\sigma)$ contains no odd permutation.
5. (Small cases) For $3 \le n \le 6$, the numbers $z_\lambda$ and the numbers $c_\lambda = n!/z_\lambda$ of permutations in $S_n$ whose cycle type as a partition is $\lambda$ are as follows, for each partition $\lambda$ of $n$.
   - $n = 3$ and $n = 4$:
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (3) & 3 & 2 \\
     (2, 1) & 2 & 3 \\
     (1^3) & 6 & 1
     \end{array}
     $$
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (4) & 4 & 6 \\
     (3, 1) & 3 & 8 \\
     (2^2) & 8 & 3 \\
     (2, 1^2) & 4 & 6 \\
     (1^4) & 24 & 1
     \end{array}
     $$
   - $n = 5$ and $n = 6$:
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (5) & 5 & 24 \\
     (4, 1) & 4 & 30 \\
     (3, 2) & 6 & 20 \\
     (3, 1^2) & 6 & 20 \\
     (2^2, 1) & 8 & 15 \\
     (2, 1^3) & 12 & 10 \\
     (1^5) & 120 & 1
     \end{array}
     $$
     $$
     \begin{array}{l|rr}
     \lambda & z_\lambda & c_\lambda \\ \hline
     (6) & 6 & 120 \\
     (5, 1) & 5 & 144 \\
     (4, 2) & 8 & 90 \\
     (4, 1^2) & 8 & 90 \\
     (3^2) & 18 & 40 \\
     (3, 2, 1) & 6 & 120 \\
     (3, 1^3) & 18 & 40 \\
     (2^3) & 48 & 15 \\
     (2^2, 1^2) & 16 & 45 \\
     (2, 1^4) & 48 & 15 \\
     (1^6) & 720 & 1
     \end{array}
     $$

The name $c_\lambda$ is used only in (5) of this entry. The lines for $S_5$ agree with the numbers counted in (1) of the entry on conjugacy classes of $S_5$ and $A_5$. In the proof we use, about computations with integers, the rules of computation accepted in the statement of the well-ordering principle and (L3); that sums and products of integers are integers, and facts about even and odd integers, are accepted in the entry on even and odd numbers.
:::

## 직관

원 모양의 탁자 몇 개에 사람들이 둘러앉아 있고, $\sigma$는 "오른쪽 옆자리로 옮겨 앉기"라고 합시다. $h$가 $\sigma$와 교환된다는 것은 $h$로 자리를 바꾼 뒤에도 누가 누구의 오른쪽인지가 그대로라는 뜻입니다. 그런 자리 바꾸기는 두 가지를 정하면 됩니다. 먼저 탁자를 통째로 어디로 옮길지 정하는데, 크기가 같은 탁자끼리만 맞바꿀 수 있습니다. 다음으로 옮긴 탁자마다 몇 자리 돌려 앉을지를 정합니다. 앞의 것이 $m_k!$들의 곱이고, 뒤의 것이 $k$인용 탁자마다 $k$가지여서 $\lambda_1 \cdots \lambda_\ell$입니다. 혼자 앉은 사람도 $1$인용 탁자로 칩니다. 그래서 고정점이 $m_1$개이면 $m_1!$도 곱합니다.

항이 서로 다르면 크기가 같은 탁자가 없으므로 돌려 앉기만 남습니다. (3)이 이 말이고, (4)는 돌려 앉기만으로는 홀치환이 생기지 않을 조건입니다. 홀수 길이의 순환치환은 짝치환이므로 그 거듭제곱도 모두 짝치환입니다. 짝수인 항이 있으면 그 탁자만 한 자리 돌리는 것이 홀치환이고, 크기가 같은 홀수인 탁자가 둘 있으면 둘을 맞바꾸는 것이 홀치환입니다.

(2)는 켤레류가 클수록 교환되는 치환이 적다는 것을 수로 말해 줍니다. $S_6$에서 가장 큰 켤레류는 $(5, 1)$의 것이고, 그 중심화 부분군은 원소가 $5$개뿐입니다.

## 증명

:::idea
$\sigma$와 교환되는 $h$는 궤도를 크기가 같은 궤도로 옮기고, 궤도마다 고른 점 하나의 상을 알면 그 궤도에서의 값이 모두 정해진다. 궤도를 옮기는 방법과 고른 점의 상을 짝지어 세면 (1)이고, (2)는 궤도–안정자 정리이다.
:::

:::hint
$h\sigma = \sigma h$이면 $h(\sigma^j(x))$는 $h(x)$로 어떻게 나타나는가?
:::

:::hint
궤도 $O$에서 고른 점 $x_O$의 상으로 $\pi(O)$의 아무 원소나 잡아도 되는가? 잘 정해지는지가 궤도의 크기와 어떻게 이어지는지 보라.
:::

:::hint
(4)에서 크기가 같은 홀수 $k$인 두 궤도를 맞바꾸는 치환은 호환 몇 개의 곱인가?
:::

:::proof
**$z_\lambda$의 두 식.** $n \ge 1$이라 하자. 곱하는 순서와 묶는 방법을 바꾸어도 되므로([[rearranging-a-finite-product|유한 곱의 재배열]]의 (2), 유한 곱의 (P2)) $z_\lambda$는 $k^{m_k(\lambda)}$들의 곱과 $m_k(\lambda)!$들의 곱의 곱이다. $\lambda_1 \cdots \lambda_\ell$에서 값이 $k$인 항 $m_k(\lambda)$개를 모으면 $k^{m_k(\lambda)}$이고, 값이 $k$인 항이 없으면 $k^0 = 1$이다. 따라서 $\lambda_1 \cdots \lambda_\ell$은 $k^{m_k(\lambda)}$($1 \le k \le n$)들의 곱이다.

$X = \emptyset$이면 $S_X = \{i_X\}$이고 $\lambda = \emptyset$이다. 이때 (1)은 $1 = 1$, (2)는 $1 \cdot 1 = 0!$이고, $C_{S_X}(\sigma) = A_X = \{i_X\}$이며 $\lambda$에는 항이 없으므로 (3), (4)도 성립한다. 아래에서는 $n \ge 1$이라 한다.

**궤도마다 점 하나.** 전단사 $\{1, \dots, n\} \to X$를 하나 정하고, 궤도 $O \in \operatorname{Orb}(\sigma)$마다 이 나열에서 가장 앞에 나오는 $O$의 원소를 $x_O$라 한다. 치환의 궤도의 (2), (6)에 의해 $y \in X$마다 $y$를 포함하는 궤도 $O$가 하나 있고, $y = \sigma^j(x_O)$인 정수 $j$가 있으며, 이런 $j$는 $|O|$를 법으로 한 [[congruence-modulo-n|합동]]을 무시하면 하나이다.

**세는 집합.** $M$을 다음과 같은 쌍 $(\pi, u)$ 전체의 집합이라 하자. $\pi : \operatorname{Orb}(\sigma) \to \operatorname{Orb}(\sigma)$는 모든 $O$에서 $|\pi(O)| = |O|$인 전단사이고, $u : \operatorname{Orb}(\sigma) \to X$는 모든 $O$에서 $u(O) \in \pi(O)$인 함수이다.

**$C_{S_X}(\sigma)$에서 $M$으로.** $h \in C_{S_X}(\sigma)$이면 $h\sigma h^{-1} = \sigma$이므로 [[cycle-type-of-a-permutation|치환의 순환형]]의 (4)에 의해, $O$에 $\pi_h(O) = h(O)$를 대응시키는 함수는 $\operatorname{Orb}(\sigma)$에서 $\operatorname{Orb}(\sigma)$로의 전단사이고 $|h(O)| = |O|$이다. $u_h(O) = h(x_O)$로 두면 $u_h(O) \in h(O)$이다. 이렇게 $h$에 $(\pi_h, u_h) \in M$을 대응시킨다.

이 대응은 단사이다. $h$는 $\sigma$와 교환되므로 모든 정수 $j$에서 $\sigma^j$와도 교환되고 $h(\sigma^j(x_O)) = \sigma^j(u_h(O))$이다. $X$의 모든 원소가 $\sigma^j(x_O)$의 꼴이므로 $h$는 $u_h$로 정해진다.

이 대응은 전사이다. $(\pi, u) \in M$이라 하자. $y = \sigma^j(x_O)$($O$는 $y$의 궤도)에 $h(y) = \sigma^j(u(O))$를 대응시킨다. $u(O)$의 궤도는 $\pi(O)$이고 그 크기는 $|O|$이므로, 치환의 궤도의 (6)의 (i)에 의해 정수 $j$, $j'$에 대하여
$$
\begin{aligned}
&\sigma^j(x_O) = \sigma^{j'}(x_O) \text{인 것은} \\
&\text{정확히 } \sigma^j(u(O)) = \sigma^{j'}(u(O)) \text{일 때}
\end{aligned}
$$
이다. 두 등식이 모두 $j \equiv j' \pmod{|O|}$와 동치이기 때문이다. 따라서 $h(y)$는 $j$를 고르는 방법에 따라 달라지지 않고, $h$는 $O$ 위에서 단사이며 $h(O) = \pi(O)$이다. 궤도들은 $X$를 서로소인 조각으로 나누고 $\pi$는 전단사이므로 $h : X \to X$는 전단사이다. $h(\sigma(y)) = \sigma^{j+1}(u(O)) = \sigma(h(y))$이므로 $h \in C_{S_X}(\sigma)$이고, $\pi_h = \pi$, $u_h(O) = h(x_O) = u(O)$이다.

**(1)의 증명.** $|M|$을 센다. $\pi$를 정하는 것은 $1 \le k \le n$인 $k$마다 $\operatorname{Orb}_k(\sigma)$의 치환을 하나씩 정하는 것과 같다. $\operatorname{Orb}_k(\sigma)$는 원소를 $m_k(\lambda)$개 가지므로 그 치환은 $m_k(\lambda)!$개이다([[order-of-symmetric-group|대칭군의 위수]]의 (3), (4)). 따라서 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 $\pi$는 $m_1(\lambda)! \cdots m_n(\lambda)!$개이다. $\pi$를 하나 정하자. 순환형의 분할의 (1)에 의해 $\operatorname{Orb}(\sigma)$의 원소를 $|O_i| = \lambda_i$가 되게 $O_1, \dots, O_\ell$로 늘어놓을 수 있다. $u$를 정하는 것은 $i$마다 $u(O_i) \in \pi(O_i)$를 정하는 것이고 $|\pi(O_i)| = \lambda_i$이므로, 같은 (4)에 의해 $u$는 $\lambda_1 \cdots \lambda_\ell$개이다. 이 수는 $\pi$와 무관하므로, $M$을 $\pi$로 나누어 세면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (4)의 (iii)) $|C_{S_X}(\sigma)| = |M| = z_\lambda$이다.

**(2)의 증명.** [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (5)와 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|S_X| = |\operatorname{cl}(\sigma)| \cdot |C_{S_X}(\sigma)|$이고 $|S_X| = n!$이므로 (1)에서 첫 등식이 나온다. $\mu$가 $n$의 분할이면 순환형의 분할의 (3)에 의해 $\lambda(\tau) = \mu$인 $\tau \in S_X$가 있고, 같은 항목의 (2)에 의해 순환형의 분할이 $\mu$인 치환 전체는 $\operatorname{cl}(\tau)$이다. $z_\mu \ge 1$이므로 $q$는 하나뿐이다.

**(3)의 증명.** (i) $y \in O$이면 $h(y) \in O$이고 $\sigma^{a_O}$는 $O$ 위에서 전단사이므로 $h$는 $X$의 치환이다. $\sigma(y) \in O$이므로 $h(\sigma(y)) = \sigma^{a_O + 1}(y) = \sigma(h(y))$이다. 곧 $h \in C_{S_X}(\sigma)$이다. $O \in \mathcal{O}(\sigma)$이면 순환 분해의 (1)에 의해 $\operatorname{supp} \sigma_O = O$이고, $O$ 위에서 $\sigma_O = \sigma$이므로 $O$ 위에서 $\sigma_O^{a_O} = \sigma^{a_O}$이며, $O$ 밖의 원소는 $\sigma_O^{a_O}$의 고정점이다. $\operatorname{supp} \sigma_O^{a_O} \subseteq O$이므로 이들은 둘씩 서로소이고, [[support-of-a-permutation|치환의 받침]]의 (5)의 (i)에 의해 곱 $\sigma_{O_1}^{a_{O_1}} \cdots \sigma_{O_m}^{a_{O_m}}$은 $O_i$ 위에서 $\sigma^{a_{O_i}} = h$와 같다. 원소가 하나인 궤도 $\{y\}$에서는 $h(y) = y$이고 곱도 $y$를 고정한다. 따라서 둘은 같다.

(ii) $\lambda$의 항이 서로 다르면 크기가 같은 두 궤도는 없으므로, $h \in C_{S_X}(\sigma)$이면 $h(O) = O$이다. $h(x_O) = \sigma^{a_O}(x_O)$인 정수 $a_O$를 $0 \le a_O < |O|$에서 하나씩 잡으면, $y = \sigma^j(x_O)$에서 $h(y) = \sigma^{j + a_O}(x_O) = \sigma^{a_O}(y)$이다. 모든 $m_k(\lambda) \le 1$이므로 $m_k(\lambda)! = 1$이고, (1)에서 위수가 나온다.

**(4)의 증명.** $A_X$의 원소는 짝치환, 곧 부호가 $1$인 치환이다. $\lambda$의 항이 모두 홀수이고 서로 다르면, (3)에 의해 $C_{S_X}(\sigma)$의 원소는 길이가 홀수인 순환치환들의 거듭제곱의 곱이다. [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 그 순환치환들의 부호는 $1$이고 부호는 준동형이므로 곱의 부호도 $1$이다.

$\lambda$에 짝수인 항 $k$가 있으면 $|O| = k$인 궤도 $O$에서 $a_O = 1$, 나머지 궤도에서 $0$으로 둔 (3)의 (i)의 치환은 $\sigma_O$이다. 이것은 길이가 짝수인 순환치환이므로 부호가 $-1$이고 $C_{S_X}(\sigma)$의 원소이다.

$\lambda$의 항이 모두 홀수이고 두 항이 같은 수 $k$이면, 크기가 $k$인 서로 다른 두 궤도 $O$, $O'$이 있다. $\pi$를 $O$와 $O'$을 맞바꾸고 나머지 궤도를 그대로 두는 전단사로, $u$를 $u(O) = x_{O'}$, $u(O') = x_O$이고 나머지 궤도 $P$에서 $u(P) = x_P$인 함수로 잡으면 $(\pi, u) \in M$이다. 대응하는 $h \in C_{S_X}(\sigma)$는 모든 $j$에서 $\sigma^j(x_O)$와 $\sigma^j(x_{O'})$을 맞바꾸고 나머지 원소를 고정한다. 따라서 $h$의 궤도는 원소가 둘인 것 $k$개와 하나인 것 $n - 2k$개이고, $n - |\operatorname{Orb}(h)| = n - (n - k) = k$는 홀수이다. 치환의 부호의 (2)에 의해 $\operatorname{sgn} h = -1$이다.

**(5)의 증명.** [[integer-partition|수의 분할과 합성열]]의 (6)에 $n = 3, 4, 5$의 분할의 목록이 있다. $n = 6$의 줄에 적은 $11$개는 서로 다른 $6$의 분할이고, 같은 (6)에 의해 $6$의 분할은 $11$개이므로 그것이 전부이다. $z_\lambda$는 정의대로 계산한다. 예를 들어 $z_{(2^2, 1^2)} = (1^2 \cdot 2!)(2^2 \cdot 2!) = 2 \cdot 8 = 16$이고 $720 = 45 \cdot 16$이다. 둘째 열과 셋째 열의 곱은 모든 줄에서 $n!$이다. $\square$
:::

## 예시와 반례

:::example[$S_6$에서 $(1\ 2\ 3)(4\ 5\ 6)$과 교환되는 치환 $18$개]
$\sigma = (1\ 2\ 3)(4\ 5\ 6)$이라 하고 $\alpha = (1\ 2\ 3)$, $\beta = (4\ 5\ 6)$이라 합시다. $z_{(3^2)} = 3^2 \cdot 2! = 18$입니다. 두 궤도를 그대로 두는 것은 $\alpha^i\beta^j$($0 \le i, j \le 2$)의 $9$개입니다. 두 궤도를 맞바꾸는 것도 $9$개이고, 그 하나가 $\tau = (1\ 4)(2\ 5)(3\ 6)$입니다. $\tau\alpha\tau^{-1} = \beta$이고 $\tau\beta\tau^{-1} = \alpha$이므로 $\tau\sigma\tau^{-1} = \beta\alpha = \sigma$입니다. $\tau$는 호환 세 개의 곱이어서 홀치환입니다. 항이 모두 홀수이지만 같으므로 (4)에서 말한 대로 중심화 부분군이 $A_6$에 포함되지 않습니다.
:::

:::example[$S_8$에서 순환형의 분할이 $(5, 3)$인 치환]
$5$와 $3$은 서로 다르므로 $\sigma = (1\ 2\ 3\ 4\ 5)(6\ 7\ 8)$과 교환되는 치환은 $(1\ 2\ 3\ 4\ 5)^a (6\ 7\ 8)^b$의 꼴뿐이고 $5 \cdot 3 = 15$개입니다. 둘 다 홀수이므로 모두 짝치환입니다. 이런 순환형의 치환은 $8!/15 = 40320/15 = 2688$개입니다.
:::

:::counterexample[$(1\ 2)(3\ 4)$와 교환되지만 궤도를 옮기는 치환]
(3)의 (ii)에서 항이 서로 다르다는 가정이 필요합니다. $\sigma = (1\ 2)(3\ 4) \in S_4$와 $h = (1\ 3)(2\ 4)$는 교환됩니다. 둘의 곱은 어느 순서로 곱해도 $(1\ 4)(2\ 3)$입니다. 그러나 $h$는 궤도 $\{1, 2\}$를 $\{3, 4\}$로 옮기므로 궤도마다 $\sigma$의 거듭제곱인 꼴이 아닙니다. $z_{(2^2)} = 8$은 항의 곱 $4$의 두 배입니다.
:::

## 확인 질문

:::check[$S_7$에서 순환형의 분할이 $(3, 2^2)$인 치환은 몇 개인가?]
$m_3 = 1$, $m_2 = 2$이고 나머지는 $0$이므로 $z = (3^1 \cdot 1!)(2^2 \cdot 2!) = 3 \cdot 8 = 24$입니다. 따라서 $7!/24 = 5040/24 = 210$개입니다.
:::

:::check[$n \ge 2$일 때 길이 $n$인 순환치환 $\sigma \in S_n$과 교환되는 치환은 어떤 것들인가?]
$\lambda(\sigma) = (n)$의 항은 하나뿐이므로 (3)의 (ii)를 쓸 수 있습니다. 궤도가 $\{1, \dots, n\}$ 하나이므로 교환되는 치환은 $\sigma^a$의 꼴이고, 정확히 $n$개입니다.
:::
