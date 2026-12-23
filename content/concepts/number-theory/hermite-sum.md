---
title: 에르미트 합
title_en: Hermite Sum
aliases: [도함수를 모두 더한 값, 되풀이한 형식적 도함수, sum of all derivatives of a polynomial, iterated formal derivative]
kind: definition
field: number-theory
msc: ["11J81", "13"]
level: undergrad
summary: 복소수 계수의 다항식 f 와 복소수 β 에 대하여, f(X + β) 의 k차 계수에 k! 을 곱해 모두 더한 수를 f 의 β 에서의 에르미트 합이라 정의한다. 이 수는 f 의 도함수를 모두 더한 다항식의 β 에서의 값과 같고, 합과 상수배를 보존하며, 부분체의 자기동형을 씌우면 계수와 점을 옮긴 에르미트 합이 된다.
requires: [ring, subring, ring-homomorphism, finite-sums-in-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, binomial-coefficient, binomial-theorem, polynomials-and-polynomial-functions, factorial-from-zero, recursion-theorem, mathematical-induction, subfield, automorphism-group-of-extension, complex-field, complex-conjugate]
sources:
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2절 Common lemmas for proofs of transcendence (p.2–3), P_d 의 정의와 2.2.1소절 Preliminary results on integrals (p.3)"
    checked: original
    note: "출처는 다항식 P 의 도함수를 모두 더한 다항식을 P_d 로 쓰고 'an operation on polynomials, which adds up all the derivatives of this polynomial' 이라고 적는다. 이 항목의 (1)의 h 가 P_d 이고, 에르미트 합은 그 β 에서의 값이다. '에르미트 합' 이라는 이름과 기호 𝖧(f; β) 는 이 사이트가 붙였다. 출처는 도함수의 합으로 정의하고, 이 항목은 f(X + β) 의 계수로 정의한 뒤 (1)에서 둘이 같음을 보인다."
  - ref: klazar-transcendence-of-e
    loc: "1절 Hilbert's proof and how to make it countable (p.1–2)"
    checked: original
    note: "출처가 정리하는 힐베르트의 증명은 0 부터의 이상적분 ∫x^n e^{−x}dx = n! 과 그 선형성에서 얻는 ∫Σb_jx^j e^{−x}dx = Σb_j·j! 을 쓰고, 점 j 에서는 p_r(y + j) 를 y 의 거듭제곱으로 펼친다(p.2). 정수를 계수로 갖는 다항식과 0 이상인 정수 j 에서 이 식의 오른쪽이 이 항목의 정의의 합이다. 이 항목은 적분을 쓰지 않는다."
  - ref: mathlib4-transcendental-numbers
    loc: "hasDerivAt_cexp_mul_sumIDeriv, P (NumberTheory_Transcendental_Lindemann_AnalyticalPart.lean:31–40, 51–63)"
    checked: original
    note: "형식 증명은 도함수를 모두 더한 다항식을 sumIDeriv 라는 이름으로 쓴다. 이 항목의 (1)의 h 와 같은 다항식이다."
  - ref: afp-transcendental-numbers
    loc: "I 의 정의 (E_Transcendental.thy:157–159)"
    checked: original
    note: "형식 증명은 도함수를 차수까지 더한 합의 0 에서의 값과 u 에서의 값으로 I u 를 정한다. 두 합은 (1)의 H(f; 0) 과 H(f; u) 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항식환 $\mathbb{C}[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속은 [[polynomial-ring|다항식환]], 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값 $f(\beta)$, 계수를 옮긴 다항식 $f^{\sigma}$, $X$를 $X + \beta$로 옮긴 다항식 $f(X + \beta)$는 [[evaluation-homomorphism|대입 준동형]], 형식적 도함수 $f'$는 [[formal-derivative|형식적 도함수]]의 것이다. 합의 기호 $\sum$는 환 $\mathbb{C}$([[complex-field|복소수체]])나 $\mathbb{C}[X]$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 정수배 $q \cdot a$는 [[ring|환]]의 것이다. $k!$은 [[factorial-from-zero|0부터의 계승]], $C(k, i)$는 [[binomial-coefficient|이항계수]]의 것이다.

