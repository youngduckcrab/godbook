---
title: 바이어슈트라스 인수분해 정리
title_en: Weierstrass Factorization Theorem
aliases: [정함수의 인수분해, 영점이 없는 정함수, 정함수의 k제곱근, Weierstrass factorization theorem]
kind: theorem
field: complex-analysis
msc: ["30D20", "30D30"]
level: undergrad
summary: "영함수가 아닌 정함수는 영점으로 만든 기본 인수의 곱에 어떤 정함수의 지수함수를 곱한 것이다. 영점과 중복도가 같은 두 정함수는 영점이 없는 인수만큼만 다르고, 모든 영점의 중복도가 k 의 배수인 정함수는 정함수의 k제곱이다."
requires: [weierstrass-product-theorem, weierstrass-elementary-factor, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, cauchy-theorem-for-star-shaped-sets, primitive-and-path-integral, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, derivative-of-complex-exponential, complex-exponential-function, complex-exponential-is-onto, addition-law-of-complex-exponential, roots-of-unity, limit-of-complex-function, integrals-over-circles, complex-number, complex-field, complex-plane-as-metric-space, power-of-a-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.2.1 소절, Corollary 8.2.5 와 그 증명, p.202"
    checked: original
    note: "(3)과 (4)의 근거이다. 출처의 진술은 어떤 지수의 열 {ℓ_n} 이 있다는 꼴이고, 이 항목의 (4)는 곱 정리의 급수의 조건을 만족하는 지수의 열이면 된다고 적는다. 출처의 증명은 f(z)/(h(z)z^m) 의 특이점이 모두 제거가능하여 정함수 φ 가 되고 φ 에 영점이 없으므로 φ = e^g 라는 것이며, g 가 있는 까닭으로 'because ℂ is simply connected' 라고 적는다. 이 항목은 앞의 것을 (2)로, 뒤의 것을 (1)로 나누고, (1)은 정함수에 원시함수가 있다는 것으로 보인다."
  - ref: lebl-guide-complex-analysis
    loc: "8.2.3 소절, Exercise 8.2.14, p.207"
    checked: original
    note: "(5)의 (i)의 근거이다. 출처의 연습문제는 단일연결 영역 위의 상수가 아닌 정칙함수 f 에 대해, g² = f 인 정칙함수 g 가 있는 것과 f 의 모든 영점의 위수가 짝수인 것이 같음을 보이라고 한다. 이 항목은 정의역을 ℂ 로 두고 제곱 대신 k제곱을 다룬다."
  - ref: lebl-guide-complex-analysis
    loc: "4.3절, Corollary 4.3.4 와 그 증명, pp.100–101; Corollary 4.3.5, Proposition 4.3.6, p.101; 2.2.3 소절, Exercise 2.2.20, p.37"
    checked: original
    note: "Corollary 4.3.4 가 (1)의 (i)을 단일연결 영역에서 진술한 것이고, f'/f 의 원시함수 g 를 잡아 e^g/f 의 도함수가 0 임을 보이는 증명이 이 항목의 증명과 같은 길이다. Corollary 4.3.5 는 영점이 없는 함수의 k제곱근을 같은 지수함수로 만든다. Proposition 4.3.6 은 영점이 없는 정칙함수가 모두 e^g 꼴인 것과 영역이 단일연결인 것이 같다고 하며, 반례 '0을 뺀 평면 위의 함수 z'가 그것이 깨지는 경우이다. Exercise 2.2.20 의 b)는 ℂ∖{0} 에서 제곱하면 z 가 되는 연속함수가 없음을 보이라고 하고, 반례 '중복도가 1인 영점과 제곱근'과 견줄 수 있다."
  - ref: isabelle-hol-complex-analysis
    loc: "Weierstrass_Factorization.thy: theorem weierstrass_factorization, 1023–1296행; theorem weierstrass_factorization_UNIV, 1301–1309행"
    checked: original
    note: "정함수 g 를 영점이 없는 정함수 h 와, 영점과 그 위수가 g 와 같은 정함수 f 의 곱으로 쓴다. h 를 지수함수로 쓰지는 않는다. 1023행의 정리는 연결인 열린집합 A 위의 정칙함수 g 로 진술하고, g 의 영점이 A 의 경계에 집적점을 갖지 않는다고 가정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 정함수는 [[complex-derivative|복소 미분]], 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다. $\mathsf{E}_m$은 [[weierstrass-elementary-factor|바이어슈트라스 기본 인수]]이고, 크기순 열거와 지수 $m_n$에 관한 급수의 조건은 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 (2)와 (3)의 것이다. $1$의 $k$제곱근은 [[roots-of-unity|1 의 n제곱근]]의 것이다.

정함수 $f$가 **영함수가 아니다**는 것은 $f(w) \ne 0$인 복소수 $w$가 있다는 뜻이다. 이때 [[identity-theorem|일치 정리]]의 (4)에 의해 $f$의 모든 영점에 중복도가 정해지고, 곱 정리의 (5)의 마지막 문장에 의해 영점의 집합은 집적점을 갖지 않는다. 두 정함수의 **영점과 중복도가 같다**는 것은, 영점의 집합이 같고 영점마다 두 함수에서의 중복도가 같다는 뜻이다.

다음이 성립한다.

1. (**영점이 없는 정함수**)
   - (i) 정함수 $f$에 대하여, 모든 복소수 $z$에서 $f(z) \ne 0$인 것은 정확히 모든 $z$에서 $f(z) = \exp(g(z))$인 정함수 $g$가 있을 때이다.
   - (ii) $g_1$, $g_2$가 정함수일 때, 모든 $z$에서 $\exp(g_1(z)) = \exp(g_2(z))$인 것은 정확히 어떤 정수 $n$이 있어 모든 $z$에서 $g_1(z) = g_2(z) + 2\pi i n$일 때이다.
2. (영점과 중복도가 같은 두 정함수) $f$, $h$를 영함수가 아닌 정함수라 하자. $f$와 $h$의 영점과 중복도가 같은 것은 정확히 모든 $z$에서 $f(z) = \exp(g(z))\,h(z)$인 정함수 $g$가 있을 때이다.
3. (**인수분해 정리**) $f$를 영함수가 아닌 정함수, $S$를 그 영점의 집합, $\mu(s)$를 영점 $s$의 중복도라 하자. $f(0) = 0$이면 $m = \mu(0)$, 아니면 $m = 0$으로 두고, $\mu$만큼 되풀이한 $S - \{0\}$의 크기순 열거를 잡는다. 그러면 모든 $z$에서 다음 등식이 성립하는 정함수 $g$가 있다.
   - (i) $S$가 무한집합이고 열거가 $(a_n)$이면
     $$
     \begin{aligned}
     &f(z) = z^m \exp(g(z)) \\
     &\quad \cdot \prod_{n=1}^{\infty} \mathsf{E}_{n-1}\Bigl( \frac{z}{a_n} \Bigr).
     \end{aligned}
     $$
   - (ii) $S$가 유한집합이고 열거가 $a_1, \dots, a_k$이면
     $$
     \begin{aligned}
     &f(z) = z^m \exp(g(z)) \\
     &\quad \cdot \mathsf{E}_0\Bigl( \frac{z}{a_1} \Bigr) \cdots \mathsf{E}_{k-1}\Bigl( \frac{z}{a_k} \Bigr).
     \end{aligned}
     $$
     $k = 0$이면 곱은 빈 곱 $1$이다.

   이런 $g$는 $2\pi i$의 정수배를 더하는 것을 빼면 하나뿐이다.
4. (다른 지수) (3)의 (i)에서 $(m_n)$이 $0$ 이상인 정수의 수열이고 $(a_n)$과 함께 곱 정리의 (3)의 급수의 조건을 만족하면, 모든 $z$에서
   $$
   \begin{aligned}
   &f(z) = z^m \exp(g(z)) \\
   &\quad \cdot \prod_{n=1}^{\infty} \mathsf{E}_{m_n}\Bigl( \frac{z}{a_n} \Bigr)
   \end{aligned}
   $$
   인 정함수 $g$가 있고, $2\pi i$의 정수배를 더하는 것을 빼면 하나뿐이다. $g$는 $(m_n)$에 따라 달라진다.
5. (**$k$제곱인 정함수**) $f$를 영함수가 아닌 정함수, $k$를 자연수라 하자.
   - (i) 모든 $z$에서 $h(z)^k = f(z)$인 정함수 $h$가 있는 것은 정확히 $f$의 모든 영점의 중복도가 $k$의 배수일 때이다.
   - (ii) $h$가 그런 정함수이면, 그런 정함수는 정확히 $1$의 $k$제곱근 $\omega$마다 하나씩 있는 $\omega h$이고 모두 $k$개이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, and powers those of the entry on powers of a complex number. Entire functions are those of the entry on the complex derivative, zeros and their multiplicities those of the entry on zeros of holomorphic functions, and $\exp$ that of the entry on the complex exponential function. $\mathsf{E}_m$ is the Weierstrass elementary factor, and enumerations by size and the series condition on the exponents $m_n$ are those of (2) and (3) of the entry on the Weierstrass product theorem. The $k$th roots of $1$ are those of the entry on roots of unity.

We say that an entire function $f$ is **not the zero function** when there is a complex number $w$ with $f(w) \ne 0$. In that case, by (4) of the identity theorem, every zero of $f$ has a multiplicity, and by the last sentence of (5) of the product theorem the set of zeros has no accumulation point. We say that two entire functions **have the same zeros and multiplicities** when their sets of zeros are equal and each zero has the same multiplicity for both functions.

The following hold.

1. (**Entire functions without zeros**)
   - (i) For an entire function $f$, we have $f(z) \ne 0$ for all complex numbers $z$ if and only if there is an entire function $g$ with $f(z) = \exp(g(z))$ for all $z$.
   - (ii) For entire functions $g_1$, $g_2$, we have $\exp(g_1(z)) = \exp(g_2(z))$ for all $z$ if and only if there is an integer $n$ with $g_1(z) = g_2(z) + 2\pi i n$ for all $z$.
2. (Two entire functions with the same zeros and multiplicities) Let $f$, $h$ be entire functions that are not the zero function. Then $f$ and $h$ have the same zeros and multiplicities if and only if there is an entire function $g$ with $f(z) = \exp(g(z))\,h(z)$ for all $z$.
3. (**Factorization theorem**) Let $f$ be an entire function that is not the zero function, $S$ the set of its zeros, and $\mu(s)$ the multiplicity of the zero $s$. Put $m = \mu(0)$ if $f(0) = 0$ and $m = 0$ otherwise, and take the enumeration of $S - \{0\}$ by size, repeated according to $\mu$. Then there is an entire function $g$ such that the following equality holds for all $z$.
   - (i) If $S$ is infinite and the enumeration is $(a_n)$, then
     $$
     \begin{aligned}
     &f(z) = z^m \exp(g(z)) \\
     &\quad \cdot \prod_{n=1}^{\infty} \mathsf{E}_{n-1}\Bigl( \frac{z}{a_n} \Bigr).
     \end{aligned}
     $$
   - (ii) If $S$ is finite and the enumeration is $a_1, \dots, a_k$, then
     $$
     \begin{aligned}
     &f(z) = z^m \exp(g(z)) \\
     &\quad \cdot \mathsf{E}_0\Bigl( \frac{z}{a_1} \Bigr) \cdots \mathsf{E}_{k-1}\Bigl( \frac{z}{a_k} \Bigr).
     \end{aligned}
     $$
     If $k = 0$, the product is the empty product $1$.

   Such a $g$ is unique up to adding an integer multiple of $2\pi i$.
4. (Other exponents) In (i) of (3), if $(m_n)$ is a sequence of integers at least $0$ which together with $(a_n)$ satisfies the series condition of (3) of the product theorem, then there is an entire function $g$ with
   $$
   \begin{aligned}
   &f(z) = z^m \exp(g(z)) \\
   &\quad \cdot \prod_{n=1}^{\infty} \mathsf{E}_{m_n}\Bigl( \frac{z}{a_n} \Bigr)
   \end{aligned}
   $$
   for all $z$, unique up to adding an integer multiple of $2\pi i$. The function $g$ depends on $(m_n)$.
5. (**Entire functions that are $k$th powers**) Let $f$ be an entire function that is not the zero function and $k$ a natural number.
   - (i) There is an entire function $h$ with $h(z)^k = f(z)$ for all $z$ if and only if the multiplicity of every zero of $f$ is a multiple of $k$.
   - (ii) If $h$ is such an entire function, then the entire functions with this property are exactly the functions $\omega h$, one for each $k$th root $\omega$ of $1$, and there are $k$ of them.
:::

## 직관

다항함수는 영점으로 거의 정해집니다. 영점과 중복도가 같은 두 다항함수는 $0$이 아닌 상수를 곱한 만큼만 다릅니다. 정함수에서는 그 상수의 자리에 영점이 없는 정함수가 옵니다. 영점이 없는 정함수는 상수 말고도 많지만 모양은 하나입니다. 모두 $\exp(g(z))$ 꼴입니다.

왜 그럴까요? $f$에 영점이 없으면 $f'/f$는 평면 전체에서 정칙입니다. 정함수에는 원시함수가 있으므로 $f'/f$의 원시함수 $g$를 잡을 수 있고, 이 $g$가 상수 하나를 맞추면 $f$의 로그가 됩니다. 정의역이 평면 전체라는 것은 원시함수를 얻는 이 자리에서 쓰입니다.

인수분해 정리는 두 일을 이어 붙인 것입니다. 곱 정리로 $f$와 영점과 중복도가 같은 정함수를 만들고, $f$를 그것으로 나눕니다. 나눈 몫은 영점이 있던 자리에서도 메워지고 영점이 없으므로 $\exp(g(z))$입니다.

## 증명

"곱 (n)"은 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]], "영점 (n)"은 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 번호입니다.

