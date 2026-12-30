---
title: ℤ_p × ℤ_p 의 ℤ_p 에 의한 중심 확대
title_en: "Central Extensions of Z/p × Z/p by Z/p"
aliases: [위수 p³인 중심 확대, 위수 p³인 군과 확대의 류, extensions of order p cubed]
kind: theorem
field: group-theory
msc: ["20J06", "20D15", "20E22"]
level: undergrad
summary: 원소가 소수 p 개인 순환군 둘의 직곱을 같은 순환군으로 중심 확대하면 류가 p³개이다. 류마다 가운데 군이 위수 p³인 군 가운데 어느 것인지를 두 거듭제곱과 교환자의 값으로 알아내고, 군마다 류가 몇 개인지 센다.
requires: [prime-number, g-module, second-cohomology-of-a-product-of-two-cyclic-groups, extension-with-abelian-kernel, groups-of-order-p-cubed, dihedral-group, quaternion-group, split-extension, commutator-pairing-of-a-central-extension, subset-of-finite-set]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "3.2절, Example 3.2.4 pp.16–17; 6.1절, Example 6.1.5 pp.25–26"
    checked: original
    note: "출처는 ℤ/pℤ 위의 하이젠베르크 군을 ℤ/pℤ × ℤ/pℤ 의 중심 확대로 놓고 그 인자계를 계산한다. 그 단면의 인자계는 생성원의 교환자의 거듭제곱뿐이므로, 이 항목의 세 값으로는 두 거듭제곱의 값이 0 인 류이다. 이 군의 중심과 교환자 부분군이 같다는 것도 적혀 있고, (3)의 한 경우이다. Example 6.1.5 는 위수가 8 인 이면체군을 ℤ/2ℤ × ℤ/2ℤ 의 중심 확대로 놓으며, (5)의 표의 D₄ 에 해당한다. 이 항목은 나머지 류도 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$p$가 [[prime-number|소수]]이고 $Q = \mathbb{Z}_p \times \mathbb{Z}_p$, $A = \mathbb{Z}_p$이며 $A$를 자명한 [[g-module|Q-가군]]으로 보자. $Q$를 덧셈 표기로 쓰는 약속과 $u = ([1], [0])$, $v = ([0], [1])$은 [[second-cohomology-of-a-product-of-two-cyclic-groups|두 순환군의 직곱의 2차 코호몰로지]]의 것이다. $m = n = p$이므로 $mA = nA = \{[0]\}$이고 $T_p(A) = A$이다. 그래서 그 항목의 (1)에 의해, $Q$의 $A$에 의한 [[extension-with-abelian-kernel|중심 확대]] $(E, j, \pi)$에는 $\pi(x) = u$, $\pi(y) = v$인 $x$, $y$를 어떻게 잡아도 같은 $\mathbb{Z}_p$의 세 원소 $a$, $b$, $c$가
$$
\begin{aligned}
&x^p = j(a), \quad y^p = j(b), \\
&xyx^{-1}y^{-1} = j(c)
\end{aligned}
$$
로 정해진다. 이것을 이 확대의 **세 값**이라 부르자. $\operatorname{UT}_3(\mathbb{Z}_p)$와 $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$는 [[groups-of-order-p-cubed|위수 p³인 군]]의 것이고, $D_4$는 [[dihedral-group|이면체군]], $Q_8$은 [[quaternion-group|사원수군]]의 것이다. 다음이 성립한다.

1. (류의 개수) $Q$의 $A$에 의한 중심 확대는 그 세 값 $(a, b, c)$로 동치까지 정해지고, $\mathbb{Z}_p$의 원소 셋을 어떻게 늘어놓은 $(a, b, c)$도 세 값으로 나타난다. 따라서 $|H^2(Q, A)| = p^3$이다. 가운데 군 $E$의 원소는 언제나 $p^3$개이다.
2. ($p$제곱) $z \in E$이고 $\pi(z) = iu + kv$($i$, $k$는 정수)라 하자. $p$가 홀수이면
   $$
   z^p = j(i \cdot a + k \cdot b)
   $$
   이고, $p = 2$이면
   $$
   z^2 = j(i \cdot a + k \cdot b + ik \cdot c)
   $$
   이다.
