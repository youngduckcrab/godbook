---
title: 야코비의 세제곱 등식
title_en: Jacobi's Identity for the Cube of the Euler Product
aliases: ["야코비의 세제곱 항등식", "(q; q)∞ 의 세제곱", "이중수", "Jacobi's identity", "cube of the Euler function", "dual numbers"]
kind: theorem
field: combinatorics
msc: ["05A30", "11F20", "33D15"]
level: undergrad
summary: "(q; q)∞ 의 세제곱이 삼각수 자리에 홀수를 부호를 바꾸어 가며 놓은 멱급수임을 증명한다. 야코비 삼중곱을 제곱이 0 인 원소를 더한 환, 곧 이중수의 환 위에서 쓰고 그 원소의 계수를 읽는다."
requires: [ring, polynomial-ring, formal-power-series, summable-family-of-power-series, q-shifted-factorial, coefficientwise-limit, ideal, quotient-ring, ring-homomorphism, field, group-homomorphism, jacobi-triple-product]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.3. Jacobi’s triple product identity, Exercise A.3.3.3, p. 552"
    checked: original
    note: "(2)의 등식이 (a), (3)의 등식이 (b)이다. 문제로 낸 것이어서 증명은 적혀 있지 않다. 출처의 이 연습에는 이중수가 나오지 않는다."
  - ref: afp-partitions-and-q-series
    loc: "has_sum_euler_phi_cube_complex, Theta_Functions/Jacobi_Triple_Product.thy:543; powser_euler_phi_cube_complex, 같은 파일:675"
    checked: original
    note: "675 행이 (2)의 등식을 절댓값이 1 보다 작은 복소수 q 의 수렴하는 급수로 적은 것이고, 543 행은 정수 n 전체에 걸쳐 (−1)ⁿ n q^{n(n+1)/2} 을 더한 꼴이다. 537 행의 설명은 삼중곱을 z 에 관하여 미분해 얻는다고 적는다. 이 항목이 이중수의 ε 의 계수를 읽는 것은 이 미분에 해당하는 계산이고, 두 합을 n 과 −n − 1 로 묶는 것은 675 행의 증명과 같다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7 Product Expansions and the Dedekind Eta Function, Corollary 3.28, pp. 23–24"
    checked: original
    note: "(2)를 |q| < 1 인 수렴하는 급수로, 데데킨트 에타 함수의 세제곱의 전개로 적는다. 증명은 삼중곱의 양쪽을 1 − 1/u 로 나누고 u 를 1 로 보내는 것이다. 이 항목이 이중수의 ε 의 계수를 읽는 것이 이 극한에 해당한다. 24쪽은 처음 항들을 −11q¹⁵ 까지 적는다."
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Preamble, p. 1; p(5n+4) is divisible by 5, p. 1"
    checked: original
    note: "(2)를 야코비의 등식이라 부르며 증명 없이 적는다. 이어서 법 5 로 2n + 1 이 0 이 아닌 항의 지수를 5 로 나눈 나머지가 0 과 1 뿐임을 적는데, 예시 '법 $5$에서 살아남는 항'이 같은 계산이다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 3.4, (3.14), p. 14"
    checked: original
    note: "(2)를 야코비의 결과라 하고 증명 없이 적는다. 이것으로 약수의 합 σ₁ 의 다른 점화식을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고, $R[X]$는 [[polynomial-ring|다항식환]], $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한한 집합 위의 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고 $(q; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. 덧셈군의 준동형 $\varphi$로 계수를 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이다.

**이중수.** $I = X^2 R[X]$는 $R[X]$의 주 [[ideal|아이디얼]]이다. [[quotient-ring|몫환]] $\Lambda = R[X]/I$를 $R$ 위의 **이중수의 환**(ring of dual numbers)이라 하고, 그 원소를 이중수라 한다. $r \in R$에 대하여 상수 다항식 $r$의 잉여류 $r + I$를 $\iota(r)$로, $X$의 잉여류 $X + I$를 $\varepsilon$으로 쓴다. $\Lambda$의 원소가 와야 할 자리에 쓴 $R$의 원소 $r$은 $\iota(r)$을 뜻한다. 곧 $a, b \in R$에 대하여 $a + b\varepsilon$은 $\iota(a) + \iota(b)\varepsilon$이다.