:::idea
영점이 없는 $f$는 $f'/f$의 원시함수로 지수함수 꼴로 쓴다. 영점과 중복도가 같은 두 정함수의 몫은 영점마다 $(z - s)$의 거듭제곱이 약분되어 영점이 없는 정함수가 된다.
:::

:::hint
(1)에서 $\varphi(z) = f(z)\exp(-G(z))$의 도함수를 계산하세요. $G$는 $f'/f$의 원시함수입니다.
:::

:::hint
(5)에서는 영점의 집합이 $f$와 같고 중복도가 $\mu(s)/k$인 정함수를 먼저 만드세요.
:::

:::proof
**1의 증명.** (i) $\exp$의 값은 $0$이 아니므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)) $f(z) = \exp(g(z))$이면 $f$에 영점이 없다. 거꾸로 $f$에 영점이 없다고 하자. $f'$은 정함수이고([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) $f$의 값은 모두 $0$이 아니므로 $f'/f$는 정함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $G' = f'/f$인 정함수 $G$가 있다. $\varphi(z) = f(z)\exp(-G(z))$로 두면 $\exp' = \exp$이고 $f(z)G'(z) = f'(z)$이므로
$$
\begin{aligned}
\varphi'(z) &= f'(z)\exp(-G(z)) \\
&\quad - f(z)G'(z)\exp(-G(z)) \\
&= 0
\end{aligned}
$$
이다. $\mathbb{C}$는 영역이므로 $\varphi$는 상수이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)와 (3)). 그 값 $c$는 $0$이 아니므로 $\exp(b) = c$인 복소수 $b$가 있다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)). $g(z) = G(z) + b$로 두면 $f(z) = c\exp(G(z)) = \exp(g(z))$이다.

