---
title: 소수를 법으로 한 멱급수의 거듭제곱
title_en: Powers of Power Series Modulo a Prime
aliases: ["멱급수의 합동", "법 ℓ 로 본 멱급수", "congruence of power series", "f(q)^ℓ ≡ f(q^ℓ) (mod ℓ)", "freshman's dream for power series"]
kind: proposition
field: number-theory
msc: ["11P83", "13F25", "05A17"]
level: undergrad
summary: "정수 계수 멱급수의 합동을 계수마다의 합동으로 정하고, 소수 ℓ 을 법으로 하면 f(q) 의 ℓ제곱이 f(q^ℓ) 과 합동임을 증명한다. 지수를 나머지에 따라 가르는 연산을 정하여, 분할의 개수의 합동식을 무한곱의 거듭제곱의 계수에 관한 합동식으로 바꾼다."
requires: [prime-number, congruence-modulo-n, integers-modulo-n, ring, ring-homomorphism, field, ring-examples, characteristic-of-a-ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-of-finite-sums, frobenius-map, evaluation-homomorphism, polynomial-ring, formal-power-series, invertible-formal-power-series, coefficientwise-limit, rescaling-substitution-of-power-series, q-shifted-factorial, partition-generating-function]
proof: full
sources:
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Preamble, p. 1"
    checked: original
    note: "(3)의 합동식을 모든 소수와 모든 다항식이나 형식적 멱급수에 대하여 적고, 이항정리와 페르마의 작은 정리에서 나온다고 한다. 특히 E(q) 에 쓴 꼴이 이 항목 (3)의 둘째 등식이다(출처의 E(q) 는 (q; q)∞ 이다)."
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "p(5n+4) is divisible by 5, pp. 1–2"
    checked: original
    note: "지수가 법 5 로 i 와 합동인 항만 모은 급수를 J_i 로 쓴다. (4)의 나머지 r 부분은 이것을 아무 법과 아무 멱급수에서 정한 것이다."
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Extending Hirschhorn’s Method, pp. 4–5"
    checked: original
    note: "(5)와 (6)에 해당하는 생각을 소수 ℓ 에서 일반적으로 적는다. E(q) 의 −a 제곱의 분모와 분자에 E(q) 의 αℓ − a 제곱을 곱해 분모를 법 ℓ 로 E(q^ℓ) 의 거듭제곱으로 바꾸고, 분자를 J_i 들로 전개해 지수가 r 과 합동인 부분만 본다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m \ge 2$는 정수이고, 정수의 합동 $a \equiv b \pmod m$은 [[congruence-modulo-n|합동]]의 것이다. $R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, 형식적 멱급수환 $R[[{q}]]$와 계수 $\operatorname{coef}_n$은 [[formal-power-series|형식적 멱급수환]]의 것(부정원을 $q$로 쓴다), 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것, $f(q^k)$는 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 것이다. $\rho : \mathbb{Z} \to \mathbb{Z}_m$은 정수 $a$에 $[a]$를 대응시키는 [[ring-homomorphism|환 준동형]]이다([[evaluation-homomorphism|대입 준동형]]의 (10)). $(q; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]]이다.

**멱급수의 합동.** $f, g \in \mathbb{Z}[[{q}]]$에 대하여, $0$ 이상인 모든 정수 $n$에서 $\operatorname{coef}_n(f) \equiv \operatorname{coef}_n(g) \pmod m$일 때 $f \equiv g \pmod m$으로 쓴다.

**나머지로 가른 부분.** $m$이 자연수이고 $r$이 정수라 하자. $f \in R[[{q}]]$에 대하여 $f_{\langle r \rangle}$를, $n \ge 0$에서 $n \equiv r \pmod m$이면 $n$차 계수가 $\operatorname{coef}_n(f)$이고 아니면 $0$인 형식적 멱급수로 정한다. 이것을 $f$의 법 $m$에 대한 **나머지 $r$ 부분**이라 한다. 법 $m$은 기호에 적지 않고 쓸 때마다 밝힌다.

다음이 성립한다. (1), (2)에서 $f, g, f_1, g_1 \in \mathbb{Z}[[{q}]]$이다.

