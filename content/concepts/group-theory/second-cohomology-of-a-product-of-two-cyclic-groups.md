---
title: 두 순환군의 직곱의 2차 코호몰로지
title_en: "Second Cohomology of a Product of Two Cyclic Groups"
aliases: [두 순환군의 직곱의 중심 확대, "H² of Z/m × Z/n", central extensions of a product of two cyclic groups]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 유한 순환군 둘의 직곱을 자명한 작용으로 확대하면, 두 생성원의 원상의 거듭제곱 둘과 교환자 하나로 확대가 동치까지 정해진다. 이 세 값으로 2차 코호몰로지를 세 군의 직곱으로 나타내고, 세 값에서 인자계를 되찾는 식을 적는다.
requires: [greatest-common-divisor, number-groups, external-direct-product, g-module, extension-with-abelian-kernel, torsion-subsets-of-abelian-groups, factor-set-of-an-extension, commutator-pairing-of-a-central-extension, low-degree-cocycles, bezout-identity, extensions-of-a-finite-cyclic-group, induced-maps-in-group-cohomology, second-cohomology-classifies-extensions, lagrange-theorem]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1절, Theorem 1.0.12 p.5; 3.2절, Example 3.2.4 pp.16–17"
    checked: original
    note: "출처는 ℤ/pℤ × ℤ/pℤ 의 중심 확대인 하이젠베르크 군에서 단면 μ(aⁱbʲ) = xⁱyʲ 의 인자계를 생성원의 교환자의 거듭제곱 zʲᵏ 으로 계산한다. 이 항목의 (2)는 같은 꼴의 단면을 두 유한 순환군의 직곱의 모든 중심 확대에 쓴 것이고, 거듭제곱이 항등원이 아닐 때 생기는 두 항이 더 있다. 교환자를 출처는 z = [y, x] 로, 이 항목은 xyx⁻¹y⁻¹ 로 잡으므로 부호가 반대이다. 계수가 ℂ^× 일 때의 (4)는 출처가 증명 없이 적은 Theorem 1.0.12 의 직접곱의 공식에서 두 인자가 유한 순환군인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$m$, $n$이 자연수이고 $g = \gcd(m, n)$이 [[greatest-common-divisor|최대공약수]]라 하자. $Q = \mathbb{Z}_m \times \mathbb{Z}_n$은 [[number-groups|덧셈군]] $\mathbb{Z}_m$, $\mathbb{Z}_n$의 [[external-direct-product|직곱]]이고 $A$는 자명한 [[g-module|Q-가군]]이다.

**표기.** 이 항목에서는 $Q$를 덧셈 표기로 쓰고 항등원을 $0$으로 쓴다. $u = ([1], [0])$, $v = ([0], [1])$로 두면 $Q$의 원소는 $0 \le i \le m - 1$, $0 \le k \le n - 1$인 정수의 쌍 $(i, k)$ 하나마다 하나씩 $iu + kv$로 적힌다. $A$도 덧셈 표기로 쓰고, $Q$의 $A$에 의한 [[extension-with-abelian-kernel|중심 확대]] $(E, j, \pi)$의 $E$는 곱 표기로 쓴다. $Q$를 곱 표기로 쓰는 항목을 인용할 때는 그 $xy$, $e$, $q^k$를 $x + y$, $0$, $k \cdot q$로 읽는다. $mA = \{m \cdot a : a \in A\}$이고 $T_g(A) = \{c \in A : g \cdot c = 0\}$은 [[torsion-subsets-of-abelian-groups|꼬임 부분군]]의 것이다. 인자계 $f_s$와 류 $[E]$는 [[factor-set-of-an-extension|확대의 인자계]], $c_E$는 [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]의 것이다.

다음이 성립한다.