(ii) $g_1(z) = g_2(z) + 2\pi i n$이면 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 두 값이 같다. 거꾸로 모든 $z$에서 $\exp(g_1(z)) = \exp(g_2(z))$라 하고 $q = g_1 - g_2$로 두자. 모든 $z$에서 $\exp(q(z)) = 1$이므로 양변을 미분하면 $q'(z)\exp(q(z)) = 0$, 곧 $q'(z) = 0$이다. 따라서 $q$는 상수이고, $\exp(q(0)) = 1 = \exp(0)$이므로 같은 항목의 (3)에 의해 그 값은 어떤 정수 $n$에 대한 $2\pi i n$이다.

**2의 증명.** $f(z) = \exp(g(z))\,h(z)$라 하자. $\exp(g(z)) \ne 0$이므로 $f$와 $h$의 영점의 집합은 같다. $s$가 영점이고 $h$에서의 중복도가 $\nu$이면 $h(z) = (z - s)^{\nu} v(z)$이고 $v(s) \ne 0$인 정함수 $v$가 있다. $f(z) = (z - s)^{\nu} \exp(g(z)) v(z)$이고 $\exp(g(s))v(s) \ne 0$이므로 $f$에서의 중복도도 $\nu$이다.

거꾸로 두 함수의 영점과 중복도가 같다고 하고 영점의 집합을 $S$, 중복도를 $\mu(s)$라 하자. $s \in S$이면 영점 (1)에 의해 $f(z) = (z - s)^{\mu(s)} u_s(z)$, $h(z) = (z - s)^{\mu(s)} v_s(z)$이고 $u_s(s) \ne 0$, $v_s(s) \ne 0$인 정함수 $u_s$, $v_s$가 하나씩 있다. 함수 $Q : \mathbb{C} \to \mathbb{C}$를 $z \notin S$에서 $Q(z) = f(z)/h(z)$로, $s \in S$에서 $Q(s) = u_s(s)/v_s(s)$로 정한다. $Q$의 값은 모두 $0$이 아니고 모든 $z$에서 $f(z) = Q(z)h(z)$이다.

