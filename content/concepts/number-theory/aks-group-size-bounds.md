---
title: n제곱과 자기동형이 같은 원소들의 군의 크기
title_en: The Size of the Group Where an Automorphism Equals the nth Power
aliases: [AKS 판정의 군의 크기 어림, AKS group size bounds]
kind: theorem
field: number-theory
msc: ["11Y11", "11T22", "20K01"]
level: undergrad
summary: "법 p의 정수에 1의 r제곱근을 붙인 환에서, ζ를 ζ의 n제곱으로 보내는 자기동형과 n제곱이 같은 값을 주는 가역원들의 군을 생각한다. 이 군을 체로 보낸 상의 원소의 개수 s를 위와 아래에서 누르고, r − 1개의 일차식에서 등식이 성립하면 s가 n의 어떤 거듭제곱보다 크다는 것을 보인다."
requires: [divisibility, prime-number, congruence-modulo-n, euclids-lemma, well-ordering-principle, integers-modulo-n, group-of-units-modulo-n, order-modulo-n, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, subset-of-finite-set, number-of-functions, group, subgroup, power-in-a-group, group-homomorphism, homomorphism-kernel-and-image, order-of-an-element, cyclic-subgroup, left-coset, lagrange-theorem, order-divides-group-order, field, ring-homomorphism, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, evaluation-homomorphism, finite-multiplicative-subgroup-is-cyclic, power-of-a-real-number, order-properties-of-reals, natural-logarithm, laws-of-logarithm, aks-cyclotomic-quotient-ring]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Proof of Theorem 2.1의 G, H, Γ와 Claim, p.6; Proof of the claim의 (∗)와 (∗∗), pp.7–8"
    checked: original
    note: "출처의 G, H, Γ, s 와 두 어림을 따른다. (4)는 출처의 (∗), (5)는 (∗∗), (7)은 Claim 에 해당한다. 출처는 Γ 를 자기동형의 군의 부분군으로 두고 이 사이트는 U(r) 의 부분군으로 둔다. (3)을 출처는 Γ 에서 Z/sZ 의 가역원의 군으로 가는 준동형으로 말하고, 이 사이트는 H 의 생성원으로 바로 보인다. (5)의 증명에서 출처는 곱 ∏(ζ_r + j) 가운데 같을 수 있는 것은 J 가 공집합인 것과 전체인 것뿐이라고 적는다. 전체인 J 와 공집합이 아닌 J′ 의 곱이 같지 않다는 까닭은 따로 적혀 있지 않아, 이 사이트는 X + j 가 원분다항식을 나누지 않는다는 것으로 그 경우를 채운다. 0, …, r − 2 가 법 p 에서 서로 다르다는 것도 p > r 에서 나온다고 밝혀 적는다. 출처의 Theorem 2.1 의 조건 (ii)는 위수가 (log n/log 2)² 'at least' 이고 증명의 끝(p.8)은 'larger than' 을 쓴다. 이 사이트의 (7)은 크다는 가정을 쓴다. p.6 은 n 이 소수이면 G 가 A* 전체이고 Γ 가 σ_p 로 생성된다고도 적으며, 확인 질문 '$n = p$, 곧 $m = 1$이면 $G$와 $\\Gamma$는 무엇인가?'와 겹친다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.3절 Proof of Correctness, Theorem 3.3.3–3.3.4, pp.14–15, 군 G1과 G2의 정의와 Lemma 3.3.6, pp.15–16"
    checked: original
    note: "출처는 다른 길을 간다. (X + a)^m = X^m + a 가 성립하는 수 m 을 introspective 라 부르고, 그런 수들과 다항식들이 곱에 닫혀 있음을 보인 뒤 체 안의 군의 크기를 이항계수로 아래에서 누른다. (2)와 하는 일이 같은 것은 앞의 두 정리이다. 출처의 G1 은 n/p 와 p 의 거듭제곱의 곱들을 법 r 에서 본 것으로 이 항목의 Γ 와 같은 군이고, 그 크기 t 가 log² n 보다 크다는 것이 (7)의 첫 부분이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