1. (이중수의 셈)
   - (i) $\Lambda$는 단위원을 갖는 가환환이고, $\iota : R \to \Lambda$는 $1$을 $1$로 보내는 단사인 [[ring-homomorphism|환 준동형]]이다. $\Lambda$의 모든 원소는 $a, b \in R$인 $a + b\varepsilon$의 꼴로 정확히 한 가지로 쓰인다.
   - (ii) $\varepsilon^2 = 0$이고 $\varepsilon \ne 0$이다. $a, b, c, d \in R$이면
     $$
     \begin{aligned}
     &(a + b\varepsilon) + (c + d\varepsilon) \\
     &\quad = (a + c) + (b + d)\varepsilon, \\
     &(a + b\varepsilon)(c + d\varepsilon) \\
     &\quad = ac + (ad + bc)\varepsilon
     \end{aligned}
     $$
     이다.
   - (iii) $b \in R$이면 $1 + b\varepsilon$은 $\Lambda$의 [[field|가역원]]이고 역원은 $1 - b\varepsilon$이다. 모든 정수 $n$에서 $(1 + b\varepsilon)^n = 1 + nb\varepsilon$이다.
   - (iv) $a + b\varepsilon$에 $a$를 대응시키는 함수 $\pi : \Lambda \to R$은 $1$을 $1$로 보내는 환 준동형이고, $a + b\varepsilon$에 $b$를 대응시키는 함수 $\delta : \Lambda \to R$은 덧셈군의 [[group-homomorphism|군 준동형]]이다. $\pi \circ \iota$는 $R$의 항등함수이고, 모든 $r \in R$에서 $\delta(\iota(r)) = 0$이다. $v \in \Lambda$이고 $r \in R$이면 $\delta(\varepsilon v) = \pi(v)$이고 $\delta(rv) = r\delta(v)$이다.
   - (v) $f \in \Lambda[[{q}]]$이면 $(\varepsilon f)^{\delta} = f^{\pi}$이다.
2. (야코비의 세제곱 등식) $R[[{q}]]$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &(q; q)_{\infty}^3 \\
   &\quad = \sum_{n \ge 0} (-1)^n (2n + 1) \\
   &\qquad\qquad \cdot q^{n(n+1)/2}
   \end{aligned}
   $$
3. (정수 전체에 걸친 꼴) $R[[{q}]]$에서 다음이 성립한다.
   $$
   (q; q)_{\infty}^3 = \sum_{n \in \mathbb{Z}} (4n + 1) q^{n(2n+1)}
   $$

(2)와 (3)의 정수 계수는 $R$의 $1$의 정수배로 읽는다.
:::

:::english
$R$ is a commutative ring with unity $1$ (in the sense of the entry on rings), $R[X]$ is the polynomial ring, and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Sums over infinite sets are sums of summable families of power series, and $(q; q)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol. The power series $f^{\varphi}$ obtained by applying a homomorphism $\varphi$ of additive groups to the coefficients is as in the entry on coefficientwise limits.

**Dual numbers.** $I = X^2 R[X]$ is a principal ideal of $R[X]$. The quotient ring $\Lambda = R[X]/I$ is called the **ring of dual numbers** over $R$, and its elements are called dual numbers. For $r \in R$ write $\iota(r)$ for the class $r + I$ of the constant polynomial $r$, and write $\varepsilon$ for the class $X + I$ of $X$. An element $r$ of $R$ written where an element of $\Lambda$ is expected means $\iota(r)$. Thus for $a, b \in R$, $a + b\varepsilon$ is $\iota(a) + \iota(b)\varepsilon$.

1. (Arithmetic of dual numbers)
   - (i) $\Lambda$ is a commutative ring with unity, and $\iota : R \to \Lambda$ is an injective ring homomorphism taking $1$ to $1$. Every element of $\Lambda$ can be written in exactly one way in the form $a + b\varepsilon$ with $a, b \in R$.
   - (ii) $\varepsilon^2 = 0$ and $\varepsilon \ne 0$. For $a, b, c, d \in R$,
     $$
     \begin{aligned}
     &(a + b\varepsilon) + (c + d\varepsilon) \\
     &\quad = (a + c) + (b + d)\varepsilon, \\
     &(a + b\varepsilon)(c + d\varepsilon) \\
     &\quad = ac + (ad + bc)\varepsilon.
     \end{aligned}
     $$
   - (iii) For $b \in R$, $1 + b\varepsilon$ is a unit of $\Lambda$ with inverse $1 - b\varepsilon$. For every integer $n$, $(1 + b\varepsilon)^n = 1 + nb\varepsilon$.
   - (iv) The function $\pi : \Lambda \to R$ taking $a + b\varepsilon$ to $a$ is a ring homomorphism taking $1$ to $1$, and the function $\delta : \Lambda \to R$ taking $a + b\varepsilon$ to $b$ is a homomorphism of additive groups. $\pi \circ \iota$ is the identity function of $R$, and $\delta(\iota(r)) = 0$ for all $r \in R$. For $v \in \Lambda$ and $r \in R$, $\delta(\varepsilon v) = \pi(v)$ and $\delta(rv) = r\delta(v)$.
   - (v) For $f \in \Lambda[[{q}]]$, $(\varepsilon f)^{\delta} = f^{\pi}$.