1. (줄여서 비교하기) $f \equiv g \pmod m$인 것은 정확히 $\mathbb{Z}_m[[{q}]]$에서 $f^{\rho} = g^{\rho}$일 때이다.
2. (합동과 계산) $f \equiv f_1 \pmod m$이고 $g \equiv g_1 \pmod m$이라 하자.
   - (i) $f + g \equiv f_1 + g_1$, $f - g \equiv f_1 - g_1$, $fg \equiv f_1 g_1 \pmod m$이고, $k \ge 0$이면 $f^k \equiv f_1^k \pmod m$이다.
   - (ii) $k \ge 1$이면 $f(q^k) \equiv f_1(q^k) \pmod m$이다.
   - (iii) $f$와 $f_1$의 상수항이 각각 $1$이나 $-1$이면 둘은 가역이고 $f^{-1} \equiv f_1^{-1} \pmod m$이다.
3. (소수 제곱) $\ell$이 [[prime-number|소수]]이고 $f \in \mathbb{Z}[[{q}]]$이면
   $$
   f^{\ell} \equiv f(q^{\ell}) \pmod{\ell}
   $$
   이다. $\mathbb{Z}_{\ell}[[{q}]]$의 원소 $F$에서는 등식 $F^{\ell} = F(q^{\ell})$이 성립한다. 특히 $(q; q)_{\infty}^{\ell} \equiv (q^{\ell}; q^{\ell})_{\infty} \pmod{\ell}$이다.
4. (나머지로 가르기) $m$이 자연수이고, 나머지 부분은 모두 법 $m$에 대한 것이라 하자. $f, h \in R[[{q}]]$이고 $r$은 정수이다.
   - (i) $r \equiv r' \pmod m$이면 $f_{\langle r \rangle} = f_{\langle r' \rangle}$이다. $f = \sum_{s=0}^{m-1} f_{\langle s \rangle}$이고, $f$에 $f_{\langle r \rangle}$를 대응시키는 함수는 덧셈을 지킨다.
   - (ii) $d \ge 0$인 정수에 대하여, $\{0, 1, \dots, m - 1\}$의 원소의 길이 $d$인 열 $(s_1, \dots, s_d)$ 가운데 $s_1 + \cdots + s_d \equiv r \pmod m$인 것 전체의 집합을 $\Sigma_r$라 하면
     $$
     \begin{aligned}
     &(f^d)_{\langle r \rangle} \\
     &\quad = \sum_{(s_1, \dots, s_d) \in \Sigma_r} f_{\langle s_1 \rangle} \cdots f_{\langle s_d \rangle}
     \end{aligned}
     $$
     이다.
   - (iii) $\bigl( f \cdot h(q^m) \bigr)_{\langle r \rangle} = f_{\langle r \rangle} \cdot h(q^m)$이다.
5. (거듭제곱을 곱해도 바뀌지 않는 성질) $\ell$이 소수이고 $r$이 정수, $f, h \in \mathbb{Z}[[{q}]]$이며 $h$의 상수항이 $1$이나 $-1$이라 하자. $n \equiv r \pmod{\ell}$인 모든 정수 $n \ge 0$에서 $\ell \mid \operatorname{coef}_n(f)$인 것은 정확히, 그런 모든 $n$에서 $\ell \mid \operatorname{coef}_n(f h^{\ell})$일 때이다.
6. (분할의 개수) $\ell$이 소수이고 $r$이 정수, $k \ge 1$인 정수라 하자. $n \equiv r \pmod{\ell}$인 모든 정수 $n \ge 0$에서 $\ell \mid \operatorname{pt}(n)$인 것은 정확히, 그런 모든 $n$에서 $\ell$이 $(q; q)_{\infty}^{\ell k - 1}$의 $n$차 계수를 나눌 때이다.
:::

:::english
Let $m \ge 2$ be an integer; the congruence $a \equiv b \pmod m$ of integers is as in the entry on congruence. $R$ is a commutative ring with unity (in the sense of the entry on rings); the ring $R[[{q}]]$ of formal power series and the coefficients $\operatorname{coef}_n$ are as in the entry on formal power series (with the indeterminate written $q$), the transported series $f^{\varphi}$ is as in the entry on coefficientwise limits, and $f(q^k)$ is as in the entry on substituting $cq^k$ for $q$. $\rho : \mathbb{Z} \to \mathbb{Z}_m$ is the ring homomorphism sending an integer $a$ to $[a]$ ((10) of the entry on the evaluation homomorphism). $(q; q)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol, and $\operatorname{pt}(n)$ is the number of partitions of $n$.

**Congruence of power series.** For $f, g \in \mathbb{Z}[[{q}]]$ we write $f \equiv g \pmod m$ if $\operatorname{coef}_n(f) \equiv \operatorname{coef}_n(g) \pmod m$ for every integer $n \ge 0$.