$Q$가 정함수임을 보인다. $\{z : h(z) \ne 0\}$은 열린집합이고 그 위에서 $f/h$는 정칙이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). 따라서 $Q$는 $S$에 속하지 않는 모든 점에서 미분가능하다([[complex-derivative|복소 미분]]의 (4)의 (i)). $s \in S$라 하자. $v_s(s) \ne 0$이므로 $B(s, r)$에서 $v_s$가 $0$이 아닌 실수 $r > 0$이 있다(같은 법칙의 (3)의 (i)). $B(s, r)$의 점 $z \ne s$에서 $h(z) = (z - s)^{\mu(s)}v_s(z) \ne 0$이므로 $z \notin S$이고 $Q(z) = u_s(z)/v_s(z)$이다. 이 등식은 $z = s$에서도 성립하므로 $B(s, r)$ 위에서 $Q = u_s/v_s$이고, $Q$는 $s$에서 미분가능하다.

$Q$는 영점이 없는 정함수이므로 (1)의 (i)에 의해 $Q(z) = \exp(g(z))$인 정함수 $g$가 있다.

**3의 증명.** 곱 (5)를 $S$와 $\mu$에 쓰면, (i)과 (ii)의 오른쪽에서 $\exp(g(z))$를 뺀 함수 $h$는 영점과 중복도가 $f$와 같은 정함수이다. $h$는 영점이 $S$뿐이고 $S$는 집적점을 갖지 않으므로 $h$는 영함수가 아니다. (2)에 의해 $f(z) = \exp(g(z))h(z)$인 정함수 $g$가 있다.