3. (핵과 중심) $c \ne [0]$이면 $E$는 아벨군이 아니고 $j(A) = Z(E) = \langle \operatorname{Comm}(E) \rangle$이다. 따라서 $E$와 $E'$이 아벨군이 아닌 두 중심 확대 $(E, j, \pi)$, $(E', j', \pi')$의 가운데 군이면, 군의 동형사상 $\theta : E \to E'$은 모두 $\theta(j(A)) = j'(A)$를 만족한다.
4. ($p$가 홀수일 때) $E$는 세 값에 따라 다음 군과 동형이다. 마지막 열은 그런 류의 개수이다.

   | $c$ | $(a, b)$ | $E$ | 류의 수 |
   |---|---|---|---|
   | $[0]$ | $([0], [0])$ | $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$ | $1$ |
   | $[0]$ | 그 밖 | $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$ | $p^2 - 1$ |
   | $\ne [0]$ | $([0], [0])$ | $\operatorname{UT}_3(\mathbb{Z}_p)$ | $p - 1$ |
   | $\ne [0]$ | 그 밖 | $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$ | $(p^2 - 1)(p - 1)$ |

5. ($p = 2$일 때) $E$는 세 값에 따라 다음 군과 동형이다.

   | $c$ | $(a, b)$ | $E$ | 류의 수 |
   |---|---|---|---|
   | $[0]$ | $([0], [0])$ | $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ | $1$ |
   | $[0]$ | 그 밖 | $\mathbb{Z}_2 \times \mathbb{Z}_4$ | $3$ |
   | $[1]$ | $([1], [1])$ | $Q_8$ | $1$ |
   | $[1]$ | 그 밖 | $D_4$ | $3$ |

6. (나타나지 않는 군) 원소가 $p^3$개인 군 가운데 $Q$의 $A$에 의한 중심 확대의 가운데 군이 되지 않는 것은, 동형까지 보아 $\mathbb{Z}_{p^3}$ 하나이다.
:::

:::english
Let $p$ be a prime, $Q = \mathbb{Z}_p \times \mathbb{Z}_p$ and $A = \mathbb{Z}_p$, regarded as a trivial $Q$-module. The convention of writing $Q$ additively and the elements $u = ([1], [0])$, $v = ([0], [1])$ are those of the entry on the second cohomology of a product of two cyclic groups. Since $m = n = p$, we have $mA = nA = \{[0]\}$ and $T_p(A) = A$. Hence, by (1) of that entry, a central extension $(E, j, \pi)$ of $Q$ by $A$ determines three elements $a$, $b$, $c$ of $\mathbb{Z}_p$ by
$$
\begin{aligned}
&x^p = j(a), \quad y^p = j(b), \\
&xyx^{-1}y^{-1} = j(c),
\end{aligned}
$$
which are the same for every choice of $x$, $y$ with $\pi(x) = u$, $\pi(y) = v$. Let us call them the **three values** of the extension. The groups $\operatorname{UT}_3(\mathbb{Z}_p)$ and $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$ are those of the entry on groups of order $p^3$, $D_4$ is the dihedral group and $Q_8$ is the quaternion group. The following hold.

1. (Number of classes) A central extension of $Q$ by $A$ is determined up to equivalence by its three values $(a, b, c)$, and every ordered triple of elements of $\mathbb{Z}_p$ occurs. Hence $|H^2(Q, A)| = p^3$. The middle group $E$ always has $p^3$ elements.
2. ($p$th powers) Let $z \in E$ and $\pi(z) = iu + kv$ with integers $i$, $k$. If $p$ is odd, then
   $$
   z^p = j(i \cdot a + k \cdot b),
   $$
   and if $p = 2$, then
   $$
   z^2 = j(i \cdot a + k \cdot b + ik \cdot c).
   $$
