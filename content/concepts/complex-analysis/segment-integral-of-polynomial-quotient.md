---
title: 실수 선분 위의 경로 적분
title_en: Path Integrals over Real Segments
aliases: [실수축 위의 선분 적분, 실수 구간 위의 경로 적분, 다항함수의 몫의 선분 적분, integral over a real segment, complexify]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "실수 c < d 에 대하여 ι(c) 에서 ι(d) 로 가는 선분 경로 위의 경로 적분이 실변수 x 에 대한 f(ι(x)) 의 적분과 같고, 그 실수부와 허수부가 실함수의 적분이라는 것을 증명한다. 또 복소 다항함수의 몫이 분모가 0 이 아닌 곳에서 연속이라는 것과, 분모가 [c, d] 에서 0 이 되지 않는 실계수 다항함수의 몫에서는 그 계수로 만든 복소 다항함수의 몫의 선분 적분이 실함수의 적분을 옮긴 것이라는 것을 증명한다."
requires: [function, interval, order-properties-of-reals, real-valued-function, riemann-integral, polynomial-function, complex-number, complex-field, modulus-of-complex-number, subspace-topology, subspace-and-continuity, continuity-of-complex-operations, complex-polynomial-function, derivative-of-complex-valued-function, integral-of-complex-valued-function, path-in-the-complex-plane, path-integral, natural-logarithm, antiderivative-and-integral-of-power]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.1절 Line integrals, Proposition 3.1.5 앞 문단 (p.55), Definition 3.1.12 (p.60); 5.3절 Residue theorem, Example 5.3.6 (pp.133–134)"
    checked: original
    note: "출처 Example 5.3.6(pp.133–134)은 1/(1 + x²) 를 1/(1 + z²) 로 'complexify' 한다고 하고(p.134), 이것을 실수 공식에 복소수를 넣는 것이라고 설명한다. 같은 예는 반원 경로 Γ_r 위의 적분을 ∫_{−r}^{r} 1/(1 + x²) dx 와 위쪽 반원 위의 적분의 합으로 쓰는데, 실수축 위의 선분 조각의 경로 적분을 실변수 적분 ∫_{−r}^{r} 1/(1 + x²) dx 로 바로 적는다. 이 항목의 (1)과 (4)가 그 바꿔 쓰기이다. 확인 질문 '−2 에서 2 로 가는 선분 위에서 1/(z² + 1) 의 경로 적분을 실적분으로 쓰면?'은 그 바꿔 쓰기에서 r = 2 인 경우이다. 출처 Proposition 3.1.5 앞 문단(p.55)은 C¹ 경로 γ : [a, b] → ℂ 와 h′ > 0, h(c) = a, h(d) = b 인 연속미분가능한 h : [c, d] → [a, b] 에 대하여 γ∘h 위의 적분이 γ 위의 적분과 같다는 것을 치환적분으로 보인다. (1)의 증명은 h 가 일차함수인 경우를 쓴다. 출처 Definition 3.1.12(p.60)는 서로 다른 두 점 z, w 의 선분 [z, w] 를 [0, 1] 위의 경로 (1 − t)z + tw 로 정의한다. 이것은 이 사이트의 σ_{z,w}(t) = z + t(w − z) 와 같은 함수이다."
  - ref: beck-first-course-complex-analysis
    loc: "Taking Cauchy's Formulas to the Limit 절, Example ex_eximpropint, source/sec_cauchytothelimit.ptx:251–329"
    checked: original
    note: "출처 Example ex_eximpropint(sec_cauchytothelimit.ptx:251–329)는 실수축의 선분 [−R, R] 과 위쪽 반원으로 이루어진 경로를 쓰고, 310번째 줄 부근에서 R → ∞ 일 때 ∫_{[−R,R]} dz/(z² + 1) 의 극한을 ∫_{−∞}^{∞} dx/(x² + 1) 로 적는다. 선분 [−R, R] 위의 경로 적분과 실변수 적분 ∫_{−R}^{R} dx/(x² + 1) 이 같다는 것은 이 항목의 (4)이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
