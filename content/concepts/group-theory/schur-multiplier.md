---
title: 슈어 곱셈자
title_en: "The Schur Multiplier of a Finite Group"
aliases: [Schur multiplier, "H²(G, ℂ^×)", 복소수 계수의 2차 코호몰로지]
kind: theorem
field: group-theory
msc: ["20J06", "20C25"]
level: undergrad
summary: 유한군이 0 이 아닌 복소수의 곱셈군에 자명하게 작용할 때의 2차 코호몰로지를 슈어 곱셈자라 한다. 류마다 1 의 거듭제곱근만을 값으로 갖는 코사이클이 있고, 그래서 슈어 곱셈자는 유한군이다. 순환군에서는 원소가 하나뿐이다.
requires: [group, complex-field, g-module, cohomology-groups-of-a-group, low-degree-cocycles, roots-of-unity, order-of-an-element, cyclic-subgroup, group-isomorphism, group-order-annihilates-cohomology, nth-roots-of-complex-numbers, choice-function, number-of-functions, image-of-finite-set, extensions-of-a-finite-cyclic-group, induced-maps-in-group-cohomology, second-cohomology-of-a-product-of-two-cyclic-groups, prime-number, sylow-subgroup, restriction-and-inflation, restriction-to-sylow-subgroups]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1절, Definition 1.0.7 과 그 앞뒤 p.4, Remark 1.0.10 pp.4–5; 3.1절, Theorem 3.1.2 와 그 증명 pp.13–14; 3.2절, Example 3.2.4 p.16"
    checked: original
    note: "출처는 H²(G, ℂ^×) 를 G 의 Schur multiplier 라 부른다. (1), (2), (3)은 Theorem 3.1.2 의 (1), (3), (4)에 해당한다. (4)를 출처는 순환군의 사영 표현의 스칼라를 고쳐 표현으로 만드는 방법으로 보이고, 이 항목은 순환군의 2차 코호몰로지의 계산으로 보인다. 예시 '슈어 곱셈자가 자명하지 않은 가장 작은 군'의 슈어 곱셈자는 Example 3.2.4 의 ℤ/pℤ × ℤ/pℤ 에서 p = 2 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 실로우 부분군으로의 제한 (6)을 더하고 다시 확인했다. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. 곱셈군 $\mathbb{C}^{\times}$는 [[complex-field|복소수체]]의 (1)의 것이고, 자명한 작용으로 [[g-module|G-가군]]으로 본다. $Z^2$, $B^2$, $H^2$와 코호몰로지류 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]], 정규화된 2-코사이클은 [[low-degree-cocycles|낮은 차수의 코사이클]], $\mu_n = \{z \in \mathbb{C} : z^n = 1\}$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다.

**곱 표기.** $\mathbb{C}^{\times}$를 곱 표기로 쓰므로, 이것을 계수로 하는 코사슬과 코호몰로지류도 곱 표기로 쓴다. $f, f' \in Z^2(G, \mathbb{C}^{\times})$의 곱 $ff'$은 값마다의 곱이고
$$
[f][f'] = [ff']
$$
이며, 값이 모두 $1$인 코사이클의 류가 항등원 $1$이다. 따라서 $f \in C^2(G, \mathbb{C}^{\times})$가 2-코사이클인 것은 정확히 모든 $x, y, z \in G$에서
$$
\begin{aligned}
&f(y, z)f(x, yz) \\
&\quad = f(xy, z)f(x, y)
\end{aligned}
$$
일 때이고, 함수 $h : G \to \mathbb{C}^{\times}$의 코경계는
$$
(d^1h)(x, y) = h(x)h(y)h(xy)^{-1}
$$
이다. 덧셈 표기로 적은 항목을 인용할 때는 그 $0$, $a + b$, $-a$, $q \cdot a$를 $1$, $ab$, $a^{-1}$, $a^q$으로 읽는다.

