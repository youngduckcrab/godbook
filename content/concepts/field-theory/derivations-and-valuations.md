---
title: 무한대의 값매김과 미분
title_en: The Valuation at Infinity and Derivations
aliases: [무한대에서의 값매김, 잉여체의 미분, valuation at infinity, derivation on the residue field]
kind: theorem
field: field-theory
msc: ["12H05", "12J20"]
level: undergrad
summary: 원시함수나 원시함수의 지수를 하나 붙인 유리함수체에서, 무한대의 값매김은 미분해도 작아지지 않는다. 이 성질은 유한 확대로 늘인 값매김에서도 유지되고, 그래서 잉여체에 미분이 생겨 바닥 미분체의 유한 확대가 된다.
requires: [extension-of-a-discrete-valuation-ring, discrete-valuation-ring, order-at-an-irreducible-polynomial, derivation-of-a-ring, derivations-on-a-rational-function-field, derivation-on-a-finite-extension, differential-homomorphism, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, local-ring, characteristic-of-a-ring]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.4.1절, p.15 (Theorem 2.13 뒤의 설명과 각주 2), p.15–16 (퓌죄 급수를 쓰는 논법의 소개)"
    checked: original
    note: "출처는 로젠리히트의 증명이 표수 0 의 추상적인 미분체에 통하고 값매김 이론을 쓴다고 소개하고, 자신은 값매김 대신 무한대에서의 퓌죄 급수 전개를 쓴다. 이 항목은 값매김 쪽의 길을 가며, 미분이 값매김을 낮추지 않는다는 것을 (2)로 적고 최솟값에 관한 논법으로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, $a'$, $f^{\delta}$는 [[derivation-of-a-ring|환의 미분]]의 것이고, 유리함수체와 $K(t)$, $K[t]$는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], $\operatorname{ord}_p$는 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]], 이산 값매김과 균등화원은 [[discrete-valuation-ring|이산 값매김환]], 잉여체는 [[local-ring|국소환]]의 것이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $M$이 $K$ 위의 $t$의 유리함수체이며, $M$은 $K$의 미분을 늘이는 미분을 갖고 어떤 $a \in K$에서
$$
t' = a \quad \text{이거나} \quad t' = at
$$
라 하자. $a = 0$이어도 되고, 상수에 관한 가정은 없다. $s = t^{-1}$로 두면 $M$은 $K$ 위의 $s$의 유리함수체이다. $M$의 이산 값매김 $v = \operatorname{ord}_s$를 **무한대의 값매김**(valuation at infinity)이라 하고, $O = \{0\} \cup \{f \in M^{\times} : v(f) \ge 0\}$으로 둔다. $sO$는 $O$의 극대 아이디얼이다.

