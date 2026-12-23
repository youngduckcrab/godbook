---
title: 바이어슈트라스 기본 인수
title_en: Weierstrass Elementary Factors
aliases: [기본 인수, 바이어슈트라스 인수, elementary factor, Weierstrass elementary factor]
kind: definition
field: complex-analysis
msc: ["30D20", "30D15"]
level: undergrad
summary: "1 에서 빼기 z 에 지수함수를 곱해, 영점은 1 하나로 두고 0 가까이에서는 값이 1 에 아주 가깝게 만든 정함수들이다. 닫힌 단위원판 위에서 m번째 기본 인수와 1 의 차이는 z 의 절댓값의 m + 1 제곱 이하이다."
requires: [complex-number, complex-field, power-of-a-complex-number, modulus-of-complex-number, complex-finite-sum, complex-derivative, complex-derivative-rules, complex-exponential-function, derivative-of-complex-exponential, addition-law-of-complex-exponential, zeros-of-holomorphic-functions, derivative-of-complex-valued-function, primitive-and-path-integral, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, monotonicity-of-the-integral, exponential-function, logarithm-near-one]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.2.1 소절, Definition 8.2.1, Lemma 8.2.2, Lemma 8.2.3, p.200; 8.2.2 소절, p.203"
    checked: original
    note: "정의는 출처 Definition 8.2.1, (3)의 부등식은 Lemma 8.2.3, (2)의 도함수는 그 증명 안의 계산이다. 출처는 Lemma 8.2.2(도함수가 0 에서 모두 0 이상이면 닫힌 단위원판에서 절댓값이 1 에서의 값 이하이다)를 (1 - E_m(z))/z^{m+1} 에 써서 어림을 얻고, 이 항목은 도함수를 0 부터 z 까지의 선분에서 적분해 얻는다. 출처는 1 과 E_m(z) 의 차이를 1 - E_m(z) 로 쓴다. 출처는 정의 뒤에 E_m(z/a) 가 a 에서 위수 1 인 영점을 갖는다고 적고, p.203 에서 사인의 곱을 묶을 때 E_1(z/n) 과 E_1(-z/n) 을 곱해 1 - z^2/n^2 을 얻는다. 뒤의 것이 확인 질문 '$\\mathsf{E}_1(z/n)$과 $\\mathsf{E}_1(-z/n)$을 곱하면 무엇이 되는가?'의 계산이다."
  - ref: isabelle-hol-complex-analysis
    loc: "Weierstrass_Factorization.thy: definition weierstrass_factor, 16–17행; lemma zorder_weierstrass_factor, 40–44행; lemma weierstrass_factor_bound, 75–146행"
    checked: original
    note: "같은 정의와 영점 1 의 중복도가 있다. 어림은 |z| ≤ 1/2 에서 3|z|^{n+1} 이하라는 꼴이어서 이 항목의 (3)보다 약하고, 로그의 급수로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]], 절댓값은 [[modulus-of-complex-number]], 유한 합과 빈 합 $0$은 [[complex-finite-sum]]의 것이다. $\exp$는 [[complex-exponential-function|복소 지수함수]]이고, 정함수와 도함수는 [[complex-derivative|복소 미분]], 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다.

**바이어슈트라스 기본 인수.** $m$이 $0$ 이상인 정수일 때, 복소수 $z$에서의 값이
$$
\mathsf{E}_m(z) = (1 - z) \exp\Bigl( \sum_{k=1}^{m} \frac{z^k}{k} \Bigr)
$$
인 함수 $\mathsf{E}_m : \mathbb{C} \to \mathbb{C}$를 $m$번째 **바이어슈트라스 기본 인수**(Weierstrass elementary factor)라 한다. $m = 0$이면 합은 빈 합이므로 $\mathsf{E}_0(z) = 1 - z$이다. 글자 $\mathsf{E}$에는 늘 아래첨자를 붙인다.

다음이 성립한다. 아래에서 $m$은 $0$ 이상인 정수이다.

1. (영점) $\mathsf{E}_m$은 정함수이고 $\mathsf{E}_m(0) = 1$이다. $\mathsf{E}_m(z) = 0$인 것은 정확히 $z = 1$일 때이고, 영점 $1$의 중복도는 $1$이다.
2. (도함수) 모든 복소수 $z$에서
   $$
   \mathsf{E}_m'(z) = -z^m \exp\Bigl( \sum_{k=1}^{m} \frac{z^k}{k} \Bigr)
   $$
   이다.