3. (Kernel and center) If $c \ne [0]$, then $E$ is not abelian and $j(A) = Z(E) = \langle \operatorname{Comm}(E) \rangle$. Hence, if $E$ and $E'$ are the nonabelian middle groups of two central extensions $(E, j, \pi)$, $(E', j', \pi')$, then every isomorphism of groups $\theta : E \to E'$ satisfies $\theta(j(A)) = j'(A)$.
4. (Odd $p$) According to the three values, $E$ is isomorphic to the following group. The last column is the number of such classes.

   | $c$ | $(a, b)$ | $E$ | Number of classes |
   |---|---|---|---|
   | $[0]$ | $([0], [0])$ | $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$ | $1$ |
   | $[0]$ | otherwise | $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$ | $p^2 - 1$ |
   | $\ne [0]$ | $([0], [0])$ | $\operatorname{UT}_3(\mathbb{Z}_p)$ | $p - 1$ |
   | $\ne [0]$ | otherwise | $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$ | $(p^2 - 1)(p - 1)$ |

5. ($p = 2$) According to the three values, $E$ is isomorphic to the following group.

   | $c$ | $(a, b)$ | $E$ | Number of classes |
   |---|---|---|---|
   | $[0]$ | $([0], [0])$ | $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ | $1$ |
   | $[0]$ | otherwise | $\mathbb{Z}_2 \times \mathbb{Z}_4$ | $3$ |
   | $[1]$ | $([1], [1])$ | $Q_8$ | $1$ |
   | $[1]$ | otherwise | $D_4$ | $3$ |

6. (The group that does not occur) Up to isomorphism, $\mathbb{Z}_{p^3}$ is the only group with $p^3$ elements that is not the middle group of a central extension of $Q$ by $A$.
:::

## 직관

원소가 $p^3$개인 군은 다섯 가지뿐입니다. 그런데 그 가운데 네 가지가 $\mathbb{Z}_p \times \mathbb{Z}_p$를 $\mathbb{Z}_p$로 중심 확대한 것이고, 확대로 세면 $p^3$가지입니다. 이 항목은 $p^3$개의 류를 네 군으로 나누어 담는 표입니다.

읽는 법은 간단합니다. 셋째 값 $c$는 두 원상이 교환되는지를 말하므로 $E$가 아벨군인지를 가립니다. 처음 두 값 $a$, $b$는 $p$제곱이 항등원인지를 말합니다. $p$가 홀수이면 $p$제곱이 준동형이어서 $a$와 $b$만 보면 되지만, $p = 2$이면 $xy$의 제곱에 교환자가 하나 끼어들어 $a + b + c$가 됩니다. 이 차이 때문에 $p = 2$에서만 표의 모양이 다릅니다.

## 증명

:::idea
$z = x^iy^kj(t)$의 $p$제곱을 세 값으로 계산한다. $E$가 아벨군인지와 $E$에 $p$제곱이 항등원이 아닌 원소가 있는지를 알면 위수 $p^3$인 군의 분류로 $E$를 알아낼 수 있다.
:::

:::hint
$z_1z_2 = z_2z_1\,w$이고 $w$가 중심에 있으면 $(z_1z_2)^N$은 $z_1^Nz_2^N$에 $w$의 거듭제곱을 곱한 것이다. 그 지수를 $N$에 관한 귀납법으로 구한다.
:::

:::hint
$p = 2$이고 $c = [1]$일 때는 $j(A)$ 밖에 제곱이 $e$인 원소가 있는지 본다.
:::

:::proof
**(1)** $mA = nA = \{[0]\}$이고 $T_p(A) = A$이므로 두 순환군의 직곱의 2차 코호몰로지의 (4)와 (5)이다. $|E| = |A| \cdot |Q| = p^3$은 [[split-extension|군의 짧은 완전열과 갈라짐]]의 (1)이다.

**(2)** 먼저 $z_1, z_2 \in E$이고 $z_1z_2z_1^{-1}z_2^{-1} = j(r)$이라 하자. $N$이 자연수이고 $N(N - 1) = 2t_N$이면
$$
(z_1z_2)^N = z_1^Nz_2^N\,j(-t_N \cdot r)
$$
임을 $N$에 관한 귀납법으로 보인다. $N = 1$이면 $t_1 = 0$이다. $z_2z_1 = z_1z_2\,j(-r)$이고 $j(r)$가 중심에 있으므로 $z_2^Nz_1 = z_1z_2^N\,j(-N \cdot r)$이다. 따라서
$$
\begin{aligned}
&(z_1z_2)^{N+1} \\
&\quad = z_1^Nz_2^Nz_1z_2\,j(-t_N \cdot r) \\
&\quad = z_1^{N+1}z_2^{N+1} \\
&\qquad \cdot j(-(t_N + N) \cdot r)
\end{aligned}
$$
이고, $2(t_N + N) = N(N - 1) + 2N = (N + 1)N$이므로 $t_{N+1} = t_N + N$이다.