$L$은 $M$의 유한 확대이고, $M$의 미분을 늘이는 하나뿐인 미분을 갖는다([[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (1)). $W$는 $M$, $v$, $L$에 [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (2)를 써서 얻은 $L$의 이산 값매김환이고, $\mathfrak{m}_W$는 그 극대 아이디얼, $w$는 그 값매김, $k_W = W/\mathfrak{m}_W$이다.

1. (**무한대의 값매김**)
   - (i) $g, h \in K[X]$가 $0$이 아니고 $f = \dfrac{g(t)}{h(t)}$이면 $v(f) = \deg h - \deg g$이다. 특히 $c \in K$, $c \ne 0$이면 $v(c) = 0$이다. $c$를 $c + sO$로 보내는 함수 $K \to O/sO$는 환 동형사상이다.
   - (ii) $f \in M^{\times}$이면 $f' = 0$이거나 $v(f') \ge v(f)$이다.
2. (**유한 확대에서**) $x \in L^{\times}$이면 $x' = 0$이거나 $w(x') \ge w(x)$이다.
3. (**잉여체의 미분**) $x \in W$이면 $x' \in W$이고, $x \in \mathfrak{m}_W$이면 $x' \in \mathfrak{m}_W$이다. 따라서 $(x + \mathfrak{m}_W)' = x' + \mathfrak{m}_W$로 $k_W$는 미분체이다. $c$를 $c + \mathfrak{m}_W$로 보내는 함수 $\varepsilon : K \to k_W$는 단사인 [[differential-homomorphism|미분 준동형]]이고, $k_W$는 $\varepsilon(K)$의 유한 확대이다.
:::

:::english
Differential fields, differential extension fields, $a'$ and $f^{\delta}$ are those of derivations of a ring; fields of rational functions, $K(t)$ and $K[t]$ are those of derivations on a rational function field; $\operatorname{ord}_p$ is the order at an irreducible polynomial; discrete valuations and uniformizers are those of discrete valuation rings, and residue fields those of local rings.

Let $K$ be a differential field of characteristic $0$ and $M$ the field of rational functions in $t$ over $K$. Suppose that $M$ carries a derivation extending that of $K$ and that for some $a \in K$
$$
t' = a \quad \text{or} \quad t' = at.
$$
Here $a = 0$ is allowed and nothing is assumed about constants. With $s = t^{-1}$, $M$ is the field of rational functions in $s$ over $K$. The discrete valuation $v = \operatorname{ord}_s$ of $M$ is called the **valuation at infinity**; put $O = \{0\} \cup \{f \in M^{\times} : v(f) \ge 0\}$. Then $sO$ is the maximal ideal of $O$.

Let $L$ be a finite extension of $M$ with the unique derivation extending that of $M$. Let $W$ be a discrete valuation ring of $L$ obtained by applying part 2 of the item on the extension of a discrete valuation ring to a finite extension to $M$, $v$, $L$; let $\mathfrak{m}_W$ be its maximal ideal, $w$ its valuation and $k_W = W/\mathfrak{m}_W$.

1. (**The valuation at infinity**)
   - (i) If $g, h \in K[X]$ are nonzero and $f = \dfrac{g(t)}{h(t)}$, then $v(f) = \deg h - \deg g$. In particular $v(c) = 0$ for $c \in K$, $c \ne 0$. The map $K \to O/sO$ sending $c$ to $c + sO$ is a ring isomorphism.
   - (ii) If $f \in M^{\times}$, then $f' = 0$ or $v(f') \ge v(f)$.
2. (**In a finite extension**) If $x \in L^{\times}$, then $x' = 0$ or $w(x') \ge w(x)$.
3. (**The derivation on the residue field**) If $x \in W$ then $x' \in W$, and if $x \in \mathfrak{m}_W$ then $x' \in \mathfrak{m}_W$. Hence $k_W$ is a differential field with $(x + \mathfrak{m}_W)' = x' + \mathfrak{m}_W$. The map $\varepsilon : K \to k_W$ sending $c$ to $c + \mathfrak{m}_W$ is an injective differential homomorphism, and $k_W$ is a finite extension of $\varepsilon(K)$.
:::

## 직관

$t$가 아주 크다고 상상하면 $\dfrac{g(t)}{h(t)}$는 대략 $t^{\deg g - \deg h}$만큼 자랍니다. 무한대의 값매김은 이 지수에 음의 부호를 붙인 것이라서, 값이 클수록 작은 원소입니다. $t' = a$이면 $(t^n)' = nat^{n-1}$로 한 차수 작아지고, $t' = at$이면 $(t^n)' = nat^n$으로 차수가 그대로입니다. 어느 쪽이든 미분이 원소를 더 크게 만들지 않습니다. 체중계에 올린 물건을 미분이라는 기계에 넣었다 꺼내도 무게가 늘지 않는 셈입니다.

(2)는 $L$이 $\sqrt{t}$처럼 $t$의 대수함수를 품어도 같다고 말합니다. $x$를 $e$번 거듭제곱하면 $s$의 거듭제곱에 단위를 곱한 것이 되므로, 문제는 단위의 미분이 커지지 않는지로 줄어듭니다.

(3)은 "$t$를 무한대로 보낸 극한"을 대수로 옮긴 것입니다. 무한히 크지 않은 원소에는 극한값이 있고, 그 값들의 체가 $k_W$입니다. 미분이 원소를 크게 만들지 않으므로 극한을 먼저 잡고 미분해도 결과가 같습니다.

## 증명

:::idea
$x$마다 $w(x'/x)$를 본다. 먼저 이 값들이 아래로 유계임을 $B$의 생성원으로 보인다. 그러면 최솟값 $\mu$가 있다. $\mu < 0$이면 단위의 최소다항식을 써서 모든 값이 $\mu + 1$ 이상임을 얻어 모순이 된다.
:::

:::hint
1. $s' = -\dfrac{t'}{t^2}$을 $s$로 나타내면 $s$로 나누어집니다.
2. $y \in W$가 단위이고 $g(\overline{y}) = 0$이면 $g(y)$의 값매김은 $1$ 이상입니다. $g(y)$를 미분해 봅시다.
3. $x$ 대신 값매김이 $0$인 $x^e s^{-w(x)}$를 봅시다.
:::

