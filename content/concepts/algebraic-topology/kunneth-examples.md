---
title: 곱공간의 호몰로지의 예
title_en: Examples of the Homology of Product Spaces
aliases: [n차원 원환면의 호몰로지, 구면의 곱의 호몰로지, 사영공간의 곱의 호몰로지, 무어 공간의 곱, 퀴네트 정리의 예, homology of the n-torus, homology of products of spheres, homology of RP2 x RP2, products of Moore spaces]
kind: proposition
field: algebraic-topology
msc: ["55N10", "55U25"]
level: grad
summary: "곱공간의 퀴네트 정리로 n차원 원환면, 두 구면의 곱, 꼬임이 있는 두 공간의 곱의 호몰로지를 구한다. 호몰로지가 유한한 기저를 가지면 교차곱이 곱공간의 호몰로지의 기저가 되고, 꼬임이 있으면 두 위수의 최대공약수가 새 차수에 나타난다. 그 새 류를 사슬로 적고, 호몰로지가 같은 두 공간의 예를 든다."
requires: [module, euclidean-domain, greatest-common-divisor, mathematical-induction, binomial-coefficient, polynomial-ring, integers-modulo-n, free-module, independence-and-basis-of-modules, torsion-submodule, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules, first-tor-module, tor-of-cyclic-modules, torus, unit-circle-parametrization, unit-sphere-in-rn, circle-with-a-disk-attached, orbit-space-examples, singular-homology, singular-homology-of-balls-and-spheres, finite-cw-complex, cellular-homology, homology-of-projective-spaces, homology-of-lens-spaces, polygon-quotients-and-their-homology, tensor-product-of-chain-complexes, algebraic-kunneth-theorem, shuffle-and-alexander-whitney-maps, kunneth-theorem-for-spaces]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "25절, Example 25.16, pp. 71–72; 18절, 무어 공간을 만드는 문단, p. 48"
    checked: original
    note: "Example 25.16 은 3차원 실사영공간 둘의 곱의 호몰로지를 체 계수와 정수 계수에서 표로 구한다. 정수 계수의 답은 (5)의 (ii)와 같고, 체 계수의 차원은 첫째 예에서 다시 구했다. 출처는 텐서곱의 표와 하나뿐인 꼬임 항을 적고 답을 모은다. 이 항목은 위수를 m 과 m′ 로 두어 렌즈공간에도 쓰이게 적었다. 18절은 구면에 세포 하나를 붙여 만든 공간을 무어 공간이라 부르고, 1차원이고 사상도가 2 인 경우가 2차원 실사영공간이라고 적는다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "8.2절, 사영평면 둘의 곱의 계산, pp. 118–119"
    checked: original
    note: "출처는 사영평면 둘의 곱의 정수 계수 호몰로지를 퀴네트 공식으로 적고, 3차의 류가 꼬임 항에서만 온다고 말한다. (4)의 (iii), 반례 '두 인자에 없는 차수의 류'와 같은 대상이다. (4)의 (ii)는 이 3차의 류를 사슬로 적은 것이다."
  - ref: chen-napkin
    loc: "Singular cohomology 장의 머리말, tex/homology/cohomology.tex:3–10; Application of cohomology 장, Künneth formula 절, tex/homology/cup-product.tex:865–989"
    checked: original
    note: "3차원 복소사영공간과 2차원·4차원 구면의 곱이 모든 차수에서 호몰로지가 같다는 예를 이 책에서 가져왔다. (6)은 두 공간의 세포가 모두 짝수 차원이라는 것으로 임의의 가환환 계수에서 이것을 보인다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Example 8.5.1, p.180"
    checked: original
    note: "차원이 1 이상인 두 구면의 곱의 정수 계수 호몰로지를 구하는 예이다. (3)의 (i), (ii)와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D$는 [[euclidean-domain|유클리드 정역]]이고 $X$, $Y$는 위상공간이다. $H_n(X; D)$와 $H_n(X) = H_n(X; \mathbb{Z})$, 순환의 류 $[z]$는 [[singular-homology|특이 호몰로지]]의 것이고, 호몰로지류 사이의 $\times$는 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 호몰로지 교차곱이다. 섞기 사상 $\operatorname{EZ}$는 [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 것이고, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $\mathbb{Z}_m$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군이고 $m = 1$이면 영군이다. $\cong$은 가군의 동형이며, 적지 않은 차수의 호몰로지는 영가군이다.

**$n$차원 원환면.** $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋]]이다. $\mathbb{T}^1 = \mathbb{T}$로 두고 자연수 $n$마다 $\mathbb{T}^{n+1} = \mathbb{T}^n \times \mathbb{T}$로 두어 $\mathbb{T}^n$을 정하고 **$n$차원 원환면**이라 한다. $\mathbb{T}^2$은 [[torus|원환면]]이다. 그 점은 괄호를 줄여 $(t_1, \dots, t_n)$으로 쓴다. 점 $1 \in \mathbb{T}$의 류를 $[1] \in H_0(\mathbb{T}; D)$로 쓰고, $H_1(\mathbb{T}; D) \cong D$의 기저를 이루는 원소 $\theta$를 하나 정한다. $u_1, \dots, u_n \in \{[1], \theta\}$에 대하여 $u_1 \times \cdots \times u_n$은 왼쪽부터 차례로 곱한 것, 곧 $n \ge 2$이면 $(u_1 \times \cdots \times u_{n-1}) \times u_n$이다.

다음이 성립한다.