2. (Jacobi's identity for the cube) In $R[[{q}]]$,
   $$
   \begin{aligned}
   &(q; q)_{\infty}^3 \\
   &\quad = \sum_{n \ge 0} (-1)^n (2n + 1) \\
   &\qquad\qquad \cdot q^{n(n+1)/2}.
   \end{aligned}
   $$
3. (Form over all integers) In $R[[{q}]]$,
   $$
   (q; q)_{\infty}^3 = \sum_{n \in \mathbb{Z}} (4n + 1) q^{n(2n+1)}.
   $$

The integer coefficients in (2) and (3) are read as integer multiples of $1 \in R$.
:::

## 직관

야코비 삼중곱 $(q; q)_{\infty} (zq; q)_{\infty} (z^{-1}; q)_{\infty}$에 $z = 1$을 넣으면 무한곱이 셋 모이지만, 마지막 곱의 첫 인수 $1 - z^{-1}$이 $0$이 되어 $0 = 0$만 남습니다. 해석학이라면 $1 - z^{-1}$로 나누고 $z$를 $1$로 보내거나, $z$로 미분한 뒤 $1$을 넣을 것입니다.

이중수는 이 일을 극한 없이 합니다. $z = 1 + \varepsilon$을 넣으면 $1 - z^{-1} = 1 - (1 - \varepsilon) = \varepsilon$입니다. $\varepsilon$은 $0$이 아니지만 제곱이 $0$이므로, 나머지 인수에서 $\varepsilon$이 든 부분은 모두 사라지고 $z = 1$일 때의 값만 남습니다. 그 값이 $(q; q)_{\infty}^3$입니다. 오른쪽에서는 $z^n = (1 + \varepsilon)^n = 1 + n\varepsilon$이므로 $\varepsilon$의 계수로 $n$이 나옵니다. $n$이 $z^n$을 $z = 1$에서 미분한 값과 같은 것은 우연이 아니고, 이중수의 곱셈 규칙이 곱의 미분 법칙과 같은 모양이기 때문입니다.

마지막으로 $n$과 $-n - 1$의 지수가 같다는 것을 써서 두 항을 묶으면, 계수 $n$과 $-(-n - 1) = n + 1$이 더해져 홀수 $2n + 1$이 됩니다.

## 증명

:::idea
이중수의 환 위의 멱급수환에서 야코비 삼중곱에 $z = 1 + \varepsilon$을 넣고 $\varepsilon$의 계수를 읽는다.
:::

:::hint
$X^2 R[X]$의 원소는 $0$차와 $1$차 계수가 $0$인 다항식이다. 이것으로 $a + b\varepsilon$ 꼴의 유일성을 얻는다.
:::

:::hint
$(1 - \varepsilon; q)_{\infty}$에서 첫 인수를 떼면 $\varepsilon\, ((1 - \varepsilon)q; q)_{\infty}$이다.
:::

:::proof
**1의 증명.** (i) [[polynomial-ring|다항식환]]의 (4)의 (ii)에 의해 $I$의 원소 $X^2 h$는 $0$차와 $1$차 계수가 $0$이다. 거꾸로 $g \in R[X]$의 $0$차와 $1$차 계수가 $0$이면, $n \ge 0$에서 $\operatorname{coef}_n(h) = \operatorname{coef}_{n+2}(g)$인 다항식 $h$에 대하여 $g = X^2 h \in I$이다. 특히 $1 \notin I$이므로 $I$는 진아이디얼이고, $\Lambda$는 단위원을 갖는 가환환이다([[quotient-ring|몫환]]의 (4)). $\iota$는 $1$을 $1$로 보내는 환 준동형 $R \to R[X]$와 표준 준동형 $R[X] \to \Lambda$의 합성이므로 환 준동형이다.

$g \in R[X]$이고 $a = \operatorname{coef}_0(g)$, $b = \operatorname{coef}_1(g)$이면 $g - (a + bX)$의 $0$차와 $1$차 계수가 $0$이므로 $g + I = (a + bX) + I = a + b\varepsilon$이다. $a + b\varepsilon = c + d\varepsilon$이면 $(a - c) + (b - d)X \in I$이므로 $a = c$이고 $b = d$이다. 특히 $b = d = 0$인 경우에서 $\iota$가 단사임을 안다.

(ii) $\varepsilon^2 = X^2 + I = I$는 $\Lambda$의 $0$이다. $\varepsilon = 0 + 1\varepsilon$이고 $R$에서 $1 \ne 0$이므로 (i)에 의해 $\varepsilon \ne 0$이다. 두 식은 $\Lambda$에서 괄호를 풀고 $bd\varepsilon^2 = 0$을 쓴 것이다.

(iii) (ii)에 의해 $(1 + b\varepsilon)(1 - b\varepsilon) = 1 + (-b + b)\varepsilon = 1$이다. $n \ge 0$이면 $n$에 대한 귀납법을 쓴다. $n = 0$이면 양쪽이 $1$이고, $(1 + nb\varepsilon)(1 + b\varepsilon) = 1 + (n + 1)b\varepsilon$이다. $n < 0$이면 $(1 + b\varepsilon)^n = (1 - b\varepsilon)^{-n} = 1 + (-n)(-b)\varepsilon = 1 + nb\varepsilon$이다.

(iv) (i)에 의해 $\pi$와 $\delta$는 함수로 정해지고, (ii)의 두 식에서 준동형이라는 것이 나온다. $\iota(r) = r + 0\varepsilon$이므로 $\pi(\iota(r)) = r$이고 $\delta(\iota(r)) = 0$이다. $v = a + b\varepsilon$이면 $\varepsilon v = a\varepsilon$이고 $rv = ra + rb\varepsilon$이므로 나머지 두 등식을 얻는다.

(v) 모든 $n \ge 0$에서 $\operatorname{coef}_n(\varepsilon f) = \varepsilon \operatorname{coef}_n(f)$이므로([[formal-power-series|형식적 멱급수환]]의 (4)), (iv)에 의해 $\delta$로 옮긴 계수는 $\pi(\operatorname{coef}_n(f))$이다.

**2의 증명.** $z = 1 + \varepsilon$으로 두면 (1)의 (iii)에 의해 $z$는 $\Lambda$의 가역원이고 $z^{-1} = 1 - \varepsilon$이며 $z^n = 1 + n\varepsilon$이다. [[jacobi-triple-product|야코비 삼중곱]]의 (2)의 첫 등식을 환 $\Lambda$와 이 $z$에 쓰면 $\Lambda[[{q}]]$에서
$$
\begin{aligned}
&(q; q)_{\infty}\, ((1 + \varepsilon)q; q)_{\infty}\, (1 - \varepsilon; q)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} (-1)^n (1 + n\varepsilon) q^{n(n+1)/2}
\end{aligned}
$$
이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해
$$
\begin{aligned}
&(1 - \varepsilon; q)_{\infty} \\
&\quad = \bigl(1 - (1 - \varepsilon)\bigr) ((1 - \varepsilon)q; q)_{\infty} \\
&\quad = \varepsilon\, ((1 - \varepsilon)q; q)_{\infty}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
G &= (q; q)_{\infty}\, ((1 + \varepsilon)q; q)_{\infty} \\
&\quad \cdot ((1 - \varepsilon)q; q)_{\infty}
\end{aligned}
$$
로 두면 왼쪽은 $\varepsilon G$이다. $f$에 $f^{\pi}$를 대응시키는 함수는 환 준동형이고([[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)의 (ii)), $\pi(1 + \varepsilon) = \pi(1 - \varepsilon) = 1$이므로 q-포흐하머 기호의 (7)에 의해 $G^{\pi} = (q; q)_{\infty}^3$이다. 이 등식의 오른쪽의 $(q; q)_{\infty}$는 $R[[{q}]]$에서 정한 것이다. (1)의 (v)에 의해 $(\varepsilon G)^{\delta} = (q; q)_{\infty}^3$이다.

등식의 오른쪽을 $\delta$로 옮기자. $\delta((-1)^n (1 + n\varepsilon)) = (-1)^n n$이므로 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (8)에 의해
$$
(q; q)_{\infty}^3 = \sum_{n \in \mathbb{Z}} (-1)^n n\, q^{n(n+1)/2}
$$
이다. $\mathbb{Z}$를 $n \ge 0$인 것과 $n < 0$인 것으로 나누고, $n$에 $-n - 1$을 대응시키는 전단사로 뒤의 것을 $n \ge 0$에 옮긴다(같은 항목의 (4)와 (3)의 (i)). $(-n - 1)(-n)/2 = n(n+1)/2$이고 $(-1)^{-n-1}(-n - 1) = (-1)^n (n + 1)$이므로
$$
\begin{aligned}
&(q; q)_{\infty}^3 \\
&\quad = \sum_{n \ge 0} (-1)^n \bigl(n + (n + 1)\bigr) \\
&\qquad\qquad \cdot q^{n(n+1)/2}
\end{aligned}
$$
이다((5)의 (i)).

**3의 증명.** (2)의 합을 $n$이 짝수인 것과 홀수인 것으로 나눈다. $n = 2m$($m \ge 0$)이면 항은 $(4m + 1) q^{m(2m+1)}$이다. $n = 2m - 1$($m \ge 1$)이면 항은 $-(4m - 1) q^{(2m-1)m}$이고, $m' = -m$으로 쓰면 $(4m' + 1) q^{m'(2m'+1)}$이다. $m \ge 0$과 $m' \le -1$이 $\mathbb{Z}$를 서로소인 두 부분으로 나누므로 합산 가능한 족의 (4)와 (3)의 (i)에 의해 (3)을 얻는다.
:::