**슈어 곱셈자.** 아벨군 $H^2(G, \mathbb{C}^{\times})$를 $G$의 **슈어 곱셈자**(Schur multiplier)라 한다. 줄인 기호를 두지 않고 늘 $H^2(G, \mathbb{C}^{\times})$로 쓴다. 다음이 성립한다.

1. (위수) 모든 $\xi \in H^2(G, \mathbb{C}^{\times})$에서 $\xi^{|G|} = 1$이다. 따라서 $\xi$의 [[order-of-an-element|위수]]는 $|G|$를 나눈다.
2. ($1$ 의 거듭제곱근을 값으로 갖는 코사이클) $n$이 자연수이고 $\xi \in H^2(G, \mathbb{C}^{\times})$라 하자. $\xi^n = 1$인 것은 정확히 $\xi = [f]$이고 모든 값이 $\mu_n$에 속하는 $f \in Z^2(G, \mathbb{C}^{\times})$가 있을 때이다. 이때 $f$를 정규화된 것으로 잡을 수 있다. 특히 모든 $\xi$는 값이 $\mu_{|G|}$에 속하는 정규화된 2-코사이클의 류이다.
3. (유한군) $H^2(G, \mathbb{C}^{\times})$는 유한 아벨군이다.
4. (순환군) $G$가 [[cyclic-subgroup|순환군]]이면 $H^2(G, \mathbb{C}^{\times}) = \{1\}$이다.
5. (동형인 군) $\varphi : G' \to G$가 유한군 사이의 [[group-isomorphism|동형사상]]이면, $[f]$를 $(x, y)$에서의 값이 $f(\varphi(x), \varphi(y))$인 코사이클의 류로 보내는 함수는 $H^2(G, \mathbb{C}^{\times})$에서 $H^2(G', \mathbb{C}^{\times})$로의 동형사상이다.
6. (실로우 부분군) $p$가 [[prime-number|소수]]이고 $P$가 $G$의 [[sylow-subgroup|실로우 p-부분군]]이라 하자. [[restriction-and-inflation|제한 사상]] $\operatorname{res}_P^G : H^2(G, \mathbb{C}^{\times}) \to H^2(P, \mathbb{C}^{\times})$는 $H^2(G, \mathbb{C}^{\times})$의 부분군
   $$
   \begin{aligned}
   \{&\xi \in H^2(G, \mathbb{C}^{\times}) : \\
   &\ \xi^{p^k} = 1 \text{인 } k \ge 0 \text{이 있다}\}
   \end{aligned}
   $$
   위에서 단사이다. 여기서 $k$는 정수이다.
:::

:::english
Let $G$ be a finite group with identity $e$. The multiplicative group $\mathbb{C}^{\times}$ is regarded as a $G$-module with trivial action. The groups $Z^2$, $B^2$, $H^2$, cohomology classes $[f]$ and normalized 2-cocycles are those of the entries on cohomology groups and on low-degree cocycles, and $\mu_n = \{z \in \mathbb{C} : z^n = 1\}$.

**Multiplicative notation.** Since $\mathbb{C}^{\times}$ is written multiplicatively, cochains and cohomology classes with these coefficients are also written multiplicatively. The product $ff'$ of $f, f' \in Z^2(G, \mathbb{C}^{\times})$ is the pointwise product,
$$
[f][f'] = [ff'],
$$
and the class of the cocycle with all values $1$ is the identity $1$. Thus $f \in C^2(G, \mathbb{C}^{\times})$ is a 2-cocycle exactly when
$$
\begin{aligned}
&f(y, z)f(x, yz) \\
&\quad = f(xy, z)f(x, y)
\end{aligned}
$$
for all $x, y, z \in G$, and the coboundary of a function $h : G \to \mathbb{C}^{\times}$ is
$$
(d^1h)(x, y) = h(x)h(y)h(xy)^{-1}.
$$
When an entry in additive notation is cited, its $0$, $a + b$, $-a$, $q \cdot a$ are read as $1$, $ab$, $a^{-1}$, $a^q$.