1. (교차곱으로 된 기저) $n \ge 0$이 정수이고, $0 \le i \le n$인 모든 $i$에서 $H_i(X; D)$가 길이 $r_i$인 기저 $\mathcal{B}_i$를, $H_i(Y; D)$가 길이 $s_i$인 기저 $\mathcal{C}_i$를 갖는다고 하자. 길이는 $0$이어도 된다. 그러면 $0 \le i \le n$, $\alpha \in \mathcal{B}_i$, $\beta \in \mathcal{C}_{n-i}$인 $\alpha \times \beta$ 전체를 늘어놓은 것은 $H_n(X \times Y; D)$의 길이 $\sum_{i=0}^{n} r_is_{n-i}$인 기저이다.
2. ($n$차원 원환면) $n \ge 1$이고 $p$가 정수라 하자.
   - (i) $p \ge 0$이면 $u_1, \dots, u_n$ 가운데 정확히 $p$개가 $\theta$인 $u_1 \times \cdots \times u_n$ 전체는 $H_p(\mathbb{T}^n; D)$의 기저이다. 따라서 [[binomial-coefficient|이항계수]] $C(n, p)$에 대하여
     $$
     H_p(\mathbb{T}^n; D) \cong D^{C(n, p)}
     $$
     이다. 특히 $H_n(\mathbb{T}^n; D) \cong D$는 $\theta \times \cdots \times \theta$로 생성된다.
   - (ii) $1 \le i \le n$이고 $\iota_i : \mathbb{T} \to \mathbb{T}^n$이 $t$를 $i$번째 좌표가 $t$이고 나머지 좌표가 $1$인 점으로 보내는 함수이면, $u_i = \theta$이고 나머지가 $[1]$인 $u_1 \times \cdots \times u_n$은 $(\iota_i)_*\theta$이다. 따라서 $(\iota_1)_*\theta, \dots, (\iota_n)_*\theta$는 $H_1(\mathbb{T}^n; D)$의 기저이다.
3. (두 구면의 곱) $p, q \ge 0$이 정수이고 $n \ge 0$이라 하자. $H_n(\mathbb{S}^p \times \mathbb{S}^q; D) \cong D^{c_n}$이고, $c_n$은 [[polynomial-ring|정수 계수 다항식]] $(1 + T^p)(1 + T^q)$의 $T^n$의 계수이다. 여기서 $T$는 부정원이고 $T^0 = 1$이다. 곧 다음과 같다.
   - (i) $p, q \ge 1$이고 $p \ne q$이면 $n = 0, p, q, p + q$에서 $D$와 동형이다.
   - (ii) $p = q \ge 1$이면 $n = 0, 2p$에서 $D$와, $n = p$에서 $D^2$과 동형이다.
   - (iii) $p = 0$이면 모든 $n$에서 $H_n(\mathbb{S}^q; D)^2$과 동형이다. $q = 0$이면 $H_n(\mathbb{S}^p; D)^2$과 동형이고, $p = q = 0$이면 $H_0 \cong D^4$이다.

   $p, q \ge 1$이고 $x \in \mathbb{S}^p$, $y \in \mathbb{S}^q$이며 $a$가 $H_p(\mathbb{S}^p; D)$의, $b$가 $H_q(\mathbb{S}^q; D)$의 기저를 이루면, $[x] \times [y]$, $a \times [y]$, $[x] \times b$, $a \times b$는 차례로 $0$, $p$, $q$, $p + q$차의 류이고 차수마다 모은 것이 그 차수의 호몰로지의 기저이다.
4. (1차에만 꼬임이 있는 두 공간) $m, m' \ge 1$이 정수이고 $d = \gcd(m, m')$이 [[greatest-common-divisor|최대공약수]]라 하자. $H_0(X) \cong \mathbb{Z}$, $H_1(X) \cong \mathbb{Z}_m$이고 $H_0(Y) \cong \mathbb{Z}$, $H_1(Y) \cong \mathbb{Z}_{m'}$이며 $X$와 $Y$의 나머지 차수의 호몰로지는 영가군이라 하자. [[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 $X = \mathbf{M}_m$, $Y = \mathbf{M}_{m'}$은 이 가정을 만족한다.
   - (i) $H_n(X \times Y)$는 다음과 같다.
     $$
     \begin{aligned}
     H_0 &\cong \mathbb{Z}, \\
     H_1 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_2 &\cong \mathbb{Z}_d, \\
     H_3 &\cong \mathbb{Z}_d.
     \end{aligned}
     $$
   - (ii) (생성원) $z$와 $w$가 $X$와 $Y$의 $1$-순환이고 $[z]$와 $[w]$가 $H_1(X)$와 $H_1(Y)$를 생성한다고 하자. $\partial a = mz$인 $a \in C_2(X; \mathbb{Z})$와 $\partial b = m'w$인 $b \in C_2(Y; \mathbb{Z})$가 있다. $[z] \times [w]$는 $H_2(X \times Y)$를 생성하고, 사슬
     $$
     s = \operatorname{EZ}\Bigl(\frac{m'}{d}\,a \otimes w + \frac{m}{d}\,z \otimes b\Bigr)
     $$
     는 $3$-순환이며 $[s]$는 $H_3(X \times Y)$를 생성한다.
   - (iii) [[orbit-space-examples|실사영공간]] $\mathbb{R}\mathrm{P}^2$는 $m = 2$일 때의 가정을 만족한다. 따라서 $H_n(\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2)$는 $n = 0, 1, 2, 3$에서 차례로 $\mathbb{Z}$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}_2$, $\mathbb{Z}_2$와 동형이다.
5. (3차원 렌즈공간의 꼴) $m$, $m'$, $d$가 (4)와 같고, $X$와 $Y$가 (4)의 가정에서 $H_3(X) \cong \mathbb{Z}$와 $H_3(Y) \cong \mathbb{Z}$만을 바꾼 것을 만족한다고 하자. [[homology-of-lens-spaces|렌즈공간]] $X = L(m; q_1, q_2)$와 $Y = L(m'; q'_1, q'_2)$가 그렇다.
   - (i) $H_n(X \times Y)$는 다음과 같다.
     $$
     \begin{aligned}
     H_0 &\cong \mathbb{Z}, \\
     H_1 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_2 &\cong \mathbb{Z}_d, \\
     H_3 &\cong \mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}_d, \\
     H_4 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_6 &\cong \mathbb{Z}.
     \end{aligned}
     $$
   - (ii) $\mathbb{R}\mathrm{P}^3$은 $m = 2$일 때의 가정을 만족한다. 따라서 $H_n(\mathbb{R}\mathrm{P}^3 \times \mathbb{R}\mathrm{P}^3)$은 $n = 0, 1, 2, 3, 4, 6$에서 차례로 $\mathbb{Z}$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}_2$, $\mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}_2$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}$와 동형이다.