$g_1$도 그런 정함수라 하자. $z \notin S$이면 $h(z) \ne 0$이므로 $\exp(g_1(z)) = \exp(g(z))$이다. $\mathbb{C}$의 모든 점 $s$는 $\{z : z \notin S\}$의 집적점이다. $s$는 $S$의 집적점이 아니므로 $s$와 다른 $S$의 원소가 $B(s, r)$에 없는 $r > 0$이 있기 때문이다. $\exp \circ g_1$과 $\exp \circ g$는 정함수이므로 [[identity-theorem|일치 정리]]의 (2)에 의해 모든 $z$에서 $\exp(g_1(z)) = \exp(g(z))$이고, (1)의 (ii)에 의해 $g_1 - g$는 $2\pi i$의 정수배인 상수이다. 거꾸로 $g$에 그런 상수를 더해도 등식이 성립한다.

**4의 증명.** 곱 (3)의 정함수를 $W$라 하자. $W(0) = 1$이고, $W$의 영점은 정확히 $a_n$들, 곧 $S - \{0\}$의 원소이며, 영점 $s$의 중복도는 $a_n = s$인 $n$의 개수 $\mu(s)$이다. $h(z) = z^m W(z)$로 두자. $W(0) \ne 0$이므로 $h(0) = 0$인 것은 정확히 $m \ge 1$, 곧 $0 \in S$일 때이고 이때 영점 $0$의 중복도는 $m = \mu(0)$이다. $s \in S - \{0\}$이면 $W(z) = (z - s)^{\mu(s)}v(z)$, $v(s) \ne 0$인 정함수 $v$가 있고 $h(z) = (z - s)^{\mu(s)} z^m v(z)$, $s^m v(s) \ne 0$이므로 $h$의 영점 $s$의 중복도도 $\mu(s)$이다. 따라서 $f$와 $h$의 영점과 중복도가 같고, 나머지는 (3)의 증명과 같다. $g$가 $(m_n)$에 따라 달라지는 것은 아래 셋째 확인 질문에서 본다.