**Schur multiplier.** The abelian group $H^2(G, \mathbb{C}^{\times})$ is called the **Schur multiplier** of $G$. We introduce no abbreviation and always write $H^2(G, \mathbb{C}^{\times})$. The following hold.

1. (Orders) $\xi^{|G|} = 1$ for every $\xi \in H^2(G, \mathbb{C}^{\times})$. Hence the order of $\xi$ divides $|G|$.
2. (Cocycles with roots of unity as values) Let $n$ be a natural number and $\xi \in H^2(G, \mathbb{C}^{\times})$. Then $\xi^n = 1$ exactly when $\xi = [f]$ for some $f \in Z^2(G, \mathbb{C}^{\times})$ all of whose values lie in $\mu_n$. In that case $f$ can be taken normalized. In particular, every $\xi$ is the class of a normalized 2-cocycle with values in $\mu_{|G|}$.
3. (Finiteness) $H^2(G, \mathbb{C}^{\times})$ is a finite abelian group.
4. (Cyclic groups) If $G$ is cyclic, then $H^2(G, \mathbb{C}^{\times}) = \{1\}$.
5. (Isomorphic groups) If $\varphi : G' \to G$ is an isomorphism of finite groups, then sending $[f]$ to the class of the cocycle whose value at $(x, y)$ is $f(\varphi(x), \varphi(y))$ is an isomorphism from $H^2(G, \mathbb{C}^{\times})$ to $H^2(G', \mathbb{C}^{\times})$.
6. (Sylow subgroups) Let $p$ be a prime number and $P$ a Sylow $p$-subgroup of $G$. The restriction map $\operatorname{res}_P^G : H^2(G, \mathbb{C}^{\times}) \to H^2(P, \mathbb{C}^{\times})$ is injective on the subgroup
   $$
   \begin{aligned}
   \{&\xi \in H^2(G, \mathbb{C}^{\times}) : \\
   &\ \xi^{p^k} = 1 \text{ for some } k \ge 0\}
   \end{aligned}
   $$
   of $H^2(G, \mathbb{C}^{\times})$. Here $k$ is an integer.
:::

## 직관

계수가 $\mathbb{C}^{\times}$이면 코사이클의 값은 아무 복소수나 될 수 있어서 코사이클은 무한히 많습니다. 그런데도 류는 유한 개입니다. $\mathbb{C}^{\times}$에서는 $n$제곱근을 언제나 찾을 수 있으므로, 코사이클을 코경계로 고쳐 값을 $1$의 거듭제곱근으로 바꿀 수 있기 때문입니다. 값이 될 수 있는 수가 유한 개로 줄면 코사이클도 유한 개입니다.

$n$제곱근이 있다는 것은 순환군에서 류가 하나뿐인 까닭이기도 합니다. 유한 순환군의 중심 확대가 갈라지려면 생성원의 원상을 고쳐 $n$제곱이 항등원이 되게 해야 하는데, 핵이 $\mathbb{C}^{\times}$이면 $n$제곱근으로 나누기만 하면 됩니다. 그러므로 슈어 곱셈자가 자명하지 않으려면 $G$가 순환군이 아니어야 합니다.

"곱셈자"라는 이름은 곱에 끼어드는 수라는 데서 왔다고 읽으면 기억하기 쉽습니다. 행렬의 곱 $\rho(x)\rho(y)$가 $\rho(xy)$와 수 $f(x, y)$배만큼 다를 때 그 $f$가 바로 $\mathbb{C}^{\times}$ 값의 2-코사이클입니다.

## 증명

:::idea
$\xi^n = 1$이면 $f^n$이 코경계 $d^1h$이다. $h$의 값마다 $n$제곱근을 하나씩 잡아 $k$를 만들고 $f$를 $d^1k$로 나누면 $n$제곱이 $1$인 코사이클이 된다.
:::

:::hint
정규화할 때 나누는 수는 코사이클의 값 $f(e, e)$이다. 그것이 $\mu_n$에 속하는지 본다.
:::