## 예시와 반례

:::example[처음 몇 항]
(2)의 오른쪽은 $1 - 3q + 5q^3 - 7q^6 + 9q^{10} - 11q^{15} + \cdots$입니다. $(q; q)_{\infty} = 1 - q - q^2 + q^5 + \cdots$를 세제곱해 $3$차까지 계산하면 제곱이 $1 - 2q - q^2 + 2q^3 + \cdots$이고, 여기에 $1 - q - q^2$을 곱한 것은 $1 - 3q + 0q^2 + 5q^3 + \cdots$입니다.
:::

:::example[법 $5$에서 살아남는 항]
$R = \mathbb{Z}_5$로 두면 $2n + 1$이 $5$의 배수인 항, 곧 $n$을 $5$로 나눈 나머지가 $2$인 항이 사라집니다. $5q^3$과 $-15q^{28}$이 그런 항입니다. 남는 항의 지수 $n(n+1)/2$을 $5$로 나눈 나머지는 $n$을 $5$로 나눈 나머지가 $0, 1, 3, 4$일 때 차례로 $0, 1, 1, 0$입니다.
:::

:::counterexample[$\mathbb{Z}$에서 바로 넣은 $z$]
$\Lambda$로 가지 않고 $R = \mathbb{Z}$에서 야코비 삼중곱의 (2)를 쓰면 가역원은 $1$과 $-1$뿐입니다. $z = 1$이면 $0 = 0$이고, $z = -1$이면 $2(q; q)_{\infty} (-q; q)_{\infty}^2 = \sum_{n \in \mathbb{Z}} q^{n(n+1)/2}$이어서 세제곱이 나오지 않습니다.
:::