**5의 증명.** (i) $h^k = f$라 하자. $f$는 영함수가 아니므로 $h$도 영함수가 아니다. $f(s) = 0$이면 $h(s) = 0$이고, $h$에서의 중복도를 $\nu$라 하면 $h(z) = (z - s)^{\nu}v(z)$, $v(s) \ne 0$이므로 $f(z) = (z - s)^{k\nu}v(z)^k$이고 $v(s)^k \ne 0$이다. 곧 $f$에서의 중복도는 $k\nu$이다.

거꾸로 모든 중복도 $\mu(s)$가 $k$의 배수라 하자. $s$에서의 값이 $\mu(s)/k$인 함수 $S \to \mathbb{N}$에 곱 (5)를 쓰면, 영점의 집합이 $S$이고 영점 $s$의 중복도가 $\mu(s)/k$인 정함수 $p$가 있다. 앞 문단의 계산에 의해 $p^k$의 영점 $s$의 중복도는 $\mu(s)$이므로 $f$와 $p^k$의 영점과 중복도가 같다. (2)에 의해 $f(z) = \exp(g(z))\,p(z)^k$인 정함수 $g$가 있다. $h(z) = \exp(g(z)/k)\,p(z)$로 두면 $h(z)^k = \exp(g(z))\,p(z)^k = f(z)$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)).

(ii) $\omega^k = 1$이면 $(\omega h)^k = f$이다. 거꾸로 $h_1^k = f$인 정함수 $h_1$을 잡자. (i)의 계산에 의해 $h_1$과 $h$의 영점의 집합은 모두 $S$이고 영점 $s$의 중복도는 모두 $\mu(s)/k$이다. (2)에 의해 $h_1(z) = \exp(q(z))\,h(z)$인 정함수 $q$가 있다. $z \notin S$이면 $h(z)^k \ne 0$이므로 $h_1(z)^k = h(z)^k$에서 $\exp(kq(z)) = 1$이다. (3)의 증명의 둘째 문단과 같이 이것은 모든 $z$에서 성립하고, (1)의 (ii)에 의해 $kq$는 상수이다. 따라서 $\omega = \exp(q(0))$은 $1$의 $k$제곱근이고 $h_1 = \omega h$이다. $1$의 $k$제곱근은 $k$개이고([[roots-of-unity|1 의 n제곱근]]의 (1)), $h(w) \ne 0$인 $w$에서 $\omega h(w)$가 $\omega$마다 다르므로 이 함수들은 서로 다르다.
:::

## 예시와 반례

:::example[다항함수에 지수함수를 곱한 함수]
$f(z) = (z^3 - z^2)\exp(z^2)$이라 합시다. 영점은 $0$과 $1$이고 중복도는 $2$와 $1$이므로 $m = 2$이고 열거는 $a_1 = 1$ 하나입니다. $z^3 - z^2 = -z^2(1 - z)$이고 $-1 = \exp(\pi i)$이므로
$$
f(z) = z^2 \exp(z^2 + \pi i)\,\mathsf{E}_0(z)
$$
입니다. (3)의 $g$는 $z^2 + \pi i$이고, $z^2 - \pi i$나 $z^2 + 3\pi i$로 잡아도 됩니다.
:::