이제 $\pi(z) = iu + kv$라 하자. $z = x^iy^kj(t)$인 $t \in A$가 있고 $j(t)^p = j(p \cdot t) = e$이다. [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]의 (2)에 의해 $x^i$와 $y^k$의 교환자는 $j(ik \cdot c)$이므로
$$
\begin{aligned}
&z^p = (x^iy^k)^p \\
&\quad = j(i \cdot a + k \cdot b - t_pik \cdot c)
\end{aligned}
$$
이다. $p$가 홀수이면 $p - 1$이 짝수이므로 $t_p = p \cdot \frac{p-1}{2}$는 $p$의 배수이고 마지막 항은 $[0]$이다. $p = 2$이면 $t_2 = 1$이고 $\mathbb{Z}_2$에서 $-ik \cdot c = ik \cdot c$이다.

**(3)** $c \ne [0]$이면 두 순환군의 직곱의 2차 코호몰로지의 (5)에 의해 $E$는 아벨군이 아니다. 위수 p³인 군의 (2)에 의해 $|Z(E)| = p$이고 $\langle \operatorname{Comm}(E) \rangle = Z(E)$이다. $j(A) \subseteq Z(E)$이고 두 집합의 원소가 모두 $p$개이므로 $j(A) = Z(E)$이다([[subset-of-finite-set|유한집합의 부분집합]]의 2). 동형사상은 중심을 중심으로 보내므로 $\theta(j(A)) = \theta(Z(E)) = Z(E') = j'(A)$이다.

**(4)** 모든 $z \in E$에서 $z^p \in j(A)$이므로 $z^{p^2} = e$이고, $E$에는 위수가 $p^3$인 원소가 없다. 따라서 $E \not\cong \mathbb{Z}_{p^3}$이다. $p$가 홀수이면 (2)에 의해, 모든 원소의 $p$제곱이 $e$인 것은 정확히 $(a, b) = ([0], [0])$일 때이다($(i, k) = (1, 0)$, $(0, 1)$을 넣는다).

$c = [0]$이면 $E$는 아벨군이므로, 위수 p³인 군의 (6)에 의해 $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$이거나 $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$와 동형이다. 뒤의 군에서는 모든 원소의 $p$배가 $0$이고 앞의 군에는 위수가 $p^2$인 원소가 있으므로, $(a, b) = ([0], [0])$이면 뒤의 것이고 아니면 앞의 것이다.

$c \ne [0]$이면 $E$는 아벨군이 아니다. 위수 p³인 군의 (5)에 의해 $(a, b) = ([0], [0])$이면 $E \cong \operatorname{UT}_3(\mathbb{Z}_p)$이고, 아니면 $E \cong \mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$이다. (1)에 의해 $\mathbb{Z}_p$의 원소로 된 $p^3$개의 $(a, b, c)$가 모두 한 번씩 나타나므로 류의 수는 표와 같다.

**(5)** $c = [0]$이면 (2)의 식이 $z^2 = j(i \cdot a + k \cdot b)$이므로 (4)의 $c = [0]$인 경우의 논증이 그대로 통한다.

$c = [1]$이라 하자. $E$는 아벨군이 아니므로 위수 p³인 군의 (5)와 (4)의 (i)에 의해 $D_4$와 $Q_8$ 가운데 정확히 하나와 동형이다. (3)에 의해 $E - j(A) = E - Z(E)$이고, 그 원소의 $\pi$의 값은 $u$, $v$, $u + v$ 가운데 하나이다. (2)에 의해 그 제곱은 차례로 $j(a)$, $j(b)$, $j(a + b + [1])$이다. $E \cong Q_8$이면 사원수군의 (4)와 (5)에 의해 중심 밖의 원소의 제곱은 $e$가 아니므로 $a = b = [1]$이다. $E \cong D_4$이면 이면체군의 (5)에 의해 $s^2 = e$이고 $srs^{-1} = r^{-1} \ne r$이므로 $s$는 중심 밖에 있다. 따라서 $a$, $b$, $a + b + [1]$ 가운데 $[0]$이 있는데, $a = b = [1]$이면 셋이 모두 $[1]$이므로 $(a, b) \ne ([1], [1])$이다. 두 경우를 합치면 표를 얻는다.

**(6)** (4)의 첫 문단은 $p = 2$에도 통하므로 $\mathbb{Z}_{p^3}$은 나타나지 않는다. 위수 p³인 군의 (6)의 나머지 네 군은 (4)와 (5)의 표에 모두 있고, 류의 수는 모두 $1$ 이상이다.
:::

## 예시와 반례

:::example[p = 3 의 27개]
$p = 3$이면 류는 $27$개이고 표의 네 줄은 차례로 $1$, $8$, $2$, $16$개입니다. $c \ne [0]$인 $18$개의 류에서 나오는 군은 두 가지뿐이고, 그 가운데 $16$개가 $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$입니다.
:::

:::example[D₄ 의 세 류]
$p = 2$이고 $c = [1]$일 때 $D_4$를 주는 세 류는 $(a, b) = ([0], [0])$, $([1], [0])$, $([0], [1])$입니다. $u$, $v$, $u + v$ 위의 원소의 제곱을 차례로 적으면 $([0], [0], [1])$, $([1], [0], [0])$, $([0], [1], [0])$입니다. $D_4$에는 위수가 $4$인 원소가 들어 있는 $Z(D_4)$의 잉여류가 하나 있고, 그 잉여류가 $u + v$, $u$, $v$ 가운데 어느 것으로 가는지가 세 류를 가릅니다. 군은 하나인데 $\mathbb{Z}_2 \times \mathbb{Z}_2$로 보내는 방법이 달라서 류가 셋이 된 것입니다.
:::

:::counterexample[p = 2 에 쓴 홀수의 식]
$p$가 홀수일 때의 식 $z^p = j(i \cdot a + k \cdot b)$를 $p = 2$에 쓰면 틀립니다. $Q_8$에서 $a = b = [1]$이므로 그 식대로라면 $u + v$ 위의 원소의 제곱은 $j([1] + [1]) = e$여야 하지만, $Q_8$에서 위수가 $2$인 원소는 중심에 있는 것 하나뿐입니다. 실제 제곱은 $j([1] + [1] + [1]) = j([1])$입니다.
:::

:::counterexample[가운데 군이 아벨군일 때의 핵]
(3)에서 $c \ne [0]$이라는 가정을 뺄 수 없습니다. $E = \mathbb{Z}_2 \times \mathbb{Z}_4$에서 원소가 $2$개인 부분군 $\{([0], [0]), ([0], [2])\}$로 나누면 몫군은 $\mathbb{Z}_2 \times \mathbb{Z}_2$이지만, $\{([0], [0]), ([1], [0])\}$으로 나누면 몫군은 $\mathbb{Z}_4$와 동형입니다. 가운데 군만 알고서는 어느 부분군이 핵인지 알 수 없습니다.
:::

## 확인 질문

:::check[$p = 5$일 때 가운데 군이 아벨군인 류는 몇 개인가?]
$c = [0]$인 류이므로 $5^2 = 25$개입니다. 그 가운데 하나가 $\mathbb{Z}_5 \times \mathbb{Z}_5 \times \mathbb{Z}_5$이고 나머지 $24$개가 $\mathbb{Z}_5 \times \mathbb{Z}_{25}$입니다.
:::

:::check[두 류의 합의 가운데 군이 두 류의 가운데 군으로 정해지는가?]
정해지지 않습니다. $p = 2$에서 세 값은 류의 합에 대해 덧셈적입니다. $D_4$의 류 $([0], [0], [1])$을 자기 자신과 더하면 $([0], [0], [0])$이므로 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$이지만, $D_4$의 류 $([0], [0], [1])$과 $([1], [0], [1])$을 더하면 $([1], [0], [0])$이므로 $\mathbb{Z}_2 \times \mathbb{Z}_4$입니다.
:::