**되풀이한 형식적 도함수.** $f \in \mathbb{C}[X]$에 대하여 $f^{(0)} = f$로 두고, $0$ 이상인 모든 정수 $j$에서 $f^{(j+1)} = (f^{(j)})'$로 정한다([[recursion-theorem|재귀 정리]]). 해석학에서 함수의 고계 도함수에 쓰는 기호와 같지만, 다항식에 쓰면 이 항목의 것이다.

**에르미트 합.** $f \in \mathbb{C}[X]$이고 $\beta \in \mathbb{C}$라 하자. $b_k = \operatorname{coef}_k(f(X + \beta))$로 두고, $k > N$인 모든 $k$에서 $b_k = 0$인 $0$ 이상인 정수 $N$을 잡아
$$
\mathsf{H}(f; \beta) = \sum_{k=0}^{N} k! \cdot b_k
$$
로 정하고, $f$의 $\beta$에서의 **에르미트 합**(Hermite sum)이라 한다. $N$을 키우면 $0$인 항만 더 붙으므로 이 값은 $N$에 상관없다. 이 이름과 기호는 이 사이트가 붙인 것이다.

다음이 성립한다. 아래에서 $f, g \in \mathbb{C}[X]$이고 $\beta, c \in \mathbb{C}$이며 $k$는 $0$ 이상인 정수이다.

1. (도함수의 합) $0$ 이상인 모든 정수 $j$에서 $j! \cdot \operatorname{coef}_j(f(X + \beta)) = f^{(j)}(\beta)$이다. $m$이 $0$ 이상인 정수이고 $f$가 $0$이거나 차수가 $m$ 이하이면, $\beta$에 상관없는 다항식 $h = \sum_{j=0}^{m} f^{(j)}$에 대하여 모든 $\beta \in \mathbb{C}$에서
   $$
   \mathsf{H}(f; \beta) = h(\beta) = \sum_{j=0}^{m} f^{(j)}(\beta)
   $$
   이다.
2. (합과 상수배) $\mathsf{H}(f + g; \beta) = \mathsf{H}(f; \beta) + \mathsf{H}(g; \beta)$이고 $\mathsf{H}(cf; \beta) = c\,\mathsf{H}(f; \beta)$이다. 따라서 $0$ 이상인 정수 $n$과 $1 \le i \le n$에서 정해진 $c_i \in \mathbb{C}$, $g_i \in \mathbb{C}[X]$에 대하여 $\mathsf{H}\bigl(\sum_{i=1}^{n} c_i g_i; \beta\bigr) = \sum_{i=1}^{n} c_i\,\mathsf{H}(g_i; \beta)$이다. 상수 다항식 $c$에 대하여 $\mathsf{H}(c; \beta) = c$이고, 특히 $\mathsf{H}(0; \beta) = 0$이다.
3. (단항식) $0 \le i \le k$이면 $k! = i! \cdot C(k, i) \cdot (k - i)!$이므로 $\frac{k!}{i!} = C(k, i) \cdot (k - i)!$은 자연수이고
   $$
   \mathsf{H}(X^k; \beta) = \sum_{i=0}^{k} \frac{k!}{i!} \cdot \beta^i
   $$
   이다. 특히 $\mathsf{H}(X^k; 0) = k!$이다.
4. ($0$으로 옮기기) $\mathsf{H}(f; \beta) = \mathsf{H}(f(X + \beta); 0)$이다.
5. (계수가 속한 환) $A$가 $1 \in A$인 $\mathbb{C}$의 [[subring|부분환]]이고 $f \in A[X]$이면 (1)의 $h$는 $A[X]$의 원소이다. 이때 $\beta \in A$이면 $\mathsf{H}(f; \beta) \in A$이다.
6. (자기동형) $E$가 $\mathbb{C}$의 [[subfield|부분체]]이고 $\sigma$가 $E$의 [[automorphism-group-of-extension|자기동형]]이며 $f \in E[X]$, $\beta \in E$이면 $\mathsf{H}(f; \beta) \in E$이고
   $$
   \sigma\bigl(\mathsf{H}(f; \beta)\bigr) = \mathsf{H}(f^{\sigma}; \sigma(\beta))
   $$
   이다.
:::