:::proof
**(1)** [[group-order-annihilates-cohomology|군의 위수와 코호몰로지]]의 (2)를 $n = 2$, $A = \mathbb{C}^{\times}$에 쓰고 곱 표기로 읽은 것이다. 위수에 관한 문장은 원소의 위수의 (2)이다.

**(2)** 모든 값이 $\mu_n$에 속하는 $f$가 있어 $\xi = [f]$이면 $f^n$의 값은 모두 $1$이므로 $\xi^n = [f^n] = 1$이다.

거꾸로 $\xi^n = 1$이고 $\xi = [f_0]$이라 하자. $[f_0^n] = 1$이므로 $f_0^n = d^1h$인 함수 $h : G \to \mathbb{C}^{\times}$가 있다. $x \in G$마다 $R_x = \{z \in \mathbb{C} : z^n = h(x)\}$는 공집합이 아니고([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)), $h(x) \ne 0$이므로 $R_x \subseteq \mathbb{C}^{\times}$이다. $G$가 유한집합이므로 집합족 $\{R_x : x \in G\}$도 유한집합이고, [[choice-function|선택함수]]의 (5)에 의해 모든 $x$에서 $k(x) \in R_x$인 함수 $k : G \to \mathbb{C}^{\times}$가 있다. $k^n = h$이므로 $(d^1k)^n = d^1(k^n) = d^1h$이다. $f_1 = f_0 \cdot (d^1k)^{-1}$로 두면 $[f_1] = \xi$이고 $f_1^n = d^1h \cdot (d^1h)^{-1}$의 값은 모두 $1$이다. 곧 $f_1$의 값은 모두 $\mu_n$에 속한다.

$t = f_1(e, e) \in \mu_n$이라 하고 $f(x, y) = f_1(x, y)\,t^{-1}$로 두자. 낮은 차수의 코사이클의 (3)의 (ii)에 의해 $f$는 정규화된 2-코사이클이고 $[f] = [f_1] = \xi$이다. $\mu_n$이 군이므로 $f$의 값도 $\mu_n$에 속한다. 마지막 문장은 (1)에 의해 $n = |G|$로 둔 것이다.

**(3)** $\mu_{|G|}$는 유한집합이므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 $G \times G$에서 $\mu_{|G|}$로의 함수는 유한 개이다. 그 가운데 2-코사이클인 것 전체의 집합도 유한집합이고, (2)에 의해 $f$를 $[f]$로 보내는 함수는 이 집합에서 $H^2(G, \mathbb{C}^{\times})$로의 전사이다. 따라서 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $H^2(G, \mathbb{C}^{\times})$는 유한집합이다.