6. (호몰로지가 같은 두 공간) $R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $\mathbb{S}^2 \times \mathbb{S}^4$와 [[homology-of-projective-spaces|복소사영공간]] $\mathbb{C}\mathrm{P}^3$의 $n$번째 호몰로지 가군은 둘 다 $n = 0, 2, 4, 6$에서 $R$와 동형이고 다른 $n$에서 영가군이다.
:::

:::english
Let $D$ be a Euclidean domain and let $X$, $Y$ be topological spaces. $H_n(X; D)$, $H_n(X) = H_n(X; \mathbb{Z})$ and the class $[z]$ of a cycle are those of singular homology, and $\times$ between homology classes is the homology cross product of the Künneth theorem for product spaces. The shuffle map $\operatorname{EZ}$ is that of the shuffle map and the Alexander–Whitney map, and bases are those of independence and bases of modules. $\mathbb{Z}_m$ is the additive group of the integers modulo $m$, and is the zero group if $m = 1$. $\cong$ is isomorphism of modules, and homology in degrees not listed is the zero module.

**The $n$-dimensional torus.** $\mathbb{T}$ is the circle. Put $\mathbb{T}^1 = \mathbb{T}$ and $\mathbb{T}^{n+1} = \mathbb{T}^n \times \mathbb{T}$ for each natural number $n$; we call $\mathbb{T}^n$ the **$n$-dimensional torus**. $\mathbb{T}^2$ is the torus. We write its points as $(t_1, \dots, t_n)$, omitting brackets. We write $[1] \in H_0(\mathbb{T}; D)$ for the class of the point $1 \in \mathbb{T}$, and fix an element $\theta$ which forms a basis of $H_1(\mathbb{T}; D) \cong D$. For $u_1, \dots, u_n \in \{[1], \theta\}$, $u_1 \times \cdots \times u_n$ is the product taken successively from the left, that is, $(u_1 \times \cdots \times u_{n-1}) \times u_n$ if $n \ge 2$.

The following hold.

1. (A basis of cross products) Let $n \ge 0$ be an integer, and suppose that for all $i$ with $0 \le i \le n$, $H_i(X; D)$ has a basis $\mathcal{B}_i$ of length $r_i$ and $H_i(Y; D)$ has a basis $\mathcal{C}_i$ of length $s_i$. The lengths may be $0$. Then all $\alpha \times \beta$ with $0 \le i \le n$, $\alpha \in \mathcal{B}_i$, $\beta \in \mathcal{C}_{n-i}$, listed in a row, form a basis of $H_n(X \times Y; D)$ of length $\sum_{i=0}^{n} r_is_{n-i}$.
2. (The $n$-dimensional torus) Let $n \ge 1$ and let $p$ be an integer.
   - (i) If $p \ge 0$, all $u_1 \times \cdots \times u_n$ for which exactly $p$ of $u_1, \dots, u_n$ are $\theta$ form a basis of $H_p(\mathbb{T}^n; D)$. Hence, with the binomial coefficient $C(n, p)$,
     $$
     H_p(\mathbb{T}^n; D) \cong D^{C(n, p)}.
     $$
     In particular $H_n(\mathbb{T}^n; D) \cong D$ is generated by $\theta \times \cdots \times \theta$.
   - (ii) If $1 \le i \le n$ and $\iota_i : \mathbb{T} \to \mathbb{T}^n$ sends $t$ to the point whose $i$-th coordinate is $t$ and whose other coordinates are $1$, then $u_1 \times \cdots \times u_n$ with $u_i = \theta$ and all others $[1]$ is $(\iota_i)_*\theta$. Hence $(\iota_1)_*\theta, \dots, (\iota_n)_*\theta$ form a basis of $H_1(\mathbb{T}^n; D)$.