:::english
The polynomial ring $\mathbb{C}[X]$, the coefficients $\operatorname{coef}_k$, constant polynomials and the reading convention are those of the polynomial ring; the degree $\deg$ is that of the degree of a polynomial; the value $f(\beta)$, the polynomial $f^{\sigma}$ with transported coefficients and the polynomial $f(X + \beta)$ obtained by moving $X$ to $X + \beta$ are those of the evaluation homomorphism; the formal derivative $f'$ is that of formal derivatives. The symbol $\sum$ denotes a finite sum in the ring $\mathbb{C}$ (the field of complex numbers) or $\mathbb{C}[X]$, and the integer multiple $q \cdot a$ is that of rings. $k!$ is the factorial from zero and $C(k, i)$ is the binomial coefficient.

**Iterated formal derivatives.** For $f \in \mathbb{C}[X]$ put $f^{(0)} = f$ and $f^{(j+1)} = (f^{(j)})'$ for every nonnegative integer $j$ (recursion theorem). The symbol is the same as the one used in analysis for higher derivatives of functions, but applied to a polynomial it means the one defined here.

**Hermite sum.** Let $f \in \mathbb{C}[X]$ and $\beta \in \mathbb{C}$. Put $b_k = \operatorname{coef}_k(f(X + \beta))$, take a nonnegative integer $N$ with $b_k = 0$ for all $k > N$, and define
$$
\mathsf{H}(f; \beta) = \sum_{k=0}^{N} k! \cdot b_k ,
$$
the **Hermite sum** of $f$ at $\beta$. Enlarging $N$ only adds terms equal to $0$, so the value does not depend on $N$. The name and the symbol are introduced by this site.

The following hold. Below, $f, g \in \mathbb{C}[X]$, $\beta, c \in \mathbb{C}$, and $k$ is a nonnegative integer.

1. (Sum of derivatives) $j! \cdot \operatorname{coef}_j(f(X + \beta)) = f^{(j)}(\beta)$ for every nonnegative integer $j$. If $m$ is a nonnegative integer and $f$ is $0$ or of degree at most $m$, then the polynomial $h = \sum_{j=0}^{m} f^{(j)}$, which does not depend on $\beta$, satisfies
   $$
   \mathsf{H}(f; \beta) = h(\beta) = \sum_{j=0}^{m} f^{(j)}(\beta)
   $$
   for every $\beta \in \mathbb{C}$.
2. (Sums and constant multiples) $\mathsf{H}(f + g; \beta) = \mathsf{H}(f; \beta) + \mathsf{H}(g; \beta)$ and $\mathsf{H}(cf; \beta) = c\,\mathsf{H}(f; \beta)$. Hence $\mathsf{H}\bigl(\sum_{i=1}^{n} c_i g_i; \beta\bigr) = \sum_{i=1}^{n} c_i\,\mathsf{H}(g_i; \beta)$ for a nonnegative integer $n$ and given $c_i \in \mathbb{C}$, $g_i \in \mathbb{C}[X]$ $(1 \le i \le n)$. For a constant polynomial $c$ we have $\mathsf{H}(c; \beta) = c$, and in particular $\mathsf{H}(0; \beta) = 0$.
3. (Monomials) If $0 \le i \le k$, then $k! = i! \cdot C(k, i) \cdot (k - i)!$, so $\frac{k!}{i!} = C(k, i) \cdot (k - i)!$ is a natural number, and
   $$
   \mathsf{H}(X^k; \beta) = \sum_{i=0}^{k} \frac{k!}{i!} \cdot \beta^i .
   $$
   In particular $\mathsf{H}(X^k; 0) = k!$.
4. (Moving to $0$) $\mathsf{H}(f; \beta) = \mathsf{H}(f(X + \beta); 0)$.
5. (The ring of the coefficients) If $A$ is a subring of $\mathbb{C}$ with $1 \in A$ and $f \in A[X]$, then the polynomial $h$ of (1) belongs to $A[X]$. If moreover $\beta \in A$, then $\mathsf{H}(f; \beta) \in A$.
6. (Automorphisms) If $E$ is a subfield of $\mathbb{C}$, $\sigma$ is an automorphism of $E$, $f \in E[X]$ and $\beta \in E$, then $\mathsf{H}(f; \beta) \in E$ and
   $$
   \sigma\bigl(\mathsf{H}(f; \beta)\bigr) = \mathsf{H}(f^{\sigma}; \sigma(\beta)) .
   $$
:::

## 직관