1. (원상의 거듭제곱과 교환자) $(E, j, \pi)$가 $Q$의 $A$에 의한 중심 확대이고 $x, y \in E$가 $\pi(x) = u$, $\pi(y) = v$라 하자. 그러면
   $$
   \begin{aligned}
   &x^m = j(a), \quad y^n = j(b), \\
   &xyx^{-1}y^{-1} = j(c)
   \end{aligned}
   $$
   인 $a, b, c \in A$가 하나씩 있고, $c = c_E(u, v) \in T_g(A)$이다. $\pi(x') = u$, $\pi(y') = v$인 $x', y' \in E$는 정확히 $a_0, b_0 \in A$에 대한 $x' = j(a_0)x$, $y' = j(b_0)y$이고, 이때 $a$, $b$, $c$는 $a + m \cdot a_0$, $b + n \cdot b_0$, $c$로 바뀐다.
2. (인자계의 식) $a, b \in A$이고 $c \in T_g(A)$일 때, $0 \le i, i' \le m - 1$, $0 \le k, k' \le n - 1$인 정수에 대하여
   $$
   \begin{aligned}
   &\kappa_{a,b,c}(iu + kv,\ i'u + k'v) \\
   &\quad = \varepsilon \cdot a + \delta \cdot b - ki' \cdot c
   \end{aligned}
   $$
   로 정하자. 여기서 $\varepsilon$은 $i + i' \ge m$이면 $1$, 아니면 $0$이고, $\delta$는 $k + k' \ge n$이면 $1$, 아니면 $0$이다. $\kappa_{a,b,c} : Q \times Q \to A$는 [[low-degree-cocycles|정규화된 2-코사이클]]이다. (1)에서 $s(iu + kv) = x^iy^k$로 정한 $s : Q \to E$는 $s(0) = e$인 단면이고 그 인자계는 $\kappa_{a,b,c}$이다.
3. (코사이클에서 읽기) $f \in Z^2(Q, A)$에 대하여
   $$
   \begin{aligned}
   a_f &= \sum_{i=0}^{m-1} f(u, iu), \\
   b_f &= \sum_{k=0}^{n-1} f(v, kv), \\
   c_f &= f(u, v) - f(v, u)
   \end{aligned}
   $$
   로 두자. $s$가 중심 확대 $(E, j, \pi)$의 단면이면 $f = f_s$, $x = s(u)$, $y = s(v)$일 때 (1)의 $a$, $b$, $c$는 $a_f$, $b_f$, $c_f$이다.
4. ($2$차 코호몰로지) $[f]$를 $(a_f + mA,\ b_f + nA,\ c_f)$로 보내는 함수
   $$
   \begin{aligned}
   &H^2(Q, A) \\
   &\quad \to A/mA \times A/nA \times T_g(A)
   \end{aligned}
   $$
   는 잘 정해지고 동형사상이다. 오른쪽은 성분마다 더하는 세 아벨군의 직곱이다. 그 역은 $(a + mA,\ b + nA,\ c)$를 $[\kappa_{a,b,c}]$로 보낸다.
5. (확대로 읽기) 두 중심 확대가 동치인 것은 정확히 (1)이 주는 $(a + mA,\ b + nA,\ c)$가 서로 같을 때이다. (1)의 확대가 갈라지는 것은 정확히 $a \in mA$, $b \in nA$, $c = 0$일 때이고, $E$가 아벨군인 것은 정확히 $c = 0$일 때이다.
6. (특별한 경우) $g = 1$이면 $H^2(Q, A) \cong A/mA \times A/nA$이고, $m = 1$이면 $H^2(Q, A) \cong A/nA$이다. $A$가 유한군이면 $|H^2(Q, A)| = |T_m(A)| \cdot |T_n(A)| \cdot |T_g(A)|$이다.
:::

:::english
Let $m$, $n$ be natural numbers and $g = \gcd(m, n)$. Let $Q = \mathbb{Z}_m \times \mathbb{Z}_n$ be the direct product of the additive groups $\mathbb{Z}_m$, $\mathbb{Z}_n$, and let $A$ be a trivial $Q$-module.