3. (Products of two spheres) Let $p, q \ge 0$ be integers and $n \ge 0$. Then $H_n(\mathbb{S}^p \times \mathbb{S}^q; D) \cong D^{c_n}$, where $c_n$ is the coefficient of $T^n$ in the polynomial $(1 + T^p)(1 + T^q)$ with integer coefficients. Here $T$ is the indeterminate and $T^0 = 1$. That is:
   - (i) If $p, q \ge 1$ and $p \ne q$, it is isomorphic to $D$ for $n = 0, p, q, p + q$.
   - (ii) If $p = q \ge 1$, it is isomorphic to $D$ for $n = 0, 2p$ and to $D^2$ for $n = p$.
   - (iii) If $p = 0$, it is isomorphic to $H_n(\mathbb{S}^q; D)^2$ for all $n$. If $q = 0$, it is isomorphic to $H_n(\mathbb{S}^p; D)^2$, and if $p = q = 0$, then $H_0 \cong D^4$.

   If $p, q \ge 1$, $x \in \mathbb{S}^p$, $y \in \mathbb{S}^q$, and $a$ forms a basis of $H_p(\mathbb{S}^p; D)$ and $b$ one of $H_q(\mathbb{S}^q; D)$, then $[x] \times [y]$, $a \times [y]$, $[x] \times b$, $a \times b$ are classes of degree $0$, $p$, $q$, $p + q$ respectively, and those of each degree together form a basis of the homology in that degree.
4. (Two spaces with torsion only in degree 1) Let $m, m' \ge 1$ be integers and $d = \gcd(m, m')$ their greatest common divisor. Suppose that $H_0(X) \cong \mathbb{Z}$, $H_1(X) \cong \mathbb{Z}_m$, $H_0(Y) \cong \mathbb{Z}$, $H_1(Y) \cong \mathbb{Z}_{m'}$, and that the homology of $X$ and $Y$ in the other degrees is the zero module. The spaces $X = \mathbf{M}_m$, $Y = \mathbf{M}_{m'}$ of the circle with a disk attached $n$ times around satisfy this assumption.
   - (i) $H_n(X \times Y)$ is as follows.
     $$
     \begin{aligned}
     H_0 &\cong \mathbb{Z}, \\
     H_1 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_2 &\cong \mathbb{Z}_d, \\
     H_3 &\cong \mathbb{Z}_d.
     \end{aligned}
     $$
   - (ii) (Generators) Let $z$ and $w$ be $1$-cycles of $X$ and $Y$ such that $[z]$ and $[w]$ generate $H_1(X)$ and $H_1(Y)$. There are $a \in C_2(X; \mathbb{Z})$ with $\partial a = mz$ and $b \in C_2(Y; \mathbb{Z})$ with $\partial b = m'w$. The class $[z] \times [w]$ generates $H_2(X \times Y)$, and the chain
     $$
     s = \operatorname{EZ}\Bigl(\frac{m'}{d}\,a \otimes w + \frac{m}{d}\,z \otimes b\Bigr)
     $$
     is a $3$-cycle whose class $[s]$ generates $H_3(X \times Y)$.
   - (iii) The real projective space $\mathbb{R}\mathrm{P}^2$ satisfies the assumption with $m = 2$. Hence $H_n(\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2)$ is isomorphic to $\mathbb{Z}$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}_2$, $\mathbb{Z}_2$ for $n = 0, 1, 2, 3$ respectively.
5. (The form of 3-dimensional lens spaces) Let $m$, $m'$, $d$ be as in (4), and let $X$ and $Y$ satisfy the assumption of (4) changed only by $H_3(X) \cong \mathbb{Z}$ and $H_3(Y) \cong \mathbb{Z}$. The lens spaces $X = L(m; q_1, q_2)$ and $Y = L(m'; q'_1, q'_2)$ are such.
   - (i) $H_n(X \times Y)$ is as follows.
     $$
     \begin{aligned}
     H_0 &\cong \mathbb{Z}, \\
     H_1 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_2 &\cong \mathbb{Z}_d, \\
     H_3 &\cong \mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}_d, \\
     H_4 &\cong \mathbb{Z}_m \oplus \mathbb{Z}_{m'}, \\
     H_6 &\cong \mathbb{Z}.
     \end{aligned}
     $$
   - (ii) $\mathbb{R}\mathrm{P}^3$ satisfies the assumption with $m = 2$. Hence $H_n(\mathbb{R}\mathrm{P}^3 \times \mathbb{R}\mathrm{P}^3)$ is isomorphic to $\mathbb{Z}$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}_2$, $\mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}_2$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}$ for $n = 0, 1, 2, 3, 4, 6$ respectively.
6. (Two spaces with the same homology) Let $R$ be a commutative ring with identity in the sense of modules. The $n$-th homology modules of $\mathbb{S}^2 \times \mathbb{S}^4$ and of the complex projective space $\mathbb{C}\mathrm{P}^3$ are both isomorphic to $R$ for $n = 0, 2, 4, 6$ and are zero modules for all other $n$.
:::

## 직관

원 하나에는 류가 둘 있습니다. 점의 류 $[1]$과 한 바퀴 도는 류 $\theta$입니다. 원을 $n$개 곱하면 자리마다 둘 가운데 하나를 고르게 되고, $\theta$를 고른 자리의 수가 차수입니다. 그래서 $p$차의 기저의 류는 $n$개의 자리에서 $p$개를 고르는 방법만큼 있습니다. 양의 차원의 두 구면의 곱도 같습니다. 자리가 둘뿐이므로 기저의 류는 넷입니다.