**가정과 기호.** $p$와 $r$은 [[prime-number|소수]]이고 $p > r$, $p \not\equiv 1 \pmod r$이다. $n = pm$ ($m$은 자연수)이고 $r \nmid n$이다. 따라서 $r \nmid m$이다. $A = A_{p,r}$과 $\zeta$, 자기동형 $\theta_k$는 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 것이고, $A^{\times}$는 $A$의 [[field|가역원의 군]]이다. 그 항목의 (6)의 (i)에 의해 유한집합인 체 $K$와 $1$을 $1$로 보내는 전사인 환 준동형 $\pi : A \to K$가 있으므로 그런 $K$와 $\pi$를 하나 두고
$$
\begin{aligned}
G &= \{a \in A^{\times} : \theta_n(a) = a^n\}, \\
H &= \pi(G), \qquad s = |H|, \\
\Gamma &= \{[p^i m^j] : i, j \ge 0\} \subseteq U(r), \\
t &= |\Gamma|
\end{aligned}
$$
라 하자. $U(r)$은 [[group-of-units-modulo-n|법 r의 단원군]]이고, $i$, $j$는 정수이다. 다음이 성립한다.

1. (군) $G$는 $A^{\times}$의 [[subgroup|부분군]]이고, $r \nmid k$인 모든 자연수 $k$에서 $\theta_k(G) \subseteq G$이다. $H$는 $K^{\times}$의 부분군이고 순환군이다. $\Gamma$는 $U(r)$의 부분군이고 $[p], [m], [n] \in \Gamma$이다.
2. ($\Gamma$의 거듭제곱) $a \in G$이고 $i, j \ge 0$이면 $k = p^i m^j$에 대하여 $\theta_k(a) = a^k$이다.
3. (법 $r$의 합동에서 법 $s$의 합동으로) $i, j, i', j' \ge 0$이고 $p^i m^j \equiv p^{i'} m^{j'} \pmod r$이면 $p^i m^j \equiv p^{i'} m^{j'} \pmod s$이다.
4. (위 어림) $|G| \le s^{[U(r) : \Gamma]}$이다.
5. (아래 어림) $0 \le j \le r - 2$인 모든 정수 $j$에서
   $$
   (\zeta + j)^n = \zeta^n + j
   $$
   가 $A$에서 성립하면 $|G| \ge 2^{r-1}$이다.
6. ($s$의 아래 어림) (5)의 가정 아래 $s \ge 2^t$이다.
7. ($n$의 거듭제곱보다 크다) (5)의 가정에 더해, $L = \dfrac{\ln n}{\ln 2}$에 대하여 [[order-modulo-n|위수]]가 $\operatorname{ord}_r(n) > L^2$이라 하자. 그러면 $t > L^2$이고, $w^2 \le t$인 $0$ 이상인 모든 정수 $w$에서 $n^w < s$이다.
:::

:::english
**Assumptions and notation.** Let $p$ and $r$ be primes with $p > r$ and $p \not\equiv 1 \pmod r$. Let $n = pm$ with $m$ a natural number, and $r \nmid n$; hence $r \nmid m$. Let $A = A_{p,r}$, $\zeta$ and the automorphisms $\theta_k$ be as in the entry on the integers modulo $n$ with an $r$th root of unity adjoined, and let $A^{\times}$ be the group of units of $A$. By (6)(i) of that entry there are a field $K$ that is a finite set and a surjective ring homomorphism $\pi : A \to K$ sending $1$ to $1$; fix one such $K$ and $\pi$, and put
$$
\begin{aligned}
G &= \{a \in A^{\times} : \theta_n(a) = a^n\}, \\
H &= \pi(G), \qquad s = |H|, \\
\Gamma &= \{[p^i m^j] : i, j \ge 0\} \subseteq U(r), \\
t &= |\Gamma| .
\end{aligned}
$$
Here $U(r)$ is the group of units modulo $r$ and $i$, $j$ are integers. The following hold.

1. (Groups) $G$ is a subgroup of $A^{\times}$, and $\theta_k(G) \subseteq G$ for every natural number $k$ with $r \nmid k$. $H$ is a subgroup of $K^{\times}$ and is cyclic. $\Gamma$ is a subgroup of $U(r)$, and $[p], [m], [n] \in \Gamma$.
2. (Powers from $\Gamma$) If $a \in G$ and $i, j \ge 0$, then $\theta_k(a) = a^k$ for $k = p^i m^j$.
3. (From congruence modulo $r$ to congruence modulo $s$) If $i, j, i', j' \ge 0$ and $p^i m^j \equiv p^{i'} m^{j'} \pmod r$, then $p^i m^j \equiv p^{i'} m^{j'} \pmod s$.
4. (Upper bound) $|G| \le s^{[U(r) : \Gamma]}$.
5. (Lower bound) If
   $$
   (\zeta + j)^n = \zeta^n + j
   $$
   holds in $A$ for every integer $j$ with $0 \le j \le r - 2$, then $|G| \ge 2^{r-1}$.