$f = X^k$에서 (3)의 식을 $k!$로 나누면 $\sum_{i=0}^{k} \beta^i / i!$, 곧 지수함수의 급수를 $k$차에서 끊은 값이 됩니다. 한편 $\mathsf{H}(X^k; 0) = k!$입니다. 그래서 $k$가 크면 $\mathsf{H}(X^k; \beta)$를 $\mathsf{H}(X^k; 0)$으로 나눈 값은 $\exp(\beta)$에 가깝습니다. 에르미트 합은 단항식의 이 식을 상수배와 합으로 모든 다항식에 넓힌 것입니다.

정의를 두 가지로 읽을 수 있다는 것이 쓸모 있습니다. $f(X + \beta)$의 계수로 읽으면 나누어떨어짐이 보입니다. $\beta$가 $f$의 근으로 여러 번 겹치면 낮은 차수의 계수가 모두 $0$이고, 남는 항에는 큰 계승이 붙습니다. 도함수의 합으로 읽으면((1)) $\beta$에 대한 하나의 다항식 $h$의 값이라는 것이 보입니다. 그래서 $f$의 계수가 유리수이면, 유리수 계수 다항식의 근들에서 구한 에르미트 합을 모두 더할 때 대칭다항식의 도구를 쓸 수 있습니다.

(6)에는 지수함수가 없습니다. $\sigma$는 덧셈과 곱셈을 지키는 함수일 뿐이어서 무한급수의 합과 바꿀 수 있다는 보장이 없습니다. 에르미트 합은 유한 합이므로 $\sigma$를 씌운 값을 계산할 수 있습니다.

## 증명

:::idea
(4)는 정의이고, 단항식의 값은 이항정리로 얻는다. (1)은 $X$를 $X + \beta$로 옮기는 것과 형식적 도함수를 구하는 것의 순서를 바꿀 수 있음을 보인 뒤, 상수항에서 $f^{(j)}$의 상수항이 $j! \cdot \operatorname{coef}_j(f)$라는 것을 쓴다. (6)은 $\sigma$가 유한 합과 정수배를 지킨다는 것뿐이다.
:::

:::hint
$k! \cdot \operatorname{coef}_k(f^{(j)}) = (k + j)! \cdot \operatorname{coef}_{k+j}(f)$를 $j$에 대한 귀납법으로 보이고 $k = 0$을 넣는다.
:::