**Notation.** In this entry $Q$ is written additively with identity $0$. With $u = ([1], [0])$ and $v = ([0], [1])$, the elements of $Q$ are written $iu + kv$, one for each pair $(i, k)$ of integers with $0 \le i \le m - 1$, $0 \le k \le n - 1$. The module $A$ is also written additively, and for a central extension $(E, j, \pi)$ of $Q$ by $A$ the group $E$ is written multiplicatively. When an entry writing $Q$ multiplicatively is cited, its $xy$, $e$, $q^k$ are read as $x + y$, $0$, $k \cdot q$. Here $mA = \{m \cdot a : a \in A\}$ and $T_g(A) = \{c \in A : g \cdot c = 0\}$. The factor set $f_s$, the class $[E]$ and the commutator pairing $c_E$ are those of the corresponding entries.

The following hold.

1. (Powers and commutators of preimages) Let $(E, j, \pi)$ be a central extension of $Q$ by $A$ and let $x, y \in E$ satisfy $\pi(x) = u$, $\pi(y) = v$. Then there are unique $a, b, c \in A$ with
   $$
   \begin{aligned}
   &x^m = j(a), \quad y^n = j(b), \\
   &xyx^{-1}y^{-1} = j(c),
   \end{aligned}
   $$
   and $c = c_E(u, v) \in T_g(A)$. The elements $x', y' \in E$ with $\pi(x') = u$, $\pi(y') = v$ are exactly $x' = j(a_0)x$, $y' = j(b_0)y$ with $a_0, b_0 \in A$, and then $a$, $b$, $c$ change to $a + m \cdot a_0$, $b + n \cdot b_0$, $c$.
2. (A formula for the factor set) For $a, b \in A$ and $c \in T_g(A)$, define
   $$
   \begin{aligned}
   &\kappa_{a,b,c}(iu + kv,\ i'u + k'v) \\
   &\quad = \varepsilon \cdot a + \delta \cdot b - ki' \cdot c
   \end{aligned}
   $$
   for integers $0 \le i, i' \le m - 1$, $0 \le k, k' \le n - 1$, where $\varepsilon$ is $1$ if $i + i' \ge m$ and $0$ otherwise, and $\delta$ is $1$ if $k + k' \ge n$ and $0$ otherwise. Then $\kappa_{a,b,c} : Q \times Q \to A$ is a normalized 2-cocycle. In (1), the function $s : Q \to E$ defined by $s(iu + kv) = x^iy^k$ is a section with $s(0) = e$, and its factor set is $\kappa_{a,b,c}$.
3. (Reading off from a cocycle) For $f \in Z^2(Q, A)$ put
   $$
   \begin{aligned}
   a_f &= \sum_{i=0}^{m-1} f(u, iu), \\
   b_f &= \sum_{k=0}^{n-1} f(v, kv), \\
   c_f &= f(u, v) - f(v, u).
   \end{aligned}
   $$
   If $s$ is a section of a central extension $(E, j, \pi)$, then for $f = f_s$, $x = s(u)$, $y = s(v)$ the elements $a$, $b$, $c$ of (1) are $a_f$, $b_f$, $c_f$.
4. (Second cohomology) The function
   $$
   \begin{aligned}
   &H^2(Q, A) \\
   &\quad \to A/mA \times A/nA \times T_g(A)
   \end{aligned}
   $$
   sending $[f]$ to $(a_f + mA,\ b_f + nA,\ c_f)$ is well defined and an isomorphism. The right-hand side is the direct product of three abelian groups with componentwise addition. The inverse sends $(a + mA,\ b + nA,\ c)$ to $[\kappa_{a,b,c}]$.
5. (In terms of extensions) Two central extensions are equivalent exactly when the triples $(a + mA,\ b + nA,\ c)$ given by (1) are equal. The extension in (1) splits exactly when $a \in mA$, $b \in nA$ and $c = 0$, and $E$ is abelian exactly when $c = 0$.
6. (Special cases) If $g = 1$, then $H^2(Q, A) \cong A/mA \times A/nA$, and if $m = 1$, then $H^2(Q, A) \cong A/nA$. If $A$ is finite, then $|H^2(Q, A)| = |T_m(A)| \cdot |T_n(A)| \cdot |T_g(A)|$.
:::