**Parts sorted by remainders.** Let $m$ be a positive integer and $r$ an integer. For $f \in R[[{q}]]$ let $f_{\langle r \rangle}$ be the formal power series whose $n$th coefficient, for $n \ge 0$, is $\operatorname{coef}_n(f)$ if $n \equiv r \pmod m$ and $0$ otherwise. It is called the **remainder-$r$ part** of $f$ with respect to the modulus $m$. The modulus $m$ is not written in the symbol and is stated at each use.

The following hold. In (1) and (2), $f, g, f_1, g_1 \in \mathbb{Z}[[{q}]]$.

1. (Comparing after reduction) $f \equiv g \pmod m$ if and only if $f^{\rho} = g^{\rho}$ in $\mathbb{Z}_m[[{q}]]$.
2. (Congruence and arithmetic) Let $f \equiv f_1 \pmod m$ and $g \equiv g_1 \pmod m$.
   - (i) $f + g \equiv f_1 + g_1$, $f - g \equiv f_1 - g_1$, $fg \equiv f_1 g_1 \pmod m$, and $f^k \equiv f_1^k \pmod m$ for $k \ge 0$.
   - (ii) $f(q^k) \equiv f_1(q^k) \pmod m$ for $k \ge 1$.
   - (iii) If the constant terms of $f$ and $f_1$ are each $1$ or $-1$, then both are invertible and $f^{-1} \equiv f_1^{-1} \pmod m$.
3. (Prime powers) If $\ell$ is a prime and $f \in \mathbb{Z}[[{q}]]$, then
   $$
   f^{\ell} \equiv f(q^{\ell}) \pmod{\ell}.
   $$
   For an element $F$ of $\mathbb{Z}_{\ell}[[{q}]]$ the equality $F^{\ell} = F(q^{\ell})$ holds. In particular $(q; q)_{\infty}^{\ell} \equiv (q^{\ell}; q^{\ell})_{\infty} \pmod{\ell}$.
4. (Sorting by remainders) Let $m$ be a positive integer, and let all remainder parts be with respect to the modulus $m$. Let $f, h \in R[[{q}]]$ and let $r$ be an integer.
   - (i) If $r \equiv r' \pmod m$, then $f_{\langle r \rangle} = f_{\langle r' \rangle}$. We have $f = \sum_{s=0}^{m-1} f_{\langle s \rangle}$, and the function sending $f$ to $f_{\langle r \rangle}$ preserves addition.
   - (ii) For an integer $d \ge 0$ let $\Sigma_r$ be the set of all sequences $(s_1, \dots, s_d)$ of length $d$ of elements of $\{0, 1, \dots, m - 1\}$ with $s_1 + \cdots + s_d \equiv r \pmod m$. Then
     $$
     \begin{aligned}
     &(f^d)_{\langle r \rangle} \\
     &\quad = \sum_{(s_1, \dots, s_d) \in \Sigma_r} f_{\langle s_1 \rangle} \cdots f_{\langle s_d \rangle}.
     \end{aligned}
     $$
   - (iii) $\bigl( f \cdot h(q^m) \bigr)_{\langle r \rangle} = f_{\langle r \rangle} \cdot h(q^m)$.
5. (A property unchanged by multiplying by such a power) Let $\ell$ be a prime, $r$ an integer, and $f, h \in \mathbb{Z}[[{q}]]$, where the constant term of $h$ is $1$ or $-1$. Then $\ell \mid \operatorname{coef}_n(f)$ for all integers $n \ge 0$ with $n \equiv r \pmod{\ell}$ if and only if $\ell \mid \operatorname{coef}_n(f h^{\ell})$ for all such $n$.
6. (Numbers of partitions) Let $\ell$ be a prime, $r$ an integer and $k \ge 1$ an integer. Then $\ell \mid \operatorname{pt}(n)$ for all integers $n \ge 0$ with $n \equiv r \pmod{\ell}$ if and only if, for all such $n$, $\ell$ divides the $n$th coefficient of $(q; q)_{\infty}^{\ell k - 1}$.
:::

## 직관

$(1 + q)^5 = 1 + 5q + 10q^2 + 10q^3 + 5q^4 + q^5$에서 가운데 계수는 모두 $5$의 배수입니다. 그래서 법 $5$로 보면 $1 + q^5$만 남습니다. 항이 더 많아도, 계수가 $1$이 아니어도 같은 일이 일어납니다. 계수 $a$에는 $a^{\ell} \equiv a \pmod{\ell}$을 쓰면 됩니다. 이것이 (3)입니다.

