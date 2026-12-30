---
title: ℤ_m × ℤ_n 의 슈어 곱셈자
title_en: "The Schur Multiplier of Z/m × Z/n"
aliases: [두 순환군의 직곱의 슈어 곱셈자, 두 순환군의 직곱의 사영 표현, Schur multiplier of a product of two cyclic groups]
kind: theorem
field: group-theory
msc: ["20J06", "20C25"]
level: undergrad
summary: 두 유한 순환군의 직곱의 슈어 곱셈자는 원소가 최대공약수만큼인 순환군이다. 류는 두 생성원의 값이 서로 교환될 때 생기는 1 의 거듭제곱근으로 읽히고, 그 위수를 차원으로 갖는 사영 표현을 두 행렬로 적을 수 있으며 그것이 가장 작은 차원이다.
requires: [second-cohomology-of-a-product-of-two-cyclic-groups, schur-multiplier, projective-representation, roots-of-unity, function-space-on-a-finite-set, nth-roots-of-complex-numbers]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1절, Example 1.0.3 p.3, Theorem 1.0.12 와 1.0.13 p.5; 3.2절, Example 3.2.4 pp.16–18"
    checked: original
    note: "출처의 Theorem 1.0.12 는 직접곱의 H² 의 공식을, Theorem 1.0.13 은 유한 아벨 p-군의 H² 의 공식을 증명 없이 적은 것이다. (3)의 사영 표현은 m = n = 2 이고 교환 상수가 −1 일 때 Example 1.0.3 과 같은 군, 같은 차원의 것이다. m = n = p 가 소수일 때 출처의 Example 3.2.4 는 하이젠베르크 군의 p차원 표현을 유도 표현으로 얻고 기저를 옮기는 X 와 대각인 Y 로도 적은 다음 ℤ/pℤ × ℤ/pℤ 의 사영 표현으로 내린다. 이 항목의 X, Y 도 같은 꼴이고, 하이젠베르크 군을 거치지 않고 사영 표현임을 확인한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$m$, $n$이 자연수이고 $g = \gcd(m, n)$, $Q = \mathbb{Z}_m \times \mathbb{Z}_n$이라 하자. $Q$를 덧셈 표기로 쓰는 약속과 $u = ([1], [0])$, $v = ([0], [1])$은 [[second-cohomology-of-a-product-of-two-cyclic-groups|두 순환군의 직곱의 2차 코호몰로지]]의 것이다. $H^2(Q, \mathbb{C}^{\times})$와 그 곱 표기는 [[schur-multiplier|슈어 곱셈자]], 사영 표현과 그 코사이클 $f_\rho$는 [[projective-representation|사영 표현]], $\mu_g$는 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 다음이 성립한다.