:::proof
$K(s) = K(t)$이고, $s$가 $K$ 위에서 대수적이면 $t = s^{-1}$도 대수적이므로 $s$는 초월적이다. 그래서 $M$은 $K$ 위의 $s$의 유리함수체이고 $s$는 $K[s]$의 모닉 기약인 원소이다. $v = \operatorname{ord}_s$는 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (1)의 (iii)에 의해 이산 값매김이고 $v(s) = 1$이다. $s' = -\dfrac{t'}{t^2}$이므로
$$
\begin{aligned}
t' = a \ &\text{이면} \ s' = -as^2, \\
t' = at \ &\text{이면} \ s' = -as
\end{aligned}
$$
이다. 두 경우 모두 $s' \in K[s]$이고 $K[s]$에서 $s \mid s'$이다.

**(1)** (i) $g = \sum_{i=0}^{d} g_iX^i$, $g_d \ne 0$이면
$$
\begin{aligned}
g(t) = s^{-d}\bigl(&g_d + g_{d-1}s \\
&+ \cdots + g_0s^d\bigr)
\end{aligned}
$$
이고 괄호 안은 상수항이 $g_d \ne 0$인 $K[s]$의 원소라 $s$로 나누어지지 않는다. 따라서 $v(g(t)) = -d$이다. $h$에도 같으므로 $v(f) = \deg h - \deg g$이다. $g$와 $h$가 상수이면 $v = 0$이다. 그러므로 $K \subseteq O$이고, $K \cap sO = \{0\}$이라 $K \to O/sO$는 단사 환 준동형이다. 전사임을 보이자. $f \in O$, $f \ne 0$이면 $f = \dfrac{p(s)}{q(s)}$, $p, q \in K[X]$, $q(0) \ne 0$으로 쓸 수 있고($v(f) \ge 0$), $c = \dfrac{p(0)}{q(0)}$으로 두면
$$
f - c = \frac{q(0)p(s) - p(0)q(s)}{q(0)q(s)}
$$
이다. 분자는 상수항이 $0$이므로 $s$로 나누어지고 $f - c \in sO$이다.

(ii) $s \mid s'$이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (3)의 (iii)을 $K(s)$와 $p = s$에 쓴 것이다.