:::example[영점이 유한 개인 정함수의 꼴]
$f$가 영함수가 아닌 정함수이고 영점이 유한 개뿐이라 합시다. 영점을 중복도만큼 되풀이하여 $s_1, \dots, s_k$로 쓰고 $p(z) = (z - s_1) \cdots (z - s_k)$로 두면 $f$와 $p$의 영점과 중복도가 같습니다. (2)에 의해 $f(z) = p(z)\exp(g(z))$인 정함수 $g$가 있습니다. 영점이 유한 개인 정함수는 다항함수와 지수함수로 모두 쓸 수 있습니다.
:::

:::counterexample[0을 뺀 평면 위의 함수 z]
$z \in \mathbb{C} - \{0\}$에서의 값이 $z$인 함수는 정칙이고 영점이 없지만, $\mathbb{C} - \{0\}$ 위의 정칙함수 $g$로 $z = \exp(g(z))$라고 쓸 수 없습니다. 쓸 수 있다면 양변을 미분하여 $1 = g'(z)\exp(g(z)) = g'(z)\,z$이므로 $g$는 $1/z$의 원시함수입니다. 그런데 $1/z$은 $\mathbb{C} - \{0\}$ 위에서 원시함수를 갖지 않습니다([[integrals-over-circles|원 경로 위의 적분]]의 (6)). (1)의 증명에서 이 함수에 통하지 않는 단계는 $f'/f$의 원시함수를 잡는 단계입니다.
:::

:::counterexample[중복도가 1인 영점과 제곱근]
모든 $z$에서 $h(z)^2 = z$인 정함수 $h$는 없습니다. $z$의 영점 $0$의 중복도는 $1$이고 $2$의 배수가 아니기 때문입니다. 반면 $z^2(z - 1)^4\exp(z)$는 영점의 중복도가 $2$와 $4$이므로 정함수의 제곱이고, 그런 정함수는 $z(z - 1)^2\exp(z/2)$와 여기에 $-1$을 곱한 것 둘뿐입니다.
:::

## 확인 질문

:::check[영점이 $1$ 하나이고 그 중복도가 $3$인 정함수를 모두 쓰면?]
$(z - 1)^3$이 그런 정함수이므로 (2)에 의해 $(z - 1)^3\exp(g(z))$ 꼴의 함수 전부입니다. $g$는 아무 정함수나 됩니다. 예를 들어 $(z - 1)^3$, $5(z - 1)^3$, $(z - 1)^3\exp(z^2)$이 모두 들어 있습니다. $5 = \exp(\ln 5)$이므로 상수배도 이 꼴입니다.
:::

:::check[정함수 $f$가 어떤 정함수의 제곱이면서 어떤 정함수의 세제곱이면, 여섯제곱이기도 한가?]
그렇습니다. $f$가 영함수이면 $f = f^6$입니다. 아니면 (5)의 (i)에 의해 모든 영점의 중복도가 $2$의 배수이면서 $3$의 배수이고, 따라서 $6$의 배수입니다. 다시 (5)의 (i)에 의해 $f$는 어떤 정함수의 여섯제곱입니다.
:::

:::check[(4)에서 지수의 열을 바꾸면 $g$는 어떻게 달라지는가?]
$a_1$의 지수만 $0$에서 $1$로 바꾼다고 합시다. $\mathsf{E}_1(z/a_1) = \mathsf{E}_0(z/a_1)\exp(z/a_1)$이므로 무한곱은 $\exp(z/a_1)$배가 됩니다. $f$는 그대로이므로 $g(z)$는 $g(z) - z/a_1$로 바뀝니다. 급수의 조건은 유한 개의 항을 바꾸어도 그대로이므로 새 지수의 열도 쓸 수 있습니다. $g$는 $f$만으로 정해지는 함수가 아니라 $f$와 지수의 열로 정해지는 함수입니다.
:::