3. (**$1$과의 차이**) $|z| \le 1$이면
   $$
   |\mathsf{E}_m(z) - 1| \le |z|^{m+1}
   $$
   이다.
4. (영점을 $a$로 옮긴 꼴) $a$가 $0$이 아닌 복소수이면, $z$에서의 값이 $\mathsf{E}_m(z/a)$인 함수는 정함수이고 $0$에서의 값이 $1$이며, 영점은 $a$ 하나이고 그 중복도는 $1$이다. $|z| \le |a|$이면 $|\mathsf{E}_m(z/a) - 1| \le (|z|/|a|)^{m+1}$이다. 이 함수를 $f$라 하면 $a$가 아닌 모든 복소수 $z$에서
   $$
   \frac{f'(z)}{f(z)} = \frac{(z/a)^m}{z - a}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, powers those of the entry on powers of a complex number, absolute values those of the entry on the modulus, and finite sums and the empty sum $0$ those of the entry on finite sums of complex numbers. $\exp$ is the complex exponential function. Entire functions and derivatives are those of the entry on the complex derivative, and zeros and their multiplicities those of the entry on zeros of holomorphic functions.

**Weierstrass elementary factors.** For an integer $m$ at least $0$, the function $\mathsf{E}_m : \mathbb{C} \to \mathbb{C}$ whose value at a complex number $z$ is
$$
\mathsf{E}_m(z) = (1 - z) \exp\Bigl( \sum_{k=1}^{m} \frac{z^k}{k} \Bigr)
$$
is called the $m$th **Weierstrass elementary factor**. For $m = 0$ the sum is empty, so $\mathsf{E}_0(z) = 1 - z$. The letter $\mathsf{E}$ always carries a subscript.

The following hold, where $m$ is an integer at least $0$.

1. (Zeros) $\mathsf{E}_m$ is an entire function and $\mathsf{E}_m(0) = 1$. We have $\mathsf{E}_m(z) = 0$ if and only if $z = 1$, and the zero $1$ has multiplicity $1$.
2. (Derivative) For every complex number $z$,
   $$
   \mathsf{E}_m'(z) = -z^m \exp\Bigl( \sum_{k=1}^{m} \frac{z^k}{k} \Bigr).
   $$
3. (**Distance from $1$**) If $|z| \le 1$, then
   $$
   |\mathsf{E}_m(z) - 1| \le |z|^{m+1}.
   $$
4. (Moving the zero to $a$) If $a$ is a nonzero complex number, then the function whose value at $z$ is $\mathsf{E}_m(z/a)$ is an entire function with value $1$ at $0$; its only zero is $a$, and the multiplicity of that zero is $1$. If $|z| \le |a|$, then $|\mathsf{E}_m(z/a) - 1| \le (|z|/|a|)^{m+1}$. Writing $f$ for this function, for every complex number $z$ other than $a$ we have
   $$
   \frac{f'(z)}{f(z)} = \frac{(z/a)^m}{z - a}.
   $$
:::

## 직관

정해진 점 $a_1, a_2, \dots$에서 $0$이 되는 정함수를 만들려면 $1 - z/a_n$을 모두 곱하고 싶어집니다. 그런데 $a_n = n$이면 $1$에서 벗어난 양이 $z/n$이고, 그 절댓값의 급수는 발산합니다. 인수를 $1$에 더 가깝게 고쳐야 합니다.

$|z| < 1$에서 $1 - z$의 역수는 $z + z^2/2 + z^3/3 + \cdots$의 지수함수입니다([[logarithm-near-one|1 근처의 로그]]의 (3)). 그래서 이 급수를 $m$번째 항까지만 잘라 지수함수에 넣고 $1 - z$에 곱하면 거의 $1$이 됩니다. 지수함수는 $0$이 되지 않으므로 영점은 새로 생기지도 없어지지도 않습니다. $m$을 키울수록 $|z| < 1$인 점에서 $1$과의 차이를 누르는 수 $|z|^{m+1}$도 작아집니다.

(3)의 부등식은 닫힌 단위원판 전체에서 상수 없이 성립합니다. $z = 1$에서 양변이 모두 $1$이므로 오른쪽에 $1$보다 작은 상수를 곱한 꼴로는 바꿀 수 없습니다.

## 증명

$q(z) = \sum_{k=1}^{m} z^k/k$로 둡니다. $m = 0$이면 $q$는 영함수입니다. "법칙 (n)"은 [[complex-derivative-rules|복소 미분의 법칙]]의 번호입니다.

:::idea
도함수를 계산하면 거의 모든 항이 지워지고 $-z^m \exp(q(z))$만 남는다. 이것을 $0$에서 $z$까지의 선분에서 적분하고 절댓값을 안으로 넣으면, $z$가 $1$인 경우의 같은 적분과 견줄 수 있다. 그 값이 $1$이다.
:::

:::hint
실수 $t \in [0, 1]$에서 $\Psi(t) = 1 - \mathsf{E}_m(t)$를 생각해 보세요. $\Psi(0) = 0$, $\Psi(1) = 1$입니다.
:::

:::proof
**1의 증명.** $q$는 복소 다항함수이므로 정함수이고(법칙 (4)의 (iii)), $\exp$는 정함수이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) 법칙 (2), (5)에 의해 $\mathsf{E}_m$은 정함수이다. $q(0) = 0$이고 $\exp(0) = 1$이므로 $\mathsf{E}_m(0) = 1$이다. $\exp$의 값은 $0$이 아니므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)) $\mathsf{E}_m(z) = 0$인 것은 정확히 $z = 1$일 때이다. $g(z) = -\exp(q(z))$는 정함수이고 $\mathsf{E}_m(z) = (z - 1)g(z)$, $g(1) \ne 0$이므로 영점 $1$의 중복도는 $1$이다.