꼬임이 있으면 곱해서 나오는 류의 개수만 세어서는 안 됩니다. 먼저 줄어드는 쪽이 있습니다. $mz$가 경계이고 $m'w$가 경계이면 $[z] \times [w]$는 $m$배를 해도 $m'$배를 해도 $0$이므로 $d = \gcd(m, m')$배만 해도 $0$입니다. $2$차의 $\mathbb{Z}_d$가 그것입니다.

늘어나는 쪽도 있습니다. $z \otimes w$의 $mm'/d$배를 경계로 쓰는 방법이 둘입니다. $z$ 쪽의 $a$를 써도 되고 $w$ 쪽의 $b$를 써도 됩니다. 부호를 맞추어 둘을 이어 붙이면 경계가 없는 $3$차의 사슬이 됩니다. (4)의 (ii)의 $s$가 그것이고, 두 인자에는 $3$차의 류가 없는데도 곱에는 생깁니다.

(4)와 (5)에서는 두 공간이 무엇인지 묻지 않고 호몰로지만 가정했습니다. 퀴네트 완전열의 양쪽 끝은 두 공간의 호몰로지만으로 정해지고, 호몰로지가 유한생성이면 완전열이 갈라지므로 가운데도 그렇기 때문입니다. (6)은 그 한계도 보여 줍니다. 호몰로지 가군만 적은 표로는 $\mathbb{S}^2 \times \mathbb{S}^4$와 $\mathbb{C}\mathrm{P}^3$을 구별할 수 없습니다.

## 증명

:::idea
(1)은 교차곱의 동형사상으로 텐서곱의 기저를 옮긴 것이고 (2)와 (3)은 그것을 되풀이한다. (4)와 (5)는 유한생성일 때 갈라지는 완전열에 순환군의 텐서곱과 $\operatorname{Tor}_1$을 넣는다. (4)의 (ii)의 $3$차는 경계 사상으로 정한 준동형 $\mu_3$의 값을 직접 계산한다.
:::

:::hint
(2)의 개수는 마지막 자리가 $[1]$인지 $\theta$인지로 나누면 파스칼 규칙이 된다.
:::

:::hint
(4)의 (ii)에서 $H_1(X)$의 평탄 표시로 $0 \to \mathbb{Z} \to \mathbb{Z} \to H_1(X) \to 0$을 써서 $\operatorname{Tor}$의 생성원을 찾고, 사슬 복합체가 주는 표시로 옮긴다.
:::

:::proof
계수를 적지 않으면 $\mathbb{Z}$이다. [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]를 퀴네트 정리로 줄여 부르고, $\Lambda_n$은 그 (3)의 것이다.

**(1)** $H_i(X; D)$($0 \le i \le n$)는 $D^{r_i}$와 동형이므로 [[torsion-submodule|꼬임 부분가군]]의 (6)의 (ii)에 의해 꼬임 없는 가군이다. 퀴네트 정리의 (4)의 (i)에 의해
$$
\begin{aligned}
\Lambda_n :\ &\bigoplus_{i=0}^{n} H_i(X; D) \otimes_D H_{n-i}(Y; D) \\
&\to H_n(X \times Y; D)
\end{aligned}
$$
은 동형사상이다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $\alpha \in \mathcal{B}_i$, $\beta \in \mathcal{C}_{n-i}$인 $\alpha \otimes \beta$ 전체는 $i$번째 성분의 길이 $r_is_{n-i}$인 기저이고, [[free-module|자유 가군과 기저의 보편 성질]]의 (4)를 되풀이해 쓰면 이들을 모은 것이 직합의 기저이다. $\Lambda_n$은 $\alpha \otimes \beta$를 $\alpha \times \beta$로 보내는 동형사상이므로 기저를 기저로 보낸다.

**(2)** $\mathbb{S}^1$은 $\mathbb{T}$와 위상동형이다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (5)). 위상동형사상은 호몰로지에 동형사상을 유도한다([[singular-homology|특이 호몰로지]]의 (2)). [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에서 $\tilde{H}_0(\mathbb{S}^1; D)$는 영가군이고 $H_1(\mathbb{S}^1; D) \cong D$이며 다른 차수에서는 영가군이므로, [[singular-homology|특이 호몰로지]]의 (4)에 의해 $H_0(\mathbb{T}; D)$의 기저는 $[1]$이고 $H_1(\mathbb{T}; D)$의 기저는 $\theta$이며 나머지 차수의 호몰로지는 영가군이다.

(i) $n$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 1$은 방금 보았고 $C(1, 0) = C(1, 1) = 1$이며 $p \ge 2$이면 $C(1, p) = 0$이다. $n$에서 성립한다고 하자. (1)을 $X = \mathbb{T}^n$, $Y = \mathbb{T}$에 쓰면, $H_p(\mathbb{T}^{n+1}; D)$의 기저는 $\alpha$가 $H_p(\mathbb{T}^n; D)$의 기저의 원소인 $\alpha \times [1]$ 전체와, $p \ge 1$일 때 $\alpha$가 $H_{p-1}(\mathbb{T}^n; D)$의 기저의 원소인 $\alpha \times \theta$ 전체를 모은 것이다. 귀납 가정에 의해 이것은 $u_1, \dots, u_{n+1}$ 가운데 정확히 $p$개가 $\theta$인 곱 전체이고, 그 길이는 $C(n, p) + C(n, p - 1) = C(n + 1, p)$이다. $p = 0$이면 $C(n, -1) = 0$이다.

(ii) $n$에 대한 귀납법을 쓴다. $n = 1$이면 $\iota_1$은 항등함수이다. $n$에서 성립한다고 하고 $\mathbb{T}^{n+1}$의 $\iota_i$를 $\iota'_i$로 쓰자. $i \le n$이면 퀴네트 정리의 (2)의 (ii)에 의해 $(\iota_i)_*\theta \times [1] = (k_1)_*(\iota_i)_*\theta$이고, $k_1(x) = (x, 1)$이므로 $k_1 \circ \iota_i = \iota'_i$이다. $i = n + 1$이면 같은 (ii)에 의해 $[1] \times \cdots \times [1]$($n$개)은 점 $e = (1, \dots, 1)$의 류이고, $[e] \times \theta = (j_e)_*\theta$이며 $j_e(t) = (e, t)$이므로 $j_e = \iota'_{n+1}$이다. 마지막 말은 $p = 1$일 때의 (i)이다.

**(3)** $i \ge 0$에서 $H_i(\mathbb{S}^p; D)$가 $1 + T^p$의 $T^i$의 계수를 길이로 하는 기저를 가짐을 보자. $p \ge 1$이면 (2)의 첫 문단과 같은 까닭으로 $H_0$의 기저는 $[x]$이고 $H_p \cong D$이며 나머지는 영가군이다. $p = 0$이면 $1 + T^0 = 2$이고, $\tilde{H}_0(\mathbb{S}^0; D) \cong D$이므로 특이 호몰로지의 (4)에 의해 $H_0(\mathbb{S}^0; D) \cong D^2$이며 다른 차수는 영가군이다. (1)에 의해 $H_n(\mathbb{S}^p \times \mathbb{S}^q; D)$는 두 다항식의 계수 $r_i$, $s_i$에 대하여 길이 $\sum_{i=0}^{n} r_is_{n-i}$인 기저를 갖고, 이 수는 [[polynomial-ring|다항식환]]의 곱의 정의에서 $(1 + T^p)(1 + T^q)$의 $T^n$의 계수이다.

$p, q \ge 1$이면 이 곱은 $1 + T^p + T^q + T^{p+q}$이므로 (i)과 (ii)를 얻는다. $p = 0$이면 곱은 $2(1 + T^q)$이고 그 계수는 $\mathbb{S}^q$의 것의 두 배이므로 (iii)의 첫 말을 얻는다. $q = 0$일 때도 같고 $p = q = 0$이면 곱은 $4$이다. 마지막 말은 (1)에서 $\mathcal{B}_0 = \{[x]\}$, $\mathcal{B}_p = \{a\}$, $\mathcal{C}_0 = \{[y]\}$, $\mathcal{C}_q = \{b\}$로 둔 것이다.

**(4)** $\mathbf{M}_m$은 [[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]]의 (4)의 (iii)에 의해 글자 하나를 $m$번 이은 낱말의 $P(w)$와 위상동형이다. 그 꼭짓점은 하나이므로 같은 항목의 (3)에 의해 $H_0 \cong \mathbb{Z}$이고 $3$차 이상은 영가군이며, (4)의 (iii)에 의해 $H_1 \cong \mathbb{Z}_m$이고 $H_2 \cong \{r \in \mathbb{Z} : mr = 0\}$은 영가군이다.

(i) 모든 호몰로지가 유한생성이므로 퀴네트 정리의 (5)에 의해 $H_n(X \times Y)$는
$$
\begin{gathered}
\bigoplus_{i=0}^{n} H_i(X) \otimes_{\mathbb{Z}} H_{n-i}(Y), \\
\bigoplus_{i=0}^{n-1} \operatorname{Tor}_1^{\mathbb{Z}}\bigl(H_i(X), H_{n-1-i}(Y)\bigr)
\end{gathered}
$$
의 직합과 동형이다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)과 (5)에 의해 $\mathbb{Z} \otimes_{\mathbb{Z}} N \cong N \cong N \otimes_{\mathbb{Z}} \mathbb{Z}$이고 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_{m'} \cong \mathbb{Z}_d$이다. [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (i)과 (ii)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_{m'}) \cong \mathbb{Z}_d$이고, 둘 가운데 하나가 $\mathbb{Z}$나 영가군이고 다른 하나가 유한생성이면 $\operatorname{Tor}_1^{\mathbb{Z}}$은 영가군이다. 따라서 텐서곱 가운데 영가군이 아닐 수 있는 것은 $i + j \le 2$이고 $i, j \le 1$인 $H_i(X) \otimes H_j(Y)$이고, $\operatorname{Tor}_1^{\mathbb{Z}}$ 가운데 그런 것은 $i = j = 1$일 때의 $\mathbb{Z}_d$뿐이며 그 차수는 $n = 1 + 1 + 1 = 3$이다. 차수마다 모으면 (i)이다.