6. (Lower bound for $s$) Under the assumption of (5), $s \ge 2^t$.
7. (Larger than a power of $n$) In addition to the assumption of (5), suppose that $\operatorname{ord}_r(n) > L^2$, where $L = \dfrac{\ln n}{\ln 2}$. Then $t > L^2$, and $n^w < s$ for every integer $w \ge 0$ with $w^2 \le t$.
:::

## 직관

$n$이 소수 $p$ 자신이면 $\theta_n$은 $n$제곱과 같으므로 $G$는 $A^{\times}$ 전체입니다. $n$이 합성수이면 $\theta_n$과 $n$제곱이 같은 값을 주는 원소는 드물 것 같습니다. 판정에서 확인하는 것은 $\zeta, \zeta + 1, \dots, \zeta + (r - 2)$라는 원소 $r - 1$개에서 두 값이 같다는 것뿐이지만, $G$가 군이므로 이 원소들을 곱한 것도 모두 $G$에 듭니다. 부분집합마다 곱이 하나씩 나오니 $G$에는 원소가 $2^{r-1}$개 이상 있습니다. 이것이 (5)입니다.

(3)은 이 군이 크다는 것을 쓰는 방법입니다. $G$의 원소에서는 $p$제곱과 $m$제곱이 모두 $\zeta$의 자리바꿈입니다. 자리바꿈은 지수를 법 $r$로만 보므로, 법 $r$에서 같은 두 수 $p^i m^j$와 $p^{i'} m^{j'}$은 $G$의 원소를 같은 원소로 거듭제곱합니다. 상 $H$는 원소가 $s$개인 순환군이므로 두 수는 법 $s$에서도 합동입니다. $s$가 두 수보다 크면 합동은 등식이 되고, $p$와 $m$ 사이에 관계식이 생깁니다. 그래서 $s$가 얼마나 큰지가 중요합니다.

(4)는 $G$의 크기를 $H$의 크기로 옮깁니다. 원소 $a$ 하나는 $\theta_k(a)$를 체에서 본 값들로 정해지는데, $\Gamma$의 같은 잉여류에 드는 $k$끼리는 한 값이 다른 값을 정합니다. 그러니 잉여류마다 하나씩, $[U(r) : \Gamma]$개의 값만 알면 되고 각 값은 $H$의 $s$개 원소 가운데 하나입니다.

가정 $p > r$은 (5)에서 두 번 쓰입니다. $0, 1, \dots, r - 2$가 법 $p$에서 서로 다르다는 데 쓰이고, 맨 끝의 경우에서 $p \ne 2$라는 데 쓰입니다. $p \not\equiv 1 \pmod r$은 $\zeta + j$가 가역원이라는 데 쓰입니다.

## 증명

:::idea
(2)는 $p$제곱이 단사라는 데서, (4)는 $r - 1$개의 $\theta_k$가 원소를 정한다는 데서 나온다. (5)는 일차식의 곱 두 개가 $A$에서 같으면 그 차가 $P = 1 + X + \cdots + X^{r-1}$의 배수라는 것을 차수로 따진다.
:::

:::hint
$a \in G$이면 $\theta_m(a)$의 $p$제곱과 $a^m$의 $p$제곱을 견주어 본다.
:::

:::hint
$g \in G$이고 $\pi(\theta_c(g)) = 1$이면, $l = p^i m^j$에 대하여 $\pi(\theta_{cl}(g))$는 얼마인가?
:::

:::hint
$\{0, \dots, r - 2\}$ 전체에 대한 곱과 다른 부분집합에 대한 곱의 차는 $r - 1$차 모닉 다항식이다. 이것이 $P$의 배수이면 $P$와 같다.
:::

:::proof
$P = 1 + X + \cdots + X^{r-1} \in \mathbb{Z}_p[X]$라 하고, 법 n의 정수에 1의 r제곱근을 붙인 환을 이 증명에서 "앞 항목"이라 부른다. $p > r$이므로 $p \ne r$이고, 앞 항목의 (5)–(7)을 쓸 수 있다.