1. (슈어 곱셈자) $[f]$를 $f(u, v)f(v, u)^{-1}$로 보내는 함수
   $$
   H^2(Q, \mathbb{C}^{\times}) \to \mu_g
   $$
   는 잘 정해지고 동형사상이다. 따라서 $H^2(Q, \mathbb{C}^{\times})$는 원소가 $g$개인 순환군이다. $\zeta \in \mu_g$이면, 모든 정수 $i$, $k$, $i'$, $k'$에서
   $$
   \begin{aligned}
   &f_\zeta(iu + kv,\ i'u + k'v) \\
   &\quad = \zeta^{-ki'}
   \end{aligned}
   $$
   인 함수 $f_\zeta : Q \times Q \to \mathbb{C}^{\times}$가 정확히 하나 있고, $f_\zeta$는 정규화된 2-코사이클이며 그 역은 $\zeta$를 $[f_\zeta]$로 보낸다.
2. (교환 관계) $(V, \rho)$가 $Q$의 사영 표현이고 $\zeta = f_\rho(u, v)f_\rho(v, u)^{-1}$이면
   $$
   \begin{aligned}
   &\rho(u) \circ \rho(v) \\
   &\quad = \zeta\,\rho(v) \circ \rho(u)
   \end{aligned}
   $$
   이다. 이 $\zeta$를 $(V, \rho)$의 **교환 상수**라 부르자. (1)에 의해 두 사영 표현의 코사이클의 류가 같은 것은 정확히 교환 상수가 같을 때이다.
3. ($d$차원 사영 표현) $\zeta \in \mu_g$의 위수를 $d$라 하자. $V = \mathbb{C}^{\mathbb{Z}_d}$라 하고 $e_q$($q \in \mathbb{Z}_d$)를 [[function-space-on-a-finite-set|한 점의 함수]]라 하면, 모든 정수 $l$에서
   $$
   \begin{aligned}
   X e_{[l]} &= e_{[l+1]}, \\
   Y e_{[l]} &= \zeta^{-l} e_{[l]}
   \end{aligned}
   $$
   인 $X, Y \in GL(V)$가 정확히 하나씩 있다. $X \circ Y = \zeta\,Y \circ X$, $X^d = Y^d = i_V$이고, 모든 정수 $i$, $k$에서 $\rho(iu + kv) = X^i \circ Y^k$인 함수 $\rho : Q \to GL(V)$가 정확히 하나 있다. $(V, \rho)$는 코사이클이 $f_\zeta$이고 교환 상수가 $\zeta$인 $d$차원 사영 표현이다.
4. (차원) 교환 상수의 위수가 $d$인 $Q$의 사영 표현의 차원은 $d$의 배수이다. 따라서 (3)의 $d$는 교환 상수가 $\zeta$인 사영 표현의 차원 가운데 가장 작은 것이다.
:::

:::english
Let $m$, $n$ be natural numbers, $g = \gcd(m, n)$ and $Q = \mathbb{Z}_m \times \mathbb{Z}_n$. The convention of writing $Q$ additively and the elements $u = ([1], [0])$, $v = ([0], [1])$ are those of the entry on the second cohomology of a product of two cyclic groups. The group $H^2(Q, \mathbb{C}^{\times})$ in multiplicative notation, projective representations and their cocycles $f_\rho$, and $\mu_g$ are those of the corresponding entries. The following hold.

1. (Schur multiplier) The function
   $$
   H^2(Q, \mathbb{C}^{\times}) \to \mu_g
   $$
   sending $[f]$ to $f(u, v)f(v, u)^{-1}$ is well defined and an isomorphism. Hence $H^2(Q, \mathbb{C}^{\times})$ is a cyclic group with $g$ elements. For $\zeta \in \mu_g$ there is exactly one function $f_\zeta : Q \times Q \to \mathbb{C}^{\times}$ with
   $$
   \begin{aligned}
   &f_\zeta(iu + kv,\ i'u + k'v) \\
   &\quad = \zeta^{-ki'}
   \end{aligned}
   $$
   for all integers $i$, $k$, $i'$, $k'$; it is a normalized 2-cocycle, and the inverse sends $\zeta$ to $[f_\zeta]$.
2. (Commutation relation) If $(V, \rho)$ is a projective representation of $Q$ and $\zeta = f_\rho(u, v)f_\rho(v, u)^{-1}$, then
   $$
   \begin{aligned}
   &\rho(u) \circ \rho(v) \\
   &\quad = \zeta\,\rho(v) \circ \rho(u).
   \end{aligned}
   $$
   Let us call $\zeta$ the **commutation constant** of $(V, \rho)$. By (1), the cocycles of two projective representations have the same class exactly when their commutation constants are equal.
3. (A $d$-dimensional projective representation) Let $d$ be the order of $\zeta \in \mu_g$. Let $V = \mathbb{C}^{\mathbb{Z}_d}$ and let $e_q$ ($q \in \mathbb{Z}_d$) be the functions of one point. There are unique $X, Y \in GL(V)$ with
   $$
   \begin{aligned}
   X e_{[l]} &= e_{[l+1]}, \\
   Y e_{[l]} &= \zeta^{-l} e_{[l]}
   \end{aligned}
   $$
   for all integers $l$. We have $X \circ Y = \zeta\,Y \circ X$ and $X^d = Y^d = i_V$, and there is exactly one function $\rho : Q \to GL(V)$ with $\rho(iu + kv) = X^i \circ Y^k$ for all integers $i$, $k$. The pair $(V, \rho)$ is a $d$-dimensional projective representation with cocycle $f_\zeta$ and commutation constant $\zeta$.
4. (Dimension) The dimension of a projective representation of $Q$ whose commutation constant has order $d$ is a multiple of $d$. Hence the $d$ of (3) is the smallest dimension of a projective representation with commutation constant $\zeta$.
:::

## 직관

유한 순환군 하나만 있으면 사영 표현은 스칼라를 고쳐 표현이 됩니다. 순환군이 둘이면 각 생성원에서는 고칠 수 있지만, 두 생성원의 값이 교환되는지는 고칠 수 없습니다. $\rho(u)$와 $\rho(v)$를 몇 배로 바꾸어도 $\rho(u)\rho(v)$와 $\rho(v)\rho(u)$가 똑같이 바뀌므로 그 비 $\zeta$는 그대로입니다. (1)은 이 비가 남는 정보의 전부라는 말입니다.

$\zeta$가 될 수 있는 수가 $\mu_g$의 원소뿐인 까닭도 보입니다. $\rho(u)^m$은 스칼라이므로 $\rho(v)$와 교환되는데, $\rho(u)$ 하나가 $\rho(v)$를 지나갈 때마다 $\zeta$가 나오므로 $\zeta^m = 1$입니다. $\zeta^n = 1$도 같습니다.

(3)의 두 사상은 $d$개의 점을 한 칸씩 돌리는 것과 점마다 다른 수를 곱하는 것입니다. 돌린 다음 곱하는 것과 곱한 다음 돌리는 것은 곱하는 수가 한 칸 어긋나고, 그 비가 $\zeta$입니다.

## 증명

:::idea
(1)은 두 순환군의 직곱의 2차 코호몰로지에서 계수를 $\mathbb{C}^{\times}$로 둔 것이다. 거듭제곱 두 성분이 사라지고 교환자 성분만 남는다. (4)는 사영 표현의 코사이클의 류의 위수가 차원을 나눈다는 것과 (1)을 합친 것이다.
:::

:::hint
(3)에서 $Y^k \circ X^{i'}$과 $X^{i'} \circ Y^k$를 $e_{[l]}$에서 견준다.
:::

:::proof
**(1)** 두 순환군의 직곱의 2차 코호몰로지의 (4)를 자명한 $Q$-가군 $A = \mathbb{C}^{\times}$에 쓰고 곱 표기로 읽는다. $mA$에 해당하는 것은 $\{z^m : z \in \mathbb{C}^{\times}\}$이고 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $\mathbb{C}^{\times}$ 전체이다. $nA$도 그렇다. $T_g(A)$에 해당하는 것은 $\mu_g$이다. 따라서 처음 두 성분의 군은 원소가 하나이고, $[f]$를 $c_f = f(u, v)f(v, u)^{-1}$로 보내는 함수가 $\mu_g$로의 동형사상이다. $\mu_g$는 1 의 거듭제곱근의 (1), (2)에 의해 원소가 $g$개인 순환군이다.

$\zeta \in \mu_g$라 하자. $g$가 $m$과 $n$을 나누므로 $\zeta^m = \zeta^n = 1$이고, $\zeta^{-ki'}$은 $k$의 법 $n$의 동치류와 $i'$의 법 $m$의 동치류로 정해진다. 따라서 $f_\zeta$가 정확히 하나 있다. 이것은 $a = b = 1$, $c = \zeta$일 때 그 항목의 (2)의 $\kappa_{a,b,c}$이므로 정규화된 2-코사이클이고, (4)에 의해 역함수는 $\zeta$를 $[f_\zeta]$로 보낸다.

**(2)** $Q$가 아벨군이므로 $\rho(u)\rho(v) = f_\rho(u, v)\rho(u + v)$이고 $\rho(v)\rho(u) = f_\rho(v, u)\rho(u + v)$이다. 뒤의 등식에서 $\rho(u + v) = f_\rho(v, u)^{-1}\rho(v)\rho(u)$를 앞의 등식에 넣는다. 마지막 문장은 (1)의 함수가 잘 정해지고 단사라는 것이다.

**(3)** $\zeta^d = 1$이므로 $\zeta^{-l}$은 $l$의 법 $d$의 동치류로 정해지고, 유한집합 위의 함수 공간의 (6)에 의해 $X$, $Y$가 정확히 하나씩 있다. 모든 정수 $l$에서 $X^de_{[l]} = e_{[l+d]} = e_{[l]}$이고 $Y^de_{[l]} = \zeta^{-ld}e_{[l]} = e_{[l]}$이므로 $X^d = Y^d = i_V$이고 $X, Y \in GL(V)$이다. 정수 $k$, $i'$에 대하여
$$
\begin{aligned}
Y^kX^{i'}e_{[l]} &= \zeta^{-k(l+i')}e_{[l+i']}, \\
X^{i'}Y^ke_{[l]} &= \zeta^{-kl}e_{[l+i']}
\end{aligned}
$$
이므로 $Y^kX^{i'} = \zeta^{-ki'}X^{i'}Y^k$이다. $k = i' = 1$이면 $XY = \zeta YX$이다.

$\zeta^g = 1$이므로 $d \mid g$이고, 따라서 $d$는 $m$과 $n$을 나눈다. 그러므로 $X^i$는 $i$의 법 $m$의 동치류로, $Y^k$는 $k$의 법 $n$의 동치류로 정해지고, $\rho$가 정확히 하나 있다. 이때
$$
\begin{aligned}
&\rho(iu + kv)\rho(i'u + k'v) \\
&\quad = X^iY^kX^{i'}Y^{k'} \\
&\quad = \zeta^{-ki'}X^{i+i'}Y^{k+k'}
\end{aligned}
$$
이므로 $\rho$는 코사이클이 $f_\zeta$인 사영 표현이다. 교환 상수는 $f_\zeta(u, v)f_\zeta(v, u)^{-1} = 1 \cdot \zeta = \zeta$이고, 유한집합 위의 함수 공간의 (4)에 의해 $\dim_{\mathbb{C}} V = |\mathbb{Z}_d| = d$이다.

**(4)** $(V, \rho)$의 교환 상수가 $\zeta$이면 (1)의 동형사상이 $[f_\rho]$를 $\zeta$로 보내므로 $[f_\rho]$의 위수도 $d$이다. 사영 표현의 (4)에 의해 $d$는 $\dim_{\mathbb{C}} V$를 나눈다. 사영 표현의 차원은 $1$ 이상이므로 $d$ 이상이고, (3)에서 $d$가 실제로 나온다.
:::

## 예시와 반례

:::example[두 순환군이 모두 ℤ₂ 일 때]
$m = n = 2$이면 $\mu_2 = \{1, -1\}$이고, $\zeta = -1$일 때 $d = 2$입니다. 기저 $e_{[0]}$, $e_{[1]}$에 관한 $X$, $Y$의 행렬은
$$
\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
입니다. $\mathbb{Z}_2 \times \mathbb{Z}_2$의 사영 표현은 스칼라를 고쳐 표현이 되는 것과, 교환 상수가 $-1$인 것의 두 종류로 나뉩니다. 뒤의 것은 모두 짝수 차원입니다.
:::

:::example[두 순환군이 모두 ℤ₃ 일 때]
$m = n = 3$, $\zeta = \omega_3$이면 $d = 3$이고 $X$는 $e_{[0]}$, $e_{[1]}$, $e_{[2]}$를 차례로 돌리며 $Y$의 행렬은 $\operatorname{diag}(1, \omega_3^2, \omega_3)$입니다. $\zeta = \omega_3^2$이면 $Y$의 행렬이 $\operatorname{diag}(1, \omega_3, \omega_3^2)$로 바뀝니다. 두 사영 표현의 교환 상수가 다르므로 코사이클의 류도 다르고, 둘은 사영 동치가 아닙니다.
:::

:::counterexample[원소가 많고 류가 하나인 군]
$\mathbb{Z}_8 \times \mathbb{Z}_9$에서는 $g = 1$이므로 슈어 곱셈자의 원소가 하나이고 모든 사영 표현이 스칼라를 고쳐 표현이 됩니다. 원소가 $72$개인 이 군에는 표현이 되지 않는 사영 표현이 없지만, 원소가 $4$개인 $\mathbb{Z}_2 \times \mathbb{Z}_2$에는 있습니다. 실제로 $\mathbb{Z}_8 \times \mathbb{Z}_9$는 순환군입니다.
:::

:::counterexample[교환 상수가 같고 사영 동치가 아닌 둘]
교환 상수는 코사이클의 류만 정합니다. $\mathbb{Z}_2 \times \mathbb{Z}_2$의 $1$차원의 자명한 표현과 $2$차원의 자명한 표현은 둘 다 교환 상수가 $1$이지만 차원이 다르므로 사영 동치가 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_4 \times \mathbb{Z}_6$의 사영 표현 가운데 스칼라를 고쳐 표현이 되지 않는 것의 가장 작은 차원은?]
$2$입니다. $g = 2$이므로 $1$이 아닌 교환 상수는 $-1$뿐이고 그 위수는 $2$입니다. (4)에 의해 그런 사영 표현의 차원은 짝수이고, (3)이 $2$차원인 것을 줍니다.
:::

:::check[$\zeta \in \mu_6$의 위수가 $3$일 때 $\mathbb{Z}_6 \times \mathbb{Z}_6$에서 교환 상수가 $\zeta$인 $4$차원 사영 표현이 있는가?]
없습니다. (4)에 의해 차원은 $3$의 배수여야 합니다.
:::