:::proof
"대입의 (n)"은 [[evaluation-homomorphism|대입 준동형]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "도함수의 (n)"은 [[formal-derivative|형식적 도함수]]의 (n)이다. 대입의 (9)의 환 동형사상 $\tau_{\beta} : \mathbb{C}[X] \to \mathbb{C}[X]$, $\tau_{\beta}(u) = u(X + \beta)$를 쓴다. $\tau_{\beta}$는 상수 다항식을 그대로 두고 $X$를 $X + \beta$로 보낸다. $k!$은 자연수이므로([[factorial-from-zero|0부터의 계승]]의 (3)) $k! \cdot b_k$는 정수배이다.

**정의와 (4).** $N \le N'$이면 $k > N$인 항이 $0$이므로 합의 (4)와 (6)의 (iv)에 의해 두 합이 같다. $\tau_0$은 상수와 $X$를 그대로 두므로 대입의 (7)에 의해 항등함수이다. 따라서 $f(X + \beta)$의 $0$에서의 에르미트 합은 $f(X + \beta)$ 자신의 계수로 만든 합이고, 이것이 (4)이다.

**2의 증명.** $\tau_{\beta}$는 환 준동형이고 $\tau_{\beta}(c) = c$이므로 $\tau_{\beta}(f + g) = \tau_{\beta}(f) + \tau_{\beta}(g)$, $\tau_{\beta}(cf) = c\,\tau_{\beta}(f)$이다. 계수는 합을 합으로, 상수배를 상수배로 보내고([[polynomial-ring|다항식환]]의 (2), (3)의 (iii)), 두 다항식 모두에 맞는 $N$을 잡으면 합의 (6), (9)에서 두 등식이 나온다. $n$개의 합은 $n$에 대한 귀납법이다. $n = 0$일 때 필요한 $\mathsf{H}(0; \beta) = 0$은 모든 계수가 $0$이라는 것에서 나온다. $\tau_{\beta}(c) = c$의 계수는 $\operatorname{coef}_0 = c$뿐이므로 $\mathsf{H}(c; \beta) = 0! \cdot c = c$이다.

**3의 증명.** $0 \le i \le k$이면 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (7)의 (ii)에 의해 $k! = i!\,(k - i)!\,C(k, i)$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(k, i)$는 자연수이다. $X^n$의 계수는 $n$차만 $1$이므로 $\tau_0(X^n) = X^n$에서 $\mathsf{H}(X^n; 0) = n!$이다. (4)와 [[binomial-theorem|이항정리]]의 (1), 이 항목의 (2)에 의해
$$
\begin{aligned}
&\mathsf{H}(X^k; \beta) = \mathsf{H}((\beta + X)^k; 0) \\
&\quad = \mathsf{H}\Bigl(\sum_{i=0}^{k} (C(k, i) \cdot \beta^i) X^{k-i};\, 0\Bigr) \\
&\quad = \sum_{i=0}^{k} (C(k, i) \cdot \beta^i)\,(k - i)! \\
&\quad = \sum_{i=0}^{k} \frac{k!}{i!} \cdot \beta^i
\end{aligned}
$$
이다.

**1의 증명.** 먼저 모든 $u \in \mathbb{C}[X]$에서 $\tau_{\beta}(u)' = \tau_{\beta}(u')$이다. 도함수의 (2)와 $\tau_{\beta}$의 성질에 의해 양쪽 모두 $u$에 대하여 합과 상수배를 보존하고, $u$는 $X^k$들의 상수배의 합이므로 $u = X^k$만 보면 된다. $k = 0$이면 양쪽이 $0$이다. $k \ge 1$이면 도함수의 (4)를 $c = -\beta$에 써서 $((X + \beta)^k)' = k \cdot (X + \beta)^{k-1} = \tau_{\beta}(k \cdot X^{k-1}) = \tau_{\beta}((X^k)')$이다. $j$에 대한 [[mathematical-induction|귀납법]]으로 $\tau_{\beta}(f)^{(j)} = \tau_{\beta}(f^{(j)})$이다.

다음으로 모든 $u \in \mathbb{C}[X]$와 $0$ 이상인 모든 정수 $j$, $k$에서
$$
\begin{aligned}
&k! \cdot \operatorname{coef}_k(u^{(j)}) \\
&\quad = (k + j)! \cdot \operatorname{coef}_{k+j}(u)
\end{aligned}
$$
이다. $j = 0$이면 자명하다. $j$에서 성립하면 형식적 도함수의 정의와 $k!\,(k + 1) = (k + 1)!$에 의해
$$
\begin{aligned}
&k! \cdot \operatorname{coef}_k(u^{(j+1)}) \\
&\quad = (k + 1)! \cdot \operatorname{coef}_{k+1}(u^{(j)}) \\
&\quad = (k + 1 + j)! \cdot \operatorname{coef}_{k+1+j}(u)
\end{aligned}
$$
이므로 $j + 1$에서도 성립한다. $u = \tau_{\beta}(f)$, $k = 0$으로 두면
$$
\begin{aligned}
&j! \cdot \operatorname{coef}_j(\tau_{\beta}(f)) \\
&\quad = \operatorname{coef}_0(\tau_{\beta}(f)^{(j)}) \\
&\quad = \operatorname{coef}_0(\tau_{\beta}(f^{(j)}))
\end{aligned}
$$
이다. 다항식 $v$의 상수항은 $v(0)$이므로 대입의 (9)의 (iii)에 의해 마지막 값은 $f^{(j)}(0 + \beta) = f^{(j)}(\beta)$이다. 이것이 첫 등식이다.

$f$가 $0$이거나 차수가 $m$ 이하이면 $\tau_{\beta}(f)$도 그렇다(대입의 (9)의 (ii)). 그러므로 정의에서 $N = m$으로 잡을 수 있고, $\mathsf{H}(f; \beta) = \sum_{j=0}^{m} f^{(j)}(\beta)$이다. 대입의 (2)에 의해 이 합은 $h(\beta)$이다.

**5의 증명.** 도함수의 (7)에 의해 $f \in A[X]$이면 $f' \in A[X]$이고, 귀납법으로 모든 $f^{(j)}$가 $A[X]$에 속한다. $A[X]$는 $\mathbb{C}[X]$의 부분환이므로([[polynomial-ring|다항식환]]의 (7)) $h \in A[X]$이다. $\beta \in A$이면 대입의 (8)에 의해 $h(\beta) \in A$이고 (1)을 쓴다.