**2의 증명.** 법칙 (4)의 (iii)에 의해 $q'(z) = \sum_{k=0}^{m-1} z^k$이고($m = 0$이면 빈 합 $0$이다), [[complex-finite-sum]]의 (9)에 의해 $(1 - z)q'(z) = 1 - z^m$이다. 이것은 $m = 0$에서도 맞는다. 법칙 (2), (5)에 의해
$$
\begin{aligned}
&\mathsf{E}_m'(z) \\
&\quad = \bigl( -1 + (1 - z)q'(z) \bigr) \exp(q(z)) \\
&\quad = -z^m \exp(q(z))
\end{aligned}
$$
이다.

**3의 증명.** $|z| \le 1$이라 하자. $t \in [0, 1]$에서 $\varphi(t) = 1 - \mathsf{E}_m(tz)$로 둔다. 다음을 보인다.

- (가) $\varphi$는 연속미분가능하고 $\varphi'(t) = z^{m+1} t^m \exp(q(tz))$이다.
- (나) $\ell(t) = \sum_{k=1}^{m} t^k/k$로 두면 $|\exp(q(tz))| \le \exp(\ell(t))$이다. 오른쪽은 실수의 지수함수([[exponential-function]])이다.
- (다) $\int_0^1 t^m \exp(\ell(t))\,dt = 1$이다.

(가) $T(w) = 1 - \mathsf{E}_m(w)$로 두면 (2)에 의해 $T$는 정함수이고 $T'(w) = w^m \exp(q(w))$이다. $t$에서의 값이 $tz$인 함수 $[0, 1] \to \mathbb{C}$의 도함수는 값이 $z$인 상수함수이므로([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (9)), 경로를 따른 연쇄법칙([[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1))에 의해 $\varphi$는 미분가능하고 $\varphi'(t) = T'(tz)\,z = z^{m+1} t^m \exp(q(tz))$이다. $\varphi'$은 연속함수의 합성과 곱이어서 연속이므로 $\varphi$는 연속미분가능하다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (1)).

(나) [[complex-exponential-function|복소 지수함수]]의 (1)에 의해 $|\exp(q(tz))| \le \exp(|q(tz)|)$이고, [[complex-finite-sum]]의 (7)과 $|z| \le 1$에 의해 $|q(tz)| \le \sum_{k=1}^{m} t^k|z|^k/k \le \ell(t)$이다. 실수의 $\exp$는 순증가이다.