함수는 [[function]], 닫힌구간은 [[interval]]의 것이고, 실함수와 그 몫 $p/q$는 [[real-valued-function]]의 것이며, 실함수의 적분과 "$[c, d]$에서 적분가능"은 [[riemann-integral]]의 것이다. 실계수 다항함수는 [[polynomial-function|다항함수]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속과 $a + bi$ 꼴은 [[complex-field]]의 것이다. 복소 다항함수와 실계수 다항함수의 계수로 만든 복소 다항함수는 [[complex-polynomial-function|복소 다항함수]]의 것이고, 연속과 몫은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이다. 실변수 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. C¹ 경로와 그 상, 선분 경로 $\sigma_{z,w}$는 [[path-in-the-complex-plane|경로]]의 것이고, "상 위에서 연속"과 경로 적분은 [[path-integral|경로 적분]]의 것이다. $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다.

아래에서 $c$, $d$는 $c < d$인 실수이다. 실수를 복소수 자리에 쓰는 약속에 따라 $\sigma_{c,d}$는 $\iota(c)$에서 $\iota(d)$로 가는 선분 경로 $\sigma_{\iota(c),\iota(d)}$이고, $K$는 그 상이다.

1. (실수 선분) $K = \{\iota(x) : c \le x \le d\}$이다. $[c, d]$의 원소 $x$에서의 값이 $\iota(x)$인 함수 $\lambda : [c, d] \to \mathbb{C}$는 상이 $K$인 C¹ 경로이고, 그 도함수는 값이 $1$인 상수함수이다. $K \subseteq S \subseteq \mathbb{C}$이고 $f : S \to \mathbb{C}$가 $K$ 위에서 연속이면, $x$에서의 값이 $f(\iota(x))$인 함수 $[c, d] \to \mathbb{C}$는 연속이고
   $$
   \int_{\sigma_{c,d}} f = \int_\lambda f = \int_c^d f\bigl(\iota(x)\bigr)\,dx
   $$
   이다. 오른쪽은 실변수 복소수값 함수의 적분이다.
2. (실수부와 허수부) (1)의 $f$와 실함수 $u, v : [c, d] \to \mathbb{R}$가 $[c, d]$의 모든 $x$에서 $f(\iota(x)) = \iota(u(x)) + \iota(v(x))\,i$를 만족하면, $u$와 $v$는 연속이고 적분가능하며
   $$
   \int_{\sigma_{c,d}} f = \iota\Bigl(\int_c^d u\Bigr) + \iota\Bigl(\int_c^d v\Bigr)\,i
   $$
   이다. 특히 $[c, d]$의 모든 $x$에서 $f(\iota(x)) = \iota(u(x))$이면 $\int_{\sigma_{c,d}} f = \iota\bigl(\int_c^d u\bigr)$이다.
3. (복소 다항함수의 몫) $P$, $Q$가 복소 다항함수이고 $U = \{z \in \mathbb{C} : Q(z) \ne 0\}$이라 하자. $z$에서의 값이 $P(z)/Q(z)$인 함수 $P/Q : U \to \mathbb{C}$는 연속이다. 따라서 $U$의 모든 부분집합 $A$에서 $P/Q$는 $A$ 위에서 연속이다.
4. (실계수 다항함수의 몫) $p$, $q$가 실계수 다항함수이고 $[c, d]$의 모든 $x$에서 $q(x) \ne 0$이라 하자. $P$, $Q$를 $p$, $q$의 계수로 만든 복소 다항함수라 하고 $U$를 (3)의 것이라 하자. 그러면 $K \subseteq U$이고, $[c, d]$의 모든 $x$에서
   $$
   \frac{P}{Q}\bigl(\iota(x)\bigr) = \iota\Bigl(\frac{p(x)}{q(x)}\Bigr)
   $$
   이며, $p/q$는 $[c, d]$에서 적분가능하고
   $$
   \int_{\sigma_{c,d}} \frac{P}{Q} = \iota\Bigl(\int_c^d \frac{p(x)}{q(x)}\,dx\Bigr)
   $$
   이다.
:::

:::english
Below, $c$ and $d$ are real numbers with $c < d$; $\sigma_{c,d}$ is the segment path $\sigma_{\iota(c),\iota(d)}$ from $\iota(c)$ to $\iota(d)$, and $K$ is its image.

1. (Real segment) $K = \{\iota(x) : c \le x \le d\}$. The function $\lambda : [c, d] \to \mathbb{C}$ with value $\iota(x)$ at $x$ is a C¹ path with image $K$ whose derivative is the constant function $1$. If $K \subseteq S \subseteq \mathbb{C}$ and $f : S \to \mathbb{C}$ is continuous on $K$, then the function $[c, d] \to \mathbb{C}$ with value $f(\iota(x))$ at $x$ is continuous and
   $$
   \int_{\sigma_{c,d}} f = \int_\lambda f = \int_c^d f\bigl(\iota(x)\bigr)\,dx,
   $$
   where the right side is the integral of a complex-valued function of a real variable.
2. (Real and imaginary parts) If $f$ is as in (1) and real functions $u, v : [c, d] \to \mathbb{R}$ satisfy $f(\iota(x)) = \iota(u(x)) + \iota(v(x))\,i$ for all $x \in [c, d]$, then $u$ and $v$ are continuous and integrable, and
   $$
   \int_{\sigma_{c,d}} f = \iota\Bigl(\int_c^d u\Bigr) + \iota\Bigl(\int_c^d v\Bigr)\,i.
   $$
   In particular, if $f(\iota(x)) = \iota(u(x))$ for all $x \in [c, d]$, then $\int_{\sigma_{c,d}} f = \iota\bigl(\int_c^d u\bigr)$.
3. (Quotients of complex polynomial functions) Let $P$, $Q$ be complex polynomial functions and $U = \{z \in \mathbb{C} : Q(z) \ne 0\}$. The function $P/Q : U \to \mathbb{C}$ with value $P(z)/Q(z)$ at $z$ is continuous; hence $P/Q$ is continuous on every subset of $U$.
4. (Quotients of real polynomial functions) Let $p$, $q$ be real polynomial functions with $q(x) \ne 0$ for all $x \in [c, d]$, let $P$, $Q$ be the complex polynomial functions made from their coefficients, and let $U$ be as in (3). Then $K \subseteq U$, for all $x \in [c, d]$
   $$
   \frac{P}{Q}\bigl(\iota(x)\bigr) = \iota\Bigl(\frac{p(x)}{q(x)}\Bigr),
   $$
   $p/q$ is integrable on $[c, d]$, and
   $$
   \int_{\sigma_{c,d}} \frac{P}{Q} = \iota\Bigl(\int_c^d \frac{p(x)}{q(x)}\,dx\Bigr).
   $$
:::

## 직관

실수축 위의 선분을 따라가는 경로 적분은 실수 $x$를 $c$에서 $d$까지 움직이며 $f(\iota(x))$를 적분하는 것과 같습니다. 선분 경로 $\sigma_{c,d}$는 정의역이 $[0, 1]$이라 매개변수가 $x$와 다르지만, 정의역을 $[c, d]$로 늘여 $x$ 자체를 매개변수로 쓰면 도함수가 $1$이 되어 $dz$가 $dx$가 됩니다. 경로 적분은 이런 일차 재매개화로 바뀌지 않습니다.

(4)는 "실수 공식에 복소수를 넣는" 일입니다. 실함수 $p(x)/q(x)$의 적분을 계산하고 싶을 때, 같은 계수로 만든 복소 다항함수의 몫 $P(z)/Q(z)$를 생각하면 실수축 위에서 두 함수의 값이 맞으므로 실수축 위의 선분 적분은 원래 실적분을 옮긴 것이 됩니다. 그 몫은 실수축을 벗어난 곳에서도 정의되므로, 선분에 다른 경로를 이어 붙여 원 위의 적분이나 유수로 계산할 수 있게 됩니다.

(4)에는 $q$가 $[c, d]$에서 $0$이 되지 않는다는 가정이 필요합니다. 선분 위에 분모의 근이 있으면 $P/Q$가 그 점에서 정의되지 않아 경로 적분 자체가 없습니다(아래 반례). $U$ 밖의 점은 선분 밖에만 있어야 하고, 선분 밖에 있는 것은 상관없습니다.

## 증명

:::idea
(1)은 $\sigma_{c,d}$를 일차함수 $h(x) = (x - c)/(d - c)$와 합성하면 $\lambda$가 된다는 것과 경로 적분의 일차 재매개화이다. (2)는 복소수값 함수의 적분의 정의, (3)은 복소 다항함수의 연속과 몫의 연속, (4)는 $\iota$가 다항함수의 값과 몫을 지킨다는 것이다.
:::

:::hint
(1)에서 $m = (d - c)^{-1}$, $k = -c(d - c)^{-1}$로 두면 $mc + k = 0$, $md + k = 1$이고, $\sigma_{c,d}(mx + k) = \iota(c) + \iota(mx + k)\,\iota(d - c) = \iota(x)$이다.
:::

:::proof
아래에서 [[path-integral|경로 적분]]을 "경로 적분", [[continuity-of-complex-operations|복소수 연산의 연속]]을 "연산의 연속", [[integral-of-complex-valued-function|복소수값 함수의 적분]]을 "적분 성질", [[complex-polynomial-function|복소 다항함수]]를 "다항함수"로 줄여 쓴다. $\iota$가 단사인 환 준동형이라는 것과 그 (i)은 [[complex-field]]의 (2)이다.

**1의 증명.** $\sigma = \sigma_{c,d}$로 두자. [[path-in-the-complex-plane|경로]]의 (2)에 의해 $\sigma$는 $[0, 1]$ 위의 C¹ 경로이고, $t \in [0, 1]$에서 $\sigma(t) = \iota(c) + \iota(t)\bigl(\iota(d) - \iota(c)\bigr)$이다. $c < d$이므로 $d - c \ne 0$이고, 실수 $m = (d - c)^{-1}$, $k = -c(d - c)^{-1}$을 두면 $0 < m$([[order-properties-of-reals]]의 (3)의 (i)과 (6)의 (i))이고
$$
\begin{gathered}
mc + k = 0, \\
md + k = (d - c)(d - c)^{-1} = 1
\end{gathered}
$$
이다. 경로 적분의 (5)를 $\gamma = \sigma$, $[a, b] = [0, 1]$, $[c_1, d_1] = [c, d]$와 이 $m$, $k$로 쓰면, $x$에서의 값이 $\sigma(mx + k)$인 함수 $\sigma \circ h : [c, d] \to \mathbb{C}$는 상이 $K$인 C¹ 경로이고, $K$ 위에서 연속인 모든 $f$에서 $\int_{\sigma \circ h} f = \int_\sigma f$이다. 그런데 $[c, d]$의 모든 $x$에서 $\iota$가 환 준동형이므로
$$
\begin{aligned}
&\sigma(mx + k) \\
&\quad = \iota(c) + \iota(mx + k)\,\iota(d - c) \\
&\quad = \iota\bigl(c + (mx + k)(d - c)\bigr) \\
&\quad = \iota\bigl(c + (x - c)\bigr) = \iota(x)
\end{aligned}
$$
이다. 따라서 [[function]]의 함수의 같음에 의해 $\sigma \circ h = \lambda$이고, $\lambda$는 상이 $K$인 C¹ 경로이며 $K = \lambda([c, d]) = \{\iota(x) : c \le x \le d\}$이다. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (9)를 $I = [c, d]$, $z = 0$, $u = 1$로 쓰면 $t$에서의 값이 $0 + t \cdot 1 = \iota(t)$인 함수, 곧 $\lambda$의 도함수는 값이 $1$인 상수함수이다.

$f$가 $K$ 위에서 연속이라 하자. 경로 적분의 정의를 $\lambda$에 쓰면 $x$에서의 값이 $f(\lambda(x))\,\lambda'(x) = f(\iota(x)) \cdot 1 = f(\iota(x))$인 함수 $[c, d] \to \mathbb{C}$는 연속이고 $\int_\lambda f = \int_c^d f(\iota(x))\,dx$이다. 앞 문단의 $\int_{\sigma \circ h} f = \int_\sigma f$와 합치면 결론의 등식이 나온다.

**2의 증명.** $g : [c, d] \to \mathbb{C}$를 $x$에서의 값이 $f(\iota(x))$인 함수라 하자. 가정과 [[complex-field]]의 (4)에 의해 $[c, d]$의 모든 $x$에서 $\operatorname{Re} g(x) = u(x)$, $\operatorname{Im} g(x) = v(x)$이므로 $\operatorname{Re} g = u$이고 $\operatorname{Im} g = v$이다. (1)에 의해 $g$는 연속이므로 연산의 연속의 (1)에 의해 $u$와 $v$는 연속이고, 적분 성질의 (3)에 의해 $g$는 적분가능하다. 적분가능의 정의에 의해 $u$와 $v$는 적분가능하고, 적분의 정의와 (1)에 의해
$$
\begin{aligned}
\int_{\sigma_{c,d}} f &= \int_c^d g \\
&= \iota\Bigl(\int_c^d u\Bigr) + \iota\Bigl(\int_c^d v\Bigr)\,i
\end{aligned}
$$
이다. 특히 모든 $x$에서 $f(\iota(x)) = \iota(u(x))$이면, $v$를 값이 $0$인 상수함수로 두면 $\iota(u(x)) + \iota(0)\,i = \iota(u(x))$이므로 위 가정이 성립하고, [[riemann-integral]]의 (5)에 의해 $\int_c^d v = 0$이므로 결론을 얻는다.

**3의 증명.** 다항함수의 (5)에 의해 $P$와 $Q$는 연속이다. 연산의 연속의 (4)의 (ii)를 $Z = \mathbb{C}$, $f = P$, $g = Q$로 쓰면 $Z' = U$이고 $P|_U / Q|_U : U \to \mathbb{C}$는 연속이다. 이 함수의 $z$에서의 값은 $P(z)/Q(z)$이므로 이것이 $P/Q$이다. $A \subseteq U$이면 [[subspace-and-continuity]]의 (2)에 의해 $(P/Q)|_A$는 연속이고, 곧 $P/Q$는 $A$ 위에서 연속이다.

**4의 증명.** $x \in [c, d]$라 하자. 다항함수의 (7)의 (ii)에 의해 $P(\iota(x)) = \iota(p(x))$이고 $Q(\iota(x)) = \iota(q(x))$이다. 가정 $q(x) \ne 0$과 [[complex-field]]의 (2)의 (i)에 의해 $\iota(q(x)) \ne 0$이므로 $\iota(x) \in U$이고, 같은 (i)에 의해
$$
\frac{P}{Q}\bigl(\iota(x)\bigr) = \frac{\iota(p(x))}{\iota(q(x))} = \iota\Bigl(\frac{p(x)}{q(x)}\Bigr)
$$
이다. (1)에 의해 $K$의 원소는 이런 $\iota(x)$뿐이므로 $K \subseteq U$이다. (3)에 의해 $P/Q$는 $K$ 위에서 연속이다.

$[c, d]$의 모든 $x$에서 $q(x) \ne 0$이므로 [[real-valued-function]]의 (5)의 $Z = \{x : q(x) \ne 0\}$는 $[c, d]$를 품고, $u = (p/q)|_{[c, d]}$로 두면 $[c, d]$의 모든 $x$에서 $u(x) = p(x)/q(x)$이다. 위 등식에 의해 $(P/Q)(\iota(x)) = \iota(u(x))$이므로, (2)의 마지막 문장을 $f = P/Q$, $S = U$로 쓰면 $\int_{\sigma_{c,d}} P/Q = \iota\bigl(\int_c^d u\bigr)$이다. (2)에 의해 $u$는 적분가능하므로 $p/q$는 [[riemann-integral]]의 뜻으로 $[c, d]$에서 적분가능하고, $\int_c^d u = \int_c^d p(x)/q(x)\,dx$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1 에서 3 으로 가는 선분 위의 1/z]
$p$를 값이 $1$인 상수함수, $q(x) = x$로 두면 $P(z) = 1$, $Q(z) = z$이고 $q$는 $[1, 3]$에서 $0$이 되지 않습니다. (4)와 [[natural-logarithm|자연로그]]의 (5), (1)에 의해
$$
\begin{aligned}
\int_{\sigma_{1,3}} \frac{1}{z}\,dz &= \iota\Bigl(\int_1^3 x^{-1}\,dx\Bigr) \\
&= \iota(\ln 3 - \ln 1) = \iota(\ln 3)
\end{aligned}
$$
입니다. 값이 실수인 복소수라는 것은 피적분함수가 실수축 위에서 실수값을 갖는다는 것에서 옵니다.
:::