**6의 증명.** $E$는 $1 \in E$인 $\mathbb{C}$의 부분환이므로 (5)에 의해 $\mathsf{H}(f; \beta) \in E$이다. $\sigma : E \to E$는 $1$을 $1$로 보내는 환 준동형이므로([[automorphism-group-of-extension|확대의 자기동형군]]의 (2)) 그 계수 사상은 환 준동형 $E[X] \to E[X]$이고 $X$를 $X$로 보낸다(대입의 (3)). $c_k = \operatorname{coef}_k(f)$라 하면 $E[X]$에서 $f(X + \beta) = \sum_k c_k (X + \beta)^k$이므로
$$
\begin{aligned}
&\bigl(f(X + \beta)\bigr)^{\sigma} \\
&\quad = \sum_k \sigma(c_k) (X + \sigma(\beta))^k \\
&\quad = f^{\sigma}(X + \sigma(\beta))
\end{aligned}
$$
이다. 곧 $\sigma(b_k)$는 $f^{\sigma}(X + \sigma(\beta))$의 $k$차 계수이다. 모든 $b_k$가 $E$에 속하므로 합은 $E$에서 계산한 것과 같고(합의 (8)), $\sigma$는 유한 합과 정수배를 지키므로(합의 (7), [[ring-homomorphism|환 준동형]]의 (1)) $\sigma\bigl(\sum_k k! \cdot b_k\bigr) = \sum_k k! \cdot \sigma(b_k) = \mathsf{H}(f^{\sigma}; \sigma(\beta))$이다.
:::

## 예시와 반례

:::example[두 가지로 계산한 이차식의 에르미트 합]
$f = X^2 - 3X + 1$, $\beta = 2$로 둡니다. $f(X + 2) = X^2 + X - 1$이므로 정의에 의해 $\mathsf{H}(f; 2) = 0! \cdot (-1) + 1! \cdot 1 + 2! \cdot 1 = 2$입니다. 도함수로 계산하면 $f' = 2X - 3$, $f^{(2)} = 2$이고 $f(2) + f'(2) + f^{(2)}(2) = -1 + 1 + 2 = 2$입니다. (1)의 다항식은 $h = X^2 - X$이고 $h(2) = 2$입니다. 같은 $h$로 $\mathsf{H}(f; 0) = h(0) = 0$도 얻습니다. 정의로는 $1 - 3 + 2 = 0$입니다.
:::

:::counterexample[곱의 에르미트 합이 에르미트 합의 곱과 다른 예]
$\mathsf{H}(X; 0) = 1! = 1$이지만 $\mathsf{H}(X \cdot X; 0) = 2! = 2$입니다. 에르미트 합은 합과 상수배를 보존하지만((2)) $X$와 $X$의 곱에서 이미 곱을 보존하지 않습니다. 그래서 인수분해된 다항식의 에르미트 합은 인수마다 따로 계산해 곱할 수 없습니다.
:::

## 확인 질문

:::check[$0$ 이상인 정수 $m$에 대하여 $\mathsf{H}((X - \beta)^m; \beta)$는?]
$m!$입니다. $X$를 $X + \beta$로 옮기면 $X^m$이 되므로 (4)와 (3)에 의해 $\mathsf{H}(X^m; 0) = m!$입니다. $\beta$가 무엇이든 같은 값입니다.
:::

:::check[$f$의 계수가 모두 실수인 복소수일 때 $\mathsf{H}(f; \overline{\beta})$와 $\mathsf{H}(f; \beta)$의 관계는?]
서로 켤레입니다. 켤레를 취하는 함수는 $\mathbb{C}$의 자기동형이고([[complex-conjugate|켤레복소수]]의 (6)) $f$의 계수를 그대로 두므로, (6)을 $E = \mathbb{C}$에 쓰면 $\overline{\mathsf{H}(f; \beta)} = \mathsf{H}(f; \overline{\beta})$입니다. 예컨대 $f = X^2$이면 $h = X^2 + 2X + 2$이고 $h(i) = 1 + 2i$, $h(-i) = 1 - 2i$입니다.
:::