**(1)** $\theta_n$은 $1$을 $1$로 보내는 환 준동형이므로 $a, b \in G$이면 $\theta_n(ab) = \theta_n(a)\theta_n(b) = (ab)^n$이고, $\theta_n(a^{-1}) = \theta_n(a)^{-1} = (a^{-1})^n$이다. $1 \in G$이다. 따라서 $G$는 부분군이다. $\theta_k$는 환 동형사상이므로 가역원을 가역원으로 보내고, $a \in G$이면 앞 항목의 (3)의 (ii)에 의해
$$
\begin{aligned}
\theta_n(\theta_k(a)) &= \theta_{nk}(a) = \theta_k(\theta_n(a)) \\
&= \theta_k(a^n) = \theta_k(a)^n
\end{aligned}
$$
이므로 $\theta_k(a) \in G$이다. $\pi$는 $A^{\times}$에서 $K^{\times}$로의 [[group-homomorphism|군 준동형]]을 주므로 $H$는 $K^{\times}$의 부분군이다. $K$가 유한집합이므로 [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군]]의 (3)에 의해 $H$는 순환군이다.

$r \nmid p$이고 $r \nmid m$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $r \nmid p^i m^j$이고 $\Gamma \subseteq U(r)$이다. $\Gamma$는 $[1]$을 품고 곱에 닫혀 있다. $x = [p^i m^j]$이면 $x^{r-1} = [1]$이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2), $|U(r)| = r - 1$) $x^{-1} = x^{r-2}$도 $\Gamma$에 속한다. 따라서 $\Gamma$는 부분군이다. $[n] = [pm]$이다.

**(2)** $a \in G$라 하자. 앞 항목의 (5)와 (3)의 (ii)에 의해
$$
\begin{aligned}
\theta_m(a)^p &= \theta_p(\theta_m(a)) = \theta_n(a) \\
&= a^n = (a^m)^p
\end{aligned}
$$
이다. $p$제곱은 단사이므로 $\theta_m(a) = a^m$이다. 또 $\theta_p(a) = a^p$이다. 이제 $r \nmid k$, $r \nmid l$이고 모든 $b \in G$에서 $\theta_k(b) = b^k$, $\theta_l(b) = b^l$이면, 모든 $b \in G$에서
$$
\theta_{kl}(b) = \theta_k(\theta_l(b)) = \theta_k(b)^l = b^{kl}
$$
이다. $k = 1$에서는 두 쪽이 모두 $b$이다. $p$와 $m$에서 시작해 $i$와 $j$에 대한 귀납으로 결론을 얻는다.

**(3)** (1)에 의해 $H = \langle h \rangle$인 $h$가 있고 $h$의 위수는 $s$이다. $h = \pi(a)$인 $a \in G$를 잡는다. $k = p^i m^j$, $k' = p^{i'} m^{j'}$이 법 $r$에서 합동이면 앞 항목의 (3)의 (i)에 의해 $\theta_k = \theta_{k'}$이고, (2)에 의해 $a^k = a^{k'}$이다. $\pi$로 보내면 $h^k = h^{k'}$이므로 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $k \equiv k' \pmod s$이다.

**(4)** $d = [U(r) : \Gamma]$라 하고 $U(r)$에서 $\Gamma$의 [[left-coset|잉여류]]를 $C_1, \dots, C_d$로 늘어놓는다. $1 \le e \le d$마다 $c_e$를 $1 \le c \le r - 1$이고 $[c] \in C_e$인 가장 작은 정수 $c$라 하자. $a \in G$에
$$
\bigl(\pi(\theta_{c_1}(a)), \dots, \pi(\theta_{c_d}(a))\bigr)
$$
를 대응시킨다. (1)에 의해 $\theta_{c_e}(a) \in G$이므로 각 항은 $H$의 원소이다. $H$의 원소의 길이 $d$인 열은 $s^d$개이므로([[number-of-functions|함수의 개수]]의 (3)) 이 대응이 단사임을 보이면 된다.

$a, b \in G$가 같은 열을 준다 하고 $g = ab^{-1} \in G$라 하자. 그러면 모든 $e$에서 $\pi(\theta_{c_e}(g)) = 1$이다. $1 \le k \le r - 1$이라 하자. $[k]$는 어떤 $C_e = [c_e]\Gamma$에 속하므로 $k \equiv c_e l \pmod r$인 $l = p^i m^j$가 있다. 앞 항목의 (3)과 (2)에 의해
$$
\begin{aligned}
\theta_k(g) &= \theta_{c_e}(\theta_l(g)) = \theta_{c_e}(g^l) \\
&= \theta_{c_e}(g)^l
\end{aligned}
$$
이고, 따라서 $\pi(\theta_k(g)) = 1$, 곧 $\pi(\theta_k(g - 1)) = 0$이다. 이것이 $1 \le k \le r - 1$인 모든 $k$에서 성립하므로 앞 항목의 (6)의 (iii)에 의해 $g - 1 = 0$이다. 따라서 $a = b$이다.