:::example[실수부와 허수부가 모두 있는 피적분함수]
$f(z) = z^2 + iz$를 $\sigma_{0,1}$을 따라 적분합니다. $f$는 복소 다항함수이므로 연속이고([[complex-polynomial-function|복소 다항함수]]의 (5)), 따라서 상 위에서 연속입니다. 실수 $x$에서 $f(\iota(x)) = \iota(x^2) + \iota(x)\,i$이므로 (2)를 $u(x) = x^2$, $v(x) = x$로 쓰고 [[antiderivative-and-integral-of-power]]의 (3)을 쓰면
$$
\int_{\sigma_{0,1}} (z^2 + iz)\,dz = \iota\Bigl(\frac{1}{3}\Bigr) + \iota\Bigl(\frac{1}{2}\Bigr)\,i
$$
입니다. $f$의 계수에 $i$가 있으므로 (4)는 쓸 수 없고 (2)를 씁니다.
:::

:::counterexample[−1 에서 1 로 가는 선분과 1/z]
$Q(z) = z$는 $\sigma_{-1,1}$의 상 위의 점 $\iota(0) = \sigma_{-1,1}(1/2)$에서 $0$이므로, $z$에서의 값이 $1/z$인 함수는 이 상 전체에서 정의되지 않고 경로 적분 $\int_{\sigma_{-1,1}} \frac{1}{z}\,dz$는 정의되지 않습니다. 실수 쪽에서도 $x^{-1}$은 $[-1, 1]$ 위의 함수가 아니어서 $\int_{-1}^{1} x^{-1}\,dx$는 리만 적분이 아닙니다. (4)의 가정 "$[c, d]$에서 $q(x) \ne 0$"은 이런 경우를 빼기 위한 것입니다.
:::

## 확인 질문

:::check[3 에서 1 로 가는 선분 위에서 1/z 의 경로 적분은?]
(4)는 $c < d$일 때만 말하므로, [[path-integral|경로 적분]]의 (2)(뒤집기)를 먼저 씁니다. $\int_{\sigma_{3,1}} \frac{1}{z}\,dz = -\int_{\sigma_{1,3}} \frac{1}{z}\,dz = -\iota(\ln 3)$입니다.
:::

:::check[−2 에서 2 로 가는 선분 위에서 1/(z² + 1) 의 경로 적분을 실적분으로 쓰면?]
$q(x) = x^2 + 1$은 모든 실수에서 $0$이 아니므로 (4)에 의해 $\int_{\sigma_{-2,2}} \frac{1}{z^2 + 1}\,dz = \iota\bigl(\int_{-2}^{2} (x^2 + 1)^{-1}\,dx\bigr)$입니다. 분모의 근 $\pm i$는 선분 밖에 있습니다.
:::