(다) (가)를 $z = 1$에 쓰면 $1 - \mathsf{E}_m(t)$의 도함수는 $t^m \exp(q(t))$이고, $q(\iota(t)) = \iota(\ell(t))$이므로 이것은 실수인 복소수 $t^m \exp(\ell(t))$이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해 적분은 $\bigl(1 - \mathsf{E}_m(1)\bigr) - \bigl(1 - \mathsf{E}_m(0)\bigr) = 1$이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해 이것은 실함수의 적분으로 읽은 값과 같다.

이제 같은 정리, [[monotonicity-of-the-integral]]의 (3), [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)에 의해
$$
\begin{aligned}
&|1 - \mathsf{E}_m(z)| = |\varphi(1) - \varphi(0)| \\
&\quad = \Bigl| \int_0^1 \varphi' \Bigr| \le \int_0^1 |\varphi'| \\
&\quad \le |z|^{m+1} \int_0^1 t^m \exp(\ell(t))\,dt \\
&\quad = |z|^{m+1}
\end{aligned}
$$
이다.

**4의 증명.** $z$에서의 값이 $z/a$인 함수는 정함수이고 도함수는 값이 $1/a$인 상수함수이다([[complex-derivative|복소 미분]]의 (5)). 법칙 (5)에 의해 $\mathsf{E}_m(z/a)$는 정함수이고, $0$에서의 값은 $1$이며, $0$이 되는 것은 정확히 $z = a$일 때이다. 그 점에서의 미분계수는 $\mathsf{E}_m'(1)/a$이고 (2)에 의해 $0$이 아니므로 중복도는 $1$이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)). $|z| \le |a|$이면 $|z/a| \le 1$이므로 (3)에서 부등식이 나온다. $z \ne a$이면 (2)에 의해
$$
\begin{aligned}
\frac{f'(z)}{f(z)} &= \frac{1}{a} \cdot \frac{-(z/a)^m}{1 - z/a} \\
&= \frac{(z/a)^m}{z - a}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$1/2$에서의 값]
$\mathsf{E}_0(1/2) = 1/2$, $\mathsf{E}_1(1/2) = \tfrac12 \exp(1/2)$, $\mathsf{E}_2(1/2) = \tfrac12 \exp(5/8)$입니다. 소수로 어림하면 차례로 $0.5$, $0.824$, $0.934$이고, $1$과의 차이는 $0.5$, $0.176$, $0.066$입니다. (3)의 한계는 $1/2$, $1/4$, $1/8$이므로 모두 그 안에 있습니다. $m = 0$이면 $|\mathsf{E}_0(z) - 1| = |z|$이어서 모든 $z$에서 (3)의 양변이 같습니다.
:::

:::counterexample[닫힌 단위원판 밖의 $z = 2$]
$|z| \le 1$이라는 조건은 뺄 수 없습니다. $z = 2$, $m = 1$이면 $\mathsf{E}_1(2) = -\exp(2)$이므로 $|\mathsf{E}_1(2) - 1| = 1 + \exp(2) > 8$이고, $|z|^{m+1} = 4$보다 큽니다. 증명에서 이 조건은 (나)의 $|q(tz)| \le \ell(t)$에 쓰였습니다.
:::

## 확인 질문

:::check[$\mathsf{E}_1(z/n)$과 $\mathsf{E}_1(-z/n)$을 곱하면 무엇이 되는가?]
$(1 - z/n)\exp(z/n) \cdot (1 + z/n)\exp(-z/n) = 1 - z^2/n^2$입니다. 지수함수의 두 인수가 서로 지워집니다. 따로 곱할 때는 지수함수가 필요하지만 $n$과 $-n$을 짝지으면 필요 없습니다.
:::

:::check[$z = 1$에서 $m$이 커져도 $\mathsf{E}_m(1) = 0$이다. 이것은 $m$을 키우면 $1$에 가까워진다는 말과 어긋나지 않는가?]
어긋나지 않습니다. $|z| < 1$인 $z$를 고정하면 $|z|^{m+1}$이 $0$으로 가므로 $\mathsf{E}_m(z)$는 $1$로 수렴합니다. $z = 1$에서는 (3)의 오른쪽이 늘 $1$이어서 아무것도 작아지지 않습니다. $|z|$가 $1$에 가까울수록 $|z|^{m+1}$은 천천히 작아집니다.
:::