**(5)** $S = \{0, 1, \dots, r - 2\}$라 하자. $r \ge 2$이므로 $0 \in S$이고 $|S| = r - 1$이다.

*$\zeta + j \in G$.* $j \in S$이면 $p \not\equiv 1 \pmod r$이므로 앞 항목의 (7)에 의해 $\zeta + j$는 가역원이다. 가정에 의해 $\theta_n(\zeta + j) = \zeta^n + j = (\zeta + j)^n$이다. 따라서 $\zeta + j \in G$이다.

*곱.* $S$의 부분집합 $J$마다
$$
f_J = \prod_{j \in J} (X + [j]) \in \mathbb{Z}_p[X]
$$
라 하자. 곱은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고 $f_{\emptyset} = 1$이다. 그 항목의 (5)의 (i)에 의해 $f_J(\zeta) = \prod_{j \in J} (\zeta + j)$이고, 이것은 군 $G$의 원소들의 곱이므로 $G$에 속한다. $S$의 부분집합은 $2^{r-1}$개이므로(함수의 개수의 (5)의 (ii)) $J \ne J'$이면 $f_J(\zeta) \ne f_{J'}(\zeta)$임을 보이면 된다.

*다항식으로서 다르다.* $p > r$이므로 $0, 1, \dots, r - 2$는 법 $p$에서 서로 합동이 아니다. 유한집합 위의 곱의 (10)에 의해 $f_J$는 차수가 $|J|$인 모닉 다항식이고 $\mathbb{Z}_p$ 안의 근 전체는 $\{[-j] : j \in J\}$이다. $J \ne J'$이면 두 근의 집합이 다르므로 $f_J \ne f_{J'}$이다.