(ii) $H_1(X) \cong \mathbb{Z}_m$이므로 $m[z] = 0$이고, 따라서 $\partial a = mz$인 $a$가 있다. $b$도 같다. (i)에서 $n = 2$일 때 $\operatorname{Tor}_1^{\mathbb{Z}}$의 직합은 영가군이고 텐서곱의 직합에서 영가군이 아닐 수 있는 성분은 $H_1(X) \otimes H_1(Y)$뿐이므로, 퀴네트 정리의 (3)의 (i)에 의해 $\Lambda_2$는 이 성분에서 $H_2(X \times Y)$로의 동형사상이다. $[z] \otimes [w]$가 이 성분을 생성하므로 $[z] \times [w]$는 $H_2(X \times Y)$를 생성한다.

이제 $C = C(X; \mathbb{Z})$, $E = C(Y; \mathbb{Z})$라 하고
$$
v = \frac{m'}{d}\,a \otimes w + \frac{m}{d}\,z \otimes b \in (C \otimes E)_3
$$
라 하자. [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 경계 사상의 식에서 $z$의 차수가 $1$이므로
$$
\begin{aligned}
\partial v &= \frac{m'}{d}\,mz \otimes w - \frac{m}{d}\,z \otimes m'w \\
&= 0
\end{aligned}
$$
이다. $\operatorname{EZ}$는 사슬 사상이므로 $s = \operatorname{EZ}(v)$는 순환이고, $\operatorname{EZ}$가 호몰로지에 유도하는 동형사상은 $v$의 류를 $[s]$로 보낸다. 그러므로 $v$의 류가 $H_3(C \otimes E)$를 생성함을 보이면 된다.

[[algebraic-kunneth-theorem|대수적 퀴네트 정리]]의 (1)의 기호를 쓰자. $i + j = 3$이면 $H_i(X)$나 $H_j(Y)$가 영가군이므로 $\lambda_3$의 정의역은 영가군이고 $\tau_3$은 동형사상이다. $\tau_3$은 $\mu_3$의 성분마다 동형사상 $(c_{\varepsilon_i})^{-1}$을 합성한 것이므로 $\mu_3$도 동형사상이다. 그 공역에서 $i = 0$인 성분은 $H_2(Y)$가, $i = 2$인 성분은 $H_2(X)$가 영가군이므로 영가군이고, 남는 것은 $i = 1$인 성분 $\operatorname{Tor}_{\varepsilon_1}(H_1(Y))$이다. 여기서 $\varepsilon_1$은 $0 \to B_1(C) \to Z_1(C) \to H_1(X) \to 0$이다. $v$의 $2$번째 성분은 $\frac{m'}{d}\,a \otimes w$이고 이것의 $\partial'_2 \otimes i$에서의 값은 $\frac{m'}{d}\,mz \otimes w$이므로, $\mu_3$의 정의에서 $u_1 = \frac{m'}{d}\,(mz) \otimes w \in B_1(C) \otimes Z_1(E)$이다. 따라서 $v$의 류의 $\mu_3$에서의 값의 $1$번째 성분은
$$
\xi = (mz) \otimes \frac{m'}{d}[w] \in B_1(C) \otimes H_1(Y)
$$
이다.

$\xi$가 $\operatorname{Tor}_{\varepsilon_1}(H_1(Y))$를 생성함을 보이자. $[z]$는 위수가 $m$인 생성원이므로, $1$을 $m$으로 보내는 $f : \mathbb{Z} \to \mathbb{Z}$와 $1$을 $[z]$로 보내는 $\mathbb{Z} \to H_1(X)$는 $H_1(X)$의 평탄 표시
$$
\varepsilon' :\ 0 \to \mathbb{Z} \xrightarrow{\ f\ } \mathbb{Z} \to H_1(X) \to 0
$$
을 준다. $N = H_1(Y)$라 하자. $\operatorname{Tor}_{\varepsilon'}(N) = \operatorname{Ker}(f \otimes i_N)$은 $my = 0$인 $y \in N$의 $1 \otimes y$ 전체이다. $y = k[w]$라 쓰면 $my = 0$인 것은 정확히 $m' \mid mk$일 때, 곧 $\frac{m'}{d} \mid k$일 때이다($\frac{m}{d}$와 $\frac{m'}{d}$은 서로소이다). 그러므로 $\operatorname{Tor}_{\varepsilon'}(N)$은 $1 \otimes \frac{m'}{d}[w]$로 생성된다. $1$을 $z$로 보내는 $h : \mathbb{Z} \to Z_1(C)$는 두 표시에서 $H_1(X)$로 가는 준동형과 맞고, $1$을 $mz$로 보내는 $h_K : \mathbb{Z} \to B_1(C)$는 $h$와 $f$에 맞는다. [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (3)의 (ii)와 (iv)에 의해 $h_K \otimes i_N$은 $\operatorname{Tor}_{\varepsilon'}(N)$에서 $\operatorname{Tor}_{\varepsilon_1}(N)$으로의 동형사상이고, 생성원 $1 \otimes \frac{m'}{d}[w]$를 $\xi$로 보낸다. 따라서 $\xi$는 $\operatorname{Tor}_{\varepsilon_1}(N)$을 생성하고, $\mu_3$이 동형사상이므로 $v$의 류는 $H_3(C \otimes E)$를 생성한다.

(iii) [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (3)에 의해 $H_0(\mathbb{R}\mathrm{P}^2) \cong \mathbb{Z}$, $H_1(\mathbb{R}\mathrm{P}^2) \cong \mathbb{Z}_2$이고 나머지는 영가군이다. $m = m' = 2$로 (i)을 쓴다.

**(5)** [[homology-of-lens-spaces|렌즈공간의 호몰로지]]의 (4)에서 $n = 2$로 두면 $L(m; q_1, q_2)$의 정수 계수 호몰로지는 $\mathbb{Z}$, $\mathbb{Z}_m$, $0$, $\mathbb{Z}$이다. $\mathbb{R}\mathrm{P}^3$의 것은 실사영공간과 복소사영공간의 호몰로지의 (3)에 의해 $\mathbb{Z}$, $\mathbb{Z}_2$, $0$, $\mathbb{Z}$이다.

(4)의 (i)과 같은 두 직합을 계산한다. $i, j \in \{0, 1, 3\}$인 $H_i(X) \otimes H_j(Y)$의 차수와 값은 다음과 같다.

- $(0, 0)$은 $0$차의 $\mathbb{Z}$이고, $(1, 0)$과 $(0, 1)$은 $1$차의 $\mathbb{Z}_m$과 $\mathbb{Z}_{m'}$이다.
- $(1, 1)$은 $2$차의 $\mathbb{Z}_d$이고, $(3, 0)$과 $(0, 3)$은 $3$차의 $\mathbb{Z}$ 둘이다.
- $(1, 3)$과 $(3, 1)$은 $4$차의 $\mathbb{Z}_m$과 $\mathbb{Z}_{m'}$이고, $(3, 3)$은 $6$차의 $\mathbb{Z}$이다.

$\operatorname{Tor}_1^{\mathbb{Z}}(H_i(X), H_j(Y))$는 $i = j = 1$일 때의 $\mathbb{Z}_d$만 남고 그 차수는 $3$이다. 모으면 (i)이고, $m = m' = 2$로 두면 (ii)이다.

**(6)** [[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)에 의해 $\mathbb{S}^2$은 $0$차원과 $2$차원, $\mathbb{S}^4$는 $0$차원과 $4$차원의 세포 하나씩으로 된 구조를 갖는다. 같은 항목의 (6)에 의해 $\mathbb{S}^2 \times \mathbb{S}^4$는 $0$, $2$, $4$, $6$차원의 세포 하나씩으로 된 구조를 갖는다. 세포의 차원이 모두 짝수이므로 [[cellular-homology|세포 호몰로지]]의 (4)의 (iii)에 의해 호몰로지가 진술과 같다. $\mathbb{C}\mathrm{P}^3$의 것은 실사영공간과 복소사영공간의 호몰로지의 (5)에서 $n = 3$으로 둔 것이다.
:::

## 예시와 반례

:::example[3차원 원환면]
$n = 3$이면 (2)의 기저는 다음과 같습니다. $\times$를 줄여 차례로 적겠습니다.

- $0$차: $[1][1][1]$
- $1$차: $\theta[1][1]$, $[1]\theta[1]$, $[1][1]\theta$
- $2$차: $\theta\theta[1]$, $\theta[1]\theta$, $[1]\theta\theta$
- $3$차: $\theta\theta\theta$

길이는 $1, 3, 3, 1$입니다. $1$차의 기저는 세 방향의 원에서, $2$차의 기저는 두 방향이 만드는 원환면 셋에서, $3$차의 기저는 공간 전체에서 온다고 볼 수 있습니다.
:::

:::example[체 계수로 본 사영공간의 곱]
체 $\mathbb{Z}_2$ 위에서 $H_p(\mathbb{R}\mathrm{P}^n; \mathbb{Z}_2)$는 $0 \le p \le n$에서 모두 $1$차원입니다. [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (4)의 (iii)에 의해 차원을 다항식으로 적으면
$$
\begin{aligned}
&(1 + T + T^2)^2 \\
&\quad = 1 + 2T + 3T^2 + 2T^3 + T^4, \\
&(1 + T + T^2 + T^3)^2 \\
&\quad = 1 + 2T + 3T^2 + 4T^3 \\
&\qquad + 3T^4 + 2T^5 + T^6
\end{aligned}
$$
이고, 계수는 차례로 $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$와 $\mathbb{R}\mathrm{P}^3 \times \mathbb{R}\mathrm{P}^3$의 $\mathbb{Z}_2$ 계수 호몰로지의 차원입니다. 유리수 계수에서는 $\mathbb{R}\mathrm{P}^2$의 다항식이 $1$이므로 첫째 곱의 다항식도 $1$이고, 둘째는 $(1 + T^3)^2 = 1 + 2T^3 + T^6$입니다. 둘째는 $\mathbb{S}^3 \times \mathbb{S}^3$의 것과 같습니다. 정수 계수에서 나온 $\mathbb{Z}_2$들은 유리수 계수에서 모두 사라집니다.
:::

:::counterexample[두 인자에 없는 차수의 류]
$\mathbb{R}\mathrm{P}^2$의 정수 계수 호몰로지는 $2$차 이상에서 영가군입니다. 호몰로지의 텐서곱만 모으면 $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$의 호몰로지는 $2$차에서 끝나야 합니다. 그러나 (4)의 (iii)에 의해 $3$차에 $\mathbb{Z}_2$가 있습니다. (4)의 (ii)에서 $m = m' = d = 2$이므로 그 생성원은
$$
s = \operatorname{EZ}(a \otimes w + z \otimes b)
$$
의 류입니다. (1)에서 호몰로지가 유한한 기저를 갖는다는 가정을 빼면, 교차곱이 $H_n(X \times Y; D)$를 생성한다는 것부터 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[두 위수가 서로소일 때]
(4)에서 $\gcd(m, m') = 1$이면 $X \times Y$의 정수 계수 호몰로지는 어떤 무어 공간 $\mathbf{M}_k$의 것과 같습니까?

---

$k = mm'$입니다. $d = 1$이므로 $2$차와 $3$차는 영가군입니다. $\mathbb{Z}_m \oplus \mathbb{Z}_{m'}$은 원소가 $mm'$개이고, $([1], [1])$의 $k$배가 $0$인 것은 정확히 $m$과 $m'$이 모두 $k$를 나눌 때, 곧 $mm'$이 $k$를 나눌 때입니다. 따라서 이 군은 $\mathbb{Z}_{mm'}$과 동형이고 $H_1(\mathbf{M}_{mm'})$과 같습니다.
:::

:::check[원환면의 류를 모두 세면]
$n \ge 1$일 때 $H_0(\mathbb{T}^n; D), \dots, H_n(\mathbb{T}^n; D)$의 기저의 길이를 모두 더하면 얼마입니까? 부호 $(-1)^p$을 붙여 더하면 얼마입니까?

---

$2^n$과 $0$입니다. 자리마다 $[1]$과 $\theta$ 가운데 하나를 고르므로 기저의 원소는 모두 $2^n$개입니다. 부호를 붙이면, 마지막 자리만 $[1]$에서 $\theta$로 바꾼 두 원소의 부호가 서로 반대이므로 둘씩 지워집니다.
:::