(3)이 쓸모 있는 까닭은 $f(q^{\ell})$의 지수가 모두 $\ell$의 배수라는 데에 있습니다. $\ell$의 배수를 더해도 지수를 $\ell$로 나눈 나머지는 바뀌지 않습니다. 그러므로 $f$의 계수를 나머지에 따라 $\ell$개의 묶음으로 나누어 놓으면, $h(q^{\ell})$을 곱하는 일은 묶음마다 따로 일어납니다. 어떤 묶음이 법 $\ell$로 모두 $0$이었다면 곱한 뒤에도 $0$이고, $h$가 가역이면 거꾸로도 마찬가지입니다.

분할의 생성함수 $\frac{1}{(q; q)_{\infty}}$의 계수는 직접 다루기 어렵습니다. 그런데 여기에 $(q; q)_{\infty}^{\ell k}$를 곱하면 $(q; q)_{\infty}^{\ell k - 1}$이 됩니다. (6)에 의해 어느 묶음이 모두 $\ell$의 배수인지는 이 거듭제곱에서 따져도 됩니다. $k$는 계산하기 좋게 고를 수 있습니다.

## 증명

:::idea
$\mathbb{Z}_{\ell}[[{q}]]$는 표수가 $\ell$인 환이므로 $\ell$제곱이 덧셈을 지킨다. 다항식에서 항마다 $\ell$제곱한 뒤 계수별 극한을 취한다. 나머지 부분에 관한 주장은 곱의 지수가 두 지수의 합이라는 것뿐이다.
:::

:::hint
(1)에 의해 합동은 $\mathbb{Z}_m[[{q}]]$에서의 등식이다. 계수를 옮기는 함수가 환 준동형이고 가역원의 역원을 역원으로 보낸다는 것을 쓴다.
:::

:::hint
(5)는 $fh^{\ell} \equiv f \cdot h(q^{\ell})$에 (4)의 (iii)을 쓴다. 거꾸로 갈 때 $h(q^{\ell})$로 나눌 수 있어야 한다.
:::

:::proof
**1의 증명.** 정수 $a$, $b$에 대하여 $[a] = [b]$인 것은 정확히 $a \equiv b \pmod m$일 때이다([[integers-modulo-n|법 n의 정수]]). $f^{\rho}$의 $n$차 계수는 $[\operatorname{coef}_n(f)]$이므로, $f^{\rho} = g^{\rho}$인 것은 정확히 모든 $n \ge 0$에서 $\operatorname{coef}_n(f) \equiv \operatorname{coef}_n(g) \pmod m$일 때이다.