:::counterexample[체가 아닌 환 $\Lambda$]
$R$이 체여도 $\Lambda$는 정역이 아닙니다. $\varepsilon \ne 0$이지만 $\varepsilon \cdot \varepsilon = 0$이기 때문입니다. 그래서 $\varepsilon G = \varepsilon H$에서 $G = H$를 얻을 수는 없고, 증명에서도 $\varepsilon$을 지우지 않고 $\pi$로 옮긴 값만 비교했습니다. 예를 들어 $\varepsilon(1 + \varepsilon) = \varepsilon$이지만 $1 + \varepsilon \ne 1$입니다.
:::

## 확인 질문

:::check[$(1 + \varepsilon)^4 - (1 + \varepsilon)^{-4}$은 얼마인가?]
(1)의 (iii)에 의해 $(1 + 4\varepsilon) - (1 - 4\varepsilon) = 8\varepsilon$입니다.
:::

:::check[(2)에서 $q^{21}$과 $q^{22}$의 계수는 얼마인가?]
$21 = 6 \cdot 7 / 2$이므로 $n = 6$이고 계수는 $(-1)^6 \cdot 13 = 13$입니다. $22$는 $n(n+1)/2$ 꼴이 아니므로($21$ 다음은 $28$입니다) 계수는 $0$입니다.
:::