**(4)** $n = |G|$라 하자. [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (6)을 곱 표기로 읽으면 $H^2(G, \mathbb{C}^{\times})$는 $\mathbb{C}^{\times}$를 $\{z^n : z \in \mathbb{C}^{\times}\}$로 나눈 몫군과 동형이다. 복소수의 n제곱근의 (3)에 의해 이 부분군은 $\mathbb{C}^{\times}$ 전체이다.

**(5)** 작용이 자명하므로 $(\varphi, i_{\mathbb{C}^{\times}})$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 맞는 쌍이고, 두 함수가 모두 전단사이므로 그 항목의 (4)이다.

**(6)** [[restriction-to-sylow-subgroups|실로우 부분군으로의 제한]]의 (1)을 $n = 2$, $A = \mathbb{C}^{\times}$에 쓰고 곱 표기로 읽은 것이다. $\mathbb{C}^{\times}$는 유한집합이 아니지만 그 항목은 계수가 유한집합일 것을 요구하지 않는다.
:::

## 예시와 반례

:::example[원소가 둘인 군의 코사이클 고치기]
$G = \{e, \sigma\}$이고 $f(\sigma, \sigma) = 4$, 나머지 값은 $1$이라 합시다. $f$는 정규화된 2-코사이클입니다. $h(e) = 1$, $h(\sigma) = 2$로 두면 $(d^1h)(\sigma, \sigma) = 2 \cdot 2 \cdot 1^{-1} = 4$이고 나머지 값은 $1$이므로 $f = d^1h$이고 $[f] = 1$입니다. $4$ 대신 $0$이 아닌 어떤 복소수 $w$를 두어도 $w$의 제곱근 하나를 $h(\sigma)$로 잡으면 됩니다.
:::

:::example[슈어 곱셈자가 자명하지 않은 가장 작은 군]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$라 합시다. [[second-cohomology-of-a-product-of-two-cyclic-groups|두 순환군의 직곱의 2차 코호몰로지]]의 (4)를 $A = \mathbb{C}^{\times}$에 쓰면, $\mathbb{C}^{\times}$의 모든 원소가 제곱이므로 처음 두 성분은 원소가 하나이고 $H^2(G, \mathbb{C}^{\times}) \cong \{1, -1\}$입니다. $1$이 아닌 류는 $f(iu + kv, i'u + k'v) = (-1)^{ki'}$의 류입니다. 원소가 셋 이하인 군은 순환군이고 원소가 넷인 군은 순환군이거나 이 군과 동형이므로, 이것이 슈어 곱셈자가 자명하지 않은 군 가운데 원소가 가장 적은 것입니다.
:::

:::counterexample[계수를 1 의 거듭제곱근으로 줄였을 때]
(2)에서 값이 $\mu_n$에 속하는 코사이클의 류가 $1$이라고 해서 그것이 $\mu_n$ 값의 함수의 코경계인 것은 아닙니다. $G = \{e, \sigma\}$이고 $f(\sigma, \sigma) = -1$, 나머지 값이 $1$이면 $h(\sigma) = i$로 $f = d^1h$이므로 $H^2(G, \mathbb{C}^{\times})$에서 $[f] = 1$입니다. 그러나 $h$의 값이 $\mu_2 = \{1, -1\}$에 있으면 $h(\sigma)^2 = 1$이므로 $f = d^1h$일 수 없습니다. $H^2(G, \mu_2)$에서는 $[f] \ne 1$이고, 그 류의 확대의 가운데 군은 $\mathbb{Z}_4$와 동형입니다.
:::

:::counterexample[계수를 실수로 바꾸었을 때]
(4)에서 $\mathbb{C}^{\times}$를 $0$이 아닌 실수의 곱셈군 $\mathbb{R} - \{0\}$으로 바꾸면 결론이 틀립니다. $G$가 원소가 둘인 군이면 2차 코호몰로지는 이 군을 제곱 전체, 곧 양수 전체로 나눈 몫군과 동형이고 원소가 $2$개입니다. $-1$에는 실수인 제곱근이 없기 때문입니다.
:::

## 확인 질문

:::check[$|G| = 15$이고 $\xi \in H^2(G, \mathbb{C}^{\times})$가 $\xi^4 = 1$을 만족하면?]
$\xi = 1$입니다. (1)에 의해 $\xi$의 위수는 $15$를 나누고 $\xi^4 = 1$이므로 $4$도 나눕니다. $\gcd(15, 4) = 1$이므로 위수는 $1$입니다.
:::

:::check[$H^2(G, \mathbb{C}^{\times})$의 류마다 값이 $\mu_{|G|}$에 속하는 코사이클이 하나뿐인가?]
하나뿐이 아닐 수 있습니다. $h : G \to \mu_{|G|}$가 함수이면 $f \cdot d^1h$도 값이 $\mu_{|G|}$에 속하고 류가 같습니다. 예를 들어 원소가 $4$개인 순환군의 생성원 $\sigma$에서 $h(\sigma) = -1$이고 나머지 값이 $1$이면 $(d^1h)(\sigma, \sigma^2) = -1$이므로 $d^1h$는 값이 $1$뿐인 코사이클과 다르지만 류는 같습니다.
:::