## 직관

유한 순환군의 중심 확대는 생성원의 원상을 거듭제곱한 원소 하나로 정해졌습니다. 순환군 둘의 직곱에서는 생성원이 둘이므로 거듭제곱이 둘 나오고, 두 원상이 교환되는지도 물어야 합니다. 그래서 값이 셋입니다.

세 값의 성질은 서로 다릅니다. 원상 $x$를 $j(a_0)x$로 바꾸면 $x^m$은 $j(m \cdot a_0)$만큼 변하므로, 첫째 값은 $mA$만큼의 차이를 무시하고서야 정해집니다. 교환자는 원상을 바꾸어도 그대로이므로 $A$의 원소로 정해지지만, 대신 아무 값이나 될 수 없습니다. $u$를 $m$배 하면 $0$이고 $v$를 $n$배 하면 $0$이므로, 교환자의 값에 $m$을 곱해도 $n$을 곱해도 $0$이어야 합니다.

(2)의 식은 $E$ 안에서 곱을 정리하는 과정을 그대로 적은 것입니다. $x^iy^k \cdot x^{i'}y^{k'}$을 $x$가 앞에 오도록 고치려면 $y$ $k$개가 $x$ $i'$개를 지나가야 하고, 한 번 지나갈 때마다 교환자가 하나씩 나옵니다. 그것이 $-ki' \cdot c$입니다. 앞의 두 항은 $x$의 지수가 $m$ 이상이거나 $y$의 지수가 $n$ 이상일 때 생기는 받아올림입니다.

## 증명

:::idea
원상 $x$, $y$로 만든 단면의 인자계를 계산하면 세 값으로 적힌다. 세 값이 코사이클에 대해 덧셈적이라는 것은 (3)의 식에서 바로 보이고, 단사와 전사는 (2)에서 나온다.
:::

:::hint
$y^kx^{i'} = x^{i'}y^k\,z$로 두고 $z$를 교환자 쌍으로 적는다.
:::

:::hint
$\kappa_{a,b,c}$가 코사이클인지는 세 조각으로 나누어 본다. 앞의 두 조각은 순환군의 코사이클을 사영으로 당긴 것이고, 셋째 조각은 두 변수 각각에 관해 준동형이다.
:::

:::proof
$mu = 0$이고 $nv = 0$이다.

**(1)** $\pi(x^m) = m \cdot u = 0$, $\pi(y^n) = n \cdot v = 0$이고 $Q$가 아벨군이므로 $x^m$, $y^n$, $xyx^{-1}y^{-1}$은 $\operatorname{Ker} \pi = j(A)$의 원소이다. $j$가 단사이므로 $a$, $b$, $c$가 하나씩 있다. 중심 확대의 교환자 쌍의 (1)에 의해 $c = c_E(u, v)$이고, 그 (2)에 의해 $m \cdot c = 0$, $n \cdot c = 0$이다. [[bezout-identity|베주 항등식]]에 의해 $g = mr + nt$인 정수 $r$, $t$가 있으므로 $g \cdot c = r \cdot (m \cdot c) + t \cdot (n \cdot c) = 0$이다.

$\pi(x') = u$인 것은 정확히 $x'x^{-1} \in j(A)$일 때이므로 $x' = j(a_0)x$ 꼴이고, $y'$도 그렇다. $j(a_0)$는 $E$의 중심에 있으므로 $x'^m = j(a_0)^mx^m = j(a + m \cdot a_0)$이고, 같은 까닭으로 $y'^n = j(b + n \cdot b_0)$이다. $c = c_E(u, v)$는 $x$, $y$에 상관없다.

**(2)** 먼저 $\kappa = \kappa_{a,b,c}$가 2-코사이클임을 보인다. $q = iu + kv$, $q' = i'u + k'v$($0 \le i, i' \le m - 1$, $0 \le k, k' \le n - 1$)라 하자. $\kappa(q, q')$은 다음 세 함수의 값의 합이다.