**2의 증명.** (1)에 의해 $f^{\rho} = f_1^{\rho}$이고 $g^{\rho} = g_1^{\rho}$이다. [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)의 (ii)에 의해 $u$에 $u^{\rho}$를 대응시키는 함수 $\mathbb{Z}[[{q}]] \to \mathbb{Z}_m[[{q}]]$는 $1$을 $1$로 보내는 환 준동형이다. 따라서 $(fg)^{\rho} = f^{\rho} g^{\rho} = f_1^{\rho} g_1^{\rho} = (f_1 g_1)^{\rho}$이고, 합, 차, 거듭제곱도 같다. 다시 (1)을 쓰면 (i)이다. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (6)에 의해 $f(q^k)$를 옮긴 멱급수는 $f^{\rho}(q^k)$이므로 $f_1$의 것과 같고, (ii)가 성립한다. (iii)의 $f$와 $f_1$은 상수항이 $\mathbb{Z}$의 [[field|가역원]]이므로 가역이고([[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)), 위의 (8)의 (ii)에 의해 $(f^{-1})^{\rho} = (f^{\rho})^{-1} = (f_1^{\rho})^{-1} = (f_1^{-1})^{\rho}$이다.

**3의 증명.** $S = \mathbb{Z}_{\ell}[[{q}]]$라 하자. $\operatorname{char} \mathbb{Z}_{\ell} = \ell$이고, 정수 $n$에 대하여 $S$에서 $n \cdot 1$은 상수급수 $[n]$이므로 $S$에서도 $\ell \cdot 1 = 0$이다. 따라서 $\operatorname{char} S = \ell$이다([[characteristic-of-a-ring|환의 표수]]의 (4), (6)).

$F \in S$이고 $a_n = \operatorname{coef}_n(F)$라 하자. $k \ge 0$마다 $p_k = \sum_{n=0}^{k} a_n q^n$으로 둔다. [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $S$에서 $\ell$제곱은 환 준동형이므로 유한 합을 지키고, 같은 항목의 (5)에 의해 $a_n^{\ell} = a_n$이다. 그러므로
$$
\begin{aligned}
p_k^{\ell} &= \sum_{n=0}^{k} a_n^{\ell} q^{\ell n} = \sum_{n=0}^{k} a_n q^{\ell n} \\
&= p_k(q^{\ell})
\end{aligned}
$$
이다. $\lim_{k \to \infty} p_k = F$이므로 왼쪽의 계수별 극한은 $F^{\ell}$이고([[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (4), (7)), 오른쪽의 계수별 극한은 $F(q^{\ell})$이다([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (i)). 계수별 극한은 하나뿐이므로 $F^{\ell} = F(q^{\ell})$이다.

$f \in \mathbb{Z}[[{q}]]$이면 $F = f^{\rho}$로 둔다. $f^{\ell}$을 옮긴 멱급수는 $F^{\ell}$이고 $f(q^{\ell})$을 옮긴 멱급수는 $F(q^{\ell})$이므로 (1)에 의해 $f^{\ell} \equiv f(q^{\ell}) \pmod{\ell}$이다. $f = (q; q)_{\infty}$이면 $f(q^{\ell}) = (q^{\ell}; q^{\ell})_{\infty}$이다([[q-shifted-factorial|q-포흐하머 기호]]의 (6)).

**4의 증명.** (i) $n \equiv r$과 $n \equiv r'$은 같은 조건이다. 정수 $n \ge 0$과 합동인 $s \in \{0, \dots, m - 1\}$은 정확히 하나이므로 $\sum_{s=0}^{m-1} f_{\langle s \rangle}$의 $n$차 계수는 $\operatorname{coef}_n(f)$이다. 덧셈을 지킨다는 것은 계수를 비교하면 나온다.

(ii) $u \in R[[{q}]]$가 $u = u_{\langle s \rangle}$일 때, 곧 $n \not\equiv s \pmod m$인 모든 $n$에서 $\operatorname{coef}_n(u) = 0$일 때 "$u$의 지수는 모두 $s$와 합동이다"라고 하자. $u$의 지수가 모두 $s$와, $v$의 지수가 모두 $t$와 합동이면 $uv$의 지수는 모두 $s + t$와 합동이다. 실제로
$$
\operatorname{coef}_n(uv) = \sum_{k=0}^{n} \operatorname{coef}_k(u) \operatorname{coef}_{n-k}(v)
$$
에서 $0$이 아닌 항이 있으면 어떤 $k$에서 $k \equiv s$, $n - k \equiv t$이고, 따라서 $n \equiv s + t$이다. $1$의 지수는 모두 $0$과 합동이므로, $d$에 대한 귀납으로 $f_{\langle s_1 \rangle} \cdots f_{\langle s_d \rangle}$의 지수는 모두 $s_1 + \cdots + s_d$와 합동이다.

(i)과 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (3)에 의해 $f^d$는 $\{0, \dots, m-1\}$의 원소의 길이 $d$인 열 $(s_1, \dots, s_d)$ 전체에 걸친 $f_{\langle s_1 \rangle} \cdots f_{\langle s_d \rangle}$의 합이다. 양쪽의 나머지 $r$ 부분을 취하자. 이 연산은 덧셈을 지키고, $s_1 + \cdots + s_d \equiv r$인 항은 그대로 두며 나머지 항은 $0$으로 보낸다.

(iii) $f(q^k)$의 정의에 의해 $h(q^m)$의 지수는 모두 $0$과 합동이다. 그러므로 $f_{\langle s \rangle} \cdot h(q^m)$의 지수는 모두 $s$와 합동이다. $f \cdot h(q^m) = \sum_{s=0}^{m-1} f_{\langle s \rangle} \cdot h(q^m)$의 나머지 $r$ 부분은 $s \equiv r$인 하나의 항 $f_{\langle r \rangle} \cdot h(q^m)$이다.

**5의 증명.** 나머지 부분은 법 $\ell$에 대한 것이다. $F = f^{\rho}$, $H = h^{\rho}$라 하자. "$n \equiv r$인 모든 $n \ge 0$에서 $\ell \mid \operatorname{coef}_n(f)$"는 $\mathbb{Z}_{\ell}[[{q}]]$에서 $F_{\langle r \rangle} = 0$이라는 것과 같다. $fh^{\ell}$을 옮긴 멱급수는 (3)에 의해 $F H^{\ell} = F \cdot H(q^{\ell})$이므로, $fh^{\ell}$에 관한 조건은 (4)의 (iii)에 의해 $F_{\langle r \rangle} \cdot H(q^{\ell}) = 0$과 같다. $H$의 상수항은 $[1]$이나 $[-1]$이므로 $H$는 가역이고 $H(q^{\ell})$도 가역이다([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)). 따라서 두 조건은 같다.

**6의 증명.** $E = (q; q)_{\infty} \in \mathbb{Z}[[{q}]]$라 하자. $E$의 상수항은 $1$이고, [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $E^{-1}$의 $n$차 계수는 $\operatorname{pt}(n)$이다. (5)를 $f = E^{-1}$, $h = E^k$에 쓰면 $f h^{\ell} = E^{-1} E^{\ell k} = E^{\ell k - 1}$이다.
:::

## 예시와 반례

:::example[$(q; q)_{\infty}$의 제곱과 법 $2$]
$(q; q)_{\infty} = 1 - q - q^2 + q^5 + q^7 - \cdots$를 제곱하면
$$
\begin{aligned}
(q; q)_{\infty}^2 = {}& 1 - 2q - q^2 + 2q^3 + q^4 \\
& + 2q^5 - 2q^6 - 2q^8 - \cdots
\end{aligned}
$$
입니다. $8$차까지에서 홀수인 계수는 $q^0$, $q^2$, $q^4$의 것뿐입니다. $(q^2; q^2)_{\infty} = 1 - q^2 - q^4 + q^{10} + \cdots$에서도 그렇습니다. $q^4$의 계수는 $1$과 $-1$로 다르지만 법 $2$로는 같습니다.
:::

:::example[법 $5$의 나머지 부분]
$f = (1 - q)^{-1} = \sum_{n \ge 0} q^n$이고 법이 $5$이면 $f_{\langle 2 \rangle} = q^2 + q^7 + q^{12} + \cdots$입니다. $f_{\langle -3 \rangle}$도 같은 급수입니다. (4)의 (iii)을 $h = 1 - q$에 쓰면 $f \cdot (1 - q^5) = 1 + q + q^2 + q^3 + q^4$의 나머지 $2$ 부분이 $f_{\langle 2 \rangle} \cdot (1 - q^5) = q^2$입니다.
:::

:::counterexample[법 $4$와 $(1 + q)^4$]
$(1 + q)^4 = 1 + 4q + 6q^2 + 4q^3 + q^4$이고 $6 \not\equiv 0 \pmod 4$이므로 $(1 + q)^4 \not\equiv 1 + q^4 \pmod 4$입니다. (3)에서 $\ell$이 소수라는 조건을 빼면 이 예에서 결론이 거짓이 됩니다.
:::

:::counterexample[(5)에서 $h = 5$]
$\ell = 5$, $f = 1$, $h = 5$라 합시다. $fh^5 = 3125$의 계수는 모두 $5$의 배수이지만 $f$의 상수항 $1$은 $5$의 배수가 아닙니다. $h$의 상수항이 $1$이나 $-1$이라는 조건이 (5)의 증명에서 $H(q^{\ell})$로 나눌 때 쓰입니다.
:::

## 확인 질문

:::check[(6)에서 $\ell = 2$, $k = 1$로 두고 $r = 0$과 $r = 1$을 따져 보면?]
$(q; q)_{\infty}$ 자체의 계수를 보면 됩니다. $0$차 계수는 $1$, $1$차 계수는 $-1$이므로 짝수 번째도 홀수 번째도 모두 짝수인 것은 아닙니다. 따라서 $\operatorname{pt}(n)$은 짝수인 $n$ 전체에서도, 홀수인 $n$ 전체에서도 늘 짝수가 아닙니다. 실제로 $\operatorname{pt}(0) = \operatorname{pt}(1) = 1$입니다.
:::

:::check[$f \equiv g \pmod{\ell}$이면 $f^{\ell}$과 $g^{\ell}$은 같은가?]
같다고 할 수 없습니다. $\ell = 2$, $f = 1$, $g = 3$이면 $f^2 = 1$, $g^2 = 9$입니다. (2)의 (i)이 말하는 것은 $f^{\ell} \equiv g^{\ell} \pmod{\ell}$뿐입니다.
:::