**(2)** $B$를 $L$ 안의 $O$의 정수적 폐포, $Q = \mathfrak{m}_W \cap B$, $e = w(s)$라 하자. [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (3)에 의해 $e \ge 1$이고 $f \in M^{\times}$에서 $w(f) = e\,v(f)$이다. 특히 $c \in K$, $c \ne 0$이면 $w(c) = 0$이고, $0$이 아닌 정수도 $K$의 $0$이 아닌 원소이므로 $w$의 값이 $0$이다. 아래에서 "$z$의 값이 $m$ 이상"은 $z = 0$이거나 $w(z) \ge m$이라는 뜻이다. 값이 $m$ 이상인 두 원소의 합도 그렇다.

**1단계: 아래로 유계.** 같은 항목의 (1)에 의해 $B = \sum_{i=1}^{p} Ob_i$인 $b_1, \dots, b_p$가 있고, 모든 $i$에서 $s^Nb_i' \in B$인 정수 $N \ge 0$이 있다. $b = \sum_i f_ib_i \in B$, $f_i \in O$이면
$$
\begin{aligned}
s^Nb' = \sum_{i=1}^{p} \bigl(&s^Nf_i'b_i \\
&+ f_i \cdot s^Nb_i'\bigr)
\end{aligned}
$$
이고, (1)의 (ii)에 의해 $f_i' \in O$이므로 $s^Nb' \in B \subseteq W$이다. 곧 모든 $b \in B$에서 $b'$의 값은 $-Ne$ 이상이다.

$b, c \in B$가 $0$이 아니면 $\dfrac{(bc^{-1})'}{bc^{-1}} = \dfrac{b'}{b} - \dfrac{c'}{c}$이다([[derivation-of-a-ring|환의 미분]]의 (3)). $W$의 단위 $u$는 $b, c \in B$, $b, c \notin Q$인 $bc^{-1}$이고 이때 $w(b) = w(c) = 0$이므로 $\dfrac{u'}{u}$의 값은 $-Ne$ 이상이다. $W$의 균등화원 $\pi$는 $b \in Q$, $c \in B$, $c \notin Q$인 $bc^{-1}$이고 $w(b) = 1$, $w(c) = 0$이므로 $\dfrac{\pi'}{\pi}$의 값은 $-Ne - 1$ 이상이다. 모든 $x \in L^{\times}$은 $k = w(x)$와 단위 $u$로 $x = \pi^ku$이고
$$
\frac{x'}{x} = k\,\frac{\pi'}{\pi} + \frac{u'}{u}
$$
이므로, $\dfrac{x'}{x}$의 값은 $x$와 상관없이 $-Ne - 1$ 이상이다.

**2단계: 최솟값.** 모든 $x \in L^{\times}$에서 $x' = 0$이면 (2)는 성립한다. 그렇지 않으면 $x' \ne 0$인 $x \in L^{\times}$에 걸친 정수 $w\left(\dfrac{x'}{x}\right)$는 1단계에 의해 최솟값 $\mu$를 갖는다. $\mu \ge 0$이면 (2)가 성립한다. $\mu < 0$이라 하자. 그러면 $1 + \mu \le 0$이고, 모든 $x \in L$에서 $x \ne 0$이면 $x'$의 값은 $w(x) + \mu$ 이상이다.

**3단계: 단위.** $y$가 $W$의 단위라 하고 $y'$의 값이 $1 + \mu$ 이상임을 보인다. (1)의 (i)과 [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (4)에 의해 $\varepsilon : K \to k_W$는 단사 환 준동형이고 $k_W$는 $\varepsilon(K)$의 유한 확대이다. 따라서 $\overline{y} = y + \mathfrak{m}_W$는 $\varepsilon(K)$ 위에서 대수적이고([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)), 그 최소다항식은 어떤 모닉 $g \in K[X]$의 계수를 $\varepsilon$으로 옮긴 $g^{\varepsilon}$이다. $g(y)$의 잉여류는 $g^{\varepsilon}(\overline{y}) = 0$이므로 $g(y) \in \mathfrak{m}_W$이고, $g(y)'$의 값은 $1 + \mu$ 이상이다. 한편 [[derivation-of-a-ring|환의 미분]]의 (5)의 (i)에 의해
$$
g(y)' = g^{\delta}(y) + g'(y)\,y'
$$
이다. $g^{\delta}$의 계수는 $K$에 있으므로 $g^{\delta}(y) \in W$이고, 그 값은 $0$ 이상이라 $1 + \mu$ 이상이다. 그러므로 $g'(y)\,y'$의 값도 $1 + \mu$ 이상이다. $K$의 표수가 $0$이므로 $g'$의 계수를 옮긴 다항식은 $0$이 아니고 차수가 $\deg g$보다 작다. 최소다항식보다 차수가 작으므로 $\overline{y}$를 근으로 갖지 않는다([[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (ii)). 곧 $g'(y) \notin \mathfrak{m}_W$이고 $w(g'(y)) = 0$이다. 따라서 $y'$의 값은 $1 + \mu$ 이상이다.

**4단계: 모든 원소.** $x \in L^{\times}$이고 $k = w(x)$라 하자. $y = x^es^{-k}$는 $w(y) = ek - ke = 0$인 단위이고
$$
e\,\frac{x'}{x} = k\,\frac{s'}{s} + \frac{y'}{y}
$$
이다. $\dfrac{s'}{s}$는 $-as$이거나 $-a$이므로 그 값은 $0$ 이상이고, 따라서 $1 + \mu$ 이상이다. $w(y) = 0$이므로 3단계에 의해 $\dfrac{y'}{y}$의 값도 $1 + \mu$ 이상이다. $w(e) = 0$이므로 $\dfrac{x'}{x}$의 값이 $1 + \mu$ 이상이다. 이것이 모든 $x \in L^{\times}$에서 성립하므로 $\mu$가 최솟값이라는 것에 모순이다. 그러므로 $\mu \ge 0$이고 (2)가 증명되었다.

**(3)** $x \in W$, $x \ne 0$이면 $w(x) \ge 0$이므로 (2)에 의해 $x' \in W$이고, $w(x) \ge 1$이면 $x' \in \mathfrak{m}_W$이다. 곧 $W$는 $L$의 미분 부분환이고 $\mathfrak{m}_W$는 $W$의 미분 아이디얼이며 진아이디얼이다. [[differential-homomorphism|미분체의 준동형]]의 (3)의 (i)에 의해 $k_W$는 진술의 미분을 갖는다. $c \in K$이면 $\varepsilon(c') = c' + \mathfrak{m}_W = \varepsilon(c)'$이다. $\varepsilon$이 단사이고 $k_W$가 $\varepsilon(K)$의 유한 확대라는 것은 3단계의 처음에 보았다.
:::

## 예시와 반례

:::example[$t' = t$일 때 $\sqrt{t}$]
$K = \mathbb{C}(z)$, $t' = t$, $L = M(\eta)$, $\eta^2 = t$라 합시다. $w(\eta^2) = w(t) = -e$이므로 $e$는 짝수이고 $w(\eta) = -\dfrac{e}{2}$입니다. $2\eta\eta' = t = \eta^2$에서 $\eta' = \dfrac{1}{2}\eta$이므로 $w(\eta') = w(\eta)$입니다. $t' = 1$로 바꾸면 $2\eta\eta' = 1$에서 $\eta' = \dfrac{1}{2}\eta^{-1}$이고 $w(\eta') = \dfrac{e}{2} > w(\eta)$입니다.
:::

:::example[극한을 잡고 미분하기]
$K = \mathbb{C}(z)$, $L = M$, $t' = t$이고 $f = \dfrac{zt + 1}{t + 3}$이라 합시다. $v(f) = 0$이고 $f - z = \dfrac{1 - 3z}{t + 3} \in sO$이므로 $f$의 잉여류는 $z$의 것입니다. 한편
$$
\begin{aligned}
f' &= z' + \left(\frac{1 - 3z}{t + 3}\right)' \\
&= 1 - \frac{3}{t + 3} - \frac{(1 - 3z)t}{(t + 3)^2}
\end{aligned}
$$
이고 뒤의 두 항은 $sO$에 있습니다. $f'$의 잉여류는 $1 = z'$의 것입니다.
:::

:::counterexample[다른 자리의 값매김: $t' = 1$과 $\operatorname{ord}_0$]
$K = \mathbb{C}$에 모든 원소의 미분이 $0$인 미분을 주고 $t' = 1$이라 합시다. $t$에서의 차수 $\operatorname{ord}_0$에 대하여 $\operatorname{ord}_0\left(\dfrac{1}{t}\right) = -1$이지만 $\left(\dfrac{1}{t}\right)' = -\dfrac{1}{t^2}$이므로 $\operatorname{ord}_0$의 값이 $-2$로 내려갑니다. (1)의 (ii)는 무한대의 값매김에 관한 사실입니다.
:::

:::counterexample[$t' = t^2$이면]
$K = \mathbb{C}$에 같은 미분을 주고 $t' = t^2$이라 하면 $s' = -\dfrac{t^2}{t^2} = -1$입니다. $v(s) = 1$인데 $v(s') = 0$이므로 (1)의 (ii)가 무너집니다. $t'$이 $a$이거나 $at$라는 가정은 $s \mid s'$을 얻는 데 쓰였습니다.
:::

## 확인 질문

:::check[3단계에서 표수가 $0$이라는 것은 왜 필요한가?]
$g'$의 계수를 옮긴 다항식이 $0$이 아니어야 하기 때문입니다. $g$의 차수가 $d \ge 1$이면 $g'$의 $d - 1$차 계수는 $d$이고, 표수가 $0$이면 이것이 $0$이 아닙니다. 4단계에서 $w(e) = 0$이라고 한 것도 $e$가 $K$의 $0$이 아닌 원소라는 뜻이므로 표수 $0$을 쓴 것입니다.
:::

:::check[$K$의 원소만 계수로 갖는 다항식 $P$와 $u \in W$에 대하여, $P(u, u') = 0$이면 $u$의 잉여류는 어떤 관계를 만족하는가?]
$\overline{u} = u + \mathfrak{m}_W$라 하면 (3)에 의해 $u'$의 잉여류는 $\overline{u}'$입니다. $W \to k_W$가 환 준동형이므로 $P$의 계수를 $\varepsilon$으로 옮긴 다항식 $P^{\varepsilon}$에 대하여 $P^{\varepsilon}(\overline{u}, \overline{u}') = 0$입니다. $K$를 $\varepsilon(K)$와 같은 것으로 보면 같은 방정식입니다.
:::