- $\varepsilon \cdot a$는 순환군 $\mathbb{Z}_m$과 생성원 $[1]$에 대한 [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 $\gamma_a$의 $([i], [i'])$에서의 값이다. 그 항목의 (1)에 의해 $\gamma_a$는 정규화된 2-코사이클이고, 이것을 사영 $Q \to \mathbb{Z}_m$과 이어서 얻은 $Q \times Q$ 위의 함수도 [[induced-maps-in-group-cohomology|유도 사상]]의 (1)에 의해 2-코사이클이다. $0 \in Q$는 $[0]$으로 가므로 이것도 정규화되어 있다.
- $\delta \cdot b$는 $\mathbb{Z}_n$과 $\gamma_b$에 대하여 같은 방법으로 얻은 정규화된 2-코사이클이다.
- $\lambda(q, q') = -ki' \cdot c$라 하자. $g \cdot c = 0$이고 $g$가 $m$과 $n$을 나누므로 $m \cdot c = n \cdot c = 0$이고, $k$를 법 $n$으로, $i'$을 법 $m$으로 합동인 정수로 바꾸어도 $ki' \cdot c$는 같다. 따라서 모든 정수 $i$, $k$, $i'$, $k'$에서 $\lambda(iu + kv, i'u + k'v) = -ki' \cdot c$이고, $\lambda$는 두 변수 각각에 관해 준동형이다. $q, q', q'' \in Q$이면
  $$
  \begin{aligned}
  &\lambda(q', q'') + \lambda(q, q' + q'') \\
  &\quad = \lambda(q', q'') + \lambda(q, q') \\
  &\qquad + \lambda(q, q'') \\
  &\quad = \lambda(q + q', q'') + \lambda(q, q')
  \end{aligned}
  $$
  이다. 작용이 자명하므로 이것은 2-코사이클 조건이다. $\lambda(0, q') = \lambda(q, 0) = 0$이다.

따라서 $\kappa$는 정규화된 2-코사이클이다.

다음으로 (1)의 $x$, $y$, $a$, $b$, $c$와 $s(iu + kv) = x^iy^k$를 보자. $\pi(x^iy^k) = iu + kv$이므로 $s$는 단면이고 $s(0) = e$이다. 교환자 쌍의 (1)과 (2)에 의해
$$
\begin{aligned}
&y^kx^{i'}y^{-k}x^{-i'} = j(c_E(kv, i'u)) \\
&\quad = j(ki' \cdot c_E(v, u)) \\
&\quad = j(-ki' \cdot c)
\end{aligned}
$$
이다. 이 원소는 중심에 있으므로
$$
\begin{aligned}
&s(q)s(q') = x^iy^kx^{i'}y^{k'} \\
&\quad = j(-ki' \cdot c)\,x^{i+i'}y^{k+k'}
\end{aligned}
$$
이다. $i + i' < m$이면 $x^{i+i'}$은 그대로 두고, $i + i' \ge m$이면 $x^{i+i'} = j(a)x^{i+i'-m}$이며 $0 \le i + i' - m \le m - 1$이다. $y^{k+k'}$도 같은 방법으로 고친다. 그러면 $s(q)s(q') = j(\kappa(q, q'))s(q + q')$이므로 $f_s = \kappa$이다.

**(3)** $f = f_s$, $x = s(u)$라 하자. $1 \le i \le m - 1$이면 $s(u)s(iu) = j(f(u, iu))s((i + 1)u)$이고 $j(A)$는 중심에 있으므로, $i$에 관한 귀납법으로 $1 \le i \le m$에서
$$
x^i = j\Bigl(\sum_{l=1}^{i-1} f(u, lu)\Bigr)s(iu)
$$
이다. $i = m$이면 $s(mu) = s(0) = j(f(0, 0))$이고([[factor-set-of-an-extension|확대의 인자계]]의 (5)의 (ii)), 작용이 자명하므로 낮은 차수의 코사이클의 (2)에 의해 $f(u, 0) = f(0, 0)$이다. 따라서 $x^m = j(a_f)$이다. $y = s(v)$에 대해서도 같다. 교환자 쌍의 (3)에 의해 $c_E(u, v) = f(u, v) - f(v, u) = c_f$이다.

**(4)** $f \in Z^2(Q, A)$라 하자. 류가 $[f]$인 확대가 단면을 갖고([[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (2)), $f$는 그 확대의 어떤 단면 $s$의 인자계이다(확대의 인자계의 (4)). 따라서 (3)과 (1)에 의해 $c_f \in T_g(A)$이다. $f' = f + d^1h$이면 $f'$은 같은 확대의 다른 단면의 인자계이므로(확대의 인자계의 (3)), (3)과 (1)에 의해 $a_{f'} - a_f \in mA$, $b_{f'} - b_f \in nA$, $c_{f'} = c_f$이다. 곧 진술의 함수 $\Phi$는 잘 정해진다. $a_f$, $b_f$, $c_f$는 $f$의 값의 합과 차이므로 $a_{f+f'} = a_f + a_{f'}$이고 $b$, $c$도 그렇다. 따라서 $\Phi$는 준동형이다.

$\Phi$가 전사임을 보인다. $a, b \in A$, $c \in T_g(A)$이고 $f = \kappa_{a,b,c}$라 하자. $m \ge 2$이면 $0 \le i \le m - 1$에서 $f(u, iu)$는 $i = m - 1$일 때 $a$이고 나머지에서는 $0$이므로 $a_f = a$이다. $m = 1$이면 $u = 0$이고 $a_f = f(0, 0) = 0$인데, $mA = A$이므로 $a_f + mA = a + mA$이다. 같은 방법으로 $b_f + nA = b + nA$이다. $m, n \ge 2$이면 $f(u, v) = 0$, $f(v, u) = -c$이므로 $c_f = c$이다. $m = 1$이거나 $n = 1$이면 $g = 1$이고 $T_1(A) = \{0\}$이므로 $c_f = 0 = c$이다. 따라서 $\Phi([\kappa_{a,b,c}]) = (a + mA, b + nA, c)$이다.

$\Phi$가 단사임을 보인다. $\Phi([f]) = 0$이고 $(E, j, \pi)$가 류가 $[f]$인 확대이며 $x$, $y$, $a$, $b$, $c$가 (1)의 것이라 하자. (3)에 의해 $c = 0$이고 $a = m \cdot a_1$, $b = n \cdot b_1$인 $a_1, b_1 \in A$가 있다. $x$, $y$를 $j(-a_1)x$, $j(-b_1)y$로 바꾸면 (1)에 의해 세 값은 모두 $0$이 된다. (2)에 의해 $\kappa_{0,0,0}$, 곧 값이 $0$뿐인 함수가 이 확대의 인자계이므로 $[f] = 0$이다. 따라서 $\Phi$는 동형사상이고, 그 역은 앞 문단에서 계산한 대로이다.

**(5)** $Q$가 유한군이므로 모든 확대가 단면을 갖는다. 2차 코호몰로지와 확대의 분류의 (1), (3)에 의해 두 확대가 동치인 것은 류가 같다는 것이고, 갈라지는 것은 류가 $0$이라는 것이다. (3)에 의해 $\Phi([E]) = (a + mA, b + nA, c)$이므로 앞의 두 주장은 (4)에서 나온다. 교환자 쌍의 (4)에 의해 $E$가 아벨군인 것은 정확히 $c_E$의 값이 모두 $0$일 때이고, 그 (2)에 의해 $c_E(iu + kv, i'u + k'v) = (ik' - ki') \cdot c$이므로 이것은 $c = 0$과 같다.

**(6)** $g = 1$이면 $T_g(A) = \{0\}$이고, $m = 1$이면 여기에 더하여 $mA = A$이다. $A$가 유한군이면 꼬임 부분군의 (3)에 의해 $|A| = |T_m(A)| \cdot |mA|$이고, [[lagrange-theorem|라그랑주 정리]]에 의해 $|A/mA| = |T_m(A)|$이다. $n$에 대해서도 같으므로 (4)에서 개수의 등식을 얻는다.
:::

## 예시와 반례

:::example[정수를 핵으로 하는 중심 확대]
$A = \mathbb{Z}$이면 $T_g(\mathbb{Z}) = \{0\}$이므로 $H^2(\mathbb{Z}_m \times \mathbb{Z}_n, \mathbb{Z}) \cong \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$입니다. 셋째 값이 언제나 $0$이라는 것은 이 중심 확대의 가운데 군이 모두 아벨군이라는 뜻입니다. 예를 들어 $m = n = 2$이면 류는 네 개이고, $x^2 = j(1)$, $y^2 = e$인 확대의 가운데 군은 $\mathbb{Z} \times \mathbb{Z}_2$와 동형입니다. $x$가 $\mathbb{Z}$ 부분을, $y$가 $\mathbb{Z}_2$ 부분을 생성합니다.
:::

:::example[계수가 ℤ₄ 일 때의 셋째 값]
$m = n = 2$이고 $A = \mathbb{Z}_4$이면 $T_2(\mathbb{Z}_4) = \{[0], [2]\}$입니다. 셋째 값이 $[1]$인 중심 확대는 없습니다. 류의 개수는 $2 \cdot 2 \cdot 2 = 8$이고, 그 가운데 넷에서는 가운데 군이 아벨군이고 넷에서는 아니며, 어느 경우에나 가운데 군의 원소는 $16$개입니다.
:::

:::counterexample[거듭제곱이 항등원이 아닌 원상]
첫째 값은 잉여류로만 정해집니다. $m = 2$, $n = 1$, $A = \mathbb{Z}_3$이면 $2A = A$이므로, $x^2 = j([1])$인 원상 $x$가 있는 확대에도 $x'^2 = e$인 원상 $x'$이 있습니다. 실제로 $x' = j([1])x$로 두면 $x'^2 = j([1] + 2 \cdot [1]) = j([0])$입니다. $x^2 \ne e$라는 것만으로는 확대가 갈라지지 않는다고 말할 수 없습니다.
:::

:::counterexample[작용이 자명하지 않은 경우]
작용이 자명하지 않으면 원상의 교환자는 $x$, $y$를 바꿀 때 변할 수 있습니다. $m = 1$, $n = 2$이고 $A = \mathbb{Z}_3$에 $v$가 $va = -a$로 작용한다고 합시다. $E = S_3$, $\pi(y) = v$라 하면 $u = 0$이므로 $x$로 $e$를 잡을 수도 있고 $j([1])$을 잡을 수도 있습니다. $x = e$이면 $xyx^{-1}y^{-1} = e$이지만, $x = j([1])$이면 $yx^{-1}y^{-1} = x$이므로 $xyx^{-1}y^{-1} = x^2 = j([2])$입니다.
:::

## 확인 질문

:::check[$\gcd(m, n) = 1$이면 $\mathbb{Z}_m \times \mathbb{Z}_n$의 중심 확대의 가운데 군은 언제나 아벨군인가?]
그렇습니다. $T_1(A) = \{0\}$이므로 셋째 값이 $0$이고, (5)에 의해 $E$는 아벨군입니다. 이때 $\mathbb{Z}_m \times \mathbb{Z}_n$은 순환군이고, 순환군의 중심 확대가 아벨군이라는 것과 맞습니다.
:::

:::check[$\kappa_{a,b,c}$에서 $-ki' \cdot c$를 $ik' \cdot c$로 바꾼 함수의 류는?]
같은 류입니다. 바꾼 함수도 두 변수 각각에 관해 준동형인 함수를 앞의 두 코사이클에 더한 것이므로 2-코사이클입니다. (3)으로 세 값을 계산하면 $a$, $b$는 그대로이고, $m, n \ge 2$일 때 $f(u, v) - f(v, u) = c - 0 = c$입니다. $m = 1$이거나 $n = 1$이면 $c = 0$이므로 두 함수가 같습니다.
:::