*$A$에서도 다르다.* $J \ne J'$이고 $f_J(\zeta) = f_{J'}(\zeta)$라 하자. $F = f_J - f_{J'} \ne 0$이고 앞 항목의 (1)에 의해 $P \mid F$이다. $P$는 $r - 1$차 모닉이므로 $\deg F \ge r - 1$이다([[degree-of-a-polynomial|다항식의 차수]]의 (5)). $f_J$와 $f_{J'}$의 차수가 모두 $r - 2$ 이하이면 그럴 수 없으므로 둘 가운데 하나는 차수가 $r - 1$이고, 그 집합은 $S$이다. 두 집합의 이름을 바꾸어도 되므로 $J = S$라 하자. 그러면 $J' \ne S$이고 $\deg f_{J'} \le r - 2$이다. 따라서 $F$는 $r - 1$차 모닉이다. $P$도 $r - 1$차 모닉이고 $P \mid F$이므로 몫은 $0$차이고 최고차계수가 $1$이다. 곧
$$
f_S - f_{J'} = P
$$
이다. 두 경우로 나눈다.

- $J' \ne \emptyset$이면 $j \in J'$을 하나 잡는다. $X + [j]$는 $f_S$와 $f_{J'}$을 모두 나누므로 $P$를 나눈다. 이것은 앞 항목의 (7)에 어긋난다.
- $J' = \emptyset$이면 $f_S - 1 = P$이다. $0 \in S$이므로 $f_S$의 상수항은 $[0]$이고, 상수항을 견주면 $[-1] = [1]$이다. 그러면 $p \mid 2$, 곧 $p = 2$인데 $p > r \ge 2$에 어긋난다.

따라서 $f_J(\zeta) \ne f_{J'}(\zeta)$이고 $|G| \ge 2^{r-1}$이다.

**(6)** $d = [U(r) : \Gamma]$라 하면 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $r - 1 = |U(r)| = dt$이다. (4)와 (5)에 의해
$$
(2^t)^d = 2^{r-1} \le |G| \le s^d
$$
이고 $d \ge 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $2^t \le s$이다.

**(7)** $[n] \in \Gamma$이고 $\Gamma$는 유한군이므로 원소의 위수와 군의 위수의 (1)에 의해 $\operatorname{ord}_r(n) \mid t$이고, 따라서 $t \ge \operatorname{ord}_r(n) > L^2$이다. $n \ge p \ge 2$이므로 $L > 0$이다. $w \ge 0$이 정수이고 $w^2 \le t$이면
$$
(Lw)^2 = L^2 w^2 \le L^2 t < t \cdot t
$$
이고, $Lw \ge 0$, $t > 0$이므로 $Lw < t$이다. 양변에 $\ln 2$를 곱하면 $\ln(n^w) = w \ln n < t \ln 2 = \ln(2^t)$이고, [[natural-logarithm|자연로그]]의 (3)에 의해 $n^w < 2^t$이다. (6)에 의해 $n^w < s$이다.
:::

## 예시와 반례

:::example[$n = 35$, $p = 5$, $r = 3$]
$5 > 3$이고 $5 \equiv 2 \pmod 3$, $m = 7$입니다. $r - 2 = 1$이므로 (5)의 가정은 $j = 0$과 $j = 1$에서만 확인하면 됩니다. $j = 0$이면 두 쪽이 같습니다. $j = 1$이면 $1 + \zeta = -\zeta^2$이므로
$$
(1 + \zeta)^{35} = -\zeta^{70} = -\zeta
$$
이고 $\zeta^{35} + 1 = \zeta^2 + 1 = -\zeta$입니다. 두 식이 같으므로 가정이 성립합니다.

$\Gamma$는 $U(3)$ 전체이고 $t = 2$입니다. $A$는 원소가 $25$개인 체이므로 $K = A$, $\pi$는 항등함수로 둘 수 있습니다. $35 \equiv 5 \pmod 3$이므로 $\theta_{35}(a) = \theta_5(a) = a^5$이고, $a \in G$인 것은 $a^{30} = 1$인 것과 같습니다. $a^{24} = 1$이기도 하므로 이것은 $a^6 = 1$과 같고, $G = \{\pm 1, \pm \zeta, \pm \zeta^2\}$, $s = |G| = 6$입니다. (5)와 (6)이 말하는 $6 \ge 2^2$이 맞습니다. (3)도 확인됩니다. $5 \equiv 5 \cdot 7 \pmod 3$이고 $5 \equiv 35 \pmod 6$입니다.

$35$는 소수의 거듭제곱이 아닌데도 (5)의 가정을 만족합니다. $\operatorname{ord}_3(35) = 2$이고 $L^2$은 약 $26.3$이므로 (7)의 가정이 빠져 있기 때문입니다. $s = 6$은 $n = 35$보다 작습니다.
:::

:::counterexample[$p > r$이 깨진 $p = 2$, $r = 3$]
$n = 2$, $m = 1$이라 하면 $2 \equiv 2 \pmod 3$이고 $n$이 소수이므로 (5)의 등식은 모든 $j$에서 성립합니다. 그러나 $A_{2,3}$은 원소가 $4$개뿐이고 $|G| \le 3 < 2^2$입니다. $J = \{0, 1\}$과 $J' = \emptyset$에서 $\zeta(\zeta + 1) = \zeta^2 + \zeta = 1$이어서 두 곱이 같습니다. (5)의 증명의 마지막 경우가 실제로 일어나는 것입니다.
:::

:::counterexample[(5)의 가정이 깨진 $n = 10$, $p = 5$, $r = 3$]
$10 \equiv 1 \pmod 3$이므로 $\theta_{10}$은 항등함수이고, $G$는 $a^{10} = a$, 곧 $a^9 = 1$인 가역원 전체입니다. $a^{24} = 1$이므로 $a^3 = 1$이고 $G = \{1, \zeta, \zeta^2\}$입니다. $|G| = 3 < 2^2$입니다. 실제로 $(1 + \zeta)^{10} = (-\zeta^2)^{10} = \zeta^{20} = \zeta^2$은 $\zeta^{10} + 1 = \zeta + 1$과 다릅니다.
:::

## 확인 질문

:::check[$n = p$, 곧 $m = 1$이면 $G$와 $\Gamma$는 무엇인가?]
$\theta_p(a) = a^p$이므로 $G = A^{\times}$입니다. $\Gamma$는 $[p]$의 거듭제곱 전체이고 $t = \operatorname{ord}_r(p)$입니다.
:::

:::check[$r = 2$는 가정에서 왜 빠지는가?]
$p > 2$이면 $p$는 홀수이므로 $p \equiv 1 \pmod 2$입니다. 그러므로 $p > r$과 $p \not\equiv 1 \pmod r$이 함께 성립하면 $r \ge 3$입니다.
:::

:::check[(7)에서 $w = 0$이면 무엇을 말하는가?]
$n^0 = 1 < s$라는 것입니다. $t \ge 1$이므로 (6)에서 $s \ge 2$이고, 이와 맞습니다.
:::
